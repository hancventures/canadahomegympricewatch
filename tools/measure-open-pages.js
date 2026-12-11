#!/usr/bin/env node
/* measure-open-pages.js — shorter product pages pass, Dec 11, 2026.
   Renders every product page in a catalogue export with the page own
   code in jsdom and measures OPEN rendered length: text inside a
   closed details fold is excluded except its summary line, because
   that is what a shopper sees before a tap. Total rendered length
   counts everything, folded facts included, so nothing deleted can
   hide. Also counts related anchors, alert form open characters,
   fold counts, and a first screen model at 390px width built from
   the stylesheet heights and rendered text lengths. The model is
   not a browser pixel read; no browser binary is in this workspace.
   Usage: node measure-open-pages.js <export.html> [output.json] */
"use strict";
const fs = require("fs"), path = require("path"), crypto = require("crypto");
let JSDOM, VirtualConsole;
try { ({ JSDOM, VirtualConsole } = require(path.join(__dirname, "render-gate", "node_modules", "jsdom"))); }
catch (e) { ({ JSDOM, VirtualConsole } = require("jsdom")); }
const sleep = ms => new Promise(r => setTimeout(r, ms));
const clean = s => String(s || "").replace(/\s+/g, " ").trim();
const BLOCK = new Set(["P","DIV","SECTION","ARTICLE","LI","UL","OL","TABLE","TR","H1","H2","H3","H4","DT","DD","DL","FORM","FIGURE","BUTTON","LABEL","SUMMARY","DETAILS"]);
function textOf(root, openOnly) {
  let out = "";
  (function walk(node, folded) {
    if (node.nodeType === 3) { if (!folded) out += node.nodeValue; return; }
    if (node.nodeType !== 1) return;
    const tag = node.tagName;
    if (tag === "SCRIPT" || tag === "STYLE" || tag === "SELECT" || tag === "svg" || tag === "SVG") return;
    const st = node.getAttribute && node.getAttribute("style");
    if (st && /display\s*:\s*none/i.test(st)) return;
    if (node.hasAttribute && node.hasAttribute("hidden")) return;
    let childFolded = folded;
    if (openOnly && tag === "DETAILS" && !node.hasAttribute("open")) childFolded = true;
    const block = BLOCK.has(tag);
    if (block && !folded) out += "\n";
    for (const c of node.childNodes) {
      const isSummary = c.nodeType === 1 && c.tagName === "SUMMARY";
      walk(c, isSummary ? folded : childFolded);
    }
    if (block && !folded) out += "\n";
  })(root, false);
  return clean(out);
}
function stats(v) {
  const s = v.slice().sort((a, b) => a - b), sum = s.reduce((a, b) => a + b, 0);
  return { min: s[0], max: s[s.length - 1], mean: Math.round(sum / s.length * 10) / 10,
    median: s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2 };
}
/* First screen model at 390 by 844. Heights from the stylesheet:
   header brand row 36 plus nav two rows of 36 plus padding, main top
   padding, back link, photo box, caption lines at 358px content
   width, retailer line, title lines, answer lines, price, short
   price lines, buy button. Character widths are plain averages for
   the rendered font sizes. After the pass the mobile rules cap the
   photo at 190px and tighten title and answer; the model reads
   those caps from the candidate stylesheet so before and after use
   the same ruler. */
function firstScreenModel(app, css, p) {
  const mobilePhoto = /\.detail \.photo\{[^}]*height:(\d+)px/.exec(css);
  const photoH = mobilePhoto ? Number(mobilePhoto[1]) : 358; /* aspect 1/1 at 358 content width */
  const lines = (text, charsPerLine) => Math.max(1, Math.ceil(clean(text).length / charsPerLine));
  const cap = app.querySelector(".photocap");
  const title = app.querySelector(".viewtitle");
  const answer = app.querySelector(".answer-summary");
  const price = app.querySelector(".headline-price");
  const buy = Array.from(app.querySelectorAll("a.btn")).find(a => /^View at /.test(clean(a.textContent)));
  const alertCallout = app.querySelector(".alert-callout");
  let y = 0; const marks = {};
  y += 6 + 36 + 4 + 72 + 8; marks.headerBottom = y;          /* header */
  y += 10;                                                   /* main top padding */
  y += 28 + 10; marks.backBottom = y;                        /* back link */
  y += photoH + 10; marks.photoBottom = y;
  if (cap) y += lines(cap.textContent, 52) * 20 + 9;
  y += 20;                                                   /* detail gap */
  y += 18; marks.retailerBottom = y;
  if (title) y += lines(title.textContent, mobilePhoto ? 30 : 26) * (mobilePhoto ? 30 : 36) + 8;
  marks.titleBottom = y;
  if (answer) y += lines(answer.textContent, mobilePhoto ? 44 : 40) * (mobilePhoto ? 22 : 26) + 24;
  marks.answerBottom = y;
  /* short lines between answer and price, and price to buy, in DOM order */
  const detail = app.querySelector(".detail");
  let extraBeforePrice = 0, extraPriceToBuy = 0, seenPrice = false, seenBuy = false;
  if (detail) {
    for (const el of detail.querySelectorAll("p, div")) {
      if (el === price) { seenPrice = true; continue; }
      if (buy && el.tagName === "P" && el.contains(buy)) { seenBuy = true; break; }
      if (el.classList.contains("alert-callout")) { if (seenPrice && !seenBuy) extraPriceToBuy += 150; continue; }
      if (el.closest(".photocell") || el.querySelector("p, div")) continue;
      if (el === answer || el.classList.contains("retailer") || el.classList.contains("photocap")) continue;
      const t = clean(el.textContent);
      if (!t || t.length > 220) continue;
      const h = lines(t, 46) * 22 + 8;
      if (!seenPrice) extraBeforePrice += h; else extraPriceToBuy += h;
    }
  }
  y += extraBeforePrice;
  marks.priceTop = y; y += 40; marks.priceBottom = y;
  y += extraPriceToBuy;
  marks.buyTop = y; y += 46; marks.buyBottom = y;
  return { slug: p.slug, category: p.pub, photoHeightPx: photoH, marks,
    priceAboveFold844: marks.priceBottom <= 844, buyAboveFold844: marks.buyBottom <= 844,
    buyAboveFold667: marks.buyBottom <= 667, alertCalloutBeforeBuy: !!(alertCallout && buy &&
      (alertCallout.compareDocumentPosition(buy) & 4)) };
}
async function main() {
  const htmlPath = path.resolve(process.argv[2]);
  const html = fs.readFileSync(htmlPath, "utf8");
  const css = (/<style>([\s\S]*?)<\/style>/.exec(html) || [])[1] || "";
  const vc = new VirtualConsole(); vc.on("jsdomError", () => {}); vc.on("error", () => {});
  const dom = new JSDOM(html, { url: "https://canadahomegym.ca/index.html", runScripts: "dangerously",
    pretendToBeVisual: true, virtualConsole: vc,
    beforeParse(w) { w.fetch = () => Promise.resolve({ ok: false, status: 404, text: () => Promise.resolve(""), json: () => Promise.resolve(null) }); } });
  const w = dom.window, doc = w.document;
  await sleep(300);
  const products = w.PRODUCTS;
  const samples = ["bells-of-steel-oblivyon-tower-3x3-cable-tower-squat-stands", "concept2-rowerg", "nuobell-550", "ascend-sm-900"];
  const openLens = [], totalLens = [], sampleRows = [], firstScreens = [];
  let relatedTotal = 0, relatedDist = {}, alertOpenChars = [], alertTotalChars = [],
      foldCounts = { history: 0, specs: 0, features: 0, alert: 0, any: 0 }, failed = [];
  for (const p of products) {
    w.eval("state.view='detail'; state.detail=" + JSON.stringify(p.slug) + "; state.detailFrom='shop'; render();");
    const app = doc.getElementById("app");
    if (!app || !app.querySelector(".headline-price")) { failed.push(p.slug); continue; }
    const open = textOf(app, true), total = textOf(app, false);
    openLens.push(open.length); totalLens.push(total.length);
    const rel = app.querySelectorAll('a.related-link[href^="#product="]').length;
    relatedTotal += rel; relatedDist[rel] = (relatedDist[rel] || 0) + 1;
    const form = app.querySelector("form.alert-form");
    alertTotalChars.push(form ? textOf(form, false).length : 0);
    const formFolded = form && form.closest("details:not([open])");
    alertOpenChars.push(form && !formFolded ? textOf(form, false).length : 0);
    const folds = app.querySelectorAll("details.fold");
    let has = false;
    folds.forEach(d => { has = true; const k = d.getAttribute("data-fold"); if (foldCounts[k] != null) foldCounts[k]++; });
    if (has) foldCounts.any++;
    if (samples.includes(p.slug)) {
      sampleRows.push({ slug: p.slug, category: p.pub, openChars: open.length, totalChars: total.length, related: rel });
      firstScreens.push(firstScreenModel(app, css, p));
    }
  }
  const out = { tool: "measure-open-pages.js", input: { path: htmlPath, bytes: Buffer.byteLength(html),
      sha256: crypto.createHash("sha256").update(html).digest("hex") },
    products: products.length, failed,
    openLength: stats(openLens), totalLength: stats(totalLens),
    relatedTotal, relatedDist,
    alertFormOpenChars: stats(alertOpenChars), alertFormTotalChars: stats(alertTotalChars),
    foldCounts, samples: sampleRows, firstScreen390: firstScreens,
    firstScreenNote: "Model from stylesheet heights and text lengths at 390 by 844, same ruler before and after. No browser binary in this workspace, so this is not a pixel read." };
  const text = JSON.stringify(out, null, 1);
  if (process.argv[3]) fs.writeFileSync(process.argv[3], text + "\n"); else console.log(text);
  console.error("open median " + out.openLength.median + " mean " + out.openLength.mean +
    " total median " + out.totalLength.median + " related " + relatedTotal);
}
main().catch(e => { console.error(e && e.stack || e); process.exit(1); });

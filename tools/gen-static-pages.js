#!/usr/bin/env node
/* gen-static-pages.js — static indexable pages for Canada Home Gym
   Price Watch (Dec 29, 2026 indexing fix, Troy approved the G4 sample
   the same day).

   Generates one static HTML page per product at products/<slug>/,
   one static page per public category at <pub>/, a canonical-only
   sitemap.xml, and a static browse nav injected into index.html, all
   from the same PRODUCTS record the catalogue app renders. No data is
   created: every price, date, spec and delivery line comes from the
   record embedded in index.html.

   Publish order (repo root, after extract_photos.py has run and its
   index-new.html has been moved over index.html, BEFORE
   extract_detail.js, because the embedded record still carries full
   checks and features at that point):

     node tools/gen-static-pages.js

   It reads ./index.html, writes ./products/<slug>/index.html,
   ./<pub>/index.html for each public category, ./sitemap.xml, and
   injects the static browse nav into ./index.html (idempotent,
   marked). Exit nonzero on any inconsistency so the publish stops.

   Local verification mode:
     node tools/gen-static-pages.js --from-export <export.html> --out <dir>
   writes the same tree under <dir> without touching an index.html
   there (no nav injection, no sitemap beside it: sitemap goes to
   <dir>/sitemap.xml). */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const SITE = "https://canadahomegym.ca";
const PUB_LABELS = {
  trainers: "Trainers",
  flooring: "Flooring",
  cardio: "Cardio",
  racks: "Racks and stands",
  weights: "Dumbbells and kettlebells",
  staples: "Strength staples",
  leg_machines: "Leg machines",
  attachments: "Attachments and accessories"
};
/* Category wording for titles and breadcrumbs, matching the sample:
   trainers pages say "All in one trainers" where the product is one. */
function catLabel(p) {
  if (p.pub === "trainers" && p.machineType) {
    const t = p.machineType;
    return t.charAt(0).toUpperCase() + t.slice(1) + "s";
  }
  return PUB_LABELS[p.pub] || p.pub;
}

function fail(msg) { console.error("gen-static-pages: FAILED: " + msg); process.exit(1); }

/* ---------- record extraction ---------- */
function matchSpan(buf, k, open, close) {
  let depth = 0, inStr = false, esc = false;
  for (let m = k; m < buf.length; m++) {
    const c = buf[m];
    if (inStr) {
      if (esc) esc = false;
      else if (c === "\\") esc = true;
      else if (c === '"') inStr = false;
    } else {
      if (c === '"') inStr = true;
      else if (c === open) depth++;
      else if (c === close) { depth--; if (depth === 0) return m + 1; }
    }
  }
  return -1;
}
function extractProducts(html) {
  const marker = "var PRODUCTS = ";
  const i = html.indexOf(marker);
  if (i < 0) fail("PRODUCTS not found");
  const start = i + marker.length;
  const end = matchSpan(html, start, "[", "]");
  if (end < 0) fail("PRODUCTS span not closed");
  return JSON.parse(html.slice(start, end));
}
function extractFn(html, name) {
  const i = html.indexOf("function " + name + "(");
  if (i < 0) fail("function " + name + " not found in index.html");
  const brace = html.indexOf("{", i);
  const end = matchSpan(html, brace, "{", "}");
  if (end < 0) fail("function " + name + " span not closed");
  return html.slice(i, end);
}

/* ---------- formatting ---------- */
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function fmtDate(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  return MONTHS[m - 1] + " " + d + ", " + y;
}
function money(cents) {
  return "$" + (cents / 100).toLocaleString("en-CA", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function availability(stock) {
  const s = String(stock || "").toLowerCase();
  if (/out of stock|sold out/.test(s)) return "https://schema.org/OutOfStock";
  if (/pre[-\s]?order|pre[-\s]?sale/.test(s)) return "https://schema.org/PreOrder";
  return "https://schema.org/InStock";
}

/* ---------- chart (Dec 28, 2026 settled form) ---------- */
function buildChart(p, settled, totalChecks) {
  const prices = settled.map(c => c.price_cents);
  const min = Math.min.apply(null, prices), max = Math.max.apply(null, prices);
  const firstD = settled[0].checked_date, lastD = settled[settled.length - 1].checked_date;
  const W = 640, PADX = 14;
  const t0 = new Date(firstD + "T00:00:00").getTime(), t1 = new Date(lastD + "T00:00:00").getTime();
  const xFor = d => t1 > t0 ? PADX + ((new Date(d + "T00:00:00").getTime() - t0) / (t1 - t0)) * (W - PADX * 2) : W / 2;
  const anchor = x => x <= 60 ? "start" : (x >= 580 ? "end" : "middle");
  if (settled.length === 1) {
    const c = settled[0];
    return { svg:
      '<svg viewBox="0 0 640 200" width="100%" role="img" aria-label="Price history chart: ' + esc(money(c.price_cents)) + " on " + esc(fmtDate(c.checked_date)) + '">'
      + '<circle cx="320" cy="100" r="6" fill="#0E2A47" />'
      + '<text x="320" y="82" font-size="14" fill="#0E2A47" font-weight="700" text-anchor="middle">' + esc(money(c.price_cents)) + "</text></svg>",
      axis: '<div class="axis"><span>' + esc(fmtDate(c.checked_date)) + "</span><span>" + esc(fmtDate(c.checked_date)) + "</span></div>",
      flatNote: "" };
  }
  if (min === max) {
    const H = 84, y = 42;
    const svg = '<svg viewBox="0 0 640 84" width="100%" role="img" aria-label="Price history chart: flat at ' + esc(money(min)) + " from " + esc(fmtDate(firstD)) + " to " + esc(fmtDate(lastD)) + '">'
      + '<line x1="' + PADX + '" y1="' + y + '" x2="' + (W - PADX) + '" y2="' + y + '" stroke="#0E2A47" stroke-width="3" />'
      + '<circle cx="' + PADX + '" cy="' + y + '" r="5" fill="#0E2A47" />'
      + '<circle cx="' + (W - PADX) + '" cy="' + y + '" r="5" fill="#0E2A47" />'
      + '<text x="320" y="24" font-size="14" fill="#0E2A47" font-weight="700" text-anchor="middle">' + esc(money(min)) + "</text></svg>";
    return { svg, axis: '<div class="axis"><span>' + esc(fmtDate(firstD)) + "</span><span>" + esc(fmtDate(lastD)) + "</span></div>",
      flatNote: "<p>Same shelf price at all " + totalChecks + " checks, " + esc(fmtDate(firstD)) + " to " + esc(fmtDate(lastD)) + ".</p>" };
  }
  /* Marks: first read, each price change, latest read. */
  const marks = [];
  settled.forEach((c, i) => {
    if (i === 0 || c.price_cents !== settled[i - 1].price_cents || i === settled.length - 1) marks.push(c);
  });
  const H = 216, PADTOP = 30, PADBOT = 16;
  const padAmt = (max - min) * 0.14, yLo = min - padAmt, yHi = max + padAmt;
  const yFor = pr => PADTOP + (1 - (pr - yLo) / (yHi - yLo)) * (H - PADTOP - PADBOT);
  const pts = marks.map(c => ({ x: xFor(c.checked_date), y: yFor(c.price_cents), c }));
  let d = "";
  pts.forEach((pt, i) => {
    if (i === 0) d = "M " + pt.x.toFixed(1) + " " + pt.y.toFixed(1);
    else { const pp = pts[i - 1]; d += " L " + pt.x.toFixed(1) + " " + pp.y.toFixed(1) + " L " + pt.x.toFixed(1) + " " + pt.y.toFixed(1); }
  });
  const lowIdx = pts.findIndex(pt => pt.c.price_cents === min);
  const highIdx = pts.findIndex(pt => pt.c.price_cents === max);
  const labelIdx = new Map();
  const addLabel = (idx, colour, below) => { if (idx >= 0 && !labelIdx.has(idx)) labelIdx.set(idx, { colour, below }); };
  addLabel(lowIdx, "#D80621", true);
  addLabel(pts.length - 1, "#0E2A47", false);
  addLabel(highIdx, "#0E2A47", false);
  addLabel(0, "#0E2A47", false);
  /* Label collision guard: a lower priority label within 80px of a
     kept label at the same height side is dropped, so neighbouring
     marks near the right edge never print on top of each other.
     Priority: lowest, latest, first, highest. */
  const prio = new Map([[lowIdx, 0], [pts.length - 1, 1], [0, 2], [highIdx, 3]]);
  const kept = [];
  [...labelIdx.keys()].sort((a, b) => prio.get(a) - prio.get(b)).forEach(idx => {
    const pt = pts[idx], lab = labelIdx.get(idx);
    const clash = kept.some(k => Math.abs(pts[k].x - pt.x) < 80 && labelIdx.get(k).below === lab.below);
    if (clash) labelIdx.delete(idx); else kept.push(idx);
  });
  let svg = '<svg viewBox="0 0 640 216" width="100%" role="img" aria-label="Price history chart for ' + esc(p.name) + ": lowest " + esc(money(min)) + ", latest " + esc(money(prices[prices.length - 1])) + " on " + esc(fmtDate(lastD)) + '">';
  svg += '<path d="' + d + '" fill="none" stroke="#0E2A47" stroke-width="3" />';
  pts.forEach((pt, i) => {
    const isLow = i === lowIdx;
    svg += '<circle cx="' + pt.x.toFixed(1) + '" cy="' + pt.y.toFixed(1) + '" r="' + (isLow ? 6 : 5) + '" fill="' + (isLow ? "#D80621" : "#0E2A47") + '" />';
  });
  labelIdx.forEach((lab, i) => {
    const pt = pts[i];
    const y = lab.below ? pt.y + 26 : pt.y - 12;
    svg += '<text x="' + pt.x.toFixed(1) + '" y="' + y.toFixed(1) + '" font-size="14" fill="' + lab.colour + '" font-weight="700" text-anchor="' + anchor(pt.x) + '">' + esc(money(pt.c.price_cents)) + "</text>";
  });
  svg += "</svg>";
  return { svg, axis: '<div class="axis"><span>' + esc(fmtDate(firstD)) + "</span><span>" + esc(fmtDate(lastD)) + "</span></div>", flatNote: "" };
}

const CSS = `
  * { box-sizing: border-box; }
  body { margin: 0; font-family: -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; color: #14202e; background: #fff; line-height: 1.45; }
  header.site { background: #0E2A47; color: #fff; }
  .header-in { max-width: 1080px; margin: 0 auto; padding: 14px 16px; display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
  .brand { color: #fff; text-decoration: none; font-weight: 700; font-size: 18px; }
  .brand small { display: block; font-weight: 400; font-size: 12px; color: #c9d6e4; }
  nav.main a { color: #fff; text-decoration: none; margin-left: 16px; font-size: 14px; }
  main { max-width: 1080px; margin: 0 auto; padding: 16px; }
  .crumbs { font-size: 13px; color: #5a6b7c; margin: 4px 0 12px; }
  .crumbs a { color: #0E2A47; }
  h1 { font-size: 28px; margin: 0 0 4px; color: #0E2A47; }
  .soldby { color: #5a6b7c; font-size: 14px; margin-bottom: 16px; }
  .top { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
  @media (max-width: 700px) { .top { grid-template-columns: 1fr; } h1 { font-size: 23px; } }
  .photo { border: 1px solid #dbe3ec; border-radius: 10px; padding: 12px; text-align: center; }
  .photo img { max-width: 100%; height: auto; }
  .price { font-size: 34px; font-weight: 800; color: #D80621; }
  .regular { color: #5a6b7c; font-size: 15px; }
  .stock { display: inline-block; background: #e8f3ea; color: #1c5c2a; border-radius: 999px; padding: 2px 10px; font-size: 13px; font-weight: 600; }
  .checked { color: #5a6b7c; font-size: 13px; margin-top: 6px; }
  .buy { display: inline-block; background: #D80621; color: #fff; text-decoration: none; font-weight: 700; padding: 12px 22px; border-radius: 8px; margin-top: 14px; font-size: 16px; }
  .record { background: #f2f6fa; border: 1px solid #dbe3ec; border-radius: 10px; padding: 12px 14px; margin-top: 16px; font-size: 14px; }
  .record strong { color: #0E2A47; }
  .verdict { margin-top: 16px; border: 1px solid #dbe3ec; border-left: 5px solid #0E2A47; border-radius: 8px; padding: 12px 14px; }
  .verdict .chip { display: inline-block; background: #0E2A47; color: #fff; font-weight: 700; font-size: 13px; border-radius: 999px; padding: 2px 10px; margin-bottom: 6px; }
  section { margin-top: 28px; }
  h2 { font-size: 20px; color: #0E2A47; margin: 0 0 10px; }
  table { border-collapse: collapse; width: 100%; font-size: 14px; }
  th, td { text-align: left; padding: 8px 10px; border-bottom: 1px solid #e3eaf1; vertical-align: top; }
  th { color: #0E2A47; background: #f2f6fa; }
  td.num, th.num { text-align: right; font-variant-numeric: tabular-nums; }
  .down { color: #D80621; font-weight: 700; }
  .up { color: #5a6b7c; }
  ul.plain { margin: 0; padding-left: 18px; font-size: 14px; }
  ul.plain li { margin-bottom: 4px; }
  .related { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px; }
  .rel { border: 1px solid #dbe3ec; border-radius: 10px; padding: 12px 14px; }
  .rel a { color: #0E2A47; font-weight: 600; text-decoration: none; }
  .rel .rp { color: #D80621; font-weight: 800; font-size: 18px; margin-top: 4px; }
  .rel .rr { color: #5a6b7c; font-size: 13px; }
  .note { color: #5a6b7c; font-size: 13px; margin-top: 28px; border-top: 1px solid #e3eaf1; padding-top: 12px; }
  footer.site { background: #0E2A47; color: #c9d6e4; margin-top: 36px; }
  .footer-in { max-width: 1080px; margin: 0 auto; padding: 18px 16px; font-size: 13px; }
  .footer-in a { color: #fff; }
  .chartbox { border: 1px solid #dbe3ec; border-radius: 10px; padding: 12px 14px; }
  .axis { display: flex; justify-content: space-between; color: #5a6b7c; font-size: 12px; margin-top: 2px; }
  .catlist { width: 100%; }
`;

function headerHtml(p) {
  return '<header class="site"><div class="header-in">'
    + '<a class="brand" href="/">Canada Home Gym Price Watch<small>For people who want the real price before they build.</small></a>'
    + '<nav class="main" aria-label="Main"><a href="/">Shop</a><a href="/' + p.pub + '/">' + esc(PUB_LABELS[p.pub] || p.pub) + '</a><a href="/products/' + p.slug + '/">This product</a></nav>'
    + "</div></header>";
}
const FOOTER = '<footer class="site"><div class="footer-in">Canada Home Gym Price Watch. Price record started November 2026. Contact: <a href="mailto:hancventures@gmail.com">hancventures@gmail.com</a></div></footer>';

function productPage(p, ctx) {
  const { settledFn, byPub, disambig } = ctx;
  const url = SITE + "/products/" + p.slug + "/";
  const checks = (p.checks || []).slice().sort((a, b) => a.checked_date < b.checked_date ? -1 : (a.checked_date > b.checked_date ? 1 : 0));
  const settled = settledFn(checks);
  const totalChecks = p.checkCount || (p.checks || []).length;
  const lowestCents = p.lowest != null ? p.lowest : Math.min.apply(null, checks.map(c => c.price_cents));
  const lowestDate = p.lowestDate || (checks.find(c => c.price_cents === lowestCents) || {}).checked_date;
  const firstDate = checks.length ? checks[0].checked_date : p.checked;
  const cat = catLabel(p);
  const dis = disambig[p.slug] ? " (" + disambig[p.slug] + ")" : "";
  const title = p.name + " price in Canada: " + money(p.price) + " at " + p.retailer + dis + " | Canada Home Gym Price Watch";
  const desc = p.name + " is " + money(p.price) + " at " + p.retailer + dis + ", checked " + fmtDate(p.checked)
    + ". Lowest recorded price " + money(lowestCents) + " on " + fmtDate(lowestDate)
    + ". Dated price history from " + totalChecks + " checks since " + fmtDate(firstDate) + ", read from the store daily.";
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "name": p.name,
        "image": SITE + "/assets/photos/" + p.slug + ".webp",
        "description": desc,
        "offers": {
          "@type": "Offer",
          "url": url,
          "priceCurrency": "CAD",
          "price": (p.price / 100).toFixed(2),
          "itemCondition": "https://schema.org/NewCondition",
          "availability": availability(p.stock),
          "seller": { "@type": "Organization", "name": p.retailer }
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/" },
          { "@type": "ListItem", "position": 2, "name": cat, "item": SITE + "/" + p.pub + "/" },
          { "@type": "ListItem", "position": 3, "name": p.name, "item": url }
        ]
      }
    ]
  };
  let h = "<!DOCTYPE html>\n<html lang=\"en-CA\">\n<head>\n<meta charset=\"utf-8\" />\n"
    + '<meta name="viewport" content="width=device-width, initial-scale=1" />\n'
    + "<title>" + esc(title) + "</title>\n"
    + '<meta name="description" content="' + esc(desc) + '" />\n'
    + '<link rel="canonical" href="' + url + '" />\n'
    + '<meta property="og:type" content="product" />\n'
    + '<meta property="og:title" content="' + esc(p.name + ": " + money(p.price) + " at " + p.retailer) + '" />\n'
    + '<meta property="og:description" content="' + esc(desc) + '" />\n'
    + '<meta property="og:url" content="' + url + '" />\n'
    + '<meta property="og:image" content="' + SITE + "/assets/photos/" + p.slug + '.webp" />\n'
    + '<script type="application/ld+json">\n' + JSON.stringify(ld, null, 2) + "\n</script>\n"
    + "<style>" + CSS + "</style>\n</head>\n<body>\n"
    + headerHtml(p)
    + '\n<main>\n<p class="crumbs"><a href="/">Home</a> &rsaquo; <a href="/' + p.pub + '/">' + esc(cat) + '</a> &rsaquo; ' + esc(p.name) + "</p>\n"
    + "<h1>" + esc(p.name) + "</h1>\n"
    + '<p class="soldby">Sold by <a href="' + esc(p.url) + '" rel="nofollow">' + esc(p.retailer) + "</a></p>\n"
    + '<div class="top"><div class="photo"><img src="/assets/photos/' + p.slug + '.webp" alt="' + esc(p.name) + '" width="640" height="640" /></div><div>'
    + '<div class="price">' + money(p.price) + "</div>"
    + (p.regular && p.regular > p.price ? '<div class="regular">Regular price <s>' + money(p.regular) + "</s></div>" : "")
    + '<p><span class="stock">' + esc(p.stock || "Not stated") + "</span></p>"
    + '<p class="checked">Price checked ' + esc(fmtDate(p.checked)) + " at " + esc(p.retailer) + ". Store listed price, before tax.</p>"
    + '<a class="buy" href="' + esc(p.url) + '" rel="nofollow">See it at ' + esc(p.retailer) + "</a>"
    + '<div class="record"><strong>Price record:</strong> lowest recorded price <strong>' + money(lowestCents) + "</strong> on " + esc(fmtDate(lowestDate))
    + ". " + totalChecks + " price checks since " + esc(fmtDate(firstDate)) + ". We read this store daily and date every price.</div>";
  if (p.verdict && p.verdict !== "none" && p.verdictText) {
    const chip = p.verdict === "buy_now" ? "Our verdict: Buy now" : "Our verdict: Wait";
    h += '<div class="verdict"><span class="chip">' + chip + '</span><p style="margin:6px 0 0">' + esc(p.verdictText) + "</p></div>";
  }
  h += "</div></div>\n";
  /* Price history */
  if (settled.length) {
    const chart = buildChart(p, settled, totalChecks);
    h += '<section aria-label="Price history"><h2>Price history</h2><div class="chartbox">' + chart.svg + chart.axis + "</div>" + chart.flatNote;
    h += '<table><thead><tr><th>Date checked</th><th class="num">Price</th><th class="num">Change</th></tr></thead><tbody>';
    /* Table rows are the chart marks: first read, each price change,
       latest read. No-change settled reads stay in the record and on
       the chart line, not in the change table (sample form). */
    const marks = settled.filter((c, i) => i === 0 || c.price_cents !== settled[i - 1].price_cents || i === settled.length - 1);
    marks.forEach((c, i) => {
      let change;
      if (i === 0) change = "First recorded price";
      else {
        const diff = c.price_cents - marks[i - 1].price_cents;
        if (diff < 0) change = "Down " + money(-diff);
        else if (diff > 0) change = "Up " + money(diff);
        else change = "No change";
      }
      if (i === marks.length - 1 && marks.length > 1) change += ", latest check";
      const cls = i > 0 && c.price_cents < marks[i - 1].price_cents ? ' class="num down"' : (i > 0 && c.price_cents > marks[i - 1].price_cents ? ' class="num up"' : ' class="num"');
      h += "<tr><td>" + esc(fmtDate(c.checked_date)) + '</td><td class="num">' + money(c.price_cents) + "</td><td" + cls + ">" + esc(change) + "</td></tr>";
    });
    h += "</tbody></table></section>\n";
  }
  /* Variants */
  if (p.variants && p.variants.length) {
    h += '<section aria-label="Configurations"><h2>Configurations at ' + esc(p.retailer) + '</h2><table><thead><tr><th>Configuration</th><th class="num">Price</th><th>Checked</th></tr></thead><tbody>';
    p.variants.forEach(v => {
      h += "<tr><td>" + esc(v.label) + '</td><td class="num">' + money(v.price) + "</td><td>" + esc(fmtDate(v.checked)) + "</td></tr>";
    });
    h += "</tbody></table></section>\n";
  }
  /* Includes */
  const feats = (p.features || []).slice().sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0));
  const included = feats.filter(f => f.kind === "checklist" && f.status === "included");
  const notIncluded = feats.filter(f => f.kind === "checklist" && f.status === "not_included");
  if (included.length || notIncluded.length) {
    h += '<section aria-label="What it includes"><h2>What it includes</h2><ul class="plain">';
    included.forEach(f => { h += "<li>" + esc(f.label) + (f.detail ? ", " + esc(f.detail.charAt(0).toLowerCase() + f.detail.slice(1)) : "") + "</li>"; });
    notIncluded.forEach(f => { h += "<li>" + esc(f.label) + " not included</li>"; });
    h += "</ul></section>\n";
  }
  /* Specifications */
  const specs = feats.filter(f => f.kind === "spec" && f.status === "stated" && f.feature_key !== "delivery");
  if (specs.length) {
    h += '<section aria-label="Specifications"><h2>Specifications</h2><table><tbody>';
    specs.forEach(f => {
      let val = f.value;
      if (f.detail) val += (/^[A-Z]/.test(f.detail) && !/[.!?]$/.test(val) ? ". " : " ") + f.detail;
      h += '<tr><th style="width:34%">' + esc(f.label) + "</th><td>" + esc(val) + "</td></tr>";
    });
    h += "</tbody></table>";
    const srcs = [...new Set(specs.map(f => f.source).filter(Boolean))];
    if (srcs.length) h += '<p style="font-size:13px;color:#5a6b7c">Specifications read from ' + esc(srcs.join("; ")) + ".</p>";
    h += "</section>\n";
  }
  /* Delivery */
  if (p.ship) {
    h += '<section aria-label="Delivery"><h2>Delivery at ' + esc(p.retailer) + '</h2><p style="font-size:14px">' + esc(p.ship) + "</p>";
    if (p.shipNote) h += '<p style="font-size:14px">' + esc(p.shipNote) + "</p>";
    const delFeat = feats.find(f => f.feature_key === "delivery");
    h += '<p style="font-size:13px;color:#5a6b7c">' + (delFeat && delFeat.source ? "Delivery terms read from " + esc(delFeat.source) + ". " : "")
      + "Total with delivery is worked out in the shop view. Before tax. Tax is added at checkout and differs by province.</p></section>\n";
  }
  /* Related */
  const siblings = (byPub[p.pub] || []).filter(q => q.slug !== p.slug);
  const rel = siblings.slice().sort((a, b) => (b.checkCount || 0) - (a.checkCount || 0)).slice(0, 5);
  if (rel.length) {
    h += '<section aria-label="Related products"><h2>More ' + esc((PUB_LABELS[p.pub] || p.pub).toLowerCase()) + ' we track</h2><div class="related">';
    rel.forEach(q => {
      h += '<div class="rel"><a href="/products/' + q.slug + '/">' + esc(q.name) + '</a><div class="rp">' + money(q.price) + '</div><div class="rr">' + esc(q.retailer) + ", checked " + esc(fmtDate(q.checked)) + "</div></div>";
    });
    h += '<div class="rel"><a href="/' + p.pub + '/">See all ' + esc((PUB_LABELS[p.pub] || p.pub).toLowerCase()) + '</a><div class="rr">Every one we track, with dated prices</div></div>';
    h += "</div></section>\n";
  }
  h += '<p class="note">Prices are store listed prices in Canadian dollars, before tax. We read Canadian home gym stores daily, date every price, and we never sell the ranking.</p>\n</main>\n'
    + FOOTER + "\n</body>\n</html>\n";
  return h;
}

function categoryPage(pub, list) {
  const label = PUB_LABELS[pub] || pub;
  const url = SITE + "/" + pub + "/";
  const title = label + " prices in Canada | Canada Home Gym Price Watch";
  const desc = "Every " + label.toLowerCase() + " product we track in Canada, with its current store price, retailer and the date the price was last checked. " + list.length + " products, read daily.";
  const sorted = list.slice().sort((a, b) => a.name.localeCompare(b.name));
  let h = "<!DOCTYPE html>\n<html lang=\"en-CA\">\n<head>\n<meta charset=\"utf-8\" />\n"
    + '<meta name="viewport" content="width=device-width, initial-scale=1" />\n'
    + "<title>" + esc(title) + "</title>\n"
    + '<meta name="description" content="' + esc(desc) + '" />\n'
    + '<link rel="canonical" href="' + url + '" />\n'
    + '<meta property="og:type" content="website" />\n'
    + '<meta property="og:title" content="' + esc(title) + '" />\n'
    + '<meta property="og:description" content="' + esc(desc) + '" />\n'
    + '<meta property="og:url" content="' + url + '" />\n'
    + '<script type="application/ld+json">\n' + JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/" },
        { "@type": "ListItem", "position": 2, "name": label, "item": url }
      ]
    }, null, 2) + "\n</script>\n"
    + "<style>" + CSS + "</style>\n</head>\n<body>\n"
    + '<header class="site"><div class="header-in"><a class="brand" href="/">Canada Home Gym Price Watch<small>For people who want the real price before they build.</small></a>'
    + '<nav class="main" aria-label="Main"><a href="/">Shop</a><a href="/' + pub + '/">' + esc(label) + "</a></nav></div></header>\n"
    + '<main>\n<p class="crumbs"><a href="/">Home</a> &rsaquo; ' + esc(label) + "</p>\n"
    + "<h1>" + esc(label) + "</h1>\n"
    + '<p class="soldby">' + list.length + " products tracked across Canadian stores. Prices are store listed prices, before tax, and every price is dated.</p>\n"
    + '<table class="catlist"><thead><tr><th>Product</th><th class="num">Price</th><th>Store</th><th>Checked</th></tr></thead><tbody>';
  sorted.forEach(p => {
    h += '<tr><td><a href="/products/' + p.slug + '/">' + esc(p.name) + '</a></td><td class="num">' + money(p.price) + "</td><td>" + esc(p.retailer) + "</td><td>" + esc(fmtDate(p.checked)) + "</td></tr>";
  });
  h += "</tbody></table>\n"
    + '<p class="note">We read Canadian home gym stores daily, date every price, and we never sell the ranking.</p>\n</main>\n'
    + FOOTER + "\n</body>\n</html>\n";
  return h;
}

function main() {
  const args = process.argv.slice(2);
  let srcPath = "index.html", outRoot = ".", repoMode = true;
  const fi = args.indexOf("--from-export");
  if (fi >= 0) { srcPath = args[fi + 1]; repoMode = false; }
  const oi = args.indexOf("--out");
  if (oi >= 0) { outRoot = args[oi + 1]; repoMode = false; }
  const html = fs.readFileSync(srcPath, "utf8");
  const products = extractProducts(html);
  if (!products.length) fail("no products in record");
  const sandbox = {};
  vm.createContext(sandbox);
  vm.runInContext(extractFn(html, "histDateMs") + "\n" + extractFn(html, "histDaysBetween") + "\n" + extractFn(html, "shortStockLabel") + "\n" + extractFn(html, "settledChangeReads") + "\nthis.__settled = settledChangeReads;", sandbox);
  const settledFn = sandbox.__settled;
  if (typeof settledFn !== "function") fail("settledChangeReads not callable");

  const byPub = {};
  products.forEach(p => { (byPub[p.pub] = byPub[p.pub] || []).push(p); });
  /* Title collisions: a handful of records are separate retailer
     listings of the same named product at the same price (distinct
     retailer URLs, identical headline facts). Their titles and metas
     are disambiguated with the retailer listing tail, which is part
     of the record, so every page keeps a unique title and meta. */
  const titleGroups = {};
  products.forEach(p => {
    const t = p.name + "|" + p.price + "|" + p.retailer;
    (titleGroups[t] = titleGroups[t] || []).push(p);
  });
  const disambig = {};
  Object.values(titleGroups).forEach(g => {
    if (g.length < 2) return;
    g.forEach(p => {
      const tail = String(p.url || "").replace(/\/+$/, "").split("/").pop().replace(/[-_]+/g, " ").trim();
      disambig[p.slug] = tail ? tail.charAt(0).toUpperCase() + tail.slice(1) + " listing" : p.slug;
    });
  });
  const ctx = { settledFn, byPub, disambig };

  let written = 0;
  products.forEach(p => {
    const dir = path.join(outRoot, "products", p.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), productPage(p, ctx));
    written++;
  });
  const pubs = Object.keys(byPub).filter(pub => PUB_LABELS[pub]);
  pubs.forEach(pub => {
    const dir = path.join(outRoot, pub);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), categoryPage(pub, byPub[pub]));
  });
  /* Sitemap: canonical URLs only. */
  let sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
  sm += "<url><loc>" + SITE + "/</loc></url>\n";
  pubs.slice().sort().forEach(pub => { sm += "<url><loc>" + SITE + "/" + pub + "/</loc></url>\n"; });
  products.forEach(p => {
    sm += "<url><loc>" + SITE + "/products/" + p.slug + "/</loc>" + (p.checked ? "<lastmod>" + p.checked + "</lastmod>" : "") + "</url>\n";
  });
  sm += "</urlset>\n";
  fs.writeFileSync(path.join(outRoot, "sitemap.xml"), sm);

  /* Static browse nav into the app home (repo mode only, idempotent). */
  if (repoMode) {
    const idxPath = path.join(outRoot, "index.html");
    let idx = fs.readFileSync(idxPath, "utf8");
    if (!idx.includes("<!-- static-browse -->")) {
      const verdictLinks = products.filter(p => p.verdict && p.verdict !== "none")
        .map(p => '<a href="/products/' + p.slug + '/">' + esc(p.name) + "</a>").join(" ");
      const catLinks = pubs.slice().sort().map(pub => '<a href="/' + pub + '/">' + esc(PUB_LABELS[pub]) + "</a>").join(" ");
      const nav = "\n<!-- static-browse -->\n"
        + '<nav class="static-browse" aria-label="Browse the catalogue" style="background:#0E2A47;color:#c9d6e4;padding:14px 16px;font-size:13px;line-height:2">'
        + "<strong style=\"color:#fff\">Browse the catalogue:</strong> " + catLinks
        + "<br /><strong style=\"color:#fff\">Reviewed products:</strong> " + verdictLinks
        + "</nav>\n";
      if (!idx.includes("</body>")) fail("index.html has no </body> for nav injection");
      idx = idx.replace("</body>", nav + "</body>");
      fs.writeFileSync(idxPath, idx);
    }
  }
  console.log("gen-static-pages: " + written + " product pages, " + pubs.length + " category pages, sitemap " + (1 + pubs.length + products.length) + " URLs" + (repoMode ? ", nav injected" : ""));
}
main();

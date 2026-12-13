#!/usr/bin/env node
/* render-gate.js — pre publish render gate for Canada Home Gym Price
   Watch (built Dec 4, 2026, after the data split publish shipped a
   page whose product pages had no price history and whose Drops view
   was empty while every existing check passed, because verification
   ran on a harness twin instead of the file being published).

   This gate renders the EXACT publish candidate (the index.html that
   will be committed, plus its assets folder when the candidate is a
   split build) with the page's own code in a DOM, and fails on named
   faults:

     1. Sampled product pages (the Ascend SM-900, the Force USA G4,
        the longest history product, and a seeded random sample of at
        least 20 more) each render a price history summary whose
        See all checks count equals the product's recorded check
        count. A product page with no history is a FAIL.
     2. The Drops view renders exactly the record's current drop
        count (the page's own computeDrops over the full record,
        including any split detail files). An empty Drops view when
        the record holds drops is a FAIL.
     3. The home What changed section renders its entries (the page's
        own computeRecentChanges over the full record, capped at 6).
     4. No sampled product page carries two different definite
        current stock values across its rendered current claims
        (the summary table Stock row, the price history Current
        stock line, and any stock phrase in the verdict). The
        Dec 4, 2026 SM-900 contradiction is the case this catches.
        A claim that declares itself unclear or not stated carries
        no value and cannot contradict one. Dated entries in the
        change log are history, not current claims, and are ignored.
     5. The Shop view renders 24 cards on page 1 with a working
        pager: clicking page 2 renders the next 24 and the range
        line moves to Showing 25 onward.
     6. Related links and answer sentences (added Dec 10, 2026,
        internal linking pass; pool aligned Dec 12, 2026): on each
        sampled product page the Related products block is faulted
        for a short count only when the shortfall was avoidable,
        meaning the chosen related pool (relatedPool below: same
        category, same normalized subcategory with synonyms folded,
        strict audience and generation, brand cap relaxed when it
        would leave the block short) could have filled more of the
        4 slots than rendered. A block short because that pool is
        itself short passes, as does an absent block when the pool
        is empty. More than 4 anchors, a duplicate, a self link, a
        slug outside the record, or a related price differing from
        the record price still fail. The answer sentence price must
        match the headline price in the price box, so a page never
        carries two values for a price.
     7. Subcategory chips filter (added Dec 6, 2026, after the
        Dec 4 pagination build silently broke them: the chips were
        scroll anchors to per group sections, and pagination
        renders only the current page slice's sections, so most
        chips scrolled to an element that does not exist and the
        click did nothing). In Strength staples, clicking the
        Flat benches chip must narrow the rendered list to that
        subcategory's recorded count, update the heading and the
        tracked count line to the filtered set, and mark the chip
        active; clicking it again must restore the full category.

   Usage:
     node render-gate.js [candidate]
   [candidate] is the index.html file to publish, or the directory
   holding it (its assets/detail folder is used when present).
   Defaults to ~/workspace/gym-deals/site-repo.

   Exit code 0 when every check passes, 1 when any check fails.
   Every check prints one PASS or FAIL line naming the product or
   view, so a failed publish names its fault. */
"use strict";
const fs = require("fs");
const path = require("path");
const { JSDOM, VirtualConsole } = require("jsdom");

const SEED = 20261204;
const SAMPLE_RANDOM = 21; /* plus SM-900, G4 and longest history = 24 pages */

const results = [];
function report(ok, name, detail) {
  results.push({ ok, name });
  console.log((ok ? "PASS " : "FAIL ") + name + (detail ? " — " + detail : ""));
}
function failAll(msg) {
  console.log("FAIL gate — " + msg);
  process.exit(1);
}

/* Deterministic PRNG so the random sample is the same on every run. */
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* Canonical stock state for a rendered claim. A claim only counts as
   a stock VALUE when it states one definitely. A note that declares
   itself unclear ("Stock unclear at that check: the listing data
   said in stock, but the page named it a pre order") or not stated
   declines to state a value, so it cannot contradict one; check 4
   fails only when two different DEFINITE values are both presented
   as the current stock, which is the Dec 4 SM-900 fault exactly. */
function stockState(text) {
  if (text == null) return null;
  const t = " " + String(text).toLowerCase().replace(/\s+/g, " ") + " ";
  if (/unclear/.test(t)) return "unclear";
  if (/not stated|not recorded|stock not/.test(t)) return "not stated";
  if (/pre[ -]?order/.test(t)) return "pre-order";
  if (/out of stock|out-of-stock|sold out|no longer available/.test(t)) return "out of stock";
  if (/back in stock|in stock|in-stock/.test(t)) return "in stock";
  const trimmed = t.trim();
  return trimmed ? "other: " + trimmed.slice(0, 60) : null;
}
function isDefinite(state) { return state && state !== "unclear" && state !== "not stated"; }
/* Every stock state phrase inside a prose block (the verdict). */
function stockStatesIn(text) {
  const out = [];
  if (!text) return out;
  const re = /pre[ -]?order|out of stock|out-of-stock|sold out|back in stock|in stock|in-stock/gi;
  let m;
  while ((m = re.exec(text))) {
    const s = stockState(m[0]);
    if (s && !out.includes(s)) out.push(s);
  }
  return out;
}

/* ---- Related pool (check 6, aligned Dec 12, 2026) ----
   The chosen pool definition, shared with the lint/app related
   selection: a candidate belongs to a host's pool only when
     - same category (pub);
     - same subcategory after normalization (group, else
       machineType: case, punctuation and plural folded, synonyms
       in SUBCAT_SYNONYMS folded to one label). Both unstated is
       the same unstated subcategory, matching the app fallback to
       the rest of the category; stated against unstated differs;
     - strict audience: the stated audience (explicit field, else
       the name tokens the lint reads) must match exactly, and
       both unstated matches, but stated against unstated does not;
     - strict generation likewise: stated generation (explicit
       field, else a V/Gen/Mk/Version marker in the name, markers
       folded so V2 and Gen 2 are one generation) must match
       exactly, both unstated matches, stated against unstated
       does not.
   The selection caps how many neighbours one brand may supply
   (RELATED_BRAND_CAP), but relaxes that cap when it would leave
   the block short, so the attainable count is min(4, pool size)
   however the pool's brands fall. The gate therefore faults a
   rendered count below the attainable count (an avoidable short)
   and never a short the pool itself imposes. No other eligibility
   (photo, stated fields, stock, price band) is in the chosen
   definition, so none is applied here. */
const RELATED_SLOTS = 4;
const RELATED_BRAND_CAP = 2;
const SUBCAT_SYNONYMS = {
  "stationary bike": "exercise bike",
  "spinbike": "spin bike",
  "skierg": "ski erg",
  "allinone trainer": "all in one trainer",
  "all in one gym": "all in one trainer",
  "multi station machine": "multi station gym",
  "single station gym": "single station machine"
};
function normalizeSubcat(raw) {
  let s = String(raw || "").toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ").trim();
  if (!s) return "";
  s = s.split(" ").map(tok => {
    if (tok.length > 3 && /ies$/.test(tok)) return tok.slice(0, -3) + "y";
    if (tok.length > 3 && /(ches|shes|sses|xes|zes)$/.test(tok)) return tok.slice(0, -2);
    if (tok.length > 2 && /s$/.test(tok) && !/(ss|us|is)$/.test(tok)) return tok.slice(0, -1);
    return tok;
  }).join(" ");
  return SUBCAT_SYNONYMS[s] || s;
}
function subcatKey(p) { return normalizeSubcat(p.group || p.machineType || ""); }
/* Stated audience as a sorted token set, "" when unstated. Explicit
   field wins; otherwise the lint's name tokens, synonyms folded. */
function audienceKey(p) {
  const raw = p.audience != null && String(p.audience).trim() !== ""
    ? String(p.audience) : String(p.name || "");
  const t = " " + raw.toLowerCase() + " ";
  const out = [];
  if (/\bwomen'?s?\b|\bladies\b|\bfemale\b/.test(t)) out.push("women");
  if (/\bmen'?s?\b|\bmale\b/.test(t.replace(/\bwomen'?s?\b/g, " "))) out.push("men");
  if (/\bkids?\b|\byouth\b|\bjunior\b|\bchildren\b/.test(t)) out.push("kids");
  if (!out.length && p.audience != null && String(p.audience).trim() !== "") {
    return String(p.audience).toLowerCase().replace(/\s+/g, " ").trim();
  }
  return out.sort().join("/");
}
/* Stated generation as "gen<N>", "" when unstated. Explicit field
   wins (a bare number or any V/Gen/Mk/Version form); otherwise a
   generation marker in the name. Model numbers without a marker
   are not a generation. */
function generationKey(p) {
  const explicit = p.generation != null && String(p.generation).trim() !== ""
    ? String(p.generation) : (p.gen != null && String(p.gen).trim() !== "" ? String(p.gen) : null);
  const text = explicit != null ? explicit : String(p.name || "");
  const m = /\b(?:gen(?:eration)?|version|mk|v)\.?\s*(\d+)\b/i.exec(text);
  if (m) return "gen" + Number(m[1]);
  if (explicit != null) {
    const bare = /^\s*(\d+)\s*$/.exec(explicit);
    if (bare) return "gen" + Number(bare[1]);
    return explicit.toLowerCase().replace(/\s+/g, " ").trim();
  }
  return "";
}
function brandKey(p) {
  if (p.brand != null && String(p.brand).trim() !== "") {
    return String(p.brand).toLowerCase().replace(/\s+/g, " ").trim();
  }
  const tok = String(p.name || "").trim().split(/\s+/)[0] || "";
  return tok.toLowerCase().replace(/[^a-z0-9]+/g, "");
}
function relatedPool(host, products) {
  const sub = subcatKey(host), aud = audienceKey(host), gen = generationKey(host);
  return products.filter(q => q.slug !== host.slug && q.pub === host.pub &&
    subcatKey(q) === sub && audienceKey(q) === aud && generationKey(q) === gen);
}
/* Slots the pool can fill: brand cap first, relaxed when the cap
   would leave the block short of RELATED_SLOTS. */
function relatedAttainable(pool) {
  const perBrand = {};
  let capped = 0;
  for (const q of pool) {
    const b = brandKey(q);
    perBrand[b] = (perBrand[b] || 0) + 1;
    if (perBrand[b] <= RELATED_BRAND_CAP) capped++;
  }
  if (capped >= RELATED_SLOTS) return RELATED_SLOTS;
  return Math.min(RELATED_SLOTS, pool.length); /* cap relaxed */
}
/* The avoidable-short judgement alone, so synthetic proofs can
   exercise it without a candidate: a fault string when fewer
   distinct neighbours rendered than the pool could fill, else
   null. Excess, duplicates and price faults are judged in main. */
function relatedShortFault(host, products, renderedDistinct) {
  const pool = relatedPool(host, products);
  const attainable = relatedAttainable(pool);
  if (renderedDistinct >= attainable) return null;
  return "avoidable short: rendered " + renderedDistinct + " of " + attainable +
    " attainable related anchors (chosen pool " + pool.length + ")";
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function main() {
  const arg = process.argv[2] || path.join(process.env.HOME, "workspace/gym-deals/site-repo");
  const stat = fs.statSync(arg);
  /* Resolve to an absolute path before deriving baseDir: with a
     relative candidate ("." from the repo root, as the publish runs
     it), baseDir came out as "." and the fetch stub's
     file.startsWith(baseDir) guard then rejected every detail file
     (path.join drops the "./"), so every split history fetch 404ed
     and the gate failed a good candidate. Absolute paths make the
     guard judge real containment in both invocation forms. */
  const htmlPath = path.resolve(stat.isDirectory() ? path.join(arg, "index.html") : arg);
  const baseDir = path.dirname(htmlPath);
  if (!fs.existsSync(htmlPath)) failAll("candidate not found: " + htmlPath);
  const html = fs.readFileSync(htmlPath, "utf8");
  console.log("render gate: candidate " + htmlPath + " (" + Buffer.byteLength(html, "utf8") + " bytes)");

  /* Split candidates carry the full record in assets/detail/<slug>.json.
     Load it: it is the reference the rendered page is judged against,
     and the fetch stub below serves it to the page exactly as the
     live site would serve the same files. */
  const detailDir = path.join(baseDir, "assets", "detail");
  const detail = {};
  if (fs.existsSync(detailDir)) {
    for (const f of fs.readdirSync(detailDir)) {
      if (!f.endsWith(".json")) continue;
      try { detail[f.slice(0, -5)] = JSON.parse(fs.readFileSync(path.join(detailDir, f), "utf8")); }
      catch (e) { failAll("unreadable detail file " + f + ": " + e.message); }
    }
    console.log("render gate: split candidate, " + Object.keys(detail).length + " detail files");
  }

  const vc = new VirtualConsole();
  let pageErrors = 0;
  vc.on("jsdomError", () => { pageErrors++; });
  vc.on("error", () => {});

  const dom = new JSDOM(html, {
    url: "https://canadahomegym.ca/index.html",
    runScripts: "dangerously",
    pretendToBeVisual: true,
    virtualConsole: vc,
    beforeParse(window) {
      /* Serve same site files (the split detail JSONs) from the
         candidate folder, as the live host serves them. Anything
         else 404s, like a missing asset on the live site. */
      window.fetch = function (input) {
        const raw = typeof input === "string" ? input : (input && input.url) || "";
        let rel = raw;
        try { rel = new URL(raw, "https://canadahomegym.ca/").pathname; } catch (e) {}
        rel = decodeURIComponent(rel).replace(/^\/+/, "");
        const file = path.join(baseDir, rel);
        const ok = file.startsWith(baseDir) && fs.existsSync(file) && fs.statSync(file).isFile();
        const body = ok ? fs.readFileSync(file, "utf8") : "";
        return Promise.resolve({
          ok, status: ok ? 200 : 404,
          text: () => Promise.resolve(body),
          json: () => Promise.resolve(ok ? JSON.parse(body) : null)
        });
      };
    }
  });
  const w = dom.window;
  const doc = w.document;
  await sleep(300);

  if (!w.PRODUCTS || !Array.isArray(w.PRODUCTS) || !w.PRODUCTS.length) {
    failAll("the candidate's page code did not load its product record (PRODUCTS missing or empty); no view can be trusted");
  }
  const products = w.PRODUCTS;
  console.log("render gate: record loaded, " + products.length + " products");

  /* Expected figures from the FULL record: embedded checks, replaced
     by the detail file's checks where the candidate is split. The
     page's own computeDrops and computeRecentChanges do the maths;
     the candidate's embedded data is restored untouched afterwards,
     so every render below is the candidate exactly as published. */
  const expectedChecks = {};
  for (const p of products) {
    expectedChecks[p.slug] = (detail[p.slug] && Array.isArray(detail[p.slug].checks))
      ? detail[p.slug].checks.length
      : (p.checks || []).length;
  }
  let expected = { drops: null, recent: null };
  if (Object.keys(detail).length) {
    w.__GATE_DETAIL = JSON.parse(JSON.stringify(detail));
    expected = w.eval(`(function(){
      var saved = {};
      PRODUCTS.forEach(function(p){
        saved[p.slug] = p.checks;
        if (window.__GATE_DETAIL[p.slug]) p.checks = window.__GATE_DETAIL[p.slug].checks;
      });
      var out = { drops: computeDrops().length, recent: computeRecentChanges().length };
      PRODUCTS.forEach(function(p){ p.checks = saved[p.slug]; });
      delete window.__GATE_DETAIL;
      return out;
    })()`);
  } else {
    expected = w.eval("({ drops: computeDrops().length, recent: computeRecentChanges().length })");
  }

  /* ---- Check 3: home What changed (the initial render is home) ---- */
  w.eval('state.view="shop"; state.cat="all"; state.retailer=null; state.query=""; state.detail=null; render();');
  const wchSection = doc.querySelector('section[aria-label="What changed"]');
  const wchRows = wchSection ? wchSection.querySelectorAll(".wch-row").length : 0;
  const wchWanted = Math.min(6, expected.recent);
  report(!!wchSection && wchRows === wchWanted, "what-changed home section",
    "rendered " + wchRows + " of " + wchWanted + " expected entries (record holds " + expected.recent + " recent changes)");

  /* ---- Check 2: Drops view ---- */
  w.eval('go("drops")');
  await sleep(50);
  const dropRows = doc.querySelectorAll(".drop-row").length;
  report(dropRows === expected.drops, "drops view",
    "rendered " + dropRows + " rows, record holds " + expected.drops + " drops" +
    (expected.drops > 0 && dropRows === 0 ? " — Drops view is empty while the record holds drops" : ""));

  /* ---- Sample for checks 1 and 4 ---- */
  const bySlug = {};
  products.forEach(p => { bySlug[p.slug] = p; });
  const named = [];
  const sm900 = bySlug["ascend-sm-900"];
  if (sm900) named.push(sm900); else report(false, "history ascend-sm-900", "product missing from the candidate");
  const g4 = products.find(p => p.slug === "force-usa-g4") ||
             products.find(p => /^Force USA G4\b/.test(p.name || ""));
  if (g4) named.push(g4); else report(false, "history force-usa-g4", "product missing from the candidate");
  let longest = null;
  for (const p of products) if (!longest || expectedChecks[p.slug] > expectedChecks[longest.slug]) longest = p;
  if (longest && !named.includes(longest)) named.push(longest);
  const pool = products.filter(p => expectedChecks[p.slug] >= 1 && !named.includes(p));
  const rnd = mulberry32(SEED);
  const sample = named.slice();
  const picked = new Set();
  while (sample.length < named.length + SAMPLE_RANDOM && picked.size < pool.length) {
    const p = pool[Math.floor(rnd() * pool.length)];
    if (picked.has(p.slug)) continue;
    picked.add(p.slug);
    sample.push(p);
  }
  console.log("render gate: sampling " + sample.length + " product pages (seed " + SEED + ")");

  /* ---- Checks 1 and 4: product pages ---- */
  for (const p of sample) {
    w.location.hash = "#product=" + encodeURIComponent(p.slug);
    await sleep(60);
    const isDetail = w.state && w.state.view === "detail" && w.state.detail === p.slug;
    const hist = doc.querySelector("section.hist");
    const summary = doc.querySelector(".hist-summary");
    const noChecks = hist ? /No checks recorded yet/.test(hist.textContent) : true;
    const btn = doc.querySelector("[data-histall]");
    const btnCount = btn ? (/\((\d+)\)/.exec(btn.textContent) || [])[1] : null;
    const changeRows = doc.querySelectorAll(".hist-changes li").length;
    const want = expectedChecks[p.slug];
    const histOk = isDetail && !!summary && !noChecks && btnCount !== null &&
                   Number(btnCount) === want && want >= 1 && changeRows >= 1;
    report(histOk, "history " + p.slug,
      "expected " + want + " recorded checks; rendered summary " + (summary ? "yes" : "no") +
      ", See all checks count " + (btnCount === null ? "absent" : btnCount) +
      ", change log rows " + changeRows + (noChecks ? ", page states no checks recorded" : ""));

    /* Current stock claims: summary table row, history current
       stock line, verdict prose. Dated change log entries excluded. */
    const claims = [];
    const stockTh = Array.from(doc.querySelectorAll("table.data th")).find(th => th.textContent.trim() === "Stock");
    if (stockTh && stockTh.nextElementSibling) {
      const s = stockState(stockTh.nextElementSibling.textContent);
      if (s) claims.push({ where: "summary table", state: s });
    }
    const stockDt = Array.from(doc.querySelectorAll("dt")).find(dt => /Current stock/.test(dt.textContent));
    if (stockDt) {
      const dd = stockDt.parentElement.querySelector("dd");
      if (dd) {
        let txt = dd.textContent;
        const dateSpan = dd.querySelector(".hist-stockdate");
        if (dateSpan) txt = txt.replace(dateSpan.textContent, "");
        const s = stockState(txt);
        if (s) claims.push({ where: "price history current stock", state: s });
      }
    }
    const verdictH = Array.from(doc.querySelectorAll("h3")).find(h => h.textContent.trim() === "Verdict");
    if (verdictH && verdictH.nextElementSibling) {
      for (const s of stockStatesIn(verdictH.nextElementSibling.textContent)) {
        claims.push({ where: "verdict", state: s });
      }
    }
    const definite = [...new Set(claims.filter(c => isDefinite(c.state)).map(c => c.state))];
    const claimList = claims.map(c => c.where + " = " + c.state).join("; ");
    report(definite.length <= 1, "stock " + p.slug,
      claims.length
        ? (definite.length <= 1 ? "current claims agree: " : "current claims DISAGREE: ") + claimList
        : "no current stock claim rendered");

    /* Check 6: related links and answer sentence prices. The count
       is faulted only for an avoidable short against the chosen
       pool (relatedPool above); related prices are judged against
       the record price for each linked slug; the answer sentence
       price against the headline price element in the price box.
       Money compared in cents. */
    const money = (t) => {
      const m = /\$\s*([\d,]+(?:\.\d{2})?)/.exec(t || "");
      return m ? Math.round(parseFloat(m[1].replace(/,/g, "")) * 100) : null;
    };
    const relSection = doc.querySelector('section[aria-label="Related products"]');
    const relLinks = relSection ? Array.from(relSection.querySelectorAll('a.related-link[href^="#product="]')) : [];
    const relFaults = [];
    const relSlugs = [];
    for (const a of relLinks) {
      const slug = decodeURIComponent(a.getAttribute("href").slice("#product=".length));
      if (relSlugs.includes(slug)) relFaults.push(slug + " linked more than once");
      else relSlugs.push(slug);
      const rec = bySlug[slug];
      if (!rec) { relFaults.push(slug + " not in record"); continue; }
      if (slug === p.slug) relFaults.push(slug + " links to itself");
      const row = a.closest("li") || a.parentElement;
      const priceEl = row ? row.querySelector(".related-price") : null;
      const shown = priceEl ? money(priceEl.textContent) : null;
      const wantCents = Math.round(Number(rec.price)); /* record price is cents */
      if (shown === null) relFaults.push(slug + " shows no related price");
      else if (shown !== wantCents) relFaults.push(slug + " shows " + shown + " cents, record " + wantCents + " cents");
    }
    const relPool = relatedPool(p, products);
    const relAttainable = relatedAttainable(relPool);
    const shortFault = relatedShortFault(p, products, relSlugs.length);
    if (shortFault) relFaults.push(shortFault);
    if (relLinks.length > RELATED_SLOTS) {
      relFaults.push(relLinks.length + " related anchors, more than the " + RELATED_SLOTS + " slots");
    }
    report(relFaults.length === 0,
      "related " + p.slug,
      relLinks.length + " related anchors, chosen pool " + relPool.length +
        ", attainable " + relAttainable +
        (relSection ? "" : ", Related products block absent") +
        (relFaults.length ? "; faults: " + relFaults.join("; ")
          : relLinks.length < RELATED_SLOTS
            ? "; short is unavoidable, the chosen pool itself is short; every related price matches the record"
            : "; every related price matches the record"));
    const ansEl = doc.querySelector(".answer-summary");
    const headEl = doc.querySelector(".headline-price, .pv3-price");
    const ansCents = ansEl ? money(ansEl.textContent) : null;
    const headCents = headEl ? money(headEl.textContent) : null;
    report(!!ansEl && ansCents !== null && headCents !== null && ansCents === headCents,
      "answer " + p.slug,
      ansEl
        ? "answer price " + ansCents + " cents, headline price " + headCents + " cents" +
          (ansCents === headCents ? " (agree)" : " (DISAGREE)")
        : "answer summary absent");
  }

  /* ---- Check 5: Shop view, 24 cards and a working pager ---- */
  const catCounts = {};
  products.forEach(p => { catCounts[p.pub] = (catCounts[p.pub] || 0) + 1; });
  const bigCat = Object.keys(catCounts).sort((a, b) => catCounts[b] - catCounts[a])[0];
  w.eval('state.view="shop"; state.cat=' + JSON.stringify(bigCat) + '; state.retailer=null; state.query=""; state.shopPage=1; state.shopPageKey=null; render();');
  const cards1 = doc.querySelectorAll("#app article.card").length;
  const pager = doc.querySelector(".shop-pager");
  const range1 = doc.querySelector(".pager-range");
  let pagerOk = cards1 === 24 && !!pager && !!range1 && /Showing 1–24 of/.test(range1.textContent);
  let shopDetail = "category " + bigCat + " (" + catCounts[bigCat] + " products): page 1 cards " + cards1 +
    ", pager " + (pager ? "present" : "absent") + ", range " + (range1 ? JSON.stringify(range1.textContent.trim()) : "absent");
  if (pagerOk) {
    const btn2 = pager.querySelector('[data-shoppage="2"]');
    if (!btn2) { pagerOk = false; shopDetail += "; no page 2 button"; }
    else {
      btn2.dispatchEvent(new w.MouseEvent("click", { bubbles: true }));
      await sleep(30);
      const cards2 = doc.querySelectorAll("#app article.card").length;
      const range2 = doc.querySelector(".pager-range");
      const moved = range2 && /Showing 25–/.test(range2.textContent);
      pagerOk = cards2 === 24 && !!moved;
      shopDetail += "; page 2 cards " + cards2 + ", range " + (range2 ? JSON.stringify(range2.textContent.trim()) : "absent");
    }
  }
  report(pagerOk, "shop view", shopDetail);

  /* ---- Check 7: subcategory chips filter the category list ---- */
  const staplesTotal = products.filter(p => p.pub === "staples").length;
  w.eval('state.view="shop"; state.cat="staples"; state.retailer=null; state.query="";' +
    ' if ("subcat" in state) state.subcat=null; state.shopPage=1; state.shopPageKey=null; render();');
  const chips = Array.from(doc.querySelectorAll(".subchip"));
  const flatChip = chips.find(c => /Flat benches/.test(c.textContent));
  let chipOk = false;
  let chipDetail = "staples category (" + staplesTotal + " products): " + chips.length + " chips rendered";
  if (!flatChip) {
    chipDetail += "; no Flat benches chip found";
  } else {
    const m = flatChip.textContent.match(/·\s*(\d+)/);
    const want = m ? parseInt(m[1], 10) : null;
    const headBefore = (doc.querySelector(".panel h2") || {}).textContent || "";
    flatChip.dispatchEvent(new w.MouseEvent("click", { bubbles: true }));
    await sleep(30);
    const cardsF = doc.querySelectorAll("#app article.card").length;
    const headAfter = (doc.querySelector(".panel h2") || {}).textContent || "";
    const countLine = Array.from(doc.querySelectorAll(".panel p")).map(p => p.textContent).find(t => /products? tracked/.test(t)) || "";
    /* The render rebuilds the DOM, so the chip element held from
       before the click is detached; re-query it to judge its state. */
    const chipNow = Array.from(doc.querySelectorAll(".subchip")).find(c => /Flat benches/.test(c.textContent));
    const active = !!chipNow && (chipNow.classList.contains("current") || chipNow.getAttribute("aria-pressed") === "true");
    chipDetail += "; before heading " + JSON.stringify(headBefore.trim()) +
      "; chip count " + want + "; after: cards " + cardsF + ", heading " + JSON.stringify(headAfter.trim()) +
      ", count line " + JSON.stringify(countLine.trim()) + ", chip active " + (active ? "yes" : "no");
    chipOk = want !== null && cardsF === want && /Flat benches/.test(headAfter) &&
      new RegExp("^" + want + " products? tracked").test(countLine.trim()) && active;
    if (chipOk) {
      chipNow.dispatchEvent(new w.MouseEvent("click", { bubbles: true }));
      await sleep(30);
      const cardsBack = doc.querySelectorAll("#app article.card").length;
      const countBack = Array.from(doc.querySelectorAll(".panel p")).map(p => p.textContent).find(t => /products? tracked/.test(t)) || "";
      const restored = cardsBack === 24 && new RegExp("^" + staplesTotal + " products? tracked").test(countBack.trim());
      chipDetail += "; second click restores: cards " + cardsBack + ", count line " + JSON.stringify(countBack.trim());
      chipOk = restored;
    }
  }
  report(chipOk, "subcategory chip filter", chipDetail);

  const failed = results.filter(r => !r.ok);
  console.log("render gate: " + (results.length - failed.length) + "/" + results.length + " checks passed" +
    (pageErrors ? " (" + pageErrors + " page script errors logged by the DOM, informational)" : ""));
  if (failed.length) {
    console.log("render gate: FAILED — publish must not proceed");
    process.exit(1);
  }
  console.log("render gate: PASSED");
  process.exit(0);
}

/* Exported for synthetic proofs of the related pool judgement;
   running the file directly still runs the gate exactly as before. */
if (require.main === module) {
  main().catch(e => { console.error("render gate: crashed: " + (e && e.stack || e)); process.exit(1); });
}
module.exports = { normalizeSubcat, subcatKey, audienceKey, generationKey, brandKey,
  relatedPool, relatedAttainable, relatedShortFault, RELATED_SLOTS, RELATED_BRAND_CAP };

#!/usr/bin/env node
/* extract_detail.js — data split for the Canada Home Gym Price Watch
   public catalogue (Dec 4, 2026). Runs in the repo, no argument, AFTER
   tools/extract_photos.py has run and its index-new.html has been moved
   over index.html. It reads the repo's index.html and:
     1. Runs the page's own latestCheckDate(), computeDrops() and
        computeRecentChanges() against the full embedded data and
        injects their results as window.__HIST_SPLIT in a small script
        placed before the main script, so the Drops view and the home
        page What changed section render identically without any
        product history in the first load.
     2. Writes every product's full checks and features to
        assets/detail/<slug>.json ({"checks":[...],"features":[...]}),
        the file the product page and comparison views load on open.
     3. Rewrites index.html in place of the old checks and features:
        checks become [], features keep only the first load subset rows
        (the delivery source, the plate rate and basis rows, the
        flooring sold as and coverage rows, and the must have filter
        rows, each trimmed to the fields the first load readers use),
        and each product gains featCount (full feature row count) and
        featStated (rows whose status is not "not_stated").
   The rewrite is surgical: only the checks and features spans of each
   product object are replaced; every other byte is untouched.
   It writes index-new.html (same convention as extract_photos.py) and
   verifies the split before exiting: any mismatch exits nonzero so
   the publish stops instead of shipping a broken split. */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const SRC = "index.html";
const OUT = "index-new.html";
const DETAIL_DIR = path.join("assets", "detail");

/* The first load subset: feature_key -> fields kept. Every other
   feature row, and every other field of these rows, moves to the
   product's detail file. The kept fields are exactly the ones the
   first load readers touch: deliverySourceOf (delivery.source),
   plateFeatureRate (price_per_lb status/value), platePriceBasis
   (plate_sold_as, plate_range, included_attachments status/value/
   detail), flooringUnitLine (flooring_sold_as, flooring_coverage
   status/value), evaluateFullFilters must have rows (status/label),
   and statedFieldCount is served by featStated instead. */
const SUBSET_FIELDS = {
  delivery: ["source"],
  price_per_lb: ["status", "value"],
  plate_sold_as: ["status", "value"],
  plate_range: ["status", "value"],
  included_attachments: ["status", "value", "detail"],
  flooring_sold_as: ["status", "value"],
  flooring_coverage: ["status", "value"],
  smith_machine: ["status", "label"],
  functional_trainer: ["status", "label"],
  lat_pulldown: ["status", "label"],
  cable_row: ["status", "label"],
  power_rack: ["status", "label"],
  pull_up_bar: ["status", "label"],
  landmine: ["status", "label"],
  dip_attachment: ["status", "label"],
  leg_developer: ["status", "label"],
  plate_storage: ["status", "label"],
  press_arms: ["status", "label"]
};

function fail(msg) {
  console.error("extract_detail: FAILED: " + msg);
  process.exit(1);
}

/* String aware bracket matching: returns the index just past the
   bracket that closes the one at buf[k]. */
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
  throw new Error("unbalanced brackets at " + k);
}

function main() {
  const html = fs.readFileSync(SRC, "utf8");
  const srcBytes = Buffer.byteLength(html, "utf8");

  const pIdx = html.indexOf("var PRODUCTS = ");
  if (pIdx < 0) fail("var PRODUCTS not found");
  const arrStart = pIdx + "var PRODUCTS = ".length;
  if (html[arrStart] !== "[") fail("PRODUCTS is not an array");
  const arrEnd = matchSpan(html, arrStart, "[", "]");
  const products = JSON.parse(html.slice(arrStart, arrEnd));
  if (!Array.isArray(products) || !products.length) fail("PRODUCTS empty");

  /* ---- Step 1: precompute the week views with the page's own code.
     The main script runs in a vm with absorbing DOM stubs; only the
     three pure functions are called afterwards. ---- */
  const scriptOpen = html.lastIndexOf("<script>", arrStart);
  const scriptClose = html.indexOf("</script>", arrEnd);
  if (scriptOpen < 0 || scriptClose < 0) fail("main script not located");
  const scriptText = html.slice(scriptOpen + "<script>".length, scriptClose);

  function stubEl() {
    return {
      innerHTML: "", textContent: "", className: "", value: "", checked: false,
      style: {}, dataset: {},
      classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
      addEventListener() {}, removeEventListener() {},
      querySelector() { return null; }, querySelectorAll() { return []; },
      setAttribute() {}, getAttribute() { return null; },
      appendChild() {}, remove() {}, focus() {}, scrollIntoView() {},
      closest() { return null; }
    };
  }
  const sandbox = {};
  sandbox.window = sandbox;
  sandbox.self = sandbox;
  sandbox.globalThis = sandbox;
  sandbox.console = console;
  sandbox.document = {
    getElementById() { return stubEl(); },
    querySelector() { return null; },
    querySelectorAll() { return []; },
    createElement() { return stubEl(); },
    addEventListener() {},
    body: stubEl(),
    documentElement: stubEl()
  };
  sandbox.localStorage = { getItem() { return null; }, setItem() {}, removeItem() {} };
  sandbox.location = { hash: "", href: "https://canadahomegym.ca/", search: "", pathname: "/" };
  sandbox.history = { replaceState() {}, pushState() {} };
  sandbox.navigator = { userAgent: "extract_detail" };
  sandbox.addEventListener = function () {};
  sandbox.removeEventListener = function () {};
  sandbox.scrollY = 0;
  sandbox.scrollTo = function () {};
  sandbox.setTimeout = setTimeout;
  sandbox.clearTimeout = clearTimeout;
  sandbox.fetch = function () { return Promise.reject(new Error("no fetch in extract_detail")); };
  vm.createContext(sandbox);
  try {
    vm.runInContext(scriptText, sandbox, { filename: "catalogue-script.js" });
  } catch (e) {
    /* The init tail may still throw against the stubs; the data and
       function definitions are what matter, and the calls below are
       the real test. */
    console.error("extract_detail: note: script init ended with: " + (e && e.message));
  }
  if (typeof sandbox.latestCheckDate !== "function" ||
      typeof sandbox.computeDrops !== "function" ||
      typeof sandbox.computeRecentChanges !== "function") {
    fail("page view functions not available after script run");
  }
  const latest = sandbox.latestCheckDate();
  const drops = sandbox.computeDrops().map(function (d) {
    return { slug: d.p.slug, prevCents: d.prevCents, prevDate: d.prevDate,
             nowCents: d.nowCents, nowDate: d.nowDate, dropCents: d.dropCents, pct: d.pct };
  });
  const recent = sandbox.computeRecentChanges().map(function (c) {
    return { slug: c.p.slug, kind: c.kind, curCents: c.curCents, prevCents: c.prevCents,
             change: c.change, date: c.date, unitLabel: c.unitLabel, unitPrev: c.unitPrev,
             unitCur: c.unitCur, entryLabel: c.entryLabel, perUnitLabel: c.perUnitLabel };
  });
  if (!latest) fail("latestCheckDate returned nothing");
  const splitGlobal = { latest: latest, drops: drops, recent: recent };
  const splitScript = "<script>window.__HIST_SPLIT = " + JSON.stringify(splitGlobal) + ";</script>\n";

  /* ---- Step 2 and 3: write the detail files and rewrite the spans.
     Work from the end of the file backwards so offsets stay valid. */
  fs.mkdirSync(DETAIL_DIR, { recursive: true });
  let detailBytes = 0, totalChecks = 0, totalFeatures = 0;
  let out = html;
  for (let i = products.length - 1; i >= 0; i--) {
    const p = products[i];
    const checks = p.checks || [];
    const features = p.features || [];
    totalChecks += checks.length;
    totalFeatures += features.length;

    const detailJson = JSON.stringify({ checks: checks, features: features });
    fs.writeFileSync(path.join(DETAIL_DIR, p.slug + ".json"), detailJson);
    detailBytes += Buffer.byteLength(detailJson, "utf8");

    /* Locate this product's object span inside the array by walking
       forward from the array start is O(n^2) on 2,104 products; the
       spans were instead found in one forward pass below. */
    void p;
  }

  /* One forward pass to find every product object's checks and
     features spans, then apply replacements back to front. */
  const spans = [];
  {
    let k = arrStart + 1;
    for (let i = 0; i < products.length; i++) {
      while (k < arrEnd && html[k] !== "{") k++;
      const objStart = k;
      const objEnd = matchSpan(html, objStart, "{", "}");
      spans.push({ objStart: objStart, objEnd: objEnd });
      k = objEnd;
    }
  }
  const replacements = [];
  for (let i = 0; i < products.length; i++) {
    const p = products[i];
    const features = p.features || [];
    const subset = [];
    for (const f of features) {
      const fields = SUBSET_FIELDS[f.feature_key];
      if (!fields) continue;
      const row = { feature_key: f.feature_key };
      for (const fld of fields) if (fld in f) row[fld] = f[fld];
      subset.push(row);
    }
    const featStated = features.filter(function (f) { return f.status !== "not_stated"; }).length;
    const newSpan = '"checks":[],"features":' + JSON.stringify(subset) +
      ',"featCount":' + features.length + ',"featStated":' + featStated;

    const o = spans[i];
    const objText = html.slice(o.objStart, o.objEnd);
    const cIdx = objText.indexOf('"checks":');
    const fIdx = objText.indexOf('"features":');
    if (cIdx < 0 || fIdx < 0 || fIdx < cIdx) fail("checks/features spans not found for " + p.slug);
    const cArrEnd = matchSpan(objText, cIdx + '"checks":'.length, "[", "]");
    void cArrEnd;
    const fArrEnd = matchSpan(objText, fIdx + '"features":'.length, "[", "]");
    replacements.push({ start: o.objStart + cIdx, end: o.objStart + fArrEnd, text: newSpan, slug: p.slug });
  }
  /* Assemble the output in one forward pass (the injection point and
     every replacement are in ascending offset order: the main script
     tag sits before the PRODUCTS data, and every replacement is
     inside the data, after the tag). Splicing a 100+ MB string once
     per product would copy the whole file thousands of times. */
  {
    const edits = [{ start: scriptOpen, end: scriptOpen, text: splitScript }]
      .concat(replacements)
      .sort(function (a, b) { return a.start - b.start; });
    const parts = [];
    let pos = 0;
    for (const e of edits) {
      parts.push(out.slice(pos, e.start));
      parts.push(e.text);
      pos = e.end;
    }
    parts.push(out.slice(pos));
    out = parts.join("");
  }

  fs.writeFileSync(OUT, out);
  const outBytes = Buffer.byteLength(out, "utf8");

  /* ---- Verify the split before anyone ships it. ---- */
  const vHtml = fs.readFileSync(OUT, "utf8");
  const vIdx = vHtml.indexOf("var PRODUCTS = ");
  const vArrStart = vIdx + "var PRODUCTS = ".length;
  const vArrEnd = matchSpan(vHtml, vArrStart, "[", "]");
  const vProducts = JSON.parse(vHtml.slice(vArrStart, vArrEnd));
  if (vProducts.length !== products.length) fail("verify: product count changed");
  let vChecks = 0, vFeatures = 0;
  for (let i = 0; i < vProducts.length; i++) {
    const vp = vProducts[i], op = products[i];
    if (vp.slug !== op.slug) fail("verify: product order changed at " + i);
    if (!Array.isArray(vp.checks) || vp.checks.length !== 0) fail("verify: checks not emptied for " + vp.slug);
    if (vp.featCount !== (op.features || []).length) fail("verify: featCount wrong for " + vp.slug);
    const det = JSON.parse(fs.readFileSync(path.join(DETAIL_DIR, vp.slug + ".json"), "utf8"));
    if (JSON.stringify(det.checks) !== JSON.stringify(op.checks || [])) fail("verify: detail checks differ for " + vp.slug);
    if (JSON.stringify(det.features) !== JSON.stringify(op.features || [])) fail("verify: detail features differ for " + vp.slug);
    vChecks += det.checks.length;
    vFeatures += det.features.length;
  }
  if (vChecks !== totalChecks) fail("verify: total checks " + vChecks + " != " + totalChecks);
  if (vFeatures !== totalFeatures) fail("verify: total features " + vFeatures + " != " + totalFeatures);
  if (vHtml.indexOf("window.__HIST_SPLIT") < 0) fail("verify: __HIST_SPLIT missing");
  const m = /window\.__HIST_SPLIT = (\{.*?\});<\/script>/.exec(vHtml);
  if (!m) fail("verify: __HIST_SPLIT not parseable");
  const vg = JSON.parse(m[1]);
  if (vg.latest !== latest || vg.drops.length !== drops.length || vg.recent.length !== recent.length) {
    fail("verify: __HIST_SPLIT content mismatch");
  }
  console.log("extract_detail: OK");
  console.log("Products: " + products.length + ", checks moved: " + totalChecks + ", feature rows moved: " + totalFeatures);
  console.log("Precompute: latest " + latest + ", drops " + drops.length + ", recent changes " + recent.length);
  console.log("index.html bytes: " + srcBytes + " -> " + outBytes + " (saved " + (srcBytes - outBytes) + ")");
  console.log("Detail files total bytes: " + detailBytes + " across " + products.length + " files in assets/detail/");
}

main();

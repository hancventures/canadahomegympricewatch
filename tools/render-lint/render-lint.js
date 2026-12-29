#!/usr/bin/env node
/* render-lint.js — rendered lint for Canada Home Gym Price Watch
   (built Dec 11, 2026, Troy direction: find and fix issues without
   him prompting by screenshot).

   Renders the EXACT candidate (export.html, or a split candidate
   directory holding index.html plus assets/detail) with the page's
   own code in jsdom, the way render-gate.js and
   measure-product-pages.js do, and reports named fault classes
   with counts, affected page counts and rendered evidence
   examples. It never string-searches the source file for verdicts:
   every judgement is made on the rendered DOM (#app subtree) plus
   the embedded product record (window.PRODUCTS, plus split detail
   files when present) as the reference the rendered page is judged
   against, exactly as the gate uses it. Read-only: it edits no
   artifact, writes no price checks and publishes nothing. Its only
   write is the optional output JSON.

   Usage:
     node --max-old-space-size=4096 render-lint.js <export.html or split candidate dir> [output.json]
   Exit 0 when no fault class has a count, 1 when any does (or on
   a crash / missing candidate). With no output path, JSON goes to
   stdout and the summary table to stderr.

   Dependencies: jsdom, declared in the sibling package.json at the
   same version as render-gate (^31.0.1). Resolution order: this
   folder's own node_modules, then ../render-gate/node_modules
   (reused, so no second install is needed in this workspace),
   then a bare "jsdom" require.

   Coverage: every product page in the record (hash routing,
   #product=<slug>), plus section pages discovered from the
   rendered header nav (Shop / Compare / Drops / Guides / How this
   works buttons, clicked to learn the view each opens): home
   (Shop with cat=all), Shop for each category in the record,
   paged through every pager page so every card is seen once,
   Drops, Compare for each rendered category button, Guides index
   plus each guide opened from its Read the guide button, and How
   this works. Routes rendered are listed in the output.

   Reference date ("as of"): the latest checked date in the record
   (the export's own date proxy; Dec 11, 2026 on the baseline
   export), overridable with RENDER_LINT_AS_OF=YYYY-MM-DD. Stale
   and expired-sale judgements use it, so a rerun on the same
   export reproduces the same baseline.

   Visible rendered text: #app only, text nodes verbatim with a
   newline at block boundaries (block tags, inline display:block,
   and classes the stylesheet renders as blocks: src, secsrc,
   nsline, related-meta). Select menus (compare pickers, province
   list), SVG chart point titles and display:none subtrees are
   excluded: they are not visible copy. That exclusion is a limit:
   copy that only appears after opening a menu or hovering a chart
   point is not linted.

   Definition tightening (Dec 11, 2026 fix pass, with reasons):
   - delivered_equal: a free shipping threshold the shelf price
     meets proves free shipping for that order even when the same
     line says shipping is calculated (the calculated wording
     governs orders under the threshold). Region qualified
     thresholds still do not prove it.
   - counts_disagree: a Compare heading in the scoped form
     "Comparing N of the M eligible products, from T tracked in
     <category>" is judged on T against the category total and
     M not exceeding T, because the eligible pool is a real subset
     (same comparison group), not the whole category.
   - stitched repeated_phrase: a 4 word gram repeated across
     separate sentences or clauses, in a list, in measurement
     figures, or in attribution wording (stated on the product
     page and the like) is legitimate copy, not template stitching.
     The fault is a gram repeated inside one sentence or clause.
   - stitched camel_glue: known brand and product camel names
     (FitPass, WiFi, iFit and the curated list in stitchedChecks)
     are names, not glue. Unknown camel tokens still fault.
   - stitched doubled_word: "20 in in width" is a unit followed
     by a preposition, not a doubled word.
   - orphaned dangling_end: a line ending in the noun add-on or
     add on is complete, not dangling.
   - empty_sections: a heading followed by a list or table with
     stated rows is not empty even when the rows are short
     (checklist rows reading label plus Included).
   - stitched repeated_phrase: a stock change line naming the
     from and to states, and quoted retailer wording carried as
     evidence of a contradiction, repeat a phrase legitimately.
   - terms_unnamed: a general site statement that no seller states
     a figure is not one retailer's terms, so it names no retailer.
   - hidden_ties drops_row_tie (Dec 14, 2026): rows tied on percent
     and dollars fault only when either row lacks a visible Tied
     marker. A marked tie is not hidden; unmarked ties still fault.
   - terms_unnamed (Dec 14, 2026): Warranty named only inside a
     Not stated field list is a missing field name, not a warranty
     term line, and names no retailer. Actual warranty terms still
     fault unnamed.
   - related_cross_subcategory: same subcategory alternatives are
     counted only where they pass the standing presentation gate
     (photo, and stated fields at least a third of the category
     template, verdict products exempt), because a cross tile
     filling a slot the gate left open is the accepted fallback,
     not a ranking fault.

   Fault classes (count = occurrences unless stated; pages =
   distinct rendered pages/routes carrying at least one):
    1 duplicated_facts — one fact stated in more blocks than the
      trim rule allows. Shapes: lowest_in_answer_history_verdict
      (lowest claim/figure in answer sentence AND price-history
      summary AND verdict block); stock_in_answer_summary_third
      (stock state in answer AND summary Stock row AND a third
      block: history current-stock line or verdict);
      check_date_in_answer_summary_verdict (checked date in answer
      AND summary Last checked AND verdict Latest check, i.e.
      beyond answer plus history); price_in_answer_headline_verdict
      (current price figure in answer AND headline price AND
      verdict); regular_saving_in_regline_and_verdict (same saving
      amount in the below-regular line AND verdict);
      alert_cta_three_times (alert callout plus Get a price alert
      section plus Set up this alert button on one page);
      card_lowest_equals_shelf (Shop card Lowest seen figure equal
      to the card shelf price, the same figure twice on the card).
    2 two_savings_bases — one page/column claims a saving against
      was/regular/compare-at/base AND a saving/timing amount
      against the lowest recorded (above/below lowest, recorded
      high), two bases for one saving story.
    3 delivered_equal — a Total with delivery / delivered total
      line equal to the shelf price while the rendered delivery
      text in the same card/page states shipping nonzero,
      calculated/paid at checkout, threshold-unmet or not stated;
      or any line claiming delivered equals shelf. A proven free
      shipping line (free shipping stated, no negation, no
      calculated/paid wording, any stated threshold met) clears it.
    4 empty_sections — rendered h2/h3/h4 (outside cards, drop rows
      and tables) whose following content is empty, or only a
      not-stated line plus a source line, or only a button.
    5 disclosure_against_record — affiliate/commission disclosure
      naming a retailer that is not the page's retailer and has no
      outbound link on the page; or disclosure on a product page
      whose outbound links carry no affiliate marker. The How this
      works page is exempt: it is the disclosure page itself.
    6 headline_eligibility — biggest-drop card, Drops rows and
      What changed drop entries judged on: definite in-stock in
      the record, floor at least $5 down AND at least 1 percent
      down on the rendered was/now figures, now price equal to the
      record price, delivered claim only where shipping is proven
      (class 3 shipping test), and the biggest-drop card actually
      carrying the largest dollar drop among eligible Drops rows.
      Count = claims with at least one failing reason.
    7 hidden_ties — a claimed best/lowest/biggest naming one
      winner while another ties it silently: biggest-drop dollar
      tie among eligible drops; Drops rows tied on percent and
      dollars; compare cmp-best cell tied on the row measure with
      an unmarked cell (shelf price, lowest seen, regular saving
      amount rows only, where the measure is unambiguous);
      variant lowest-price tie where Price is for names one of two
      or more variants at the headline price.
    8 feature_source_disagreement — a feature section source line
      whose scope does not cover its rendered rows' own record
      sources (section claims retailer page only while a row's
      source is the maker/other, or lists sources a row is not
      under, or one date while rows carry other dates); or a
      source line naming a different retailer than the page/column.
      Row-to-record matching is by rendered label within the
      section's feature group; unmatched labels are reported in
      extra, not faulted.
    9 related_cross_subcategory — related tile from a different
      subcategory (record group, else machineType, case-folded)
      or different category than the host, where at least 4 other
      same-subcategory products existed to fill the block. The
      record carries no audience field, so audience is judged only
      by explicit audience tokens in both names (women/men/kids)
      differing; that proxy limit is stated in the output.
   10 stale_unmarked — latest check (rendered Last checked, else
      record checked) older than 14 days before the reference date
      with no stale marking rendered (stale / may have changed /
      not checked since wording; the date alone is not a marking).
      Age distribution for all products is in extra.
   11 expired_sale_end — rendered sale/offer end date before the
      reference date still shown as current.
   12 price_match_unnamed_or_no_terms — every rendered price
      match/matching claim is inventoried by form in extra; the
      fault count is claims whose line names no retailer and/or
      states no terms (duration, conditions, difference, refund,
      competitor). Page context is shown in evidence but does not
      clear the line-level naming test.
   13 orphaned_lines — visible line units (p/li/td/th/dt/dd and
      labelled line classes) that are a bare figure with no label,
      end mid-phrase (conjunction/preposition/comma/colon), start
      with a dangling separator, or a table/feature row with an
      empty label or empty value. Buttons, headings, card names
      and prices (labelled by card context) are excluded.
   14 photo_missing_or_crop_risk — product page or card/row/column
      with no rendered photo img (or a nophoto label), plus
      crop-risk styling detectable in DOM: computed object-fit
      cover on a product/card photo, or a stylesheet rule matching
      the img that sets object-fit:cover. Limit: jsdom cannot
      measure pixels, so actual cropping, aspect distortion in a
      real browser and photo content are not judged.
   15 stitched_or_doubled_copy — glued Source:/Sources: (preceding
      character not whitespace in block-aware text), doubled word
      in one line, a 4-plus-word phrase repeated in one block,
      camel glue (lowercase-to-uppercase join inside a word that
      is not a known brand/name token from the record), missing
      space after a full stop before a capital, and internal-note
      phrases rendered (both ways, never resolved, TODO and kin).
   16 counts_disagree — a rendered count disagreeing with the
      record scope it claims: home total, home category tiles,
      Shop category tracked count and pager total, subcategory
      chip counts summing below the category total (ungrouped
      remainder), Drops header count vs rows vs record drops,
      compare Comparing N vs Shop category total, home retailer
      count vs record retailers. Every surface count checked is
      tabled in extra, agreeing or not.
   17 terms_unnamed — shipping, warranty, returns or price-match
      terms line naming neither a retailer/maker name nor a
      retailer/maker role in the line itself. Role-only naming
      (the retailer's terms) is counted separately in extra and
      not faulted. Compare cells are exempt (the column header
      names the retailer); guides/how guidance is exempt.
   18 was_at_or_below_current — was/regular rendered at or below
      the current price while presented as a saving (below-regular
      line, Was/Now drop line, compare regular saving) or struck
      through (s/del element).
   19 stock_disagreement — gate check 4 logic on every product
      page: summary Stock row, history current-stock line, verdict
      stock phrases, plus the answer sentence stock phrase; two
      different definite current values fault. Unclear/not-stated
      claims carry no value. Dated change-log entries are history
      and excluded.
   20 answer_vs_price_box — answer sentence price, retailer, read
      date or lowest claim disagreeing with the headline price,
      page retailer, Last checked date or record lowest.
   21 tile_vs_page_price — Shop card, related tile, Drops now,
      home biggest-drop now, What changed now and compare head
      price against that product's own rendered headline price.
      Line cards are judged on their From price; a per-unit rate
      with no From price is skipped and counted in extra.
   22 not_stated_standalone_chips — childless elements whose text
      is exactly Not stated, product pages (measure-tool scope).
   23 not_stated_long_phrase — Not stated on the retailer page
      occurrences, product pages (measure-tool scope).
   24 headline_no_variant_match — variant-carrying product whose
      rendered headline price matches no rendered variant price in
      Ways it is sold (record variants when no table renders).
      Every slug is listed in extra with retailer, headline and
      variant prices.
   25 render_failure — a product or section page that did not
      render to its expected view.
   Shorter pages checks (Dec 11, 2026, Troy standing rule that every
   fix becomes a standing check the same day). Folded facts stay in
   the page and stay linted by every class above; these classes judge
   what sits open before a tap:
   26 related_count — a product page whose Related products block
      does not render exactly 4 anchors.
   27 folded_sections — price history detail not folded behind its
      summary line with the history summary lines open, or a
      Specifications or Feature checklist section with more than
      three stated rows not folded the same way with three rows open,
      or a fold rendered open on arrival.
   28 alert_fold — the alert ask missing or repeated, or the alert
      form not folded behind its one visible summary line.
   29 first_screen_order — photo, answer sentence, headline price
      and buy action out of that order, the buy action after the
      alert callout, any of them inside a fold, or no phone width
      photo height cap in the stylesheet. Limit: jsdom cannot
      measure pixels, so this judges order and the cap rule, not a
      rendered fold line. The 390px model lives in
      measure-open-pages.js.
   30 chart_dot_crowding — the price history chart (Dec 28, 2026
     chart fix, a standing check the day the fix landed): dots
     must be thinned to the settled marks (first settled read,
     each settled price change, latest settled read, settled with
     the site's own settledChangeReads rule so the chart and the
     change log agree), and the red lowest marker must number
     exactly one on a moving chart and zero on a flat chart.
     Expected counts are recomputed from the record, never read
     off the chart's own claims. Judged on the default All
     records view the page loads with; a page settling to one
     point keeps the legacy centred dot and is out of scope.
*/
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

let JSDOM, VirtualConsole, jsdomSource;
try {
  ({ JSDOM, VirtualConsole } = require(path.join(__dirname, "node_modules", "jsdom")));
  jsdomSource = "render-lint/node_modules";
} catch (e1) {
  try {
    ({ JSDOM, VirtualConsole } = require(path.join(__dirname, "..", "render-gate", "node_modules", "jsdom")));
    jsdomSource = "render-gate/node_modules (reused)";
  } catch (e2) {
    ({ JSDOM, VirtualConsole } = require("jsdom"));
    jsdomSource = "bare jsdom require";
  }
}

const sleep = ms => new Promise(r => setTimeout(r, ms));
const clean = s => String(s == null ? "" : s).replace(/\s+/g, " ").trim();
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const MONTH_IDX = {}; MONTHS.forEach((m, i) => MONTH_IDX[m] = i);

function moneyFmt(cents) {
  const neg = cents < 0; cents = Math.abs(Math.round(cents));
  const d = String(Math.floor(cents / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return (neg ? "-$" : "$") + d + "." + String(cents % 100).padStart(2, "0");
}
function moneyAll(text) {
  const out = []; const re = /\$\s*([\d,]+(?:\.\d{1,2})?)/g; let m;
  while ((m = re.exec(text || ""))) out.push(Math.round(parseFloat(m[1].replace(/,/g, "")) * 100));
  return out;
}
function moneyFirst(text) { const a = moneyAll(text); return a.length ? a[0] : null; }
function fmtDate(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || "");
  return m ? MONTHS[Number(m[2]) - 1] + " " + Number(m[3]) + ", " + m[1] : null;
}
function parseDateText(text, refYear) {
  if (!text) return null;
  let m = /\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})\b/.exec(text);
  if (m) return m[3] + "-" + String(MONTH_IDX[m[1]] + 1).padStart(2, "0") + "-" + String(Number(m[2])).padStart(2, "0");
  m = /\b(\d{4})-(\d{2})-(\d{2})\b/.exec(text);
  if (m) return m[0];
  m = /\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+(\d{1,2})(?:st|nd|rd|th)?\b/.exec(text);
  if (m && refYear) return refYear + "-" + String(MONTH_IDX[m[1]] + 1).padStart(2, "0") + "-" + String(Number(m[2])).padStart(2, "0");
  return null;
}
function daysBetween(isoA, isoB) {
  const a = Date.parse(isoA + "T00:00:00Z"), b = Date.parse(isoB + "T00:00:00Z");
  return Math.round((b - a) / 86400000);
}
function countOccurrences(text, needle) {
  if (!needle) return 0; let n = 0, i = 0;
  while ((i = text.indexOf(needle, i)) !== -1) { n++; i += needle.length; }
  return n;
}
function snippet(text, max) {
  const t = clean(text); max = max || 220;
  return t.length > max ? t.slice(0, max - 1) + "…" : t;
}

/* Gate check 4 stock logic, verbatim in spirit: a claim only counts
   as a stock VALUE when it states one definitely. */
function stockState(text) {
  if (text == null) return null;
  const t = " " + String(text).toLowerCase().replace(/\s+/g, " ") + " ";
  if (/unclear/.test(t)) return "unclear";
  if (/not stated|not recorded|stock not/.test(t)) return "not stated";
  if (/pre[ -]?order|pre[ -]?sale/.test(t)) return "pre-order";
  if (/out of stock|out-of-stock|sold out|no longer available/.test(t)) return "out of stock";
  if (/back in stock|in stock|in-stock|only \d+ (unit|left)|units? left/.test(t)) return "in stock";
  const trimmed = t.trim();
  return trimmed ? "other: " + trimmed.slice(0, 60) : null;
}
function isDefinite(state) { return state && state !== "unclear" && state !== "not stated"; }
function stockStatesIn(text) {
  const out = []; if (!text) return out;
  const re = /pre[ -]?order|pre[ -]?sale|out of stock|out-of-stock|sold out|back in stock|in stock|in-stock/gi;
  let m; while ((m = re.exec(text))) { const s = stockState(m[0]); if (s && !out.includes(s)) out.push(s); }
  return out;
}

/* Block-aware visible text. */
const BLOCK_TAGS = new Set(["P","DIV","SECTION","ARTICLE","LI","UL","OL","TABLE","THEAD","TBODY","TR","TD","TH","H1","H2","H3","H4","H5","H6","DT","DD","DL","HEADER","FOOTER","FORM","BLOCKQUOTE","FIGURE","FIGCAPTION","ASIDE","NAV","MAIN","BUTTON","LABEL"]);
const BLOCK_CLASSES = new Set(["src","secsrc","nsline","related-meta","cmp-txt","photocap","hd-label","hd-name","hd-prices","hd-rec","drop-lab","cmp-headprice","cmp-headlab","cmp-verdict","cmp-record","cmp-ret","cmp-name","cmp-shelf","cmp-drop","cmp-labnote","hd-chip","view-chip","fchip","vchip","pconfirmed","lowestline","regline","dallin","unitline","answer-summary","headline-price","pv3-price","pv3-pricerow","pv3-eyebrow","pv3-name","pv3-stockline","pv3-regline","pv3-shipping","pv3-shipsrc","pv3-note","pv3-facts","pv3-ledger","pv3-checkrow","pv3-actions","pv3-photo-frame","photocap"]);
function isHiddenEl(el) {
  let n = el;
  while (n && n.nodeType === 1) {
    if (n.hasAttribute && n.hasAttribute("hidden")) return true;
    const st = n.getAttribute && n.getAttribute("style");
    if (st && /display\s*:\s*none/i.test(st)) return true;
    n = n.parentElement;
  }
  return false;
}
function renderedText(root) {
  let out = "";
  (function walk(node) {
    if (node.nodeType === 3) { out += node.nodeValue; return; }
    if (node.nodeType !== 1) return;
    const tag = node.tagName;
    if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT" || tag === "SELECT" || tag === "svg" || tag === "SVG") return;
    if (tag === "BR") { out += "\n"; return; }
    const st = node.getAttribute && node.getAttribute("style");
    if (st && /display\s*:\s*none/i.test(st)) return;
    if (node.hasAttribute && node.hasAttribute("hidden")) return;
    const cls = typeof node.className === "string" ? node.className.split(/\s+/) : [];
    const block = BLOCK_TAGS.has(tag) || cls.some(c => BLOCK_CLASSES.has(c)) ||
      (st && /display\s*:\s*block/i.test(st)) || (tag === "B" && node.parentElement && /fl/.test(node.parentElement.className || ""));
    if (block) out += "\n";
    for (const child of node.childNodes) walk(child);
    if (block) out += "\n";
  })(root);
  return out;
}
function visibleLines(root) {
  return renderedText(root).split("\n").map(s => s.replace(/\s+/g, " ").trim()).filter(Boolean);
}
/* Line units: leaf-ish block elements carrying one rendered line. */
function lineUnits(app) {
  const els = app.querySelectorAll("p, li, td, th, dt, dd, .src, .secsrc, .nsline, .dline, .regline, .dallin, .lowestline, .answer-summary, .unitline, .taxnote, .photocap, .related-meta, .hist-intro, .hist-flat, .cmp-txt, .cmp-note, .drop-line, .drop-amt, .lede, .positioning");
  const out = []; const seen = new Set();
  els.forEach(el => {
    if (seen.has(el) || isHiddenEl(el)) return;
    if (el.closest("select, svg")) return;
    if (el.querySelector("p, li, td, th")) return; /* container, its children are the lines */
    seen.add(el);
    const text = clean(renderedText(el));
    if (text) out.push({ el, text });
  });
  return out;
}

/* Fault registry. */
const CLASS_DEFS = [
  ["duplicated_facts", "Duplicated facts across blocks"],
  ["two_savings_bases", "Two savings bases on one page"],
  ["delivered_equal", "Delivered total equals shelf without proven free shipping"],
  ["empty_sections", "Empty sections"],
  ["disclosure_against_record", "Disclosure claims against the record"],
  ["headline_eligibility", "Headline eligibility / proven delivered price"],
  ["hidden_ties", "Hidden ties on a claimed best/lowest/biggest"],
  ["feature_source_disagreement", "Feature source disagreement"],
  ["related_cross_subcategory", "Cross-subcategory / cross-audience related tiles"],
  ["stale_unmarked", "Stale reads unmarked (>14 days)"],
  ["expired_sale_end", "Expired sale ends still rendered"],
  ["price_match_unnamed_or_no_terms", "Price match claims naming no retailer or no terms"],
  ["orphaned_lines", "Orphaned lines"],
  ["photo_missing_or_crop_risk", "Missing photos / photo crop-risk styling"],
  ["stitched_or_doubled_copy", "Stitched fragments and doubled phrases"],
  ["counts_disagree", "Counts disagreeing across surfaces"],
  ["terms_unnamed", "Terms lines unnamed"],
  ["was_at_or_below_current", "Was/regular at or below current presented as saving"],
  ["stock_disagreement", "Stock claims disagreeing on one page"],
  ["answer_vs_price_box", "Answer sentence figures against the price box"],
  ["tile_vs_page_price", "Tile price against page price"],
  ["not_stated_standalone_chips", "Standalone Not stated chips (product pages)"],
  ["not_stated_long_phrase", "Not stated on the retailer page (product pages)"],
  ["headline_no_variant_match", "Headline price matching no variant"],
  ["render_failure", "Pages that failed to render"],
  ["related_count", "Related products not exactly 4 anchors"],
  ["folded_sections", "Long sections not folded with summary lines open"],
  ["alert_fold", "Alert ask or folded alert form wrong"],
  ["first_screen_order", "Photo, price and buy first screen order or photo cap wrong"],
  ["shop_card_effort", "Shop card full terms, source line or duplicate route open"],
  ["shop_top_pager", "Shop page 1 has no pager before first card"],
  ["calculator_open", "Flooring calculator open rows or repeated terms"],
  ["compare_phone_effort", "Compare buy link, duplicate label or source row in table"],
  ["variant_rows_open", "Variant rows open over 6 or lowest form unnamed"],
  ["not_stated_open_long", "Not stated open copy over 180 characters"],
  ["source_lines_open", "Open source lines over 2 on product page"],
  ["alert_ask_repeated", "Alert ask repeated in open copy"],
  ["empty_verdict_block", "Verdict heading with no verdict"],
  ["home_category_buried", "Home category entry buried or retailer rail sideways"],
  ["drops_effort", "Drops sort choice missing or alert before rows"],
  ["guide_onward_missing", "Guide with no Shop or Compare onward action"],
  ["phone_overflow_guard", "Long token or inline wide element at phone width"],
  ["tap_target_phone", "Control minimum height under 44px at phone width"],
  ["other_store_unnamed", "Same name other store record unnamed on product page"],
  ["internal_note_rendered", "Internal recording note rendered to shoppers (Dec 13, 2026)"],
  ["unproven_save_claim", "Save claim not proven by a recorded selling price (Dec 13, 2026)"],
  ["filled_button_count", "More than one filled button on product first screen (Dec 13, 2026)"],
  ["sticky_tap_floor", "Sticky buy tap target under 48px or sticky bar on first screen (Dec 13, 2026)"],
  ["pink_red", "Lightened pink red in stylesheet or inline style, brand red is #D80621 (Dec 13, 2026)"],
  ["drops_stock_present", "Drops row with no recorded stock beside retailer (Dec 13, 2026)"],
  ["percent_precision", "Percent stated with decimal precision instead of about whole percent (Dec 13, 2026)"],
  ["method_wording_current", "How this works method wording outdated or incomplete (Dec 13, 2026)"],
  ["commission_statements", "Commission stated more than once on How this works (Dec 13, 2026)"],
  ["hero_mainstream_pick", "Home hero pick not mainstream or label wrong (Dec 13, 2026)"],
  ["red_pill_home", "Red pill chip on home hero (Dec 13, 2026)"],
  ["hero_price_proof", "Hero or Drops featured price without two agreeing buyable reads (Dec 17, 2026)"],
  ["chart_dot_crowding", "Price history chart dots not thinned to settled marks, or lowest marker count wrong (Dec 28, 2026)"],
  ["static_indexing", "Static product or category page missing, title or meta not unique, canonical not self, JSON-LD price not the record price, or fragment link on a static page (Dec 29, 2026)"]
];
const faults = new Map();
for (const [id, title] of CLASS_DEFS) {
  faults.set(id, { id, title, count: 0, pages: new Set(), examples: [], extra: {} });
}
function addFault(id, page, evidence, opts) {
  opts = opts || {};
  const f = faults.get(id);
  const n = opts.n || 1;
  f.count += n;
  if (page) f.pages.add(page);
  if (opts.shape) {
    f.extra.byShape = f.extra.byShape || {};
    f.extra.byShape[opts.shape] = (f.extra.byShape[opts.shape] || 0) + n;
    if (evidence) {
      f.extra.examplesByShape = f.extra.examplesByShape || {};
      const arr = f.extra.examplesByShape[opts.shape] = f.extra.examplesByShape[opts.shape] || [];
      if (arr.length < 50) arr.push({ page, evidence: snippet(evidence, 300) });
    }
  }
  if (f.examples.length < 10 && evidence) f.examples.push({ page, evidence: snippet(evidence, 300) });
}
function bumpExtra(id, key, sub, n) {
  const f = faults.get(id);
  f.extra[key] = f.extra[key] || {};
  f.extra[key][sub] = (f.extra[key][sub] || 0) + (n || 1);
}

/* Shared run context, filled in main(). */
const CTX = {
  retailers: [], retailerDisplay: [], brandTokens: new Set(), knownCamelTokens: new Set(),
  referenceDate: null, referenceYear: null, coverRules: [], mobilePhotoCap: false, mobilePhotoCapFaulted: false, tiles: [], headlineBySlug: {},
  bySlug: {}, products: [], countsTable: [], routesRendered: [], ageDist: {}, ageBuckets: {}, cssText: "", effortCssFaulted: {}
};

function shippingState(deliveryText, shelfCents) {
  const t = clean(deliveryText).toLowerCase();
  if (!t) return { state: "not_stated", reason: "no delivery text rendered" };
  const threshold = /free (?:shipping|delivery)[^.]{0,60}?(?:over|above|orders? of|minimum(?: order)? of)\s*\$\s*([\d,]+(?:\.\d{2})?)/.exec(t) ||
    /(?:orders? over|over)\s*\$\s*([\d,]+(?:\.\d{2})?)[^.]{0,60}?free (?:shipping|delivery)/.exec(t);
  const negated = /does not qualify for free|no free shipping|not free shipping|delivery charges apply|shipping (?:fees? )?(?:are |is )?calculated|calculated (?:at checkout|in the cart|by)|paid at checkout|shipping is paid|flat \$\s*[\d,]+ fee|plus shipping|shipping extra|freight (?:charge|fee|cost)|delivery fee of \$\s*[1-9]/.test(t);
  const notStated = /shipping (?:is )?not stated|delivery (?:is )?not stated|no figure is published|shipping terms are not stated|not stated on the retailer page/.test(t);
  if (threshold) {
    const need = Math.round(parseFloat(threshold[1].replace(/,/g, "")) * 100);
    if (shelfCents != null && shelfCents >= need && !/quebec and ontario|does not qualify for free|no free shipping/.test(t)) return { state: "proven_free", reason: "free-shipping threshold " + moneyFmt(need) + " met" };
    return { state: "nonzero_or_unproven", reason: "free shipping only over " + moneyFmt(need) };
  }
  if (/pickup only|no delivery charge|no delivery fee/.test(t) && /pickup/.test(t) && !negated) {
    return { state: "proven_free", reason: "pickup with no delivery charge stated" };
  }
  if (/free shipping|shipping is free|free delivery|delivery is free/.test(t) && !negated) {
    return { state: "proven_free", reason: "free shipping stated with no negation" };
  }
  if (negated) return { state: "nonzero_or_unproven", reason: "rendered delivery text states a charge or calculated/paid shipping" };
  if (notStated) return { state: "not_stated", reason: "shipping not stated in rendered delivery text" };
  return { state: "nonzero_or_unproven", reason: "no proven free shipping in rendered delivery text" };
}

function retailerNamedIn(text) {
  const t = clean(text);
  for (const r of CTX.retailers.concat(CTX.retailerDisplay)) {
    if (r && t.toLowerCase().includes(r.toLowerCase())) return r;
  }
  return null;
}
function termsNamed(text, brandHint) {
  const named = retailerNamedIn(text);
  if (named) return { kind: "name", who: named };
  if (brandHint && brandHint.length > 2 && new RegExp("\\b" + brandHint.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i").test(text)) {
    return { kind: "name", who: brandHint };
  }
  if (/\b(retailer|maker|manufacturer|brand|seller)(?:'s|’s|s')\b/i.test(text) ||
      /\bfrom the (retailer|maker|manufacturer)\b/i.test(text)) return { kind: "role", who: null };
  return { kind: "unnamed", who: null };
}

function emptySectionChecks(pageId, app) {
  const headings = Array.from(app.querySelectorAll("h2, h3, h4")).filter(h =>
    !h.closest("article.card, .drop-row, table, select") && !isHiddenEl(h));
  for (const h of headings) {
    const level = Number(h.tagName[1]);
    const parts = [];
    let sib = h.nextElementSibling;
    while (sib) {
      if (/^H[1-6]$/.test(sib.tagName) && Number(sib.tagName[1]) <= level) break;
      if (sib.tagName === "SECTION" && level === 3) break;
      parts.push(sib);
      sib = sib.nextElementSibling;
    }
    let content = parts.map(el => renderedText(el)).join("\n");
    const substantiveOf = (text) => text.split("\n").map(s => clean(s)).filter(Boolean)
      .filter(l => !/^(Compare|Read the guide|How this works|All changes this week|Set up this alert|Details|Alert|View details →|How to read this ▾)$/.test(l))
      .filter(l => !/^The retailer page does not state:/.test(l) &&
        !/^(Facts read from|Sources?:)/.test(l) && !/^Not stated/.test(l));
    if (substantiveOf(content).join(" ").length < 20 && h.parentElement &&
        clean(h.parentElement.textContent).length <= clean(h.textContent).length + 60) {
      const host = h.parentElement.closest("section, .panel") || h.parentElement;
      let widened = renderedText(host).replace(clean(h.textContent), "");
      if (substantiveOf(widened).join(" ").length < 20 && level <= 2) {
        let sib2 = host.nextElementSibling;
        while (sib2 && !/^H[12]$/.test(sib2.tagName)) { widened += "\n" + renderedText(sib2); sib2 = sib2.nextElementSibling; }
      }
      if (substantiveOf(widened).join(" ").length >= substantiveOf(content).join(" ").length) content = widened;
    }
    const lines = content.split("\n").map(s => clean(s)).filter(Boolean);
    const hasRows = parts.some(el => el.querySelectorAll && el.querySelectorAll("li, tr").length > 0);
    const substantive = hasRows ? lines : substantiveOf(content);
    const joined = substantive.join(" ");
    if (joined.length < 20) {
      addFault("empty_sections", pageId,
        "Heading \"" + clean(h.textContent) + "\" with content: " + (snippet(lines.join(" | "), 180) || "(none)"),
        { shape: lines.length ? "only_not_stated_or_source" : "no_content" });
      bumpExtra("empty_sections", "byHeading", clean(h.textContent).slice(0, 60));
    }
  }
}

function deliveredEqualChecks(pageId, app, surface) {
  app.querySelectorAll(".dallin").forEach(el => {
    if (isHiddenEl(el)) return;
    const text = clean(renderedText(el));
    const total = moneyFirst(text.replace(/^Total with delivery:/i, ""));
    const container = el.closest("article.card, .detail, td, li") || el.parentElement;
    let shelf = null;
    if (container) {
      const priceEl = container.querySelector(".headline-price, .pv3-price, .cp-tax.price, .linefrom, .cardprice");
      if (priceEl) shelf = moneyFirst(clean(priceEl.textContent));
    }
    const dline = container ? container.querySelector(".dline") : null;
    const ship = shippingState(dline ? clean(renderedText(dline)) : "", shelf);
    bumpExtra("delivered_equal", "dallinSeenBySurface", surface);
    if (total != null && shelf != null && total === shelf && ship.state !== "proven_free") {
      addFault("delivered_equal", pageId,
        text + " || shelf " + moneyFmt(shelf) + " || shipping: " + ship.reason +
        (dline ? " || " + snippet(clean(renderedText(dline)), 160) : ""),
        { shape: ship.state });
      bumpExtra("delivered_equal", "bySurface", surface);
    }
  });
}

function disclosureChecks(pageId, app, surface, hostProduct) {
  if (surface === "how") return;
  const lines = visibleLines(app).filter(l => /affiliate|commission/i.test(l) && /earn|affiliate|commission/i.test(l));
  const hrefs = Array.from(app.querySelectorAll("a[href]")).map(a => a.getAttribute("href") || "");
  const hasAffiliateLink = hrefs.some(h => /awin|affiliate|aff_id|ref=/i.test(h));
  for (const line of lines) {
    if (!/affiliate links|may earn|earns? (?:this site )?a commission|commission disclosure/i.test(line)) continue;
    const named = retailerNamedIn(line);
    if (named && hostProduct && named.toLowerCase() !== hostProduct.retailer.toLowerCase()) {
      const token = named.toLowerCase().replace(/[^a-z0-9]+/g, "");
      const linked = hrefs.some(h => h.toLowerCase().replace(/[^a-z0-9]+/g, "").includes(token.slice(0, 10)));
      if (!linked) {
        addFault("disclosure_against_record", pageId,
          "Disclosure names " + named + " on " + hostProduct.retailer + " page with no outbound link to it: " + line,
          { shape: "names_retailer_not_on_page" });
        continue;
      }
    }
    if (named && !hostProduct && surface !== "compare") {
      /* Section page disclosure naming a retailer: fault only when
         no product/link for that retailer is on the page at all. */
      if (!clean(app.textContent).includes(named) || !hrefs.length) {
        addFault("disclosure_against_record", pageId, line, { shape: "names_retailer_not_on_page" });
        continue;
      }
    }
    if (hostProduct && named && named.toLowerCase() === hostProduct.retailer.toLowerCase() && !hasAffiliateLink) {
      addFault("disclosure_against_record", pageId,
        "Disclosure for " + named + " but no affiliate-marked outbound link rendered: " + line,
        { shape: "disclosure_no_affiliate_link" });
    }
  }
}

const KNOWN_CAMEL_BRANDS = new Set(["dB","FitPass","WiFi","iFit","iFIT","ViaFit","PowerBlock","FedEx","CrossBox","DuraFirm","ClearView","ApeLink","ApeRails","YouTube","NordicTrack","MyRack","WaterRower","SmartRate","PressReader","FloorScore","SkiErg","RowErg","BikeErg","PowerMax","ClimbMill","AssaultRunner","LifeSpring","MagnaDrive","FlexDeck","LxWxH","LxW","InStock","OutOfStock","Nuobell","NUOBELL","SelectTech","Bowflex","ProForm","FreeMotion","LifeFitness","Precor","Matrix","Spirit","Vision","Horizon","Peloton","Echelon","iFIT","Kinomap","Zwift","Garmin","Apple","Bluetooth","SmartWatch","PowerTower","DipStation","PolyV","kHz","MHz","GHz","HeartRate","SmartBike","AirBike","RowErg","SkiErg","EchoBike","AssaultBike","TrueForm","Woodway","LifeSpan","DeskBike","FlexiSpot","SunnyHealth","Marcy","Weider","GoldGym","BodySolid","Powerline","TuffStuff","Hoist","BodyCraft","Inspire","FitnessReality","Stamina","Exerpeutic","ProGear","UREVO","MERACH","YESOUL","Echelon","NordicTrack","ProForm","iFit","ViaFit","FitPass","iOS","macOS","tvOS","watchOS","iPhone","iPad","AirPods","HeartRate","SmartWatch","PowerTower","RapidSync","FeatherLight","SixStar","SpotterArms","WaterFlywheel","WaterFlyWheel","InStoreOnly","SmartConsole","TouchScreen","HeartRate","PowerIncline","AutoIncline","QuickSpeed","EasyLift","SpaceSaver","FoldFlat","UltraQuiet","WhisperQuiet","SilentDrive","MagneticDrive","AirResistance","WaterResistance","WeightShift","LiftAssist","EverGrip","DuraSlab","iPod","SmartGrip","QuickFold","EasyFold","SpaceSaving","UltraCompact","ProForm","NordicTrack","iFit","MyFit","FitTrack","PulseGrip","ComfortGrip","ErgoGrip","PowerGrip","SteelFrame","AluFrame","RunFit","SpringFlex","AutoBreeze","RunFlex","UltraZone","WhisperStride","FlexDeck","TrackConnect","GoConsole","EnergySaver","ShockAbsorption","CushionFlex","SoftDrop","EasyLift","PowerFold","AutoFold","QuickStart","HeartRate","PulseSensor","BodyFat","MuscleGroup","WorkoutProgram","LateralX","SmartAdjust","CrossFit","ProGrip","SandBells","SandBell","CrossRamp","PerfectStride","UltraGlide","ComfortMax","RoHS","ImpactProof","SoftStep","SureGrip","AutoAdjust","FreeStep","ActivePulse","ComfortSelect","MultiGrip"]);
const INTERNAL_PHRASES = ["both ways", "never resolved", "recorded both ways", "TODO", "FIXME", "internal note", "checkFailed", "verdictText"];
function stitchedChecks(pageId, app, units) {
  const raw = renderedText(app);
  let idx = 0;
  while (true) {
    const a = raw.indexOf("Source:", idx), b = raw.indexOf("Sources:", idx);
    const at = a === -1 ? b : (b === -1 ? a : Math.min(a, b));
    if (at === -1) break;
    if (at > 0 && !/\s/.test(raw[at - 1])) {
      addFault("stitched_or_doubled_copy", pageId,
        "Glued source: …" + snippet(raw.slice(Math.max(0, at - 50), at + 60), 160),
        { shape: "glued_source" });
    }
    idx = at + 7;
  }
  for (const { el, text } of units) {
    let m;
    const dbl = /\b([A-Za-z]{2,})\s+\1\b/i.exec(text);
    if (dbl && !/^(had|that)$/i.test(dbl[1]) && !(/^in$/i.test(dbl[1]) && /\d\s*in\s+in\b/i.test(text))) {
      addFault("stitched_or_doubled_copy", pageId, "Doubled word \"" + dbl[0] + "\": " + text, { shape: "doubled_word" });
    }
    if ((m = /[a-z]\.[A-Z][a-z]/.exec(text))) {
      addFault("stitched_or_doubled_copy", pageId, "Missing space after full stop near \"" + m[0] + "\": " + text, { shape: "missing_space_after_period" });
    }
    const tokens = text.match(/[A-Za-z][A-Za-z']+/g) || [];
    for (const tok of tokens) {
      if (/[a-z][A-Z]/.test(tok) && !CTX.knownCamelTokens.has(tok) && !KNOWN_CAMEL_BRANDS.has(tok) && !/^(Mc|Mac)[A-Z]/.test(tok) &&
          !/^[A-Z]?x[A-Z](x[A-Z])?$/.test(tok)) {
        addFault("stitched_or_doubled_copy", pageId, "Camel-glued word \"" + tok + "\": " + text, { shape: "camel_glue" });
        break;
      }
    }
    for (const ph of INTERNAL_PHRASES) {
      if (new RegExp("\\b" + ph.replace(/ /g, "\\s+") + "\\b", "i").test(text)) {
        addFault("stitched_or_doubled_copy", pageId, "Internal phrase \"" + ph + "\": " + text, { shape: "internal_phrase" });
      }
    }
    /* Repeated 4-word phrase inside one block. */
    if (!(el.classList && /unitline|linelead|linefrom/.test(el.className)) &&
        !/^Stock changed from/i.test(text) && !/^Price is for the /i.test(text) && !/contradiction|copy states|also stated:|subscription includes an extended|\(when you add/i.test(text)) {
      const clauses = text.split(/[.;:,]/).map(c => c.trim()).filter(Boolean);
      let repeated = null;
      for (const clause of clauses) {
        const words = clause.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(Boolean);
        if (words.length < 10) continue;
        const seen = new Map();
        for (let i = 0; i + 4 <= words.length && !repeated; i++) {
          const gram = words.slice(i, i + 4).join(" ");
          if (/\d/.test(gram)) continue;
          if (/stated|product page|retailer page|maker|source|checked|per pack|per set|sq ft|step height/.test(gram)) continue;
          if (seen.has(gram) && i - seen.get(gram) >= 4) repeated = gram;
          if (!seen.has(gram)) seen.set(gram, i);
        }
        if (repeated) break;
      }
      if (repeated) {
        addFault("stitched_or_doubled_copy", pageId, "Repeated phrase \"" + repeated + "\" in one sentence: " + text, { shape: "repeated_phrase" });
      }
    }
  }
}

function orphanChecks(pageId, app, units) {
  for (const { el, text } of units) {
    if (el.closest("article.card, .facts, table.data, .related-products, .hist, .alert-form, .wch-list, .drop-row") ||
        el.classList.contains("pv3-price") || el.classList.contains("headline-price")) {
      /* Labelled by container context; empty-row shapes below still apply. */
    } else if (!el.closest("td, th, dt, dd") &&
        (/^\$[\d,]+(?:\.\d{2})?$/.test(text) || /^\d+(?:\.\d+)?\s*(lb|in|ft|%|kg|mm|cm)$/.test(text))) {
      addFault("orphaned_lines", pageId, "Bare figure line: " + text, { shape: "bare_figure" });
      continue;
    }
    if (text.length > 25 && (/\b(and|or|with|for|to|of|the|an|on|by|at)$/.test(text) || /\ba$/.test(text)) &&
        !/\badd-?on\.?$/i.test(text) &&
        !/\d\s*(in|ft)$/i.test(text) && !/N\/A$/.test(text)) {
      addFault("orphaned_lines", pageId, "Line ends mid-phrase: …" + text.slice(-220), { shape: "dangling_end" });
    } else if (/^[,;:)]/.test(text) || /^·\s/.test(text)) {
      addFault("orphaned_lines", pageId, "Line starts with dangling separator: " + text, { shape: "dangling_start" });
    }
  }
  app.querySelectorAll("table tr").forEach(tr => {
    if (isHiddenEl(tr) || tr.closest("select")) return;
    const cells = Array.from(tr.children).map(c => clean(renderedText(c)));
    if (cells.length >= 2 && cells.some(c => !c) && cells.some(c => c)) {
      addFault("orphaned_lines", pageId, "Table row with empty cell: " + cells.join(" | "), { shape: "empty_table_cell" });
    }
  });
  app.querySelectorAll(".featlist li").forEach(li => {
    if (isHiddenEl(li)) return;
    const label = li.querySelector(".fl b");
    const value = Array.from(li.querySelectorAll(".fl span")).map(s => clean(s.textContent)).join(" ");
    const chip = li.querySelector(".fchip");
    if (label && !clean(label.textContent)) {
      addFault("orphaned_lines", pageId, "Feature row with empty label: " + clean(renderedText(li)), { shape: "empty_feature_label" });
    } else if (label && !value && !chip) {
      addFault("orphaned_lines", pageId, "Feature row label with no value or chip: " + clean(renderedText(li)), { shape: "feature_label_no_value" });
    }
  });
}

function expiredSaleChecks(pageId, units) {
  for (const { text } of units) {
    const endMatch = /\b(?:sale|offer|promotion|deal)\s+(?:ends?|expires?)\b[^.]{0,30}/i.exec(text) ||
      /\b(?:ends?|expires?)\s+(?:on\s+)?(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[^.]{0,20}/i.exec(text);
    if (!endMatch) continue;
    const iso = parseDateText(endMatch[0], CTX.referenceYear) || parseDateText(text.slice(endMatch.index), CTX.referenceYear);
    if (iso && iso < CTX.referenceDate) {
      addFault("expired_sale_end", pageId, "Sale end " + iso + " before " + CTX.referenceDate + ": " + text, { shape: "expired" });
    }
  }
}

function priceMatchChecks(pageId, units, hostProduct) {
  for (const { text } of units) {
    if (!/price match/i.test(text)) continue;
    const f = faults.get("price_match_unnamed_or_no_terms");
    f.extra.totalClaims = (f.extra.totalClaims || 0) + 1;
    const form = text.replace(/\$[\d,]+(?:\.\d{2})?/g, "$#").replace(/\b\d+\b/g, "#").slice(0, 140);
    bumpExtra("price_match_unnamed_or_no_terms", "forms", form);
    const named = retailerNamedIn(text);
    const hasTerms = /\b\d+\s*(day|days|week|weeks)\b|conditions|difference|refund|competitor|lower price|advertised/i.test(text);
    if (!named || !hasTerms) {
      addFault("price_match_unnamed_or_no_terms", pageId,
        (hostProduct ? hostProduct.retailer + " page: " : "") + text +
        " [" + (!named ? "no retailer named in line" : "") + (!named && !hasTerms ? "; " : "") + (!hasTerms ? "no terms stated" : "") + "]",
        { shape: !named && !hasTerms ? "unnamed_and_no_terms" : (!named ? "unnamed" : "no_terms") });
    }
  }
}

function termsChecks(pageId, app, units, surface, hostProduct) {
  if (["compare", "guides", "guide", "how"].includes(surface)) return;
  const brandHint = hostProduct ? clean(hostProduct.name).split(/\s+/)[0] : null;
  for (const { el, text } of units) {
    if (el.closest(".alert-form, .hist, .related-products, select")) continue;
    if (/^(Source|Sources|Facts read from)/.test(text)) continue;
    if (/no seller here states|totals count product only/i.test(text)) continue;
    if (el.classList && el.classList.contains("nsline")) continue;
    let type = null;
    if (/price match/i.test(text)) type = "price_match";
    else if (/\bwarranty\b/i.test(text)) type = "warranty";
    else if (/\breturns?\b|\breturn policy\b|\brefunds?\b/i.test(text) && /\b(day|days|policy|terms|free|stated)\b/i.test(text)) type = "returns";
    else if (el.classList && el.classList.contains("dline")) type = "shipping";
    else if (/\b(shipping|delivery)\b/i.test(text) && /\b(calculated|free|flat|fee|charge|charges|paid|terms|policy|stated|checkout|freight)\b/i.test(text) &&
             !/alert|email/i.test(text)) type = "shipping";
    if (!type) continue;
    if (type === "warranty" && /not stated:/i.test(text) && !/warranty/i.test(text.split(/not stated:/i)[0])) continue;
    /* Card delivery lines: brand hint from the card's product. */
    let hint = brandHint;
    const card = el.closest("article.card, .drop-row");
    if (card) {
      const slugEl = card.querySelector("[data-open]");
      const rec = slugEl && CTX.bySlug[slugEl.getAttribute("data-open")];
      if (rec) hint = clean(rec.name).split(/\s+/)[0];
    }
    let judgedText = text;
    if (el.tagName === "DD") {
      const dt = el.previousElementSibling;
      if (dt && dt.tagName === "DT") judgedText = clean(dt.textContent) + ": " + text;
    }
    const named = termsNamed(judgedText, hint);
    bumpExtra("terms_unnamed", "seenByType", type);
    if (named.kind === "role") bumpExtra("terms_unnamed", "roleOnlyByType", type);
    if (named.kind === "unnamed") {
      addFault("terms_unnamed", pageId, type + " terms unnamed: " + text, { shape: type });
      bumpExtra("terms_unnamed", "bySurface", surface);
    }
  }
}

function photoCropChecks(pageId, app) {
  app.querySelectorAll("img").forEach(img => {
    if (isHiddenEl(img)) return;
    const src = img.getAttribute("src") || "";
    if (!src) return;
    let fit = "";
    try { fit = img.ownerDocument.defaultView.getComputedStyle(img).objectFit || ""; } catch (e) {}
    let ruleHit = null;
    if (fit !== "cover") {
      for (const rule of CTX.coverRules) {
        try { if (img.matches(rule)) { ruleHit = rule; break; } } catch (e) {}
      }
    }
    if (fit === "cover" || ruleHit) {
      addFault("photo_missing_or_crop_risk", pageId,
        "Photo with object-fit:cover" + (ruleHit ? " via rule " + ruleHit : " (computed)") +
        " alt=\"" + (img.getAttribute("alt") || "") + "\"",
        { shape: "crop_risk_cover" });
    }
  });
}

function wasStruckChecks(pageId, app, headlineCents) {
  app.querySelectorAll("s, del, strike").forEach(el => {
    if (isHiddenEl(el) || el.closest("select, svg")) return;
    const v = moneyFirst(clean(el.textContent));
    if (v == null) return;
    const container = el.closest("article.card, .detail, .hero-drop, .drop-row, td") || el.parentElement;
    let current = headlineCents;
    if (current == null && container) {
      const nowEl = container.querySelector(".hd-now, .headline-price, .pv3-price, .cp-tax.price, .linefrom");
      if (nowEl) current = moneyFirst(clean(nowEl.textContent));
      if (current == null) {
        const monies = moneyAll(clean(renderedText(container)));
        current = monies.length > 1 ? monies[1] : null;
      }
    }
    if (current != null && v <= current) {
      addFault("was_at_or_below_current", pageId,
        "Struck-through " + moneyFmt(v) + " at/below current " + moneyFmt(current) + ": " + snippet(clean(renderedText(container)), 180),
        { shape: "struck_through" });
    }
  });
}


/* Shopper effort checks (Dec 11, 2026 whole site judgement audit).
   Open copy excludes closed details folds except summary lines. */
function openTextOf(root) {
  let out = "";
  (function walk(node, folded) {
    if (node.nodeType === 3) { if (!folded) out += node.nodeValue + " "; return; }
    if (node.nodeType !== 1) return;
    const tag = node.tagName;
    if (["SCRIPT","STYLE","SELECT","svg","SVG"].includes(tag) || isHiddenEl(node)) return;
    let childFolded = folded;
    if (tag === "DETAILS" && !node.hasAttribute("open")) childFolded = true;
    for (const c of node.childNodes) {
      const isSummary = c.nodeType === 1 && c.tagName === "SUMMARY";
      walk(c, isSummary ? folded : childFolded);
    }
    if (!folded && BLOCK_TAGS.has(tag)) out += "\n";
  })(root, false);
  return out;
}
function inClosedFold(el) {
  let n = el;
  while (n && n.nodeType === 1) {
    if (n.tagName === "DETAILS" && !n.hasAttribute("open")) return true;
    n = n.parentElement;
  }
  return false;
}
function effortChecks(pageId, app, surface, hostProduct) {
  const open = openTextOf(app);
  const openClean = clean(open);
  /* Overflow guard on every surface. */
  for (const tok of openClean.split(/\s+/)) {
    if (tok.length >= 36 && !/^https?:/.test(tok)) {
      addFault("phone_overflow_guard", pageId, "Long unbreakable token in open copy: " + tok.slice(0, 80), { shape: "long_token" });
      break;
    }
  }
  app.querySelectorAll("[style]").forEach(el => {
    const st = el.getAttribute("style") || "";
    const m = /(?:^|;)\s*(?:min-)?width\s*:\s*(\d+)px/i.exec(st);
    if (m && Number(m[1]) > 358 && !inClosedFold(el)) {
      addFault("phone_overflow_guard", pageId, "Inline width " + m[1] + "px over phone content width", { shape: "inline_wide" });
    }
  });
  /* pink_red (Dec 13, 2026, Troy: red not pink). Brand red
     #D80621; lightened reds (green and blue channels high) read
     pink on navy and white. Judged once on the stylesheet plus
     inline styles on this page. */
  if (!CTX.effortCssFaulted.pink) {
    CTX.effortCssFaulted.pink = true;
    const isPink = (r, g, b) => (r > 200 && g >= 90 && b >= 90 && r - g > 40 && Math.abs(g - b) < 60) || (r > 230 && g >= 170 && b >= 170 && r - g >= 10 && Math.abs(g - b) < 30);
    const seen = new Set();
    const scan = (text, where) => {
      for (const m of String(text).matchAll(/#([0-9a-fA-F]{6})\b/g)) {
        const h = m[1]; const r = parseInt(h.slice(0,2),16), g = parseInt(h.slice(2,4),16), b = parseInt(h.slice(4,6),16);
        if (isPink(r,g,b) && !seen.has(h.toUpperCase())) { seen.add(h.toUpperCase());
          addFault("pink_red", where, "Pink red #" + h.toUpperCase() + " in " + where + ", brand red is #D80621", { shape: "pink_hex" }); }
      }
      for (const m of String(text).matchAll(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/g)) {
        if (isPink(+m[1],+m[2],+m[3])) addFault("pink_red", where, "Pink red rgb(" + m[1] + "," + m[2] + "," + m[3] + ") in " + where, { shape: "pink_rgb" });
      }
    };
    scan(CTX.cssText || "", "stylesheet");
    app.querySelectorAll("[style]").forEach(el => scan(el.getAttribute("style") || "", pageId));
  }
  /* Tap target stylesheet rule, judged once. */
  if (!CTX.effortCssFaulted.tap) {
    CTX.effortCssFaulted.tap = true;
    const css = CTX.cssText || "";
    const phoneCss = (css.match(/@media\(max-width:(?:700|699|760|560|480)px\)\{[\s\S]*?\}\s*\}/g) || []).join("\n");
    const ok = /min-height\s*:\s*(?:44px|2\.75rem)/.test(phoneCss) || /min-height\s*:\s*(?:44px|2\.75rem)/.test(css);
    if (!ok) addFault("tap_target_phone", "stylesheet", "No 44px control minimum height rule found for phone width", { shape: "min_height" });
  }
  if (surface === "shop") {
    app.querySelectorAll("article.card").forEach(card => {
      if (isHiddenEl(card)) return;
      const t = clean(openTextOf(card));
      const terms = (t.match(/Shipping at [^.]+\.[^.]*\.|Delivery at [^.]+\.[^.]*\./g) || []).join(" ");
      if (terms.length > 60) addFault("shop_card_effort", pageId, "Card open terms " + terms.length + " chars: " + snippet(t, 160), { shape: "card_terms" });
      if (/Facts read from|Source:/.test(t)) addFault("shop_card_effort", pageId, "Card carries source line: " + snippet(t, 160), { shape: "card_source" });
      const detailsBtns = Array.from(card.querySelectorAll("button, a")).filter(b => clean(b.textContent) === "Details");
      if (detailsBtns.length) addFault("shop_card_effort", pageId, "Card duplicate Details route: " + snippet(t, 140), { shape: "card_details_route" });
    });
    if (!CTX.skipTemplateChecks) {
      const firstCard = app.querySelector("article.card");
      const pagers = Array.from(app.querySelectorAll(".shop-pager, .pager, [class*=pager]"));
      const topPager = pagers.some(pg => firstCard && (pg.compareDocumentPosition(firstCard) & 4));
      if (firstCard && !topPager) addFault("shop_top_pager", pageId, "No pager before first Shop card", { shape: "no_top_pager" });
      /* Flooring calculator: open rows and repeated exact terms. */
      if (/Room cost calculator/i.test(openClean)) {
        const calcRows = Array.from(app.querySelectorAll("tr, li")).filter(el => !inClosedFold(el) && /\$\s*[\d,]+/.test(clean(el.textContent)) && /room|tile|floor/i.test(clean(el.textContent)));
        if (calcRows.length > 10) addFault("calculator_open", pageId, "Calculator open rows " + calcRows.length, { shape: "open_rows" });
        const termsLines = open.split("\n").map(x => clean(x)).filter(x => /Shipping at|Delivery at/.test(x) && x.length > 60);
        const seen = {}; let dup = 0;
        termsLines.forEach(x => { seen[x] = (seen[x] || 0) + 1; if (seen[x] === 2) dup++; });
        if (dup) addFault("calculator_open", pageId, "Calculator repeated exact terms lines " + dup, { shape: "terms_repeat", n: dup });
      }
    }
  }
  if (surface === "compare" && !CTX.skipTemplateChecks) {
    const table = app.querySelector("table.cmp2, table");
    if (table) {
      const heads = Array.from(table.querySelectorAll("th.cmp-prod"));
      heads.forEach((th, i) => {
        const buy = Array.from(th.querySelectorAll("a")).find(a => /View at /.test(clean(a.textContent)));
        if (!buy) addFault("compare_phone_effort", pageId, "Compare column " + (i + 1) + " head has no View at retailer buy link", { shape: "no_buy_link" });
      });
      const labels = {};
      table.querySelectorAll("th.cmp-lab").forEach(th => {
        const lab = clean(th.textContent);
        labels[lab] = (labels[lab] || 0) + 1;
        if (/^Source/i.test(lab)) addFault("compare_phone_effort", pageId, "Source row inside Compare table: " + lab, { shape: "source_row" });
      });
      Object.entries(labels).filter(([, n]) => n > 1).forEach(([lab, n]) => {
        addFault("compare_phone_effort", pageId, "Duplicate Compare row label " + lab + " x" + n, { shape: "duplicate_label" });
      });
    }
  }
  if (surface === "home") {
    const tiles = Array.from(app.querySelectorAll("button.cat-tile, .cat-tile"));
    const whatChanged = Array.from(app.querySelectorAll("h2, h3")).find(h => /What changed/i.test(clean(h.textContent)));
    if (tiles.length && whatChanged && (whatChanged.compareDocumentPosition(tiles[0]) & 4)) {
      addFault("home_category_buried", pageId, "Category tiles render after What changed", { shape: "tiles_after_what_changed" });
    }
    const rail = app.querySelector(".retailer-rail, .rrail, [class*=retailer][class*=rail]");
    const chips = app.querySelectorAll("button.rchip").length;
    if (rail && chips > 6 && !rail.closest("details")) {
      addFault("home_category_buried", pageId, "Retailer rail holds " + chips + " chips sideways open", { shape: "retailer_rail" });
    }
  }
  if (surface === "drops") {
    if (!/sort|order by|biggest saving|percent/i.test(openClean) || !/dollar/i.test(openClean)) {
      addFault("drops_effort", pageId, "Drops offers no dollar and percent order choice", { shape: "no_sort_choice" });
    }
    const firstRow = app.querySelector(".drop-row");
    /* Dec 13, 2026 Drops v2: alert action sits at top with sort. */
    const alertEl = Array.from(app.querySelectorAll("a, button, p, div, section")).find(el => /get alerts|price alert/i.test(clean(el.textContent)) && clean(el.textContent).length < 300);
    if (firstRow && (!alertEl || (firstRow.compareDocumentPosition(alertEl) & 4))) {
      addFault("drops_effort", pageId, "Alert action missing or below first drop row", { shape: "alert_not_top" });
    }
    /* Drops v2 classes Dec 13, 2026. */
    const rows = Array.from(app.querySelectorAll(".drop-row"));
    for (const row of rows) {
      const t = clean(row.textContent);
      if (!/in stock|out of stock|pre.?order|stock not stated|low stock|sold out|backorder|back order/i.test(t)) {
        addFault("drops_stock_present", pageId, "Drop row no stock: " + t.slice(0, 180), { shape: "no_stock" });
      }
    }
    for (const m of openClean.matchAll(/\d+\.\d+\s*%/g)) {
      addFault("percent_precision", pageId, "Decimal percent on Drops: " + m[0], { shape: "decimal_percent" });
    }
    if (/\bshelf\b/i.test(openClean)) {
      addFault("percent_precision", pageId, "Shelf jargon on Drops", { shape: "shelf_word" });
    }
  }
  if (surface === "how") {
    const full = clean(app.textContent);
    if (/\bpulse\b/i.test(full)) {
      addFault("method_wording_current", pageId, "Pulse wording on How this works", { shape: "pulse_wording" });
    }
    for (const [re, label] of [[/second read/i, "second read"], [/disagree/i, "disagreement rule"], [/Thursday/i, "Thursday recheck"], [/nightly/i, "nightly feed"]]) {
      if (!re.test(full)) addFault("method_wording_current", pageId, "Method missing " + label, { shape: "missing_" + label.replace(/ /g, "_") });
    }
    const earn = (full.match(/earn(s)? (a )?commission/gi) || []).length;
    const never = (full.match(/commission never/gi) || []).length;
    if (earn > 1 || never > 1) {
      addFault("commission_statements", pageId,
        "Commission earn statements " + earn + ", never statements " + never,
        { shape: "repeated", n: Math.max(0, earn - 1) + Math.max(0, never - 1) });
    }
  }
  if (surface === "guide") {
    const onward = Array.from(app.querySelectorAll("button, a")).some(b => /Shop|Compare/.test(clean(b.textContent)));
    if (!onward) addFault("guide_onward_missing", pageId, "Guide has no Shop or Compare onward action", { shape: "no_onward" });
  }
  if (surface === "product" && hostProduct) {
    const p = hostProduct;
    /* Variant rows open. */
    const variantRows = Array.from(app.querySelectorAll("tr, li")).filter(el =>
      !inClosedFold(el) && el.closest("[class*=variant], table") &&
      /\$\s*[\d,]+(?:\.\d{2})?/.test(clean(el.textContent)) &&
      /checked|in stock|out of stock|pre.?order/i.test(clean(el.textContent)) &&
      !el.querySelector("th"));
    const vCount = (p.variants || []).length;
    const foldSummaries = Array.from(app.querySelectorAll("details summary")).map(x => clean(x.textContent)).join(" | ");
    if (vCount > 6 && !/variant|configuration|options|sizes/i.test(foldSummaries)) {
      addFault("variant_rows_open", pageId, "Variant record rows " + vCount + " with no variant fold summary", { shape: "open_rows" });
    }
    /* Not stated open length. */
    const nsChars = open.split("\n").map(x => clean(x))
      .filter(x => /does not state:|Not stated by/.test(x))
      .reduce((a, x) => a + x.length, 0);
    if (nsChars > 180) addFault("not_stated_open_long", pageId, "Open not stated copy " + nsChars + " chars", { shape: "open_chars" });
    /* Source lines open. */
    const srcLines = open.split("\n").map(x => clean(x)).filter(x => /^(Facts read from|Sources?:)/.test(x));
    if (srcLines.length > 2) addFault("source_lines_open", pageId, "Open source lines " + srcLines.length, { shape: "open_lines" });
    /* Alert ask repeated in open copy. */
    const alertAsks = (openClean.match(/Set a price alert|Get a price alert|price alert by email|Alerts run by email/gi) || []).length;
    if (alertAsks > 1) addFault("alert_ask_repeated", pageId, "Alert ask appears " + alertAsks + " times in open copy", { shape: "alert_asks" });
    /* Empty verdict block. */
    const verdictH = Array.from(app.querySelectorAll("h3")).find(h => clean(h.textContent) === "Verdict");
    if (verdictH && /No verdict yet/.test(openClean)) {
      addFault("empty_verdict_block", pageId, "Verdict heading renders with no verdict", { shape: "no_verdict_heading" });
    }
    /* V3 classes Dec 13, 2026. */
    const fullText = clean(app.textContent);
    const noteHits = fullText.match(/wording note|recorded as read|both ways|never resolved|internal note|recording note|our note:/gi) || [];
    if (noteHits.length) addFault("internal_note_rendered", pageId,
      noteHits.length + " internal note phrase(s) rendered: " + noteHits.slice(0, 3).join(", "),
      { shape: "internal_note", n: noteHits.length });
    const checkPrices = (p.checks || []).map(c => c.price_cents).filter(v => typeof v === "number");
    const provenWas = checkPrices.length ? Math.max(...checkPrices) : null;
    const provenSave = provenWas != null && typeof p.price === "number" ? Math.max(0, provenWas - p.price) : 0;
    for (const m of openClean.matchAll(/\bSave\s+\$\s*([\d,]+(?:\.\d{2})?)/gi)) {
      const claim = Math.round(parseFloat(m[1].replace(/,/g, "")) * 100);
      if (claim > provenSave + 100) addFault("unproven_save_claim", pageId,
        "Save claim " + m[0] + " exceeds proven recorded saving " + provenSave + " cents",
        { shape: "save_claim" });
    }
    const filled = Array.from(app.querySelectorAll("a.btn.primary, button.btn.primary, a.btn.navy, button.btn.navy, a.pv3-buy"))
      .filter(el => !inClosedFold(el) && !el.closest("header, footer, [class*=sticky], [class*=hd-bar]"));
    if (filled.length > 1) addFault("filled_button_count", pageId,
      filled.length + " filled buttons open: " + filled.map(el => clean(el.textContent)).join(" | "),
      { shape: "filled_count" });
    if (!CTX.effortCssFaulted.sticky) {
      CTX.effortCssFaulted.sticky = true;
      const css = CTX.cssText || "";
      const stickyOk = /[^{}]*sticky[^{}]*\{[^}]*(?:min-height|height)\s*:\s*(?:4[8-9]|[5-9]\d|\d{3,})px/i.test(css) ||
        /[^{}]*sticky[^{}]*btn[^{}]*\{[^}]*(?:min-height|height)\s*:\s*(?:4[8-9]|[5-9]\d|\d{3,})px/i.test(css);
      if (!stickyOk) addFault("sticky_tap_floor", "stylesheet",
        "No sticky buy rule at 48px or taller found in stylesheet", { shape: "sticky_floor" });
    }
    /* Other store named. */
    const sameName = CTX.products.filter(q => q.slug !== p.slug && clean(q.name).toLowerCase() === clean(p.name).toLowerCase());
    for (const q of sameName) {
      if (!openClean.toLowerCase().includes(clean(q.retailer).toLowerCase())) {
        addFault("other_store_unnamed", pageId, "Same name record at " + q.retailer + " (" + q.slug + ") unnamed in open copy", { shape: "other_store" });
      }
    }
  }
}

function genericPageChecks(pageId, app, surface, hostProduct, headlineCents) {
  const units = lineUnits(app);
  /* Shop pager pages after page 1 repeat the category template;
     template-level checks run once per category, card-level checks
     run on every page so every card is judged once. */
  if (!CTX.skipTemplateChecks) {
    emptySectionChecks(pageId, app);
    disclosureChecks(pageId, app, surface, hostProduct);
  }
  deliveredEqualChecks(pageId, app, surface);
  expiredSaleChecks(pageId, units);
  priceMatchChecks(pageId, units, hostProduct);
  orphanChecks(pageId, app, units);
  stitchedChecks(pageId, app, units);
  termsChecks(pageId, app, units, surface, hostProduct);
  photoCropChecks(pageId, app);
  wasStruckChecks(pageId, app, headlineCents);
  effortChecks(pageId, app, surface, hostProduct);
  return units;
}

const FEATURE_GROUPS = {
  "Feature checklist": "category", "Specifications": "spec", "Core facts": "core",
  "Upgrades": "upgrades", "Quality parts": "quality"
};
function sourceCore(source) {
  return clean(String(source || "")
    .replace(/,?\s*checked\s+[A-Z][a-z]{2}\s+\d{1,2},\s+\d{4}\.?$/i, "")
    .replace(/,\s*[A-Z][a-z]{2}\s+\d{1,2},\s+\d{4}\.?$/i, ""));
}
function sourceDate(source) { return parseDateText(String(source || ""), CTX.referenceYear); }
function subcatOf(p) { return clean(p.group || p.machineType || "").toLowerCase(); }
function audienceTokens(name) {
  const t = " " + clean(name).toLowerCase() + " ";
  const out = [];
  if (/\bwomen'?s?\b|\bladies\b|\bfemale\b/.test(t)) out.push("women");
  if (/\bmen'?s?\b|\bmale\b/.test(t) && !/\bwomen/.test(t)) out.push("men");
  if (/\bkids?\b|\byouth\b|\bjunior\b|\bchildren\b/.test(t)) out.push("kids");
  return out;
}

/* Class 30 helpers: the site's own stock label and settled change
   read rules, copied so the expected chart can be recomputed from
   the record exactly the way the page settles its change log. */
function lintShortStockLabel(note) {
  const raw = String(note == null ? "" : note).trim();
  if (!raw) return "Not stated";
  const s = raw.toLowerCase();
  if (/instoreonly|in store only/.test(s)) return "In store only";
  const hasIn = /\bin stock\b/.test(s);
  const hasOut = /out of stock|sold out/.test(s);
  if (hasIn && hasOut) return "Partly in stock";
  if (/pre[-\s]?order|pre[-\s]?sale/.test(s)) return "Pre-order";
  if (/back[-\s]?order/.test(s)) return "Back order";
  if (hasOut) return "Out of stock";
  if (/low stock|last quantities|only \d+ left/.test(s)) return "Low stock";
  if (hasIn) return "In stock";
  if (/\bavailable\b/.test(s)) return "Available";
  const firstClause = raw.split(/[.;]/)[0].trim();
  return firstClause.length > 32 ? firstClause.slice(0, 32).trim() + "…" : firstClause;
}
function lintSettledChangeReads(chrono) {
  const groups = [], gidx = {};
  chrono.forEach(c => {
    const k = c.checked_date;
    if (!(k in gidx)) { gidx[k] = groups.length; groups.push([]); }
    groups[gidx[k]].push(c);
  });
  let settled = groups.map(g => {
    let corr = null, page = null, feed = null;
    g.forEach(c => {
      if (c.check_kind === "correction") corr = c;
      else if (c.check_kind === "full" || c.check_kind === "pulse") page = c;
      else if (c.check_kind === "feed") feed = c;
    });
    if (corr) return { c: corr, prov: false };
    if (page) return { c: page, prov: false };
    if (feed) return { c: feed, prov: true };
    return { c: g[g.length - 1], prov: false };
  });
  settled = settled.filter((s, idx) => {
    if (!s.prov) return true;
    for (let j = idx + 1; j < settled.length; j++) {
      if (settled[j].prov) continue;
      return settled[j].c.price_cents === s.c.price_cents &&
        lintShortStockLabel(settled[j].c.stock_note) === lintShortStockLabel(s.c.stock_note);
    }
    return true;
  });
  settled = settled.filter((s, idx) => {
    const nxt = settled[idx + 1];
    if (!nxt || nxt.c.check_kind !== "correction") return true;
    if (daysBetween(s.c.checked_date, nxt.c.checked_date) > 2) return true;
    return nxt.c.price_cents === s.c.price_cents &&
      lintShortStockLabel(nxt.c.stock_note) === lintShortStockLabel(s.c.stock_note);
  });
  return settled.map(s => s.c);
}

/* 30 chart dot crowding: rendered chart dots against the settled
   marks recomputed from the record, and the red lowest marker
   count (one on a moving chart, none on a flat chart). */
function chartChecks(pageId, app, p) {
  const checks = Array.isArray(p.checks) ? p.checks : [];
  if (checks.length < 2) return;
  const chrono = checks.slice().reverse().sort((a, b) =>
    a.checked_date < b.checked_date ? -1 : (a.checked_date > b.checked_date ? 1 : 0));
  const settled = lintSettledChangeReads(chrono);
  if (settled.length <= 1) return;
  const section = app.querySelector("section.hist");
  const svg = section ? section.querySelector("svg") : null;
  if (!svg) {
    addFault("chart_dot_crowding", pageId,
      "Price history chart missing: " + checks.length + " recorded checks, " +
      settled.length + " settled points, no svg rendered",
      { shape: "chart_missing" });
    return;
  }
  const marks = new Set([0, settled.length - 1]);
  settled.forEach((c, i) => { if (i > 0 && c.price_cents !== settled[i - 1].price_cents) marks.add(i); });
  const circles = Array.from(svg.querySelectorAll("circle"));
  if (circles.length !== marks.size) {
    addFault("chart_dot_crowding", pageId,
      "Chart renders " + circles.length + " dots for " + settled.length +
      " settled points (" + checks.length + " recorded checks); expected " +
      marks.size + " (first read, each price change, latest read)",
      { shape: "dot_count" });
  }
  const prices = settled.map(c => c.price_cents);
  const flat = Math.min.apply(null, prices) === Math.max.apply(null, prices);
  const isRed = c => /#d80621|var\(--red\)/i.test(
    (c.getAttribute("fill") || "") + " " + (c.getAttribute("style") || ""));
  let redDots = circles.filter(isRed);
  if (circles.length && !circles.some(c => c.getAttribute("fill"))) {
    /* Fills carried by CSS alone: the lowest marker is the one
       enlarged dot (r 6 against the ordinary 4.5). */
    redDots = circles.filter(c => parseFloat(c.getAttribute("r") || "0") >= 6);
  }
  const wantRed = flat ? 0 : 1;
  if (redDots.length !== wantRed) {
    addFault("chart_dot_crowding", pageId,
      "Chart carries " + redDots.length + " red lowest marker(s); expected " + wantRed +
      (flat ? " on a flat price chart" :
        " (one, at the lowest settled point " + moneyFmt(Math.min.apply(null, prices)) + ")"),
      { shape: "lowest_marker_count" });
  }
}

function productPageChecks(pageId, app, p) {
  const answerEl = app.querySelector(".answer-summary");
  const answer = answerEl ? clean(renderedText(answerEl)) : "";
  const headlineEl = app.querySelector(".headline-price, .pv3-price");
  const headline = headlineEl ? moneyFirst(clean(headlineEl.textContent)) : null;
  if (headline != null) CTX.headlineBySlug[p.slug] = headline;
  const retailerEl = app.querySelector(".retailer, .pv3-eyebrow"); const retailerLine = clean(retailerEl ? retailerEl.textContent : "");
  /* Summary table rows. */
  const summary = {};
  const firstTable = app.querySelector(".detail table.data");
  if (firstTable) firstTable.querySelectorAll("tr").forEach(tr => {
    const th = tr.querySelector("th"), td = tr.querySelector("td");
    if (th && td) summary[clean(th.textContent)] = clean(renderedText(td));
  });
  const verdictH = Array.from(app.querySelectorAll("h3")).find(h => clean(h.textContent) === "Verdict");
  const verdict = verdictH && verdictH.nextElementSibling ? clean(renderedText(verdictH.nextElementSibling)) : "";
  const histSummaryEl = app.querySelector(".hist-summary");
  const histSummary = histSummaryEl ? clean(renderedText(histSummaryEl)) : "";
  const reglineEl = app.querySelector(".regline");
  const regline = reglineEl ? clean(renderedText(reglineEl)) : "";
  const unitline = clean(app.querySelector(".unitline") ? renderedText(app.querySelector(".unitline")) : "");
  const pageText = clean(renderedText(app));

  /* 1 duplicated facts */
  const lowestFig = typeof p.lowest === "number" && p.lowest > 0 ? moneyFmt(p.lowest) : null;
  const answerLowest = /lowest/i.test(answer) || (lowestFig && answer.includes(lowestFig));
  const histLowest = /lowest recorded/i.test(histSummary) || (lowestFig && histSummary.includes(lowestFig));
  const verdictLowest = /lowest/i.test(verdict) || (lowestFig && verdict.includes(lowestFig));
  if (answerLowest && histLowest && verdictLowest) {
    addFault("duplicated_facts", pageId,
      "Lowest in answer + history + verdict. Answer: " + snippet(answer, 140) + " || History: " + snippet(histSummary, 100) + " || Verdict: " + snippet(verdict, 140),
      { shape: "lowest_in_answer_history_verdict" });
  }
  const answerStock = stockStatesIn(answer);
  const summaryStock = summary["Stock"] ? stockState(summary["Stock"]) : null;
  const histStockDt = Array.from(app.querySelectorAll("dt")).find(dt => /current stock/i.test(dt.textContent));
  const histStock = histStockDt && histStockDt.parentElement.querySelector("dd")
    ? stockState(clean(histStockDt.parentElement.querySelector("dd").textContent)) : null;
  const verdictStock = stockStatesIn(verdict);
  if (answerStock.length && summaryStock && (histStock || verdictStock.length)) {
    addFault("duplicated_facts", pageId,
      "Stock in answer (" + answerStock.join("/") + ") + summary (" + summaryStock + ") + " +
      (histStock ? "history (" + histStock + ")" : "verdict (" + verdictStock.join("/") + ")") + ": " + snippet(answer, 160),
      { shape: "stock_in_answer_summary_third" });
  }
  const checkedFmt = fmtDate(p.checked);
  if (checkedFmt && answer.includes(checkedFmt) &&
      (summary["Last checked"] || "").includes(checkedFmt) &&
      verdict.includes("Latest check " + checkedFmt)) {
    addFault("duplicated_facts", pageId,
      "Checked date " + checkedFmt + " in answer + summary Last checked + verdict Latest check: " + snippet(answer, 140),
      { shape: "check_date_in_answer_summary_verdict" });
  }
  if (headline != null) {
    const fig = moneyFmt(headline);
    const figNoCents = fig.replace(/\.00$/, "");
    if (answer.includes(fig) && (verdict.includes(fig) || verdict.includes(figNoCents))) {
      addFault("duplicated_facts", pageId,
        "Price " + fig + " in answer + headline + verdict: " + snippet(verdict, 160),
        { shape: "price_in_answer_headline_verdict" });
    }
  }
  const regSaving = /^\$([\d,]+(?:\.\d{2})?)\s+below/.exec(regline);
  if (regSaving && verdict) {
    const amt = moneyFmt(Math.round(parseFloat(regSaving[1].replace(/,/g, "")) * 100));
    if (verdict.includes(amt) || verdict.includes(amt.replace(/\.00$/, ""))) {
      addFault("duplicated_facts", pageId,
        "Saving " + amt + " in regline + verdict. Regline: " + regline + " || Verdict: " + snippet(verdict, 160),
        { shape: "regular_saving_in_regline_and_verdict" });
    }
  }
  const alertCallout = app.querySelector(".alert-callout, .pv3-alertbtn");
  const alertSection = Array.from(app.querySelectorAll("h3")).find(h => clean(h.textContent) === "Get a price alert");
  const alertButton = Array.from(app.querySelectorAll("button")).find(b => clean(b.textContent) === "Set up this alert");
  if (alertCallout && alertSection && alertButton) {
    addFault("duplicated_facts", pageId,
      "Alert CTA three times: callout \"" + snippet(clean(renderedText(alertCallout)), 80) +
      "\" + Get a price alert section + Set up this alert button",
      { shape: "alert_cta_three_times" });
  }

  /* 2 two savings bases */
  const basisA = [];
  const basisB = [];
  const blocks = [["regline", regline], ["verdict", verdict], ["answer", answer], ["history", histSummary]];
  for (const [where, text] of blocks) {
    if (!text) continue;
    if (/\$[\d,]+(?:\.\d{2})?\s+(?:below|under)\s+(?:its\s+|the\s+)?(?:regular|compare at|base|was|list)/i.test(text) ||
        /below its regular price/i.test(text)) basisA.push(where + ": " + snippet(text, 140));
    if (/\$[\d,]+(?:\.\d{2})?\s+(?:above|below|under)\s+(?:its\s+|the\s+)?lowest/i.test(text) ||
        /above its lowest seen/i.test(text) || /below its recorded high/i.test(text) ||
        /\$[\d,]+(?:\.\d{2})?\s+under its recorded high/i.test(text)) basisB.push(where + ": " + snippet(text, 140));
  }
  if (basisA.length && basisB.length) {
    addFault("two_savings_bases", pageId, "Was/regular basis [" + basisA[0] + "] + lowest-recorded basis [" + basisB[0] + "]", { shape: "product_page" });
  }

  /* 18 regline was at/below current */
  const regParse = /^\$([\d,]+(?:\.\d{2})?)\s+below its regular price of \$([\d,]+(?:\.\d{2})?)/.exec(regline);
  if (regParse && headline != null) {
    const regular = Math.round(parseFloat(regParse[2].replace(/,/g, "")) * 100);
    if (regular <= headline) {
      addFault("was_at_or_below_current", pageId,
        regline + " while headline is " + moneyFmt(headline), { shape: "regline" });
    }
  }

  /* 19 stock disagreement (gate logic + answer) */
  const claims = [];
  if (summaryStock) claims.push({ where: "summary table", state: summaryStock });
  if (histStock) claims.push({ where: "price history current stock", state: histStock });
  verdictStock.forEach(s => claims.push({ where: "verdict", state: s }));
  answerStock.forEach(s => claims.push({ where: "answer sentence", state: s }));
  const definite = [...new Set(claims.filter(c => isDefinite(c.state)).map(c => c.state))];
  if (definite.length > 1) {
    addFault("stock_disagreement", pageId,
      claims.map(c => c.where + " = " + c.state).join("; ") + " || Stock row: " + (summary["Stock"] || "") +
      " || Answer: " + snippet(answer, 140) + " || Verdict: " + snippet(verdict, 140),
      { shape: definite.sort().join(" vs ") });
  }

  /* 20 answer vs price box */
  if (answer) {
    const ansPrice = moneyFirst(answer);
    const reasons = [];
    if (ansPrice != null && headline != null && ansPrice !== headline) reasons.push("answer price " + moneyFmt(ansPrice) + " vs headline " + moneyFmt(headline));
    const retailerMatch = /\$[\d,]+(?:\.\d{2})?\s+at\s+(.+?),\s+read\s+/i.exec(answer);
    if (retailerMatch) {
      const named = clean(retailerMatch[1]);
      const okNames = [p.retailer, retailerLine.split("·")[0].trim()].map(s => s.toLowerCase());
      if (!okNames.includes(named.toLowerCase())) reasons.push("answer retailer \"" + named + "\" vs page retailer \"" + p.retailer + "\"");
    }
    const readIso = parseDateText((/read\s+([A-Z][a-z]{2}\s+\d{1,2},\s+\d{4})/.exec(answer) || [])[1] || "", CTX.referenceYear);
    const lastIso = parseDateText(summary["Last checked"] || "", CTX.referenceYear) || p.checked;
    if (readIso && lastIso && readIso !== lastIso) reasons.push("answer read date " + readIso + " vs Last checked " + lastIso);
    if (/lowest price we have recorded|at its lowest|lowest recorded/i.test(answer) &&
        typeof p.lowest === "number" && headline != null && headline !== p.lowest) {
      reasons.push("answer claims lowest recorded but headline " + moneyFmt(headline) + " vs record lowest " + moneyFmt(p.lowest));
    }
    if (reasons.length) {
      addFault("answer_vs_price_box", pageId, reasons.join("; ") + " || " + snippet(answer, 180),
        { shape: reasons.map(r => r.split(" ")[1] || "mismatch").join("+") });
      reasons.forEach(r => bumpExtra("answer_vs_price_box", "byField", r.split(" vs ")[0].replace(/\$[\d,.]+/g, "$#").slice(0, 40)));
    }
  } else {
    addFault("answer_vs_price_box", pageId, "No answer sentence rendered", { shape: "missing_answer" });
  }

  /* 10 stale unmarked + age distribution */
  const lastIso2 = parseDateText(summary["Last checked"] || "", CTX.referenceYear) || p.checked;
  if (lastIso2) {
    const age = daysBetween(lastIso2, CTX.referenceDate);
    CTX.ageDist[String(age)] = (CTX.ageDist[String(age)] || 0) + 1;
    const bucket = age <= 0 ? "0" : age === 1 ? "1" : age <= 7 ? "2-7" : age <= 14 ? "8-14" : age <= 30 ? "15-30" : "31+";
    CTX.ageBuckets[bucket] = (CTX.ageBuckets[bucket] || 0) + 1;
    if (age > 14 && !/\bstale\b|may have changed|not checked since|price may be out of date/i.test(pageText)) {
      addFault("stale_unmarked", pageId,
        "Last checked " + lastIso2 + " (" + age + " days before " + CTX.referenceDate + "), no stale marking rendered. Last checked row: " + (summary["Last checked"] || ""),
        { shape: "age_" + bucket });
    }
  }

  /* 14 missing photo (product page) */
  const photocell = app.querySelector(".photocell, .pv3-photo-frame");
  const photoImg = photocell ? photocell.querySelector("img") : app.querySelector(".detail img, .pv3-photo img, img.pv3-photo");
  if (!photoImg || !(photoImg.getAttribute("src") || "") || app.querySelector(".nophoto, .nophoto-label")) {
    addFault("photo_missing_or_crop_risk", pageId,
      "Product page with no rendered photo" + (photocell ? ": " + snippet(clean(renderedText(photocell)), 120) : " (no photocell)"),
      { shape: "missing_product_photo" });
  }

  /* 22/23 not stated leftovers (product scope, measure method) */
  let chips = 0;
  app.querySelectorAll("*").forEach(el => {
    if (el.children.length === 0 && clean(el.textContent) === "Not stated" && !isHiddenEl(el)) chips++;
  });
  if (chips) addFault("not_stated_standalone_chips", pageId, chips + " standalone Not stated chip(s)", { n: chips, shape: "chips" });
  const longN = countOccurrences(pageText, "Not stated on the retailer page");
  if (longN) addFault("not_stated_long_phrase", pageId, longN + "x \"Not stated on the retailer page\"", { n: longN, shape: "long_phrase" });

  /* 24 headline vs variants + 7 variant tie */
  const waysH = Array.from(app.querySelectorAll("h3")).find(h => clean(h.textContent) === "Ways it is sold");
  let variantRows = [];
  if (waysH) {
    let sib = waysH.nextElementSibling;
    while (sib && sib.tagName !== "H3" && sib.tagName !== "SECTION") {
      if (sib.tagName === "TABLE") {
        sib.querySelectorAll("tr").forEach(tr => {
          const th = tr.querySelector("th"), td = tr.querySelector("td");
          if (th && td) variantRows.push({ label: clean(th.textContent), price: moneyFirst(clean(td.textContent)) });
        });
      }
      sib = sib.nextElementSibling;
    }
  }
  const recordVariants = (p.variants || []).map(v => ({ label: v.label, price: v.price }));
  const variants = variantRows.length ? variantRows : recordVariants;
  if (variants.length && headline != null && !variants.some(v => v.price === headline)) {
    const f = faults.get("headline_no_variant_match");
    f.extra.all = f.extra.all || [];
    f.extra.all.push({
      slug: p.slug, retailer: p.retailer, headlineCents: headline, headline: moneyFmt(headline),
      variantPricesCents: variants.map(v => v.price),
      variants: variants.map(v => ({ label: v.label, priceCents: v.price, price: v.price != null ? moneyFmt(v.price) : null })),
      source: variantRows.length ? "rendered Ways it is sold table" : "record variants (no table rendered)"
    });
    bumpExtra("headline_no_variant_match", "byRetailer", p.retailer);
    addFault("headline_no_variant_match", pageId,
      p.retailer + " headline " + moneyFmt(headline) + " matches no variant: " +
      variants.map(v => v.label + " " + (v.price != null ? moneyFmt(v.price) : "?")).join(", "),
      { shape: "no_match" });
  }
  if (headline != null && unitline) {
    const tied = variants.filter(v => v.price === headline);
    if (tied.length >= 2) {
      const named = tied.filter(v => unitline.toLowerCase().includes(clean(v.label).toLowerCase().slice(0, 24)));
      if (named.length === 1) {
        addFault("hidden_ties", pageId,
          "Headline " + moneyFmt(headline) + " ties " + tied.length + " variants (" +
          tied.map(v => v.label).join(", ") + ") but unit line names one: " + unitline,
          { shape: "variant_lowest_tie" });
      }
    }
  }

  /* 8 feature source disagreement */
  for (const h of Array.from(app.querySelectorAll("h3"))) {
    const group = FEATURE_GROUPS[clean(h.textContent)];
    if (!group) continue;
    const sectionEls = [];
    let sib = h.nextElementSibling;
    while (sib && sib.tagName !== "H3" && sib.tagName !== "SECTION") { sectionEls.push(sib); sib = sib.nextElementSibling; }
    const secsrcEl = sectionEls.find(el => el.classList && el.classList.contains("secsrc"));
    if (!secsrcEl) continue;
    const secsrc = clean(renderedText(secsrcEl));
    const labels = [];
    sectionEls.forEach(el => {
      el.querySelectorAll && el.querySelectorAll(".featlist li .fl b").forEach(b => labels.push(clean(b.textContent)));
      if (el.classList && el.classList.contains("nsline")) {
        clean(renderedText(el)).replace(/^The retailer page does not state:\s*/i, "")
          .split(",").map(s => clean(s).replace(/\.$/, "")).filter(Boolean).forEach(l => labels.push(l));
      }
    });
    const recordFeatures = (p.features || []).filter(f => f.group_name === group);
    const rows = [];
    for (const label of labels) {
      const rec = recordFeatures.find(f => clean(f.label).toLowerCase() === label.toLowerCase());
      if (rec) rows.push({ label, source: rec.source || "", core: sourceCore(rec.source), date: sourceDate(rec.source) });
      else bumpExtra("feature_source_disagreement", "unmatchedRenderedLabels", clean(h.textContent));
    }
    const namedRetailer = retailerNamedIn(secsrc);
    if (namedRetailer && namedRetailer.toLowerCase() !== p.retailer.toLowerCase()) {
      addFault("feature_source_disagreement", pageId,
        clean(h.textContent) + " source line names " + namedRetailer + " on " + p.retailer + " page: " + secsrc,
        { shape: "source_names_other_retailer" });
    }
    if (!rows.length) continue;
    if (/^Facts read from the retailer'?s own page/i.test(secsrc)) {
      const foreign = rows.filter(r => !/^retailer/i.test(r.core));
      const secsrcDate = sourceDate(secsrc);
      const otherDates = rows.filter(r => r.date && secsrcDate && r.date !== secsrcDate);
      if (foreign.length) {
        addFault("feature_source_disagreement", pageId,
          clean(h.textContent) + " claims retailer page only but rows carry other sources: " +
          foreign.slice(0, 3).map(r => r.label + " [" + r.source + "]").join("; ") + " || " + secsrc,
          { shape: "retailer_only_claim_vs_rows" });
      } else if (otherDates.length) {
        addFault("feature_source_disagreement", pageId,
          clean(h.textContent) + " source date " + secsrcDate + " but rows carry other dates: " +
          otherDates.slice(0, 3).map(r => r.label + " [" + r.source + "]").join("; ") + " || " + secsrc,
          { shape: "source_date_scope" });
      }
    } else if (/^Sources?:/i.test(secsrc)) {
      const listed = secsrc.replace(/^Sources?:\s*/i, "").replace(/\.$/, "").split(";").map(s => clean(s));
      const listedCores = listed.map(s => ({ core: sourceCore(s), date: sourceDate(s) }));
      const uncovered = rows.filter(r => !listedCores.some(l => l.core.toLowerCase() === r.core.toLowerCase()));
      const dateMismatch = rows.filter(r => {
        const l = listedCores.find(x => x.core.toLowerCase() === r.core.toLowerCase());
        return l && l.date && r.date && l.date !== r.date;
      });
      if (uncovered.length) {
        addFault("feature_source_disagreement", pageId,
          clean(h.textContent) + " source line does not cover row sources: " +
          uncovered.slice(0, 3).map(r => r.label + " [" + r.source + "]").join("; ") + " || " + secsrc,
          { shape: "listed_sources_do_not_cover_rows" });
      } else if (dateMismatch.length) {
        addFault("feature_source_disagreement", pageId,
          clean(h.textContent) + " source dates differ from row dates: " +
          dateMismatch.slice(0, 3).map(r => r.label + " [" + r.source + "]").join("; ") + " || " + secsrc,
          { shape: "source_date_scope" });
      }
    }
  }
  /* Source lines naming another retailer anywhere on the page. */
  app.querySelectorAll(".src, .secsrc").forEach(el => {
    const text = clean(renderedText(el));
    const named = retailerNamedIn(text);
    if (named && named.toLowerCase() !== p.retailer.toLowerCase() &&
        !FEATURE_GROUPS[clean((el.previousElementSibling || {}).textContent || "")]) {
      /* secsrc handled above; this catches delivery/other src lines */
      if (el.classList.contains("src")) {
        addFault("feature_source_disagreement", pageId,
          "Source line names " + named + " on " + p.retailer + " page: " + text,
          { shape: "source_names_other_retailer" });
      }
    }
  });

  /* 9 related tiles + 21 tile collection */
  const relSection = app.querySelector('section[aria-label="Related products"]');
  const relLinks = relSection ? Array.from(relSection.querySelectorAll('a.related-link[href^="#product="]')) : [];
  const hostSub = subcatOf(p);
  const templateMax = Math.max(0, ...CTX.products.filter(q => q.pub === p.pub).map(q => (q.features || []).length));
  const gateEligible = q => !!q.photo && ((q.verdict && q.verdict !== "none") ||
    (q.features || []).filter(f => f.status !== "not_stated").length * 3 >= templateMax);
  const sameSubAlternatives = hostSub
    ? CTX.products.filter(q => q.slug !== p.slug && q.pub === p.pub && subcatOf(q) === hostSub && gateEligible(q)).length : 0;
  for (const a of relLinks) {
    const slug = decodeURIComponent(a.getAttribute("href").slice("#product=".length));
    const rec = CTX.bySlug[slug];
    const row = a.closest("li") || a.parentElement;
    const priceEl = row ? row.querySelector(".related-price, .related-meta") : null;
    const tilePrice = priceEl ? moneyFirst(clean(priceEl.textContent)) : null;
    if (tilePrice != null) CTX.tiles.push({ slug, price: tilePrice, surface: "related", page: pageId, evidence: snippet(clean(renderedText(row)), 160) });
    if (!rec) continue;
    const recSub = subcatOf(rec);
    if (rec.pub !== p.pub) {
      addFault("related_cross_subcategory", pageId,
        "Related " + slug + " is category " + rec.pub + ", host is " + p.pub + ": " + snippet(clean(renderedText(row)), 140),
        { shape: "cross_category" });
    } else if (hostSub && recSub && recSub !== hostSub && sameSubAlternatives >= 4) {
      addFault("related_cross_subcategory", pageId,
        "Related " + slug + " subcategory \"" + recSub + "\", host \"" + hostSub + "\" (" +
        sameSubAlternatives + " same-subcategory alternatives existed): " + snippet(clean(renderedText(row)), 140),
        { shape: "cross_subcategory" });
    }
    const hostAud = audienceTokens(p.name), recAud = audienceTokens(rec.name);
    if (hostAud.length && recAud.length && !hostAud.some(x => recAud.includes(x))) {
      addFault("related_cross_subcategory", pageId,
        "Related audience " + recAud.join("/") + " vs host " + hostAud.join("/") + ": " + rec.name + " on " + p.name,
        { shape: "cross_audience_name_token" });
    }
  }
  /* 26 to 29 shorter pages standing checks (Dec 11, 2026). */
  if (relLinks.length !== 4) {
    addFault("related_count", pageId,
      "Related products renders " + relLinks.length + " anchors, expected exactly 4",
      { shape: "count_" + relLinks.length });
  }
  const inFold = el => !!(el && el.closest("details.fold"));
  const histFold = app.querySelector('details.fold[data-fold="history"]');
  if (!histFold || histFold.hasAttribute("open") || !histSummaryEl || inFold(histSummaryEl) ||
      clean((histFold.querySelector("summary") || {}).textContent) !== "See the full price history") {
    addFault("folded_sections", pageId,
      "Price history fold " + (histFold ? "present" : "absent") + ", summary lines " +
      (histSummaryEl ? (inFold(histSummaryEl) ? "folded" : "open") : "absent"),
      { shape: "history" });
  }
  for (const [heading, foldName, summaryPrefix] of [
      ["Specifications", "specs", "See all specifications ("],
      ["Feature checklist", "features", "See all features ("]]) {
    const hEl = Array.from(app.querySelectorAll("h3")).find(h => clean(h.textContent) === heading);
    if (!hEl) continue;
    const sectionEls = [];
    let sib = hEl.nextElementSibling;
    while (sib && sib.tagName !== "H3" && sib.tagName !== "SECTION") { sectionEls.push(sib); sib = sib.nextElementSibling; }
    let totalRows = 0, openRows = 0;
    sectionEls.forEach(el => {
      if (!el.querySelectorAll) return;
      el.querySelectorAll(".featlist li").forEach(li => { totalRows++; if (!inFold(li)) openRows++; });
    });
    const fold = sectionEls.find(el => el.tagName === "DETAILS" && el.getAttribute("data-fold") === foldName);
    if (totalRows > 3 && (!fold || fold.hasAttribute("open") || openRows !== 3 ||
        !clean((fold.querySelector("summary") || {}).textContent).startsWith(summaryPrefix))) {
      addFault("folded_sections", pageId,
        heading + " has " + totalRows + " stated rows, " + openRows + " open, fold " +
        (fold ? "present" : "absent"), { shape: foldName });
    }
    if (totalRows <= 3 && fold) {
      addFault("folded_sections", pageId,
        heading + " has only " + totalRows + " stated rows but renders a fold", { shape: foldName + "_needless" });
    }
  }
  const alertSummaries = Array.from(app.querySelectorAll("summary"))
    .filter(el => ["Set a price alert by email", "Price alert form"].includes(clean(el.textContent)));
  const alertForm = app.querySelector("form.alert-form");
  const alertFold = alertForm ? alertForm.closest('details.fold[data-fold="alert"]') : null;
  if (alertSummaries.length !== 1 || !alertForm || !alertFold || alertFold.hasAttribute("open")) {
    addFault("alert_fold", pageId,
      "Alert summary lines " + alertSummaries.length + ", callout " + (alertCallout ? "present" : "absent") +
      ", form " + (alertForm ? (alertFold ? "folded" : "open") : "absent"),
      { shape: "alert" });
  }
  const photoEl = app.querySelector(".detail .photo, .pv3-photo-frame, .pv3-photo");
  const buyEl = Array.from(app.querySelectorAll("a.btn, a.pv3-buy")).find(a => /^View at /.test(clean(a.textContent)) && !a.closest("[class*=sticky]") && !isHiddenEl(a));
  const follows = (a, b) => !!(a && b && (a.compareDocumentPosition(b) & 4));
  const orderOk = follows(photoEl, headlineEl) && follows(headlineEl, buyEl) &&
    follows(buyEl, alertCallout) && follows(alertCallout, answerEl);
  if (!orderOk || inFold(photoEl) || inFold(answerEl) || inFold(headlineEl) || inFold(buyEl)) {
    addFault("first_screen_order", pageId,
      "First screen order photo, price, buy, alert callout, answer below actions " +
      (orderOk ? "holds" : "broken") + "; folded: photo " + inFold(photoEl) +
      ", answer " + inFold(answerEl) + ", price " + inFold(headlineEl) + ", buy " + inFold(buyEl),
      { shape: "order" });
  }
  /* V3 form Dec 13, 2026: photo full width, no height cap. A cap
     rule at or under 220px is now the fault. */
  if (CTX.mobilePhotoCap && !CTX.mobilePhotoCapFaulted) {
    CTX.mobilePhotoCapFaulted = true;
    addFault("first_screen_order", "stylesheet",
      "Phone width photo height cap at or under 220px still in stylesheet, v3 photo is full width",
      { shape: "photo_cap" });
  }

  /* 30 chart dot crowding (Dec 28, 2026) */
  chartChecks(pageId, app, p);

  return { headline, answer, verdict };
}

CTX.headlineClaims = [];
CTX.countInputs = { homeTotal: null, homeRetailers: null, homeTiles: [], shop: {}, dropsHeader: null, dropsRows: null, compare: {} };
CTX.shopHeadings = {};

function cardChecks(pageId, app) {
  let cards = 0;
  app.querySelectorAll("article.card").forEach(card => {
    if (isHiddenEl(card)) return;
    cards++;
    const slugEl = card.querySelector("[data-open]");
    const slug = slugEl ? slugEl.getAttribute("data-open") : null;
    const rec = slug ? CTX.bySlug[slug] : null;
    const fromEl = card.querySelector(".linefrom");
    const priceEl = card.querySelector(".cp-tax.price, .cardprice");
    let tilePrice = null, tileKind = null;
    if (fromEl && /from/i.test(clean(fromEl.textContent))) { tilePrice = moneyFirst(clean(fromEl.textContent)); tileKind = "from"; }
    else if (priceEl) { tilePrice = moneyFirst(clean(priceEl.textContent)); tileKind = "shelf"; }
    if (slug && tilePrice != null) {
      CTX.tiles.push({ slug, price: tilePrice, surface: "shop_card", page: pageId, evidence: snippet(clean(renderedText(card)), 160) });
    } else if (slug) {
      bumpExtra("tile_vs_page_price", "skippedNoTilePrice", pageId.split(":")[1] || "shop");
    }
    const img = card.querySelector(".cardphoto img, .photo img, img");
    if (!img || !(img.getAttribute("src") || "") || card.querySelector(".nophoto, .nophoto-label")) {
      addFault("photo_missing_or_crop_risk", pageId,
        "Shop card with no rendered photo: " + snippet(clean(renderedText(card)), 140),
        { shape: "missing_card_photo" });
    }
    const lowestEl = card.querySelector(".lowestline");
    if (lowestEl && tilePrice != null) {
      const lowest = moneyFirst(clean(lowestEl.textContent));
      if (lowest != null && lowest === tilePrice) {
        addFault("duplicated_facts", pageId,
          "Card shelf " + moneyFmt(tilePrice) + " repeated as Lowest seen: " + snippet(clean(renderedText(card)), 160),
          { shape: "card_lowest_equals_shelf" });
      }
    }
    const regEl = card.querySelector(".regline");
    if (regEl && tilePrice != null) {
      const m = /below its regular price of \$([\d,]+(?:\.\d{2})?)/.exec(clean(regEl.textContent));
      if (m) {
        const regular = Math.round(parseFloat(m[1].replace(/,/g, "")) * 100);
        if (regular <= tilePrice) {
          addFault("was_at_or_below_current", pageId,
            clean(regEl.textContent) + " while card price is " + moneyFmt(tilePrice) + ": " + snippet(clean(renderedText(card)), 140),
            { shape: "card_regline" });
        }
      }
    }
    if (rec && tilePrice != null && tileKind === "shelf") {
      /* Tile vs page judged later against rendered headline. */
    }
  });
  return cards;
}

function homeChecks(pageId, app) {
  const text = clean(renderedText(app));
  const total = /([\d,]+)\s+products at Canadian retailers/.exec(text);
  if (total) CTX.countInputs.homeTotal = Number(total[1].replace(/,/g, ""));
  const retailers = /(\d+)\s+Canadian retailers tracked/.exec(text);
  if (retailers) CTX.countInputs.homeRetailers = Number(retailers[1]);
  app.querySelectorAll("button.cat-tile").forEach(btn => {
    const t = clean(renderedText(btn));
    const m = /^(.+?)(\d[\d,]*)\s+products\b/.exec(t);
    if (m) CTX.countInputs.homeTiles.push({ label: clean(m[1]), count: Number(m[2].replace(/,/g, "")), evidence: snippet(t, 160) });
  });
  const hero = app.querySelector("a.hero-drop");
  if (hero) {
    const href = hero.getAttribute("href") || "";
    const slug = href.startsWith("#product=") ? decodeURIComponent(href.slice(9)) : null;
    const was = moneyFirst(clean((hero.querySelector(".hd-was") || {}).textContent || ""));
    const now = moneyFirst(clean((hero.querySelector(".hd-now") || {}).textContent || ""));
    const heroText = clean(renderedText(hero));
    const downEl = hero.querySelector(".hd-chip, .hd-down, [class*=down]");
    let down = moneyFirst(clean((downEl || {}).textContent || ""));
    if (down == null) { const dm = /Down\s+\$([\d,]+(?:\.\d{2})?)/i.exec(heroText); if (dm) down = Math.round(parseFloat(dm[1].replace(/,/g, "")) * 100); }
    if (down == null && was != null && now != null) down = was - now;
    if (slug && now != null) CTX.tiles.push({ slug, price: now, surface: "home_biggest_drop", page: pageId, evidence: snippet(heroText, 180) });
    CTX.headlineClaims.push({ surface: "home_biggest_drop", page: pageId, slug, was, now, down, kind: "drop", evidence: snippet(heroText, 220) });
    /* Hero mainstream pick + red pill, Dec 13, 2026. */
    if (!/Biggest drop worth acting on/i.test(heroText)) {
      addFault("hero_mainstream_pick", pageId, "Hero label is not Biggest drop worth acting on: " + snippet(heroText, 180), { shape: "label" });
    }
    const pill = hero.querySelector(".hd-chip, [class*=pill], [class*=chip]");
    if (pill && /down|save/i.test(clean(pill.textContent))) {
      addFault("red_pill_home", pageId, "Hero saving in pill chip: " + clean(pill.textContent), { shape: "pill_chip" });
    }
    const img = hero.querySelector("img");
    if (!img) bumpExtra("photo_missing_or_crop_risk", "headlineNoPhotoElement", "home_biggest_drop");
  }
  app.querySelectorAll(".wch-row").forEach(row => {
    const slugEl = row.querySelector("[data-open]");
    const slug = slugEl ? slugEl.getAttribute("data-open") : null;
    const t = clean(renderedText(row));
    const kind = /^Price drop/i.test(t) ? "drop" : /^Price rise/i.test(t) ? "rise" : /back in stock/i.test(t) ? "back_in_stock" : "change";
    const monies = moneyAll(t);
    const was = monies.length > 0 ? monies[0] : null;
    const now = monies.length > 1 ? monies[1] : null;
    const down = monies.length > 2 ? monies[2] : (was != null && now != null ? Math.abs(was - now) : null);
    if (slug && now != null && kind !== "back_in_stock") {
      CTX.tiles.push({ slug, price: now, surface: "home_what_changed", page: pageId, evidence: snippet(t, 180) });
    }
    CTX.headlineClaims.push({ surface: "home_what_changed", page: pageId, slug, was, now, down, kind, evidence: snippet(t, 220) });
    const thumb = row.querySelector(".wch-thumb");
    if (thumb && !thumb.querySelector("img")) {
      addFault("photo_missing_or_crop_risk", pageId, "What changed row with no thumb photo: " + snippet(t, 140), { shape: "missing_what_changed_photo" });
    }
  });
}

function dropsChecks(pageId, app) {
  const text = clean(renderedText(app));
  const header = /(\d+)\s+price drops were recorded/.exec(text);
  if (header) CTX.countInputs.dropsHeader = Number(header[1]);
  const rows = Array.from(app.querySelectorAll(".drop-row"));
  CTX.countInputs.dropsRows = rows.length;
  for (const row of rows) {
    const slugEl = row.querySelector("[data-open]") || (row.hasAttribute && row.hasAttribute("data-open") ? row : null);
    let slug = slugEl ? slugEl.getAttribute("data-open") : null;
    if (!slug) {
      const link = (row.tagName === "A" ? row : null) || row.querySelector('a[href^="#product="]');
      const href = link ? (link.getAttribute("href") || "") : "";
      if (href.startsWith("#product=")) slug = decodeURIComponent(href.slice(9));
    }
    if (!slug && row.getAttribute) slug = row.getAttribute("data-slug");
    const t = clean(renderedText(row));
    const wasM = /Was\s+\$([\d,]+(?:\.\d{2})?)/i.exec(t);
    const nowM = /Now\s+\$([\d,]+(?:\.\d{2})?)/i.exec(t);
    const downM = /(?:Down|Dropped)\s+\$([\d,]+(?:\.\d{2})?)\s*·\s*(?:about\s+)?([\d.]+)%/i.exec(t);
    const was = wasM ? Math.round(parseFloat(wasM[1].replace(/,/g, "")) * 100) : null;
    const now = nowM ? Math.round(parseFloat(nowM[1].replace(/,/g, "")) * 100) : null;
    /* Exact down from was/now; displayed Down rounds to dollars. */
    const down = (was != null && now != null) ? was - now
      : (downM ? Math.round(parseFloat(downM[1].replace(/,/g, "")) * 100) : null);
    const pct = downM ? parseFloat(downM[2]) : null;
    if (slug && now != null) CTX.tiles.push({ slug, price: now, surface: "drops_row", page: pageId, evidence: snippet(t, 180) });
    CTX.headlineClaims.push({ surface: "drops_row", page: pageId, slug, was, now, down, pct, kind: "drop", tiedMarked: /\bTied(?![a-z])/.test(t), evidence: snippet(t, 220) });
    const img = row.querySelector(".drop-photo img, img");
    if (!img || !(img.getAttribute("src") || "")) {
      addFault("photo_missing_or_crop_risk", pageId, "Drops row with no rendered photo: " + snippet(t, 140), { shape: "missing_drops_photo" });
    }
    if (was != null && now != null && now >= was) {
      addFault("was_at_or_below_current", pageId, "Drops Was/Now not a drop: " + snippet(t, 180), { shape: "drops_was_now" });
    }
  }
}

function compareChecks(pageId, app, catKey, catLabel) {
  const text = clean(renderedText(app));
  const scoped = /Comparing\s+\d+\s+of the\s+([\d,]+)\s+eligible[^,]*, from\s+([\d,]+)\s+tracked/.exec(text);
  const comparing = /Comparing\s+\d+\s+of\s+([\d,]+)/.exec(text);
  if (scoped) CTX.countInputs.compare[catKey] = { label: catLabel, count: Number(scoped[2].replace(/,/g, "")), eligible: Number(scoped[1].replace(/,/g, "")) };
  else if (comparing) CTX.countInputs.compare[catKey] = { label: catLabel, count: Number(comparing[1].replace(/,/g, "")) };
  const table = app.querySelector("table.cmp2, table");
  if (!table) return;
  const headerCells = Array.from(table.querySelectorAll("th.cmp-prod"));
  const colSlugs = headerCells.map(th => {
    const slugEl = th.querySelector("[data-open]");
    return slugEl ? slugEl.getAttribute("data-open") : null;
  });
  headerCells.forEach((th, i) => {
    const slug = colSlugs[i];
    const headPriceEl = th.querySelector(".cmp-headprice, .price");
    const headPrice = headPriceEl ? moneyFirst(clean(headPriceEl.textContent)) : moneyFirst(clean(renderedText(th)));
    if (slug && headPrice != null) {
      CTX.tiles.push({ slug, price: headPrice, surface: "compare_head", page: pageId, evidence: snippet(clean(renderedText(th)), 180) });
    }
    const img = th.querySelector("img");
    if (!img || !(img.getAttribute("src") || "")) {
      addFault("photo_missing_or_crop_risk", pageId,
        "Compare column with no rendered photo: " + snippet(clean(renderedText(th)), 140),
        { shape: "missing_compare_photo" });
    }
  });
  const rowsByLabel = {};
  table.querySelectorAll("tr").forEach(tr => {
    const lab = tr.querySelector("th.cmp-lab");
    if (!lab) return;
    const label = clean(lab.textContent);
    const cells = Array.from(tr.querySelectorAll("td.cmp-cell"));
    rowsByLabel[label] = cells;
    /* Hidden tie on unambiguous money rows. */
    const measure = (cell) => {
      const t = clean(renderedText(cell));
      if (label === "Regular price") {
        const m = /\$([\d,]+(?:\.\d{2})?)\s*\([\d.]+% below regular\)/.exec(t);
        return m ? Math.round(parseFloat(m[1].replace(/,/g, "")) * 100) : null;
      }
      return moneyFirst(t);
    };
    if (["Shelf price", "Lowest seen", "Regular price"].includes(label)) {
      const values = cells.map(measure);
      cells.forEach((cell, i) => {
        if (!cell.classList.contains("cmp-best") || values[i] == null) return;
        const tied = values.map((v, j) => ({ v, j })).filter(x => x.j !== i && x.v === values[i] && !cells[x.j].classList.contains("cmp-best"));
        if (tied.length) {
          addFault("hidden_ties", pageId,
            "Compare row \"" + label + "\" marks column " + (i + 1) + " (" + (colSlugs[i] || "?") + ") best at " +
            moneyFmt(values[i]) + " but column " + (tied[0].j + 1) + " (" + (colSlugs[tied[0].j] || "?") + ") ties unmarked: " +
            snippet(clean(renderedText(cell)), 120) + " || " + snippet(clean(renderedText(cells[tied[0].j])), 120),
            { shape: "compare_best_tie" });
        }
      });
    }
    /* Source line naming another retailer than the column. */
    cells.forEach((cell, i) => {
      const slug = colSlugs[i]; const rec = slug ? CTX.bySlug[slug] : null;
      if (!rec) return;
      cell.querySelectorAll(".src").forEach(srcEl => {
        const srcText = clean(renderedText(srcEl));
        const named = retailerNamedIn(srcText);
        if (named && named.toLowerCase() !== rec.retailer.toLowerCase()) {
          addFault("feature_source_disagreement", pageId,
            "Compare \"" + label + "\" source names " + named + " in " + rec.retailer + " column (" + slug + "): " + srcText,
            { shape: "compare_source_names_other_retailer" });
        }
      });
    });
  });
  /* Two savings bases + was below, per column. */
  const shelfCells = rowsByLabel["Shelf price"] || [];
  const regularCells = rowsByLabel["Regular price"] || [];
  const timingCells = rowsByLabel["Timing against its own checks"] || [];
  colSlugs.forEach((slug, i) => {
    const shelf = shelfCells[i] ? moneyFirst(clean(renderedText(shelfCells[i]))) : null;
    const regText = regularCells[i] ? clean(renderedText(regularCells[i])) : "";
    const timingText = timingCells[i] ? clean(renderedText(timingCells[i])) : "";
    const regSaving = /\$[\d,]+(?:\.\d{2})?\s*\([\d.]+% below regular\)/.test(regText);
    const timingSaving = /\$[\d,]+(?:\.\d{2})?\s+above its lowest/i.test(timingText);
    if (regSaving && timingSaving) {
      addFault("two_savings_bases", pageId,
        "Compare column " + (slug || i + 1) + " regular basis [" + snippet(regText, 120) +
        "] + lowest basis [" + snippet(timingText, 120) + "]",
        { shape: "compare_column" });
    }
    const regular = regText ? moneyFirst(regText) : null;
    if (regular != null && shelf != null && regular <= shelf && /\$[\d,]+(?:\.\d{2})?\s*\([\d.]+% below regular\)/.test(regText)) {
      addFault("was_at_or_below_current", pageId,
        "Compare column " + (slug || i + 1) + " regular " + moneyFmt(regular) + " at/below shelf " + moneyFmt(shelf) + ": " + snippet(regText, 140),
        { shape: "compare_regular" });
    }
  });
}

function featuredPriceProof(rec, claim) {
  const reasons = [];
  const checks = (rec && Array.isArray(rec.checks) ? rec.checks : [])
    .filter(c => c && typeof c.price_cents === "number" && c.checked_date);
  if (!checks.length) return ["no recorded checks in export"];
  const latest = checks[0];
  if (claim.now == null || latest.price_cents !== claim.now) {
    reasons.push("latest check " + moneyFmt(latest.price_cents) + " on " + latest.checked_date +
      " does not equal featured now " + (claim.now == null ? "?" : moneyFmt(claim.now)));
  }
  if (stockState(latest.stock_note || rec.stock) !== "in stock") {
    reasons.push("latest check is not definite in stock (" + (latest.stock_note || rec.stock || "unstated") + ")");
  }
  const sameDayConflict = checks.find(c => c.checked_date === latest.checked_date && c.price_cents !== latest.price_cents);
  if (sameDayConflict) {
    reasons.push("same day contradiction on " + latest.checked_date + ": " +
      moneyFmt(sameDayConflict.price_cents) + " (" + (sameDayConflict.check_kind || "check") + ") against " +
      moneyFmt(latest.price_cents) + " (" + (latest.check_kind || "check") + ")");
  }
  let agreeing = 0;
  while (agreeing < checks.length && checks[agreeing].price_cents === latest.price_cents &&
      stockState(checks[agreeing].stock_note || rec.stock) === "in stock") agreeing++;
  if (agreeing < 2) reasons.push("only " + agreeing + " agreeing latest buyable read(s), second read required");
  const prior = checks[agreeing];
  if (!prior) reasons.push("no prior recorded price before the agreeing reads");
  else if (claim.was == null || prior.price_cents !== claim.was) {
    reasons.push("prior recorded price " + moneyFmt(prior.price_cents) + " on " + prior.checked_date +
      " does not equal featured was " + (claim.was == null ? "?" : moneyFmt(claim.was)));
  }
  if (rec.variants && rec.variants.length && claim.now != null &&
      !rec.variants.some(v => v.price === claim.now)) {
    reasons.push("featured now matches no recorded exact variant");
  }
  return reasons;
}

function headlineEligibilityChecks() {
  const drops = CTX.headlineClaims.filter(c => c.surface === "drops_row");
  const eligibleDrops = [];
  for (const claim of CTX.headlineClaims) {
    const rec = claim.slug ? CTX.bySlug[claim.slug] : null;
    const reasons = [];
    if (!rec) reasons.push("slug not in record");
    if (claim.kind === "drop") {
      if (rec && stockState(rec.stock) !== "in stock") reasons.push("not definite in stock (record stock: " + rec.stock + ")");
      const down = claim.down != null ? claim.down : (claim.was != null && claim.now != null ? claim.was - claim.now : null);
      const pct = claim.pct != null ? claim.pct : (claim.was ? (down / claim.was) * 100 : null);
      if (down == null || down < 500) reasons.push("below $5 floor (down " + (down == null ? "?" : moneyFmt(down)) + ")");
      if (pct == null || pct < 1) reasons.push("below 1 percent floor (" + (pct == null ? "?" : pct.toFixed(2) + "%") + ")");
      if (claim.surface === "drops_row" && !reasons.length) eligibleDrops.push(claim);
    }
    if (claim.kind === "back_in_stock" && rec && stockState(rec.stock) !== "in stock") {
      reasons.push("back-in-stock claim but record stock: " + rec.stock);
    }
    if (rec && claim.now != null && claim.kind !== "back_in_stock" && claim.now !== rec.price) {
      reasons.push("now price " + moneyFmt(claim.now) + " is not the record price " + moneyFmt(rec.price));
    }
    if (/total with delivery|delivered total/i.test(claim.evidence) && rec) {
      const ship = shippingState((rec.ship || "") + " " + (rec.shipNote || ""), claim.now);
      if (ship.state !== "proven_free") reasons.push("delivered claim without proven shipping (" + ship.reason + ")");
    }
    if (claim.kind === "drop" && (claim.surface === "home_biggest_drop" || claim.surface === "drops_row")) {
      const proofReasons = featuredPriceProof(rec, claim);
      if (proofReasons.length) {
        addFault("hero_price_proof", claim.page,
          claim.surface + " " + (claim.slug || "?") + ": " + proofReasons.join("; ") + " || " + claim.evidence,
          { shape: claim.surface });
        proofReasons.forEach(r => bumpExtra("hero_price_proof", "byReason",
          r.replace(/\$[\d,.]+/g, "$#").replace(/\(.*\)/, "").trim().slice(0, 70)));
      }
    }
    if (reasons.length) {
      addFault("headline_eligibility", claim.page,
        claim.surface + " " + (claim.slug || "?") + ": " + reasons.join("; ") + " || " + claim.evidence,
        { shape: claim.surface });
      reasons.forEach(r => bumpExtra("headline_eligibility", "byReason", r.replace(/\$[\d,.]+/g, "$#").replace(/\(.*\)/, "").trim().slice(0, 60)));
    }
  }
  /* Hero card: mainstream pick, Dec 13, 2026. No longer largest
     dollar drop; a luxury pick over $2,500 faults when an eligible
     mainstream drop at or under $2,500 exists. */
  const hero = CTX.headlineClaims.find(c => c.surface === "home_biggest_drop");
  if (hero && hero.now != null && hero.now > 250000) {
    const mainstream = eligibleDrops.filter(c => c.now != null && c.now <= 250000 && c.slug !== hero.slug);
    if (mainstream.length) {
      addFault("hero_mainstream_pick", hero.page,
        "Hero pick " + hero.slug + " at " + moneyFmt(hero.now) + " over mainstream ceiling while " +
        mainstream.length + " eligible drops at or under $2,500 exist, e.g. " + mainstream[0].slug +
        " || " + hero.evidence,
        { shape: "luxury_pick" });
    }
  }
  /* Drops rows tied on percent and dollars, fault only unmarked. */
  for (let i = 0; i < drops.length; i++) {
    for (let j = i + 1; j < drops.length; j++) {
      if (drops[i].pct != null && drops[i].pct === drops[j].pct && drops[i].down === drops[j].down && !(drops[i].tiedMarked && drops[j].tiedMarked)) {
        addFault("hidden_ties", drops[i].page,
          "Drops rows tied at " + drops[i].pct + "% / " + moneyFmt(drops[i].down) + ": " +
          drops[i].slug + " tiedMarked=" + !!drops[i].tiedMarked + " and " + drops[j].slug + " tiedMarked=" + !!drops[j].tiedMarked + " || " + drops[i].evidence + " || " + drops[j].evidence,
          { shape: "drops_row_tie" });
      }
    }
  }
  const f = faults.get("headline_eligibility");
  f.extra.claimsChecked = CTX.headlineClaims.length;
  f.extra.bySurface = {};
  CTX.headlineClaims.forEach(c => f.extra.bySurface[c.surface] = (f.extra.bySurface[c.surface] || 0) + 1);
}

function countsChecks(recordDropsCount) {
  const table = [];
  const check = (surface, rendered, record, evidence) => {
    const agree = rendered != null && record != null && rendered === record;
    table.push({ surface, rendered, record, agree });
    if (rendered != null && record != null && !agree) {
      addFault("counts_disagree", surface,
        surface + " renders " + rendered + " but record scope is " + record + (evidence ? ": " + evidence : ""),
        { shape: surface.split(":")[0] });
    }
  };
  check("home:total", CTX.countInputs.homeTotal, CTX.products.length);
  check("home:retailers", CTX.countInputs.homeRetailers, CTX.retailers.length);
  const pubCounts = {};
  CTX.products.forEach(p => pubCounts[p.pub] = (pubCounts[p.pub] || 0) + 1);
  for (const tile of CTX.countInputs.homeTiles) {
    const pub = Object.keys(CTX.shopHeadings).find(k => CTX.shopHeadings[k].toLowerCase() === tile.label.toLowerCase());
    check("home:tile:" + tile.label, tile.count, pub ? pubCounts[pub] : null, tile.evidence);
  }
  let shopSum = 0;
  for (const pub of Object.keys(pubCounts)) {
    const s = CTX.countInputs.shop[pub] || {};
    if (s.tracked != null) shopSum += s.tracked;
    check("shop:" + pub + ":tracked", s.tracked != null ? s.tracked : null, pubCounts[pub]);
    if (s.pagerTotal != null) check("shop:" + pub + ":pager", s.pagerTotal, pubCounts[pub]);
    if (s.chipSum != null && s.chipCount > 0) {
      table.push({ surface: "shop:" + pub + ":chip_sum", rendered: s.chipSum, record: pubCounts[pub], agree: s.chipSum === pubCounts[pub] });
      if (s.chipSum < pubCounts[pub]) {
        addFault("counts_disagree", "shop:" + pub,
          "Subcategory chips sum to " + s.chipSum + " of " + pubCounts[pub] + " in " + pub +
          " (" + (pubCounts[pub] - s.chipSum) + " products in no named subcategory chip)",
          { shape: "shop_chip_coverage" });
      }
    }
    const cmp = CTX.countInputs.compare[pub];
    if (cmp) {
      check("compare:" + pub, cmp.count, pubCounts[pub], "Comparing 4 of " + (cmp.eligible != null ? "the " + cmp.eligible + " eligible, from " : "") + cmp.count + " in " + cmp.label);
      if (cmp.eligible != null && cmp.eligible > pubCounts[pub]) {
        addFault("counts_disagree", "compare:" + pub,
          "Compare eligible pool " + cmp.eligible + " exceeds category total " + pubCounts[pub] + " in " + pub,
          { shape: "compare_eligible_exceeds_total" });
      }
    }
  }
  check("shop:category_sum", shopSum || null, CTX.products.length);
  check("drops:header_vs_rows", CTX.countInputs.dropsHeader, CTX.countInputs.dropsRows);
  check("drops:rows_vs_record", CTX.countInputs.dropsRows, recordDropsCount);
  faults.get("counts_disagree").extra.surfaces = table;
}

function tileVsPageChecks() {
  let checked = 0;
  for (const tile of CTX.tiles) {
    const headline = CTX.headlineBySlug[tile.slug];
    if (headline == null) { bumpExtra("tile_vs_page_price", "skippedNoHeadline", tile.surface); continue; }
    checked++;
    if (tile.price !== headline) {
      addFault("tile_vs_page_price", tile.page,
        tile.surface + " " + tile.slug + " shows " + moneyFmt(tile.price) +
        " but its product page headline is " + moneyFmt(headline) + ": " + tile.evidence,
        { shape: tile.surface });
    }
  }
  faults.get("tile_vs_page_price").extra.tilesChecked = checked;
  faults.get("tile_vs_page_price").extra.tilesCollected = CTX.tiles.length;
}

async function main() {
  const started = Date.now();
  const arg = process.argv[2];
  const outArg = process.argv[3];
  if (!arg || arg === "--help" || arg === "-h") {
    console.error("Usage: node --max-old-space-size=4096 render-lint.js <export.html or split candidate dir> [output.json]");
    process.exit(arg ? 0 : 1);
  }
  const stat = fs.statSync(arg);
  const htmlPath = path.resolve(stat.isDirectory() ? path.join(arg, "index.html") : arg);
  const baseDir = path.dirname(htmlPath);
  if (!fs.existsSync(htmlPath)) { console.error("render-lint: candidate not found: " + htmlPath); process.exit(1); }
  const html = fs.readFileSync(htmlPath, "utf8");
  const sha256 = crypto.createHash("sha256").update(html, "utf8").digest("hex");

  const detailDir = path.join(baseDir, "assets", "detail");
  const detail = {};
  if (fs.existsSync(detailDir)) {
    for (const f of fs.readdirSync(detailDir)) {
      if (!f.endsWith(".json")) continue;
      try { detail[f.slice(0, -5)] = JSON.parse(fs.readFileSync(path.join(detailDir, f), "utf8")); } catch (e) {}
    }
  }
  const isSplit = Object.keys(detail).length > 0;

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
  await sleep(350);
  if (!w.PRODUCTS || !Array.isArray(w.PRODUCTS) || !w.PRODUCTS.length) {
    console.error("render-lint: PRODUCTS missing or empty in " + htmlPath);
    process.exit(1);
  }
  /* Reference record: embedded PRODUCTS, with split detail fields
     merged over them when the candidate is split (the gate judges
     against the full record the same way). */
  const products = w.PRODUCTS.map(p => detail[p.slug] ? Object.assign({}, p, detail[p.slug], { slug: p.slug }) : p);
  CTX.products = products;
  products.forEach(p => { CTX.bySlug[p.slug] = p; });
  CTX.retailers = [...new Set(products.map(p => p.retailer).filter(Boolean))];
  CTX.referenceDate = process.env.RENDER_LINT_AS_OF ||
    products.map(p => p.checked).filter(Boolean).sort().slice(-1)[0];
  CTX.referenceYear = Number(CTX.referenceDate.slice(0, 4));
  for (const p of products) {
    for (const tok of (clean(p.name) + " " + clean(p.retailer)).match(/[A-Za-z][A-Za-z']+/g) || []) {
      if (/[a-z][A-Z]/.test(tok)) CTX.knownCamelTokens.add(tok);
    }
  }
  /* Stylesheet object-fit:cover rules, for DOM crop-risk detection. */
  const css = Array.from(doc.querySelectorAll("style")).map(s => s.textContent).join("\n");
  CTX.cssText = css;
  /* Shorter pages (Dec 11, 2026): the phone photo cap the first
     screen check judges. A max width 700 rule capping the detail
     photo height at 220px or less. */
  CTX.mobilePhotoCap = /@media\(max-width:700px\)\{[\s\S]*?\.detail \.photo\{[^}]*height:(\d+)px/.test(css) &&
    Number((/@media\(max-width:700px\)\{[\s\S]*?\.detail \.photo\{[^}]*height:(\d+)px/.exec(css) || [])[1]) <= 220;
  for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (/object-fit\s*:\s*cover/i.test(m[2])) {
      m[1].split(",").map(s => s.trim()).filter(Boolean).forEach(sel => CTX.coverRules.push(sel));
    }
  }

  const app = () => doc.querySelector("#app") || doc.body;
  const routes = [];
  const noteRoute = r => { routes.push(r); CTX.routesRendered.push(r); };

  /* Discover section routes from the rendered header nav. */
  const navDiscovery = [];
  for (const label of ["Shop", "Compare", "Drops", "Guides", "How this works"]) {
    const btn = Array.from(doc.querySelectorAll("header button")).find(b => clean(b.textContent) === label);
    if (!btn) { navDiscovery.push({ label, found: false }); continue; }
    btn.dispatchEvent(new w.MouseEvent("click", { bubbles: true }));
    await sleep(60);
    navDiscovery.push({ label, found: true, view: w.state && w.state.view, cat: w.state && w.state.cat });
  }

  /* Home (Shop, cat=all). */
  w.eval('state.view="shop"; state.cat="all"; state.subcat=null; state.retailer=null; state.query=""; state.detail=null; state.shopPage=1; state.shopPageKey=null; render();');
  await sleep(50);
  CTX.retailerDisplay = Array.from(app().querySelectorAll("button.rchip")).map(b => clean(b.textContent)).filter(Boolean);
  noteRoute("home (nav Shop, view=shop cat=all)");
  genericPageChecks("home", app(), "home", null, null);
  homeChecks("home", app());

  /* Shop, each category, every pager page. */
  const pubs = [...new Set(products.map(p => p.pub))];
  for (const pub of pubs) {
    w.eval('state.view="shop"; state.cat=' + JSON.stringify(pub) +
      '; state.subcat=null; state.retailer=null; state.query=""; state.detail=null; state.shopPage=1; state.shopPageKey=null; render();');
    await sleep(30);
    const heading = clean((app().querySelector("h2") || {}).textContent || pub);
    CTX.shopHeadings[pub] = heading;
    const countLine = Array.from(app().querySelectorAll("p")).map(p => clean(p.textContent)).find(t => /products tracked/.test(t)) || "";
    const tracked = /([\d,]+)\s+products tracked/.exec(countLine);
    const pagerText = clean((app().querySelector(".shop-pager") || {}).textContent || "");
    const pagerPages = /Page\s+\d+\s+of\s+(\d+)/.exec(pagerText);
    const pageCount = pagerPages ? Number(pagerPages[1]) : 1;
    const chips = Array.from(app().querySelectorAll(".subchip")).map(c => {
      const m = /·\s*([\d,]+)\s*$/.exec(clean(c.textContent));
      return m ? Number(m[1].replace(/,/g, "")) : null;
    }).filter(v => v != null);
    CTX.countInputs.shop[pub] = {
      heading,
      tracked: tracked ? Number(tracked[1].replace(/,/g, "")) : null,
      pagerTotal: null,
      chipSum: chips.length ? chips.reduce((a, b) => a + b, 0) : null,
      chipCount: chips.length
    };
    let cardsSeen = 0;
    for (let page = 1; page <= pageCount; page++) {
      if (page > 1) {
        w.eval("state.shopPage=" + page + "; render();");
        await sleep(20);
      }
      const route = "shop:" + pub + ":page" + page;
      noteRoute(route);
      CTX.skipTemplateChecks = page > 1;
      genericPageChecks(route, app(), "shop", null, null);
      CTX.skipTemplateChecks = false;
      cardsSeen += cardChecks(route, app());
    }
    CTX.countInputs.shop[pub].pagerTotal = cardsSeen;
    CTX.countInputs.shop[pub].pagerPages = pageCount;
  }

  /* Drops. */
  w.eval('go("drops")');
  await sleep(50);
  noteRoute("drops (nav Drops, view=drops)");
  if (!w.state || w.state.view !== "drops") addFault("render_failure", "drops", "Drops view did not render, state view=" + (w.state && w.state.view), { shape: "section" });
  genericPageChecks("drops", app(), "drops", null, null);
  dropsChecks("drops", app());

  /* Compare, each rendered category button. */
  w.eval('go("compare")');
  await sleep(50);
  const cmpLabels = Array.from(app().querySelectorAll("button.cmp-cat")).map(b => clean(b.textContent));
  for (const label of cmpLabels) {
    const btn = Array.from(app().querySelectorAll("button.cmp-cat")).find(b => clean(b.textContent) === label);
    if (!btn) continue;
    btn.dispatchEvent(new w.MouseEvent("click", { bubbles: true }));
    await sleep(60);
    const catKey = (w.state && w.state.cmpExampleCat) || label;
    const route = "compare:" + catKey;
    noteRoute(route + " (" + label + ")");
    genericPageChecks(route, app(), "compare", null, null);
    compareChecks(route, app(), catKey, label);
  }

  /* Guides index plus each guide. */
  w.eval('go("guides")');
  await sleep(50);
  noteRoute("guides (nav Guides, view=guides)");
  genericPageChecks("guides", app(), "guides", null, null);
  const guideCount = Array.from(app().querySelectorAll("button")).filter(b => clean(b.textContent) === "Read the guide").length;
  for (let i = 0; i < guideCount; i++) {
    w.eval('go("guides")');
    await sleep(30);
    const btns = Array.from(app().querySelectorAll("button")).filter(b => clean(b.textContent) === "Read the guide");
    if (!btns[i]) break;
    btns[i].dispatchEvent(new w.MouseEvent("click", { bubbles: true }));
    await sleep(50);
    const guideId = (w.state && w.state.guide) || String(i);
    const route = "guide:" + guideId;
    noteRoute(route);
    genericPageChecks(route, app(), "guide", null, null);
  }

  /* How this works. */
  w.eval('go("how")');
  await sleep(50);
  noteRoute("how (nav How this works, view=how)");
  genericPageChecks("how", app(), "how", null, null);

  /* Every product page. */
  let renderedProducts = 0;
  for (let i = 0; i < products.length; i++) {
    const p = products[i];
    w.location.hash = "#product=" + encodeURIComponent(p.slug);
    let waited = 0;
    while (waited < 2000) {
      await sleep(isSplit ? 60 : 2);
      waited += isSplit ? 60 : 2;
      if (w.state && w.state.view === "detail" && w.state.detail === p.slug) {
        if (isSplit && waited < 120) continue;
        break;
      }
    }
    const pageId = "product:" + p.slug;
    if (!w.state || w.state.view !== "detail" || w.state.detail !== p.slug || !clean(app().textContent)) {
      addFault("render_failure", pageId,
        "Product page did not render to detail view, state=" + (w.state && w.state.view) + "/" + (w.state && w.state.detail),
        { shape: "product" });
      continue;
    }
    renderedProducts++;
    genericPageChecks(pageId, app(), "product", p, null);
    productPageChecks(pageId, app(), p);
    if ((i + 1) % 500 === 0) console.error("render-lint: " + (i + 1) + "/" + products.length + " product pages");
  }

  /* Cross-surface judgements. */
  let recordDropsCount = null;
  try {
    if (isSplit) {
      w.__LINT_DETAIL = JSON.parse(JSON.stringify(detail));
      recordDropsCount = w.eval(`(function(){
        var saved = {};
        PRODUCTS.forEach(function(p){ saved[p.slug] = p.checks; if (window.__LINT_DETAIL[p.slug]) p.checks = window.__LINT_DETAIL[p.slug].checks; });
        var n = computeDrops().length;
        PRODUCTS.forEach(function(p){ p.checks = saved[p.slug]; });
        delete window.__LINT_DETAIL;
        return n;
      })()`);
    } else {
      recordDropsCount = w.eval("computeDrops().length");
    }
  } catch (e) { recordDropsCount = null; }
  /* Static indexing pages (Dec 29, 2026): when the run passes
     --static <dir>, the generated static tree in that directory is
     checked against the record: every product has a page at
     products/<slug>/index.html with a unique title and meta, a self
     canonical, static JSON-LD whose Offer price equals the record
     price, and no fragment links; every public category has a page
     linking every product in it. */
  const staticArgIdx = process.argv.indexOf("--static");
  if (staticArgIdx >= 0 && process.argv[staticArgIdx + 1]) {
    const sDir = path.resolve(process.argv[staticArgIdx + 1]);
    const titles = new Map(), metas = new Map();
    const byPub = {};
    products.forEach(p => { (byPub[p.pub] = byPub[p.pub] || []).push(p); });
    products.forEach(p => {
      const pageId = "static:" + p.slug;
      const f = path.join(sDir, "products", p.slug, "index.html");
      if (!fs.existsSync(f)) { addFault("static_indexing", pageId, "static product page missing"); return; }
      const h = fs.readFileSync(f, "utf8");
      const title = (h.match(/<title>([^<]*)<\/title>/) || [])[1] || "";
      const meta = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
      if (!title) addFault("static_indexing", pageId, "no title");
      else if (titles.has(title)) addFault("static_indexing", pageId, "title duplicates " + titles.get(title));
      else titles.set(title, p.slug);
      if (!meta) addFault("static_indexing", pageId, "no meta description");
      else if (metas.has(meta)) addFault("static_indexing", pageId, "meta duplicates " + metas.get(meta));
      else metas.set(meta, p.slug);
      const canon = (h.match(/<link rel="canonical" href="([^"]*)"/) || [])[1] || "";
      if (canon !== "https://canadahomegym.ca/products/" + p.slug + "/")
        addFault("static_indexing", pageId, "canonical not self: " + canon);
      let ldPrice = null;
      const ldm = h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
      if (ldm) {
        try {
          const ld = JSON.parse(ldm[1]);
          const prod = (ld["@graph"] || []).find(x => x["@type"] === "Product");
          if (prod && prod.offers) ldPrice = prod.offers.price;
        } catch (e) {}
      }
      if (ldPrice == null) addFault("static_indexing", pageId, "no static Product JSON-LD price");
      else if (Math.round(parseFloat(ldPrice) * 100) !== p.price)
        addFault("static_indexing", pageId, "JSON-LD price " + ldPrice + " != record " + (p.price / 100).toFixed(2));
      if (/#product=|href="#/.test(h)) addFault("static_indexing", pageId, "fragment link on static page");
    });
    Object.keys(byPub).forEach(pub => {
      const pageId = "static-cat:" + pub;
      const f = path.join(sDir, pub, "index.html");
      if (!fs.existsSync(f)) { addFault("static_indexing", pageId, "static category page missing"); return; }
      const h = fs.readFileSync(f, "utf8");
      byPub[pub].forEach(p => {
        if (!h.includes('href="/products/' + p.slug + '/"'))
          addFault("static_indexing", pageId, "category page does not link " + p.slug);
      });
      if (/#product=|href="#/.test(h)) addFault("static_indexing", pageId, "fragment link on static category page");
    });
  }

  headlineEligibilityChecks();
  countsChecks(recordDropsCount);
  tileVsPageChecks();
  if (faults.get("price_match_unnamed_or_no_terms").extra.totalClaims == null) {
    faults.get("price_match_unnamed_or_no_terms").extra.totalClaims = 0;
    faults.get("price_match_unnamed_or_no_terms").extra.forms = {};
  }
  faults.get("stale_unmarked").extra.ageDistributionDays = CTX.ageDist;
  faults.get("stale_unmarked").extra.ageBuckets = CTX.ageBuckets;
  faults.get("related_cross_subcategory").extra.audienceLimit =
    "Record carries no audience field; audience judged only by explicit women/men/kids tokens in both product names.";
  faults.get("photo_missing_or_crop_risk").extra.limit =
    "jsdom cannot measure pixels; missing photos and object-fit:cover styling only. Actual cropping in a real browser is not judged.";
  faults.get("headline_no_variant_match").extra.byRetailer =
    faults.get("headline_no_variant_match").extra.byRetailer || {};
  if (faults.get("headline_no_variant_match").extra.all) {
    faults.get("headline_no_variant_match").extra.all.sort((a, b) =>
      a.retailer.localeCompare(b.retailer) || a.slug.localeCompare(b.slug));
  }

  const runtimeMs = Date.now() - started;
  const classes = {};
  const summary = [];
  for (const [id, title] of CLASS_DEFS) {
    const f = faults.get(id);
    classes[id] = {
      title, count: f.count, pagesAffected: f.pages.size,
      examples: f.examples, extra: f.extra
    };
    summary.push({ class: id, title, count: f.count, pagesAffected: f.pages.size });
  }
  const faultClasses = summary.filter(s => s.count > 0);
  const result = {
    tool: "render-lint.js",
    jsdomSource,
    input: { path: htmlPath, bytes: Buffer.byteLength(html, "utf8"), sha256, splitDetailFiles: Object.keys(detail).length },
    referenceDate: CTX.referenceDate,
    referenceDateBasis: process.env.RENDER_LINT_AS_OF ? "RENDER_LINT_AS_OF override" : "latest checked date in the record",
    runtimeMs, runtimeSeconds: Math.round(runtimeMs / 100) / 10,
    pageScriptErrorsLogged: pageErrors,
    coverage: {
      productsInRecord: products.length,
      productPagesRendered: renderedProducts,
      sectionRoutesRendered: routes,
      sectionRouteCount: routes.length,
      navDiscovery,
      shopCategories: pubs.map(pub => ({ pub, heading: CTX.shopHeadings[pub], pagerPages: CTX.countInputs.shop[pub] && CTX.countInputs.shop[pub].pagerPages })),
      tilesCollected: CTX.tiles.length
    },
    summary,
    faultClassCount: faultClasses.length,
    cleanClasses: summary.filter(s => s.count === 0).map(s => s.class),
    classes,
    limits: [
      "Visible rendered text excludes select menus, SVG chart point titles and display:none subtrees; copy behind those is not linted.",
      "Photo crop is DOM styling only (object-fit:cover); jsdom cannot measure pixels.",
      "Audience has no record field; explicit name tokens only.",
      "Biggest-drop judgement compares against rendered Drops rows (top 25 by percent), not an uncapped record-wide drop scan.",
      "Price-match and terms naming are line-level tests; page context is shown in evidence but does not clear them."
    ]
  };
  const json = JSON.stringify(result, null, 2) + "\n";
  const tableLines = [
    "render-lint: " + renderedProducts + "/" + products.length + " product pages, " + routes.length +
      " section routes, reference date " + CTX.referenceDate + ", " + result.runtimeSeconds + "s",
    "class | count | pages affected"
  ].concat(summary.map(s => s.class + " | " + s.count + " | " + s.pagesAffected));
  tableLines.push(faultClasses.length
    ? "render-lint: FAULTS in " + faultClasses.length + " class(es)"
    : "render-lint: CLEAN");
  if (outArg) {
    fs.writeFileSync(path.resolve(outArg), json);
    console.log(tableLines.join("\n"));
    console.log("render-lint: wrote " + path.resolve(outArg));
  } else {
    console.error(tableLines.join("\n"));
    process.stdout.write(json);
  }
  process.exit(faultClasses.length ? 1 : 0);
}

main().catch(e => { console.error("render-lint crashed: " + (e && e.stack || e)); process.exit(1); });

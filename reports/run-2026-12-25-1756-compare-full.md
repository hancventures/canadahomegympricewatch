# Checker run report

Run at (UTC): 2026-12-25T17:56:09.563500+00:00
Mode: full run, all stores with a reader (10 Shopify, 6 structured, Peloton, Rogue); COMPARE MODE: the reference record is the live published catalogue at https://canadahomegym.ca/, not the local data file. OBSERVE ONLY: no prices changed, data file untouched, nothing published, no email sent.
Products checked: 2061
Summary: DIFFERENCE 29, HELD READ 11, MATCH 1528, READ FAILURE 493

## Per store results

### Bells of Steel

Attempted 118; exact matches 116; price differences 0; held reads 2; stock changes 1; read failures 0.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Bells of Steel Dead Bounce All Black Bumper Plates, 260 lb Set | $587.95 (reg $559.99, stock in_stock) | not stated (reg not stated, stock None) | HELD READ | read via Shopify .js; record is missing its headline variant marker: the record carries no recorded variants and no headline variant marker; the page sells 5 variants (10 LB (Pair) at $57.99, 15 LB (Pair) at $79.99, 25 LB (Pair) at $109.99, 35 LB (Pair) at $149.99, 45 LB (Pair) at $189.99); none is priced at the recorded $587.95, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |
| Ergo Rubber Hex Dumbbells | $1,080.99 (reg $1,080.99, stock in_stock) | not stated (reg not stated, stock None) | HELD READ | read via Shopify .js; record is missing its headline variant marker: the record carries 3 recorded variants, none of them marked as the headline variant; the page sells 23 variants (5 LB (Pair) at $25.99, 7.5 LB (Pair) at $35.99, 10 LB (Pair) at $41.99, 12.5 LB (Pair) at $50.99, 15 LB (Pair) at $61.99, 17.5 LB (Pair) at $71.99, 20 LB (Pair) at $81.99, 25 LB (Pair) at $107.99, 30 LB (Pair) at $127.99, 35 LB (Pair) at $149.99, 40 LB (Pair) at $163.99, 45 LB (Pair) at $185.99, 50 LB (Pair) at $205.99, 55 LB (Pair) at $225.99, 60 LB | 27 KG (Pair) at $247.99, 65 LB | 30 KG (Pair) at $267.99, 70 LB | 32 KG (Pair) at $287.99, 75 LB |  34 KG (Pair) at $309.99, 80 LB | 36 KG (Pair) at $329.99, 85 LB | 39 KG (Pair) at $349.99, 90 LB | 41 KG (Pair) at $369.99, 95 LB | 43 KG (Pair) at $391.99, 100 LB (Pair) at $411.99); none is priced at the recorded $1,080.99, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |
| Functional Trainer Cable Tower | $1,699.99 (reg $3,199.99, stock in_stock) | $1,699.99 (reg not stated, stock out_of_stock) | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,699.99 among the page's 5 variants; compare at price differs: recorded $3,199.99, read not stated; stock change: recorded in_stock, page now states out_of_stock |

### Montreal Weights

Attempted 102; exact matches 92; price differences 0; held reads 0; stock changes 2; read failures 10.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Montreal Weights Ascend 2.0 Bench | $199.00 (reg $279.00, stock in_stock) | $199.00 (reg $279.00, stock out_of_stock) | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $199.00 among the page's 3 variants; 3 variants carry that price; stock change: recorded in_stock, page now states out_of_stock |
| Kettle Grip | $49.99 (reg $49.99, stock out_of_stock) | $49.99 (reg $49.99, stock in_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded out_of_stock, page now states in_stock |
| Ascend R-300 Foldable Wooden Water Rower | $649.00 (reg $1,199.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Ascend R-200 Air Rower | $699.00 (reg $899.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Ascend L-200 Performance Elliptical | $539.00 (reg $649.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Thinkrider X7 Smart Bike Trainer | $899.00 (reg $1,599.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Ascend Shock Absorbing Tiles | $99.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Ascend Rower Mat | $79.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Fabric Resistance Loop Bands - Set of 3 | $9.99 (reg $19.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| High Speed Jump Rope | $19.99 (reg $29.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Foam Roller - Black | $25.00 (reg $30.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| S2 Heart Rate Monitor Chest Strap | $49.99 (reg $59.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |

### Gorila Fitness

Attempted 62; exact matches 62; price differences 0; held reads 0; stock changes 0; read failures 0.

### Northern Fitness

Attempted 107; exact matches 102; price differences 0; held reads 3; stock changes 4; read failures 2.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Orion Rubber Hex Dumbbells | $5.70 (reg $10.00, stock in_stock) | not stated (reg not stated, stock None) | HELD READ | read via Shopify .js; record is missing its headline variant marker: the record carries 6 recorded variants, none of them marked as the headline variant; the page sells 29 variants (5 LB at $5.50, 8 LB at $8.80, 10 LB at $11.00, 12 LB at $13.20, 15 LB at $16.50, 17.5 LB at $19.25, 20 LB at $22.00, 25 LB at $27.50, 30 LB at $33.00, 35 LB at $38.50, 40 LB at $44.00, 45 LB at $49.50, 50 LB at $55.00, 55 LB at $60.50, 60 LB at $66.00, 65 LB at $71.50, 70 LB at $77.00, 75 LB at $82.50, 80 LB at $88.00, 85 LB at $93.50, 90 LB at $99.00, 95 LB at $104.50, 100 LB at $110.00, 105 LB at $115.50, 110 LB at $121.00, 115 LB at $126.50, 120 LB at $132.00, 125 LB at $137.50, 130 LB at $143.00); none is priced at the recorded $5.70, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |
| Northern Fitness Orion Cast Iron Kettlebell | $14.00 (reg $18.50, stock in_stock) | not stated (reg not stated, stock None) | HELD READ | read via Shopify .js; record is missing its headline variant marker: the record carries 21 recorded variants, none of them marked as the headline variant; the page sells 21 variants (4 kg (9 lbs) at $13.58, 6 kg (13 lbs) at $19.89, 8 kg (18 lbs) at $26.68, 10 kg (22 lbs) at $33.47, 12 kg (26 lbs) at $39.29, 14 kg (30 lbs) at $46.08, 16 kg (35 lbs) at $52.87, 18 kg (40 lbs) at $57.23, 20 kg (44 lbs) at $67.42, 24 kg (53 lbs) at $81.00, 28 kg (62 lbs) at $88.76, 32 kg (70 lbs) at $96.52, 36 kg (79 lbs) at $120.77, 40 kg (88 lbs) at $138.23, 44 kg (97 lbs) at $143.56, 48 kg (106 lbs) at $153.26, 52 kg (115 lbs) at $170.72, 56 kg (123 lbs) at $180.42, 60 kg (132 lbs) at $193.03, 70 kg (154 lbs) at $235.00, 80 kg (176 lbs) at $265.00); none is priced at the recorded $14.00, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |
| REP Fitness Summit All-In-One Trainer with Ares 2.0 | $6,701.40 (reg $7,446.00, stock in_stock) | $6,701.40 (reg $7,446.00, stock out_of_stock) | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $6,701.40 among the page's 16 variants; 6 variants carry that price; stock change: recorded in_stock, page now states out_of_stock |
| WaterRower Club S4 | $1,659.00 (reg not stated, stock in_stock) | $1,659.00 (reg $1,659.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; compare at price differs: recorded not stated, read $1,659.00; stock change: recorded in_stock, page now states out_of_stock |
| COREFX Slam Ball | $28.79 (reg $34.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 404 from the retailer's site |
| Force USA Ultimate 45 Degree Leg Press Hack Squat Combo | $2,199.00 (reg $2,999.00, stock out_of_stock) | $2,199.00 (reg $2,999.00, stock in_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded out_of_stock, page now states in_stock |
| Force USA Compact Leg Press Hack Squat | $1,299.00 (reg $1,599.00, stock out_of_stock) | $1,299.00 (reg $1,599.00, stock in_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded out_of_stock, page now states in_stock |
| Orion Nordic Bench Floor GHD | $299.00 (reg $599.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 404 from the retailer's site |
| Pro 100 EXP Adjustable Dumbbells | 5-100lb Full Set (PowerBlock) | $1,232.00 (reg $1,639.00, stock in_stock) | not stated (reg not stated, stock None) | HELD READ | read via Shopify .js; record is missing its headline variant marker: the record carries 2 recorded variants, none of them marked as the headline variant; the page sells 2 variants (Regular at $1,195.00, Knurled at $1,195.00); none is priced at the recorded $1,232.00, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |

### Treadmill Factory

Attempted 307; exact matches 248; price differences 1; held reads 2; stock changes 7; read failures 56.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Weider Cast Iron Hex Dumbbell | $17.50 (reg $35.00, stock out_of_stock) | $24.15 (reg not stated, stock in_stock) | DIFFERENCE | read via page fallback (page JSON-LD offer); .js and .json failed: ['HTTP Error 404: Not Found', 'Shopify JSON carried no variants']; the page sells a single variant; the record carries no headline variant marker; price rise of $6.65 (38.0 percent) since the last recorded check; compare at price differs: recorded $35.00, read not stated; stock change: recorded out_of_stock, page now states in_stock |
| Weider Urethane Dumbbell | $5.00 (reg $10.00, stock in_stock) | $24.15 (reg not stated, stock in_stock) | HELD READ | read via page fallback (page JSON-LD offer); .js and .json failed: ['HTTP Error 404: Not Found', 'Shopify JSON carried no variants']; the page sells a single variant; the record carries no headline variant marker; read is 383.0 percent away from the recorded price, at or over the 40 percent hold line; reported, not treated as a price; compare at price differs: recorded $10.00, read not stated |
| Treadmill Factory XM Cast Iron Kettlebell | $16.00 (reg not stated, stock in_stock) | $64.00 (reg not stated, stock out_of_stock) | HELD READ | read via page fallback (page JSON-LD offer); .js and .json failed: ['HTTP Error 404: Not Found', 'Shopify JSON carried no variants']; the page sells a single variant; the record carries no headline variant marker; read is 300.0 percent away from the recorded price, at or over the 40 percent hold line; reported, not treated as a price; stock change: recorded in_stock, page now states out_of_stock |
| Gorilla 8mm 4 x 25 ft Roll, Gray | $299.00 (reg $499.00, stock in_stock) | $299.00 (reg $499.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Gorilla 4 x 6 ft Rubber Floor, 1/2 in, Black | $99.00 (reg $169.00, stock out_of_stock) | $99.00 (reg $169.00, stock in_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded out_of_stock, page now states in_stock |
| Element Fitness Premium Virgin Rubber Olympic Plates | $3.23 (reg $5.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 404 from the retailer's site |
| IRONAX XC — LSC Leverage Squat / Calf | $1,299.00 (reg $1,799.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS Commercial Hip Thrust Pro Glute Bench | $699.00 (reg $1,399.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| IRONAX XC — SHA Standing Hip Abductor | $999.00 (reg $1,499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Commercial Hip Thrust | $1,697.88 (reg $3,999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element CARBON DUAL Leg Extension / Leg Curl Black (9019) | $2,299.00 (reg $3,999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| IRONAX XC — SLE Seated Leg Extension | $799.00 (reg $1,299.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Cobalt Dual Leg Ext & Curl | $2,999.00 (reg $4,299.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element CARBON DUAL Leg Press / Calf Raise Black (9010) | $2,199.00 (reg $3,299.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element IRON 7017 Seated Calf Raise | $899.00 (reg $1,199.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| IRONAX XC — PLC Prone Leg Curl | $899.00 (reg $1,399.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element CARBON DUAL Inner / Outer Thigh Black (9016) | $1,999.00 (reg $2,999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Body-Solid GSCR349B Seated Calf Raise | $649.88 (reg $1,161.25, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| TuffStuff Evolution CLH-300 Horizontal Plate Loaded Leg Press / Hack Squat | $1,699.00 (reg $3,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Chromium 604 Prone Leg Curl | $2,199.00 (reg $2,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Vision Fitness Glute Trainer PL78 | $2,699.00 (reg $3,999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness BLACK IRON Seated Calf Raise 7017 | $899.00 (reg $1,299.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Cobalt Dual Inner / Outer Thigh Machine | $2,999.00 (reg $4,299.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| IRONAX XC — HS Hack Squat | $997.00 (reg $2,099.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Cobalt Commercial Leg Press | $3,999.00 (reg $5,999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Vision Fitness Keystone SL711 Leg Extension / Leg Curl with Rep Counter and Increment Weight | $4,999.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness 9538 Hip Thrust MERCURY BLACK 235lbs | $2,999.00 (reg $4,999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Chromium 713 Squat | $4,499.00 (reg $6,499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Chromium 617 Hack Squat | $4,699.00 (reg $6,699.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Vision Fitness Leg Extension / Leg Curl S711 | $3,999.00 (reg $5,999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| TuffStuff Evolution CGH-450 Glute Ham Bench | $497.00 (reg $1,799.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element IRON 7013 Glute Ham Bench | $1,099.00 (reg $1,599.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| IRONAX XC — VLP Vertical Leg Press | $999.00 (reg $1,799.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Pro Club Line Leg Press SLP500G-2 | $3,799.00 (reg $4,748.75, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness 9506 Seated Leg Curl MERCURY BLACK | $3,799.00 (reg $4,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness BLACK IRON Hip Trainer 7038 | $2,699.00 (reg $3,599.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element MERCURY 9505 Leg Extension | $2,697.00 (reg $4,299.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Vision Fitness Keystone PL77 Seated Calf Raise | $1,399.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element CARBON BLACK 9016 Inner / Outer Thigh 170lbs with Dark Shroud | $1,999.00 (reg $2,499.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness BLACK IRON Hack Squat 7021 | $3,699.00 (reg $4,099.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| IRONAX XFW GHB Glute and Ham Bench | $1,299.00 (reg $1,699.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness 7051 Assisted Nordic Ham IRON BLACK | $1,899.00 (reg $3,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Chromium 605 Seated Leg Extension | $2,999.00 (reg $3,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Vision Fitness Hip Abductor / Adductor S74 | $3,999.00 (reg $5,999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element CARBON DUAL Leg Press / Calf Raise (9010, second listing) | $2,199.00 (reg $3,299.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness BLACK IRON 45° Leg Press 7020 | $4,999.00 (reg $5,499.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness BLACK IRON Leg Extension 7025 | $1,799.00 (reg $2,799.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| ELEMENT IRON FLOOR GLUTE BLACK | $999.00 (reg $1,399.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element MERCURY 9509 Total Hip | $3,999.00 (reg $4,999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element 9521 Prone Leg Curl MERCURY BLACK | $3,599.00 (reg $5,499.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| EL 7040 Lower Limb Standing Squat Iron | $1,699.00 (reg $2,699.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Body Solid S2LPC-2 Series II Leg Press & Calf Raise | $3,179.00 (reg $3,599.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element MERCURY 9508 Abductor and Adductor | $3,999.00 (reg $4,999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element IRON 7026 Leg Curl | $2,199.00 (reg $2,999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element IRON 7021 Hack Squat Plate Loaded | $3,699.00 (reg $5,199.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| NUOBELL 550 Adjustable Dumbbell Pair | $529.00 (reg $799.00, stock in_stock) | $529.00 (reg $799.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| MEGA FITNESS 5-30lbs Dumbbell Set with Vertical Stand | $299.00 (reg $499.00, stock out_of_stock) | $299.00 (reg $499.00, stock in_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded out_of_stock, page now states in_stock |
| NUOBELL S 5100 Adjustable Dumbbell Pair, Black | $1,189.00 (reg not stated, stock in_stock) | $1,189.00 (reg not stated, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Matrix R30 XER Recumbent Bike | $3,599.00 (reg $3,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Matrix E50 Elliptical with XR Console | $3,799.00 (reg $3,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Matrix T30 XER Treadmill | $3,799.00 (reg $4,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Matrix U30 XIR Upright Bike | $3,899.00 (reg $4,299.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Matrix U50 XER Upright Bike | $3,899.00 (reg $3,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| VISION Fitness S60 Suspension Elliptical | $3,899.00 (reg $4,499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |

### Force USA Canada

Attempted 25; exact matches 22; price differences 0; held reads 0; stock changes 2; read failures 3.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Force USA MyRack Weight Plate Holders | $67.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 404 from the retailer's site |
| Force USA Olympic Quick Lock Collars | $34.99 (reg $44.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 404 from the retailer's site |
| Force USA Ultimate 45 Degree Leg Press Hack Squat Combo | $2,199.00 (reg $2,999.00, stock in_stock) | $2,199.00 (reg $2,999.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Force USA MyRack Folding Power Rack | $549.00 (reg $899.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 404 from the retailer's site |
| Force USA Rubber Hex Dumbbell Sets + Racks | $1,099.00 (reg $1,299.00, stock in_stock) | $1,099.00 (reg $1,299.00, stock out_of_stock) | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,099.00 among the page's 3 variants; stock change: recorded in_stock, page now states out_of_stock |

### Altas Strength

Attempted 43; exact matches 42; price differences 0; held reads 0; stock changes 0; read failures 1.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| AL-D01 Adjustable Dumbbell 70lb | $234.00 (reg $275.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 404 from the retailer's site |

### Lion Fitness

Attempted 212; exact matches 136; price differences 0; held reads 0; stock changes 0; read failures 76.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Straight Bar 5 Feet (1 Inch) | $39.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 404 from the retailer's site |
| Straight Bar 6 Feet (1 Inch) | $49.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 404 from the retailer's site |
| Phoenix 2-in-1 Training Cage | $3,499.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Phoenix 3-in-1 Smith Training Cage | $3,999.99 (reg $6,499.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Phoenix Pro 3-in-1 Smith Training Cage | $5,499.99 (reg $7,499.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Power rack Weight training cage with high and low pulley and accessories | $774.99 (reg $999.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Squat Rack 3x3 with Safety Arms | $499.99 (reg $599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Ultimate 3x3 Cage with Pulley System | $1,899.99 (reg $1,899.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| 10 Piece Commercial Level Pulley Accessory Set | $289.99 (reg $359.90, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Abductor / Adductor – Kobra Series | $1,749.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Adductors / Abductors – Kobra Series | $1,249.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Aluminum drive handles for cable machines | $29.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Assisted Dip / Pull-Up – Kobra Series | $1,749.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Seal Row Bench – Kobra Series | $1,249.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Biceps Curl / Triceps Extension – Kobra Series | $999.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Biceps Curl – Kobra Series | $999.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Cable Crossover / Functional Trainer 2 Towers – Kobra Series | $2,999.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Cable Machine Pulley Lat Pull down | $299.99 (reg $399.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Chest Fly Seated/Standing – Kobra Series | $999.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Chest Press / Shoulder Press – Kobra Series | $1,749.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Standing Chest Press – Kobra Series | $1,499.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Standing Chest Press – Kobra Series | $1,999.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Chest Press – Kobra Series | $1,499.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Chest Supported Row – Kobra Series | $1,499.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Circular Pulldown – Kobra Series | $1,499.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Compact Functional Training Station, Dual Pulley Cable Machine | $999.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Biceps Curl / Triceps Extension – Kobra Series | $1,749.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Functional Trainer Dual Pulley – Kobra Series | $2,499.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Goat Lift / Back Extension – Kobra Series | $1,499.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Incline Chest Fly – Kobra Series | $999.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Incline Chest Press – Kobra Series | $1,249.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Incline Chest Press – Kobra Series | $1,249.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Inverted Ab Crunch – Kobra Series | $1,249.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Lat Pulldown & Low Row – Kobra Series | $1,999.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Lat Pulldown & Low Row – Kobra Series | $1,999.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Plate Loaded Lat Pulldown – Kobra Series | $1,499.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Sliding Lunge Machine – Kobra Series | $1,249.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Multi Push Press – Kobra Series | $1,749.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Multistation 4 in 1 – Kobra Series | $5,499.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Multistation 4 in 1 – Kobra Series | $5,499.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Multistation 4 in 1 – Kobra Series | $4,999.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Pulley System, Cable Machine with Accessories | $74.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Plate Loaded Scissor Shoulder Press – Kobra Series | $1,249.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Shoulder Press – Kobra Series | $1,499.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Smith Back Row – Kobra Series | $1,499.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Multifunction Station 5-in-1 Cable Crossover - Kobra Series | $6,499.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Multifunction Station 8-in-1 Cable Crossover - Kobra Series | $11,999.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| T-Bar Row with Chest Support – Kobra Series | $1,249.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Lateral Raise Seated/Standing – Kobra Series | $999.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Lion Fitness Air Bike | $849.99 (reg $999.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Lion Fitness Heavy Duty Spinning Bike | $999.99 (reg $1,199.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Lion Fitness Stair Climber Pro | $2,499.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Matrix Lifestyle Treadmill | $4,999.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| 4x25' Rubber Mat Roll 8mm | $499.99 (reg $599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Pair of Phoenix Sandwich J-Cups | $199.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| 3-Tier Dumbbell Rack (49") | $249.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Adjustable Dumbbell Rack Grey | $124.99 (reg $149.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Chest 3x3 Phoenix Accessory | $449.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Triangle Handle | $29.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Heavy-duty steel rack for hexagonal or round dumbbells | $749.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Lion Fitness Medicine Ball | $15.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Phoenix - 3-Tier Round Dumbbell Rack– 20 Pairs | $1,799.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Phoenix Row Pad | $199.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Storage rack for training balls (slam balls and medicine balls) | $99.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Tricep Rope | $24.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Belt Squat – Kobra Series | $1,999.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Hack Squat – Kobra Series | $1,249.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Hip Thrust – Kobra Series | $1,249.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Leg Extension / Leg Curl 2-in-1 – Kobra Series | $1,999.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Leg Extension / Leg Curl – Kobra Series | $1,749.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Squat Rack + Hip Thrust – Kobra Series | $1,499.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Set of 2 Adjustable Dumbbells (5 to 52.5lb) | $249.99 (reg $499.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| 5-75lb Hex Dumbbell Set with 3 Tier Rack | $1,567.99 (reg $1,999.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| 5-75LB ROUND COMMERCIAL DUMBBELLS SET WITH 3 TIER COMMERCIAL RACK | $2,999.99 (reg $3,729.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Hexagonal Dumbbell Set 5-100lb with 2-Tier Commercial Rack | $1,239.49 (reg $1,437.49, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| The Duo: 5-30LB with Rack and Compact Folding Bench | $451.88 (reg $527.48, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |

### Matsuru

Attempted 16; exact matches 15; price differences 0; held reads 1; stock changes 0; read failures 0.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Tatami Mats | $209.00 (reg $229.99, stock in_stock) | not stated (reg not stated, stock None) | HELD READ | read via Shopify .js; record is missing its headline variant marker: the record carries 6 recorded variants, none of them marked as the headline variant; the page sells 6 variants (Black / 2 meters x 1 meter at $190.00, Blue / 2 meters x 1 meter at $190.00, Grey / 2 meters x 1 meter at $190.00, Sage Green / 2 meters x 1 meter at $190.00, Red / 2 meters x 1 meter at $190.00, Yellow / 2 meters x 1 meter at $190.00); none is priced at the recorded $209.00, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |

### Fitness Depot Plus

Attempted 704; exact matches 423; price differences 0; held reads 0; stock changes 0; read failures 281.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Octane ZR8000 Zero Runner, Standard Console, Demo Unit | $1,000.00 (reg $4,500.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 404 from the retailer's site |
| Pull Down/Long Pull V1 selectorized machine | $2,199.00 (reg $4,500.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Seated Calf selectorized machine | $2,199.00 (reg $4,500.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict Fitness Machine For Abs AND Raised Knees/Dips | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Hip Thrust V2 | $2,000.00 (reg $3,399.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Gripper | $2,500.00 (reg $1,750.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Calf Raise | $1,500.00 (reg $2,649.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict Fitness V – Plate Loaded Squat | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Arm Press Back | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Vertical Leg Press | $2,500.00 (reg $3,999.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Incline Chest Fly Machine | $2,500.00 (reg $3,399.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Hip Belt Squat | $2,500.00 (reg $3,999.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Squat Lunge | $2,500.00 (reg $3,399.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict Fitness Standing Decline Press Plate Loaded | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Standing Incline Press | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Standing Press | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Incline Lever Row | $2,500.00 (reg $2,799.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Seated Leg Curl | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Abductor Machine | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict Fitness Standing Calf Training Machine with Plate Loading | $2,500.00 (reg $3,399.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Lateral Arm Lifting Trainer | $2,500.00 (reg $3,299.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Iso-Lateral Leg Press | $2,500.00 (reg $3,999.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Iso-Lateral Front Lat Pulldown Machine | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Decline Chest Press Plate Loaded | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict Fitness Leg Extension with Manual Loading | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Row Plate Loaded | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict Fitness Plate Loaded Low Row | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Seated Dip | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Chest Press | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Adjustable Hyper Extension HEB | $699.99 (reg $999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Altas Strength Compact Leg Sled Machine AL-6007 | $999.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Addict fitness Sissy Squat | $1,500.00 (reg $2,299.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| ABMAT - ZERCHER PAD | $99.00 (reg $119.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Commercial Multi-Style Rowing Attachment | $79.88 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| YORK® Power Grip Handle Accessories | $62.79 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 44: ordinal not in range(128) |
| Adjustable Dumbbell Rack | $104.99 (reg $119.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Jasmine Fitness Stability Ball Stacking Ring | $14.99 (reg $39.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| ATOP Sports PR1100 power rack | $381.82 (reg $499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Attachment WIDE RUBBER COATED LAT XM  FITNESS | $59.99 (reg $89.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| IRONAX XFID1 FID Bench with (the leg extension / leg curl option) | $499.99 (reg $599.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Barbell Pad | $19.99 (reg $24.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Barbell pad, Harbinger ErgoFit Dumbbell Pad, red, 15" | $24.99 (reg $34.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Barbell pad, Manta Ray Neck Protector for Barbells - Soft Red | $14.88 (reg $24.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Regular Chrome E-Z Curl Bar | $32.88 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Regular Super EZ Curl Bar | $41.88 (reg $49.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Commercial Tricep V Press Bar | $38.99 (reg $49.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Olympic Safety Squat Bar | $199.00 (reg $299.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Safety Squat Bar with Handles | $288.88 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Regular Chrome Triceps Bar | $55.88 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Triceps Bar - Chrome | $98.88 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Commercial Straight Bar, 20" | $36.99 (reg $49.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Urethane Fixed Bar with Northern Lights NL Logo | $57.70 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| 66 in Olympic Hex Bar | $269.00 (reg $349.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Lat Bar, 48", hollow, painted, single, double | $39.99 (reg $49.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Fitness 24K Olympic Bar Bar with a capacity of 2000 lbs | $349.00 (reg $499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Aluminum Olympic Bar – 72", 15LB | $127.27 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Bar - 79", 25 mm, 35LB - Bearing | $400.00 (reg $425.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Bar - 86,5", 28 mm, 44LB - 700LB | $134.99 (reg $249.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| YORK® Premium Olympic Bar 5′ in Black Oxide |  500 lbs capacity | $126.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 27: ordinal not in range(128) |
| YORK® Premium Olympic Bar 7′ in Black Oxide – 30 mm | 1500 lbs capacity | $261.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 27: ordinal not in range(128) |
| Northern Lights Regular Bar 60" | $41.99 (reg $65.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Regular Bar 7' | $54.88 (reg $65.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Regular Solid Chrome Standard Bar 7' (84 inches) | $89.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS Black Steel Cambered Swiss Bar | $129.00 (reg $249.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Swiss Bar - Black | $199.88 (reg $265.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| YORK® Bar 6′  in Black Oxide | 600 lbs capacity | $143.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 27: ordinal not in range(128) |
| XM Fitness Storage Box | $399.00 (reg $599.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Bundle Musculaires Altas AL-6008 | $1,499.00 (reg $1,650.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Aerobic Step Cart | $249.00 (reg $299.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Regular Chrome Threaded Collar 1" | pair | $7.99 (reg $14.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Olympic Collar (price per collar) | $9.99 (reg $19.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Hex Lock Olympic Collars - Pair | $18.99 (reg $29.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Competition Bar - Stainless Steel | $425.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Bumper Plate Competition | $41.32 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Triceps Rope | $24.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Fitness Hip Thrust Pad | $29.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS LIQUID GYM CHALK | $19.99 (reg $34.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Pure Quality Gym Chalk - 1 lb Box | $19.99 (reg $24.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| IRONAX XHR Half Rack | $659.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| EL Commercial Barbell V2 120lbs | $99.00 (reg $300.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Kettlebell Rack - E-500-859KR | $329.00 (reg $399.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness OB-20 Single Handle Dumbbell | $49.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Preacher Curl Bench | $494.01 (reg $799.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| EF Commercial Barbell Set 20-110 lbs EZ Curl | $1,899.00 (reg $2,220.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Cardio Pump Set | $129.00 (reg $199.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Evolve Olympic Triceps Bar | $79.99 (reg $160.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights 20 in Chrome Straight Bar Cable Attachment | $25.50 (reg $39.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Glute Black Element | $999.00 (reg $1,399.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Home Gym Equipment Fitness Bench AL-3021 | $200.00 (reg $200.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Inspire Fitness Power Rack FPC1, complete cage | $1,500.00 (reg $2,499.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Inspire Fitness Squat Rack with Safety Spotters | $999.99 (reg $1,499.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| IRONAX ADJUSTABLE NORDIC BENCH GHD | $499.00 (reg $899.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| IRONAX XPX POWER RACK | $699.99 (reg $1,299.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| IRONAX XP1 STORAGE EXTENSION KIT | $264.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Landmine Commercial with Bearing XM Fitness | $269.00 (reg $399.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Landmine T-Handles | $38.99 (reg $49.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Light-Commercial Equipment Multi-Functional Bench AL-3039 | $469.00 (reg $499.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Seated Calf Machine | Longueuil Demonstrator | $381.82 (reg $449.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Monolift | $164.00 (reg $260.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Solid Lat Bar 48', Chrome | $50.99 (reg $59.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights CrossBox 43" X-Bar, MultiGrip, Black | $95.86 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights CrossBox X-Bar 43" Triple Bar | $119.85 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Iron Factory Power Rack with Multi-Grip Pull-Up Bar | $359.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights NL Logo Urethane Fixed EZ Curl | $86.50 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Pair of Regular 14" Threaded Plastic Dumbbells with Collars | $4.99 (reg $14.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Bumper Plate 15 lb | $15.00 (reg $49.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Bumper Plate 25 lb | $37.50 (reg $59.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Bumper Plate Fleck, 15 lb, orange | $30.00 (reg $48.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Bumper Plate Fleck, 25 lb, green | $58.99 (reg $98.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Bumper Plate Fleck, 55 lb, red | $100.00 (reg $199.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Standard Olympic Plate, Cast Iron | choice of 2.5 to 45 LB | $3.12 (reg $4.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Cardio Pump Plate, 2,5 lb | $4.99 (reg $8.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Cardio Pump Plate, 5 lb | $6.99 (reg $14.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Chrome Dumbbell Handle - Hollow | $38.18 (reg $49.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Regular Dumbbell Handle 18" | $11.85 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Landmine Double Grip Olympic Bar Handle | $23.86 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Commercial Cable Handle | $25.50 (reg $29.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS SINGLE VIKING HANDLE 2" for Landmine | $59.99 (reg $99.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Threaded Chrome Dumbbell Handles 14" - Without Collars | $13.99 (reg $19.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Series 3 Tier Dumbbell Saddle Rack | $999.00 (reg $1,199.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| CHALK POT - ABMAT | $29.99 (reg $49.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM COMPACT FARMER'S WALK | $89.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Black and Yellow Squat Rack | $699.99 (reg $1,000.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM RIG 4' BALL STORAGE | $129.00 (reg $189.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| WALL STORAGE FOR TWO OLYMPIC BARS | $39.99 (reg $49.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM WALL MOUNT SINGLE BAR STORAGE | $29.99 (reg $39.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM HORIZONTAL STORAGE 3 BARS | $49.99 (reg $69.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness 5 Commercial Medicine Ball Rack - MBA5 | $99.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Commercial Medicine Ball Rack with 3 Tiers and Wheels | $499.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Two Tier Commercial Dumbbell Rack for 10 Pairs | $499.99 (reg $1,299.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| ELEMENT IRON 7016 DUMBBELL RACK | $999.00 (reg $1,399.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM 3 TIER FLAT DUMBBELL RACK | $499.00 (reg $699.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Vertical Dumbbell Rack - 8 Pairs E-500-826VDR | $299.00 (reg $399.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Vertical Dumbbell Rack for Vinyl/Neoprene Dumbbells | $89.99 (reg $129.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Barbell Rack, 10 Pairs | $569.00 (reg $899.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Heavy Duty Olympic Bar Rack 5 | $79.99 (reg $129.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Barbell Rack, 10 Pairs | $599.00 (reg $899.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM CROSS TRAINING FUNCTIONAL STORAGE RACK | $499.00 (reg $699.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Fitness 5 Tier Multi Storage Rack | $788.99 (reg $1,599.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Fitness 2 Tier Ball/Olympic Plate Storage Rack - 6 Feet | $449.00 (reg $849.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM BodyBar Storage Rack | $189.00 (reg $299.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights 72 in Cross Box Squat Stand | $479.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM WALL RACK FOR DOUBLE BAR | $49.99 (reg $69.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Wall Rack for Olympic Bar, 2 Bars | $35.86 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Wall Rack for Olympic Bar, 4 Bars | $59.85 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Fitness Rack for 8 Olympic Bars | $129.00 (reg $399.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Medicine Ball Rack | $119.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Cardio Pump Rack ZIVA, 30 sets | $119.85 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| PowerBlock PowerBlock Pro100 Home Rack Support, 50-100 lb | $366.85 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Plate Rack, Regular Plate | $83.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Foam Roller Rack 4 Slots - FRS | $199.00 (reg $249.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Fitness Crossbox Storage Rack System | $499.00 (reg $699.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| TP Squat Rack with Pull-Up Bar and Safety Arm 2.0 | $750.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Commercial Chin Triangle | $36.99 (reg $49.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS Bumper Plate Storage Unit | $269.00 (reg $299.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Xebex Squat Rack | $200.00 (reg $209.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM CAMBERED SWISS BAR | $249.00 (reg $349.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS FARMER'S WALK LOGS | $249.00 (reg $399.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Fitness Step Through Olympic Hex / Trap Bar | $299.00 (reg $499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| YORK® Olympic Hexagonal Dumbbell Bar – 20 kg | $209.09 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 58: ordinal not in range(128) |
| Neoprene dumbbell choice between 1lb and 15lb | $3.00 (reg $6.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| PowerBlock Pro 100 Exp Stage 4 Kit, 80-100 lbs | $164.82 (reg $329.64, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Fixed Urethane Dumbbell | $14.50 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Altas AL-D01 Adjustable Dumbbell Pair – 70 lb / 32 kg | $550.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| PowerBlock Pro 100 Exp Stage 3 Kit, 60-80 lbs | $329.64 (reg $450.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| PowerMax Home PowerBlock Rack Bracket, 90# | $75.00 (reg $150.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| YORK® Kettlebells | $11.49 (reg $19.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 33: ordinal not in range(128) |
| PowerBlock Urethane Straight Dumbbell | $119.40 (reg $238.80, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Dumbbells - 90LB Pair | $680.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Dumbbells - 80-100LB Set | $3,250.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Dumbbells - 7.5LB Pair | $80.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Dumbbells - 5LB Pair | $60.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Dumbbells - 50LB Pair | $400.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Dumbbells - 5-50LB Set | $2,325.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Dumbbells - 5-100LB Set | $7,595.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Dumbbells - 35LB Pair | $295.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Dumbbells - 25LB Pair | $220.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Dumbbells - 17.5LB Pair | $160.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Dumbbells - 10LB Pair | $100.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| ABMAT - SPLIT SQUAT PAD | $42.00 (reg $50.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Plate Adapter, 9", 230 mm | $5.68 (reg $9.46, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Plyo Box Adjuster, Wood, 24" x 24" x 12" high | $119.85 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Anchor Gym – Core Configuration – 3 x H2 units | $114.99 (reg $89.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Door Anchor, large, suspension trainer | $11.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Battle Rope Anchor | $19.99 (reg $39.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Fitness Hex Speed Rings | $24.99 (reg $79.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Chrome Multi-Style Cable Attachment | $59.88 (reg $79.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| REACTION BALL | $4.99 (reg $9.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Weighted Pilates Ball, 8 lb | $11.88 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS WALL MOUNT CHIN UP BAR *EXTENSION ADD-ON ONLY* | $109.00 (reg $149.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights 28 in Chrome Rotating Curl Bar | $31.82 (reg $49.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS Wall Mounted Multi-Grip Pull-Up Bar | $139.00 (reg $189.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Platinum PREMIUM Pull-Up Bar | $39.99 (reg $49.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XD PRO PULL-UP BAR | $49.99 (reg $89.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Push-Up Bars, PVC, black, pair | $12.99 (reg $14.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Arm Curl Blaster | $48.99 (reg $75.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Inversion/Gravity Boots | $59.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Reaction Ball, large, red | $7.57 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Plyo Box, steel frame, rubber top, 18" | $179.85 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| 360 Athletics Escape Belt, pack of 2 | $3.46 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| ELEMENT FITNESS BALANCE BALL CHAIR | $179.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Speed Chute, 50" X 50" | $14.26 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Speed Chute, 56" X 56" | $14.26 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Spinlock Collar | $17.86 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Climbing Rope | $71.86 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Covered Battle Rope | $89.99 (reg $99.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| 50' Black/Yellow Nylon Wavy Battle Rope | $99.00 (reg $189.97, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Fitness FLOW Rope Battle Rope | $79.99 (reg $129.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Balance Cushion 33 cm, pink | $5.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM 7" PYLON TRAINING CONES | $3.99 (reg $12.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Pro Fabric Gliding Discs | $19.99 (reg $24.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Gliding Discs, pear shape, double sided, pair, blue | $10.99 (reg $14.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Muscle Up Balance Discs | $14.99 (reg $19.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Wall Ball Set 6 TO 30LB | Commercial Weighted Ball (Copy) | $578.88 (reg $628.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS AGILITY TRAINER / HEX HURDLES | $39.99 (reg $79.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| BOSU Home Balance Trainer | $205.00 (reg $399.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights 2BIG Cable Attachment, Tricep V Bar | $29.85 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Fitness Commercial Weighted Vest | $129.00 (reg $199.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Adjustable Hurdle, 9" or 12", green | $11.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| HyperWear Sandbell, Empty | $4.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Keiser M3i | nouvelle version | Reconstruit | $1,795.00 (reg $1,900.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| TRX Strength Training Kit (T1) | $129.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Manche Pro-Grip Stirrup Handle Single D Rubber | $14.99 (reg $26.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| GYM HAMMER (Sledge) | $39.99 (reg $59.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Masse XM Fitness performance | $29.99 (reg $49.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Matrix Connexus CXR50 Functional Training System | $1,999.00 (reg $2,999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Performance Mini Hurdle, 12 in | $8.26 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Nylon Cable Handle | $7.99 (reg $14.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Plyo Box, set of 3, hard foam, 6,12 and 18" | $636.99 (reg $999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights The Step, 14" x 40", Grey/Black | $89.09 (reg $99.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Octane Retro LX8000 Lateral X, Consumer Std | $3,436.20 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Hand Grip | $14.99 (reg $29.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Wobble Board, plastic, 39 cm, adjustable | $4.99 (reg $29.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Wooden Rocker Board 20" | $39.99 (reg $49.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Fitness Plyometric Platform - 12", 18", 24" | $289.00 (reg $399.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Ankle Weights - Pair of 20 lb | $29.99 (reg $39.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Adjustable Ankle Weights - Pair of 10 lb - Element Fitness | $59.99 (reg $79.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Wrist Weights 2 lbs - Pair | $19.99 (reg $22.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Nylon Cable Handle - Adjustable | $9.99 (reg $14.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| York Handles, pair, no. 6505 | $4.66 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Precor EFX® 447 - Precision™ Series | $7,346.20 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 27: ordinal not in range(128) |
| Octane RO Commercial Rower | $1,941.20 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Adjustable Grip Strengthener | $20.95 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Roue abdominale Northern Lights | $12.99 (reg $19.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Rubber Roll 4'x25' 8mm Quebec Quality, 100 % Square | $424.99 (reg $500.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| 360 Athletics Hurdle Bag, 6 x 12 in | $5.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Power Log Sandbag, 40 lb | $95.85 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Power Log Sandbag, 20 lb | $60.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Wall Ball Cradle Strap | $5.38 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict Fitness Elite Skierg | $850.00 (reg $1,399.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Slam Ball choice between 60lb and 150lb | $139.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Green Suspension System with Textured Handles | $48.99 (reg $55.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Precor EFX® 245 Energy™ Series | $4,185.60 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 33: ordinal not in range(128) |
| Precor EFX® 423 Precision™ Series | $5,385.60 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 33: ordinal not in range(128) |
| Bee Mat Straight Cut 72" x 48" x 3/8" | $95.00 (reg $199.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Fitness Pro Exercise Mat | $69.99 (reg $149.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Rubber Gym Mat 4'X6'X3/4 (100% Square Canadian Product) | $95.00 (reg $100.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Precor TRM 211 Energy™ Series Treadmill | $1,985.00 (reg $2,500.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\u2122' in position 54: ordinal not in range(128) |
| Precor TRM 223 Energy™ Series Treadmill | $3,200.00 (reg $5,000.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\u2122' in position 54: ordinal not in range(128) |
| Precor TRM 445 Precision™ Series Treadmill | $5,385.60 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\u2122' in position 57: ordinal not in range(128) |
| Northern Lights Vinyl Mat 4' x 6' x 1,25", black | $114.99 (reg $149.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Vision T600E Treadmill | $6,899.00 (reg $7,995.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| TKO 40 lb. Adjustable Weighted Vest | $190.91 (reg $249.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| TP Agility Disks – 20 Pack Set | $12.99 (reg $19.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| TP Sled Harness | $19.99 (reg $29.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Deluxe Chrome Chin Triangle | $23.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Regupol Puzzle Tile 2'x2', Border | $19.88 (reg $34.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| SF 300 Indoor Bike | $225.00 (reg $350.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| HMC 5008 Indoor Group Bike, red | $729.99 (reg $1,000.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Echelon EX-PRO Smart Connect Bike with 21,5" Console | $2,150.00 (reg $2,250.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Precor EFX® 225 Energy™ Series Home Elliptical, R20-2 Console | $3,777.60 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 54: ordinal not in range(128) |
| Precor EFX® 443 Home Elliptical with R40 Console | $6,105.60 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 54: ordinal not in range(128) |
| Octane Q47 Elliptical, Standard Console | $1,315.60 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Pure Fitness 8534 Dual Action Air Bike | $150.00 (reg $250.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Star Trac Upright Bike, 4 Series, with 10 inch touchscreen | $2,985.60 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Wall Ball - 14LB | Commercial Weighted Ball | $19.99 (reg $57.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Wall Ball - 25LB | Commercial Weighted Ball | $19.99 (reg $73.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM fitness Battle Rope | $127.99 (reg $219.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| YORK® 3-in-1 Plyometric Box | $169.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Agility Ladder, 6 m x 13 rungs | $17.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Agility Ladder 4m – Pro | $31.03 (reg $46.29, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |

### Fitness Depot

Attempted 49; exact matches 23; price differences 22; held reads 2; stock changes 0; read failures 2.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Inspire FPC1 Full Cage | $988.88 (reg not stated, stock in_stock) | $888.00 (reg not stated, stock in_stock) | DIFFERENCE | read via page JSON-LD offer; the page sells a single variant; the record carries no headline variant marker; price drop of $100.88 (10.2 percent) since the last recorded check |
| Inspire Fitness T3 Treadmill | $688.00 (reg not stated, stock in_stock) | $648.00 (reg not stated, stock in_stock) | DIFFERENCE | read via page JSON-LD offer; the page sells a single variant; the record carries no headline variant marker; price drop of $40.00 (5.8 percent) since the last recorded check |
| Urethane Fixed Dumbbell | $60.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | ValueError: no structured offer and no stated price found on the page |
| Neoprene Dumbbell | $2.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | ValueError: no structured offer and no stated price found on the page |
| Fitness Depot Round Vinyl Kettlebell | $18.00 (reg not stated, stock in_stock) | $9.88 (reg not stated, stock in_stock) | HELD READ | read via page JSON-LD offer; the page sells a single variant; the record carries no headline variant marker; read is 45.1 percent away from the recorded price, at or over the 40 percent hold line; reported, not treated as a price |
| ATOP BC08 Flat Bench | $99.88 (reg not stated, stock in_stock) | $88.88 (reg not stated, stock in_stock) | DIFFERENCE | read via page JSON-LD offer; the page sells a single variant; the record carries no headline variant marker; price drop of $11.00 (11.0 percent) since the last recorded check |
| Atop Sports GHD Glute Ham Developer Bench | $399.88 (reg not stated, stock in_stock) | $288.88 (reg not stated, stock in_stock) | DIFFERENCE | read via page JSON-LD offer; the page sells a single variant; the record carries no headline variant marker; price drop of $111.00 (27.8 percent) since the last recorded check |
| Inspire Fitness FID5 Bench | $388.88 (reg not stated, stock in_stock) | $288.00 (reg not stated, stock in_stock) | DIFFERENCE | read via page JSON-LD offer; the page sells a single variant; the record carries no headline variant marker; price drop of $100.88 (25.9 percent) since the last recorded check |
| Hard Chrome Olympic Bar, 86 in, 28 mm, Bearing, 2000 lb Rating | $299.88 (reg not stated, stock in_stock) | $199.88 (reg not stated, stock in_stock) | DIFFERENCE | read via page JSON-LD offer; the page sells a single variant; the record carries no headline variant marker; price drop of $100.00 (33.3 percent) since the last recorded check |
| Olympic Bar, 79 in, 25 mm, 35 lb, Bearing | $299.88 (reg not stated, stock in_stock) | $199.88 (reg not stated, stock in_stock) | DIFFERENCE | read via page JSON-LD offer; the page sells a single variant; the record carries no headline variant marker; price drop of $100.00 (33.3 percent) since the last recorded check |
| Olympic Swiss Bar, Black | $118.88 (reg not stated, stock in_stock) | $99.88 (reg not stated, stock in_stock) | DIFFERENCE | read via page JSON-LD offer; the page sells a single variant; the record carries no headline variant marker; price drop of $19.00 (16.0 percent) since the last recorded check |
| Olympic Swiss Bar, Commercial | $148.88 (reg not stated, stock in_stock) | $128.88 (reg not stated, stock in_stock) | DIFFERENCE | read via page JSON-LD offer; the page sells a single variant; the record carries no headline variant marker; price drop of $20.00 (13.4 percent) since the last recorded check |
| Regular 60 in Bar | $24.88 (reg not stated, stock in_stock) | $19.88 (reg not stated, stock in_stock) | DIFFERENCE | read via page JSON-LD offer; the page sells a single variant; the record carries no headline variant marker; price drop of $5.00 (20.1 percent) since the last recorded check |
| Regular 7 ft Bar | $34.88 (reg not stated, stock in_stock) | $29.88 (reg not stated, stock in_stock) | DIFFERENCE | read via page JSON-LD offer; the page sells a single variant; the record carries no headline variant marker; price drop of $5.00 (14.3 percent) since the last recorded check |
| Regular 72 in Bar | $29.88 (reg not stated, stock in_stock) | $24.88 (reg not stated, stock in_stock) | DIFFERENCE | read via page JSON-LD offer; the page sells a single variant; the record carries no headline variant marker; price drop of $5.00 (16.7 percent) since the last recorded check |
| Regular Chrome EZ Curl Bar | $22.88 (reg not stated, stock in_stock) | $18.88 (reg not stated, stock in_stock) | DIFFERENCE | read via page JSON-LD offer; the page sells a single variant; the record carries no headline variant marker; price drop of $4.00 (17.5 percent) since the last recorded check |
| Regular Threaded Chrome EZ Curl Bar | $22.88 (reg not stated, stock in_stock) | $18.88 (reg not stated, stock in_stock) | DIFFERENCE | read via page JSON-LD offer; the page sells a single variant; the record carries no headline variant marker; price drop of $4.00 (17.5 percent) since the last recorded check |
| Cardio Pump Plate | $3.75 (reg not stated, stock in_stock) | $15.00 (reg not stated, stock None) | DIFFERENCE | read via page JSON-LD offer; the record carries no headline variant marker; the recorded page sells a single variant read at $15.00, which matches the recorded variant '10 lb' at $15.00; the headline price is a computed entry price, not a read price |
| Inspire Fitness Commercial Dual Leg Extension/Curl | $2,788.00 (reg not stated, stock in_stock) | $1,988.00 (reg not stated, stock in_stock) | DIFFERENCE | read via page JSON-LD offer; the page sells a single variant; the record carries no headline variant marker; price drop of $800.00 (28.7 percent) since the last recorded check |
| Olympic Dumbbell Handle w/ Brass Bushings | $59.88 (reg not stated, stock in_stock) | $39.88 (reg not stated, stock in_stock) | DIFFERENCE | read via page JSON-LD offer; the page sells a single variant; the record carries no headline variant marker; price drop of $20.00 (33.4 percent) since the last recorded check |
| Northern Lights Ankle Cuff | $4.88 (reg not stated, stock in_stock) | $2.88 (reg not stated, stock in_stock) | HELD READ | read via page JSON-LD offer; the page sells a single variant; the record carries no headline variant marker; read is 41.0 percent away from the recorded price, at or over the 40 percent hold line; reported, not treated as a price |
| Northern Lights Hex Lock Olympic Collars - Pair | $14.88 (reg not stated, stock in_stock) | $9.88 (reg not stated, stock in_stock) | DIFFERENCE | read via page JSON-LD offer; the page sells a single variant; the record carries no headline variant marker; price drop of $5.00 (33.6 percent) since the last recorded check |
| Precor TRM 211 Energy Series Treadmill | $1,988.00 (reg not stated, stock in_stock) | $1,788.00 (reg not stated, stock in_stock) | DIFFERENCE | read via page JSON-LD offer; the page sells a single variant; the record carries no headline variant marker; price drop of $200.00 (10.1 percent) since the last recorded check |
| Precor TRM 223 Energy Series Treadmill | $2,648.00 (reg not stated, stock in_stock) | $1,988.00 (reg not stated, stock in_stock) | DIFFERENCE | read via page JSON-LD offer; the page sells a single variant; the record carries no headline variant marker; price drop of $660.00 (24.9 percent) since the last recorded check |
| Echelon EX-PRO Smart Connect Bike w/ 21.5" Console | $1,788.00 (reg not stated, stock in_stock) | $1,488.00 (reg not stated, stock in_stock) | DIFFERENCE | read via page JSON-LD offer; the page sells a single variant; the record carries no headline variant marker; price drop of $300.00 (16.8 percent) since the last recorded check |
| Echelon Ex7s Smart Connect Bike with 21.5" Console | $748.00 (reg not stated, stock in_stock) | $688.00 (reg not stated, stock in_stock) | DIFFERENCE | read via page JSON-LD offer; the page sells a single variant; the record carries no headline variant marker; price drop of $60.00 (8.0 percent) since the last recorded check |

### Decathlon Canada

Attempted 56; exact matches 0; price differences 0; held reads 0; stock changes 0; read failures 56.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Domyos Modular Weight Training Mat | $24.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos Run 100 E Compact Fitness Treadmill | $749.99 (reg $749.99, stock as_stated) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos T 900 Treadmill | $1,099.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos Compact Run100 Folding Treadmill | $749.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos Connected Exercise Bike 900 | $849.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos EB 900B Self-Powered Connected Exercise Bike | $589.99 (reg $589.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos EB 520 B Self-Powered and Connected Exercise Bike | $489.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos EB140 B Connected Exercise Bike | $309.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos Biking 100 Exercise Bike | $389.99 (reg $389.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos EL 300 Elliptical Trainer | $449.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos EL 540 Self-Powered Connected Elliptical Trainer | $749.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos Connected Rowing Machine 900 | $849.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos R 500B Self-Powered and Connected Rowing Machine | $649.99 (reg $649.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos MS 100 Fitness Mini Stepper | $84.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos MS 520 Mini Stepper | $129.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos MS 500 Fitness Mini Stepper | $99.99 (reg $99.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos Hex Dumbbells | $34.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Decathlon Domyos Kettlebell | $35.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Decathlon Domyos Kettlebell Pro | $24.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| DOMYOS Compact Guided Weight Machine, Home Gym 900 | $674.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Weight Training Dumbbell Set 20 kg (44 lb) | $84.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Dumbbell Set with Bar 50 kg (110 lb) | $209.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Weight Training Cage, Power Rack 900 | $619.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Fold-Down / Incline Weights Bench 500 | $149.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| 70 cm Lockable Pull-Up Bar | $34.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Adjustable Dip Bars - TS 100 | $94.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| 10 kg 28 mm Cast-Iron Weight Plate | $39.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Incline And Decline Weight Bench | $224.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Folding Weight Bench | $95.00 (reg $120.00, stock as_stated) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Pull-Up and Dip Station, TS 900 | $299.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Weight Training Dumbbell Kit 10 kg (22 lb) | $44.99 (reg $44.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Adjustable Functional Training and Weight Training Kettlebell, 12–24 kg | $109.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Folding Floor Mat 8 mm | $19.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Durable Fitness Mat, 7 mm | $28.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Exercise Mat - 500 | $39.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Exercise Mat - 900 | $44.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Adjustable Ab Wheel | $21.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Weight Training Dual Mode Ab Wheel | $10.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Multi-Level Ab Wheel | $24.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Abdominal & Core Trainer Mat - Ab Mat | $29.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| All Surfaces Weight Training Gliding Discs x2 | $15.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Push-Up Bar Grips | $6.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Push-Up Bar Grips with Clip-On Wobble Base | $13.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Strength Training Foam Squat Pad - Black | $24.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Weight Training Hip Thrust Pad - Green | $29.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Weighted Vest, 6 to 10 kg | $74.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| 0-5 kg Washable Weighted Vest | $44.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| 0.5 to 2 kg Wrist and Ankle Weights | $34.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Wrist and Ankle Weights 2 x 2 kg (4.4 lb) | $29.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Wrist and Ankle Weights 2 x 1 kg | $21.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Weight Training Suspension Trainer - Black/Blue | $34.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Fitness Wooden Rings | $44.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Weight training rope | $29.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Compact Strength Training Kit | $39.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Weight Training Pulley Handle - Black | $6.99 (reg not stated, stock as_stated) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Weight Training Ankle Strap - Black | $15.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |

### Horizon Fitness Canada

Attempted 11; exact matches 10; price differences 1; held reads 0; stock changes 0; read failures 0.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Horizon 7.0 AE Elliptical | $1,455.69 (reg not stated, stock out_of_stock) | $1,454.22 (reg not stated, stock out_of_stock) | DIFFERENCE | read via page JSON-LD offer; the page sells a single variant; the record carries no headline variant marker; price drop of $1.47 (0.1 percent) since the last recorded check |

### Great Life Fitness

Attempted 175; exact matches 174; price differences 0; held reads 0; stock changes 0; read failures 1.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| NORDICTRACK - S22I STUDIO BIKE (SPIN BIKE) | $2,499.00 (reg $2,599.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | ValueError: no structured offer and no stated price found on the page |

### Costco Canada

Attempted 21; exact matches 18; price differences 0; held reads 0; stock changes 0; read failures 3.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Freemotion 8 Series Lite Commercial i8 Incline Trainer Treadmill | $4,999.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 404 from the retailer's site |
| Freemotion r24 Commercial Recumbent Bike | $5,299.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 404 from the retailer's site |
| Freemotion b24 Coach Commercial Bike | $6,499.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 404 from the retailer's site |

### Fitness Depot Toronto

Attempted 1; exact matches 1; price differences 0; held reads 0; stock changes 0; read failures 0.

### Peloton Canada

Attempted 7; exact matches 0; price differences 5; held reads 0; stock changes 0; read failures 2.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Peloton Cross Training Bike | $2,195.00 (reg $2,195.00, stock in_stock) | $1,695.00 (reg $2,195.00, stock None) | DIFFERENCE | read via Peloton page embedded Canadian price table and financing legal text; the page sells a single variant; the record carries no headline variant marker; price drop of $500.00 (22.8 percent) since the last recorded check |
| Peloton Tread Flex | $2,995.00 (reg $2,995.00, stock in_stock) | $2,745.00 (reg $2,995.00, stock None) | DIFFERENCE | read via Peloton page embedded Canadian price table and financing legal text; the page sells a single variant; the record carries no headline variant marker; price drop of $250.00 (8.3 percent) since the last recorded check |
| Peloton Tread Vision | $4,395.00 (reg $4,395.00, stock in_stock) | $3,595.00 (reg $4,395.00, stock None) | DIFFERENCE | read via Peloton page embedded Canadian price table and financing legal text; the page sells a single variant; the record carries no headline variant marker; price drop of $800.00 (18.2 percent) since the last recorded check |
| Peloton Tread+ Vision | $8,395.00 (reg $8,395.00, stock in_stock) | $6,595.00 (reg $8,395.00, stock None) | DIFFERENCE | read via Peloton page embedded Canadian price table and financing legal text; the page sells a single variant; the record carries no headline variant marker; price drop of $1,800.00 (21.4 percent) since the last recorded check |
| Peloton Cross Training Row+ | $4,795.00 (reg $4,795.00, stock in_stock) | $3,895.00 (reg $4,795.00, stock None) | DIFFERENCE | read via Peloton page embedded Canadian price table and financing legal text; the page sells a single variant; the record carries no headline variant marker; price drop of $900.00 (18.8 percent) since the last recorded check |
| Dumbbells | $60.00 (reg $70.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | ValueError: no Peloton price mapping for slug 'peloton-dumbbells' |
| Bike Weights | $18.00 (reg $30.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | ValueError: no Peloton price mapping for slug 'peloton-bike-weights' |

### Rogue Canada

Attempted 45; exact matches 44; price differences 0; held reads 1; stock changes 0; read failures 0; expected failures 0.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Rogue Dumbbell Bumpers | $92.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | HELD READ | read via page JSON-LD offer; record is missing its headline variant marker: the record carries 7 recorded variants, none of them marked as the headline variant; the page sells 8 variants (Default Title at $571.00, Default Title at $860.00, Default Title at $1,120.00, Default Title at $1,796.00, Default Title at $1,705.00, Default Title at $2,000.00, Default Title at $3,261.00, Default Title at $3,909.00); none is priced at the recorded $92.00, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |

## Headline variant marker gaps

These records carry no headline variant marker. The reader did not silently take the first variant of a multi variant page: it identified the tracked configuration by the recorded price where a variant carries it, and attributed no read where none does.

| Product | Store | Result | How the read was handled |
|---|---|---|---|
| Ascend SM-900 All-In-One Smith Machine | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,999.00 among the page's 5 variants |
| Gorilla 2x2 8mm Interlocking Rubber Tile, Black | Treadmill Factory | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $9.99 among the page's 2 variants |
| Premium Rubber Flooring 4 x 6 ft, 6 mm | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $63.97 among the page's 2 variants |
| Premium Rubber Flooring 4 x 6 ft, 8 mm | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $114.99 among the page's 2 variants |
| Home Rubber Flooring Roll 4 x 25 ft, 6 mm | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $259.99 among the page's 3 variants |
| Home Rubber Flooring Roll 4 x 25 ft, 8 mm | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $299.99 among the page's 3 variants |
| Home Rubber Flooring Roll 4 x 25 ft, 12 mm | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $469.99 among the page's 3 variants |
| Rubber Gym Tiles | Matsuru | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $12.99 among the page's 2 variants |
| Concept2 RowErg | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,499.00 among the page's 2 variants |
| Aviron Strong Series Rower | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $2,699.00 among the page's 3 variants; 2 variants carry that price |
| Ascend Power Cage 3.0 | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $399.00 among the page's 4 variants |
| Bells of Steel Light Commercial Power Rack | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $839.99 among the page's 2 variants; compare at price differs: recorded $839.99, read not stated |
| NUOBELL 550 Adjustable Dumbbell Set, 2 by 50 lb | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $599.00 among the page's 6 variants; 6 variants carry that price |
| Montreal Weights Adjustable Kettlebell, 10 to 40 lb | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $149.00 among the page's 2 variants; 2 variants carry that price |
| Bells of Steel Adjustable Competition Kettlebell, 12 to 20.5 kg | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $209.99 among the page's 16 variants; 4 variants carry that price; compare at price differs: recorded $209.99, read not stated |
| Montreal Weights Ascend 2.0 Bench | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $199.00 among the page's 3 variants; 3 variants carry that price; stock change: recorded in_stock, page now states out_of_stock |
| Bells of Steel Barenaked Power Bar, Bare Steel | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $259.99 among the page's 2 variants; compare at price differs: recorded $259.99, read not stated |
| Bells of Steel Utility Bar, Black Zinc | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $249.99 among the page's 4 variants; compare at price differs: recorded $249.99, read not stated |
| Bells of Steel Dead Bounce All Black Bumper Plates, 260 lb Set | Bells of Steel | HELD READ | read via Shopify .js; record is missing its headline variant marker: the record carries no recorded variants and no headline variant marker; the page sells 5 variants (10 LB (Pair) at $57.99, 15 LB (Pair) at $79.99, 25 LB (Pair) at $109.99, 35 LB (Pair) at $149.99, 45 LB (Pair) at $189.99); none is priced at the recorded $587.95, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |
| Gorila Ox Bumper Plates, 160 lb Package | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $477.00 among the page's 11 variants |
| Bells of Steel Residential Power Rack | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $262.97 among the page's 2 variants |
| Rogue RML-390F Flat Foot Monster Lite Rack | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,247.00 among the page's 4 variants; 2 variants carry that price |
| Concept2 SkiErg | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,167.00 among the page's 3 variants; 2 variants carry that price |
| Bells of Steel Ergo Rubber Hex Dumbbells (Pairs) | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $25.99 among the page's 23 variants; compare at price differs: recorded $25.99, read not stated |
| Montreal Weights Hex Dumbbell Sets With Rack | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $249.99 among the page's 3 variants |
| Orion Rubber Hex Dumbbells | Northern Fitness | HELD READ | read via Shopify .js; record is missing its headline variant marker: the record carries 6 recorded variants, none of them marked as the headline variant; the page sells 29 variants (5 LB at $5.50, 8 LB at $8.80, 10 LB at $11.00, 12 LB at $13.20, 15 LB at $16.50, 17.5 LB at $19.25, 20 LB at $22.00, 25 LB at $27.50, 30 LB at $33.00, 35 LB at $38.50, 40 LB at $44.00, 45 LB at $49.50, 50 LB at $55.00, 55 LB at $60.50, 60 LB at $66.00, 65 LB at $71.50, 70 LB at $77.00, 75 LB at $82.50, 80 LB at $88.00, 85 LB at $93.50, 90 LB at $99.00, 95 LB at $104.50, 100 LB at $110.00, 105 LB at $115.50, 110 LB at $121.00, 115 LB at $126.50, 120 LB at $132.00, 125 LB at $137.50, 130 LB at $143.00); none is priced at the recorded $5.70, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |
| Orion Neoprene Hex Dumbbells | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1.00 among the page's 12 variants |
| Gorila Black Rubber Hex Dumbbell | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $4.65 among the page's 27 variants |
| Gorila YORK Rubber Hex Dumbbells | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $5.50 among the page's 32 variants |
| Gorila Hex Dumbbell Sets | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $866.50 among the page's 2 variants |
| Bells of Steel Powder Coated Kettlebell | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $29.99 among the page's 13 variants |
| Bells of Steel Competition Kettlebell | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $51.99 among the page's 16 variants; compare at price differs: recorded $51.99, read not stated |
| Treadmill Factory Element Vinyl Kettlebell | Treadmill Factory | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $6.95 among the page's 17 variants |
| Northern Fitness Orion Cast Iron Kettlebell | Northern Fitness | HELD READ | read via Shopify .js; record is missing its headline variant marker: the record carries 21 recorded variants, none of them marked as the headline variant; the page sells 21 variants (4 kg (9 lbs) at $13.58, 6 kg (13 lbs) at $19.89, 8 kg (18 lbs) at $26.68, 10 kg (22 lbs) at $33.47, 12 kg (26 lbs) at $39.29, 14 kg (30 lbs) at $46.08, 16 kg (35 lbs) at $52.87, 18 kg (40 lbs) at $57.23, 20 kg (44 lbs) at $67.42, 24 kg (53 lbs) at $81.00, 28 kg (62 lbs) at $88.76, 32 kg (70 lbs) at $96.52, 36 kg (79 lbs) at $120.77, 40 kg (88 lbs) at $138.23, 44 kg (97 lbs) at $143.56, 48 kg (106 lbs) at $153.26, 52 kg (115 lbs) at $170.72, 56 kg (123 lbs) at $180.42, 60 kg (132 lbs) at $193.03, 70 kg (154 lbs) at $235.00, 80 kg (176 lbs) at $265.00); none is priced at the recorded $14.00, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |
| Northern Fitness Orion Competition Cast Iron Kettlebell | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $41.65 among the page's 8 variants |
| Northern Fitness Orion Competition Steel Kettlebell | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $44.00 among the page's 10 variants |
| Gorila Cast Iron Kettlebell | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $57.00 among the page's 11 variants |
| Gorila Rubber Coated Kettlebell | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $149.00 among the page's 5 variants; compare at price differs: recorded $149.00, read not stated |
| Orion Functional Trainer | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,639.00 among the page's 4 variants |
| Orion All-in-One Functional Trainer | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,965.00 among the page's 4 variants |
| REP Fitness Summit All-In-One Trainer with Ares 2.0 | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $6,701.40 among the page's 16 variants; 6 variants carry that price; stock change: recorded in_stock, page now states out_of_stock |
| Bells of Steel Cable Tower | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,249.99 among the page's 6 variants; compare at price differs: recorded $1,249.99, read not stated |
| Oblivyon Tower, 3 x 3 Cable Tower | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,699.99 among the page's 5 variants; compare at price differs: recorded $1,699.99, read not stated |
| Bells of Steel Cable Tower Squat Stands | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $2,555.99 among the page's 4 variants; compare at price differs: recorded $2,555.99, read not stated |
| Oblivyon Tower, 3 x 3 Cable Tower Squat Stands | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $3,449.99 among the page's 4 variants; compare at price differs: recorded $3,449.99, read not stated |
| Ascend CT300 Cable Workout Tower | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $349.99 among the page's 3 variants |
| REP Summit All-In-One with Wall-Mounted Ares 2.0 | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $6,351.30 among the page's 16 variants; 5 variants carry that price |
| Bells of Steel Buzz-Saw Heavy-Duty Adjustable Bench | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $559.99 among the page's 6 variants; compare at price differs: recorded $559.99, read not stated |
| Bells of Steel Converter Bench, Flat Bench | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $399.99 among the page's 2 variants; compare at price differs: recorded $399.99, read not stated |
| Bells of Steel Soft Glute Bench | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $259.99 among the page's 3 variants; compare at price differs: recorded $259.99, read not stated |
| Gorila Venom GHD Attachment | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,449.00 among the page's 3 variants; 3 variants carry that price |
| Rogue Chan Bar, Cerakote | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $603.00 among the page's 2 variants; 2 variants carry that price |
| REP Change Plates, Pair | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $41.40 among the page's 4 variants |
| REP Calibrated Steel Plates, Pair | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $60.00 among the page's 9 variants |
| Orion Calibrated Powerlifting Plate Sets | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $669.00 among the page's 3 variants |
| Calibrated Powerlifting Plates (KG) | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $15.99 among the page's 9 variants; compare at price differs: recorded $15.99, read not stated |
| Out of Spec LB Competition Bumper Plates | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $149.99 among the page's 4 variants |
| Altas Strength Weight Plate | Altas Strength | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $15.00 among the page's 5 variants |
| Zenith Half Rack + Plate Storage | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $419.00 among the page's 2 variants; 2 variants carry that price |
| Zenith Half Rack 2.0 | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $219.00 among the page's 2 variants; 2 variants carry that price |
| NOHRD Folding SquatRack | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $3,779.00 among the page's 5 variants; 3 variants carry that price; compare at price differs: recorded not stated, read $3,779.00 |
| Rogue RM-3 Monster Rack 2.0 | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $2,171.00 among the page's 12 variants; 11 variants carry that price |
| Rogue RM-4 Monster Rack 2.0 | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $2,614.00 among the page's 12 variants; 11 variants carry that price |
| Rogue RM-6 Monster Rack 2.0 | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $4,079.00 among the page's 12 variants; 11 variants carry that price |
| Monster Lite Rig 2.0 | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $3,158.00 among the page's 121 variants; 2 variants carry that price |
| VersaClimber SM-Magnetic Climber | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $11,299.00 among the page's 2 variants; 2 variants carry that price; compare at price differs: recorded not stated, read $11,299.00 |
| Pro Rubber Roll 4 x 25 ft, 6 mm | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $299.00 among the page's 8 variants |
| Pro Interlocking Tile 2 x 2, 6 mm, Black | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $12.99 among the page's 5 variants |
| Heavy Duty Rubber Floor Tiles, 8 mm, 6 Pack, Grey | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $129.00 among the page's 2 variants |
| Bells of Steel Basilisk Stack Loaded Leg Extension / Leg Curl | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,999.99 among the page's 5 variants; compare at price differs: recorded $2,799.99, read not stated |
| Force USA XCalibur Locking Collars | Force USA Canada | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $159.00 among the page's 3 variants; 3 variants carry that price |
| Gorila Jammer Arms | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,099.00 among the page's 9 variants; 9 variants carry that price |
| Gorila Toro Dip Station | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $219.00 among the page's 3 variants |
| Gorila Sequoias Vertical Plate Storage | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $379.00 among the page's 2 variants |
| Force USA Storage Racks | Force USA Canada | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $319.00 among the page's 2 variants |
| Gorila Venom GHD Storage | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $99.00 among the page's 3 variants |
| Rogue Dog Sled 1.2 | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $459.00 among the page's 5 variants; 2 variants carry that price |
| Torque TANK M1 Push Sled | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $999.00 among the page's 3 variants |
| Bells of Steel 3 in 1 Anti-Slip Wood Plyo Boxes | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $79.99 among the page's 5 variants; compare at price differs: recorded $79.99, read not stated |
| 3-in-1 Soft Plyo Boxes | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $153.90 among the page's 3 variants |
| COREFX Medicine Ball | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $55.00 among the page's 6 variants; compare at price differs: recorded not stated, read $55.00 |
| Bells of Steel Mighty Grip Medicine Balls | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $11.97 among the page's 10 variants |
| Bells of Steel Triple Stitched Medicine Balls | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $59.99 among the page's 10 variants |
| REP Fitness Slam Balls | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $33.00 among the page's 12 variants |
| Bells of Steel Slam Balls | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $24.99 among the page's 10 variants |
| Rogue Echo Slam Balls | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $61.50 among the page's 9 variants |
| Rogue Sandbags | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $117.00 among the page's 5 variants; 2 variants carry that price |
| Rogue 3-in-1 Sandbag | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $281.00 among the page's 4 variants; 2 variants carry that price |
| Rogue Jerry Can Sandbags (JC-100S) | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $131.00 among the page's 3 variants; 2 variants carry that price |
| Centr x Hyrox Competition Sandbag | Treadmill Factory | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $139.00 among the page's 3 variants |
| Orion 50ft Battle Rope | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $64.99 among the page's 2 variants |
| Bells of Steel Chain Weight Vest | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $99.99 among the page's 2 variants |
| Calibrated Weight Plates | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $20.00 among the page's 6 variants |
| Phoenix Olympic Weight Plate Holder | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $299.99 among the page's 21 variants; 11 variants carry that price |
| Premium Olympic Bar Collars (Choice of Color) | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $14.99 among the page's 8 variants; 8 variants carry that price |
| Premium Rubber Bumper Plates (Sold as a Pair) | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $36.00 among the page's 6 variants |
| Rubber Coated Olympic Weight Plates (Sold in Pair) | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $7.50 among the page's 6 variants |
| Adjustable Commercial Bench – Phoenix Series | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $599.99 among the page's 21 variants; 11 variants carry that price |
| 2-in-1 Phoenix Pro Training Cage | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $4,999.99 among the page's 63 variants; 33 variants carry that price |
| 3D Smith 3-in-1 Phoenix Pro Training Cage | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $6,999.99 among the page's 6 variants; 4 variants carry that price |
| Extra weight stack | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $379.99 among the page's 2 variants |
| Lion Fitness Ankle Straps | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $14.99 among the page's 6 variants; 6 variants carry that price |
| Lion Fitness Slam Ball | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $17.49 among the page's 13 variants |
| Lion Fitness Wall Ball | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $37.49 among the page's 10 variants |
| Phoenix - 3-Tier Round Dumbbell Rack – 15 Pairs | Lion Fitness | MATCH | read via Shopify .json; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,499.99 among the page's 21 variants; 11 variants carry that price |
| Phoenix - 3-Tier Round Dumbbell Rack– 10 Pairs | Lion Fitness | MATCH | read via Shopify .json; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $899.99 among the page's 21 variants; 11 variants carry that price |
| Adjustable Weighted Vest | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $49.99 among the page's 3 variants |
| Hexagonal Rubber Dumbbells (Sold individually and in pairs) | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $12.50 among the page's 35 variants |
| Set: 5-50lb Hexagonal Rubber Dumbbells + 3-Tier Rack | Lion Fitness | MATCH | read via Shopify .json; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $739.49 among the page's 3 variants |
| Lion Fitness Round Commercial Dumbbells (Sold Individually) 5 lbs to 200 lbs | Lion Fitness | MATCH | read via Shopify .json; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $10.00 among the page's 40 variants |
| Lion Fitness Neoprene Dumbbells | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $7.99 among the page's 11 variants |
| Set: 5-30lb Dumbbells with Rack | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $301.89 among the page's 2 variants; 2 variants carry that price |
| Set: 5-50 lb Round Dumbbells with 2-Tier Commercial Rack | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,549.99 among the page's 2 variants |
| Sets: Rubber Hex Dumbbells 5 to 50lb and 5 to 75lb | Lion Fitness | MATCH | read via Shopify .json; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $687.50 among the page's 2 variants |
| Set: Round Dumbbells 5 to 30 lbs with Rack of your Choice | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $499.99 among the page's 2 variants; 2 variants carry that price |
| Adjustable Kettlebell – 20lb & 40lb | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $114.99 among the page's 2 variants |
| Set: Lion Fitness Round Urethane Dumbbells | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,650.00 among the page's 3 variants |
| Gorila Camo Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $999.00 among the page's 72 variants; 2 variants carry that price |
| Gorila HR90 Half Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,799.00 among the page's 54 variants; 6 variants carry that price |
| Gorila S15 Sheep Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $549.00 among the page's 3 variants |
| Gorila SP3+ Power Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,599.00 among the page's 72 variants; 8 variants carry that price |
| Gorila SP3B Power Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,849.00 among the page's 72 variants; 8 variants carry that price |
| Gorila J72 Squat Stand | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $799.00 among the page's 9 variants |
| Gorila Silverback Wallmounts | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $999.00 among the page's 108 variants; 2 variants carry that price; compare at price differs: recorded $999.00, read not stated |
| Gorila SP3R Power Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $2,799.00 among the page's 80 variants; 8 variants carry that price |
| Gorila Bamboo Squat Stand | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $719.00 among the page's 9 variants; 9 variants carry that price |
| Gorila Silverback Rig | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,349.00 among the page's 108 variants; 2 variants carry that price; compare at price differs: recorded $1,349.00, read not stated |
| Gorila SP3 Power Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,549.00 among the page's 72 variants; 8 variants carry that price |
| Gorila J90 Squat Stand | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $899.00 among the page's 9 variants |
| Gorila AX35 PRO Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,242.00 among the page's 32 variants; 15 variants carry that price |
| Gorila AX16 PRO Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,112.00 among the page's 32 variants; 15 variants carry that price |
| Gorila AF35 PRO Fold Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,749.00 among the page's 32 variants; 16 variants carry that price |
| Gorila AF35 Fold Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,495.00 among the page's 10 variants; 5 variants carry that price |
| Gorila AF16 Fold Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,387.00 among the page's 32 variants; 15 variants carry that price |
| Gorila Freedom Rig | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $2,599.00 among the page's 9 variants; 9 variants carry that price |
| Gorila AX16 Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $950.00 among the page's 32 variants; 16 variants carry that price |
| Gorila AP3 Power Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $2,046.00 among the page's 32 variants; 16 variants carry that price |
| Gorila AHR Half Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,944.00 among the page's 32 variants; 16 variants carry that price |
| Gorila SP1E Power Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $2,699.00 among the page's 9 variants |
| Gorila HR90D Double Half Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $3,099.00 among the page's 9 variants; 8 variants carry that price |
| Gorila AX35 Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,058.00 among the page's 32 variants; 15 variants carry that price |
| Gorila AF16 PRO Fold Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,603.00 among the page's 32 variants; 16 variants carry that price |
| Gorila HR108 Half Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $2,149.00 among the page's 9 variants; 9 variants carry that price |
| HomePro Dumbbells | Altas Strength | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $15.00 among the page's 11 variants |
| Force USA MyRack Modular Power Rack | Force USA Canada | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $406.00 among the page's 2 variants |
| Force USA Rubber Hex Dumbbell Sets | Force USA Canada | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $999.00 among the page's 3 variants |
| Force USA Rubber Hex Dumbbell Sets + Racks | Force USA Canada | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,099.00 among the page's 3 variants; stock change: recorded in_stock, page now states out_of_stock |
| IRONAX Athletic Series Commercial Bumper Plates | Treadmill Factory | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $14.90 among the page's 4 variants |
| Nike Grind Bumper Plates — Fusion | Treadmill Factory | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $55.00 among the page's 5 variants |
| Nike Grind Bumper Plates — Solar Haze | Treadmill Factory | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $55.00 among the page's 5 variants |
| Nike Rubber Bumper Plates — Black/White | Treadmill Factory | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $55.00 among the page's 5 variants |
| Nike Grind Change Plates — Wolf Grey Particle | Treadmill Factory | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $21.00 among the page's 4 variants |
| Nike Change Plates | Treadmill Factory | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $21.00 among the page's 4 variants |
| Nike Strength Pro Urethane Plates — Black/White | Treadmill Factory | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $35.00 among the page's 5 variants |
| Centr x Hyrox Competition Edge Bumper Plate | Treadmill Factory | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $70.00 among the page's 6 variants |
| Mega Fitness 1" Standard Steel Weight Plates | Treadmill Factory | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $2.48 among the page's 6 variants |
| NÜOBELL S 560 Adjustable Dumbbell Set | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $899.00 among the page's 2 variants; 2 variants carry that price |
| NÜOBELL S 5100 Adjustable Dumbbell Set | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,299.00 among the page's 4 variants; 4 variants carry that price |
| REP Fitness Urethane Dumbbell Sets | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,892.70 among the page's 4 variants |
| NÜOBELL Adjustable Dumbbells | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $699.99 among the page's 14 variants; 7 variants carry that price; compare at price differs: recorded $699.99, read not stated |
| PowerBlock Elite USA EXP | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $200.00 among the page's 3 variants |
| Rogue Urethane Dumbbells | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $75.00 among the page's 35 variants |
| NÜOBELL-S Adjustable Dumbbells | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $678.97 among the page's 8 variants; 2 variants carry that price |
| Urethane Dumbbells | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,999.99 among the page's 3 variants; compare at price differs: recorded $1,999.99, read not stated |
| Ergo Rubber Hex Dumbbells | Bells of Steel | HELD READ | read via Shopify .js; record is missing its headline variant marker: the record carries 3 recorded variants, none of them marked as the headline variant; the page sells 23 variants (5 LB (Pair) at $25.99, 7.5 LB (Pair) at $35.99, 10 LB (Pair) at $41.99, 12.5 LB (Pair) at $50.99, 15 LB (Pair) at $61.99, 17.5 LB (Pair) at $71.99, 20 LB (Pair) at $81.99, 25 LB (Pair) at $107.99, 30 LB (Pair) at $127.99, 35 LB (Pair) at $149.99, 40 LB (Pair) at $163.99, 45 LB (Pair) at $185.99, 50 LB (Pair) at $205.99, 55 LB (Pair) at $225.99, 60 LB | 27 KG (Pair) at $247.99, 65 LB | 30 KG (Pair) at $267.99, 70 LB | 32 KG (Pair) at $287.99, 75 LB |  34 KG (Pair) at $309.99, 80 LB | 36 KG (Pair) at $329.99, 85 LB | 39 KG (Pair) at $349.99, 90 LB | 41 KG (Pair) at $369.99, 95 LB | 43 KG (Pair) at $391.99, 100 LB (Pair) at $411.99); none is priced at the recorded $1,080.99, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |
| Straight Handle Rubber Hex Dumbbell Sets | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,080.99 among the page's 2 variants; compare at price differs: recorded $1,080.99, read not stated |
| AD80 Adjustable Dumbbell Set (Snode) | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $678.50 among the page's 2 variants |
| AD80 Adjustable Dumbbell + Stand Bundle (Snode) | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $889.00 among the page's 2 variants |
| Adjustable Dumbbell Set + Elite FID 2.0 Bench Bundle (NÜOBELL) | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $889.00 among the page's 12 variants; 6 variants carry that price |
| Elite EXP Adjustable Dumbbell Set (PowerBlock) | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $425.00 among the page's 3 variants |
| EXP Adjustable Dumbbell Set (PowerBlock) | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $386.00 among the page's 3 variants |
| Hex Dumbbell Sets (REP Fitness) | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,301.40 among the page's 4 variants |
| Knurled Grip Pro 100 EXP Dumbbell Set (PowerBlock) | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $548.00 among the page's 4 variants |
| Pro 100 EXP Adjustable Dumbbells | 5-100lb Full Set (PowerBlock) | Northern Fitness | HELD READ | read via Shopify .js; record is missing its headline variant marker: the record carries 2 recorded variants, none of them marked as the headline variant; the page sells 2 variants (Regular at $1,195.00, Knurled at $1,195.00); none is priced at the recorded $1,232.00, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |
| Pro 100 EXP Dumbbell Set (PowerBlock) | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $548.00 among the page's 4 variants |
| QuickDraw Adjustable Dumbbells (REP Fitness) | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $415.80 among the page's 4 variants |
| REP x PÉPIN Adjustable Dumbbell Set | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,289.00 among the page's 4 variants |
| 580 Adjustable Dumbbell Set (NÜOBELL) | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $799.00 among the page's 6 variants; 6 variants carry that price |
| Heavy Duty Adjustable Weight Bench 2.0 | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $349.00 among the page's 4 variants |
| Heavy Duty 8-in-1 Adjustable Bench | Ascend HB-800 | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $399.00 among the page's 2 variants |
| Foldable Wall Mounted Training Bundles With Bumper Plates (Various) | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $499.00 among the page's 4 variants |
| Olympic Training Bundles With Bumper Plates (Ascend Cage 3.0) | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $499.00 among the page's 8 variants; 2 variants carry that price |
| Olympic Training Bundles with Cast Iron Plates (Ascend Cage 3.0) | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $449.00 among the page's 8 variants; 2 variants carry that price |
| Olympic Training Bundles With Bumper Plates (Ascend Cage 1.0) | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $499.00 among the page's 4 variants |
| Olympic Training Bundles with Cast Iron Plates (Ascend Cage 1.0) | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $449.00 among the page's 4 variants |
| Compact Olympic Bundles - Cast Iron Plates | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $449.00 among the page's 8 variants |
| Compact Olympic Bundles - Bumper Plates | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $499.00 among the page's 8 variants; 2 variants carry that price |
| Pulley Attachment for Ascend Power Cage 3.0 | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $199.00 among the page's 2 variants; 2 variants carry that price |
| Plate Holders | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $39.99 among the page's 2 variants |
| Olympic Weight Plate Tree & Barbell Rack | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $149.00 among the page's 2 variants |
| Olympic Barbell | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $179.00 among the page's 2 variants; 2 variants carry that price |
| Premium Cast Iron Weight Plates | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $179.00 among the page's 5 variants |
| Regular Cast Iron Weight Plates | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $179.00 among the page's 5 variants; 2 variants carry that price |
| Montreal Weights Bumper Plates | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $49.00 among the page's 3 variants |
| Ascend Bumper Plates | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $49.00 among the page's 3 variants |
| Change Plates | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $29.99 among the page's 2 variants |
| Bundle: Set of Dumbbells (10 - 90 lb) & Bench | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $749.00 among the page's 6 variants |
| Bundle: Set of Dumbbells (5 - 52.5 lb) & Bench | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $449.00 among the page's 6 variants |
| Nuo Style Weights (5-70 lb or 7.5-90 lb) | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $599.00 among the page's 4 variants |
| Bundle: Nuo Style Dumbbells (5 - 70 lb or 7.5-90 lb) & Bench | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $799.00 among the page's 8 variants |
| Ascend 3-in-1 Adjustable Dumbbells (7 to 52.5 lb) | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $349.00 among the page's 2 variants |
| Bundle: Ascend 3-in-1 Adjustable Dumbbells (7 to 52.5 lb) & Bench | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $549.00 among the page's 3 variants; 2 variants carry that price |
| Ascend Rubber Hex Dumbbells - Pairs (5 to 80 lb) | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $14.99 among the page's 16 variants |
| Ascend R-100 Magnetic Rower | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $499.00 among the page's 2 variants; 2 variants carry that price |
| Hero Heavy-Duty Weight Bench | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $399.99 among the page's 4 variants; compare at price differs: recorded $399.99, read not stated |
| Monolift Rack Attachment | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $174.97 among the page's 2 variants |
| Landmine Rack Attachment | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $74.99 among the page's 3 variants; compare at price differs: recorded $74.99, read not stated |
| Kraken Rack Attachment for 4 Post Hydra & Manticore Racks (Single Side) | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $699.99 among the page's 8 variants; 2 variants carry that price; compare at price differs: recorded $699.99, read not stated |
| Functional Trainer | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $2,099.99 among the page's 3 variants; compare at price differs: recorded $2,099.99, read not stated |
| Functional Trainer Cable Tower | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,699.99 among the page's 5 variants; compare at price differs: recorded $3,199.99, read not stated; stock change: recorded in_stock, page now states out_of_stock |
| All-in-One Trainer | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,999.99 among the page's 4 variants; compare at price differs: recorded $1,999.99, read not stated |
| Drop-In Belt Squat / Stinger Belt Squat | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,999.99 among the page's 2 variants; compare at price differs: recorded $1,899.99, read not stated |
| Olympic Weightlifting Barbell | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $309.99 among the page's 2 variants; compare at price differs: recorded $309.99, read not stated |
| Safety Squat Bar - The SS4 | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $399.99 among the page's 5 variants; compare at price differs: recorded $399.99, read not stated |
| Axle Bars | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $104.99 among the page's 2 variants; compare at price differs: recorded $104.99, read not stated |
| Dead Bounce Conflict Bumper Plates | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $62.99 among the page's 6 variants; compare at price differs: recorded $62.99, read not stated |
| Crumb Bumper Plates | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $64.99 among the page's 5 variants; compare at price differs: recorded $64.99, read not stated |
| Coloured Bumper Plates | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $79.99 among the page's 6 variants |
| Urethane Bumper Plates | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $99.99 among the page's 5 variants; compare at price differs: recorded $99.99, read not stated |
| LB Competition Bumper Plates | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $199.99 among the page's 4 variants; compare at price differs: recorded $199.99, read not stated |
| KG Competition Bumper Plates | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $199.99 among the page's 4 variants; compare at price differs: recorded $199.99, read not stated |
| Calibrated Powerlifting Plates - LB | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $14.99 among the page's 10 variants; 2 variants carry that price; compare at price differs: recorded $14.99, read not stated |
| Gray Mighty Grip Olympic Weight Plates | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $11.99 among the page's 8 variants; compare at price differs: recorded $11.99, read not stated |
| Black Mighty Grip Olympic Weight Plates | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $11.99 among the page's 8 variants; compare at price differs: recorded $11.99, read not stated |
| Machined Iron Olympic Weight Plates | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $21.99 among the page's 6 variants |
| Rubber Coated Iron Weight Plates | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $17.99 among the page's 6 variants; compare at price differs: recorded $17.99, read not stated |
| Fractional Plates (Set of (8) 0.5lb Plates) | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $29.99 among the page's 2 variants; 2 variants carry that price; compare at price differs: recorded $29.99, read not stated |
| Urethane-Coated Change Plates | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $29.99 among the page's 10 variants; compare at price differs: recorded $32.99, read not stated |
| Urethane-Coated Change Plate Sets | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $289.99 among the page's 2 variants; compare at price differs: recorded $289.99, read not stated |
| Mark Wildman Adjustable Kettlebell | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $239.99 among the page's 5 variants |
| Fitness Sandbag Sets | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $59.99 among the page's 8 variants; compare at price differs: recorded $269.99, read not stated |
| Weighted Vest and Plates | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $54.99 among the page's 4 variants; compare at price differs: recorded $54.99, read not stated |
| Rogue Loadable Kettlebell | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $109.00 among the page's 3 variants; 2 variants carry that price |
| Rogue Dumbbells | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $35.00 among the page's 31 variants |
| Rogue Loadable Dumbbells | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $185.00 among the page's 9 variants; 2 variants carry that price |
| Rogue DB-15 Loadable Dumbbell | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $185.00 among the page's 9 variants; 2 variants carry that price |
| Rogue DB-15 Loadable Dumbbell - Stainless | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $206.00 among the page's 3 variants; 2 variants carry that price |
| Rogue DB25-10 Loadable Dumbbell | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $193.00 among the page's 3 variants; 2 variants carry that price |
| Rogue DB25-10 Loadable Dumbbell - Stainless | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $185.00 among the page's 3 variants; 2 variants carry that price |
| Monster Bells | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $774.00 among the page's 5 variants; 2 variants carry that price |
| Rogue MIL Spec Echo Bumper | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $74.00 among the page's 8 variants |
| Rogue KG Training 2.0 Plates | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $317.00 among the page's 8 variants |
| Rogue Dumbbell Bumpers | Rogue Canada | HELD READ | read via page JSON-LD offer; record is missing its headline variant marker: the record carries 7 recorded variants, none of them marked as the headline variant; the page sells 8 variants (Default Title at $571.00, Default Title at $860.00, Default Title at $1,120.00, Default Title at $1,796.00, Default Title at $1,705.00, Default Title at $2,000.00, Default Title at $3,261.00, Default Title at $3,909.00); none is priced at the recorded $92.00, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |
| Rogue Technique Plates | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $247.00 among the page's 4 variants |
| Rogue LB Change Plates | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $55.00 among the page's 6 variants; compare at price differs: recorded $55.00, read not stated |
| Rogue KG Change Plates (IWF) | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $50.00 among the page's 7 variants; compare at price differs: recorded $50.00, read not stated |
| Rogue Sandbag 2.0 | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $240.00 among the page's 4 variants; 2 variants carry that price |
| Rogue Echo Sandbag 2.0 | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $144.00 among the page's 4 variants; 2 variants carry that price; compare at price differs: recorded $144.00, read not stated |
| Rogue Echo Strongman Sandbags | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $76.00 among the page's 9 variants; 2 variants carry that price; compare at price differs: recorded $76.00, read not stated |
| Rogue Color Strongman Sandbags | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $137.00 among the page's 3 variants; 2 variants carry that price |
| Rogue Feed Sack | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $137.00 among the page's 3 variants; 2 variants carry that price |
| Rogue Gym Mats - 25 Piece Bundle | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $2,106.00 among the page's 4 variants; 2 variants carry that price |
| Regupol AktivLok Interlocking Tiles | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $16.00 among the page's 6 variants; 2 variants carry that price |
| Regupol Econ Interlocking Tiles | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $15.00 among the page's 4 variants; 2 variants carry that price |
| Regupol AktivPro Tiles | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $336.00 among the page's 17 variants |
| 45 Degree Camber Curl selectorized machine | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $2,199.00 among the page's 2 variants |
| Northern Lights Regular Cast Iron Weight Plate | choice of 5 to 50 LB | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $3.75 among the page's 5 variants |
| Olympic Weight Plate with Rubber Coating | choice of 5 to 45 LB | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $3.99 among the page's 6 variants |
| Hexagonal rubber dumbbell choice between 5lb and 120lb | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $5.25 among the page's 33 variants |
| Neoprene Hex Dumbbells | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $3.00 among the page's 12 variants |
| Hex Dumbbell PVC Coated | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $9.60 among the page's 3 variants |
| Commercial Cast Iron Kettlebells Covered in Rubber | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $13.99 among the page's 10 variants |
| TPWOD Wall Balls | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $46.99 among the page's 3 variants |
| Matrix Lifestyle ClimbMill (Used) | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $99,999.00 among the page's 4 variants |
| Element Fitness - Medicine Ball | Fitness Depot Plus | MATCH | read via Shopify .json; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $29.99 among the page's 11 variants |
| XM Fitness Steel Club | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $24.99 among the page's 7 variants |
| Medium Resistance Parachute | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $39.99 among the page's 2 variants |
| TKO Adjustable Ankle Weights, 2,5 lb each, pair | Fitness Depot Plus | MATCH | read via Shopify .json; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $31.99 among the page's 2 variants |
| Weighted Training Bags with Premium Sandbags | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $79.99 among the page's 3 variants |
| XM FITNESS SLAM BALL | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $110.99 among the page's 6 variants |
| XM PRO SLAM BALLS | Fitness Depot Plus | MATCH | read via Shopify .json; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $14.84 among the page's 13 variants |
| Roll-Out Mats | Matsuru | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $8.49 among the page's 54 variants; 23 variants carry that price |
| Home Roll-Out Mats Pro - 12' x 12' | Matsuru | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,299.00 among the page's 8 variants; 4 variants carry that price |
| Home Roll-Out Mats - 10' x 10' | Matsuru | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $699.00 among the page's 16 variants; 8 variants carry that price |
| "Hybrid" Roll-Out Mat | Matsuru | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $149.00 among the page's 2 variants |
| Wall Mats | Matsuru | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $109.99 among the page's 8 variants; 4 variants carry that price |
| Roll-Out Wall Mat | Matsuru | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $7.99 among the page's 15 variants; 5 variants carry that price |
| "Hybrid" Wall Panel | Matsuru | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $149.99 among the page's 2 variants |
| Tatami Mats | Matsuru | HELD READ | read via Shopify .js; record is missing its headline variant marker: the record carries 6 recorded variants, none of them marked as the headline variant; the page sells 6 variants (Black / 2 meters x 1 meter at $190.00, Blue / 2 meters x 1 meter at $190.00, Grey / 2 meters x 1 meter at $190.00, Sage Green / 2 meters x 1 meter at $190.00, Red / 2 meters x 1 meter at $190.00, Yellow / 2 meters x 1 meter at $190.00); none is priced at the recorded $209.00, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |
| Tatami Mats - 1 m x 1 m | Matsuru | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $99.99 among the page's 6 variants; 6 variants carry that price |
| Smooth Mats - 1 m x 1 m | Matsuru | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $99.99 among the page's 5 variants; 5 variants carry that price |

## Validation gates (observe only, blocking nothing)

- PASS: Gate 1: the live reference record parses. the published catalogue at https://canadahomegym.ca/ parsed cleanly; 2170 records loaded.
- FAIL: Gate 2: the public product count in the live reference matches the count the run processed. live reference holds 2170 public products; this run processed 2061 of them; 109 not processed.
  - Dotmar Fitness: 35 products
  - Irwin Fitness: 74 products
- PASS: Gate 3: every public product carries a recorded price or an explicit out of stock state from a dated check. 2170 of 2170 public products satisfy the gate.

## Dry run alert

An alert would be sent for this run. Its exact text follows. It was NOT sent.

```
To: hancventures@gmail.com
Subject: Canada Home Gym Price Watch checker alert, 2026-12-25: validation gate or store read failure

The standalone price checker run finished with problems that need attention. In live operation this run would publish nothing and the last good catalogue would stay live.

FAILED GATE: Gate 2: the public product count in the live reference matches the count the run processed
live reference holds 2170 public products; this run processed 2061 of them; 109 not processed.
Products involved:
- PR6-FT - 6-POST FUNCTIONAL TRAINER COMBO (Irwin Fitness)
- HR-24A: 24" DEPTH FLAT FOOT ANGLED HALF RACK (Irwin Fitness)
- SLM4-24: 24" DEPTH 4-POST POWER RACK (Irwin Fitness)
- SLM4-30: 30" DEPTH 4-POST POWER RACK (Irwin Fitness)
- PR6-41F: 6-POST FLAT FOOT POWER RACK (Irwin Fitness)
- PR6-41: 6-POST 41/20" DEPTH POWER RACK (Irwin Fitness)
- HR-24F: 24" DEPTH FLAT FOOT HALF RACK (Irwin Fitness)
- SLM6-30: 6-POST 30/18" DEPTH POWER RACK (Irwin Fitness)
- DOUBLE HALF RACK: DH-6 (Irwin Fitness)
- P-41: 41 DEPTH" 4-POST POWER RACK (Irwin Fitness)
- RAH-8P: 8-POST FULL RACK AND A HALF (Irwin Fitness)
- PCD: REVERSE HYPER / GHD (Irwin Fitness)
- COMPETITION BENCH (Irwin Fitness)
- IRWIN FITNESS AB-1.0 (Irwin Fitness)
- IRWIN FITNESS PRONE ROW 2.0 (Irwin Fitness)
- IRWIN FITNESS WELDED FLAT BENCH FB-7 (Irwin Fitness)
- SPARE ROLLERS - ROLLER J-CUP 2.0 (Irwin Fitness)
- RACK ATTACHED PEG BOARDS (Irwin Fitness)
- IRWIN FITNESS REMOVABLE UTILITY SEAT (Irwin Fitness)
- RACK BRIDGING SYSTEM (Irwin Fitness)
- IRWIN FITNESS UNIVERSAL 3X3" CROSSMEMBERS (Irwin Fitness)
- RACK MOUNTED LEG ROLLER (Irwin Fitness)
- SINGLE POST 1" STAINLESS STORAGE PIN (Irwin Fitness)
- ADJUSTABLE DIP BARS (Irwin Fitness)
- SINGLE BAR AND CHAIN STORAGE (Irwin Fitness)
- Double Bar Rack Mounted Storage (Irwin Fitness)
- ROTATIONAL LANDMINE ATTACHMENT (Irwin Fitness)
- IRWIN FITNESS SAFETY STRAP SYSTEM (Irwin Fitness)
- RACK ATTACHED STRAIGHT MULTI-GRIP PULLUP (Irwin Fitness)
- IRWIN FITNESS MONOLIFT ATTACHMENT (Irwin Fitness)
- IRWIN FITNESS RETURN ROLLER J-CUPS 2.0 (Irwin Fitness)
- 41" HORIZONTAL TOP CROSSMEMBER (Irwin Fitness)
- 5/8" HOLE - 3x3" SAFETY STRAP SHACKLES (Irwin Fitness)
- IRWIN FITNESS HALF SPOTTERS (Irwin Fitness)
- IRWIN FITNESS T-47 TROLLEY & LEVER ARM KIT (Irwin Fitness)
- ADJUSTABLE ATLAS BARS (Irwin Fitness)
- LOW ROFILE SANDWICH J-CUPS (Irwin Fitness)
- IRWIN FITNESS RACK STABILIZER FEET (Irwin Fitness)
- IRWIN FITNESS RACK HORNS (Irwin Fitness)
- ROLLER J-CUP DUFFALO/CB-4 BLOCKS (Irwin Fitness)
- IRWIN FITNESS FLIP-DOWN SAFTIES (PAIR) (Irwin Fitness)
- RACK MOUNTED CANTILEVER ARMS (Irwin Fitness)
- RACK MOUNTED A-HORNS (Irwin Fitness)
- SINGLE VERTICAL BARBELL HANGER (Irwin Fitness)
- RACK MOUNTED BAND HANGER (Irwin Fitness)
- BASE MOUNT SINGLE BAR STORAGE (Irwin Fitness)
- RACK ATTACHED MULTI-GRIP ANGLED PULLUP BAR (Irwin Fitness)
- DUAL FUNCTIONAL TRAINER STORAGE COMBO (Irwin Fitness)
- RACK ATTACHED FUNCTIONAL CABLE COLUMN (Irwin Fitness)
- FREE STANDING DUAL FUNCTIONAL CABLE COLUMN (Irwin Fitness)
- SINGLE FUNCTIONAL CABLE COLUMN (Irwin Fitness)
- Irwin Fitness Hi/Low Cable Tower (Irwin Fitness)
- 2-Tier Dumbbell Saddle Storage Rack (Irwin Fitness)
- 4-Tier Dumbbell Saddle Storage Rack (Irwin Fitness)
- 3-Tier Dumbbell Saddle Storage Rack (Irwin Fitness)
- Citadel Double Sided Saddle Rack (Irwin Fitness)
- IRWIN FITNESS ROUND URETHANE DUMBBELLS (Irwin Fitness)
- PowerBlock Pro 175 Commercial Set (Irwin Fitness)
- PowerBlock Pro 125 Commercial Set (Irwin Fitness)
- PowerBlock Pro 100 Commercial Set (Irwin Fitness)
- IFS BLACK 230lb TRAINING BUMPER SET (Irwin Fitness)
- 3" ACOUSTIC PRO OLYMPIC LIFTING PLATFORM (Irwin Fitness)
- 2" OLYMPIC LIFTING PLATFORM (Irwin Fitness)
- IRWIN FITNESS REVERSE HYPER (Irwin Fitness)
- 15 & 30 DEGREE WEDGE BOARDS (Irwin Fitness)
- ADJUSTABLE PULL BLOCKS (Irwin Fitness)
- ADJUSTABLE JERK BLOCKS (Irwin Fitness)
- VERTICAL KETTLEBELL RACK (Irwin Fitness)
- VERTICAL MED BALL RACK (Irwin Fitness)
- Free Standing 6-Bar Rack (Irwin Fitness)
- Citadel Corner Flat Shelves (Irwin Fitness)
- RACK MOUNTED SINGLE-POST BUMPER STORAGE SHELF (Irwin Fitness)
- RACK MOUNTED SINGLE-POST FLAT STORAGE SHELF (Irwin Fitness)
- 4-POST MULTI STORAGE RACK (Irwin Fitness)
- Atlantis NM-200 Functional Training System (Dotmar Fitness)
- Atlantis C-212 Pendulum Squat (Dotmar Fitness)
- Atlantis C-230 Leg Extension / Leg Curl Combo (Dotmar Fitness)
- Atlantis D-123 Lat Pulldown (Dotmar Fitness)
- Atlantis D-227 Glute & Ham Developer (Dotmar Fitness)
- Atlantis C-511-8 Half Rack (Dotmar Fitness)
- Atlantis Adjustable Leg Platform with Slide Adjustment (Dotmar Fitness)
- Atlantis RS-4 Rig System - Special Sale (Dotmar Fitness)
- Atlantis C-206 Leg Platform (Dotmar Fitness)
- Atlantis B-177 Adjustable Bench (Dotmar Fitness)
- Atlantis P-245 Dip Bar (Dotmar Fitness)
- Atlantis C-322 Poor Man's Glute & Ham Developer (Dotmar Fitness)
- Atlantis B-275 Flat Bench (Dotmar Fitness)
- Atlantis Jammer Arms (Pair)-older model (Dotmar Fitness)
- Atlantis Calf Platform (Dotmar Fitness)
- Atlantis Cambered/Neutral Pull-Up Bar (Dotmar Fitness)
- Atlantis Resistance Chains R-249 (Dotmar Fitness)
- Atlantis A-47 T-bar row with handles (Dotmar Fitness)
- Atlantis A-45 One Row Handle (Dotmar Fitness)
- Atlantis 23 in. Attachment Grip (Dotmar Fitness)
- Atlantis C-105 Leg Extension (Dotmar Fitness)
- Atlantis B-157 Biceps Curl (Dotmar Fitness)
- Atlantis Olympic Platform with Insert (Dotmar Fitness)
- Atlantis M-126 Tibia Dorsi Flexion (Dotmar Fitness)
- Atlantis R-734 Landmine (Dotmar Fitness)
- Atlantis 35 in. Attachment Grip (Dotmar Fitness)
- Atlantis 29 in. Attachment Grip (Dotmar Fitness)
- Atlantis 11 in. Attachment Grip (Dotmar Fitness)
- Atlantis 16 in. Attachment Grip (Dotmar Fitness)
- Atlantis 15 in. Attachment Grip (Dotmar Fitness)
- Spirit XE295 Elliptical | Dotmar Fitness (Dotmar Fitness)
- XM Pro Slam Ball (Dotmar Fitness)
- Element NBR Mat Wall Hanger (Dotmar Fitness)
- XM Wall Mounted Accessory Hooks (Dotmar Fitness)
- XM Rotational Grip Landmine Handle (Dotmar Fitness)

STORE READ FAILURES: Decathlon Canada: 56 of 56 products failed to read, over half the store's products in this run.
Products involved:
- Domyos Modular Weight Training Mat: HTTP 403 from the retailer's site
- Domyos Run 100 E Compact Fitness Treadmill: HTTP 403 from the retailer's site
- Domyos T 900 Treadmill: HTTP 403 from the retailer's site
- Domyos Compact Run100 Folding Treadmill: HTTP 403 from the retailer's site
- Domyos Connected Exercise Bike 900: HTTP 403 from the retailer's site
- Domyos EB 900B Self-Powered Connected Exercise Bike: HTTP 403 from the retailer's site
- Domyos EB 520 B Self-Powered and Connected Exercise Bike: HTTP 403 from the retailer's site
- Domyos EB140 B Connected Exercise Bike: HTTP 403 from the retailer's site
- Domyos Biking 100 Exercise Bike: HTTP 403 from the retailer's site
- Domyos EL 300 Elliptical Trainer: HTTP 403 from the retailer's site
- Domyos EL 540 Self-Powered Connected Elliptical Trainer: HTTP 403 from the retailer's site
- Domyos Connected Rowing Machine 900: HTTP 403 from the retailer's site
- Domyos R 500B Self-Powered and Connected Rowing Machine: HTTP 403 from the retailer's site
- Domyos MS 100 Fitness Mini Stepper: HTTP 403 from the retailer's site
- Domyos MS 520 Mini Stepper: HTTP 403 from the retailer's site
- Domyos MS 500 Fitness Mini Stepper: HTTP 403 from the retailer's site
- Domyos Hex Dumbbells: HTTP 403 from the retailer's site
- Decathlon Domyos Kettlebell: HTTP 403 from the retailer's site
- Decathlon Domyos Kettlebell Pro: HTTP 403 from the retailer's site
- DOMYOS Compact Guided Weight Machine, Home Gym 900: HTTP 403 from the retailer's site
- Weight Training Dumbbell Set 20 kg (44 lb): HTTP 403 from the retailer's site
- Dumbbell Set with Bar 50 kg (110 lb): HTTP 403 from the retailer's site
- Weight Training Cage, Power Rack 900: HTTP 403 from the retailer's site
- Fold-Down / Incline Weights Bench 500: HTTP 403 from the retailer's site
- 70 cm Lockable Pull-Up Bar: HTTP 403 from the retailer's site
- Adjustable Dip Bars - TS 100: HTTP 403 from the retailer's site
- 10 kg 28 mm Cast-Iron Weight Plate: HTTP 403 from the retailer's site
- Incline And Decline Weight Bench: HTTP 403 from the retailer's site
- Folding Weight Bench: HTTP 403 from the retailer's site
- Pull-Up and Dip Station, TS 900: HTTP 403 from the retailer's site
- Weight Training Dumbbell Kit 10 kg (22 lb): HTTP 403 from the retailer's site
- Adjustable Functional Training and Weight Training Kettlebell, 12–24 kg: HTTP 403 from the retailer's site
- Folding Floor Mat 8 mm: HTTP 403 from the retailer's site
- Durable Fitness Mat, 7 mm: HTTP 403 from the retailer's site
- Exercise Mat - 500: HTTP 403 from the retailer's site
- Exercise Mat - 900: HTTP 403 from the retailer's site
- Adjustable Ab Wheel: HTTP 403 from the retailer's site
- Weight Training Dual Mode Ab Wheel: HTTP 403 from the retailer's site
- Multi-Level Ab Wheel: HTTP 403 from the retailer's site
- Abdominal & Core Trainer Mat - Ab Mat: HTTP 403 from the retailer's site
- All Surfaces Weight Training Gliding Discs x2: HTTP 403 from the retailer's site
- Push-Up Bar Grips: HTTP 403 from the retailer's site
- Push-Up Bar Grips with Clip-On Wobble Base: HTTP 403 from the retailer's site
- Strength Training Foam Squat Pad - Black: HTTP 403 from the retailer's site
- Weight Training Hip Thrust Pad - Green: HTTP 403 from the retailer's site
- Weighted Vest, 6 to 10 kg: HTTP 403 from the retailer's site
- 0-5 kg Washable Weighted Vest: HTTP 403 from the retailer's site
- 0.5 to 2 kg Wrist and Ankle Weights: HTTP 403 from the retailer's site
- Wrist and Ankle Weights 2 x 2 kg (4.4 lb): HTTP 403 from the retailer's site
- Wrist and Ankle Weights 2 x 1 kg: HTTP 403 from the retailer's site
- Weight Training Suspension Trainer - Black/Blue: HTTP 403 from the retailer's site
- Fitness Wooden Rings: HTTP 403 from the retailer's site
- Weight training rope: HTTP 403 from the retailer's site
- Compact Strength Training Kit: HTTP 403 from the retailer's site
- Weight Training Pulley Handle - Black: HTTP 403 from the retailer's site
- Weight Training Ankle Strap - Black: HTTP 403 from the retailer's site

This alert was composed by the checker in dry run form. No email was sent.
```

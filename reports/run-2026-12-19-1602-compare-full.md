# Checker run report

Run at (UTC): 2026-12-19T16:02:47.223773+00:00
Mode: full run, all stores with a reader (10 Shopify, 6 structured, Peloton, Rogue); COMPARE MODE: the reference record is the live published catalogue at https://canadahomegym.ca/, not the local data file. OBSERVE ONLY: no prices changed, data file untouched, nothing published, no email sent.
Products checked: 2031
Summary: DIFFERENCE 3, HELD READ 9, MATCH 1481, READ FAILURE 538

## Per store results

### Bells of Steel

Attempted 118; exact matches 116; price differences 0; held reads 2; stock changes 3; read failures 0.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Bells of Steel Dead Bounce All Black Bumper Plates, 260 lb Set | $559.99 (reg $559.99, stock as_stated) | not stated (reg not stated, stock None) | HELD READ | read via Shopify .js; record is missing its headline variant marker: the record carries no recorded variants and no headline variant marker; the page sells 5 variants (10 LB (Pair) at $57.99, 15 LB (Pair) at $79.99, 25 LB (Pair) at $109.99, 35 LB (Pair) at $149.99, 45 LB (Pair) at $189.99); none is priced at the recorded $559.99, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |
| Blitz Max Air Bike | $1,499.99 (reg $1,499.99, stock out_of_stock) | $1,499.99 (reg not stated, stock in_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; compare at price differs: recorded $1,499.99, read not stated; stock change: recorded out_of_stock, page now states in_stock |
| NÜOBELL-S Adjustable Dumbbells | $678.97 (reg $1,199.99, stock in_stock) | $678.97 (reg $1,199.99, stock out_of_stock) | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $678.97 among the page's 8 variants; 2 variants carry that price; stock change: recorded in_stock, page now states out_of_stock |
| Ergo Rubber Hex Dumbbells | $1,080.99 (reg $1,080.99, stock in_stock) | not stated (reg not stated, stock None) | HELD READ | read via Shopify .js; record is missing its headline variant marker: the record carries 3 recorded variants, none of them marked as the headline variant; the page sells 23 variants (5 LB (Pair) at $25.99, 7.5 LB (Pair) at $35.99, 10 LB (Pair) at $41.99, 12.5 LB (Pair) at $50.99, 15 LB (Pair) at $61.99, 17.5 LB (Pair) at $71.99, 20 LB (Pair) at $81.99, 25 LB (Pair) at $107.99, 30 LB (Pair) at $127.99, 35 LB (Pair) at $149.99, 40 LB (Pair) at $163.99, 45 LB (Pair) at $185.99, 50 LB (Pair) at $205.99, 55 LB (Pair) at $225.99, 60 LB | 27 KG (Pair) at $247.99, 65 LB | 30 KG (Pair) at $267.99, 70 LB | 32 KG (Pair) at $287.99, 75 LB |  34 KG (Pair) at $309.99, 80 LB | 36 KG (Pair) at $329.99, 85 LB | 39 KG (Pair) at $349.99, 90 LB | 41 KG (Pair) at $369.99, 95 LB | 43 KG (Pair) at $391.99, 100 LB (Pair) at $411.99); none is priced at the recorded $1,080.99, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |
| Functional Trainer Cable Tower | $1,699.99 (reg $3,199.99, stock in_stock) | $1,699.99 (reg not stated, stock out_of_stock) | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,699.99 among the page's 5 variants; compare at price differs: recorded $3,199.99, read not stated; stock change: recorded in_stock, page now states out_of_stock |

### Montreal Weights

Attempted 102; exact matches 72; price differences 0; held reads 0; stock changes 2; read failures 30.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Ascend CT300 Cable Workout Tower | $349.99 (reg not stated, stock out_of_stock) | $349.99 (reg not stated, stock in_stock) | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $349.99 among the page's 3 variants; stock change: recorded out_of_stock, page now states in_stock |
| Preacher Curl Bench Attachment for Heavy Duty Bench 2.0 | $149.99 (reg $175.00, stock in_stock) | $149.99 (reg $175.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Ascend W2 | Slim Walking Pad | $349.00 (reg $599.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Ascend W2 Compact Walking Pad 2.0 | $299.00 (reg not stated, stock as_stated) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Ascend Air Bike 2.0 | $899.00 (reg $1,299.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Ascend R-300 Foldable Wooden Water Rower | $649.00 (reg $1,199.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Ascend R-100 Magnetic Rower | $499.00 (reg $599.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Ascend R-200 Air Rower | $699.00 (reg $899.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Ascend R-110 | Compact Magnetic Rower | $349.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Ascend L-100 Compact Elliptical 3.0 | $349.00 (reg $499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Ascend L-200 Performance Elliptical | $539.00 (reg $649.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Ascend L-300 Pro Elliptical | $1,399.00 (reg $1,599.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Bike Trainer | $125.00 (reg $189.00, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Thinkrider X7 Smart Bike Trainer | $899.00 (reg $1,599.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Gym Floor Tiles | $49.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Ascend Shock Absorbing Tiles | $99.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Ascend Spin Bike Mat | $59.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Treadmill Mat | $79.99 (reg $59.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Ascend Rower Mat | $79.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Ascend Elliptical Mat (L-100 & L-200) | $59.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Resistance Bands | $24.00 (reg $35.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Fabric Resistance Loop Bands - Set of 3 | $9.99 (reg $19.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Latex Resistance Band - 3pc/set | $19.99 (reg $39.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| High Speed Jump Rope | $19.99 (reg $29.99, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Foam Handle Jump Rope | $14.99 (reg $19.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Ab Roller Wheel | $24.95 (reg $29.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Foam Roller - Black | $25.00 (reg $30.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Handheld Percussion Massager | $124.99 (reg $199.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Hybrid Clip Pedals | $29.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| S2 Heart Rate Monitor Chest Strap | $49.99 (reg $59.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Ascend Smart Scale | $49.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Treadmill Maintenance Kit | $29.99 (reg $39.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |

### Gorila Fitness

Attempted 62; exact matches 62; price differences 0; held reads 0; stock changes 0; read failures 0.

### Northern Fitness

Attempted 107; exact matches 101; price differences 0; held reads 4; stock changes 5; read failures 2.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| WaterRower M1 LoRise | $2,599.00 (reg not stated, stock out_of_stock) | $2,599.00 (reg $2,599.00, stock in_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; compare at price differs: recorded not stated, read $2,599.00; stock change: recorded out_of_stock, page now states in_stock |
| WaterRower Great Lakes Ash S4 | $1,659.00 (reg not stated, stock in_stock) | $1,659.00 (reg $1,659.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; compare at price differs: recorded not stated, read $1,659.00; stock change: recorded in_stock, page now states out_of_stock |
| Orion Push Sled | $119.00 (reg $289.00, stock in_stock) | $119.00 (reg $289.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| COREFX Slam Ball | $28.79 (reg $34.99, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 404 from the retailer's site |
| REP Fitness Slam Balls | $34.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | HELD READ | read via Shopify .js; record is missing its headline variant marker: the record carries 12 recorded variants, none of them marked as the headline variant; the page sells 12 variants (5 LB at $33.00, 10 LB at $47.00, 15 LB at $53.00, 20 LB at $60.00, 25 LB at $66.00, 30 LB at $73.00, 35 LB at $80.00, 40 LB at $93.00, 45 LB at $99.00, 50 LB at $132.00, 60 LB at $152.00, 70 LB at $159.00); none is priced at the recorded $34.00, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |
| Orion Elite Leg Press Hack Squat 2.0 | $999.00 (reg $1,799.00, stock in_stock) | $999.00 (reg $1,799.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Orion Nordic Bench Floor GHD | $299.00 (reg $599.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 404 from the retailer's site |
| REP Fitness Urethane Dumbbell Sets | $2,111.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | HELD READ | read via Shopify .js; record is missing its headline variant marker: the record carries 4 recorded variants, none of them marked as the headline variant; the page sells 4 variants (5-50 LB Set at $2,109.00, 55-75 LB Set at $2,504.00, 80-100 LB Set at $3,295.00, 5-100 LB Set at $7,512.00); none is priced at the recorded $2,111.00, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |
| Hex Dumbbell Sets (REP Fitness) | $1,452.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | HELD READ | read via Shopify .js; record is missing its headline variant marker: the record carries 4 recorded variants, none of them marked as the headline variant; the page sells 4 variants (5-50 LB Set at $1,450.00, 55-75 LB Set at $1,714.00, 80-100 LB Set at $2,175.00, 5-100 LB Set at $4,877.00); none is priced at the recorded $1,452.00, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |
| Quick-Lock Adjustable Dumbbell System 45 lbs (Ironmaster) | $649.00 (reg $709.00, stock out_of_stock) | $649.00 (reg $709.00, stock in_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded out_of_stock, page now states in_stock |
| QuickDraw Adjustable Dumbbells (REP Fitness) | $464.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | HELD READ | read via Shopify .js; record is missing its headline variant marker: the record carries 4 recorded variants, none of them marked as the headline variant; the page sells 4 variants (30 LB Pair at $463.00, 40 LB Pair at $568.00, 50 LB Pair at $674.00, 60 LB Pair at $779.00); none is priced at the recorded $464.00, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |

### Treadmill Factory

Attempted 275; exact matches 226; price differences 2; held reads 2; stock changes 8; read failures 45.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| SOLE F63 Treadmill 2024 | $1,999.99 (reg $2,599.00, stock out_of_stock) | $1,999.99 (reg $2,599.00, stock in_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded out_of_stock, page now states in_stock |
| Weider Cast Iron Hex Dumbbell | $17.50 (reg $35.00, stock out_of_stock) | $24.15 (reg not stated, stock in_stock) | DIFFERENCE | read via page fallback (page JSON-LD offer); .js and .json failed: ['HTTP Error 404: Not Found', 'Shopify JSON carried no variants']; the page sells a single variant; the record carries no headline variant marker; price rise of $6.65 (38.0 percent) since the last recorded check; compare at price differs: recorded $35.00, read not stated; stock change: recorded out_of_stock, page now states in_stock |
| Weider Urethane Dumbbell | $5.00 (reg $10.00, stock in_stock) | $24.15 (reg not stated, stock in_stock) | HELD READ | read via page fallback (page JSON-LD offer); .js and .json failed: ['HTTP Error 404: Not Found', 'Shopify JSON carried no variants']; the page sells a single variant; the record carries no headline variant marker; read is 383.0 percent away from the recorded price, at or over the 40 percent hold line; reported, not treated as a price; compare at price differs: recorded $10.00, read not stated |
| Treadmill Factory XM Cast Iron Kettlebell | $16.00 (reg not stated, stock in_stock) | $64.00 (reg not stated, stock out_of_stock) | HELD READ | read via page fallback (page JSON-LD offer); .js and .json failed: ['HTTP Error 404: Not Found', 'Shopify JSON carried no variants']; the page sells a single variant; the record carries no headline variant marker; read is 300.0 percent away from the recorded price, at or over the 40 percent hold line; reported, not treated as a price; stock change: recorded in_stock, page now states out_of_stock |
| Gorilla 8mm 4 x 25 ft Roll, Gray | $299.00 (reg $499.00, stock out_of_stock) | $299.00 (reg $499.00, stock in_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded out_of_stock, page now states in_stock |
| Centr x Hyrox Competition Power Sled | $699.00 (reg $680.00, stock out_of_stock) | $699.00 (reg $680.00, stock in_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded out_of_stock, page now states in_stock |
| Element Fitness Premium Virgin Rubber Olympic Plates | $3.23 (reg $5.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 404 from the retailer's site |
| IRONAX XC — BS Belt Squat | $799.00 (reg $1,299.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Elite Leg Press / Hack Squat | $2,999.00 (reg $4,999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| IRONAX XC — VHT Vertical Hip Thrust | $799.00 (reg $1,099.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| IRONAX XC — HSLP Hack Squat / Leg Press | $1,699.00 (reg $2,099.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| IRONAX XLP Leg Press / Rubber Plate Combo | $1,599.00 (reg $2,499.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Body-Solid GSCR349 Commercial Seated Calf Raise | $649.88 (reg $1,161.25, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS Commercial Hip Thrust Pro Glute Bench | $699.00 (reg $1,399.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element CARBON DUAL Leg Extension / Leg Curl Black (9019) | $2,299.00 (reg $3,999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Cobalt Dual Leg Ext & Curl | $2,999.00 (reg $4,299.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element CARBON DUAL Leg Press / Calf Raise Black (9010) | $2,199.00 (reg $3,299.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element CARBON DUAL Inner / Outer Thigh Black (9016) | $1,999.00 (reg $2,999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Chromium 604 Prone Leg Curl | $2,199.00 (reg $2,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness BLACK IRON Seated Calf Raise 7017 | $899.00 (reg $1,299.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Cobalt Dual Inner / Outer Thigh Machine | $2,999.00 (reg $4,299.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Cobalt Commercial Leg Press | $3,999.00 (reg $5,999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Chromium 713 Squat | $4,499.00 (reg $6,499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Chromium 617 Hack Squat | $4,699.00 (reg $6,699.00, stock in_stock) | $4,699.00 (reg $6,699.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| TuffStuff Evolution CGH-450 Glute Ham Bench | $497.00 (reg $1,799.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element IRON 7013 Glute Ham Bench | $1,099.00 (reg $1,599.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element 9508 Abductor / Adductor MERCURY BLACK | $3,999.00 (reg $5,499.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Body-Solid Inner & Outer Thigh Machine GIOT-STK | $2,839.00 (reg $3,548.75, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness 7013 Glute Ham Bench IRON | $1,299.00 (reg $1,699.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness BLACK IRON Hip Trainer 7038 | $2,699.00 (reg $3,599.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness BLACK IRON Calf Raise 7032 | $2,099.00 (reg $2,699.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Vision SL741 Hip Abductor / Adductor | $4,999.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Vision Fitness Keystone PL78 Glute Trainer | $2,499.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Chromium 630 KNEEL HIP THRUST | $3,299.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element CARBON BLACK 9019 Leg Extension / Leg Curl 250lbs with Dark Shroud | $2,199.00 (reg $2,699.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness 9505 Leg Extension MERCURY BLACK | $3,499.00 (reg $4,999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness 9526 Glute IRON Silver Frame | $2,297.00 (reg $4,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness 9509 Total Hip MERCURY BLACK 200lbs | $3,999.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness 9516 Calf Raise MERCURY BLACK 295lbs | $3,999.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Vision Fitness Hip Abductor / Adductor S74 | $3,999.00 (reg $5,999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element CARBON DUAL Leg Press / Calf Raise (9010, second listing) | $2,199.00 (reg $3,299.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Vision Fitness Hack Squat PL71 | $4,499.00 (reg $6,999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness BLACK IRON Leg Curl 7026 | $2,199.00 (reg $2,599.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness BLACK IRON Leg Press 7006 | $2,499.00 (reg $2,999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Body-Solid Leverage Leg Curl LVLC | $1,599.00 (reg $1,998.75, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element MERCURY 9526 Glute | $3,999.00 (reg $5,999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| EL 9528 Dual Leg Extension / Curl Mercury 235lbs Black | $4,099.00 (reg $4,599.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| EL 7040 Lower Limb Standing Squat Iron | $1,699.00 (reg $2,699.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Body Solid S2LEX-1 Series II Leg Extension | $3,499.00 (reg $4,373.75, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element MERCURY 9510 Leg Press | $5,499.00 (reg $5,999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element IRON 7026 Leg Curl | $2,199.00 (reg $2,999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element IRON 7021 Hack Squat Plate Loaded | $3,699.00 (reg $5,199.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Mega Fitness Rubber Hex Dumbbell | $24.75 (reg not stated, stock in_stock) | $24.75 (reg not stated, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Bowflex 840 Kettlebell | $199.00 (reg $499.00, stock out_of_stock) | $179.00 (reg $499.00, stock out_of_stock) | DIFFERENCE | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; price drop of $20.00 (10.1 percent) since the last recorded check |
| SOLE E25 Elliptical - 2024 | $1,999.99 (reg $2,999.00, stock out_of_stock) | $1,999.99 (reg $2,999.00, stock in_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded out_of_stock, page now states in_stock |

### Force USA Canada

Attempted 25; exact matches 22; price differences 0; held reads 0; stock changes 2; read failures 3.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Force USA MyRack Weight Plate Holders | $67.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 404 from the retailer's site |
| Force USA Olympic Quick Lock Collars | $34.99 (reg $44.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 404 from the retailer's site |
| Force USA Ultimate 45 Degree Leg Press Hack Squat Combo | $2,199.00 (reg $2,999.00, stock in_stock) | $2,199.00 (reg $2,999.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Force USA MyRack Folding Power Rack | $549.00 (reg $899.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 404 from the retailer's site |
| Force USA Rubber Hex Dumbbell Sets | $999.00 (reg $1,100.00, stock out_of_stock) | $999.00 (reg $1,100.00, stock in_stock) | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $999.00 among the page's 3 variants; stock change: recorded out_of_stock, page now states in_stock |

### Altas Strength

Attempted 43; exact matches 42; price differences 0; held reads 0; stock changes 0; read failures 1.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| AL-D01 Adjustable Dumbbell 70lb | $234.00 (reg $275.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 404 from the retailer's site |

### Lion Fitness

Attempted 212; exact matches 152; price differences 0; held reads 0; stock changes 0; read failures 60.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Straight Bar 5 Feet (1 Inch) | $39.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 404 from the retailer's site |
| Straight Bar 6 Feet (1 Inch) | $49.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 404 from the retailer's site |
| Abductor / Adductor – Kobra Series | $1,749.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Aluminum drive handles for cable machines | $29.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Assisted Dip / Pull-Up – Kobra Series | $1,749.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Biceps Curl – Kobra Series | $999.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Cable Machine Pulley Lat Pull down | $299.99 (reg $399.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Chest Fly Seated/Standing – Kobra Series | $999.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Standing Chest Press – Kobra Series | $1,999.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Circular Pulldown – Kobra Series | $1,499.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Biceps Curl / Triceps Extension – Kobra Series | $1,749.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Functional Trainer Dual Pulley – Kobra Series | $2,499.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Incline Chest Fly – Kobra Series | $999.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Inverted Ab Crunch – Kobra Series | $1,249.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Plate Loaded Lat Pulldown – Kobra Series | $1,499.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Multistation 4 in 1 – Kobra Series | $5,499.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Multistation 4 in 1 – Kobra Series | $5,999.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Multistation 4 in 1 – Kobra Series | $4,999.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Pulley System, Cable Machine with Accessories | $74.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Plate Loaded Scissor Shoulder Press – Kobra Series | $1,249.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Shoulder Press – Kobra Series | $1,499.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Smith Back Row – Kobra Series | $1,499.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Multifunction Station 5-in-1 Cable Crossover - Kobra Series | $6,999.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Multifunction Station 5-in-1 Cable Crossover - Kobra Series | $6,499.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Multifunction Station 8-in-1 Cable Crossover - Kobra Series | $11,999.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Multifunction Station 8-in-1 Cable Crossover - Kobra Series | $9,999.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Lateral Raise / Adjustable Pec Fly – Kobra Series | $1,999.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Curved Treadmill | $2,499.99 (reg $2,999.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Lion Fitness Commercial Air Bike | $1,099.99 (reg $1,499.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Lion Fitness Heavy Duty Spinning Bike | $999.99 (reg $1,199.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Lion Fitness Spinning Bike | $749.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Matrix Lifestyle Climbmill | $5,999.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Stair Climber XL Lion Fitness | $3,499.99 (reg $3,999.99, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Carpet finishing moldings | $1.50 (reg $5.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| 2 Tier Dumbbell Rack | $114.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| 3-Tier Dumbbell Rack (49") | $249.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| 3-Tier Dumbbell Rack (55) | $249.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Adjustable training step – Non-slip platform | $79.99 (reg $99.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Cable Handle | $24.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Deadlift Drop Pads Premium Lion Fitness | $149.99 (reg $199.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Heavy-duty steel rack for hexagonal or round dumbbells | $749.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Lion Fitness Medicine Ball | $15.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Phoenix - 3-Tier Round Dumbbell Rack – 15 Pairs | $1,499.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Phoenix Adjustable Footrest | $129.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Phoenix Row Pad | $199.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Set of 5 Resistance Bands (Elastic Bands) | $14.99 (reg $19.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Suspension Training Kit – Premium Version | $59.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Triangular Dumbbell Rack (6 Pairs) | $114.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Wall-mounted stand for 10 balloons / Slam balloons / Medicine balloons | $149.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Belt Squat – Kobra Series | $1,999.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Hip Thrust 3D – Kobra Series | $1,749.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Hip Thrust – Kobra Series | $1,249.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Leg Extension / Leg Curl 2-in-1 – Kobra Series | $1,999.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Leg Extension / Leg Curl – Kobra Series | $1,749.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Squat Rack + Hip Thrust – Kobra Series | $1,499.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Set: 5-50lb Hexagonal Rubber Dumbbells + 3-Tier Rack | $739.49 (reg $937.49, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Lion Fitness Round Commercial Dumbbells (Sold Individually) 5 lbs to 200 lbs | $10.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Set: 5-30lb Dumbbells with Rack | $301.89 (reg $377.49, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Hexagonal Dumbbell Set 5-100lb with 2-Tier Commercial Rack | $1,239.49 (reg $1,437.49, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| The Duo: 5-30LB with Rack and Compact Folding Bench | $451.88 (reg $527.48, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |

### Matsuru

Attempted 16; exact matches 16; price differences 0; held reads 0; stock changes 1; read failures 0.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Rubber Gym Tiles | $10.99 (reg $19.99, stock out_of_stock) | $10.99 (reg $19.99, stock in_stock) | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $10.99 among the page's 2 variants; 2 variants carry that price; stock change: recorded out_of_stock, page now states in_stock |

### Fitness Depot Plus

Attempted 705; exact matches 369; price differences 0; held reads 0; stock changes 25; read failures 336.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Octane ZR8000 Zero Runner, Standard Console, Demo Unit | $1,000.00 (reg $4,500.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 404 from the retailer's site |
| Inspire Fitness FT1 Functional Trainer Black | $2,500.00 (reg $2,745.60, stock in_stock) | $2,500.00 (reg $2,745.60, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Inspire Fitness Smith Cage System | $4,545.60 (reg not stated, stock in_stock) | $4,545.60 (reg not stated, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Altas Strength AL-3073 | $2,150.00 (reg not stated, stock in_stock) | $2,150.00 (reg $2,150.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; compare at price differs: recorded not stated, read $2,150.00; stock change: recorded in_stock, page now states out_of_stock |
| ELEMENT FITNESS 5 - 50 URETHANE DUMBELL SET | $1,650.00 (reg $2,200.00, stock in_stock) | $1,650.00 (reg $2,200.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| PowerBlock Pro 100 Exp, 5-100 lb Complete Set | $1,598.40 (reg not stated, stock in_stock) | $1,598.40 (reg not stated, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| PowerBlock Sport EXP Stage I Kit, 5-50 lbs, PAIR | $537.70 (reg not stated, stock in_stock) | $537.70 (reg not stated, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| PowerBlock Sport 3-24 lbs | $181.82 (reg $363.64, stock in_stock) | $181.82 (reg $363.64, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Multi-Station with leg press Altas AL-179B | $2,600.00 (reg $3,600.00, stock in_stock) | $2,600.00 (reg $3,600.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| IRONAX XFT Functional Trainer | $1,999.00 (reg $2,899.00, stock in_stock) | $1,999.00 (reg $2,899.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Inspire Fitness FT2 Smith Functional, Black | DEMONSTRATOR | $3,500.00 (reg $5,499.00, stock in_stock) | $3,500.00 (reg $5,499.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Smith Machine Altas Strength AL-3058G | $3,355.00 (reg $3,799.99, stock in_stock) | $3,355.00 (reg $3,799.99, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Altas Strength Al-3075 Functional Trainer With 396LBS Weight Stack | $2,499.00 (reg $2,499.00, stock in_stock) | $2,499.00 (reg $2,499.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Altas AL-3101 Folding Smith Machine | $3,999.00 (reg $3,999.00, stock in_stock) | $3,999.00 (reg $3,999.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Squat Smith Altas AL-M810 | $3,699.00 (reg $4,999.00, stock in_stock) | $3,699.00 (reg $4,999.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Smith Machine Altas AL-3059 | $2,650.00 (reg $3,650.00, stock in_stock) | $2,650.00 (reg $3,650.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Machine Smith Altas Strength AL-3061B | $4,545.45 (reg $5,500.00, stock in_stock) | $4,545.45 (reg $5,500.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| IRONAX - All-In-One Trainer | $3,000.00 (reg $4,999.00, stock in_stock) | $3,000.00 (reg $4,999.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Ironax Smith Machine Bundle – Smith + Bench + Bar + Weights | $3,595.00 (reg $3,784.03, stock in_stock) | $3,595.00 (reg $3,784.03, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Selectorized Machine For Abductor/Adductor Training | $2,199.00 (reg $4,750.00, stock in_stock) | $2,199.00 (reg $4,750.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Inspire Fitness Commercial Dual Leg Extension/Curl, 2x100 | $3,636.36 (reg $4,500.00, stock in_stock) | $3,636.36 (reg $4,500.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Inspire Fitness Commercial Dual Chest and Shoulder Press Machine, 2 x 150 | $1,500.00 (reg $4,500.00, stock in_stock) | $1,500.00 (reg $4,500.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Northern Lights Hi Lo Pulley Station - 150 lb | $1,066.65 (reg not stated, stock in_stock) | $1,066.65 (reg not stated, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Addict fitness Plate Loaded Incline Chest Fly Machine | $2,500.00 (reg $3,399.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Hip Belt Squat | $2,500.00 (reg $3,999.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict Fitness Standing Decline Press Plate Loaded | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Standing Incline Press | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Standing Press | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Free Weight Plate Loaded Squat Gym | $2,500.00 (reg $3,299.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Incline Lever Row | $2,500.00 (reg $2,799.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict Fitness Plate Loaded X Pull Down | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Seated Leg Curl | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Decline Chest Press | $2,500.00 (reg $3,349.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Adductor | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Standing Plate Loaded Shoulder Press | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict Fitness Standing Calf Training Machine with Plate Loading | $2,500.00 (reg $3,399.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Lateral Arm Lifting Trainer | $2,500.00 (reg $3,299.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Hip Builder | $2,500.00 (reg $3,999.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Tibia Dorsi | $2,500.00 (reg $2,549.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Abdominal Oblique Crunch Machine | $2,500.00 (reg $3,999.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded D.Y ROW | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Iso-Lateral Front Lat Pulldown Machine | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Iso-Lateral Chest Press/Pulldown Plated Loaded | $2,500.00 (reg $3,999.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Decline Chest Press Plate Loaded | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict Fitness Super Incline Chest Press Plate Loaded | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Iso-Lateral Horizontal Bench Press | $2,500.00 (reg $3,299.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict Fitness Leg Extension with Manual Loading | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Leg Curl | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Row Plate Loaded | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Pulldown | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Bicep Curl | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Seated Dip | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Shoulder Press | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Chest Press | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Seated/Standing Shrug Plate loaded | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Leg Press Machine | $2,750.00 (reg $5,299.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Adjustable Hyper Extension HEB | $699.99 (reg $999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Home Gym Equipment Rome Chair Al-3037 | $385.00 (reg $385.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| IRONAX Leg Extension / Leg Curl | $699.99 (reg $1,199.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Altas Strength Compact Leg Sled Machine AL-6007 | $999.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict Fitness Elite Leg Press | $1,299.00 (reg $1,499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Addict fitness Sissy Squat | $1,500.00 (reg $2,299.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| ABMAT - DUMBBELL PADS | $19.99 (reg $23.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| ABMAT - ZERCHER PAD | $99.00 (reg $119.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| YORK® Power Grip Handle Accessories | $62.79 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 44: ordinal not in range(128) |
| Add On, Weight for Weight Stack, 5 lb | $22.99 (reg $29.99, stock out_of_stock) | $22.99 (reg $29.99, stock in_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded out_of_stock, page now states in_stock |
| Addict fitness Super FID weight bench with Attachment | $800.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Al-3018 weight bench with leg curl, leg extension and preacher curl attachment | $520.00 (reg $799.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Altas AL-4006 Adjustable Weight Bench | $279.00 (reg $279.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Jasmine Fitness Stability Ball Stacking Ring | $14.99 (reg $39.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| ATOP Sports GPR02 Power Rack | $719.86 (reg $1,000.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| ATOP Sports PR19 Power rack | $360.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Inspire Fitness FID5 Commercial Bench | $281.82 (reg $563.64, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| IRONAX XFID1 FID Bench with (the leg extension / leg curl option) | $499.99 (reg $599.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Barbell Pad | $19.99 (reg $24.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Barbell pad, Manta Ray Neck Protector for Barbells - Soft Red | $14.88 (reg $24.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| REGULAR CURL BAR WITH CLAMP COLLARS | $39.99 (reg $69.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Regular Super EZ Curl Bar | $41.88 (reg $49.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights 59 in Hollow Cardio Pump Bar with Foam Grip | $34.99 (reg $49.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Chrome Triceps Press Bar | $24.99 (reg $13.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| OLYMPIC SAFETY SQUAT BAR XM PRO | $269.00 (reg $399.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Beam Mount Pull-Up Bar with Adjustable Length | $95.85 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Commercial Rotating Triceps Bar | $55.88 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| 34 in Olympic Style Triceps Bar | $99.00 (reg $145.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Triceps Bar - Chrome | $98.88 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Chrome Rotating Triceps Bar | $41.88 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Commercial Straight Bar, 20" | $36.99 (reg $49.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| EL Flat Straight Bar 120lbs | $300.00 (reg $360.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Urethane Fixed Bar with Northern Lights NL Logo | $57.70 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights 34 in Pro Style Chrome Lat Bar | $64.88 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Lat Bar, 48", hollow, painted, single, double | $39.99 (reg $49.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Fitness 24K Olympic Bar Bar with a capacity of 2000 lbs | $349.00 (reg $499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Black Cerakote Olympic Bar - 86,5", 28 mm, 44LB - 1500LB | $194.99 (reg $249.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Hard Chrome Olympic Bar - 86", 28 mm, bearing - 2 000 lb rating | $299.88 (reg $400.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Bar - 86", 32 mm, 44LB - Bearing | $299.00 (reg $425.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| YORK® Premium Olympic Bar 5′ in Black Oxide |  500 lbs capacity | $126.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 27: ordinal not in range(128) |
| YORK® Premium Olympic Bar 7′ in Black Oxide – 30 mm | 1500 lbs capacity | $261.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 27: ordinal not in range(128) |
| Northern Lights Regular Bar 60" | $41.99 (reg $65.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Regular Bar 72" | $48.88 (reg $70.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS Black Steel Cambered Swiss Bar | $129.00 (reg $249.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Swiss Bar - Black | $199.88 (reg $265.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| YORK® Bar 6′  in Black Oxide | 600 lbs capacity | $143.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 27: ordinal not in range(128) |
| Bosu Ball Storage Rack | $1,299.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Fitness Storage Box | $399.00 (reg $599.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| bumper plate rack and Olympic weights XM FITNESS | $299.00 (reg $349.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Mat Storage Cart | $249.00 (reg $499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Spring Collar (price per collar) | $9.99 (reg $19.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Regular Chrome Threaded Collar 1" | pair | $7.99 (reg $14.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Regular Spring Collar 1 " (Price per collar) | $4.99 (reg $8.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Collar, Olympic, Smart Quick, pair | $4.99 (reg $18.18, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Competition Bar - Stainless Steel | $425.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Corde triceps simple Addict fitness | $19.99 (reg $29.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Hammer Grip Triceps Rope | $19.99 (reg $29.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict Fitness Knee Pad for Squat Rack and Smith Machine | $140.00 (reg $262.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Fitness Hip Thrust Pad | $29.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Roller Pad for Hip Thruster for Mini Bar, 8 inches | $5.45 (reg $8.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS LIQUID GYM CHALK | $19.99 (reg $34.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights CrossBox J Hooks for Bar Rack, pair | $41.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Vertical Dumbbell Rack - 6 pairs | $149.00 (reg $249.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| EL Commercial Barbell V2 120lbs | $99.00 (reg $300.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Kettlebell Rack - E-500-859KR | $329.00 (reg $399.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness OB-20 Single Handle Dumbbell | $49.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| EF Commercial Barbell Set 20-110 lbs EZ Curl | $1,899.00 (reg $2,220.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Home Gym Equipment Squat Rack Al-6008 | $970.91 (reg $1,499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Evolve Olympic Triceps Bar | $79.99 (reg $160.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights 20 in Chrome Straight Bar Cable Attachment | $25.50 (reg $39.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Glute Black Element | $999.00 (reg $1,399.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Home Gym Equipment Fitness Bench AL-3021 | $200.00 (reg $200.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Home Gym Equipment Fitness Bench AL-3026 | $199.00 (reg $199.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Inspire Fitness FT1 FID Bench | $214.00 (reg $427.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Inspire Fitness Power Rack FPC1, complete cage | $1,500.00 (reg $2,499.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| IRONAX ADJUSTABLE NORDIC BENCH GHD | $499.00 (reg $899.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Ironax XFID bench | $350.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| IRONAX XPX POWER RACK | $699.99 (reg $1,299.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Landmine | $104.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS Landmine Attachment | $59.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Fitness Light Commercial Landmine | $139.00 (reg $169.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Fitness Commercial Landmine for 2" plates | $54.99 (reg $79.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Light-Commercial Equipment Multi-Functional Bench AL-3039 | $469.00 (reg $499.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Seated Calf Machine | Longueuil Demonstrator | $381.82 (reg $449.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Mini Dumbbell Handle | $71.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Solid Lat Bar 48', Chrome | $50.99 (reg $59.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights CrossBox 43" X-Bar, MultiGrip, Black | $95.86 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights CrossBox Corner Storage Kit Small Model | $119.85 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights CrossBox X-Bar 43" Triple Bar | $119.85 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Iron Factory Power Rack with Multi-Grip Pull-Up Bar | $359.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights NL Logo Urethane Fixed EZ Curl | $86.50 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Pair of Olympic collars (as a pair) | $9.99 (reg $12.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Imperfect Olympic Bumper, 10 lb, coloured | $39.99 (reg $59.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Bumper Plate 10 lb | $23.99 (reg $29.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Bumper Plate 45 lb | $67.50 (reg $90.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Bumper Plate 55 lb | $110.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Bumper Plate 25 lb | $37.50 (reg $59.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Bumper Plate 35 lb | $35.00 (reg $79.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Bumper Plate Fleck, 15 lb, orange | $30.00 (reg $48.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Bumper Plate Fleck, 35 lb, yellow | $120.91 (reg $149.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Olympic Weight Plate with Rubber Coating | choice of 5 to 45 LB | $3.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Standard Olympic Plate, Cast Iron | choice of 2.5 to 45 LB | $3.12 (reg $4.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Cardio Pump Plate, 10 lb | $12.99 (reg $29.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Cardio Pump Plate, 5 lb | $6.99 (reg $14.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Chrome Dumbbell Handle - Hollow | $38.18 (reg $49.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Regular Dumbbell Handle 18" | $11.85 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| NORTHERN LIGHTS THICK OLYMPIC DUMBBELL HANDLE | $23.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Chrome Cable Handle | $18.99 (reg $29.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Commercial Cable Handle | $25.50 (reg $29.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS Double Viking Handle 2" for Landmine | $99.00 (reg $169.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS Narrow Landmine Handle | $24.99 (reg $79.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Nylon Pulley Handles. Sold in pair. | $9.99 (reg $14.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| CHALK POT - ABMAT | $29.99 (reg $49.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM COMPACT FARMER'S WALK | $89.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Ironax Bumper Plate and Olympic Weight Rack | $99.99 (reg $229.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element IRON 7010 Olympic Plate Rack | $599.00 (reg $899.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| WALL STORAGE FOR TWO OLYMPIC BARS | $39.99 (reg $49.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Accessory Storage on Casters - FRL | $249.00 (reg $299.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Vertical Storage for 10 Olympic Bars | $145.00 (reg $199.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Spotter Arm | $140.00 (reg $199.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Squat rack Altas AL-3028 | $1,599.00 (reg $1,599.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM HORIZONTAL STORAGE 3 BARS | $49.99 (reg $69.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Strongman Log Bar | $389.00 (reg $499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness 5 Commercial Medicine Ball Rack - MBA5 | $99.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness E-500-9830 Commercial Dumbbell Rack | $699.00 (reg $1,299.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Two Tier Commercial Dumbbell Rack for 10 Pairs | $499.99 (reg $1,299.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| ELEMENT IRON 7016 DUMBBELL RACK | $999.00 (reg $1,399.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM 3 TIER FLAT DUMBBELL RACK | $499.00 (reg $699.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element TITANIUM Series Dumbbell Rack | $599.00 (reg $1,199.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Vertical Dumbbell Rack - 8 Pairs E-500-826VDR | $299.00 (reg $399.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| ELEMENT TITANIUM SERIES 10 BARBELL BAR RACK | $699.00 (reg $999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Barbell Rack, 10 Pairs | $569.00 (reg $899.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Commercial Cardio/Body Bar Rack | $239.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Heavy Duty Olympic Bar Rack 5 | $79.99 (reg $129.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Barbell Rack, 10 Pairs | $599.00 (reg $899.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM RIG 4' BUMPER PLATE RACK | $199.00 (reg $269.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element 848ACR Storage Rack | $499.00 (reg $790.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Fitness 5 Tier Multi Storage Rack | $788.99 (reg $1,599.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS 2-Tier Kettlebell/Dumbbell Storage Rack - 6 Feet | $569.00 (reg $969.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS Vertical Storage Rack for Olympic Weight/Accessory | $499.00 (reg $999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights 72 in Cross Box Squat Stand | $479.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM WALL RACK FOR DOUBLE BAR | $49.99 (reg $69.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Wall Rack for Olympic Bar, 2 Bars | $35.86 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Wall Rack for Olympic Bar, 4 Bars | $59.85 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Nbr Mat Wall Rack | $24.99 (reg $49.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Medicine Ball Rack 10 - E-500-MB10 | $89.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Cardio Pump Rack ZIVA, 30 sets | $119.85 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element 850MR Mat Rack | $169.00 (reg $229.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Iron Factory 72 in Squat Stands with Chin-Up Bar | $381.82 (reg $449.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Squat Stands | $177.60 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Fitness Crossbox Storage Rack System | $499.00 (reg $699.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Fitness Drop Pad - Pair | $299.00 (reg $499.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| TP Pro Flat Bench | $291.99 (reg $349.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| TP Squat Rack with Pull-Up Bar and Safety Arm 2.0 | $750.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Commercial Chin Triangle | $36.99 (reg $49.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS Bumper Plate Storage Unit | $269.00 (reg $299.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Vertical storage support for bumper plate and Olympic weight | $129.00 (reg $199.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Xebex Squat Rack | $200.00 (reg $209.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS 3-Tier Dumbbell Storage Rack | $284.99 (reg $399.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS FARMER'S WALK LOGS | $249.00 (reg $399.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Fitness Step Through Olympic Hex / Trap Bar | $299.00 (reg $499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| YORK® Olympic Hexagonal Dumbbell Bar – 20 kg | $209.09 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 58: ordinal not in range(128) |
| Hexagonal rubber dumbbell choice between 5lb and 120lb | $5.25 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Neoprene dumbbell choice between 1lb and 15lb | $3.00 (reg $6.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| PowerBlock Sport EXP Stage 2 Kit, 50-70 lbs | $237.60 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| PowerBlock Pro 100 Exp Stage 4 Kit, 80-100 lbs | $164.82 (reg $329.64, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Medium Dumbbell Rack | $199.99 (reg $350.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Neoprene Hex Dumbbells | $3.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Hex Dumbbell PVC Coated | $9.60 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| PowerBlock Pro 100 Exp Stage 3 Kit, 60-80 lbs | $329.64 (reg $450.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| PowerMax Home PowerBlock Rack Bracket, 90# | $75.00 (reg $150.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| YORK® Kettlebells | $11.49 (reg $19.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 33: ordinal not in range(128) |
| PowerBlock EZ Curl Bar, Pro 100 Urethane | $228.85 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| PowerBlock Urethane Straight Dumbbell | $119.40 (reg $238.80, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| EZ-Curl Urethane PowerBlock Dumbbell | $238.80 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Dumbbells - 95LB Pair | $715.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Dumbbells - 85LB Pair | $645.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Dumbbells - 70LB Pair | $540.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Dumbbells - 65LB Pair | $505.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Dumbbells - 55LB Pair | $435.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Dumbbells - 50LB Pair | $400.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Dumbbells - 45LB Pair | $365.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Dumbbells - 35LB Pair | $295.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Dumbbells - 25LB Pair | $220.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Dumbbells - 20LB Pair | $180.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Dumbbells - 10LB Pair | $100.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| AB Gut Blaster Slings | $27.99 (reg $49.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Plate Adapter 13 inches, 330 mm | $7.12 (reg $11.86, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Plate Adapter, 9", 230 mm | $5.68 (reg $9.46, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Plyo Box Adjuster, Wood, 24" x 24" x 12" high | $119.85 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Plyo Box Adjuster, Wood, 24" x 24" x 3" high | $35.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Plyo Box Adjuster, Wood, 24" x 24" x 6" high | $74.88 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Door Anchor, large, suspension trainer | $11.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Battle Rope Anchor | $19.99 (reg $39.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights CrossBox Battle Rope Anchor | $29.85 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Gymnastics Rings with Straps | $35.86 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Fitness Hex Speed Rings | $24.99 (reg $79.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Landmine Ball End Attachment | $63.64 (reg $79.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| REACTION BALL | $4.99 (reg $9.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| TPWOD Wall Balls | $46.99 (reg $89.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| BOSU Ball 65CM | $299.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Jasmine Fitness Soft Power Ball | $8.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights 28 in Chrome Rotating Curl Bar | $31.82 (reg $49.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| 360 Athletics Pull-Up Bar, door mounted | $19.99 (reg $29.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Fitness Ceiling Mounted Multi-Grip Pull-Up Bar | $124.99 (reg $99.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS Wall Mounted Multi-Grip Pull-Up Bar | $139.00 (reg $189.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Wall Mounted Pull-Up Bar | $129.00 (reg $199.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Platinum PREMIUM Pull-Up Bar | $39.99 (reg $49.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Push-Up Bars, PVC, black, pair | $12.99 (reg $14.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Premium Push Up Bars | $19.99 (reg $24.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Battle Rope : Gym Rope 50’ : 1.5” thick | $149.00 (reg $299.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Arm Curl Blaster | $48.99 (reg $75.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| BOSU Pro Balance Trainer | $269.00 (reg $499.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Rage Steel Plyo Box 36" | $119.85 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS Wooden Plyo Box limited edition | $184.99 (reg $239.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Plyo Box, steel frame, rubber top, 24" | $215.85 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Cardio Bundle Precor Treadmill & HMC Spinning | $2,614.99 (reg $3,500.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| 360 Athletics Escape Belt, pack of 2 | $3.46 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Fitness Commercial Dip Belt | $59.99 (reg $69.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| TKO Synthetic Dip Belt/Calf Raise Belt | $35.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| ELEMENT FITNESS BALANCE BALL CHAIR | $179.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Speed Chute, 40'' X 40'' | $14.26 (reg not stated, stock in_stock) | $14.26 (reg not stated, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Northern Lights Speed Chute, 50" X 50" | $14.26 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Matrix Lifestyle ClimbMill (Used) | $99,999.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Collar 1" Regular T-Bolt (Price per collar) | $3.88 (reg $5.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Hex Lock Collars, regular, black, pair | $14.99 (reg $28.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS Climbing Rope 25' - Sisal | $129.00 (reg $229.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| 50' Black/Yellow Nylon Wavy Battle Rope | $99.00 (reg $189.97, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Balance Cushion 33 cm, pink | $5.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Balance Cushion, 19'x15'x2-3/8', blue | $38.99 (reg $49.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Pro Fabric Gliding Discs | $19.99 (reg $24.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Gliding Discs - 7" | $19.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Drive Pad for the Xtreme Monkey Red Sled | $129.00 (reg $249.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Wall Ball Set 6 TO 30LB | Commercial Weighted Ball (Copy) | $578.88 (reg $628.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| BOSU Home Balance Trainer | $205.00 (reg $399.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights 2BIG Cable Attachment, 48 in Lat Bar | $59.86 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Fran Wheel Backrest Attachment for Air Force Dual Action Cycle | $47.85 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS Weighted Vest 25 lb, V cut | $99.00 (reg $129.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM MULTI-PURPOSE BRIGHTNESS/RESISTANCE HARNESS | $49.99 (reg $69.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Agility Disc Set, 50 pieces with Stand | $23.86 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Keiser M3i | nouvelle version | Reconstruit | $1,795.00 (reg $1,900.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| TRX Strength Training Kit (T1) | $129.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Manche Pro-Grip Stirrup Handle Single D Rubber | $14.99 (reg $26.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Calf Raise Step | $59.85 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Masse XM Fitness performance | $29.99 (reg $49.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Chin-Up Bar, Multi Ladder, 43', black | $71.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Mini trampoline 36" Northern Lights | $65.99 (reg $85.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Add-On Weight for Weight Stack, 2,5 lb | $15.00 (reg $22.99, stock out_of_stock) | $15.00 (reg $22.99, stock in_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded out_of_stock, page now states in_stock |
| Northern Lights Plyo Box Wood/Rubber Top, 24" x 24" x 6" high | $167.85 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights The Step, 14" x 40", Grey/Black | $89.09 (reg $99.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Octane Retro LX8000 Lateral X, Consumer Std | $3,436.20 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Octane Retro ZR8000 Zero Runner with Standard Console | $1,500.00 (reg $4,500.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS LOW PUSH OPTION FOR RED Sled | $49.90 (reg $129.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Medium Resistance Parachute | $39.99 (reg $89.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Adjustable Slant Stretch Board for Calves | $83.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Wooden Wobble Board 16" - Commercial | $24.99 (reg $39.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Adjustable Wobble Board - 41 cm | $4.99 (reg $19.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Balance Pod 6,3" | $8.26 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Ankle Weights - Pair of 20 lb | $29.99 (reg $39.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Adjustable Ankle Weights - Pair of 10 lb - Element Fitness | $59.99 (reg $79.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| TKO Adjustable Ankle Weights, 2,5 lb each, pair | $31.99 (reg $39.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Beach Body Wrist Weights – 1 lb total | $4.99 (reg $19.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Triangle Cable Handle with Foam Grips | $7.99 (reg $15.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Precor EFX® 447 - Precision™ Series | $7,346.20 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 27: ordinal not in range(128) |
| XM FITNESS BATTLE ROPE PROTECTION | $29.99 (reg $39.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Octane RO Commercial Rower | $1,941.20 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| First Degree Fitness Apollo AR Hybrid Rower | $850.00 (reg $2,000.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Adjustable Grip Strengthener | $20.95 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Rubber Roll 4'x25' 8mm Quebec Quality, 100 % Square | $424.99 (reg $500.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| 360 Athletics Hurdle Bag, 6 x 12 in | $5.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Power Log Sandbag, 40 lb | $95.85 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Extension Strap for Suspension Trainer | $11.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Single Step - Aerobic Step Set | $44.99 (reg $69.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Red Sled (push sled) | $329.00 (reg $499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Green Suspension System with Textured Handles | $48.99 (reg $55.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Precor EFX® 245 Energy™ Series | $4,185.60 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 33: ordinal not in range(128) |
| Precor EFX® 423 Precision™ Series | $5,385.60 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 33: ordinal not in range(128) |
| XM Fitness Pro Exercise Mat | $69.99 (reg $149.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Precor TRM 211 Energy™ Series Treadmill | $1,985.00 (reg $2,500.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\u2122' in position 54: ordinal not in range(128) |
| Precor TRM 223 Energy™ Series Treadmill | $3,200.00 (reg $5,000.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\u2122' in position 54: ordinal not in range(128) |
| Precor TRM 445 Precision™ Series Treadmill | $5,385.60 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\u2122' in position 57: ordinal not in range(128) |
| Northern Lights Vinyl Mat 2' x 4' x 2,5", black | $47.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Apachee Mills Monster Mat 3' x 4' x 1/4" | $35.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Step Fit Calf Stretcher | $19.99 (reg $49.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| TKO 40 lb. Adjustable Weighted Vest | $190.91 (reg $249.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| TP Sled Harness | $19.99 (reg $29.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Medicine Ball Trampoline | $229.00 (reg $299.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| TRX Pro (P4 rose) | $129.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Regupol Puzzle Tile 2'x2', Corner | $19.88 (reg $39.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| SF 518 Indoor Bike | $350.00 (reg $425.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| HMC 5008 Indoor Group Bike, red | $729.99 (reg $1,000.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Echelon EX-PRO Smart Connect Bike with 21,5" Console | $2,150.00 (reg $2,250.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Precor EFX® 225 Energy™ Series Home Elliptical, R20-2 Console | $3,777.60 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 54: ordinal not in range(128) |
| Precor EFX® 443 Home Elliptical with R40 Console | $6,105.60 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 54: ordinal not in range(128) |
| Octane Q47 Elliptical, Standard Console | $1,315.60 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Star Trac Upright Bike, 4 Series, with 10 inch touchscreen | $1,499.99 (reg $3,500.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| VISION Fitness R60 Recumbent Bike | $2,699.00 (reg $3,699.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Wall Ball - 16LB | Commercial Weighted Ball | $19.99 (reg $60.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Wall Ball - 25LB | Commercial Weighted Ball | $19.99 (reg $73.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM fitness Battle Rope | $127.99 (reg $219.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS Soft Plyo Box Set - 6" 12" & 18" | $649.00 (reg $999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM PRO SLAM BALLS | $14.84 (reg $34.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| YORK® Aerobic Step | $49.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Agility Ladder, Rubber Mat, 10 rungs | $35.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Agility Ladder 4m – Pro | $31.03 (reg $46.29, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |

### Fitness Depot

Attempted 49; exact matches 47; price differences 0; held reads 0; stock changes 0; read failures 2.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Urethane Fixed Dumbbell | $60.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | ValueError: no structured offer and no stated price found on the page |
| Neoprene Dumbbell | $2.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | ValueError: no structured offer and no stated price found on the page |

### Decathlon Canada

Attempted 56; exact matches 0; price differences 0; held reads 0; stock changes 0; read failures 56.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Domyos Modular Weight Training Mat | $24.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos Run 100 E Compact Fitness Treadmill | $749.99 (reg $749.99, stock as_stated) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos T 900 Treadmill | $1,099.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos Compact Run100 Folding Treadmill | $749.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos Connected Exercise Bike 900 | $849.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos EB 900B Self-Powered Connected Exercise Bike | $589.99 (reg $589.99, stock as_stated) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos EB 520 B Self-Powered and Connected Exercise Bike | $489.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos EB140 B Connected Exercise Bike | $309.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos Biking 100 Exercise Bike | $389.99 (reg $389.99, stock as_stated) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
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
| Horizon 7.0 AE Elliptical | $1,462.43 (reg not stated, stock out_of_stock) | $1,462.87 (reg not stated, stock out_of_stock) | DIFFERENCE | read via page JSON-LD offer; the page sells a single variant; the record carries no headline variant marker; price rise of $0.44 (0.0 percent) since the last recorded check |

### Great Life Fitness

Attempted 175; exact matches 174; price differences 0; held reads 0; stock changes 0; read failures 1.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| NORDICTRACK - S22I STUDIO BIKE (SPIN BIKE) | $2,499.00 (reg $2,599.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | ValueError: no structured offer and no stated price found on the page |

### Costco Canada

Attempted 22; exact matches 22; price differences 0; held reads 0; stock changes 0; read failures 0.

### Fitness Depot Toronto

Attempted 1; exact matches 1; price differences 0; held reads 0; stock changes 0; read failures 0.

### Peloton Canada

Attempted 7; exact matches 5; price differences 0; held reads 0; stock changes 0; read failures 2.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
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
| Rubber Gym Tiles | Matsuru | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $10.99 among the page's 2 variants; 2 variants carry that price; stock change: recorded out_of_stock, page now states in_stock |
| Concept2 RowErg | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,499.00 among the page's 2 variants |
| Aviron Strong Series Rower | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $2,699.00 among the page's 3 variants; 2 variants carry that price |
| Ascend Power Cage 3.0 | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $399.00 among the page's 4 variants |
| Bells of Steel Light Commercial Power Rack | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $839.99 among the page's 2 variants; compare at price differs: recorded $839.99, read not stated |
| NUOBELL 550 Adjustable Dumbbell Set, 2 by 50 lb | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $599.00 among the page's 6 variants; 6 variants carry that price |
| Montreal Weights Adjustable Kettlebell, 10 to 40 lb | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $149.00 among the page's 2 variants; 2 variants carry that price |
| Bells of Steel Adjustable Competition Kettlebell, 12 to 20.5 kg | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $209.99 among the page's 16 variants; 4 variants carry that price; compare at price differs: recorded $209.99, read not stated |
| Montreal Weights Ascend 2.0 Bench | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $199.00 among the page's 3 variants; 3 variants carry that price |
| Bells of Steel Barenaked Power Bar, Bare Steel | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $259.99 among the page's 2 variants; compare at price differs: recorded $259.99, read not stated |
| Bells of Steel Utility Bar, Black Zinc | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $249.99 among the page's 4 variants; compare at price differs: recorded $249.99, read not stated |
| Bells of Steel Dead Bounce All Black Bumper Plates, 260 lb Set | Bells of Steel | HELD READ | read via Shopify .js; record is missing its headline variant marker: the record carries no recorded variants and no headline variant marker; the page sells 5 variants (10 LB (Pair) at $57.99, 15 LB (Pair) at $79.99, 25 LB (Pair) at $109.99, 35 LB (Pair) at $149.99, 45 LB (Pair) at $189.99); none is priced at the recorded $559.99, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |
| Gorila Ox Bumper Plates, 160 lb Package | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $477.00 among the page's 11 variants |
| Bells of Steel Residential Power Rack | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $262.97 among the page's 2 variants |
| Rogue RML-390F Flat Foot Monster Lite Rack | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,247.00 among the page's 4 variants; 2 variants carry that price |
| Concept2 SkiErg | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,167.00 among the page's 3 variants; 2 variants carry that price |
| Bells of Steel Ergo Rubber Hex Dumbbells (Pairs) | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $25.99 among the page's 23 variants; compare at price differs: recorded $25.99, read not stated |
| Montreal Weights Hex Dumbbell Sets With Rack | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $249.99 among the page's 3 variants |
| Orion Rubber Hex Dumbbells | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $5.70 among the page's 29 variants |
| Orion Neoprene Hex Dumbbells | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1.00 among the page's 12 variants |
| Gorila Black Rubber Hex Dumbbell | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $4.65 among the page's 27 variants |
| Gorila YORK Rubber Hex Dumbbells | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $5.50 among the page's 32 variants |
| Gorila Hex Dumbbell Sets | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $866.50 among the page's 2 variants |
| Bells of Steel Powder Coated Kettlebell | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $29.99 among the page's 13 variants |
| Bells of Steel Competition Kettlebell | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $51.99 among the page's 16 variants; compare at price differs: recorded $51.99, read not stated |
| Treadmill Factory Element Vinyl Kettlebell | Treadmill Factory | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $6.95 among the page's 17 variants |
| Northern Fitness Orion Cast Iron Kettlebell | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $14.00 among the page's 21 variants |
| Northern Fitness Orion Competition Cast Iron Kettlebell | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $41.65 among the page's 8 variants |
| Northern Fitness Orion Competition Steel Kettlebell | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $44.00 among the page's 10 variants |
| Gorila Cast Iron Kettlebell | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $57.00 among the page's 11 variants |
| Gorila Rubber Coated Kettlebell | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $149.00 among the page's 5 variants; compare at price differs: recorded $149.00, read not stated |
| Orion Functional Trainer | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,639.00 among the page's 4 variants |
| Orion All-in-One Functional Trainer | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,965.00 among the page's 4 variants |
| REP Fitness Summit All-In-One Trainer with Ares 2.0 | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $7,544.00 among the page's 16 variants; 5 variants carry that price |
| Bells of Steel Cable Tower | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,249.99 among the page's 6 variants; compare at price differs: recorded $1,249.99, read not stated |
| Oblivyon Tower, 3 x 3 Cable Tower | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,699.99 among the page's 5 variants; compare at price differs: recorded $1,699.99, read not stated |
| Bells of Steel Cable Tower Squat Stands | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $2,555.99 among the page's 4 variants; compare at price differs: recorded $2,555.99, read not stated |
| Oblivyon Tower, 3 x 3 Cable Tower Squat Stands | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $3,449.99 among the page's 4 variants; compare at price differs: recorded $3,449.99, read not stated |
| Ascend CT300 Cable Workout Tower | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $349.99 among the page's 3 variants; stock change: recorded out_of_stock, page now states in_stock |
| REP Summit All-In-One with Wall-Mounted Ares 2.0 | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $7,057.00 among the page's 16 variants; 5 variants carry that price |
| Bells of Steel Buzz-Saw Heavy-Duty Adjustable Bench | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $559.99 among the page's 6 variants; compare at price differs: recorded $559.99, read not stated |
| Bells of Steel Converter Bench, Flat Bench | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $399.99 among the page's 2 variants; compare at price differs: recorded $399.99, read not stated |
| Bells of Steel Soft Glute Bench | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $259.99 among the page's 3 variants; compare at price differs: recorded $259.99, read not stated |
| Gorila Venom GHD Attachment | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,449.00 among the page's 3 variants; 3 variants carry that price |
| Rogue Chan Bar, Cerakote | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $603.00 among the page's 2 variants; 2 variants carry that price |
| REP Change Plates, Pair | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $47.00 among the page's 4 variants |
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
| Interlocking Rubber Tiles, 6 mm, Black | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $8.50 among the page's 8 variants; 2 variants carry that price |
| Heavy Duty Rubber Floor Tiles, 8 mm, 6 Pack, Grey | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $129.00 among the page's 2 variants |
| Bells of Steel Basilisk Stack Loaded Leg Extension / Leg Curl | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $2,799.99 among the page's 5 variants; compare at price differs: recorded $2,799.99, read not stated |
| Force USA XCalibur Locking Collars | Force USA Canada | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $159.00 among the page's 3 variants; 3 variants carry that price |
| Gorila Jammer Arms | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,099.00 among the page's 9 variants; 9 variants carry that price |
| Gorila Toro Dip Station | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $219.00 among the page's 3 variants |
| Gorila Sequoias Vertical Plate Storage | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $379.00 among the page's 2 variants |
| Force USA Storage Racks | Force USA Canada | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $319.00 among the page's 2 variants |
| Gorila Venom GHD Storage | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $99.00 among the page's 3 variants |
| Rogue Dog Sled 1.2 | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $459.00 among the page's 5 variants; 2 variants carry that price |
| Torque TANK M1 Push Sled | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $999.00 among the page's 3 variants |
| Bells of Steel 3 in 1 Anti-Slip Wood Plyo Boxes | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $79.99 among the page's 5 variants; compare at price differs: recorded $79.99, read not stated |
| 3-in-1 Soft Plyo Boxes | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $172.00 among the page's 3 variants |
| COREFX Medicine Ball | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $55.00 among the page's 6 variants; compare at price differs: recorded not stated, read $55.00 |
| Bells of Steel Mighty Grip Medicine Balls | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $11.97 among the page's 10 variants |
| Bells of Steel Triple Stitched Medicine Balls | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $59.99 among the page's 10 variants |
| REP Fitness Slam Balls | Northern Fitness | HELD READ | read via Shopify .js; record is missing its headline variant marker: the record carries 12 recorded variants, none of them marked as the headline variant; the page sells 12 variants (5 LB at $33.00, 10 LB at $47.00, 15 LB at $53.00, 20 LB at $60.00, 25 LB at $66.00, 30 LB at $73.00, 35 LB at $80.00, 40 LB at $93.00, 45 LB at $99.00, 50 LB at $132.00, 60 LB at $152.00, 70 LB at $159.00); none is priced at the recorded $34.00, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |
| Bells of Steel Slam Balls | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $24.99 among the page's 10 variants |
| Rogue Echo Slam Balls | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $61.50 among the page's 9 variants |
| Rogue Sandbags | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $117.00 among the page's 5 variants; 2 variants carry that price |
| Rogue 3-in-1 Sandbag | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $281.00 among the page's 4 variants; 2 variants carry that price |
| Rogue Jerry Can Sandbags (JC-100S) | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $131.00 among the page's 3 variants; 2 variants carry that price |
| Centr x Hyrox Competition Sandbag | Treadmill Factory | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $166.00 among the page's 3 variants |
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
| Phoenix 2-in-1 Training Cage | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $3,499.99 among the page's 63 variants; 36 variants carry that price |
| Phoenix 3-in-1 Smith Training Cage | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $3,999.99 among the page's 63 variants; 33 variants carry that price |
| Phoenix Pro 3-in-1 Smith Training Cage | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $5,499.99 among the page's 63 variants; 33 variants carry that price |
| Ultimate 3x3 Cage with Pulley System | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,899.99 among the page's 2 variants; 2 variants carry that price |
| Extra weight stack | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $379.99 among the page's 2 variants |
| Lion Fitness Ankle Straps | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $14.99 among the page's 6 variants; 6 variants carry that price |
| Lion Fitness Slam Ball | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $17.49 among the page's 13 variants |
| Lion Fitness Wall Ball | Lion Fitness | MATCH | read via Shopify .json; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $37.49 among the page's 10 variants |
| Phoenix - 3-Tier Round Dumbbell Rack– 10 Pairs | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $899.99 among the page's 21 variants; 11 variants carry that price |
| Phoenix - 3-Tier Round Dumbbell Rack– 20 Pairs | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,799.99 among the page's 21 variants; 11 variants carry that price |
| Adjustable Weighted Vest | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $49.99 among the page's 3 variants |
| Hexagonal Rubber Dumbbells (Sold individually and in pairs) | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $12.50 among the page's 35 variants |
| Lion Fitness Neoprene Dumbbells | Lion Fitness | MATCH | read via Shopify .json; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $7.99 among the page's 11 variants |
| Set: Round Dumbbells 5 to 30 lbs with Rack of your Choice | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $499.99 among the page's 2 variants; 2 variants carry that price |
| Adjustable Kettlebell – 20lb & 40lb | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $114.99 among the page's 2 variants |
| Gorila Camo Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $999.00 among the page's 72 variants; 2 variants carry that price |
| Gorila HR90 Half Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,799.00 among the page's 54 variants; 6 variants carry that price |
| Gorila S15 Sheep Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $549.00 among the page's 3 variants |
| Gorila SP3+ Power Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,599.00 among the page's 72 variants; 8 variants carry that price |
| Gorila SP3B Power Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,849.00 among the page's 72 variants; 8 variants carry that price |
| Gorila J72 Squat Stand | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $799.00 among the page's 9 variants |
| Gorila Silverback Wallmounts | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,249.00 among the page's 108 variants; 2 variants carry that price; compare at price differs: recorded $999.00, read not stated |
| Gorila SP3R Power Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $2,799.00 among the page's 80 variants; 8 variants carry that price |
| Gorila Bamboo Squat Stand | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $719.00 among the page's 9 variants; 9 variants carry that price |
| Gorila Silverback Rig | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,599.00 among the page's 108 variants; 2 variants carry that price; compare at price differs: recorded $1,349.00, read not stated |
| Gorila SP3 Power Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,549.00 among the page's 72 variants; 8 variants carry that price |
| Gorila J90 Squat Stand | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $899.00 among the page's 9 variants |
| Gorila AX35 PRO Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,198.00 among the page's 32 variants |
| Gorila AX16 PRO Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,058.00 among the page's 32 variants |
| Gorila AF35 PRO Fold Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,749.00 among the page's 32 variants; 16 variants carry that price |
| Gorila AF35 Fold Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,495.00 among the page's 10 variants; 5 variants carry that price |
| Gorila AF16 Fold Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,279.00 among the page's 32 variants |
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
| Force USA Rubber Hex Dumbbell Sets | Force USA Canada | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $999.00 among the page's 3 variants; stock change: recorded out_of_stock, page now states in_stock |
| Force USA Rubber Hex Dumbbell Sets + Racks | Force USA Canada | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,099.00 among the page's 3 variants |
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
| REP Fitness Urethane Dumbbell Sets | Northern Fitness | HELD READ | read via Shopify .js; record is missing its headline variant marker: the record carries 4 recorded variants, none of them marked as the headline variant; the page sells 4 variants (5-50 LB Set at $2,109.00, 55-75 LB Set at $2,504.00, 80-100 LB Set at $3,295.00, 5-100 LB Set at $7,512.00); none is priced at the recorded $2,111.00, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |
| NÜOBELL Adjustable Dumbbells | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $699.99 among the page's 14 variants; 7 variants carry that price; compare at price differs: recorded $699.99, read not stated |
| PowerBlock Elite USA EXP | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $200.00 among the page's 3 variants |
| Rogue Urethane Dumbbells | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $75.00 among the page's 35 variants |
| NÜOBELL-S Adjustable Dumbbells | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $678.97 among the page's 8 variants; 2 variants carry that price; stock change: recorded in_stock, page now states out_of_stock |
| Urethane Dumbbells | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,999.99 among the page's 3 variants; compare at price differs: recorded $1,999.99, read not stated |
| Ergo Rubber Hex Dumbbells | Bells of Steel | HELD READ | read via Shopify .js; record is missing its headline variant marker: the record carries 3 recorded variants, none of them marked as the headline variant; the page sells 23 variants (5 LB (Pair) at $25.99, 7.5 LB (Pair) at $35.99, 10 LB (Pair) at $41.99, 12.5 LB (Pair) at $50.99, 15 LB (Pair) at $61.99, 17.5 LB (Pair) at $71.99, 20 LB (Pair) at $81.99, 25 LB (Pair) at $107.99, 30 LB (Pair) at $127.99, 35 LB (Pair) at $149.99, 40 LB (Pair) at $163.99, 45 LB (Pair) at $185.99, 50 LB (Pair) at $205.99, 55 LB (Pair) at $225.99, 60 LB | 27 KG (Pair) at $247.99, 65 LB | 30 KG (Pair) at $267.99, 70 LB | 32 KG (Pair) at $287.99, 75 LB |  34 KG (Pair) at $309.99, 80 LB | 36 KG (Pair) at $329.99, 85 LB | 39 KG (Pair) at $349.99, 90 LB | 41 KG (Pair) at $369.99, 95 LB | 43 KG (Pair) at $391.99, 100 LB (Pair) at $411.99); none is priced at the recorded $1,080.99, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |
| Straight Handle Rubber Hex Dumbbell Sets | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,080.99 among the page's 2 variants; compare at price differs: recorded $1,080.99, read not stated |
| AD80 Adjustable Dumbbell Set (Snode) | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $678.50 among the page's 2 variants |
| AD80 Adjustable Dumbbell + Stand Bundle (Snode) | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $889.00 among the page's 2 variants |
| Adjustable Dumbbell Set + Elite FID 2.0 Bench Bundle (NÜOBELL) | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $889.00 among the page's 12 variants; 6 variants carry that price |
| Elite EXP Adjustable Dumbbell Set (PowerBlock) | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $431.00 among the page's 3 variants |
| EXP Adjustable Dumbbell Set (PowerBlock) | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $399.00 among the page's 3 variants |
| Hex Dumbbell Sets (REP Fitness) | Northern Fitness | HELD READ | read via Shopify .js; record is missing its headline variant marker: the record carries 4 recorded variants, none of them marked as the headline variant; the page sells 4 variants (5-50 LB Set at $1,450.00, 55-75 LB Set at $1,714.00, 80-100 LB Set at $2,175.00, 5-100 LB Set at $4,877.00); none is priced at the recorded $1,452.00, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |
| Knurled Grip Pro 100 EXP Dumbbell Set (PowerBlock) | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $548.00 among the page's 4 variants |
| Pro 100 EXP Adjustable Dumbbells | 5-100lb Full Set (PowerBlock) | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,232.00 among the page's 2 variants; 2 variants carry that price |
| Pro 100 EXP Dumbbell Set (PowerBlock) | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $548.00 among the page's 4 variants |
| QuickDraw Adjustable Dumbbells (REP Fitness) | Northern Fitness | HELD READ | read via Shopify .js; record is missing its headline variant marker: the record carries 4 recorded variants, none of them marked as the headline variant; the page sells 4 variants (30 LB Pair at $463.00, 40 LB Pair at $568.00, 50 LB Pair at $674.00, 60 LB Pair at $779.00); none is priced at the recorded $464.00, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |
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
| Northern Lights Olympic Bumper Plate Competition | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $41.32 among the page's 3 variants |
| Northern Lights Regular Cast Iron Weight Plate | choice of 5 to 50 LB | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $3.75 among the page's 5 variants |
| Northern Lights Fixed Urethane Dumbbell | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $14.50 among the page's 21 variants |
| Commercial Cast Iron Kettlebells Covered in Rubber | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $13.99 among the page's 10 variants |
| Northern Lights Covered Battle Rope | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $89.99 among the page's 4 variants |
| Element Fitness - Medicine Ball | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $29.99 among the page's 11 variants |
| XM Fitness Commercial Weighted Vest | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $129.00 among the page's 3 variants |
| HyperWear Sandbell, Empty | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $4.99 among the page's 12 variants; 12 variants carry that price |
| GYM HAMMER (Sledge) | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $39.99 among the page's 2 variants |
| XM Fitness Steel Club | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $24.99 among the page's 7 variants |
| Element Fitness Hand Grip | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $14.99 among the page's 6 variants; 6 variants carry that price |
| Weighted Training Bags with Premium Sandbags | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $79.99 among the page's 3 variants |
| Slam Ball choice between 60lb and 150lb | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $139.99 among the page's 6 variants |
| XM FITNESS SLAM BALL | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $110.99 among the page's 6 variants |
| Roll-Out Mats | Matsuru | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $8.49 among the page's 54 variants; 23 variants carry that price |
| Home Roll-Out Mats Pro - 12' x 12' | Matsuru | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,299.00 among the page's 8 variants; 4 variants carry that price |
| Home Roll-Out Mats - 10' x 10' | Matsuru | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $699.00 among the page's 16 variants; 8 variants carry that price |
| "Hybrid" Roll-Out Mat | Matsuru | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $149.00 among the page's 2 variants |
| Wall Mats | Matsuru | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $109.99 among the page's 8 variants; 4 variants carry that price |
| Roll-Out Wall Mat | Matsuru | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $7.99 among the page's 15 variants; 5 variants carry that price |
| "Hybrid" Wall Panel | Matsuru | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $149.99 among the page's 2 variants |
| Tatami Mats | Matsuru | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $209.00 among the page's 6 variants; 6 variants carry that price |
| Tatami Mats - 1 m x 1 m | Matsuru | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $99.99 among the page's 6 variants; 6 variants carry that price |
| Smooth Mats - 1 m x 1 m | Matsuru | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $99.99 among the page's 5 variants; 5 variants carry that price |

## Validation gates (observe only, blocking nothing)

- PASS: Gate 1: the live reference record parses. the published catalogue at https://canadahomegym.ca/ parsed cleanly; 2136 records loaded.
- FAIL: Gate 2: the public product count in the live reference matches the count the run processed. live reference holds 2136 public products; this run processed 2031 of them; 105 not processed.
  - Dotmar Fitness: 31 products
  - Irwin Fitness: 74 products
- PASS: Gate 3: every public product carries a recorded price or an explicit out of stock state from a dated check. 2136 of 2136 public products satisfy the gate.

## Dry run alert

An alert would be sent for this run. Its exact text follows. It was NOT sent.

```
To: hancventures@gmail.com
Subject: Canada Home Gym Price Watch checker alert, 2026-12-19: validation gate or store read failure

The standalone price checker run finished with problems that need attention. In live operation this run would publish nothing and the last good catalogue would stay live.

FAILED GATE: Gate 2: the public product count in the live reference matches the count the run processed
live reference holds 2136 public products; this run processed 2031 of them; 105 not processed.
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

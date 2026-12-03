# Checker run report

Run at (UTC): 2026-12-03T13:40:34.047429+00:00
Mode: full run, all stores with a reader (10 Shopify, 6 structured, Peloton, Rogue); COMPARE MODE: the reference record is the live published catalogue at https://canadahomegym.ca/, not the local data file. OBSERVE ONLY: no prices changed, data file untouched, nothing published, no email sent.
Products checked: 2033
Summary: DIFFERENCE 4, HELD READ 6, MATCH 1430, READ FAILURE 593

## Per store results

### Bells of Steel

Attempted 118; exact matches 115; price differences 0; held reads 3; stock changes 1; read failures 0.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Bells of Steel Dead Bounce All Black Bumper Plates, 260 lb Set | $447.99 (reg $559.99, stock as_stated) | not stated (reg not stated, stock None) | HELD READ | read via Shopify .js; record is missing its headline variant marker: the record carries no recorded variants and no headline variant marker; the page sells 5 variants (10 LB (Pair) at $45.99, 15 LB (Pair) at $63.99, 25 LB (Pair) at $87.99, 35 LB (Pair) at $119.99, 45 LB (Pair) at $149.99); none is priced at the recorded $447.99, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |
| Ergo Rubber Hex Dumbbells | $944.99 (reg $1,080.99, stock in_stock) | not stated (reg not stated, stock None) | HELD READ | read via Shopify .js; record is missing its headline variant marker: the record carries 3 recorded variants, none of them marked as the headline variant; the page sells 23 variants (5 LB (Pair) at $20.99, 7.5 LB (Pair) at $35.99, 10 LB (Pair) at $34.99, 12.5 LB (Pair) at $50.99, 15 LB (Pair) at $54.99, 17.5 LB (Pair) at $63.99, 20 LB (Pair) at $81.99, 25 LB (Pair) at $107.99, 30 LB (Pair) at $127.99, 35 LB (Pair) at $149.99, 40 LB (Pair) at $163.99, 45 LB (Pair) at $154.99, 50 LB (Pair) at $205.99, 55 LB (Pair) at $225.99, 60 LB | 27 KG (Pair) at $247.99, 65 LB | 30 KG (Pair) at $267.99, 70 LB | 32 KG (Pair) at $287.99, 75 LB |  34 KG (Pair) at $309.99, 80 LB | 36 KG (Pair) at $209.99, 85 LB | 39 KG (Pair) at $349.99, 90 LB | 41 KG (Pair) at $369.99, 95 LB | 43 KG (Pair) at $391.99, 100 LB (Pair) at $411.99); none is priced at the recorded $944.99, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |
| Functional Trainer Cable Tower | $1,699.99 (reg $3,199.99, stock in_stock) | $1,699.99 (reg not stated, stock out_of_stock) | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,699.99 among the page's 5 variants; compare at price differs: recorded $3,199.99, read not stated; stock change: recorded in_stock, page now states out_of_stock |
| Fitness Sandbag Sets | $188.99 (reg $269.99, stock in_stock) | not stated (reg not stated, stock None) | HELD READ | read via Shopify .js; record is missing its headline variant marker: the record carries 3 recorded variants, none of them marked as the headline variant; the page sells 8 variants (50 LB | 23 KG at $39.99, 100 LB | 45 KG at $44.99, 150 LB | 68 KG at $51.99, 200 LB | 91 KG at $58.99, 250 LB | 113 KG at $57.99, 300 LB | 136 KG at $64.99, 350 LB | 159 KG at $70.99, 400 LB | 181 KG at $77.99); none is priced at the recorded $188.99, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |

### Montreal Weights

Attempted 102; exact matches 95; price differences 0; held reads 0; stock changes 5; read failures 7.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Pulley Attachment for Ascend Power Cage 3.0 | $199.00 (reg not stated, stock in_stock) | $199.00 (reg not stated, stock out_of_stock) | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $199.00 among the page's 2 variants; 2 variants carry that price; stock change: recorded in_stock, page now states out_of_stock |
| Preacher Curl Bench Attachment for Heavy Duty Bench 2.0 | $149.99 (reg $175.00, stock out_of_stock) | $149.99 (reg $175.00, stock in_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded out_of_stock, page now states in_stock |
| Olympic Barbell | $179.00 (reg $249.00, stock in_stock) | $179.00 (reg $249.00, stock out_of_stock) | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $179.00 among the page's 2 variants; 2 variants carry that price; stock change: recorded in_stock, page now states out_of_stock |
| Bundle: Ascend 3-in-1 Adjustable Dumbbells (7 to 52.5 lb) & Bench | $549.00 (reg $800.00, stock in_stock) | $549.00 (reg $800.00, stock out_of_stock) | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $549.00 among the page's 3 variants; 2 variants carry that price; stock change: recorded in_stock, page now states out_of_stock |
| Ascend X3 | Premium Foldable Treadmill | $1,349.00 (reg $1,599.00, stock in_stock) | $1,349.00 (reg $1,599.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Treadmill Mat | $79.99 (reg $59.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Resistance Bands | $24.00 (reg $35.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Fabric Resistance Loop Bands - Set of 3 | $9.99 (reg $19.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| High Speed Jump Rope | $19.99 (reg $29.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Foam Roller - Black | $25.00 (reg $30.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Handheld Percussion Massager | $124.99 (reg $199.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| S2 Heart Rate Monitor Chest Strap | $49.99 (reg $59.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |

### Gorila Fitness

Attempted 62; exact matches 62; price differences 0; held reads 0; stock changes 3; read failures 0.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Gorila Ox Bumper Plates, 160 lb Package | $477.00 (reg not stated, stock in_stock) | $477.00 (reg not stated, stock out_of_stock) | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $477.00 among the page's 11 variants; stock change: recorded in_stock, page now states out_of_stock |
| Gorila Hex Dumbbell Sets | $866.50 (reg not stated, stock in_stock) | $866.50 (reg not stated, stock out_of_stock) | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $866.50 among the page's 2 variants; stock change: recorded in_stock, page now states out_of_stock |
| Gorila Cast Iron Kettlebell | $57.00 (reg not stated, stock in_stock) | $57.00 (reg not stated, stock out_of_stock) | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $57.00 among the page's 11 variants; stock change: recorded in_stock, page now states out_of_stock |

### Northern Fitness

Attempted 107; exact matches 106; price differences 0; held reads 0; stock changes 0; read failures 1.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| COREFX Slam Ball | $28.79 (reg $34.99, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 404 from the retailer's site |

### Treadmill Factory

Attempted 241; exact matches 210; price differences 2; held reads 2; stock changes 7; read failures 27.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Element Fitness Virgin Rubber Hex Dumbbells | $3.87 (reg not stated, stock in_stock) | $12.90 (reg $30.00, stock None) | DIFFERENCE | read via Shopify .js; the record carries no headline variant marker; the recorded page sells a single variant read at $12.90, which matches the recorded variant '10 lb' at $12.90; the headline price is a computed entry price, not a read price |
| Weider Cast Iron Hex Dumbbell | $17.50 (reg $35.00, stock as_stated) | $24.15 (reg not stated, stock in_stock) | DIFFERENCE | read via page fallback (page JSON-LD offer); .js and .json failed: ['HTTP Error 404: Not Found', 'Shopify JSON carried no variants']; the page sells a single variant; the record carries no headline variant marker; price rise of $6.65 (38.0 percent) since the last recorded check; compare at price differs: recorded $35.00, read not stated |
| Weider Urethane Dumbbell | $5.00 (reg $10.00, stock in_stock) | $24.15 (reg not stated, stock in_stock) | HELD READ | read via page fallback (page JSON-LD offer); .js and .json failed: ['HTTP Error 404: Not Found', 'Shopify JSON carried no variants']; the page sells a single variant; the record carries no headline variant marker; read is 383.0 percent away from the recorded price, at or over the 40 percent hold line; reported, not treated as a price; compare at price differs: recorded $10.00, read not stated |
| Treadmill Factory XM Cast Iron Kettlebell | $16.00 (reg not stated, stock in_stock) | $64.00 (reg not stated, stock out_of_stock) | HELD READ | read via page fallback (page JSON-LD offer); .js and .json failed: ['HTTP Error 404: Not Found', 'Shopify JSON carried no variants']; the page sells a single variant; the record carries no headline variant marker; read is 300.0 percent away from the recorded price, at or over the 40 percent hold line; reported, not treated as a price; stock change: recorded in_stock, page now states out_of_stock |
| XM Competition X Series Power Rope | $199.00 (reg $299.00, stock in_stock) | $199.00 (reg $299.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Element Fitness 9538 Hip Thrust MERCURY BLACK 235lbs | $2,999.00 (reg $4,999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Chromium 713 Squat | $4,499.00 (reg $6,499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Vision Fitness Leg Extension / Leg Curl S711 | $3,999.00 (reg $5,999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| IRONAX XC — VLP Vertical Leg Press | $999.00 (reg $1,799.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element 9508 Abductor / Adductor MERCURY BLACK | $3,999.00 (reg $5,499.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Pro Club Line Leg Press SLP500G-2 | $3,799.00 (reg $4,748.75, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness 7055 Belt Squat IRON BLACK | $2,299.00 (reg $3,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness 9539 Seated Leg Press / Hack Squat MERCURY BLACK 295lbs | $4,699.00 (reg $5,999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Vision Fitness Leg Press PL70 | $3,999.00 (reg $4,999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness BLACK IRON Calf Raise 7032 | $2,099.00 (reg $2,699.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Vision Fitness PL80 Standing Hack Squat (Keystone VST700-PL80) | $4,999.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Vision Fitness Keystone PL70 Leg Press | $3,999.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Vision Fitness Keystone PL71 Leg Extension | $2,499.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element CARBON BLACK 9016 Inner / Outer Thigh 170lbs with Dark Shroud | $1,999.00 (reg $2,499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element CARBON BLACK 9019 Leg Extension / Leg Curl 250lbs with Dark Shroud | $2,199.00 (reg $2,699.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness BLACK IRON Standing Squat 7034 | $2,499.00 (reg $2,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| IRONAX XFW GHB Glute and Ham Bench | $1,299.00 (reg $1,699.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness 9526 Glute IRON Silver Frame | $2,297.00 (reg $4,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness 9505 Leg Extension MERCURY BLACK 295lbs | $3,999.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Vision Fitness Hip Abductor / Adductor S74 | $3,999.00 (reg $5,999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness BLACK IRON 45° Leg Press 7020 | $4,999.00 (reg $5,499.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Body-Solid Leverage Horizontal Leg Press LVLP | $4,599.00 (reg $5,748.75, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element MERCURY 9526 Glute | $3,999.00 (reg $5,999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| EL 9510 Leg Press / Calf Mercury 295lbs Black | $5,199.00 (reg $5,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Body Solid S2IOT-1 Series II Inner & Outer Thigh | $3,599.00 (reg $4,498.75, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element MERCURY 9508 Abductor and Adductor | $3,999.00 (reg $4,999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element IRON 7021 Hack Squat Plate Loaded | $3,699.00 (reg $5,199.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Nike Wolf Grey Dumbbell & Kettlebell Set with Rack | $1,899.00 (reg not stated, stock in_stock) | $1,899.00 (reg $27.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; compare at price differs: recorded not stated, read $27.00; stock change: recorded in_stock, page now states out_of_stock |
| Nike Wolf Grey Dumbbell 5-50lbs Set with Rack | $1,899.00 (reg not stated, stock in_stock) | $1,899.00 (reg $27.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; compare at price differs: recorded not stated, read $27.00; stock change: recorded in_stock, page now states out_of_stock |
| Nike Wolf Grey Dumbbell 5-25lbs Set with Rack | $629.00 (reg not stated, stock in_stock) | $629.00 (reg $27.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; compare at price differs: recorded not stated, read $27.00; stock change: recorded in_stock, page now states out_of_stock |
| Mega Fitness Rubber Hex Dumbbells Set 5-50lbs with Stand | $649.00 (reg $1,299.00, stock in_stock) | $649.00 (reg $1,299.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| NUOBELL 580 Adjustable Dumbbell Pair | $789.00 (reg $999.00, stock out_of_stock) | $789.00 (reg $999.00, stock in_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded out_of_stock, page now states in_stock |

### Force USA Canada

Attempted 25; exact matches 20; price differences 0; held reads 0; stock changes 1; read failures 5.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Force USA G4 All-In-One Trainer | $2,499.00 (reg $3,999.00, stock in_stock) | $2,499.00 (reg $3,999.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Gunner Barbell | $329.00 (reg $369.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 301 from the retailer's site |
| Olympic Barbell | $169.00 (reg $329.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 404 from the retailer's site |
| Force USA MyRack Weight Plate Holders | $67.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 404 from the retailer's site |
| Force USA Olympic Quick Lock Collars | $34.99 (reg $44.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 404 from the retailer's site |
| Force USA MyRack Folding Power Rack | $549.00 (reg $899.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 404 from the retailer's site |

### Altas Strength

Attempted 43; exact matches 42; price differences 0; held reads 0; stock changes 0; read failures 1.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| AL-D01 Adjustable Dumbbell 70lb | $234.00 (reg $275.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 404 from the retailer's site |

### Lion Fitness

Attempted 212; exact matches 164; price differences 0; held reads 0; stock changes 0; read failures 48.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Straight Bar 5 Feet (1 Inch) | $39.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 404 from the retailer's site |
| Straight Bar 6 Feet (1 Inch) | $49.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 404 from the retailer's site |
| J-Hook for Supreme Premium Cage | $99.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Phoenix 2-in-1 Training Cage | $3,499.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Phoenix 3-in-1 Smith Training Cage | $3,999.99 (reg $6,499.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Phoenix Pro 3-in-1 Smith Training Cage | $5,499.99 (reg $7,499.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Power rack Weight training cage with high and low pulley and accessories | $774.99 (reg $999.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Squat Rack 3x3 with Safety Arms | $499.99 (reg $599.99, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Ultimate 3x3 Cage with Pulley System | $1,899.99 (reg $1,899.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| 10 Piece Commercial Level Pulley Accessory Set | $289.99 (reg $359.90, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Abductor / Adductor – Kobra Series | $1,749.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Adductors / Abductors – Kobra Series | $1,249.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Aluminum drive handles for cable machines | $29.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Assisted Dip / Pull-Up – Kobra Series | $1,749.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Seal Row Bench – Kobra Series | $1,249.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Biceps Curl / Triceps Extension – Kobra Series | $999.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Cable Machine Pulley Lat Pull down | $299.99 (reg $399.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Chest Press – Kobra Series | $1,499.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Compact Functional Training Station, Dual Pulley Cable Machine | $999.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Incline Chest Press – Kobra Series | $1,249.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Lat Pulldown & Low Row – Kobra Series | $1,999.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Multi Push Press – Kobra Series | $1,749.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Multistation 4 in 1 – Kobra Series | $5,999.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Triceps Press – Kobra Series | $999.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Seated Shoulder Press – Kobra Series | $1,249.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Shoulder Press – Kobra Series | $1,499.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Multifunction Station 5-in-1 Cable Crossover - Kobra Series | $6,499.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Multifunction Station 8-in-1 Cable Crossover - Kobra Series | $11,999.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Lateral Raise / Adjustable Pec Fly – Kobra Series | $1,999.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Lion Fitness Spinning Bike | $749.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Matrix Lifestyle Climbmill | $5,999.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| 2 Tier Dumbbell Rack | $114.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Adjustable Dumbbell Rack (Black) | $149.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Chest 3x3 Phoenix Accessory | $449.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Deadlift Drop Pads Premium Lion Fitness | $149.99 (reg $199.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Lion Adjustable Dumbbell Rack | $224.99 (reg $199.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Phoenix - 3-Tier Round Dumbbell Rack – 15 Pairs | $1,499.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Phoenix J-Cups Roller | $189.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Set of 5 Resistance Bands (Elastic Bands) | $14.99 (reg $19.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Suspension Training Kit – Premium Version | $59.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Adjustable Weighted Vest | $49.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Belt Squat – Kobra Series | $1,999.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Hip Thrust – Kobra Series | $1,249.99 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Leg Extension / Leg Curl – Kobra Series | $1,249.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Phoenix Seating Module with Leg Support | $199.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Set of 2 Adjustable Dumbbells (5 to 52.5lb) | $249.99 (reg $499.99, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Set: 5-30lb Dumbbells with Rack | $301.89 (reg $377.49, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| The Duo: 5-30LB with Rack and Compact Folding Bench | $451.88 (reg $527.48, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |

### Matsuru

Attempted 16; exact matches 16; price differences 0; held reads 0; stock changes 0; read failures 0.

### Fitness Depot Plus

Attempted 706; exact matches 437; price differences 0; held reads 0; stock changes 19; read failures 269.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Inspire Fitness FT1 Functional Trainer Black | $2,500.00 (reg $2,745.60, stock in_stock) | $2,500.00 (reg $2,745.60, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Inspire Fitness Smith Cage System | $4,545.60 (reg not stated, stock in_stock) | $4,545.60 (reg not stated, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Altas Strength AL-3073 | $2,150.00 (reg not stated, stock in_stock) | $2,150.00 (reg $2,150.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; compare at price differs: recorded not stated, read $2,150.00; stock change: recorded in_stock, page now states out_of_stock |
| ELEMENT FITNESS 5 - 50 URETHANE DUMBELL SET | $1,650.00 (reg $2,200.00, stock in_stock) | $1,650.00 (reg $2,200.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| PowerBlock Pro 100 Exp, 5-100 lb Complete Set | $1,598.40 (reg not stated, stock in_stock) | $1,598.40 (reg not stated, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| PowerBlock Sport EXP Stage I Kit, 5-50 lbs, PAIR | $537.70 (reg not stated, stock in_stock) | $537.70 (reg not stated, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| PowerBlock Sport 3-24 lbs | $181.82 (reg $363.64, stock in_stock) | $181.82 (reg $363.64, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Addict Fitness Machine For Abs AND Raised Knees/Dips | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Hip Thrust V1 | $899.00 (reg $3,399.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Hip Thrust V2 | $2,000.00 (reg $3,399.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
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
| Addict fitness Free Weight Plate Loaded Squat Gym | $2,500.00 (reg $3,299.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Incline Lever Row | $2,500.00 (reg $2,799.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Hack Squat | $2,500.00 (reg $3,999.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict Fitness Plate Loaded X Pull Down | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Seated Leg Curl | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Decline Chest Press | $2,500.00 (reg $3,349.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Adductor | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Abductor Machine | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Standing Plate Loaded Shoulder Press | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict Fitness Standing Calf Training Machine with Plate Loading | $2,500.00 (reg $3,399.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Lateral Arm Lifting Trainer | $2,500.00 (reg $3,299.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Hip Builder | $2,500.00 (reg $3,999.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Tibia Dorsi | $2,500.00 (reg $2,549.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Iso-Lateral Leg Press | $2,500.00 (reg $3,999.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded D.Y ROW | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict Fitness Wide Chest Press with Free Weight Loading | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Decline Chest Press Plate Loaded | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict Fitness Super Incline Chest Press Plate Loaded | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Leg Curl | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Row Plate Loaded | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict Fitness Plate Loaded Low Row | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Plate Loaded Shoulder Press | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Seated/Standing Shrug Plate loaded | $2,500.00 (reg $3,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Leg Press Machine | $2,750.00 (reg $5,299.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Home Gym Equipment Rome Chair Al-3037 | $385.00 (reg $385.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| ATOP Glute and Hamstring Developer Bench (GHD) | $499.88 (reg $1,250.00, stock in_stock) | $499.88 (reg $1,250.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Altas Strength Compact Leg Sled Machine AL-6007 | $999.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict Fitness Elite Leg Press | $1,299.00 (reg $1,499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| ABMAT - DUMBBELL PADS | $19.99 (reg $23.99, stock in_stock) | $19.99 (reg $23.99, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| ABMAT - ZERCHER PAD | $99.00 (reg $119.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Commercial Multi-Style Rowing Attachment | $79.88 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| YORK® Power Grip Handle Accessories | $62.79 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 44: ordinal not in range(128) |
| Add On, Weight for Weight Stack, 5 lb | $22.99 (reg $29.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict fitness Super FID weight bench with Attachment | $800.00 (reg not stated, stock in_stock) | $800.00 (reg not stated, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Adjustable Dumbbell Rack | $104.99 (reg $119.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Al-3018 weight bench with leg curl, leg extension and preacher curl attachment | $520.00 (reg $799.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Altas AL-4006 Adjustable Weight Bench | $279.00 (reg $279.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Jasmine Fitness Stability Ball Stacking Ring | $14.99 (reg $39.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| ATOP Sports BC03 Flat Incline Bench | $375.00 (reg not stated, stock in_stock) | $375.00 (reg not stated, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| ATOP Sports GPR02 Power Rack | $719.86 (reg $1,000.00, stock in_stock) | $719.86 (reg $1,000.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| ATOP Sports PR1100 power rack | $381.82 (reg $499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| ATOP Sports PR19 Power rack | $360.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Neoprene Padded Ankle Strap | $14.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Home Gym Al-4005 Adjustable Training Bench | $539.00 (reg $599.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| IRONAX XFB1 Flat Bench | $199.99 (reg $220.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Barbell Pad | $19.99 (reg $24.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Barbell pad, Manta Ray Neck Protector for Barbells - Soft Red | $14.88 (reg $24.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| RACKABLE EZ CURL BAR XM GOLD | $229.00 (reg $329.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| REGULAR CURL BAR WITH CLAMP COLLARS | $39.99 (reg $69.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Regular Chrome E-Z Curl Bar | $32.88 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Regular Threaded Chrome E-Z Curl Bar | $32.88 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Olympic Super E-Z Curl Bar | $79.99 (reg $99.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| TRAP BAR XM FITNESS GOLD SERIES | $399.00 (reg $549.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Olympic Safety Squat Bar | $199.00 (reg $299.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Regular Chrome Triceps Bar | $55.88 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Triceps Bar - Chrome | $98.88 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Straight Bar Attachment - Double Hook | $69.99 (reg $99.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Urethane Fixed Bar with Northern Lights NL Logo | $57.70 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| 66 in Olympic Hex Bar | $269.00 (reg $349.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Commercial Lat Bar | $62.36 (reg $92.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Fitness 24K Olympic Bar Bar with a capacity of 2000 lbs | $349.00 (reg $499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Aluminum Olympic Bar – 72", 15LB | $127.27 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Black Cerakote Olympic Bar - 86,5", 28 mm, 44LB - 1500LB | $194.99 (reg $249.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Hard Chrome Olympic Bar - 86", 28 mm, bearing - 2 000 lb rating | $299.88 (reg $400.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Bar - 79", 25 mm, 35LB - Bearing | $400.00 (reg $425.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Bar - 86", 32 mm, 44LB - 700LB | $164.99 (reg $199.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| YORK® Premium Olympic Bar 5′ in Black Oxide |  500 lbs capacity | $126.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 27: ordinal not in range(128) |
| YORK® Premium Olympic Bar 7′ in Black Oxide – 30 mm | 1500 lbs capacity | $261.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 27: ordinal not in range(128) |
| Northern Lights Regular Bar 60" | $41.99 (reg $65.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Regular Solid Chrome Standard Bar 7' (84 inches) | $89.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS Black Steel Cambered Swiss Bar | $129.00 (reg $249.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Swiss Bar - Black | $199.88 (reg $265.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Solid Super Curl Bar 2" | $79.99 (reg $99.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| YORK® Bar 6′  in Black Oxide | 600 lbs capacity | $143.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 27: ordinal not in range(128) |
| XM Fitness Chalk Box | $269.00 (reg $299.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| bumper plate rack and Olympic weights XM FITNESS | $299.00 (reg $349.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Bundle Musculaires Altas AL-6008 | $1,499.00 (reg $1,650.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Aerobic Step Cart | $249.00 (reg $299.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Spring Collar (price per collar) | $9.99 (reg $19.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Regular Spring Collar 1 " (Price per collar) | $4.99 (reg $8.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Standard Spring Collars 1" - Chrome Pair | $9.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Competition Bar - Stainless Steel | $425.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Pro-89 Leather Triceps Rope | $39.99 (reg $79.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict Fitness Knee Pad for Squat Rack and Smith Machine | $140.00 (reg $262.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS LIQUID GYM CHALK | $19.99 (reg $34.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Pure Quality Gym Chalk - 1 lb Box | $19.99 (reg $24.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| IRONAX XHR Half Rack | $659.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| EL Commercial Barbell V2 120lbs | $99.00 (reg $300.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Kettlebell Rack - E-500-859KR | $329.00 (reg $399.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Preacher Curl Bench | $494.01 (reg $799.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Cardio Pump Set | $129.00 (reg $199.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Home Gym Equipment Squat Rack Al-6008 | $970.91 (reg $1,499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| FAT GRIPZ EXTREME | $44.99 (reg $89.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Chrome Threaded Barbell 60" (without collars) | $35.86 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Chrome Threaded Barbell 72" (without collars) | $53.99 (reg $69.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Inspire Fitness FT1 FID Bench | $214.00 (reg $427.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Inspire Fitness Squat Rack with Safety Spotters | $999.99 (reg $1,499.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| IRONAX XPX POWER RACK | $699.99 (reg $1,299.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS Landmine Attachment | $59.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Fitness Commercial Landmine for 2" plates | $54.99 (reg $79.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Light-Commercial Equipment Multi-Functional Bench AL-3039 | $469.00 (reg $499.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Seated Calf Machine | Longueuil Demonstrator | $381.82 (reg $449.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Solid Lat Bar 48', Chrome | $50.99 (reg $59.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights CrossBox 43" X-Bar, MultiGrip, Black | $95.86 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights CrossBox X-Bar 43" Triple Bar | $119.85 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights NL Logo Urethane Fixed EZ Curl | $86.50 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Swiss Bar - Commercial | $299.99 (reg $399.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Imperfect Olympic Bumper, 10 lb, coloured | $39.99 (reg $59.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Bumper Plate 45 lb | $67.50 (reg $90.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Bumper Plate 35 lb | $35.00 (reg $79.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Bumper Plate Fleck, 35 lb, yellow | $120.91 (reg $149.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Regular Cast Iron Weight Plate | choice of 5 to 50 LB | $3.75 (reg $5.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Cardio Pump Plate, 10 lb | $12.99 (reg $29.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Competition Rubber Fractional Weight Plates - Pairs of 0,25, 0,5, 0,75 and 1 lb - 5 lb Set | $49.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Dumbbell Handle with Brass Bushings | $76.99 (reg $99.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights 6 Way Olympic Bar Handle for Landmines, with Stand | $53.86 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Landmine Handle with Rotating Grip | $39.99 (reg $69.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS Narrow Landmine Handle | $24.99 (reg $79.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Nylon Pulley Handles. Sold in pair. | $9.99 (reg $14.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Power rack IRONAX XP1 | $458.90 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Contoured Neck Protector for Barbells - Soft Blue | $24.99 (reg $31.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Ironax Bumper Plate and Olympic Weight Rack | $99.99 (reg $229.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element IRON 7010 Olympic Plate Rack | $599.00 (reg $899.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM WALL MOUNT MULTI-BAR STORAGE | $59.99 (reg $89.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Vertical Storage for 10 Olympic Bars | $145.00 (reg $199.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Squat rack Altas AL-3028 | $1,599.00 (reg $1,599.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness 5 Commercial Medicine Ball Rack - MBA5 | $99.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Two Tier Commercial Dumbbell Rack for 10 Pairs | $499.99 (reg $1,299.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Commercial 3 Tier Hex Dumbbell Rack - Weights Sold Separately | $599.00 (reg $899.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM 3 TIER FLAT DUMBBELL RACK | $499.00 (reg $699.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Vertical Dumbbell Rack for Vinyl/Neoprene Dumbbells | $89.99 (reg $129.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Barbell Rack, 10 Pairs | $569.00 (reg $899.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Barbell Rack, 10 Pairs | $599.00 (reg $899.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element 848ACR Storage Rack | $499.00 (reg $790.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM CROSS TRAINING FUNCTIONAL STORAGE RACK | $499.00 (reg $699.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Fitness 2 Tier Ball/Olympic Plate Storage Rack - 6 Feet | $449.00 (reg $849.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM BodyBar Storage Rack | $189.00 (reg $299.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Heavy Bag Stand | $11.85 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS Multi-Storage Wall Rack | $149.00 (reg $229.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Wall Rack for Olympic Bar, 1 Bar | $23.85 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| WALL RACK FOR MATS | $24.99 (reg $29.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Gym Ball Rack - 122FBR | $129.00 (reg $149.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Cardio Pump Rack ZIVA, 30 sets | $119.85 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element 850MR Mat Rack | $169.00 (reg $229.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Iron Factory 72 in Squat Stands with Chin-Up Bar | $381.82 (reg $449.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Fitness Drop Pad - Pair | $299.00 (reg $499.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| TPWOD Retractable Wall Mount Squat Rack | $499.00 (reg $599.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Vertical storage support for bumper plate and Olympic weight | $129.00 (reg $199.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS 3-Tier Dumbbell Storage Rack | $284.99 (reg $399.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Fitness Rig Half Rack | $1,399.99 (reg $1,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| YORK® Olympic Hexagonal Dumbbell Bar – 20 kg | $209.09 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 58: ordinal not in range(128) |
| Northern Lights Ergonomic Molded Rubber Dumbbell, 3 lb | $2.99 (reg $4.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| PowerBlock Pro 100 Exp Stage 2 Kit, 40-60bs | $164.82 (reg $329.64, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| York Chrome Dumbbell, 3 lb | $3.30 (reg $5.50, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Altas AL-D01 Adjustable Dumbbell Pair – 70 lb / 32 kg | $550.00 (reg not stated, stock in_stock) | $550.00 (reg not stated, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Hex Dumbbell PVC Coated | $9.60 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| PowerMax Home PowerBlock Rack Bracket, 90# | $75.00 (reg $150.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| YORK® Kettlebells | $11.49 (reg $19.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 33: ordinal not in range(128) |
| PowerBlock EZ Curl Bar, Pro 100 Urethane | $228.85 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| PowerBlock Urethane Straight Dumbbell | $119.40 (reg $238.80, stock in_stock) | $119.40 (reg $238.80, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Commercial Dumbbells - 95LB Pair | $715.00 (reg not stated, stock as_stated) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Dumbbells - 85LB Pair | $645.00 (reg not stated, stock as_stated) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Dumbbells - 80-100LB Set | $3,250.00 (reg not stated, stock as_stated) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Dumbbells - 75LB Pair | $150.00 (reg $575.00, stock in_stock) | $150.00 (reg $575.00, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Commercial Dumbbells - 7.5LB Pair | $80.00 (reg not stated, stock as_stated) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Dumbbells - 5LB Pair | $60.00 (reg not stated, stock as_stated) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Dumbbells - 50LB Pair | $400.00 (reg not stated, stock as_stated) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Dumbbells - 5-100LB Set | $7,595.00 (reg not stated, stock as_stated) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Dumbbells - 35LB Pair | $295.00 (reg not stated, stock as_stated) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Dumbbells - 20LB Pair | $180.00 (reg not stated, stock as_stated) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Commercial Dumbbells - 12.5LB Pair | $120.00 (reg not stated, stock as_stated) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| AB Gut Blaster Slings | $27.99 (reg $49.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Plate Adapter, 9", 230 mm | $5.68 (reg $9.46, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Plyo Box Adjuster, Wood, 24" x 24" x 6" high | $74.88 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Battle Rope Anchor | $19.99 (reg $39.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Gymnastics Rings with Straps | $35.86 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Chrome Multi-Style Cable Attachment | $59.88 (reg $79.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| BOSU Ball 65CM | $299.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS WALL MOUNT CHIN UP BAR *EXTENSION ADD-ON ONLY* | $109.00 (reg $149.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM Fitness Ceiling Mounted Multi-Grip Pull-Up Bar | $124.99 (reg $99.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Pull-Up Bar - Curved Bar 1" x 48" with Hammer Grips | $59.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XD PRO PULL-UP BAR | $49.99 (reg $89.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Battle Rope : Gym Rope 50’ : 1.5” thick | $149.00 (reg $299.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Inversion/Gravity Boots | $59.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Reaction Ball, large, red | $7.57 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Plyo Box, steel frame, rubber top, 18" | $179.85 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| 360 Athletics Escape Belt, pack of 2 | $3.46 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| ELEMENT FITNESS BALANCE BALL CHAIR | $179.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Speed Chute, 56" X 56" | $14.26 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Olympic Spinlock Collar | $17.86 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Climbing Rope | $71.86 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Covered Battle Rope | $89.99 (reg $99.99, stock in_stock) | $89.99 (reg $99.99, stock out_of_stock) | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $89.99 among the page's 4 variants; stock change: recorded in_stock, page now states out_of_stock |
| 50' Black/Yellow Nylon Wavy Battle Rope | $99.00 (reg $189.97, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Balance Cushion 33 cm, pink | $5.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Jasmine Fitness Blue Balance Cushion | $19.99 (reg $49.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Dipping and Chinning Belt | $20.99 (reg $39.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Gliding Discs - 7" | $19.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Power XL Gliding Discs - 9" | $14.99 (reg $24.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Muscle Up Balance Discs | $14.99 (reg $19.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness - Medicine Ball | $29.99 (reg $47.99, stock in_stock) | $29.99 (reg $47.99, stock out_of_stock) | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $29.99 among the page's 11 variants; stock change: recorded in_stock, page now states out_of_stock |
| Wall Ball Set 6 TO 30LB | Commercial Weighted Ball (Copy) | $578.88 (reg $628.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 404 from the retailer's site |
| Training 180 Training 180 Balance Trainer | $60.00 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS AGILITY TRAINER / HEX HURDLES | $39.99 (reg $79.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights 2BIG Cable Attachment, 48 in Lat Bar | $59.86 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights 2BIG Cable Attachment, Double D Handle | $47.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Fran Wheel Backrest Attachment for Air Force Dual Action Cycle | $47.85 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Gyroscope | $14.99 (reg $19.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Horizon 7.4 AT : Durable Treadmill Ideal for HIIT | $1,999.00 (reg $2,899.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Keiser M3i | nouvelle version | Reconstruit | $1,795.00 (reg $1,900.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Altas AL-A05 Lepress Attachment for 3058 / 3059 | $249.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Calf Raise Step | $59.85 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Masse XM Fitness performance | $29.99 (reg $49.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Door Frame Chin-Up Bar, Multigrip, P90X Style | $14.99 (reg $39.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Add-On Weight for Weight Stack, 2,5 lb | $15.00 (reg $22.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Plyo Box, set of 3, hard foam, 6,12 and 18" | $636.99 (reg $999.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Octane Pro3700 Total Body Elliptical (Used) | $1,899.00 (reg $2,800.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS LOW PUSH OPTION FOR RED Sled | $49.90 (reg $129.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Adjustable Slant Stretch Board for Calves | $83.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Adjustable Wobble Board - 41 cm | $4.99 (reg $19.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Balance Pod 6,3" | $8.26 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Ankle Weights, 2 x 2,5 lb each, pair of 5 lb | $22.99 (reg $29.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Adjustable Ankle Weights - Pair of 20 lb - Element Fitness | $65.00 (reg $85.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Element Fitness Wrist Weights 5 lb - Pair | $24.99 (reg $26.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Beach Body Wrist Weights – 1 lb total | $4.99 (reg $19.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Better Body Digital Talking Hand Grip | $5.86 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Precor EFX® 447 - Precision™ Series | $7,346.20 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 27: ordinal not in range(128) |
| Octane RO Commercial Rower | $1,941.20 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Adjustable Grip Strengthener | $20.95 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Roue abdominale Northern Lights | $12.99 (reg $19.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Rubber Roll 4'x25' 8mm Quebec Quality, 100 % Square | $424.99 (reg $500.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| DOUBLE-SIDED ADHESIVE TAPE | $85.00 (reg $105.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| 360 Athletics Hurdle Bag, 6 x 6" | $4.66 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Weighted Training Bags with Premium Sandbags | $79.99 (reg $149.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Extension Strap for Suspension Trainer | $11.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Addict Fitness Elite Skierg | $850.00 (reg $1,399.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Slam Ball choice between 60lb and 150lb | $139.99 (reg not stated, stock in_stock) | $139.99 (reg not stated, stock out_of_stock) | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $139.99 among the page's 6 variants; stock change: recorded in_stock, page now states out_of_stock |
| Step Riser, regular size, black | $10.99 (reg $19.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Precor EFX® 245 Energy™ Series | $4,185.60 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 33: ordinal not in range(128) |
| Precor EFX® 423 Precision™ Series | $5,385.60 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 33: ordinal not in range(128) |
| XM Fitness Pro Exercise Mat | $69.99 (reg $149.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Precor TRM 211 Energy™ Series Treadmill | $1,985.00 (reg $2,500.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\u2122' in position 54: ordinal not in range(128) |
| Precor TRM 223 Energy™ Series Treadmill | $3,200.00 (reg $5,000.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\u2122' in position 54: ordinal not in range(128) |
| Precor TRM 445 Precision™ Series Treadmill | $5,385.60 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\u2122' in position 57: ordinal not in range(128) |
| Northern Lights Vinyl Mat 2' x 4' x 2,5", black | $47.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Vinyl Mat 4' x 6' x 1,25", black | $114.99 (reg $149.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Vision T600E Treadmill | $6,899.00 (reg $7,995.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| TKO 40 lb. Adjustable Weighted Vest | $190.91 (reg $249.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| TKO Individual 10 lb. Rehabilitation Ankle Weight | $71.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| TP Agility Disks – 20 Pack Set | $12.99 (reg $19.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Deluxe Chrome Chin Triangle | $23.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Regupol Puzzle Tile 2'x2', Border | $19.88 (reg $34.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| SF 300 Indoor Bike | $225.00 (reg $350.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| SF 518 Indoor Bike | $350.00 (reg $425.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Yellow Residential Spinning Bike – Intensive Training at Home or in Studio | $315.00 (reg $450.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Echelon Ex7s Smart Connect Bike with 21,5" Console | $1,090.91 (reg $1,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Precor EFX® 225 Energy™ Series Home Elliptical, R20-2 Console | $3,777.60 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 54: ordinal not in range(128) |
| Precor EFX® 443 Home Elliptical with R40 Console | $6,105.60 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | UnicodeEncodeError: 'ascii' codec can't encode character '\xae' in position 54: ordinal not in range(128) |
| Octane Q35x Elliptical, Base and Console | $2,181.82 (reg $2,631.20, stock in_stock) | $2,181.82 (reg $2,631.20, stock out_of_stock) | MATCH | read via Shopify .js; the page sells a single variant; the record carries no headline variant marker; stock change: recorded in_stock, page now states out_of_stock |
| Octane Q47 Elliptical, Standard Console | $1,315.60 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Pure Fitness 8534 Dual Action Air Bike | $150.00 (reg $250.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Star Trac Upright Bike, 4 Series, with 10 inch touchscreen | $2,985.60 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Wall Ball - 18LB | Commercial Weighted Ball | $19.99 (reg $64.00, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM ANTI-SLIP PLYO BOX SOFT 20" 24" 30 | $269.00 (reg $439.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM fitness Battle Rope | $127.99 (reg $219.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS SLAM BALL | $110.99 (reg $160.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| XM FITNESS Soft Plyo Box Set - 6" 12" & 18" | $649.00 (reg $999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| YORK® Exercise Mat | $14.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |
| Northern Lights Elevated Agility Speed Ladder, 10 rungs, adjustable | $17.86 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 429 from the retailer's site |

### Fitness Depot

Attempted 51; exact matches 48; price differences 1; held reads 0; stock changes 0; read failures 2.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Urethane Fixed Dumbbell | $60.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | ValueError: no structured offer and no stated price found on the page |
| Neoprene Dumbbell | $2.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | ValueError: no structured offer and no stated price found on the page |
| Cardio Pump Plate | $3.75 (reg not stated, stock in_stock) | $15.00 (reg not stated, stock None) | DIFFERENCE | read via page JSON-LD offer; the record carries no headline variant marker; the recorded page sells a single variant read at $15.00, which matches the recorded variant '10 lb' at $15.00; the headline price is a computed entry price, not a read price |

### Decathlon Canada

Attempted 56; exact matches 0; price differences 0; held reads 0; stock changes 0; read failures 56.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Domyos Modular Weight Training Mat | $24.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos Run 100 E Compact Fitness Treadmill | $749.99 (reg $749.99, stock as_stated) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos T 900 Treadmill | $1,099.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos Compact Run100 Folding Treadmill | $749.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos Connected Exercise Bike 900 | $849.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos EB 900B Self-Powered Connected Exercise Bike | $589.99 (reg $589.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos EB 520 B Self-Powered and Connected Exercise Bike | $489.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos EB140 B Connected Exercise Bike | $309.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos Biking 100 Exercise Bike | $389.99 (reg $389.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos EL 300 Elliptical Trainer | $449.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos EL 540 Self-Powered Connected Elliptical Trainer | $749.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos Connected Rowing Machine 900 | $849.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Domyos R 500B Self-Powered and Connected Rowing Machine | $649.99 (reg $649.99, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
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
| Weight training rope | $29.99 (reg not stated, stock out_of_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Compact Strength Training Kit | $39.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Weight Training Pulley Handle - Black | $6.99 (reg not stated, stock as_stated) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |
| Weight Training Ankle Strap - Black | $15.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | HTTP 403 from the retailer's site |

### Horizon Fitness Canada

Attempted 11; exact matches 10; price differences 1; held reads 0; stock changes 0; read failures 0.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Horizon 7.0 AE Elliptical | $1,445.17 (reg not stated, stock out_of_stock) | $1,445.83 (reg not stated, stock out_of_stock) | DIFFERENCE | read via page JSON-LD offer; the page sells a single variant; the record carries no headline variant marker; price rise of $0.66 (0.0 percent) since the last recorded check |

### Great Life Fitness

Attempted 175; exact matches 0; price differences 0; held reads 0; stock changes 0; read failures 175.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Bowflex SelectTech 840 Kettlebell | $199.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Great Life Fitness VO3 Cast Iron Kettlebell | $10.75 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Force USA G10 All-In-One Trainer | $4,499.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Force USA G3 All-In-One Trainer | $2,799.99 (reg $3,199.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Force USA G20 All-In-One Trainer | $8,399.99 (reg $9,799.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Force USA C10 All-In-One Trainer | $6,149.00 (reg $7,199.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Force USA X15 Pro Multi Trainer, Half Rack | $5,499.99 (reg $7,499.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Spirit XT185 Treadmill | $1,999.00 (reg $2,399.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| NordicTrack 1750 Treadmill - 2025 Model | $2,499.00 (reg $3,399.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Spirit XT285 Treadmill | $2,199.00 (reg $2,599.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Spirit XT385 Treadmill | $2,949.99 (reg $3,549.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Spirit XT485ENT Treadmill (Touchscreen Console) | $3,499.00 (reg $3,799.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Spirit XT685 Treadmill | $3,595.00 (reg $3,995.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Sole F63 Treadmill | $1,999.99 (reg $2,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Xterra WS200 WalkSlim Treadmill | $699.00 (reg $799.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Sole F65 Treadmill | $2,499.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Sole F80 Treadmill 10.1 Touchscreen | $2,999.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Sole F85 Treadmill 15.6 Touchscreen | $3,799.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Assault Air Runner | $4,199.99 (reg $4,599.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| AssaultRunner Elite | $4,999.00 (reg $7,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| AssaultRunner Pro | $3,999.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Bodycraft T1050 Treadmill | $6,999.00 (reg $8,599.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Everlast T550 Folding Treadmill | $929.00 (reg $1,299.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Life Fitness F3 Folding Treadmill | $4,499.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Life Fitness RUN CX Treadmill with Track Connect 2.0 Console | $6,599.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Life Fitness T3 Treadmill | $4,599.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Life Fitness T5 Treadmill | $6,899.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| LifeSpan TR2000i Folding Treadmill | $1,799.00 (reg $2,099.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix T30 Treadmill with XR Console | $2,999.00 (reg $3,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix T30 XER Treadmill | $3,799.00 (reg $4,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix T30 XIR Treadmill | $4,399.00 (reg $5,699.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix T50 Treadmill with XR Console | $3,999.00 (reg $4,499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix T50 XER Treadmill | $4,899.00 (reg $5,499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix T50 XIR Treadmill | $5,399.00 (reg $5,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix T50 XUR Treadmill | $5,999.00 (reg $6,699.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix T75 Treadmill with XR Console | $4,899.00 (reg $5,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix T75 XER Treadmill | $5,699.00 (reg $6,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix T75 XIR Treadmill | $6,299.00 (reg $7,799.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix T75 XUR Treadmill | $6,899.00 (reg $8,499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix TF30 Folding Treadmill with XR Console | $3,199.00 (reg $4,299.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix TF30 XER Folding Treadmill | $3,999.00 (reg $5,299.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix TF30 XIR Folding Treadmill | $4,599.00 (reg $5,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix TF50 Folding Treadmill with XR Console | $4,099.00 (reg $4,699.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix TF50 XER Folding Treadmill | $4,999.00 (reg $5,699.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix TF50 XIR Folding Treadmill | $5,499.00 (reg $6,499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix TF50 XUR Folding Treadmill | $6,099.00 (reg $7,199.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| NordicTrack - 1250 Treadmill - NEW | $2,199.00 (reg $2,699.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| NordicTrack - 2450 Treadmill - NEW 2025 | $2,999.00 (reg $3,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| NordicTrack - X16 Treadmill - NEW 2025 | $3,599.00 (reg $4,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| NordicTrack - X24 Treadmill - NEW 2025 | $3,999.00 (reg $5,499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| NordicTrack 1250 Treadmill - NEW 2025 | $2,199.00 (reg $2,699.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Primal Fitness WP5 Walking Pad Treadmill | $299.00 (reg $499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Vision T600E Treadmill | $6,899.00 (reg $7,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Vision VT600 Treadmill | $4,699.00 (reg $5,299.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| VO3 FITNESS - T30e Folding Treadmill | $1,899.00 (reg $1,699.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| VO3 FITNESS - T30e Folding Treadmill | $1,699.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| VO3 FITNESS - T50e Folding Treadmill | $2,299.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| VO3 Fitness - T90e Premium Treadmill | $3,499.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Spirit XE195 Elliptical | $1,899.99 (reg $2,199.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Spirit XE295 Elliptical | $2,299.00 (reg $2,599.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Spirit XE395ENT Elliptical | $2,999.00 (reg $3,599.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Sole E35 Elliptical (Touch Screen) | $2,999.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Bowflex Max Trainer M6 | $1,799.00 (reg $1,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| E25 Elliptical | $1,999.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| E95 Elliptical (Touch Screen) | $3,599.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| ECT1000g Bodycraft Ellipitcal Cross Trainer | $4,249.00 (reg $4,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| ECT400g Bodycraft Elliptical Cross Trainer | $2,529.00 (reg $2,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| ECT500g Bodycraft Ellipitcal Cross Trainer | $2,988.00 (reg $3,699.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| ECT800g Bodycraft Ellipitcal Cross Trainer | $3,679.00 (reg $4,279.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Life Fitness E1 Cross-Trainer | $3,930.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Life Fitness E3 Cross-Trainer | $5,360.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Life Fitness E3 Elliptical - Open Box | $2,999.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Life Fitness E5 Cross- Trainer | $7,595.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix A30 Ascent Elliptical Trainer with XR Console | $3,999.00 (reg $4,299.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix A30 XER Ascent Trainer | $4,799.00 (reg $5,299.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix A30 XIR Ascent Trainer | $5,399.00 (reg $5,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix A50 Ascent Elliptical Trainer with XR Console | $4,599.00 (reg $4,799.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix A50 XER Ascent Trainer | $5,399.00 (reg $5,799.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix A50 XIR Ascent Trainer | $5,999.00 (reg $6,499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix A50 XUR Ascent Trainer | $6,599.00 (reg $6,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix E30 Elliptical with XR Console | $3,199.00 (reg $3,499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix E30 XER Elliptical | $3,999.00 (reg $4,499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix E30 XIR Elliptical | $4,599.00 (reg $5,199.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix E50 Elliptical with XR Console | $3,799.00 (reg $3,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix E50 XER Elliptical | $4,599.00 (reg $4,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix E50 XIR Elliptical | $5,199.00 (reg $5,699.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix E50 XUR Elliptical | $5,799.00 (reg $6,199.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| SCT400g Bodycraft Seated Cross Trainer | $2,999.00 (reg not stated, stock unclear) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| VISION Fitness S60 Suspension Elliptical | $3,899.00 (reg $4,499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| VISION Fitness S70 Suspension Elliptical | $4,999.00 (reg $5,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Vision Fitness S700E Ascent Trainer | $7,499.00 (reg $9,499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Vision S600E Suspension Elliptical | $5,699.00 (reg $6,499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| VO3 FITNESS - E30 Elliptical | $999.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Spirit Fitness XBU25 Upright Bike | $1,099.99 (reg $1,399.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Spirit XBU55 Upright Bike | $1,499.00 (reg $1,699.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Spirit XBR25 Recumbent Bike | $1,799.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Spirit XBR55ENT Recumbent Bike | $2,699.00 (reg $2,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Sole B54 Upright Bike | $899.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| SOLE B94 Upright Cycle (New Model) | $1,649.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Sole R52 Recumbent Bike (New Model) | $999.99 (reg $1,499.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| SOLE Fitness R92 Recumbent Cycle (New Model) | $1,949.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Assault AirBike | $999.99 (reg $1,499.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Assault AirBike ELITE | $1,799.99 (reg $1,999.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Assault AirBike Pro X | $1,299.99 (reg $1,699.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| CR1000ENT Recumbent Bike | $5,969.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| EB900 Air/Magnetic Indoor Bike | $1,399.99 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| FreeStep LT3 Recumbent Cross Trainer | $1,599.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| FreeStep LT7 Recumbent Cross Trainer | $2,099.00 (reg $2,699.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Life Fitness C1 Upright Lifecycle Exercise Bike | $2,490.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Life Fitness C3 Upright Lifecycle Exercise Bike | $3,340.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Life Fitness RS1 Recumbent Step-Through Lifecycle Exercise Bike | $3,170.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Life Fitness RS3 Recumbent Step- Through Lifecycle Exercise Bike | $4,265.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix R30 Recumbent Exercise Bike with XR Console | $2,799.00 (reg $2,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix R30 XER Recumbent Bike | $3,599.00 (reg $3,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix R30 XIR Recumbent Bike | $4,199.00 (reg $4,699.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix R50 Recumbent Exercise Bike with XR Console | $3,399.00 (reg $3,499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Spirit XBU55ENT Upright Bike | $2,149.99 (reg $2,549.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix R50 XER Recumbent Bike | $4,199.00 (reg $4,499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix R50 XIR Recumbent Bike | $4,799.00 (reg $5,199.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix R50 XUR Recumbent Bike | $5,399.00 (reg $5,899.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix U30 Upright Exercise Bike with XR Console | $2,499.00 (reg $2,699.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix U30 XER Upright Bike | $3,299.00 (reg $3,699.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix U30 XIR Upright Bike | $3,899.00 (reg $4,299.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix U50 Upright Exercise Bike with XR Console | $3,099.00 (reg $2,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix U50 XER Upright Bike | $3,899.00 (reg $3,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix U50 XIR Upright Bike | $4,499.00 (reg $4,699.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix U50 XUR Upright Bike | $5,099.00 (reg $5,199.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| R1000g Bodycraft Recumben Bike | $3,349.00 (reg $3,899.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| R200 Bodycraft Compact Recumbent Bike | $1,954.00 (reg $2,399.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Schwinn 130 Upright Bike | $649.00 (reg $749.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Schwinn 170 Upright Bike | $849.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Schwinn 230 Recumbent Bike | $649.00 (reg $899.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| VISION Fitness R60 Recumbent Bike | $2,699.00 (reg $3,699.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| VISION Fitness U60 Upright Bike | $2,299.00 (reg $3,199.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Vision Recumbent R600E with E Console | $4,699.00 (reg $4,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Vision U600E Upright Bike with E Console | $4,299.00 (reg $4,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| VO3 FITNESS - B30 Upright Bike | $699.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| VO3 FITNESS - R30 Recumbent Bike | $899.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Spirit XIC600 Indoor Bike | $999.00 (reg $1,199.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Everlast EV320 Indoor Cycle / Spin Bike | $699.00 (reg $1,299.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Allsport SB Pro Spin Bike - FLOOR MODEL | $799.00 (reg $1,599.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Bowflex C6 Bike | $1,299.00 (reg $1,499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix Fitness ICR50 Indoor Cycle | $1,799.00 (reg $2,299.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| NORDICTRACK - S22I STUDIO BIKE (SPIN BIKE) | $2,499.00 (reg $2,599.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Progression 680 Spin Bike | $699.00 (reg $899.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Progression Pro Club 24 Spin Bike | $1,599.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Schwinn Airdyne AD7 Exercise Bike | $1,399.00 (reg $1,599.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| SPR BodyCraft Indoor Club Group Cycle | $2,759.00 (reg $3,259.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| SPR-CT Indoor Club Group Cycle | $2,599.00 (reg $3,299.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| SPT-MAG BodyCraft Indoor Club Group Cycle | $2,399.00 (reg $2,599.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| SPX Bodycraft Indoor Group Cycle | $1,869.00 (reg $2,149.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| VO3 FITNESS - S100 Commercial Spin Bike | $1,499.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| VO3 FITNESS - S50 Residential Spin Bike | $1,199.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Spirit XS895 HIIT Trainer / Incline Stepper | $2,449.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| CSC880 StairClimber | $5,199.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix C50 ClimbMill with XR Console | $5,499.00 (reg $6,299.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix C50 XER Climbmill | $6,299.00 (reg $7,299.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix C50 XIR Climbmill | $6,799.00 (reg $7,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Matrix C50 XUR Climbmill | $7,299.00 (reg $8,499.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Water Blocking Rowing Machine | $399.00 (reg $699.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Concept 2 RowErg Rower (Pm5 Console) - Black | $1,599.99 (reg $1,999.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Assault AirRower Elite | $1,999.99 (reg $2,999.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Spirit CRW800 H2O ROWER | $1,299.00 (reg $1,599.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Sole SR300 Air/Magnetic Rowing Machine | $1,349.99 (reg $1,499.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| VO3 FITNESS - RM100 Commercial Rowing Machine | $1,499.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| VO3 FITNESS - SK100 Ski Trainer | $1,499.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| VO3 FITNESS - WR30 Water Rower | $899.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Xebex Fitness Air Ski Trainer Eco w/ Stand | $1,749.00 (reg $1,999.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| XM FITNESS Air Skier with Platform | $1,499.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| MA902 Bi-Lateral Calf Support Set | $499.99 (reg $609.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| MA906 Hand/Wrist Stabilization Set | $499.99 (reg $609.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Spirit MA900 Rehabilitation Adjustable Crank (RAC) Upgrade Kit | $829.99 (reg $999.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Spirit MT200 Bi-Direction Treadmill | $9,919.99 (reg $1,199.99, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Bowflex SelectTech 552 Dumbbells | $499.00 (reg $649.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |
| Bowflex 1090 SelectTech Dumbbells | $799.00 (reg $1,599.00, stock in_stock) | not stated (reg not stated, stock None) | READ FAILURE | URLError: <urlopen error timed out> |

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

Attempted 78; exact matches 77; price differences 0; held reads 1; stock changes 1; read failures 0; expected failures 0.

| Product | Recorded | Read | Result | Reason |
|---|---|---|---|---|
| Rogue Dumbbell Bumpers | $92.00 (reg not stated, stock in_stock) | not stated (reg not stated, stock None) | HELD READ | read via page JSON-LD offer; record is missing its headline variant marker: the record carries 7 recorded variants, none of them marked as the headline variant; the page sells 8 variants (Default Title at $571.00, Default Title at $860.00, Default Title at $1,120.00, Default Title at $1,796.00, Default Title at $1,705.00, Default Title at $2,000.00, Default Title at $3,261.00, Default Title at $3,909.00); none is priced at the recorded $92.00, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |
| Rogue USA Olympic Change Plates | $38.00 (reg not stated, stock in_stock) | $38.00 (reg not stated, stock out_of_stock) | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $38.00 among the page's 6 variants; stock change: recorded in_stock, page now states out_of_stock |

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
| Rubber Gym Tiles | Matsuru | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $10.99 among the page's 2 variants; 2 variants carry that price |
| Concept2 RowErg | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,499.00 among the page's 2 variants |
| Aviron Strong Series Rower | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $2,699.00 among the page's 3 variants; 2 variants carry that price |
| Ascend Power Cage 3.0 | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $399.00 among the page's 4 variants |
| Bells of Steel Light Commercial Power Rack | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $699.99 among the page's 2 variants |
| NUOBELL 550 Adjustable Dumbbell Set, 2 by 50 lb | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $589.00 among the page's 6 variants; 6 variants carry that price |
| Montreal Weights Adjustable Kettlebell, 10 to 40 lb | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $149.00 among the page's 2 variants; 2 variants carry that price |
| Bells of Steel Adjustable Competition Kettlebell, 12 to 20.5 kg | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $189.99 among the page's 16 variants; 4 variants carry that price |
| Montreal Weights Ascend 2.0 Bench | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $199.00 among the page's 3 variants; 3 variants carry that price |
| Bells of Steel Barenaked Power Bar, Bare Steel | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $199.99 among the page's 2 variants |
| Bells of Steel Utility Bar, Black Zinc | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $224.99 among the page's 4 variants |
| Bells of Steel Dead Bounce All Black Bumper Plates, 260 lb Set | Bells of Steel | HELD READ | read via Shopify .js; record is missing its headline variant marker: the record carries no recorded variants and no headline variant marker; the page sells 5 variants (10 LB (Pair) at $45.99, 15 LB (Pair) at $63.99, 25 LB (Pair) at $87.99, 35 LB (Pair) at $119.99, 45 LB (Pair) at $149.99); none is priced at the recorded $447.99, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |
| Gorila Ox Bumper Plates, 160 lb Package | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $477.00 among the page's 11 variants; stock change: recorded in_stock, page now states out_of_stock |
| Bells of Steel Residential Power Rack | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $262.97 among the page's 2 variants |
| Rogue RML-390F Flat Foot Monster Lite Rack | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,247.00 among the page's 4 variants; 2 variants carry that price |
| Concept2 SkiErg | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,167.00 among the page's 3 variants; 2 variants carry that price |
| Bells of Steel Ergo Rubber Hex Dumbbells (Pairs) | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $20.99 among the page's 23 variants |
| Montreal Weights Hex Dumbbell Sets With Rack | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $249.99 among the page's 3 variants |
| Orion Rubber Hex Dumbbells | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $5.25 among the page's 29 variants |
| Orion Neoprene Hex Dumbbells | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1.00 among the page's 12 variants |
| Gorila Black Rubber Hex Dumbbell | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $4.65 among the page's 27 variants |
| Gorila YORK Rubber Hex Dumbbells | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $5.50 among the page's 32 variants |
| Gorila Hex Dumbbell Sets | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $866.50 among the page's 2 variants; stock change: recorded in_stock, page now states out_of_stock |
| Bells of Steel Powder Coated Kettlebell | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $21.99 among the page's 13 variants |
| Bells of Steel Competition Kettlebell | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $38.99 among the page's 16 variants |
| Treadmill Factory Element Vinyl Kettlebell | Treadmill Factory | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $6.95 among the page's 17 variants |
| Northern Fitness Orion Cast Iron Kettlebell | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $10.96 among the page's 21 variants |
| Northern Fitness Orion Competition Cast Iron Kettlebell | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $39.25 among the page's 8 variants |
| Northern Fitness Orion Competition Steel Kettlebell | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $39.40 among the page's 10 variants |
| Gorila Cast Iron Kettlebell | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $57.00 among the page's 11 variants; stock change: recorded in_stock, page now states out_of_stock |
| Gorila Rubber Coated Kettlebell | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $149.00 among the page's 5 variants; compare at price differs: recorded $149.00, read not stated |
| Orion Functional Trainer | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,599.00 among the page's 4 variants |
| Orion All-in-One Functional Trainer | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,899.00 among the page's 4 variants |
| REP Fitness Summit All-In-One Trainer with Ares 2.0 | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $7,544.00 among the page's 16 variants; 5 variants carry that price |
| Bells of Steel Cable Tower | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,049.99 among the page's 6 variants |
| Oblivyon Tower, 3 x 3 Cable Tower | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,439.99 among the page's 5 variants |
| Bells of Steel Cable Tower Squat Stands | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $2,149.99 among the page's 4 variants |
| Oblivyon Tower, 3 x 3 Cable Tower Squat Stands | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $2,929.99 among the page's 4 variants |
| Ascend CT300 Cable Workout Tower | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $349.99 among the page's 3 variants |
| REP Summit All-In-One with Wall-Mounted Ares 2.0 | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $7,057.00 among the page's 16 variants; 5 variants carry that price |
| Bells of Steel Buzz-Saw Heavy-Duty Adjustable Bench | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $389.99 among the page's 6 variants |
| Bells of Steel Converter Bench, Flat Bench | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $359.99 among the page's 2 variants |
| Bells of Steel Soft Glute Bench | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $199.99 among the page's 3 variants |
| Gorila Venom GHD Attachment | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,449.00 among the page's 3 variants; 3 variants carry that price |
| Rogue Chan Bar, Cerakote | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $603.00 among the page's 2 variants; 2 variants carry that price |
| REP Change Plates, Pair | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $46.00 among the page's 4 variants |
| REP Calibrated Steel Plates, Pair | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $59.00 among the page's 9 variants |
| Orion Calibrated Powerlifting Plate Sets | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $559.00 among the page's 3 variants |
| Calibrated Powerlifting Plates (KG) | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $13.99 among the page's 9 variants |
| Out of Spec LB Competition Bumper Plates | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $149.99 among the page's 4 variants |
| Altas Strength Weight Plate | Altas Strength | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $15.00 among the page's 5 variants |
| Zenith Half Rack + Plate Storage | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $399.00 among the page's 2 variants; 2 variants carry that price |
| Zenith Half Rack 2.0 | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $219.00 among the page's 2 variants; 2 variants carry that price |
| NOHRD Folding SquatRack | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $3,779.00 among the page's 5 variants; 3 variants carry that price; compare at price differs: recorded not stated, read $3,779.00 |
| Rogue RM-3 Monster Rack 2.0 | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $2,171.00 among the page's 12 variants; 11 variants carry that price |
| Rogue RM-4 Monster Rack 2.0 | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $2,614.00 among the page's 12 variants; 11 variants carry that price |
| Rogue RM-6 Monster Rack 2.0 | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $4,079.00 among the page's 12 variants; 11 variants carry that price |
| Monster Lite Rig 2.0 | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $3,158.00 among the page's 121 variants; 2 variants carry that price |
| VersaClimber SM-Magnetic Climber | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $11,299.00 among the page's 2 variants; 2 variants carry that price |
| Pro Rubber Roll 4 x 25 ft, 6 mm | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $299.00 among the page's 8 variants |
| Pro Interlocking Tile 2 x 2, 6 mm, Black | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $12.99 among the page's 6 variants |
| Interlocking Rubber Tiles, 6 mm, Black | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $7.99 among the page's 9 variants; 2 variants carry that price |
| Heavy Duty Rubber Floor Tiles, 8 mm, 6 Pack, Grey | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $129.00 among the page's 2 variants |
| Bells of Steel Basilisk Stack Loaded Leg Extension / Leg Curl | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $2,379.99 among the page's 5 variants |
| Force USA XCalibur Locking Collars | Force USA Canada | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $149.00 among the page's 3 variants; 3 variants carry that price |
| Gorila Jammer Arms | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,099.00 among the page's 9 variants; 9 variants carry that price |
| Gorila Toro Dip Station | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $219.00 among the page's 3 variants |
| Gorila Sequoias Vertical Plate Storage | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $379.00 among the page's 2 variants |
| Force USA Storage Racks | Force USA Canada | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $319.00 among the page's 2 variants |
| Gorila Venom GHD Storage | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $99.00 among the page's 3 variants |
| Rogue Dog Sled 1.2 | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $459.00 among the page's 5 variants; 2 variants carry that price |
| Torque TANK M1 Push Sled | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $999.00 among the page's 3 variants |
| Bells of Steel 3 in 1 Anti-Slip Wood Plyo Boxes | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $49.99 among the page's 5 variants |
| 3-in-1 Soft Plyo Boxes | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $144.00 among the page's 3 variants |
| COREFX Medicine Ball | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $55.00 among the page's 6 variants; compare at price differs: recorded not stated, read $55.00 |
| Bells of Steel Mighty Grip Medicine Balls | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $11.97 among the page's 10 variants |
| Bells of Steel Triple Stitched Medicine Balls | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $59.99 among the page's 10 variants |
| REP Fitness Slam Balls | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $33.00 among the page's 12 variants |
| Bells of Steel Slam Balls | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $19.99 among the page's 10 variants |
| Rogue Echo Slam Balls | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $61.50 among the page's 9 variants |
| Rogue Sandbags | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $117.00 among the page's 5 variants; 2 variants carry that price |
| Rogue 3-in-1 Sandbag | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $281.00 among the page's 4 variants; 2 variants carry that price |
| Rogue Jerry Can Sandbags (JC-100S) | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $131.00 among the page's 3 variants; 2 variants carry that price |
| Centr x Hyrox Competition Sandbag | Treadmill Factory | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $166.00 among the page's 3 variants |
| Orion 50ft Battle Rope | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $49.99 among the page's 2 variants |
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
| Lion Fitness Medicine Ball | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $15.99 among the page's 10 variants |
| Lion Fitness Wall Ball | Lion Fitness | MATCH | read via Shopify .json; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $37.49 among the page's 10 variants |
| Phoenix - 3-Tier Round Dumbbell Rack– 10 Pairs | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $899.99 among the page's 21 variants; 21 variants carry that price |
| Phoenix - 3-Tier Round Dumbbell Rack– 20 Pairs | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,999.99 among the page's 21 variants; 11 variants carry that price |
| Hexagonal Rubber Dumbbells (Sold individually and in pairs) | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $12.50 among the page's 35 variants |
| Set: 5-50lb Hexagonal Rubber Dumbbells + 3-Tier Rack | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $739.49 among the page's 3 variants |
| Lion Fitness Round Commercial Dumbbells (Sold Individually) 5 lbs to 200 lbs | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $10.00 among the page's 40 variants |
| Lion Fitness Neoprene Dumbbells | Lion Fitness | MATCH | read via Shopify .json; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $7.99 among the page's 11 variants |
| Set: 5-50 lb Round Dumbbells with 2-Tier Commercial Rack | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,549.99 among the page's 2 variants |
| Hexagonal Dumbbell Set 5-100lb with 2-Tier Commercial Rack | Lion Fitness | MATCH | read via Shopify .json; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,239.49 among the page's 3 variants |
| Set: Round Dumbbells 5 to 30 lbs with Rack of your Choice | Lion Fitness | MATCH | read via Shopify .json; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $499.99 among the page's 2 variants; 2 variants carry that price |
| Adjustable Kettlebell – 20lb & 40lb | Lion Fitness | MATCH | read via Shopify .json; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $114.99 among the page's 2 variants |
| Set: Lion Fitness Round Urethane Dumbbells | Lion Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,650.00 among the page's 3 variants |
| Gorila Camo Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $999.00 among the page's 72 variants; 2 variants carry that price |
| Gorila HR90 Half Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,799.00 among the page's 54 variants; 6 variants carry that price |
| Gorila S15 Sheep Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $549.00 among the page's 3 variants |
| Gorila SP3+ Power Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,599.00 among the page's 72 variants; 8 variants carry that price |
| Gorila SP3B Power Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,849.00 among the page's 72 variants; 8 variants carry that price |
| Gorila J72 Squat Stand | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $829.00 among the page's 9 variants; 8 variants carry that price |
| Gorila Silverback Wallmounts | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,249.00 among the page's 108 variants; 2 variants carry that price; compare at price differs: recorded $999.00, read not stated |
| Gorila SP3R Power Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $2,799.00 among the page's 80 variants; 8 variants carry that price |
| Gorila Bamboo Squat Stand | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $719.00 among the page's 9 variants; 9 variants carry that price |
| Gorila Silverback Rig | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,599.00 among the page's 108 variants; 2 variants carry that price; compare at price differs: recorded $1,349.00, read not stated |
| Gorila SP3 Power Rack | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,549.00 among the page's 72 variants; 8 variants carry that price |
| Gorila J90 Squat Stand | Gorila Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $929.00 among the page's 9 variants; 8 variants carry that price |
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
| REP Fitness Urethane Dumbbell Sets | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $2,085.00 among the page's 4 variants |
| NÜOBELL Adjustable Dumbbells | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $629.99 among the page's 14 variants; 7 variants carry that price |
| PowerBlock Elite USA EXP | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $200.00 among the page's 3 variants |
| Rogue Urethane Dumbbells | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $75.00 among the page's 35 variants |
| NÜOBELL-S Adjustable Dumbbells | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $678.97 among the page's 8 variants; 2 variants carry that price |
| Urethane Dumbbells | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,899.99 among the page's 3 variants |
| Ergo Rubber Hex Dumbbells | Bells of Steel | HELD READ | read via Shopify .js; record is missing its headline variant marker: the record carries 3 recorded variants, none of them marked as the headline variant; the page sells 23 variants (5 LB (Pair) at $20.99, 7.5 LB (Pair) at $35.99, 10 LB (Pair) at $34.99, 12.5 LB (Pair) at $50.99, 15 LB (Pair) at $54.99, 17.5 LB (Pair) at $63.99, 20 LB (Pair) at $81.99, 25 LB (Pair) at $107.99, 30 LB (Pair) at $127.99, 35 LB (Pair) at $149.99, 40 LB (Pair) at $163.99, 45 LB (Pair) at $154.99, 50 LB (Pair) at $205.99, 55 LB (Pair) at $225.99, 60 LB | 27 KG (Pair) at $247.99, 65 LB | 30 KG (Pair) at $267.99, 70 LB | 32 KG (Pair) at $287.99, 75 LB |  34 KG (Pair) at $309.99, 80 LB | 36 KG (Pair) at $209.99, 85 LB | 39 KG (Pair) at $349.99, 90 LB | 41 KG (Pair) at $369.99, 95 LB | 43 KG (Pair) at $391.99, 100 LB (Pair) at $411.99); none is priced at the recorded $944.99, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |
| Straight Handle Rubber Hex Dumbbell Sets | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $949.99 among the page's 2 variants |
| AD80 Adjustable Dumbbell Set (Snode) | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $660.00 among the page's 2 variants |
| AD80 Adjustable Dumbbell + Stand Bundle (Snode) | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $809.00 among the page's 2 variants |
| Adjustable Dumbbell Set + Elite FID 2.0 Bench Bundle (NÜOBELL) | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $889.00 among the page's 12 variants; 6 variants carry that price |
| Elite EXP Adjustable Dumbbell Set (PowerBlock) | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $431.00 among the page's 3 variants |
| EXP Adjustable Dumbbell Set (PowerBlock) | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $374.00 among the page's 3 variants |
| Hex Dumbbell Sets (REP Fitness) | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,434.00 among the page's 4 variants |
| Knurled Grip Pro 100 EXP Dumbbell Set (PowerBlock) | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $548.00 among the page's 4 variants |
| Pro 100 EXP Adjustable Dumbbells | 5-100lb Full Set (PowerBlock) | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,199.00 among the page's 2 variants; 2 variants carry that price |
| Pro 100 EXP Dumbbell Set (PowerBlock) | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $548.00 among the page's 4 variants |
| QuickDraw Adjustable Dumbbells (REP Fitness) | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $438.00 among the page's 4 variants |
| REP x PÉPIN Adjustable Dumbbell Set | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,235.00 among the page's 4 variants |
| 580 Adjustable Dumbbell Set (NÜOBELL) | Northern Fitness | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $789.00 among the page's 6 variants; 3 variants carry that price |
| Heavy Duty Adjustable Weight Bench 2.0 | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $349.00 among the page's 4 variants |
| Heavy Duty 8-in-1 Adjustable Bench | Ascend HB-800 | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $399.00 among the page's 2 variants |
| Foldable Wall Mounted Training Bundles With Bumper Plates (Various) | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $499.00 among the page's 4 variants |
| Olympic Training Bundles With Bumper Plates (Ascend Cage 3.0) | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $499.00 among the page's 8 variants; 2 variants carry that price |
| Olympic Training Bundles with Cast Iron Plates (Ascend Cage 3.0) | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $449.00 among the page's 8 variants; 2 variants carry that price |
| Olympic Training Bundles With Bumper Plates (Ascend Cage 1.0) | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $499.00 among the page's 4 variants |
| Olympic Training Bundles with Cast Iron Plates (Ascend Cage 1.0) | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $449.00 among the page's 4 variants |
| Compact Olympic Bundles - Cast Iron Plates | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $449.00 among the page's 8 variants |
| Compact Olympic Bundles - Bumper Plates | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $499.00 among the page's 8 variants; 2 variants carry that price |
| Pulley Attachment for Ascend Power Cage 3.0 | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $199.00 among the page's 2 variants; 2 variants carry that price; stock change: recorded in_stock, page now states out_of_stock |
| Plate Holders | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $39.99 among the page's 2 variants |
| Olympic Weight Plate Tree & Barbell Rack | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $149.00 among the page's 2 variants |
| Olympic Barbell | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $179.00 among the page's 2 variants; 2 variants carry that price; stock change: recorded in_stock, page now states out_of_stock |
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
| Bundle: Ascend 3-in-1 Adjustable Dumbbells (7 to 52.5 lb) & Bench | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $549.00 among the page's 3 variants; 2 variants carry that price; stock change: recorded in_stock, page now states out_of_stock |
| Ascend Rubber Hex Dumbbells - Pairs (5 to 80 lb) | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $14.99 among the page's 16 variants |
| Ascend R-100 Magnetic Rower | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $499.00 among the page's 2 variants; 2 variants carry that price |
| Ascend R-200 Air Rower | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $699.00 among the page's 3 variants; 3 variants carry that price |
| Ascend L-200 Performance Elliptical | Montreal Weights | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $539.00 among the page's 2 variants; 2 variants carry that price |
| Hero Heavy-Duty Weight Bench | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $299.99 among the page's 4 variants |
| Monolift Rack Attachment | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $174.97 among the page's 2 variants |
| Landmine Rack Attachment | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $49.99 among the page's 3 variants |
| Kraken Rack Attachment for 4 Post Hydra & Manticore Racks (Single Side) | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $594.99 among the page's 8 variants; 2 variants carry that price |
| Functional Trainer | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,799.99 among the page's 3 variants |
| Functional Trainer Cable Tower | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,699.99 among the page's 5 variants; compare at price differs: recorded $3,199.99, read not stated; stock change: recorded in_stock, page now states out_of_stock |
| All-in-One Trainer | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,699.99 among the page's 4 variants |
| Drop-In Belt Squat / Stinger Belt Squat | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,709.99 among the page's 2 variants |
| Olympic Weightlifting Barbell | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $232.99 among the page's 2 variants |
| Safety Squat Bar - The SS4 | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $279.99 among the page's 5 variants |
| Axle Bars | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $94.99 among the page's 2 variants |
| Dead Bounce Conflict Bumper Plates | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $49.99 among the page's 6 variants |
| Crumb Bumper Plates | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $57.99 among the page's 5 variants |
| Coloured Bumper Plates | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $79.99 among the page's 6 variants |
| Urethane Bumper Plates | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $84.99 among the page's 5 variants |
| LB Competition Bumper Plates | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $189.99 among the page's 4 variants |
| KG Competition Bumper Plates | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $189.99 among the page's 4 variants |
| Calibrated Powerlifting Plates - LB | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $10.99 among the page's 10 variants |
| Gray Mighty Grip Olympic Weight Plates | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $9.99 among the page's 8 variants |
| Black Mighty Grip Olympic Weight Plates | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $9.99 among the page's 8 variants |
| Machined Iron Olympic Weight Plates | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $21.99 among the page's 6 variants |
| Rubber Coated Iron Weight Plates | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $14.99 among the page's 6 variants |
| Fractional Plates (Set of (8) 0.5lb Plates) | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $20.99 among the page's 2 variants |
| Urethane-Coated Change Plates | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $28.99 among the page's 10 variants |
| Urethane-Coated Change Plate Sets | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $259.99 among the page's 2 variants |
| Mark Wildman Adjustable Kettlebell | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $239.99 among the page's 5 variants; compare at price differs: recorded not stated, read $239.99 |
| Fitness Sandbag Sets | Bells of Steel | HELD READ | read via Shopify .js; record is missing its headline variant marker: the record carries 3 recorded variants, none of them marked as the headline variant; the page sells 8 variants (50 LB | 23 KG at $39.99, 100 LB | 45 KG at $44.99, 150 LB | 68 KG at $51.99, 200 LB | 91 KG at $58.99, 250 LB | 113 KG at $57.99, 300 LB | 136 KG at $64.99, 350 LB | 159 KG at $70.99, 400 LB | 181 KG at $77.99); none is priced at the recorded $188.99, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |
| Weighted Vest and Plates | Bells of Steel | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $49.49 among the page's 4 variants |
| Rogue Kettlebells | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $52.00 among the page's 18 variants |
| Rogue Kettlebell - E Coat | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $66.00 among the page's 15 variants |
| Rogue Kettlebell - Powder Coat | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $62.00 among the page's 12 variants |
| Rogue Rubber Coated Kettlebells | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $132.00 among the page's 5 variants |
| Rogue Competition Kettlebells | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $110.00 among the page's 13 variants |
| Rogue Thompson Fatbells | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $52.00 among the page's 15 variants |
| Rogue Loadable Kettlebell | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $109.00 among the page's 3 variants; 2 variants carry that price |
| Rogue Sand Kettlebells | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $78.00 among the page's 5 variants |
| GORUCK Sand Kettlebells | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $69.00 among the page's 5 variants |
| Rogue Dumbbells | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $35.00 among the page's 31 variants |
| Rogue Loadable Dumbbells | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $185.00 among the page's 9 variants; 2 variants carry that price |
| Rogue DB-15 Loadable Dumbbell | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $206.00 among the page's 9 variants; 2 variants carry that price |
| Rogue DB-15 Loadable Dumbbell - Stainless | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $206.00 among the page's 3 variants; 2 variants carry that price |
| Rogue DB25-10 Loadable Dumbbell | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $193.00 among the page's 3 variants; 2 variants carry that price |
| Rogue DB25-10 Loadable Dumbbell - Stainless | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $185.00 among the page's 3 variants; 2 variants carry that price |
| Monster Bells | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $774.00 among the page's 5 variants; 2 variants carry that price |
| Rogue Iron Dumbbells | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $66.00 among the page's 15 variants |
| Rogue HG 2.0 Bumper Plates | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $253.00 among the page's 12 variants |
| Rogue HG 2.0 KG Bumper Plates | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $253.00 among the page's 10 variants |
| Rogue Echo Bumper Plates V2 | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $239.00 among the page's 8 variants |
| Rogue Color Echo Bumper Plates | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $319.00 among the page's 12 variants |
| Rogue MIL Spec Echo Bumper | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $74.00 among the page's 8 variants |
| Rogue Bumper Plates by Hi-Temp | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $268.00 among the page's 14 variants |
| Rogue US-MIL Spec Bumper V2 | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $231.00 among the page's 13 variants |
| Rogue LB Competition Plates | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $495.00 among the page's 7 variants |
| Rogue Black Training LB Plates | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $460.00 among the page's 7 variants |
| Rogue Color LB Training 2.0 Plates | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $485.00 among the page's 7 variants |
| Rogue KG Training 2.0 Plates | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $317.00 among the page's 8 variants |
| Rogue Urethane Plates | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $502.00 among the page's 9 variants |
| Rogue Dumbbell Bumpers | Rogue Canada | HELD READ | read via page JSON-LD offer; record is missing its headline variant marker: the record carries 7 recorded variants, none of them marked as the headline variant; the page sells 8 variants (Default Title at $571.00, Default Title at $860.00, Default Title at $1,120.00, Default Title at $1,796.00, Default Title at $1,705.00, Default Title at $2,000.00, Default Title at $3,261.00, Default Title at $3,909.00); none is priced at the recorded $92.00, so no read can be attributed to the configuration the record tracks; reported, not treated as a price |
| Rogue Technique Plates | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $247.00 among the page's 4 variants |
| Rogue Deep Dish Plates | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $281.00 among the page's 15 variants |
| Rogue 6-Shooter Olympic Grip Plates | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $292.00 among the page's 7 variants |
| Rogue 6-Shooter Urethane Olympic Grip Plates | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $462.00 among the page's 7 variants |
| Rogue Calibrated LB Steel Plates 2.0 - Black | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $425.00 among the page's 13 variants |
| Rogue Calibrated KG Steel Plates 2.0 - Black | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $360.00 among the page's 12 variants |
| Rogue LB Change Plates | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $55.00 among the page's 6 variants; compare at price differs: recorded $55.00, read not stated |
| Rogue KG Change Plates (IWF) | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $50.00 among the page's 7 variants; compare at price differs: recorded $50.00, read not stated |
| Rogue Olympic Change Plates | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $21.00 among the page's 4 variants |
| Rogue USA Olympic Change Plates | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $38.00 among the page's 6 variants; stock change: recorded in_stock, page now states out_of_stock |
| Rogue KG Medicine Balls | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $130.00 among the page's 4 variants |
| Rogue Rubber Medicine Ball | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $50.00 among the page's 9 variants |
| D-Ball Medicine Balls | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $99.00 among the page's 9 variants |
| Rogue MK D-balls | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $143.00 among the page's 2 variants |
| Rogue Hoover Medicine Balls | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $110.00 among the page's 2 variants |
| Dynamax Medicine Balls | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $137.00 among the page's 11 variants |
| Rogue Sandbag 2.0 | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $240.00 among the page's 4 variants; 2 variants carry that price |
| Rogue Echo Sandbag 2.0 | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $144.00 among the page's 4 variants; 2 variants carry that price; compare at price differs: recorded $144.00, read not stated |
| Rogue Echo Strongman Sandbags | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $76.00 among the page's 9 variants; 2 variants carry that price; compare at price differs: recorded $76.00, read not stated |
| Rogue Color Strongman Sandbags | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $137.00 among the page's 3 variants; 2 variants carry that price |
| Rogue Cyclone Strongman Sandbags | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $174.00 among the page's 4 variants |
| Rogue Feed Sack | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $137.00 among the page's 3 variants; 2 variants carry that price |
| Rogue Gym Mats - 25 Piece Bundle | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $2,106.00 among the page's 4 variants; 2 variants carry that price |
| Regupol AktivLok Interlocking Tiles | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $16.00 among the page's 6 variants; 2 variants carry that price |
| Regupol Econ Interlocking Tiles | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $15.00 among the page's 4 variants; 2 variants carry that price |
| Regupol AktivPro Tiles | Rogue Canada | MATCH | read via page JSON-LD offer; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $336.00 among the page's 17 variants |
| 45 Degree Camber Curl selectorized machine | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $2,199.00 among the page's 2 variants |
| Northern Lights Olympic Bumper Plate Competition | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $41.32 among the page's 3 variants |
| Olympic Weight Plate with Rubber Coating | choice of 5 to 45 LB | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $3.99 among the page's 6 variants |
| Northern Lights Standard Olympic Plate, Cast Iron | choice of 2.5 to 45 LB | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $3.12 among the page's 6 variants |
| CHALK POT - ABMAT | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $29.99 among the page's 2 variants; 2 variants carry that price |
| Hexagonal rubber dumbbell choice between 5lb and 120lb | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $5.25 among the page's 33 variants |
| Neoprene dumbbell choice between 1lb and 15lb | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $3.00 among the page's 11 variants |
| Northern Lights Fixed Urethane Dumbbell | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $14.50 among the page's 21 variants |
| Neoprene Hex Dumbbells | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $3.00 among the page's 12 variants |
| Commercial Cast Iron Kettlebells Covered in Rubber | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $13.99 among the page's 10 variants |
| REACTION BALL | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $4.99 among the page's 2 variants |
| TPWOD Wall Balls | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $46.99 among the page's 3 variants |
| Matrix Lifestyle ClimbMill (Used) | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $99,999.00 among the page's 4 variants |
| Northern Lights Covered Battle Rope | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $89.99 among the page's 4 variants; stock change: recorded in_stock, page now states out_of_stock |
| Element Fitness - Medicine Ball | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $29.99 among the page's 11 variants; stock change: recorded in_stock, page now states out_of_stock |
| XM Fitness Commercial Weighted Vest | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $129.00 among the page's 3 variants |
| HyperWear Sandbell, Empty | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $4.99 among the page's 12 variants; 12 variants carry that price |
| GYM HAMMER (Sledge) | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $39.99 among the page's 2 variants |
| XM Fitness Steel Club | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $24.99 among the page's 7 variants |
| Medium Resistance Parachute | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $39.99 among the page's 2 variants |
| Element Fitness Hand Grip | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $14.99 among the page's 6 variants; 6 variants carry that price |
| TKO Adjustable Ankle Weights, 2,5 lb each, pair | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $31.99 among the page's 2 variants |
| Slam Ball choice between 60lb and 150lb | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $139.99 among the page's 6 variants; stock change: recorded in_stock, page now states out_of_stock |
| XM PRO SLAM BALLS | Fitness Depot Plus | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $14.84 among the page's 13 variants |
| Roll-Out Mats | Matsuru | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $8.49 among the page's 54 variants; 23 variants carry that price |
| Home Roll-Out Mats Pro - 12' x 12' | Matsuru | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $1,299.00 among the page's 8 variants; 4 variants carry that price; compare at price differs: recorded $1,399.00, read $1,499.00 |
| Home Roll-Out Mats - 10' x 10' | Matsuru | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $699.00 among the page's 16 variants; 8 variants carry that price |
| "Hybrid" Roll-Out Mat | Matsuru | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $149.00 among the page's 2 variants |
| Wall Mats | Matsuru | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $109.99 among the page's 8 variants; 4 variants carry that price |
| Roll-Out Wall Mat | Matsuru | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $7.99 among the page's 15 variants; 5 variants carry that price |
| "Hybrid" Wall Panel | Matsuru | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $149.99 among the page's 2 variants |
| Tatami Mats | Matsuru | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $184.00 among the page's 6 variants; 6 variants carry that price |
| Tatami Mats - 1 m x 1 m | Matsuru | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $99.99 among the page's 6 variants; 6 variants carry that price |
| Smooth Mats - 1 m x 1 m | Matsuru | MATCH | read via Shopify .js; record is missing its headline variant marker; the tracked configuration was identified by its recorded price $99.99 among the page's 5 variants; 5 variants carry that price |

## Validation gates (observe only, blocking nothing)

- PASS: Gate 1: the live reference record parses. the published catalogue at https://canadahomegym.ca/ parsed cleanly; 2137 records loaded.
- FAIL: Gate 2: the public product count in the live reference matches the count the run processed. live reference holds 2137 public products; this run processed 2033 of them; 104 not processed.
  - Dotmar Fitness: 30 products
  - Irwin Fitness: 74 products
- PASS: Gate 3: every public product carries a recorded price or an explicit out of stock state from a dated check. 2137 of 2137 public products satisfy the gate.

## Dry run alert

An alert would be sent for this run. Its exact text follows. It was NOT sent.

```
To: hancventures@gmail.com
Subject: Canada Home Gym Price Watch checker alert, 2026-12-03: validation gate or store read failure

The standalone price checker run finished with problems that need attention. In live operation this run would publish nothing and the last good catalogue would stay live.

FAILED GATE: Gate 2: the public product count in the live reference matches the count the run processed
live reference holds 2137 public products; this run processed 2033 of them; 104 not processed.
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

STORE READ FAILURES: Great Life Fitness: 175 of 175 products failed to read, over half the store's products in this run.
Products involved:
- Bowflex SelectTech 840 Kettlebell: URLError: <urlopen error timed out>
- Great Life Fitness VO3 Cast Iron Kettlebell: URLError: <urlopen error timed out>
- Force USA G10 All-In-One Trainer: URLError: <urlopen error timed out>
- Force USA G3 All-In-One Trainer: URLError: <urlopen error timed out>
- Force USA G20 All-In-One Trainer: URLError: <urlopen error timed out>
- Force USA C10 All-In-One Trainer: URLError: <urlopen error timed out>
- Force USA X15 Pro Multi Trainer, Half Rack: URLError: <urlopen error timed out>
- Spirit XT185 Treadmill: URLError: <urlopen error timed out>
- NordicTrack 1750 Treadmill - 2025 Model: URLError: <urlopen error timed out>
- Spirit XT285 Treadmill: URLError: <urlopen error timed out>
- Spirit XT385 Treadmill: URLError: <urlopen error timed out>
- Spirit XT485ENT Treadmill (Touchscreen Console): URLError: <urlopen error timed out>
- Spirit XT685 Treadmill: URLError: <urlopen error timed out>
- Sole F63 Treadmill: URLError: <urlopen error timed out>
- Xterra WS200 WalkSlim Treadmill: URLError: <urlopen error timed out>
- Sole F65 Treadmill: URLError: <urlopen error timed out>
- Sole F80 Treadmill 10.1 Touchscreen: URLError: <urlopen error timed out>
- Sole F85 Treadmill 15.6 Touchscreen: URLError: <urlopen error timed out>
- Assault Air Runner: URLError: <urlopen error timed out>
- AssaultRunner Elite: URLError: <urlopen error timed out>
- AssaultRunner Pro: URLError: <urlopen error timed out>
- Bodycraft T1050 Treadmill: URLError: <urlopen error timed out>
- Everlast T550 Folding Treadmill: URLError: <urlopen error timed out>
- Life Fitness F3 Folding Treadmill: URLError: <urlopen error timed out>
- Life Fitness RUN CX Treadmill with Track Connect 2.0 Console: URLError: <urlopen error timed out>
- Life Fitness T3 Treadmill: URLError: <urlopen error timed out>
- Life Fitness T5 Treadmill: URLError: <urlopen error timed out>
- LifeSpan TR2000i Folding Treadmill: URLError: <urlopen error timed out>
- Matrix T30 Treadmill with XR Console: URLError: <urlopen error timed out>
- Matrix T30 XER Treadmill: URLError: <urlopen error timed out>
- Matrix T30 XIR Treadmill: URLError: <urlopen error timed out>
- Matrix T50 Treadmill with XR Console: URLError: <urlopen error timed out>
- Matrix T50 XER Treadmill: URLError: <urlopen error timed out>
- Matrix T50 XIR Treadmill: URLError: <urlopen error timed out>
- Matrix T50 XUR Treadmill: URLError: <urlopen error timed out>
- Matrix T75 Treadmill with XR Console: URLError: <urlopen error timed out>
- Matrix T75 XER Treadmill: URLError: <urlopen error timed out>
- Matrix T75 XIR Treadmill: URLError: <urlopen error timed out>
- Matrix T75 XUR Treadmill: URLError: <urlopen error timed out>
- Matrix TF30 Folding Treadmill with XR Console: URLError: <urlopen error timed out>
- Matrix TF30 XER Folding Treadmill: URLError: <urlopen error timed out>
- Matrix TF30 XIR Folding Treadmill: URLError: <urlopen error timed out>
- Matrix TF50 Folding Treadmill with XR Console: URLError: <urlopen error timed out>
- Matrix TF50 XER Folding Treadmill: URLError: <urlopen error timed out>
- Matrix TF50 XIR Folding Treadmill: URLError: <urlopen error timed out>
- Matrix TF50 XUR Folding Treadmill: URLError: <urlopen error timed out>
- NordicTrack - 1250 Treadmill - NEW: URLError: <urlopen error timed out>
- NordicTrack - 2450 Treadmill - NEW 2025: URLError: <urlopen error timed out>
- NordicTrack - X16 Treadmill - NEW 2025: URLError: <urlopen error timed out>
- NordicTrack - X24 Treadmill - NEW 2025: URLError: <urlopen error timed out>
- NordicTrack 1250 Treadmill - NEW 2025: URLError: <urlopen error timed out>
- Primal Fitness WP5 Walking Pad Treadmill: URLError: <urlopen error timed out>
- Vision T600E Treadmill: URLError: <urlopen error timed out>
- Vision VT600 Treadmill: URLError: <urlopen error timed out>
- VO3 FITNESS - T30e Folding Treadmill: URLError: <urlopen error timed out>
- VO3 FITNESS - T30e Folding Treadmill: URLError: <urlopen error timed out>
- VO3 FITNESS - T50e Folding Treadmill: URLError: <urlopen error timed out>
- VO3 Fitness - T90e Premium Treadmill: URLError: <urlopen error timed out>
- Spirit XE195 Elliptical: URLError: <urlopen error timed out>
- Spirit XE295 Elliptical: URLError: <urlopen error timed out>
- Spirit XE395ENT Elliptical: URLError: <urlopen error timed out>
- Sole E35 Elliptical (Touch Screen): URLError: <urlopen error timed out>
- Bowflex Max Trainer M6: URLError: <urlopen error timed out>
- E25 Elliptical: URLError: <urlopen error timed out>
- E95 Elliptical (Touch Screen): URLError: <urlopen error timed out>
- ECT1000g Bodycraft Ellipitcal Cross Trainer: URLError: <urlopen error timed out>
- ECT400g Bodycraft Elliptical Cross Trainer: URLError: <urlopen error timed out>
- ECT500g Bodycraft Ellipitcal Cross Trainer: URLError: <urlopen error timed out>
- ECT800g Bodycraft Ellipitcal Cross Trainer: URLError: <urlopen error timed out>
- Life Fitness E1 Cross-Trainer: URLError: <urlopen error timed out>
- Life Fitness E3 Cross-Trainer: URLError: <urlopen error timed out>
- Life Fitness E3 Elliptical - Open Box: URLError: <urlopen error timed out>
- Life Fitness E5 Cross- Trainer: URLError: <urlopen error timed out>
- Matrix A30 Ascent Elliptical Trainer with XR Console: URLError: <urlopen error timed out>
- Matrix A30 XER Ascent Trainer: URLError: <urlopen error timed out>
- Matrix A30 XIR Ascent Trainer: URLError: <urlopen error timed out>
- Matrix A50 Ascent Elliptical Trainer with XR Console: URLError: <urlopen error timed out>
- Matrix A50 XER Ascent Trainer: URLError: <urlopen error timed out>
- Matrix A50 XIR Ascent Trainer: URLError: <urlopen error timed out>
- Matrix A50 XUR Ascent Trainer: URLError: <urlopen error timed out>
- Matrix E30 Elliptical with XR Console: URLError: <urlopen error timed out>
- Matrix E30 XER Elliptical: URLError: <urlopen error timed out>
- Matrix E30 XIR Elliptical: URLError: <urlopen error timed out>
- Matrix E50 Elliptical with XR Console: URLError: <urlopen error timed out>
- Matrix E50 XER Elliptical: URLError: <urlopen error timed out>
- Matrix E50 XIR Elliptical: URLError: <urlopen error timed out>
- Matrix E50 XUR Elliptical: URLError: <urlopen error timed out>
- SCT400g Bodycraft Seated Cross Trainer: URLError: <urlopen error timed out>
- VISION Fitness S60 Suspension Elliptical: URLError: <urlopen error timed out>
- VISION Fitness S70 Suspension Elliptical: URLError: <urlopen error timed out>
- Vision Fitness S700E Ascent Trainer: URLError: <urlopen error timed out>
- Vision S600E Suspension Elliptical: URLError: <urlopen error timed out>
- VO3 FITNESS - E30 Elliptical: URLError: <urlopen error timed out>
- Spirit Fitness XBU25 Upright Bike: URLError: <urlopen error timed out>
- Spirit XBU55 Upright Bike: URLError: <urlopen error timed out>
- Spirit XBR25 Recumbent Bike: URLError: <urlopen error timed out>
- Spirit XBR55ENT Recumbent Bike: URLError: <urlopen error timed out>
- Sole B54 Upright Bike: URLError: <urlopen error timed out>
- SOLE B94 Upright Cycle (New Model): URLError: <urlopen error timed out>
- Sole R52 Recumbent Bike (New Model): URLError: <urlopen error timed out>
- SOLE Fitness R92 Recumbent Cycle (New Model): URLError: <urlopen error timed out>
- Assault AirBike: URLError: <urlopen error timed out>
- Assault AirBike ELITE: URLError: <urlopen error timed out>
- Assault AirBike Pro X: URLError: <urlopen error timed out>
- CR1000ENT Recumbent Bike: URLError: <urlopen error timed out>
- EB900 Air/Magnetic Indoor Bike: URLError: <urlopen error timed out>
- FreeStep LT3 Recumbent Cross Trainer: URLError: <urlopen error timed out>
- FreeStep LT7 Recumbent Cross Trainer: URLError: <urlopen error timed out>
- Life Fitness C1 Upright Lifecycle Exercise Bike: URLError: <urlopen error timed out>
- Life Fitness C3 Upright Lifecycle Exercise Bike: URLError: <urlopen error timed out>
- Life Fitness RS1 Recumbent Step-Through Lifecycle Exercise Bike: URLError: <urlopen error timed out>
- Life Fitness RS3 Recumbent Step- Through Lifecycle Exercise Bike: URLError: <urlopen error timed out>
- Matrix R30 Recumbent Exercise Bike with XR Console: URLError: <urlopen error timed out>
- Matrix R30 XER Recumbent Bike: URLError: <urlopen error timed out>
- Matrix R30 XIR Recumbent Bike: URLError: <urlopen error timed out>
- Matrix R50 Recumbent Exercise Bike with XR Console: URLError: <urlopen error timed out>
- Spirit XBU55ENT Upright Bike: URLError: <urlopen error timed out>
- Matrix R50 XER Recumbent Bike: URLError: <urlopen error timed out>
- Matrix R50 XIR Recumbent Bike: URLError: <urlopen error timed out>
- Matrix R50 XUR Recumbent Bike: URLError: <urlopen error timed out>
- Matrix U30 Upright Exercise Bike with XR Console: URLError: <urlopen error timed out>
- Matrix U30 XER Upright Bike: URLError: <urlopen error timed out>
- Matrix U30 XIR Upright Bike: URLError: <urlopen error timed out>
- Matrix U50 Upright Exercise Bike with XR Console: URLError: <urlopen error timed out>
- Matrix U50 XER Upright Bike: URLError: <urlopen error timed out>
- Matrix U50 XIR Upright Bike: URLError: <urlopen error timed out>
- Matrix U50 XUR Upright Bike: URLError: <urlopen error timed out>
- R1000g Bodycraft Recumben Bike: URLError: <urlopen error timed out>
- R200 Bodycraft Compact Recumbent Bike: URLError: <urlopen error timed out>
- Schwinn 130 Upright Bike: URLError: <urlopen error timed out>
- Schwinn 170 Upright Bike: URLError: <urlopen error timed out>
- Schwinn 230 Recumbent Bike: URLError: <urlopen error timed out>
- VISION Fitness R60 Recumbent Bike: URLError: <urlopen error timed out>
- VISION Fitness U60 Upright Bike: URLError: <urlopen error timed out>
- Vision Recumbent R600E with E Console: URLError: <urlopen error timed out>
- Vision U600E Upright Bike with E Console: URLError: <urlopen error timed out>
- VO3 FITNESS - B30 Upright Bike: URLError: <urlopen error timed out>
- VO3 FITNESS - R30 Recumbent Bike: URLError: <urlopen error timed out>
- Spirit XIC600 Indoor Bike: URLError: <urlopen error timed out>
- Everlast EV320 Indoor Cycle / Spin Bike: URLError: <urlopen error timed out>
- Allsport SB Pro Spin Bike - FLOOR MODEL: URLError: <urlopen error timed out>
- Bowflex C6 Bike: URLError: <urlopen error timed out>
- Matrix Fitness ICR50 Indoor Cycle: URLError: <urlopen error timed out>
- NORDICTRACK - S22I STUDIO BIKE (SPIN BIKE): URLError: <urlopen error timed out>
- Progression 680 Spin Bike: URLError: <urlopen error timed out>
- Progression Pro Club 24 Spin Bike: URLError: <urlopen error timed out>
- Schwinn Airdyne AD7 Exercise Bike: URLError: <urlopen error timed out>
- SPR BodyCraft Indoor Club Group Cycle: URLError: <urlopen error timed out>
- SPR-CT Indoor Club Group Cycle: URLError: <urlopen error timed out>
- SPT-MAG BodyCraft Indoor Club Group Cycle: URLError: <urlopen error timed out>
- SPX Bodycraft Indoor Group Cycle: URLError: <urlopen error timed out>
- VO3 FITNESS - S100 Commercial Spin Bike: URLError: <urlopen error timed out>
- VO3 FITNESS - S50 Residential Spin Bike: URLError: <urlopen error timed out>
- Spirit XS895 HIIT Trainer / Incline Stepper: URLError: <urlopen error timed out>
- CSC880 StairClimber: URLError: <urlopen error timed out>
- Matrix C50 ClimbMill with XR Console: URLError: <urlopen error timed out>
- Matrix C50 XER Climbmill: URLError: <urlopen error timed out>
- Matrix C50 XIR Climbmill: URLError: <urlopen error timed out>
- Matrix C50 XUR Climbmill: URLError: <urlopen error timed out>
- Water Blocking Rowing Machine: URLError: <urlopen error timed out>
- Concept 2 RowErg Rower (Pm5 Console) - Black: URLError: <urlopen error timed out>
- Assault AirRower Elite: URLError: <urlopen error timed out>
- Spirit CRW800 H2O ROWER: URLError: <urlopen error timed out>
- Sole SR300 Air/Magnetic Rowing Machine: URLError: <urlopen error timed out>
- VO3 FITNESS - RM100 Commercial Rowing Machine: URLError: <urlopen error timed out>
- VO3 FITNESS - SK100 Ski Trainer: URLError: <urlopen error timed out>
- VO3 FITNESS - WR30 Water Rower: URLError: <urlopen error timed out>
- Xebex Fitness Air Ski Trainer Eco w/ Stand: URLError: <urlopen error timed out>
- XM FITNESS Air Skier with Platform: URLError: <urlopen error timed out>
- MA902 Bi-Lateral Calf Support Set: URLError: <urlopen error timed out>
- MA906 Hand/Wrist Stabilization Set: URLError: <urlopen error timed out>
- Spirit MA900 Rehabilitation Adjustable Crank (RAC) Upgrade Kit: URLError: <urlopen error timed out>
- Spirit MT200 Bi-Direction Treadmill: URLError: <urlopen error timed out>
- Bowflex SelectTech 552 Dumbbells: URLError: <urlopen error timed out>
- Bowflex 1090 SelectTech Dumbbells: URLError: <urlopen error timed out>

This alert was composed by the checker in dry run form. No email was sent.
```

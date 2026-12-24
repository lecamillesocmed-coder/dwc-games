# Little Pawsworth - project notes

VERSION: Little Pawsworth v2.1 - 25 Dec 2026 00:42 (Kuala Lumpur, UTC+8)

Live at https://games.dwcmagazine.com (GitHub Pages, repo `lecamillesocmed-coder/dwc-games`, custom subdomain). All files sit at the top level of the repo (no folders).
Optional sign-in, cloud saves and coin delivery use Firebase project `dwc-games`.
Game created by and copyright Michael Joseph Devlin. Trademark pending.

## File versions (check before every upload)

Newest updates go on top. Every file carries a VERSION line (database.rules.json is versioned here only). Before uploading, check each file's VERSION line matches this table; if a file is older or unstamped, stop: it is an old copy.

| File | VERSION |
|---|---|
| index.html | Little Pawsworth v2.1 - 25 Dec 2026 00:42 (Kuala Lumpur, UTC+8) |
| game.css | Little Pawsworth v2.1 - 25 Dec 2026 00:42 (Kuala Lumpur, UTC+8) |
| art.js (all drawings) | Little Pawsworth v2.1 - 25 Dec 2026 00:42 (Kuala Lumpur, UTC+8) |
| village.js (the village game) | Little Pawsworth v2.1 - 25 Dec 2026 00:42 (Kuala Lumpur, UTC+8) |
| cloud.js (sign-in, cloud save, coin delivery) | Little Pawsworth v2.1 - 25 Dec 2026 00:42 (Kuala Lumpur, UTC+8) |
| merge.js (Lorraine's Garden, new) | Little Pawsworth v2.1 - 25 Dec 2026 00:42 (Kuala Lumpur, UTC+8) |
| database.rules.json | Little Pawsworth v2.1 - 25 Dec 2026 00:42 (Kuala Lumpur, UTC+8) |
| engine.js (card game rules) | Little Pawsworth v2.0 - 24 Dec 2026 23:58 (Kuala Lumpur, UTC+8) |
| cards.js (card game screen) | Little Pawsworth v2.0 - 24 Dec 2026 23:58 (Kuala Lumpur, UTC+8) |
| badge.js (Royal Food Taster badge) | Little Pawsworth v2.0 - 24 Dec 2026 23:58 (Kuala Lumpur, UTC+8) |
| events.js (seasonal events and his lines) | Little Pawsworth v2.0 - 24 Dec 2026 23:58 (Kuala Lumpur, UTC+8) |
| CNAME | games.dwcmagazine.com |

Removed in v2.1: `match.js` (delete it from the repo).

## Build state

- v2.1 (25 Dec 2026): artwork redrawn with shading and fine ink lines, more animation (drifting clouds, birds, butterflies, rustling bushes, cat tails, swaying flowers); Match the Village replaced by Lorraine's Garden, a merge board where two of the same make the next item; coin shop with automatic coin delivery to signed-in players (switched off until COIN_SHOP_URL is set in village.js).
- v2.0.1: all files moved to the top level of the repo; index.html updated to match.
- v2.0: moved from the Shopify page to GitHub Pages; optional sign-in (Google or emailed link) with cloud save; New Year 2027 event "His New Year Resolutions" (26 Dec 2026 to 7 Jan 2027).
- Preview an event before it starts: https://games.dwcmagazine.com/?preview=ny2027
- Royal Food Taster unlock link (wet food delivery email): https://games.dwcmagazine.com/#fed
- Village saves live in the browser under the key `sfv_little_pawsworth_v1`, and in Firebase at `villages/{uid}` for signed-in players.
- Level 1 timers run in seconds (catnip 30 sec, mouse 40 sec); minutes from level 2. Three prize games a day for the card game.
- Lorraine's Garden: 7 x 6 board, energy 40 (1 back every 90 seconds, refill for 40 coins), two orders at a time. Garden chain: Seed Packet, Seedling, Catnip Sprig, Catnip Bunch, Catnip Mouse, Toy Basket. Pond chain: Tiddler, Minnow, Fish, Tuna Tin, Royal Supper, Royal Banquet.

## Firebase setup (one time)

1. Create project `dwc-games` in the Firebase console, region europe-west1 (Belgium).
2. Build > Authentication > Get started. Enable Google, and Email/Password with "Email link (passwordless sign-in)" switched on.
3. Authentication > Settings > Authorised domains: add `games.dwcmagazine.com`.
4. Build > Realtime Database > Create database (europe-west1, locked mode). Rules tab: paste `database.rules.json`, publish.
5. Project settings > Your apps > Web app. Copy the `firebaseConfig` object into `cloud.js` in place of `null` on the line `var FIREBASE_CONFIG = null;`.

## Coin shop (no codes)

Coins land in the player's account by matching the email they signed in with to the email on the Shopify order. Players must be signed in to buy; the shop says so.

1. Shopify: create the product "Little Pawsworth Coins" with one variant per pack. Set each variant's SKU to the number of coins, e.g. `500`, `1500`, `4000`.
2. Paste the product address into `village.js` on the line `var COIN_SHOP_URL = '';`. The shop appears in the game once this is set. Edit `COIN_PACKS` there if the prices change.
3. Firebase: Project settings > Service accounts > Database secrets > copy the secret.
4. Make: new scenario. Trigger: Shopify, Watch orders (paid). Iterator over the line items, filter to the coins product, then HTTP "Make a request":
   - Method: PUT
   - URL: `https://<database-name>.europe-west1.firebasedatabase.app/credits/<email key>/<order id>-<line item id>.json?auth=<database secret>`
   - Email key: the order email in lower case with every full stop replaced by a comma, `replace(lower(email); "."; ",")`
   - Body (JSON): `{"coins": <SKU as a number> * <quantity>}`
5. The wet food badge can be delivered the same way with body `{"fed": true}`, so signed-in buyers get the badge with no unlock link.
6. Each order line is credited once; the game remembers which ones it has added.

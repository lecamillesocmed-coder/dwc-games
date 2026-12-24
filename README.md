# Little Pawsworth - project notes

VERSION: Little Pawsworth v2.0 - 25 Dec 2026 00:16 (Kuala Lumpur, UTC+8)

Live at https://games.dwcmagazine.com (GitHub Pages, custom subdomain). Optional sign-in and cloud saves use Firebase project `dwc-games` (to be created).
Game created by and copyright Michael Joseph Devlin. Trademark pending.

## File versions (check before every upload)

Newest updates go on top. Every file carries a VERSION line. Before uploading, check each file's VERSION line matches this table; if a file is older or unstamped, stop: it is an old copy.

| File | VERSION |
|---|---|
| index.html | Little Pawsworth v2.0 - 25 Dec 2026 00:16 (Kuala Lumpur, UTC+8) |
| game.css | Little Pawsworth v2.0 - 24 Dec 2026 23:58 (Kuala Lumpur, UTC+8) |
| engine.js (card game rules) | Little Pawsworth v2.0 - 24 Dec 2026 23:58 (Kuala Lumpur, UTC+8) |
| art.js (all drawings) | Little Pawsworth v2.0 - 24 Dec 2026 23:58 (Kuala Lumpur, UTC+8) |
| badge.js (Royal Food Taster badge) | Little Pawsworth v2.0 - 24 Dec 2026 23:58 (Kuala Lumpur, UTC+8) |
| events.js (seasonal events and his lines) | Little Pawsworth v2.0 - 24 Dec 2026 23:58 (Kuala Lumpur, UTC+8) |
| match.js (Match the Village) | Little Pawsworth v2.0 - 24 Dec 2026 23:58 (Kuala Lumpur, UTC+8) |
| cards.js (card game screen) | Little Pawsworth v2.0 - 24 Dec 2026 23:58 (Kuala Lumpur, UTC+8) |
| cloud.js (sign-in and cloud save) | Little Pawsworth v2.0 - 24 Dec 2026 23:58 (Kuala Lumpur, UTC+8) |
| village.js (the village game) | Little Pawsworth v2.0 - 24 Dec 2026 23:58 (Kuala Lumpur, UTC+8) |
| database.rules.json | Little Pawsworth v2.0 - 24 Dec 2026 23:58 (Kuala Lumpur, UTC+8) |
| CNAME | games.dwcmagazine.com |

## Build state

- v2.0.1: all files sit at the top level of the repo (no css/ or js/ folders); index.html updated to match.
- v2.0: moved from the Shopify page to GitHub Pages; optional sign-in (Google or emailed link) with cloud save; New Year 2027 event "His New Year Resolutions" (26 Dec 2026 to 7 Jan 2027).
- Preview an event before it starts: https://games.dwcmagazine.com/?preview=ny2027
- Royal Food Taster unlock link (wet food delivery email): https://games.dwcmagazine.com/#fed
- Village saves live in the browser under the key `sfv_little_pawsworth_v1`, and in Firebase at `villages/{uid}` for signed-in players.
- Level 1 timers run in seconds (catnip 30 sec, mouse 40 sec); minutes from level 2.
- Three prize games a day each for the card game and Match the Village.

## Firebase setup (one time)

1. Create project `dwc-games` in the Firebase console, region europe-west1 (Belgium).
2. Build > Authentication > Get started. Enable Google, and Email/Password with "Email link (passwordless sign-in)" switched on.
3. Authentication > Settings > Authorised domains: add `games.dwcmagazine.com`.
4. Build > Realtime Database > Create database (europe-west1, locked mode). Rules tab: paste `database.rules.json`, publish.
5. Project settings > Your apps > Web app. Copy the `firebaseConfig` object into `js/cloud.js` in place of `null` on the line `var FIREBASE_CONFIG = null;`.

# Sipdeck — backlog

> Tvärprojekt-prio: se `../master-backlog.md`, uppdatera båda vid ändring.

Ordered by priority. Work top-down; each item is meant to be finishable in one focused
agent session. Story/AC references point into docs/PRODUCT.md.

## v1 (the cut line is explicit below)

Items 1–12 ✅ done 2026-07-19 (see HANDOFF.md "Current state"). Next up: item 13.

1. ✅ **Scaffold** — `index.html` (inline the contents of `design/tokens.css` into
   `<style>`, inline `design/wordmark.svg` in the header), `app.js` (pure functions on
   top, exported for test), hash views `#/` deck, `#/favoriter`, `#/skafferi`,
   `#/installningar`; state load/save to localStorage key `sipdeck` (blob shape in
   docs/PRODUCT.md). Mobile-first bottom nav, recept/Årshjul conventions. Visual identity is
   final (`design/README.md`) — use it, don't reinvent tokens or motion curves.
2. ✅ **Data schema + validator + first 10 drinks** — `drinks.json` per docs/PRODUCT.md schema;
   validator in `test.js` (unique ids, every ingredient id resolvable, `essential`
   explicit, `ml` xor `qty`+`unit`, method en+sv). 10 well-known IBA drinks as seed.
3. ✅ **Unit engine** — pure functions: linear scaling, cl/ml/oz conversion, bar rounding
   (oz ¼ with vulgar fractions, cl 0,5, ml 5), sv/en number formatting, non-convertible
   units passthrough. Full `test.js` coverage. (B2, B3, F1 formatting)
4. ✅ **Deck + swipe physics + flip** — card stack, pointer-event drag, thresholds,
   spring-back, left = requeue, right = save, tap-flip with recipe back, serving stepper
   + unit toggle on the back. Committed swipes promote the existing live cards with the
   list motion curve; the deck view is not re-rendered between cards. Native image drag
   and text selection are suppressed; Arrow Left/Right use the same live swipe path. (Epic A, B)
5. ✅ **Favorites view** — compact rows with real art, continuous illustrated recipe
   detail, transient ingredient checkmarks, readable clipboard copy, un-favorite and a
   history-aware detail route whose Back action returns to the favorite list. (C1)
6. ✅ **Filters** — `bar` toggle + base-spirit select, deck rebuild + reshuffle, match count,
   empty state. (D1, D2)
7. ✅ **Pantry + "what can I make"** — grouped checklist, essential-subset match, combinable
   with filters. (E1, E2)
8. ✅ **i18n** — EN/SV string table, language toggle, browser-language default, sv typography
   rules enforced in one format layer. Settings persists `settings.lang`; navigation,
   taxonomy labels, controls and accessibility labels all route through `t()`. (F1)
9. ✅ **Image pipeline + placeholders** — frozen `gpt-image-2` reference workflow in
   HANDOFF.md, exact 640×800 WebP outputs at 8–68 kB, complete id coverage and lazy
   loading for the top four cards. Resilient inline SVG silhouettes cover all 13 glass
   values used by the seed, with close-family silhouettes reused where appropriate. (G1)
10. ✅ **Full drink seed** — 93 source-audited recipes and 149 normalized ingredients,
    with EN/SV methods, reviewed `bar` flags and unique direct published sources. All 93
    recipes were rechecked against their live source pages on 2026-07-23. All 93 ids have
    curated source illustrations and exact 640×800 production WebPs at ≤ 80 kB. The original 26
    sources and production files, plus the preexisting Manhattan source, were preserved.
11. ✅ **PWA manifest + icons** — relative paths, standalone. Export PNGs from
    `design/icon.svg` (192/512/apple-touch/maskable, on `#FBF7EF` except maskable which
    is full-bleed) and from `design/favicon.svg` (16/32) — see `design/README.md` for
    which file backs which size; don't rescale `icon.svg` down to 48/16. (H1)
12. ✅ **Spinning wheel + artwork pipeline** — a starting-page mini-wheel opens the
    localized full-screen `#/hjul` order chooser. Five visit-local drunkenness levels build
    exactly 12 visible sectors with tested contents/weights; the highest level shows seven
    water sectors and always lands on water. Includes exact landing geometry, re-spin/New
    wheel behavior, sound/mute, ticking, one landing haptic, reduced-motion handling,
    repeat safety copy and 13 optimized illustrations with reusable local masters. (J1)
13. ✅ **Strict normal-bar audit** (done 2026-07-19, see docs/BAR-AUDIT.md: 37 stay `bar: true`,
    20 flipped, exact allowlist under regression) — research the reliably stocked baseline at representative
    ordinary, non-specialist bars, then reassess every drink currently marked `bar: true`.
    Review all essential ingredients drink by drink; IBA status and cocktail-bar availability
    are not sufficient. If a normal bar is unlikely to stock or routinely prep even one
    required spirit, liqueur, fortified wine, bitters, syrup, purée, juice, herb or other
    ingredient, set the drink to `bar: false`. Record a concise decision and blocking
    ingredient(s) for every reviewed drink, add regression coverage for the final allowlist,
    and do not change recipes, ingredients or the 93-drink seed. (D1)
14. ✅ **Performance pass + deploy** (done 2026-07-19) — static budgets, local HTTP smoke and
    Cloudflare Pages upload, plus the throttled-phone trace and live mobile smoke via
    Playwright CDP against both production origins: cold 4G load 1,8 s / LCP 1,9 s
    (budget < 2,5 s), repeat 0,3–0,4 s (budget < 1 s), full interaction/wheel/console pass
    green. Details in HANDOFF.md "v1 close-out". **v1 cut is closed.**

——————————— **v1 CUT — everything below ships after v1 is live** ———————————

## v1.1 — closed 2026-07-20 (all three items done)

15. ✅ **Accounts + sync** (done 2026-07-20) — Firebase project `sipdeck` + Cloudflare Worker
    `sipdeck-api` + D1 `users(id, firebase_uid UNIQUE, state)`, `GET/PUT /state` +
    `DELETE /account`, JWT verification lifted nearly verbatim from recept's worker,
    debounced (800 ms) whole-blob PUT, server-wins-on-load, logged-out untouched.
    Google Sign-In only (email/password skipped as YAGNI for a "Patrik + friends" v1.1 —
    the locked decision said "email+password and/or Google", either satisfies it).
16. ✅ **Deep links** (done 2026-07-20) — `#/drink/<id>` opens the continuous illustrated
    detail directly (reuses the favorite-detail view), with a Save/Remove favorite toggle
    and a Back that returns to the deck (not the favorites list) when reached this way.
17. ✅ **Security review of accounts + sync** (done 2026-07-20) — `security-review` skill run
    plus an independent sub-agent cross-check against `worker.js` (JWT verify, D1 access,
    `/account` deletion) and `app.js`'s auth/sync code. No HIGH/MEDIUM findings: queries
    parameterized, rows scoped by JWT-verified `firebase_uid` (no IDOR), RS256 pinned before
    key lookup (no alg confusion), `esc()`/`normalizeState()` cover all new rendered/synced
    fields (no XSS), CORS is safe given Bearer-token (not cookie) auth. One sub-threshold
    note logged in HANDOFF.md, not a security bug (no token revocation check — accepted JWT
    tradeoff). The other sub-threshold note — `/account` delete ordering could orphan a D1
    row if `fbUser.delete()` failed — was fixed same day: `fbUser.delete()` now runs first
    (using a pre-fetched token for the fire-and-forget D1 cleanup after), so a failed
    Firebase call leaves the D1 row fully intact instead.

## v1.2 — closed 2026-07-20 (items 18-19 done)

18. ✅ **Email + password sign-in** (done 2026-07-20) — added as a second sign-in method
    alongside Google, same Firebase project, zero Worker/D1 changes. `accountSection()`
    gained an `#emailForm` (email + password fields, Log in/Create account/Forgot password)
    next to the existing Google button when logged out; logged-in view unchanged. Firebase
    console step done via MCP: `firebase_init` with `auth.providers.emailPassword: true`,
    then `firebase_deploy(only: "auth")` to provision the remote Identity Platform config
    (same gotcha Google hit in BACKLOG 15). `app.js` grew to 66,096 bytes, so the `test.js`
    budget was bumped again, 65 kB → 67 kB. `node test.js`: 4,308 green. Playwright-verified
    on local HTTP (phone viewport): register, log out, log in with the same credentials,
    forgot-password (reset email sent, confirmed by the success message), and account
    deletion — all with zero console errors. No error-code i18n map was added (matches the
    existing ponytail decision for the Google/delete flow: raw Firebase `err.message`, add
    translation only if real users hit it often).

19. ✅ **Account linking** (done 2026-07-20, requested same session after 18) — lets a couple
    share one account across both sign-in methods instead of ending up with two separate
    accounts (registering email/password on an email already used by a Google account fails
    with `auth/email-already-in-use`, Firebase's default duplicate-email prevention; there was
    previously no way to combine them). Signed-in `accountSection()` now shows a "Link Google
    sign-in" button (`fb.linkWithPopup`) when the account has no `google.com` provider, or a
    "Create password" form (`fb.updatePassword`, adds the `password` provider to a Google-only
    account per Firebase's account-linking semantics — same call recept already uses in
    production) when it has no `password` provider; neither shows once both are present. Zero
    Worker/D1 changes. `app.js` grew to 67,422 bytes, `test.js` budget bumped again, 67 kB →
    68 kB. `node test.js`: 4,308 green. Playwright-verified on local HTTP: registering a
    password account shows exactly the "Link Google sign-in" button (not the password form,
    since one already exists); clicking it opens the correct Firebase popup
    (`authType=linkViaPopup`, confirming the link flow and not a fresh sign-in); an
    unexpected `auth/credential-already-in-use` response (the automated browser's cached
    Google session was already linked to a different Firebase user) surfaced cleanly in
    `#accError` with zero console errors or crashes, which incidentally verified the failure
    path too. Test account deleted after. The Google-account → add-password direction
    (`pwForm`/`updatePassword`) was not exercised end-to-end — same limitation as BACKLOG 15's
    real Google login, needs real credentials, left for the user's own first try.

## v1.3 — closed 2026-07-20 (item 20 done)

20. ✅ **Pantry-awareness + sync merge bugfix** (done 2026-07-20, grilled via `/grilling`
    before building) — new pure `missingIngredients(drink, pantry)` shared by three pieces:
    favorite list rows show a muted "Saknar: X"/"Missing: X" badge (names when 1-2 essentials
    are missing, "Saknar 3+" beyond that), the favorite detail view mutes missing-essential
    ingredient rows (`--sd-ink-2`, deliberately not the save/skip gesture colors) alongside
    the pre-existing `favChecked` mixing-checkoff (kept fully separate, both classes coexist
    on a row), and the pantry view gained a "Nästan klara"/"Almost there" section listing
    drinks missing exactly one essential ingredient, linking via the existing `#/drink/<id>`
    deep link. Also fixed BACKLOG 15's known accepted-limitation edge case: `pullState()` used
    to unconditionally overwrite local state with server state on login, silently discarding
    pantry/favorite edits made while logged out (they're never pushed, since `save()` only
    pushes when `fbUser` is set). `pullState()` now unions `favorites`/`pantry` via a new pure
    `mergeState(local, server)` and pushes the merged result back; `settings` stays
    server-wins (scalar values, union doesn't apply). No new state keys, no Worker/D1 changes.
    `app.js` grew to 69,641 bytes, `test.js` budget bumped 68 kB → 70 kB. `node test.js`:
    4,315 green (7 new: `missingIngredients` and `mergeState` cases). Playwright-verified on
    local HTTP (phone viewport) with a seeded pantry/favorites state covering 0/1/2/3+-missing
    drinks in both SV and EN: badge text, "Nästan klara" list + working deep links, the
    `.pantry-missing` muted class (confirmed via computed style) coexisting with `.done` on
    the same row, zero console errors. The merge fix itself is unit-tested only — a live
    two-device logged-out-edit-then-login run against the real Worker needs real Firebase
    credentials (same standing limitation as BACKLOG 15/18/19's real-login gaps).

## v1.4 — closed 2026-07-21 (item 21 done)

21. ✅ **Catalog search** (done 2026-07-21) — a full-catalog "find a specific drink" search,
    distinct from filtering the saved favorites list: the ask was to look up any of the 93
    drinks by name or ingredient, to read the recipe or add it as a favorite, not to narrow
    down what's already saved. Placement was grilled first (deck filter box risked feeling
    crowded, a favorites-only filter didn't cover "not yet a favorite" drinks); landed on the
    same pattern the wheel already established: a header icon (`#searchEntry`, visible on
    every tab except while the wheel or search screen itself is open) opens a full-screen
    `#/sok` route reusing `.wheel-screen`/`.wheel-topbar` for the shell. New pure
    `searchHaystack(drink, ingredientNames)` + `matchesSearch(haystack, query)` match on drink
    name and current-language ingredient names (substring, case-insensitive); results reuse the
    existing `.fav-open`/`data-id` open-detail pattern (already shared by the favorites list and
    the wheel result) straight into the `#/favoriter/<id>` detail view, so Save/Remove and the
    full recipe need no new code. `render()` only clears the transient `searchQuery` when
    leaving both the search route and any detail peek (`detailId === null`), mirroring the
    existing wheel-visit-survives-a-peek guard — first pass missed this and lost the typed query
    on Back after opening a result, caught and fixed via Playwright before shipping. Live-as-you-
    type filtering re-renders the whole view (same architecture as every other control), so the
    input handler saves/restores focus and cursor position around `render()` to avoid dropping
    keystrokes. Zero Worker/D1/state-shape changes (search state is transient, not persisted).
    `app.js` grew to 73,504 bytes, `test.js` budget bumped 71 kB → 74 kB. `node test.js`: 4,321
    green (7 new: `searchHaystack`/`matchesSearch` cases). Playwright-verified on local HTTP
    (phone viewport): open search from Kortlek and from Favoriter (Back returns to whichever tab
    it was opened from, not always the deck), live-filtered results including a same-name
    substring false-positive check ("gin" matching "ginger" ingredients — accepted, standard
    substring-search behavior), opening a result shows the correct recipe with a working Save
    button, no-match empty state, and query+results surviving a result-detail round trip. Zero
    console errors throughout.

## v1.5 — closed 2026-07-21 (item 22 done)

22. ✅ **Wheel preferences** (done 2026-07-21) — restrict what the spinning wheel can land on
    to your own taste, instead of always the full fixed catalog. Grilled first (`/grilling`):
    resolved the opt-in/opt-out mismatch between cocktail favorites (empty by default) and
    beer/wine/shot outcomes (start fully checked, since unchecking is the deliberate action
    here), where the UI lives (Settings, next to each other, not the Favorites tab), and what
    happens when a pool empties out (never break the lineup). Two independent toggles, both new
    `state.settings` fields, both last-write-wins on sync like every other setting: (1) "Bara
    favoritdrinkar" checkbox — when on, `buildSpinLineup`'s cocktail slots draw first from
    `state.favorites` (still intersected with `bar:true`, same pool the wheel already used), and
    silently top up from the full `bar:true` catalog — no repeats — whenever unique favorites
    can't fill every cocktail slot on their own; zero favorites behaves exactly like the toggle
    being off. (2) Per-outcome checkboxes for the three non-cocktail wheel categories (beer/cider,
    wine, shot outcomes from `wheel.json`), all checked by default; unchecking every outcome in a
    category doesn't break the lineup, it redirects that mood's slots to extra cocktail draws
    instead (`buildSpinLineup` precomputes "dead" category slots before sampling so the cocktail
    pick count still lands on exactly 12). `app.js` grew to 78,377 bytes; `test.js` budget bumped
    74 kB → 79 kB, 14 new cases (favorites-only sufficient/insufficient/zero-favorites parity,
    excluded-category fallback, `defaultState`/`normalizeState` round-trips). `node test.js`:
    4,335 green. Chrome DevTools MCP-verified on local HTTP: both settings persist across reload,
    wheel renders and spins with a shot excluded and favorites-only on with zero favorites saved
    (full-catalog fallback, no crash), zero console errors. Follow-up same day: moved the Konto
    (account/sign-in) section up so it sits above both wheel-preference blocks instead of after
    them — `viewSettings()` now renders `<dl class="settings">` (language/unit/servings/filters)
    → `accountSection()` → a second `<dl class="settings">` (wheel favorites-only) → the outcome
    checkboxes. Purely a markup reorder, no new strings or state.

23. ✅ **Conflict-safe sync + account deletion hardening** (done 2026-07-23) — D1 state writes
    now use an SHA-256 state tag and atomic compare-and-swap. The client keeps a per-account
    last-synced base and three-way merges a `409`, so independent edits survive and removed
    favorites/pantry entries stay removed. Account deletion awaits the D1 wipe before Firebase
    deletion; a two-hour tombstone blocks still-valid tokens from recreating the row and an
    hourly Worker cron purges it. JWT checks now include `iat`/`auth_time`, and an unknown
    `kid` triggers one rate-limited JWKS refresh.

24. ✅ **Global privacy baseline** (done 2026-07-23) — Added a bilingual privacy, storage,
    terms and responsible-alcohol page linked from both account states. Google Fonts are
    self-hosted and Firebase is loaded only when account functionality is used. No client
    analytics, advertising, cookie banner or age popup was added. The current D1 database
    has no EU jurisdiction lock; moving it to a newly created EU-jurisdiction database is a
    separate production migration, not a silent configuration change.

25. ✅ **Premium wheel transition + current device matrix** (done 2026-07-24) — Gave the
    full-wheel pointer its own View Transition layer so it enters after the expanding disc
    and exits before the disc shrinks. Firefox keeps native same-document View Transitions
    but uses a compositor-safe fade-only snapshot path instead of nested transforms; the CSS
    fallback remains for browsers without View Transitions with a 900 ms lifetime, and
    reduced motion removes the pointer animation. Added a Firefox-specific regression test,
    updated mobile Safari emulation from iPhone 13 to iPhone 15 Pro, and cache-busted
    `app.js?v=1.12`. Firefox passes 3/3 locally and against the isolated Cloudflare preview;
    ten repeated open/close cycles retained the native shared-element geometry without
    clipping or console errors.

26. ✅ **Vibekollen follow-up: accessibility, metadata and Pages headers** (done
    2026-07-24) — Verified the scanner against project code and live responses before
    changing anything. The deck now removes non-top cards and hidden faces from keyboard
    and accessibility traversal with native `inert`, exposes only the current face through
    `aria-hidden`, flips with Enter/Space, preserves Arrow Left/Right and focus promotion,
    marks active units with `aria-pressed`, and gives missing ingredients both text/ARIA and
    non-color visual cues. Account feedback is a polite live region associated with its
    fields. Added localized hidden H1s, canonical links for both HTML pages, Cloudflare Pages
    `_headers` (`nosniff`, clickjacking/referrer/permissions policies, minimal enforced CSP,
    fuller CSP Report-Only), and `tests/a11y.spec.js`. `node test.js`: 4,936 green; Chromium
    accessibility 2/2 and wheel 2/2 green; non-Firefox browser matrix green. Firefox wheel
    tests pass 3/3 outside the managed Windows sandbox; inside it, Firefox cannot spawn its
    tab subprocess before navigation.

## v2 / ideas (unordered)

The numbered v1–v1.5 items above stay as they are: they are the shipped record, and
their numbers are cross-referenced from this file and from `HANDOFF.md`. Only what is
genuinely open is written as a task checkbox, which is also what the project cockpit
counts.

- [x] (verified 2026-10-06 with `curl`: HTTP answers 301 to HTTPS, and `buildapp.se/sipdeck/` carries the `_headers` set plus HSTS `max-age=15552000` without `includeSubDomains`; the Report-Only CSP is not mirrored, see CSP promotion) **Canonical-domain transport/header follow-up**: `buildapp.se/sipdeck/` is currently
  Cloudflare-fronted but exposes GitHub Pages/Fastly origin behavior. Configure permanent
  HTTP→HTTPS and mirror `_headers` at that external proxy/zone. Inventory every
  `buildapp.se` subdomain before any HSTS `includeSubDomains` rollout.
- [ ] **CSP promotion**: exercise Firebase email/Google sign-in and sync on a deployed preview,
  inspect the Report-Only console/reports, then narrow and promote directives only if no
  required origin is blocked.
- [ ] Richer filter UI over existing tags: style, strength.
- [x] (built 2026-11-01, `filters.alcoholFree`, chip `alcohol-free`; owner's decision 2026-11-01: an alcohol-free drink without a family, such as Spa Water, stays in the normal deck so it is not missed, variants stay behind the filter or the variant row) **Alcohol-free mode**: separate boolean toggle (same pattern as the `bar` filter, D1),
  off by default. Mixing mocktails into the normal deck unprompted isn't wanted (nobody
  asked for tequila-free surprises); an explicit "Alkoholfritt"/"Alcohol-free" toggle that
  only shows alcohol-free-tagged drinks is the actual ask.
- [x] (built 2026-11-01, variants in each family with their own published source; drinks without a published recipe have none) Fill out alcohol-free-tagged drinks in the seed — only worth doing once the toggle
  above exists, otherwise they're stuck behind a tag nothing filters on.
- [x] (built 2026-10-06, live 2026-10-11: `freshFirst` puts the last 12 top cards of the visit at the back of every new shuffle, in shuffled order; in memory only, a reload starts fresh) Weighted shuffle: bias the deck shuffle away from recently-surfaced top drinks
  (recency-only, no new data, pure shuffle-logic tweak).
- [x] ~~Custom domain once the name is final.~~ Done 2026-07-21: live at buildapp.se/sipdeck.
- [ ] Service worker/offline (only if real-world use shows the need — recept precedent).
- [ ] Shake-to-shuffle (progressive enhancement only). Haptics on save built 2026-10-06 (`navigator.vibrate(12)` in `flyOff`, Android only; unverified on a real phone). Shake is left: iOS needs a motion-permission prompt, which is a UI decision, and it cannot be verified without a device.
- [x] (built 2026-11-01) More recipes for well-known drinks.
- [ ] Homemade syrups as a guide (grenadine, orgeat, demerara): many new recipes use them, Anders Erickson has the recipes (videos CvEDhkR6K14, vGBMrJgjZB4).
- [x] (decided 2026-12-23 on branch `kvot/2026-12-23`, not live until merged: nine set to true, Gin Sour stays false for its egg white, reasons in docs/BAR-AUDIT.md; `node test.js` green) Candidates for `bar: true`, each needs a BAR-AUDIT decision: Gin Sour, Screwdriver, Godmother, Negroni Sbagliato, Vodka Martini, Jack & Coke, Vodka Cranberry, Campari Soda, Campari Tonic, Kamikaze.
- [x] (shipped 2026-09-25 as F1: `families` in `drinks.json`, `groupFamilies`/`deckCards`, the variant control on the card back) **Variations on a card**: when several drinks are very close to each other, fold them
  into one card as playful variations rather than near-duplicate entries.
- [x] (built 2026-10-06: from two glasses, the recipe on the card back and in the detail view shows "Sats: 48 cl totalt, 24 cl per glas", in litres from 1 l, with "före toppning" when the recipe has a top-up line; `batchText` in `app.js`) **Batch volumes**: total liquid across X drinks and how much goes in each glass, so a
  batch can be mixed as X litres and split into Y per glass.

## Hemma och Flaskor, beslutat 2026-10-04

Gemensam specifikation: [Flaskor ADR 0001](../flaskor/docs/adr/0001-sipdeck-hemma.md). Byggt och live 2026-10-06 (PR #25, squash `cfce434`). Ägar-QA med riktig inloggning återstår, punkterna står i Flaskors `HANDOFF.md`. Flaskors backlog äger flask-/hushållssidan; uppgifterna här äger Sipdecks sida.

- [x] `[P1]` (byggt 2026-10-06, `coverage` i `app.js`, relationerna i `drinks.json`) Inventarieingredienser skilda från receptkrav; riktade relationer för uppfyller, beredning och tydligt märkta ersättningar. Samma matcher i alla receptvyer och egna drinkar.
- [x] `[P1]` (byggt 2026-10-06, `bridgeHome`, Workerns `PUT /state`) Versionsstyrd migrering av befintligt skafferi, separata tillgänglighetskällor och konflikt-/bakåtkompatibilitet utan dataförlust.
- [x] `[P1]` (byggt 2026-10-06, `#/hemma`) Hemma/At home med innehav först, Barskåp och Övriga ingredienser, sök/lägg till, förklarad matchning och gamla djuplänkar kvar.
- [x] `[P1]` (byggt 2026-10-06, klienten mot Flaskors Worker, `tests/home.spec.js` med stubbat API) Valfri Flaskor-koppling med granskning av klassificering, källmärkning, uppdatering, nätfel, frånkoppling och återkallad behörighet. Kontextlänk från Flaskor (`#/med/`).
- [x] `[P2]` (byggt 2026-10-06) Inköpshjälp efter favoritdrinkar, separat inköpsland och svensk Systembolagsväg med produktval före önskelista.
- [x] `[P1]` (2026-10-06) ADR:s acceptanstester i `test.js` och `tests/home.spec.js`, browser-QA lokalt, utrullningsplan i Flaskors `HANDOFF.md`.
- [ ] `[P1]` **Ägaren:** granska PR:n och godkänn merge enligt ordningen i Flaskors `HANDOFF.md` (Workern före frontenden). Sedan ägar-QA med riktig inloggning.
- [ ] `[P2]` Ägarens läsning av relationerna och produktreglerna i `drinks.json` (sammanfattade i Flaskors `HANDOFF.md` §Val tagna). De är granskade av agenten, inte av en bartender.
- [ ] `[P3]` Hemma-listans grupper följer ingrediensens `group`, så bitter och vin ligger under Skafferivaror i bläddringen men i Barskåp i innehavet. Flytta dem om det stör.

## Known accepted limitations

- A first login without a stored sync baseline still unions local and remote lists once;
  subsequent syncs use conflict-safe three-way merge.
- Pantry matching was id-exact until 2026-10-06; ADR 0001 (above) replaced it.
- At home on that branch: what is added in the new version is not shown by a client from before it (its `pantry` list is left as it was), and a different person signing in on a shared browser still merges the local state into theirs, as favorites always have.
- No image = the drink's glass silhouette forever; acceptable for future additions and
  tracked per drink by file absence. All 93 current drinks have complete production art.

## Granskning 2026-09-16

Fynd från cockpitens granskningskolumner (Lighthouse mobil, W3C, UX-skript, headers, TLS, OWASP). Mätvärdena står under `## Audits` i CONTEXT.md.

- [x] `[P2]` **PR #15 mergad 2026-09-16** (squash `0fbef8f`: bottennav, logga, filterväljare 44 px; kortens stegare, enheter och portioner 48 px eftersom korten ritas skalade; lokalt mätt: 2 ytor kvar, kryssrutorna där etiketten är ytan). UX, Fitts: 21 tryckytor under 44 px på telefon (390 px): portionsstegaren 24 px, rubrikraden 23 till 37 px. Skriptet `ux-checks.mjs` listar dem.
- [x] `[P3]` (kontrollerat 2026-10-06: W3C Nu och CSS-validatorn mot buildapp.se/sipdeck ger nu 1 CSS-fel, `paint-order` på hjulets sektoretiketter, en giltig SVG 2-egenskap som validatorn inte känner; `info.html` 0 fel. Inget riktigt fel.) W3C: 29 CSS-fel, stickprovet är `view-transition-name` och `::view-transition-*` som validatorn inte känner. Kontrollera att inget riktigt fel gömmer sig bland dem.

## UX-audit 2026-09-24

Från aifabriken `tools/audit-run.mjs ux` (skripthalvan av skillen ux-audit, mobil, hemsidan, utan --interact). Warn, inte fail: allt nedan klarar WCAG 2.5.8, men UX-ribban är 44 px.

- [x] `[P3]` (kontrollerat lokalt 2026-10-06 i Chrome på 390 px: ingen INPUT under 44 px på startsidan längre, och "12,5" tas emot i mängdfältet i `#/egen` och i portionsfältet, som avrundar till 13) "INPUT" 16 px (med luft runt, klarar WCAG). Decimalkontrollen (Postel) kräver `--interact` mot en lokal eller demo-instans, aldrig produktion med riktiga användare.

## OWASP-granskning 2026-10-20

Kodgranskning av `5df59d8` (origin/main plus Playwright-uppdateringen) med Gemini 4 Argon genom aifabriken `tools/owasp-lane.mjs`, 629 s, 586 000 tokens. Claude kontrollerade varje fynd mot koden; inget påhittat. Ingen live-probe. Workerändringar kräver ägarens klartecken före deploy (riktiga användare).

- [x] `[P1]` (rättat i koden 2026-10-21 av Argon, granskat av Claude: id max 64 tecken för alla metoder, ny rad nekas med 413 vid 200 rader per konto, befintlig rad kan alltid raderas; deployat 2026-10-21 (Worker `aa3b3e00`, appen via #32)) **Medium, A04:** `DELETE /drinks/:id` (`worker/worker.js:206,226`) skapar en gravstensrad för vilket id som helst, utan längdgräns (bara `KEBAB`) och utan räkning mot `MAX_DRINKS`. Ett gratiskonto kan fylla `user_drinks` och dra D1-skrivningar ur den delade Cloudflare-poolen. Rättning: `id.length <= 64` för alla metoder, och DELETE bara som `UPDATE` av en befintlig rad (eller tak på totala rader).
- [x] `[P1]` (rättat i koden 2026-10-21 med ett globalt tak i stället: max 50 förslag per dygn från alla konton, sedan 429 utan mejl; deployat 2026-10-21 (Worker `aa3b3e00`, appen via #32). `email_verified` krävs inte, eftersom appen aldrig skickar verifieringsmejl och kravet skulle stänga ute alla e-postkonton. Första-drinken-mejlet har inget dygnstak, eftersom `user_drinks` saknar serverns tidsstämpel; det är ett mejl per konto och Firebase stryper registreringar per IP) **Medium, A04:** Inget krav på `email_verified` i `verifyFirebaseToken` (`worker/worker.js:99-118`), och e-post/lösenord är påslaget (`firebase.json`). Gränsen fem förslag per dygn gäller per konto, så nya konton i serie skickar obegränsat med mejl via `env.MAIL` (`suggestionMail`, `firstDrinkMail`). Rättning: kräv `email_verified` (Google-konton har det) för `POST /suggestions` och första-drinken-mejlet, plus ett globalt dygnstak före mejl.
- [x] `[P2]` (b rättad 2026-10-21 av Argon, granskad och korrigerad av Claude: `pulledState()` slår ihop även mot `state: null`, behåller webbläsarens inställningar men aldrig förra användarens Flaskor-länk och val; deployad 2026-10-21; (a) rättad 2026-10-22 av Argon, granskad av Claude: utloggning rensar egna drinkar ur webbläsaren, en gäst behåller sina enligt ägarens beslut) **Low, A01:** Delad webbläsare. (a) Utloggning rensar inte `sipdeck.custom` (`app.js`, `onAuthStateChanged`), och nästa konto som loggar in laddar upp de egna drinkarna som sina via `pullCustom()`. (b) När servern svarar `state: null` (nytt konto) hoppar `pullState()` över `mergeState()`, och `flushState()` skriver förra kontots `home.flaskor` och `home.picks` till det nya, trots att `mergeState` säger att de hör till kontot. Rättning: kör `mergeState(state, remote)` även när `data.state` är null; rensa egna drinkar och `home.flaskor`/`picks` vid utloggning (beslut: ska utloggade lokala ändringar följa med? Se Known accepted limitations).
- [x] `[P2]` (rättat 2026-10-21 av Argon, granskat av Claude: `DELETE /account` svarar 401 `requires-recent-login` före all dataändring när `auth_time` är äldre än 300 s, klienten anropar Workern före Flaskor-avlänkningen och visar "Logga ut och logga in igen innan du raderar kontot."; deployat 2026-10-21 (Worker `aa3b3e00`, appen via #32)) **Low, A07:** Kontoraderingen (`app.js`, `delete-confirm`) tömmer D1 före `user.delete()` (medvetet sedan `a66c15d`). Är inloggningen äldre än fem minuter kastar Firebase `requires-recent-login`, som visas som `auth_generic`; Firebase-kontot lever kvar, och när gravstenen städats efter två timmar skapas raden igen och lokal data laddas upp. Rättning: kräv färsk `auth_time` i `DELETE /account` och be om ny inloggning (`requires-recent-login` i `AUTH_ERRORS`).
- [x] `[P3]` (rättat i koden 2026-10-21: `PUT /state` sparar bara `v, favorites, pantry, settings, home`, samma nycklar som klientens `normalizeState`; egna drinkar sparas med `custom: true`, `bar: false` och utan `art`; deployat 2026-10-21 (Worker `aa3b3e00`, appen via #32)) **Low, A08:** `PUT /state` sparar bloben ordagrant, så `deletedAt` i den låser och raderar det egna kontot; `PUT /drinks/:id` tar emot `custom: false`, `bar: true` och `art`. Bara självskada i egen klient. Rättning: spara bara kända nycklar; tvinga `custom: true`, `bar: false` och ta bort `art` på egna drinkar.
- [x] `[P3]` (rättat 2026-12-23 på grenen `kvot/2026-12-23`, inte live före merge: Google-knappen i Chrome gav tre överträdelser före och noll efter, fram till Googles kontoväljare; `test.js` låser `frame-src` till `authDomain`; den skarpa CSP-raden orörd) **Low, A05:** Report-Only-CSP:ns `frame-src` pekar på `sipdeck.firebaseapp.com`, men `authDomain` är `sipdeck.buildapp.se` sedan bytet, och `https://apis.google.com` saknas. Hör till punkten **CSP promotion** ovan.

Sunt enligt granskningen och stickprov: alla D1-frågor parametriserade och avgränsade av `claims.sub`; JWT med fast RS256 och `aud`/`iss`/`exp`/`iat`/`auth_time`; admin-token jämförs som SHA-256; `esc()` på allt i `innerHTML`; CORS `*` utan cookies; storleksgränser på alla PUT/POST; ingen SSRF.

## Snabbstart i Hemma 2026-12-29

På den lokala grenen `forska2-prov/2026-12-29` (innehåller `forska2/2026-12-29`), inte live. Bevis och val står i HANDOFF.

- [x] (byggt 2026-12-29, `tests/home.spec.js` och `test.js` gröna) **Snabbstart:** en ny gäst trycker på Gin och Tonic water i Hemma och ser Gin and Tonic med bild, utan att skriva eller logga in.
- [x] (byggt 2026-12-26 i `e78109c`, med på grenen) **Bästa nästa flaska** räknad på hela katalogen.
- [x] (rättat 2026-12-29, test i `test.js` rött utan ändringen) **Bästa nästa flaska lovade drinkar som inte gav något nytt kort**, till exempel Alkoholfri gin till den som har gin.
- [x] (rättat 2026-12-29, test i `tests/home.spec.js` rött utan ändringen) **Snabbstarten försvann** när man öppnade en drink och gick tillbaka efter åtta tryck.
- [ ] `[P2]` **En drink som öppnas från en nedrullad lista visas nedrullad.** Mätt 2026-12-29 i WebKit på 393 × 700 px, lika på `origin/main`: från Favoriter och från Nästan klart hamnar Tillbaka 553 px ovanför skärmen. Rättning: börja överst när en drink öppnas och återställ listans läge vid Tillbaka (`render()` i `app.js`).
- [ ] `[P1]` **Ägaren:** ja eller nej till merge av `forska2-prov/2026-12-29`. Den tar också med vart tredje kort efter smak.
- [ ] `[P3]` **Ägaren, smak:** är de 20 flaskorna rätt för en svensk hemmabar, och är det bra att snabbstarten ligger före innehavet för den som har färre än 8 ingredienser?

Bortvalt i samma jämförelse med andra drinkappar:

- [ ] `needs-triage` PR #41 (dela, liknande drinkar, vatten i sats, en sida per drink) är byggd men behöver ägarens klicktest och en uppdatering mot `main`. En provmerge gav konflikter i `app.js`, `test.js` och `HANDOFF.md`.
- [ ] `needs-triage` Märket "Provad" och en egen anteckning på favoriter (ägaren har sagt ja). Synkade anteckningar kräver att Workern deployas före appen.
- [ ] `needs-triage` Fyll i en egen drink från en receptlänk (ägaren har sagt ja). Kräver en ny väg i Workern som hämtar andra webbplatser.
- [ ] `needs-triage` Kvällens meny med gemensam inköpslista. Ägaren svarade "kanske", alltså inte godkänt.
- [ ] `needs-triage` Filter på stil och styrka i kortleken. Taggarna finns, men chipraden är full, så det är ett designval. Samma sak som "Richer filter UI" ovan.

## Kvotbatch 2026-12-23

- [x] `[P2]` (rättat 2026-12-23 på grenen `kvot/2026-12-23`, inte live före merge; test i `tests/other.spec.js`, rött utan ändringen) En öppnad drink visade och annonserade rubriken "Favoriter" även när den inte var sparad, och alla vyer hade sidtiteln "Sipdeck".
- [ ] `[P1]` **Ägaren:** ja eller nej till merge av `kvot5/2026-12-23`, som innehåller `kvot3/2026-12-23` och `kvot/2026-12-23`.

## Kvotbatch 2026-12-23, omgång 3

På `kvot3/2026-12-23`, inte live. Varje fynd föll i ett test före rättningen (`tests/robust.spec.js`, belopp och namn i `test.js`).

- [x] **Gästens egna drinkar försvann vid Google-inloggning.** `sipdeck-auth` sattes till `1` före popupen, och Firebase första besked "ingen" tömde då `sipdeck.custom`.
- [x] **Två konton i samma webbläsare raderade varandras favoriter.** A in och ut, B in, tar bort en favorit, ut, A in: favoriten togs bort även på A:s konto, eftersom A:s gamla synkbas jämfördes med B:s state. Nu blir det en union när ägaren bytts.
- [x] **Sena svar efter utloggning** lade tillbaka kontots drinkar och favoriter i webbläsaren, och nästa konto laddade upp drinkarna.
- [x] **Kortleken slutade svara under en långsam inloggning** tills allt synkat klart (`deckQueue` var `null`).
- [x] **Egna drinkar som inte hann laddas upp raderades vid utloggning.** De väntar nu på samma konto. Raderas kontot läggs inget undan.
- [x] **Formuläret för egna drinkar tog emot vad Workern avvisar** (bara blanksteg som namn, över 200 cl, över 100 stycken, över 25 rader), så drinken synkades aldrig och ingen fick veta det.
- [x] **Två flikar skrev över varandras favoriter och egna drinkar.**
- [x] **Ångra på kortleken:** tog bort en favorit som redan var sparad, gjorde att kortet under inte gick att öppna (dubbla lyssnare), lämnade ett öppet kort under och uppdaterade inte Favoriter.
- [x] **Räknaren i menyn** räknade raderade egna drinkar.
- [x] **Tangentbordsfokus försvann** efter filterchip, basspritsval och spara eller ta bort favorit.
- [x] **"0 cl" och "0 st" i recept:** 11 rader i sju recept, till exempel salt i Virgin Mary och frukt i Sangria för ett glas. För små mängder visas i ml.
- [x] **Misslyckad laddning av katalogen** visade "Delar ut kortleken..." för alltid på alla sidor utom kortleken.
- [x] **Blockerad webbplatslagring** gav en tom sida. Nu fungerar besöket ur minnet.
- [x] **Sök:** "pina colada" hittade inte Piña Colada. Tillbaka på en direktöppnad söksida lämnade appen.
- [x] **Egna ingredienser utan latinska bokstäver** fick alla samma id och därmed samma namn.
- [ ] **Obekräftat:** en `PUT /drinks/:id` som pågår medan kontot raderas kan lämna en rad i `user_drinks`. Läst i koden, inte reproducerat.
- [ ] **Känd gräns:** över 100 egna drinkar avvisar Workern resten. De finns kvar i webbläsaren, men appen säger inget om det.

## Kvotbatch 2026-12-23, omgång 5

Granskning av dagens ändringar, på `kvot5/2026-12-23`, inte live. Varje rättning har ett test som är rött utan den.

- [x] **Google-inloggning i installerad app gick förlorad vid första försöket.** `sipdeck-auth` togs bort innan sidan lämnades, så Firebase laddades aldrig vid återkomsten. Mätt med riktiga Firebase-biblioteket, felet finns även live (`6ae3d26`).
- [x] **Sök på "öl" gav 113 drinkar i stället för 8** (fel från omgång 3, å, ä och ö vek sig till a och o). "pina colada" hittar fortfarande Piña Colada.
- [x] **Tillbaka från sök gick till kortleken** när sökningen öppnades från en drink (fel från omgång 3).
- [x] **Text kastades om eller försvann när synken landade medan man skrev:** "negroni" blev "ronineg", och ett eget drinkformulär tappade fokus. Fanns före i dag, men omgång 3 ritar om oftare.
- [x] **Ångra på kortleken:** piltangenter direkt efter kunde ignoreras (intermittent), och ångra av en egen drink efter utloggning kraschade leken.

## Git history 2026-10-21

Unika tillagda rader i alla 160 commits (utan låsfiler, bilder och katalog) granskade av Gemini 4 Argon (`tools/history-lane.mjs` i aifabriken, 591 s, 433 000 tokens), kontrollerade av Claude med `git log -S` och `git grep`. Repot är publikt. Inga lösenord, nycklar, telefonnummer eller adresser.

- [x] `[P2]` (borttaget 2026-10-22: historiken omskriven med `git-filter-repo` och force-pushad efter ägarens ja; namnet stod också i nuvarande HANDOFF. Nås fortfarande via GitHubs PR-referenser tills GitHub Support rensar dem) ett familjemedlems förnamn står i `HANDOFF.md` i `e35fa3a` och `539318c` ("…dev-server"), borta ur nuvarande version. Att ta bort det kräver omskriven historik (`git-filter-repo`, force-push av ett publikt repo), eller att det accepteras.
- [ ] `[P3]` (HANDOFF rensad 2026-10-22; `worker.test.mjs` läser mottagaren ur `wrangler.toml` sedan 2026-11-04 och nämner inte adressen; ägaren valde `kontakt@buildapp.se`, väntar på att adressen verifieras i Email Routing. `firebase.json` kräver Google-konto eller Google-grupp) den privata Gmail-adressen finns i `firebase.json` (`supportEmail`, visas för användare i Googles inloggningsruta), `worker/worker.js`, `worker/wrangler.toml`, `worker/worker.test.mjs` och fyra gånger i `HANDOFF.md`. Mottagaren i `send_email` måste vara en verifierad Email Routing-adress, så byte till `kontakt@buildapp.se` är ett ägarbeslut. Testet och HANDOFF kan använda en platshållare oberoende av det.
- Accepterat: namn och ort som personuppgiftsansvarig i `info.html` (lagkrav), `kontakt@buildapp.se`, GitHub-namnet, Firebase webbnyckel och D1-id (publika identifierare), förnamnet som testdata och den lokala användarmappen i en gammal HANDOFF.

## Mutationstest 2026-11-04

Stryker på de rena funktionerna (`stryker.config.json`), 75,00 % → 92,93 %. Poängen står under `## Audits` i CONTEXT.md.

- [x] `[P2]` (rättat 2026-11-04 på `claude/mutation-2026-11-04`, Worker inte deployad) `drinkErrors` kastade TypeError för en `null`-rad i `ingredients`, så `PUT /drinks/<id>` och `POST /suggestions` svarade 500 och loggade ett serverfel i stället för 400.
- [x] `[P3]` (test 2026-11-04 på `claude/backlog-2026-11-04`: fresh med öl, vin eller bara `beer` utesluten, och första dragningen 0,33 mot 0,34; mutanterna på tröskeln och på `+ deadCategorySlots` dör. Kvar: filtret `slot !== 'cocktail'` är ekvivalent, en räknad cocktailslot ger bara ett oanvänt extra urval) Överlevande mutanter i `buildSpinLineup`: räkningen av döda kategorislottar och `wantBottle` (`fresh`, under en tredjedel) prövas bara genom att hela hjulet blir 12 sektorer. Ett test med en enda utesluten kategori i taget skulle döda dem.
- [x] `[P3]` (test 2026-11-04 på `claude/backlog-2026-11-04`: "Extra Torr Vermouth" mot torr och extra torr vermouth i båda ordningarna; utan sorteringen faller testet) Överlevande i `classify`: sorteringen när flera namngivna ingredienser passar samma flaska (längsta svenska namnet vinner) har inget test med två träffar.

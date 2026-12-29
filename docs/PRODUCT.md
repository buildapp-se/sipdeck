# Sipdeck — product

Browse cocktails as a swipeable card deck. Card front: drawn illustration, name, type,
ingredient-name tags. Tap flips to the full recipe. Swipe right saves, swipe left skips
(back of deck, nothing is ever permanently dismissed). The deck is a shuffle of every
drink passing the active filters.

**Name: Sipdeck** (locked 2026-07-18, revised same day from Drinkr). Tagline: *"Swipe.
Save. Shake."* Brand tone: stylish, dry, slightly playful. Full visual identity is
finalized — see "Visual identity" below and `design/`. Domain/app-store/trademark check
is the user's own to-do before going public.

## Vision

**At home (live since 2026-10-06):** [Flaskor ADR 0001](../../flaskor/docs/adr/0001-sipdeck-hemma.md) supersedes the exact-id pantry model and the ingredient-checklist UX: the "Pantry is in v1" locked decision, the `pantry` part of the state description and Epic E below describe what is live until the branch is merged. What replaces them is specified in the ADR (its section Genomförande says how it is built) and summarised in Epic L below. Accounts remain optional for standalone use.

The fastest, best-feeling way to answer "what should we drink tonight?" — at home or to
order at a bar. Discovery feels like play (dealing cards), not like search (forms and
lists). Personal + friends first, but every decision assumes it goes public later.

## Target users

- **Patrik + friends** (v1): browsing at home ("what can I make with what I have?") and
  out ("what can I reliably order at a normal bar?"). Swedish/English speakers, mobile-first.
- **Public later**: same product, no pivot needed — accounts are additive sync only.

## Design principles (hard requirements)

1. **Buttery**: 60 fps swipe/flip on a mid-range phone. Physics feel > feature count.
2. **Fast**: images are the only heavy asset. Single small app.js, no framework, no build.
3. **YAGNI**: platform features over libraries; fewest possible moving parts.
4. **Logged-out is the product**: everything works from localStorage. An account (v1.1)
   only adds cross-device sync.

## Locked decisions

- **Stack**: vanilla JS + CSS + HTML. No build, no dependencies. Pure functions at the top
  of `app.js`, exported for `test.js` (plain `node test.js` asserts, recept pattern).
  Coarse re-render per view on state change; the card stack is the only imperative-DOM zone.
- **Hosting**: Cloudflare Pages, direct upload (`npx wrangler pages deploy .`). Static
  responses use committed `_headers` for MIME sniffing, framing, referrer, permissions and
  CSP controls. The canonical `buildapp.se/sipdeck/` proxy must mirror those controls and
  enforce HTTP→HTTPS externally; HSTS with `includeSubDomains` requires a whole-domain
  inventory and is never a project-local default.
- **Accounts**: **v1.1**, not v1. Recept pattern, minimal cut: Firebase Auth (identity
  only) + Cloudflare Worker + D1, table `users(id, firebase_uid UNIQUE, state)`, endpoints
  `GET /state`, `PUT /state` (debounced client-side), `DELETE /account`. Conditional whole-blob
  writes plus a client-side three-way merge preserve independent edits and removals.
  Firebase loads lazily on account use; the account section links to bilingual privacy,
  storage, terms and responsible-alcohol information.
  v1's obligation: keep client state one sync-shaped blob (below).
- **Data**: own `drinks.json`, ~80–100 drinks seeded from the IBA official list + modern
  classics. Canonical amounts in **ml**. Every ingredient has a normalized id
  (`lime-juice`) and an `essential` flag (garnish/optional = false).
- **Units**: toggle cl / ml / oz, default **cl**, persisted. Recipe servings are transient
  per active drink, directly editable from 1–100, and reset to 1 for another drink. Bar rounding after scaling:
  oz to nearest ¼, cl to 0,5, ml to 5. Dashes and counts scale without conversion.
  Barspoons scale and always include their 5 ml / 0,5 cl equivalent in parentheses,
  independent of the selected display unit.
- **Filters v1**: editorial boolean `bar` ("reliably servable at a normal, non-specialist
  bar"; IBA is not sufficient evidence) + base-spirit filter. Richer tags (style, strength,
  alcohol-free) live in the data; alcohol-free and punch have chips since 2026-11-01.
- **Pantry is in v1**: ingredient checklist + "what can I make" (essential-ingredient ids
  ⊆ pantry; non-essential ignored).
- **i18n**: EN + SV string table from day 1. Swedish: decimal comma, space as thousands
  separator, never an em-dash.
- **Images**: AI-generated drawn-style sketches from the frozen HANDOFF.md workflow.
  Codex built-in `gpt-image-2` generates one drink at a time using the approved first
  images as style-only references; production filename = `img/<drink-id>.webp`.
  Lazy-load only the top 3–4 cards. SVG placeholder until an image exists.
- **Spinning wheel**: a starting-page "Pick for me" / "Välj åt mig" entry opens the
  full-screen `#/hjul` individual order chooser. Its five mood buttons (none preselected) are
  visit-local, never persisted. The wheel always shows exactly 12 honest sectors;
  lower levels favor stronger choices, level 4 removes shots and adds water/Red Bull,
  and level 5 visibly has seven water sectors and is hard-coded to land on water.
  Vocabulary is "spinning wheel", never roulette; avoid casino visual language.

## Visual identity (locked 2026-07-18)

Full deliverable from the Claude design session lives in `design/` (`README.md` there
maps every file to its use; `identity-full.html` is the complete archived rationale).
Concept: **"the garnished deck"** — a quiet monoline frame finished with one drop of
color. Baked-in specifics:

- **Wordmark** (`design/wordmark.svg`): hand-drawn-feeling monoline lowercase, same
  stroke weight as the card illustrations; the dot of the *i* is the one fixed accent.
- **App icon** (`design/icon.svg`, `icon-48.svg`, `favicon.svg`): a recipe card tilted
  mid-swipe with a thin-line coupe glass on its face — three purpose-built size variants,
  not one mark rescaled (the card drops out entirely below 48px).
- **Color** (`design/tokens.css`): paper bg `#EFE8DB` / card `#FBF7EF` (cards are always
  this color, light or dark theme — the illustrations are painted on that paper) / ink
  `#211B12` / accent (vermouth green) `#2F6B3F`, doubling as the **save** gesture color /
  skip (muted brick red) `#A03B2E` — gesture feedback only, never reused for errors. Dark mode
  is in scope, activates automatically via `prefers-color-scheme` (no manual toggle in
  v1 — YAGNI). All pairs verified WCAG AA or better.
- **Typography**: **Instrument Serif** (400 + italic) for drink names and screen titles
  only; **Work Sans** (400/500/600) for everything else, with `lining-nums tabular-nums`
  forced on every amount display. Two families total — inside the H1 budget below.
- **Motion**: deck moves on `transform`/`opacity` only. Spring-back
  (`--sd-ease-spring`, 420ms) is the one place overshoot is allowed; fly-off
  (`--sd-ease-fly`, 320ms) never fades, it leaves the screen; flip
  (`--sd-ease-flip`, 480ms) must land dead, like a real card on felt; tint the dragged
  card's edge with save/skip color past 30% of the commit threshold, before release.
  Exact curves in `design/tokens.css`. This is the concrete spec for Epic A/B's "buttery"
  requirement — implement against these values, don't reinvent them.
- **Accessibility baseline**: only the active card and visible face participate in focus
  and the accessibility tree. Enter/Space flips; Arrow Left/Right skips/saves; focus follows
  the promoted card. Selected and missing states must have programmatic semantics and a
  visible cue that does not rely on color alone. Dynamic account feedback is announced and
  associated with its fields. Every routed screen has a meaningful H1, which may be
  visually hidden when the locked layout already supplies its visual identity.
- **Usage rules**: no color fill in the wordmark/icon strokes (ink draws, green
  garnishes); no playing-card iconography anywhere (suits, pips, dealer language); cards
  never tinted or theme-inverted; Instrument Serif never for body/buttons/tags/amounts.

## State (sync-shaped from day 1)

One object, one localStorage key (`sipdeck`):

```json
{ "v": 1,
  "favorites": ["margarita"],
  "pantry": ["tequila-blanco", "lime-juice"],
  "settings": { "lang": "sv", "unit": "cl", "servings": 1,
                "filters": { "bar": false, "base": null } } }
```

This exact blob is what `PUT /state` will carry in v1.1. `settings.servings` is retained as
a legacy compatibility field fixed at its old value; the live per-recipe serving count is
transient and never synced. Never store derived data in the blob.

## drinks.json schema

```json
{ "schema": 2,
  "ingredients": { "lime-juice": { "en": "Lime juice", "sv": "Limejuice",
                                      "group": "fresh" } },
  "drinks": [ {
    "id": "margarita",
    "name": "Margarita",
    "type": "sour",
    "base": "tequila",
    "iba": true,
    "bar": true,
    "tags": ["citrusy", "strong"],
    "glass": "coupe",
    "source": { "label": "IBA", "url": "https://iba-world.com/iba-cocktail/margarita/" },
    "ingredients": [
      { "id": "tequila-blanco", "ml": 50, "essential": true },
      { "id": "triple-sec",     "ml": 20, "essential": true },
      { "id": "lime-juice",     "ml": 15, "essential": true },
      { "id": "salt-rim", "qty": 1, "unit": "garnish", "essential": false } ],
    "method": { "en": "Shake with ice, strain into a chilled coupe.",
                "sv": "Skaka med is, sila i ett kylt coupeglas." } } ] }
```

- An ingredient line has **either** `ml` (number, canonical) **or** `qty` + `unit`
  (`dash`, `barspoon`, `teaspoon`, `drop`, `piece`, `leaf`, `slice`, `garnish`,
  `splash`, `top`, `gram`). `gram` is for solids blended in, and a recipe with grams shows no batch note. `top` renders without a numeric quantity; `barspoon` also renders
  its 0,5 cl-per-spoon equivalent.
- Ingredient metadata has `en`, `sv` and pantry `group`; group is one of `spirits`,
  `liqueurs`, `fresh`, `pantry` and drives the grouped checklist.
- `name` is a non-empty string (cocktail names are proper nouns). `type`, `base`,
  `glass`, `tags`, `unit` are ids resolved
  through the string table.
- `source` is required in the current seed and contains a short source label and a unique
  HTTPS link to the specific published recipe; favorite detail renders it as a small link
  after the method.
- `essential` is explicit on every line (validator enforces).
- A bowl has the tag `punch` and `serves`, the glasses its source makes. Amounts are stored per glass, so scaling works as for any drink, and the recipe opens at `serves`. Garnish is one per glass.
- The tag `alcohol-free` promises `base: other`, `bar: false` and no ingredient from the groups `spirits` or `liqueurs` and no regular bitters (test.js enforces). A source's bitters becomes `alcohol-free-bitters`.
- `type` is one of `sour`, `highball`, `aromatic`, `spirit-forward`, `contemporary` (kebab, validator enforces).
- Schema 2 (K1): top-level `families` maps a key to `{ name, primary, order }`. A member drink carries
  `family`, `variantLabel` (`en` + `sv`) and optional lowercase `aliases`; any drink may set `art` to
  borrow another drink's image. Every member is a complete recipe, nothing is inherited.

## User stories & acceptance criteria

### Epic A — Deck & swiping (the soul of the app)

**A1. As a browser, I want drinks dealt as a card stack so that discovery feels like play.**
- Deck = shuffled set of drinks passing active filters; top card fully visible, 2–3 cards
  peeking behind with depth (scale/offset).
- Card front: illustration, name, type, ingredient-name tags — **no amounts**.
- Only the top ~4 cards exist in the DOM; the rest are a queue of ids.
- 60 fps drag on a mid-range phone: transform/opacity only, `will-change` on the active
  card, no layout thrash during drag.
- Reshuffle happens on filter change or deck exhaustion — never on skip.

**A2. As a browser, I want swipe left = skip without loss so that I can always come back.**
- Left swipe past threshold (~35 % of card width, or a velocity flick) animates the card
  off-screen and requeues it at the **back** of the deck. No permanent dismiss exists.
- Below threshold: card springs back with damped easing.
- Native image dragging and text selection never steal the card gesture. Arrow Left invokes
  the same skip path for keyboard users; hidden cards and faces are inert.

**A3. As a browser, I want swipe right = save so that keeping a drink is one gesture.**
- Right swipe saves to `favorites` (idempotent), animates off with a brief save cue, and
  removes the card from the current deck cycle.
- When every card has been right-swiped, the deck reshuffles the full filtered set.
- Arrow Right invokes the same save path; focus follows the promoted live card.

**A4. As a browser, I want tap to flip the card so that the recipe is one touch away.**
- Tap (movement < ~10 px, so drags never misfire) flips with a 3D rotateY;
  `backface-visibility` back face shows the recipe. Tap flips back. Swiping works from
  either face; stepper/toggle controls are dead zones.
- Enter/Space invokes the same flip for keyboard users. `aria-expanded`, `aria-hidden` and
  focusability follow the visible face; flip state resets when the card leaves the top.

### Epic B — Recipe (card back)

**B1. As a maker, I want full ingredients with amounts + method so that I can mix it.**
- All ingredient lines with amounts in the active unit; garnish/optional lines visually
  secondary. Method text in the active language.

**B2. As a maker, I want an editable serving control so that I can mix for the group.**
- Number input plus stepper buttons, 1–100, with linear scaling from canonical ml and
  rounding applied **after** scaling.
- Dash/barspoon/count amounts scale linearly. Barspoons additionally show 0,5 cl per
  spoon, so 2 barskedar × 2 portions renders as `4 barsked (2 cl)`.
- The count is transient for the active recipe; opening another recipe starts at 1.

**B3. As a user, I want a cl/ml/oz toggle so that amounts match how I measure.**
- Default cl; persisted in `settings.unit`; rounding: oz → nearest ¼ (vulgar-fraction
  display: 1½ oz), cl → 0,5, ml → 5. Swedish locale renders decimal comma.

### Epic C — Favorites

**C1. As a returning user, I want my saved drinks in a list so that I can find them fast.**
- Favorites view lists saved drinks (art thumbnail, name, type); tap opens a continuous,
  swipe-free detail with the illustrated front followed by the full recipe, so no second
  flip is needed. Ingredient rows can be checked off while mixing and the scaled recipe
  can be copied as readable text. Explicit un-favorite control. Favorites survive reload
  (localStorage); mixing checkmarks are deliberately transient. A favorite detail has its
  own history entry, so browser or mobile Back returns to the favorite list first.
  Published recipes show a small direct source link after the method; original or house
  recipes may omit it.

### Epic D — Filters

**D1. As an orderer, I want a "reliably servable at a normal bar" filter so that the deck
matches where I am.**
- Toggle drives the editorial `bar` flag. Deck rebuilds + reshuffles on change; a count of
  matching drinks is visible; state persists in `settings.filters`.
- A drink is `bar: true` only when every essential ingredient is likely to be stocked or
  routinely prepared by an ordinary, non-specialist bar. Cocktail-bar availability and IBA
  status are not enough; one doubtful required ingredient makes the drink `bar: false`.

**D2. As a browser, I want to filter by base spirit so that the deck matches my mood.**
- Single-select base spirit (gin, vodka, rum, tequila, whiskey, brandy, none/other…),
  combinable with D1. Empty result set shows a friendly empty state, never a dead app.

### Epic E — Pantry ("what can I make")

**E1. As a home bartender, I want to check off what I have so that the app knows my shelf.**
- Pantry view: all ingredient ids used by any drink, grouped (spirits / liqueurs / fresh /
  pantry…), checkbox each, persisted in `pantry`.

**E2. As a home bartender, I want a "what can I make" filter so that the deck shows only
mixable drinks.**
- A drink qualifies iff every `essential: true` ingredient id is in the pantry;
  non-essential ignored. Combinable with D1/D2; shows match count.

### Epic F — i18n

**F1. As a Swedish or English speaker, I want the app in my language.**
- Language toggle EN/SV, default from `navigator.language` (sv* → sv, else en), persisted.
- All UI strings from one string table; drink `method` from drinks.json per language.
- Swedish output: decimal comma, space thousands separator, no em-dashes anywhere.

### Epic G — Images & pipeline

**G1. As the curator, I want a repeatable image pipeline so that ~90 images stay consistent.**
- One documented style prompt and approved reference set (HANDOFF.md) used for every
  one-drink `gpt-image-2` generation; filename = drink id; conversion step to WebP
  (target ≤ 80 kB at ~640×800); `img/<id>.webp`.
- Cards lazy-load images for the top 3–4 cards only; a styled inline-SVG placeholder
  (glass silhouette by `glass` type) renders until the image loads or when none exists.
- Missing images never break layout or animation.

### Epic H — Platform & performance

**H1. As a mobile user, I want the app installable and instant.**
- PWA manifest with **relative** paths (recept lesson), icons, standalone display.
  No service worker in v1.
- Budget: app.js single file, target < 60 kB unminified; no fonts > 2 families; deck
  interactive < 1 s on repeat visit, < 2,5 s first visit on 4G mid-range phone.

### Epic I — Accounts (v1.1, spec'd now, built later)

**I1. As a multi-device user, I want optional login so that favorites/pantry follow me.**
- Firebase Auth (email+password and/or Google), identity only. Logged-out = full app.
- Whole-state blob PUT (debounced ~800 ms) to Worker + D1; stale writes receive `409` and
  three-way merge against the last synced base. `DELETE /account` wipes state immediately,
  blocks old tokens temporarily, then removes the marker after token expiry.

### Epic J — Spinning wheel

**J1. As an individual orderer, I want a polished wheel to choose my next normal bar order.**
- The wheel is a full-screen layer over the deck. It opens and closes with the same FLIP
  in every browser: the disc flies from and back into the starting-page mini-wheel on
  springs while the deck scales behind it; reduced motion gets a 150 ms fade. A required
  choice among five EN/SV mood buttons builds a 12-sector lineup from current `bar: true`
  cocktails and the wheel-only catalog. Sectors are coloured per category with a legend,
  and a reading window above the wheel names the sector under the pointer.
- Every normal spin preselects one eligible visible sector and animates that exact sector
  to the pointer in about 4 seconds (4.15 s including the spring-back, `spinAngle` in `app.js`). The highest level may show non-water decoys but only its
  seven visible water sectors are eligible. Re-spin keeps the lineup; choosing the active
  mood again rebuilds it (New wheel). The result card takes the mood picker's place until
  "Change mood".
- Sound starts on for each wheel visit and has a visible mute control. Ticks, one landing
  haptic and the result card progressively enhance the tactile feel. Reduced motion skips
  the rotation animation: the disc jumps to the landing and the result shows quickly. Results/history do not persist or change the
  exact `sipdeck` localStorage blob.
- Wheel-only art is committed as 512×512 WebP under `img-wheel/`; reusable portrait PNG
  masters and 640×800 card-ready variants remain local under gitignored `img-src/`.

### Epic K — Variants, own drinks and suggestions (decided 2026-09-25)

Source: design review `design_handoff_sipdeck/README.md`, phase 5. Catalog content stays
curated: user input reaches `drinks.json` only through the suggestion review below.

- **K1 Variants.** `drinks.json` schema 2 groups drinks in `families`
  (`name`, `primary`, `order`). Each variant is a complete, source-audited recipe with its
  own `bar`; nothing is inherited. The deck queues families, the wheel counts a family as
  one outcome, the card back switches variant in place and names the lines it leaves
  out of `primary` ("Utan: ..."). Search matches name, aliases, variant label, tags and ingredient names.
- **K2 My drinks.** Without an account a person can create drinks (name, glass, liquid
  colour, ingredients, amounts, method, optional source). Stored locally under
  `sipdeck.custom`, outside the state blob; synced per drink through `user_drinks` when
  signed in (`GET /drinks`, `GET/PUT/DELETE /drinks/:id`, newest edit wins, a deletion is
  kept as a tombstone). Shown in the deck and search marked "Own" and in their own "My
  drinks" section of Favorites; never on the wheel (not bar-audited). Art is the
  generic illustration for its glass and colour (K4), over the glass silhouette. Shape rules shared with the catalog validator in
  `worker/drink-rules.js`.
- **K3 Suggestions.** Signed-in users can suggest a drink to the catalog after a Jaccard
  similarity check (≥ 0.6 offers "as variant" or "as new drink") and explicit consent to
  publication, editing and illustration. Worker `POST /suggestions` (max 5 per day and
  UID), `GET /suggestions/mine`, admin routes behind a Worker secret (`ADMIN_TOKEN`),
  curator CLI `scripts/suggestions.js`. Account deletion removes new and declined
  suggestions and all user drinks; accepted and published ones stay, unlinked from the UID.
- **K4 Generic art.** 8 glasses × 6 liquid colours = 48 generic illustrations in
  `img-generic/<glass>-<colour>.webp`, made with the frozen image pipeline, none
  confusable with a catalog drink.

### Epic L — At home (ADR 0001, built on a branch 2026-10-06)

- **L1 Matching.** `drinks.json` ingredients carry reviewed, directed relations on the requirement: `form`
  (only a preparation of something at home), `madeFrom` (can also be prepared from it), `metBy` (a more
  specific product meets it) and `swap` (`id`, `en`, `sv`: a labelled replacement that never counts).
  `shelf: "bar"` puts bitters and wine in the bar cabinet. One function, `coverage`, answers every view.
- **L2 State.** The blob gains `home`: `{ v, have, seen, flaskor, picks, country }`. `have` is the person's own
  marks, `seen` the old `pantry` list as last migrated, `picks` their choice of ingredient per Flaskor product,
  `country` where they shop (`''` or `'SE'`). `pantry` stays in the blob untouched as the migration's input.
  The Worker carries `home` forward when a client from before it writes the blob.
- **L3 View.** `#/hemma` (and the old `#/skafferi`): the count, holdings by shelf with their sources, Almost
  there, the Flaskor card, search by ingredient name in both languages or by product name, the full grouped
  list folded away, shopping help. `#/med/<fields>` lists the drinks an ingredient or a bottle helps with.
  Built 2026-12-29, live once `slapp/2026-12-29` is on `main`: the drinks that can be mixed now, with pictures, after
  Almost there; the count and that row both count one card per family, as the deck does. Opened with fewer than 8
  ingredients and no Flaskor link, the view starts with 20 common bottles to tap (`QUICK_START`), the mixable drinks
  and the best next bottle right below. ADR 0001 puts holdings first: here the pressed chips are the holdings. The
  choice is made on entry and kept until the person goes to another view; opening a drink and coming back keeps it.
  The best next bottle promises new cards (`findNextBottle`), so its number is what the count rises by.
- **L4 Flaskor.** Optional. `products` in `drinks.json` is the ordered, reviewed rule list that says which
  ingredient a bottle gives: a string is certain, a list is the person's choice, `null` gives none, and an
  unmatched spirit is kept unclassified. Bottles are a cached snapshot per signed-in account, never synced.
- **L5 Shopping help.** Per missing ingredient, the favorites it opens alone and the ones it is one of
  several for. With Sweden chosen, bar-cabinet items link to the product search in Flaskor.

## Non-goals (v1)

No service worker, no custom domain. (Deep links shipped in v1.1, BACKLOG 16. Search,
accounts, user drinks and curated suggestions were later decided in, see Epic K.)

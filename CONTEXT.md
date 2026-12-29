# Sipdeck

Sipdeck helps a person discover a suitable drink to make or order through playful, card- and wheel-based choosing.

## Language

**At home, live since 2026-10-06:** [Flaskor ADR 0001](../flaskor/docs/adr/0001-sipdeck-hemma.md) is the shared specification for At home, inventory versus recipe requirements, and optional Flaskor household linking; its section Genomförande records how it was built. Task status lives in BACKLOG.md.

**At home / Hemma**:
The view of what the person has, replacing the pantry. Holdings come first, in Bar cabinet / Barskåp and Other ingredients / Övriga ingredienser.
_Avoid_: Pantry, Skafferi (the old name; `#/skafferi` still opens the view)

**Inventory ingredient**:
Something a person has at home, such as mint or a whole lime. Distinct from what a recipe asks for.

**Recipe requirement**:
An ingredient line in a recipe: the ingredient, its preparation and sometimes a specific product. Never rewritten to make matching easier.

**Covers**:
An inventory ingredient covers a requirement when it is the same thing, when the requirement is prepared from it (lime juice from a lime), or when it is a more specific product that meets it (Cointreau for triple sec). Directed and reviewed in `drinks.json`.
_Avoid_: Matches by name, similar

**Swap / Ersättning**:
A replacement shown with its explanation next to a missing requirement. It never makes the drink count as makeable.
_Avoid_: Substitute counted as the original

**Source**:
Where an ingredient at home comes from: the person's own mark, or a named bottle from a linked Flaskor household. Kept apart, so removing one never removes the other.

**Flaskor link**:
The optional connection between one Sipdeck account and one Flaskor household, made with a one-time code from a member of that household. Never made from an email address.

**Shopping country / Inköpsland**:
Where the person shops, a setting of its own. Never inferred from the language.

**Spinning wheel**:
A visual bar-order chooser whose sectors represent possible drink outcomes and which selects one outcome when spun.
_Avoid_: Roulette, roulette wheel, casino wheel

**Bar-order chooser**:
A chooser for deciding what the chooser should order at an ordinary, non-specialist bar.
_Avoid_: Pantry chooser, home recipe chooser

**Wheel outcome**:
A bar order represented by a spinning-wheel sector. It is either an audited cocktail or a simple bar order.

**Sector label**:
The compact English or Swedish name shown inside a wheel sector.

**Result name**:
The complete English or Swedish order name shown after landing.
_Avoid_: Sector label

**Spin lineup**:
The twelve visible sectors prepared from the eligible wheel catalog. It stays stable across re-spins and changes only for a new mood, a requested new wheel, or a new wheel visit; an outcome may occupy multiple sectors to express greater weight.
_Avoid_: Full catalog

**Flex sector**:
The twelfth Fresh-sector slot, which usually contains an audited cocktail but occasionally contains the shared-table outcome.

**Audited cocktail**:
A Sipdeck cocktail that remains reliably orderable at an ordinary, non-specialist bar after the strict bar audit.

**Cocktail pool**:
The Sipdeck cocktails currently eligible for wheel lineups through the `bar` classification. It is provisional until the strict bar audit is complete.

**Strong cocktail**:
An audited cocktail carrying Sipdeck's editorial `strong` classification; it is not an independently calculated alcohol measure.
_Avoid_: Calculated-ABV cocktail

**Simple bar order**:
A wheel-only order such as beer, wine, a shot, water, or an energy drink that is not represented as a Sipdeck cocktail recipe.
_Avoid_: Cocktail recipe

**Jägermeister shot**:
A simple bar order for a poured shot of Jägermeister, represented without bottle branding or a logo.
_Avoid_: Herbal-bitter shot

**Fernet shot**:
A simple bar order for a poured shot of Fernet, represented without bottle branding or a logo.
_Avoid_: Herbal-bitter shot

**Drunkenness level**:
A five-step, self-reported description of how drunk the person feels, selected before spinning. Each step has a user-facing mood name rather than a number.
_Avoid_: Score, achievement, tolerance level

**Mood selection**:
The chooser's required, transient choice of drunkenness level for the current wheel visit. It starts unset and is never persisted.
_Avoid_: Saved intoxication setting

**Tequila shot / Tequilashot**:
The canonical English and Swedish names of the simple bar order for a poured shot of tequila.

**Shared-table outcome**:
A rare level-1 result intended for the chooser's table rather than for the chooser alone.

**Bottle of sparkling wine / Flaska bubbel**:
The sole shared-table outcome, presented as a bottle for the table.
_Avoid_: Bottle for the chooser

**Fresh / Pigg**:
The canonical English and Swedish names of the lowest drunkenness level.

**In the groove / På gång**:
The canonical English and Swedish names of the second drunkenness level.

**Tipsy / Salongs**:
The canonical English and Swedish names of the middle drunkenness level.

**A bit wobbly / Lite vinglig**:
The canonical English and Swedish names of the fourth drunkenness level.
_Avoid_: Wobbly, Vinglig

**Shitfaced / Kanon**:
The canonical English and Swedish names of the highest drunkenness level.
_Avoid_: Dazed, Snurrig

**Chooser**:
The person currently using the spinning wheel to choose their own next drink. In a group, people take turns as chooser by passing the device; a shared-table outcome is the sole exception.
_Avoid_: Player, contestant

**Pick for me / Välj åt mig**:
The canonical English and Swedish name of the action that opens the spinning wheel.
_Avoid_: I'm feeling lucky, Jag har tur, icon-only entry action

**Forced-water spin**:
A level-5 spin whose water-heavy wheel also shows a few non-water decoy sectors but is guaranteed to land on water.
_Avoid_: Random level-5 spin

**Repeat-spin message**:
The level-5 supporting copy that acknowledges the forced-water result before the second spin and becomes firmer before the third and later spins.

**Decoy sector**:
A visible beer or cocktail sector on the level-5 wheel that preserves the playful reveal but cannot be selected.
_Avoid_: Eligible outcome

**Water variant**:
One of three visual treatments for the same water outcome: plain iced water, water with lemon, or water with lime.
_Avoid_: Separate outcome

**Wheel visit**:
The period from entering the spinning wheel until leaving it or reloading Sipdeck. Repeat-spin messages reset at the end of the visit.
_Avoid_: Persisted session

**Current result**:
The most recent landing shown during a wheel visit. A re-spin replaces it, and Sipdeck keeps no result history.
_Avoid_: Result history, drinking history

**Re-spin**:
Another spin using the current spin lineup.

**New wheel**:
An explicit request to replace the current spin lineup while keeping the selected mood, made by choosing the already selected mood again.

**Spin / Snurra**:
The canonical English and Swedish names of the action that starts the spinning wheel.
_Avoid_: Flick, throw

## Architecture

Static site with no build step; the Worker only holds signed-in state. Accounts are optional.

- `app.js` holds everything the browser does. Its pure functions (matching, deck order, At home, best next bottle) are exported above the page code, so `node test.js` runs them without a browser.
- The browser keeps its own copy in `localStorage`. Signed in, `/state` syncs favorites, settings and At home, and `/drinks` syncs own drinks; those routes only reach the account in the verified token.
- A suggestion reaches `drinks.json` only through the owner: `scripts/suggestions.js` fetches it with the admin key, and the edit is a normal commit.

```mermaid
graph LR
  USER[Browser]

  subgraph WEB["buildapp.se/sipdeck"]
    PAGE[index.html and app.js]
    DATA[drinks.json and wheel.json]
  end

  subgraph AUTH["Firebase"]
    FB[Firebase Auth]
    AH[sipdeck.buildapp.se authDomain]
  end

  subgraph CF["Cloudflare"]
    W[Worker sipdeck-api]
    D1[(D1 sipdeck)]
    CRON[Cron hourly purge]
    MAIL[Email to owner]
  end

  CURATOR[Owner, scripts/suggestions.js]
  FLASKOR[Flaskor Worker]
  JWKS[Google JWKS]

  USER --> PAGE
  PAGE --> DATA
  PAGE --> FB
  FB --> AH
  PAGE -->|ID token| W
  W --> JWKS
  W --> D1
  W --> MAIL
  CRON --> D1
  CURATOR -->|admin key| W
  CURATOR -.->|reviewed by hand| DATA
  PAGE -->|optional link| FLASKOR
```

## Stack

- Auth: Firebase Auth (Google and email/password), optional; the Worker verifies the ID token
- Backend: Cloudflare Worker `sipdeck-api` (`worker/worker.js`) with an hourly cron and email to the owner
- Database: Cloudflare D1 `sipdeck` (favorites, settings, At home and own drinks per account; suggestions)
- Frontend: vanilla HTML, CSS and JS, no framework, no build step
- Code: JavaScript
- Tests: `node test.js`, Worker tests, Playwright e2e in CI
- Hosting: GitHub Pages from `main`, buildapp.se/sipdeck; pages.dev only for previews

## Audits
Read by the cockpit Audits tab. One `- Label: YYYY-MM-DD, result` per check; conventions in elwyn-dash `docs/security.md`.
- OWASP Top 10: 2026-12-23, warn, code review of app.js and the Worker by Claude, no live probe. Checked: access control (every Worker route scoped to the token's uid), injection (bound SQL, escaped markup), insecure design (shared browser, late answers, two tabs): 0 open, account mix-ups fixed on `kvot3/2026-12-23` together with CSP frame-src, live when merged. Not rechecked since 2026-10-20: the other areas; BACKLOG §Kvotbatch 2026-12-23, omgång 3 and §OWASP-granskning 2026-10-20
- Git history: 2026-10-22, warn, 1 open: the owner's private Gmail in worker.js, wrangler.toml, worker.test.mjs and firebase.json; a family member's first name removed by history rewrite 2026-10-22 (still reachable via GitHub PR refs); BACKLOG §Git history 2026-10-21
- Headers: 2026-09-16, pass, 6 of 6 on buildapp.se via a host-scoped Transform Rule on the zone, measured after the change
- TLS: 2026-09-16, pass, SSL Labs A+ on buildapp.se, TLS 1.2 minimum and HSTS since today
- Lighthouse: 2026-09-16, pass, a11y 100, best practices 100, SEO 100 (mobile, no perf)
- Markup: 2026-10-06, warn, W3C Nu 1 CSS error (`paint-order` on the wheel labels, a valid SVG 2 property the validator does not know), no real error, info.html 0; links not rechecked
- UX (automated): 2026-10-27, warn, 4 of 6 script checks pass on buildapp.se/sipdeck (no --interact): warn Fitts targets; warn Postel decimal; screenshot review not done
- npm audit: 2026-10-22, pass, 0 in production, 0 in the dev chain
- Search Console: 2026-09-15, warn, unknown to Google, now in submitted buildapp.se sitemap
- Secrets: 2026-10-22, pass, gitleaks 0 findings in 133 commits, 2 reviewed as public in .gitleaksignore
- Actions: 2026-10-22, pass, zizmor 0 high, 0 medium, 0 low after pinning 3 actions to commit SHA (newer zizmor flags unpinned-uses as high)
- WCAG 2.2 AA: 2026-09-24, warn, axe 4.13.0 0 violations on buildapp.se/sipdeck (mobile, one page); manual keyboard pass not done
- Mutation: 2026-11-04, Stryker 92,93 % (75,00 % before the new tests), pure functions in app.js lines 276 to 1018 and worker/drink-rules.js, 1 910 mutants, 135 survivors reviewed (equivalent or redundant guards), 1 bug fixed in drinkErrors; BACKLOG §Mutationstest 2026-11-04

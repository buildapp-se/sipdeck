---
schemaVersion: 1
status: active
currentGoal: At home and the optional Flaskor link (ADR 0001) are live since 2026-10-06, owner QA remains
nextAction: Merge slapp/2026-12-29 (quick start in At home, owner yes 2026-12-29) through a PR with green CI unless it is already on main, then verify live as described below. The four new features in PR #41 need an owner decision
blockers: []
reviewedAt: 2026-12-29
---
## 2026-12-29: släppgren `slapp/2026-12-29`, live när den ligger på `main`

Ägaren sa ja till snabbstarten i Hemma 2026-12-29. Grenen är `forska2-prov/2026-12-29` (som innehåller `forska2/2026-12-29`) plus Architecture-avsnittet i CONTEXT.md, kompletterat mot koden. Bara den statiska sajten ändras: Workern, D1, `drinks.json`, `_headers`, CI och formatet på sparade data är orörda.

- **Så släpps den:** `main` är skyddad och kräver en PR med grön check `tests`. Squash-merge publicerar direkt via GitHub Pages, utan att vänta på CI-körningen på `main`.
- **Kontroll live:** vänta tills `index.html` på buildapp.se/sipdeck visar `app.js?v=1.42` innan den adressen hämtas, annars kan Cloudflare spara den gamla filen under det nya namnet i fyra timmar.
- **Tillbaka:** återställ mergen i en ny PR och höj samtidigt till `app.js?v=1.43`, av samma skäl.
- **Verifierat:** `npm test` 18 884 + Worker 49. Playwright 1.61.1 (CI:s version) i fem projekt: 425 gröna, 3 överhoppade, 2 röda: `other.spec.js:13` i WebKit och mobile-safari på Windows, röda även på `origin/main` här men gröna i CI på Linux. Genomgång på 393 och 1 280 px i ljust och mörkt: ny gäst, omladdning, gammalt `pantry` och nio ingredienser hemma, utan konsolfel och utan externa anrop.
- **Inte kört:** riktig telefon och riktig inloggning.

## 2026-12-29: granskning av snabbstarten i Hemma

Lokal gren `forska2-prov/2026-12-29`, från `forska2/2026-12-29` (`1edafd5`), som den ersätter vid merge. Inte pushad, ingen deploy. Hela diffen mot `e262688` är läst: inget nytt beroende, inget externt anrop, ingen ändring av CSP, inloggning eller CI. Det som är live är samma `app.js` som `origin/main`.

- **Rättat, "Bästa nästa flaska" lovade för mycket:** den räknade recept, medan räknaren och raden räknar kort. Vodka och torr vermouth gav rådet Gin ("Öppnar Dry Martini, Gibson"), men talet stod kvar på 1. Den som hade gin och tryckt på tio flaskor fick rådet Alkoholfri gin. `findNextBottle()` räknar nu nya kort, egna drinkar med, och flaskor som bara ger alkoholfria varianter kommer sist. Slumpade innehav ur de 20: före 1 202 av 2 761 fel tal, efter 0 av 2 892.
- **Rättat, snabbstarten försvann när man tittat på en drink:** efter åtta tryck gav Tillbaka vyn med innehavet först. `homeStart` och `canAll` nollställs nu först när man går till en annan vy, inte när en drink öppnas. En omladdning med minst åtta ingredienser ger fortfarande innehavet först.
- **Höll:** Chromium och WebKit på 393 och 1 280 px, tangentbord, dubbeltryck, alla 20, omladdning, gammalt `pantry`, trasigt `localStorage`, okända id:n och HTML i namn, svenska och engelska, mörkt läge. Inga konsolfel, inga externa anrop.
- **Verifierat:** `npm test` 18 884 + Worker 49. Playwright 1.64.1 i fem projekt: 424 gröna, 3 överhoppade, 3 röda. Samma tre är röda på `origin/main`. `app.js` 198,5 kB av 200.
- **Fynd, inte åtgärdat (finns live):** en drink som öppnas från en nedrullad lista visas nedrullad, se BACKLOG.
- **Inte kört:** riktig telefon och riktig inloggning.

## 2026-12-29: snabbstart i Hemma

Lokal gren `forska2/2026-12-29` i `C:/dev/_wt/sipdeck-1229e`, från `origin/main` (`e262688`). Inte pushad, ingen PR, ingen deploy: merge till `main` når riktiga användare och väntar på ägarens ja. Workern, D1 och formatet på sparade data är oförändrade.

- **Snabbstart:** den som öppnar Hemma med färre än 8 ingredienser och utan Flaskor-koppling får 20 vanliga flaskor och tillbehör att trycka på (`QUICK_START` i `app.js`). Under dem visas drinkarna som går att blanda, med bild (`#homeCan`), och bästa nästa flaska (`#homeNext`). Valet görs när Hemma öppnas (`homeStart`) och gäller tills man lämnar vyn, så panelen försvinner inte vid åttonde trycket.
- **Alla andra** har kvar ordningen med innehavet först och får `#homeCan` efter "Nästan klart".
- **En väg för varje markering:** `markHome()` används av knapparna, kryssrutorna och krysset. `patchHome()` ändrar bara `aria-pressed` på knapparna och behåller drinkkort som redan visas, så bilderna blinkar inte.
- **Val:** `#pantryCount` räknar nu kort, inte recept (alla 20: 26 kort, 32 recept). Annars hade två olika tal stått på samma sida, och kortlekens "Kan blanda" räknar redan så.
- **Tillbaka** från en drink som öppnats i Hemma går till Hemma. Förut ledde drinkens egen knapp till kortleken, även från "Nästan klart".
- **Tillagt utöver uppdraget:** "Visa alla" på raden med drinkar, samma knapp som på "Nästan klart", eftersom raden saknar rullningslist och inte går att dra med mus.
- **Följer med från `e78109c`** (cherry-pick, godkänt av ägaren 2026-12-02): vart tredje kort efter smak, bästa nästa flaska, långa meddelanden radbryts. Föräldern `5db2787` (lagring och synk, gren `kvot/2026-12-26`) är **inte** med och är fortfarande inte mergad.
- **Budget:** `app.js` 197,4 kB, taket höjt 195 till 200 kB. `app.js?v=1.42`.
- **Verifierat:** `npm test` 18 881 + Worker 49. e2e i installerad Chrome 86 av 86. Firefox, WebKit och två mobilprofiler (Playwright 1.64.1): kvar är tre röda som inte rör ändringen, `custom.spec.js:46` i Firefox och `other.spec.js:13` i WebKit och mobile-safari (Safari ger inte fokus åt en klickad kontroll). Skärmbilder på 393 och 1 280 px, ljust och mörkt, med 0, 2 och 8 markeringar, granskade. Inga konsolfel, inga anrop utanför den egna adressen som gäst.
- **Inte kört:** riktig telefon och riktig inloggning.
- **Känt:** på en låg telefonskärm hamnar drinkarna under skärmkanten, då syns bara räknaren överst ändras. På 393 × 852 px ryms det första kortet.

## 2026-12-23, omgång 5: oberoende granskning av dagens ändringar, live sedan 2026-12-28 (#46)

Lokal gren `kvot5/2026-12-23`, bygger på `kvot3/2026-12-23` och ersätter den vid merge. Inte pushad: väntar på ägarens ja. Workern är oförändrad. Hela diffen mot `6ae3d26` är läst, och fynden står i BACKLOG §Kvotbatch 2026-12-23, omgång 5.

- **`sipdeck-auth` = `pending`** överlever nu Firebase första "ingen" när en installerad app går till Google (`redirecting` i `app.js`). Markeringen gäller ett försök: är ingen inloggad vid återkomsten tas den bort.
- **Formulär:** `render()` flyttar tillbaka det levande `form[data-id]` i stället för att kopiera värden. `keepFocus()` återställer även markören.
- **Verifierat:** `npm test` 18 777 + Worker 48. Playwright 1.64 i Chromium, Firefox, WebKit och två mobilprofiler: 393 av 400 gröna, 3 överhoppade, 4 röda. Tre av de röda är två tester som är röda även på `6ae3d26` med den Playwright-versionen (`custom.spec.js:46` i Firefox, `other.spec.js:13` i WebKit). Det fjärde var intermittent och olika i två körningar: `recipe-controls.spec.js:88` (belastning gav samma symptom på båda versionerna med `ERR_ADDRESS_IN_USE`, alltså slut på lokala portar i datorn) och `robust.spec.js:173` (testet loggade ut före serverns svar, rättat i testet). Riktig Firebase-kod är körd fram till Googles adress, ingen inloggning är gjord. iPhone är inte körd.

## 2026-12-23, omgång 3: felsökning av hela appen, live sedan 2026-12-28 (#46)

Lokal gren `kvot3/2026-12-23`, bygger på `kvot/2026-12-23` och ersätter den vid merge. Inte pushad: väntar på ägarens ja. Workern är oförändrad, så ingen Worker-deploy behövs. Fynden och bevisen står i BACKLOG §Kvotbatch 2026-12-23, omgång 3.

- **Nya nycklar i `localStorage`:** `sipdeck-owner` (uid för kontot vars data webbläsaren senast tog in, `-` efter kontoradering) och `sipdeck.custom-<uid>` (egna drinkar som inte hann laddas upp före utloggning, läggs tillbaka vid kontots nästa inloggning). Poster i `sipdeck.custom` får `up: true` när kontot har dem. `sipdeck-auth` kan vara `pending` under ett Google-försök, och bara `1` betyder att någon har varit inloggad. `info.html` version 1.6 beskriver det.
- **Flikar:** lyssnaren på `storage` tar in vad en annan flik sparat och skriver ingenting själv.
- **Fokus:** `keepFocus()` hittar samma kontroll igen efter en omritning via `id` och `data-`attribut, så nya knappar i `#view` behöver sådana.
- **Budget:** taket för `app.js` höjt 190 till 195 kB (agentens val). `app.js?v=1.41`.
- **Verifierat:** `npm test` 18 776 + Worker 48, e2e 77/77 i installerad Chrome, varav 18 nya i `tests/robust.spec.js`, skärmbilder på 393 och 1 280 px. Firebase och API:t är stubbade i testerna. Riktig inloggning, Firefox, WebKit och iPhone är inte körda.
- **Fälla:** `python -m http.server` tappar anslutningar även vid tre parallella arbetare (`ERR_CONNECTION_REFUSED`, vyn står kvar på "Delar ut kortleken..."). En `ThreadingHTTPServer` med `request_queue_size = 128` gav inga tapp.

## 2026-12-23: kvotbatch, live sedan 2026-12-28 (#46)

Lokal gren `kvot/2026-12-23` (från `6ae3d26`), inte pushad: merge till `main` når riktiga användare och väntar på ägarens ja.

- **Bargranskning:** nio av tio kandidater är nu `bar: true` (46 totalt), Gin Sour inte (äggvita). Skäl per drink i docs/BAR-AUDIT.md. De nio kan därmed komma upp i hjulet. Vodka Martini saknade taggen `strong` och hade annars kunnat komma på nivån "Lite vinglig"; `test.js` kräver nu taggen på alla `spirit-forward` med `bar: true`.
- **Report-Only-CSP:** `frame-src` pekar på `sipdeck.buildapp.se` och `script-src` tillåter `apis.google.com`. Google-knappen i Chrome med repots `_headers`: tre överträdelser före, noll efter, fram till Googles kontoväljare (ingen inloggning gjord). E-post, synk och en hel Google-inloggning är inte mätta, så **CSP promotion** är fortfarande öppen.
- **Rubrik på öppnad drink:** en drink från sök, hjul eller delad länk stod under rubriken "Favoriter" även när den inte var sparad, och skärmläsaren annonserade "Favoriter". Nu är drinkens namn sidans `h1`, och `document.title` följer vyn ("Negroni · Sipdeck", kortleken är "Sipdeck"). Fliken Favoriter är fortfarande markerad i menyn. `app.js?v=1.40`.
- **Verifierat:** `npm test` grönt, e2e 59/59 i installerad Chrome, axe och skärmbilder på 393 och 1 280 px. Firefox och WebKit inte körda, CI gör det på en PR.

**2026-11-04, backlogpunkter utan ägarbeslut, gren `claude/backlog-2026-11-04` (bas `claude/mutation-2026-11-04`), draft-PR #43, inte mergad.** Bara tester och rättningar, inget nytt i appen.
- **Tester:** hjulet med en utesluten kategori i taget och flexdragningen 0,33 mot 0,34 (`buildSpinLineup`); `classify` med två namngivna ingredienser i båda ordningarna. Båda BACKLOG-punkterna från mutationstestet avbockade.
- **CSP Report-Only:** `frame-src` pekade på `sipdeck.firebaseapp.com`; nu `https://sipdeck.buildapp.se https://apis.google.com`, och ett test håller den i fas med `authDomain`. Fortfarande bara rapport, skärpningen kräver riktig inloggning på en förhandsvisning.
- **Worker-testet** läser mottagaren ur `wrangler.toml` och nämner inte längre den privata adressen. `worker.js`, `wrangler.toml` och `firebase.json` är orörda (ägarbeslut).
- **e2e:** läckkontrollen i `tests/home.spec.js` jämför mot `baseURL`:s ursprung, så appens egna filer räknas inte som läckor på en förhandsvisning (fyndet från 2026-10-11). Kommentaren vid `navigator.vibrate(12)` rättad.
- **Verifierat:** `npm test` 15 090 + Worker 49, e2e 58/58 i Chromium lokalt (egen server på 4291). Ingen deploy.
- **Kvar:** P1 ägarens granskning, relationerna i `drinks.json`, Hemma-gruppernas placering, Porn Star Martinis vin i satsen (kräver att någon avgör om vinet är en toppning).

**2026-11-04, mutationstest (audit-kolumnen Mutation), gren `claude/mutation-2026-11-04`, draft-PR #42, inte mergad.** Stryker 9.6 med command runner mot `npm test` (`stryker.config.json`), på `app.js` rad 276 till 1018 och `worker/drink-rules.js`; UI-delen muteras inte. **75,00 % → 92,93 %** (1 910 mutanter, 135 överlevande kvar). Kör: `npm i --no-save @stryker-mutator/core@9 && npx stryker run`, ca 10 min på 4 kärnor, rapport i `reports/mutation/` (ignorerad). Stryker ligger inte i `package.json`. Källtextkontrollerna i `test.js` läser originalet via `SIPDECK_APP_SOURCE` när Stryker kör, annars fäller den instrumenterade filen budgeten och textmatchningarna.
- **Bugg rättad:** `drinkErrors` kastade TypeError för en `null`-rad i `ingredients` (skyddet `line &&` var verkningslöst), så `PUT /drinks/<id>` gav 500 i stället för 400. **Workern är inte deployad**; ändringen går ut med nästa Worker-deploy.
- **Tester:** 90 nya kontroller sist i `test.js` ("mutationstest 2026-11-04") och 1 i `worker/worker.test.mjs`. `npm test` 15 083 + Worker 49. Ingen e2e körd (ingen UI-ändring).
- **Kvar, granskat:** de flesta överlevande är ekvivalenta (`i > 0` mot `i >= 0` i `shuffle`, gränserna i `spinAngle` där kurvan är kontinuerlig, `halves < 2` mot `<= 2`, fallbacklistor som `(drink.tags || [])`, regexvarianter i `slugify` och `authErrorKey`) eller skydd vars fallback ger samma resultat. Resten i `buildSpinLineup` (döda kategorislottar, `wantBottle`) och `classify` (ordningen bland namngivna ingredienser) står i BACKLOG.

**2026-11-02:** kontaktadressen är nu `kontakt@buildapp.se` (förut `kontakt@orgutveckling.se`). Integritetstexten version 1.5.

**Drift:** riktiga användare finns bara på buildapp.se/sipdeck (GitHub Pages från `main`, A-posterna 185.199.108–111.153). sipdeck.pages.dev har aldrig länkats ut; den och grenaliasen `<gren>.sipdeck.pages.dev` är granskningsytor. Merge till `main` är det som går live och det enda som kräver ägarens ja; en deploy till pages.dev behöver inget eget ja (ägaren 2026-09-25).

**2026-11-02, drinkar, bål och alkoholfritt, live.** PR #38 (`670ab50`), merge 2026-11-02 kl. 13:46, CI grön. Verifierat på buildapp.se i Chromium på 390 px: `app.js?v=1.39`, 133 kort, 7 med Bål, 71 med Alkoholfritt, alla sex chip inom skärmen, Fish House Punch 290 cl vatten vid 24 glas, inga fel. Nya drinkar från Systembolaget, Drinkoteket och Anders Ericksons mest sedda videor, alkoholfria varianter i familjerna (chippet `alcohol-free`, Patriks `e7be9e1`), bål med chippet `punch` och `drink.serves` som startportion. Variantraden scrollar i sidled eftersom familjerna blev större (`centerVariant`, `touch-action:pan-x`). Filterchippen radbryts, så kortet är 44 px lägre och på 360 × 640 px måste man scrolla lite till knapparna. Ångra medan ett sparat kort flyger ut kunde lämna leken utan översta kort: rättat i `promoteDeck`, med test. Alla `bar` nya är `false`, så `BAR_ALLOWLIST` och hjulet är orörda. `iba` är `false` på alla nya. Bål lagras per glas med `serves`, garnering alltid 1 per glas.

**Deploy till Pages från den här datorn:** miljövariabeln `CLOUDFLARE_API_TOKEN` är ogiltig (9109) och går före OAuth-inloggningen. Kör `env -u CLOUDFLARE_API_TOKEN npx wrangler pages deploy <git archive HEAD> --project-name sipdeck --branch <gren>`, det kräver ingen ny nyckel.

**2026-11-01, "Att köpa: ca N lime" på receptet, varianttaggarna borttagna, live.** PR #37 (`f75fe12`), merge 2026-11-01 kl. 11:32, CI grön. Verifierat på buildapp.se i Chrome på 390 px: `app.js?v=1.36`, 14 glas Frusen jordgubb ger "ca 14 lime", inga varianttaggar, inga sidfel. `citrusText` följer `madeFrom` och `form`, så egna drinkar med kända ingredienser räknas också. Antaganden: 30 ml saft per lime, 40 ml per citron, 8 klyftor, skivor eller zester per frukt (`CITRUS_ML`, `CUTS_PER_FRUIT`), inga bra källor hittades, så justera där om verkligheten säger annat. Avrundas uppåt: halvor under 2 frukter, sedan hela. Apelsin ingår inte. `app.js?v=1.36`, 183,5 kB av 185. Verifierat: `npm test` 6 237 + Worker 48, e2e 56/56 (chromium), skärmbilder på 390 px av kort och detaljvy. **Varianttaggarna:** "var 84 cl" och "ny" är borta ur ingredienslistan (ägarens beslut 2026-11-01, de sa inte vad de jämförde med). "Utan: ..." är kvar, och `variantDiff` ger nu bara `removed`. Ingen förhandsvisning på pages.dev: wranglers Cloudflare-token är ogiltig (9109).

**2026-10-31, Frozen Strawberry Daiquiri bytt till Drinkoteket (ägarens beslut), live.** PR #35 (`c4bb130`), Worker `c3af46b3` (föregående `aa3b3e00`), CI grön. Verifierat på buildapp.se: `app.js?v=1.34`, receptet visar rätt mängder och källa på 390 px, inga sidfel. Per drink: 5 cl rom, 3 cl lime, 3 cl sockerlag, 150 g frysta jordgubbar, 75 g is (källan anger två drinkar). Ny enhet `gram` (tak 2000, övriga 100) och ingrediens `frozen-strawberries` (`madeFrom: strawberries`). `batchText` visar ingen sats för recept med gram, eftersom vätskan ensam ger fel volym per glas. Workern gick ut före appen, eftersom formuläret nu erbjuder gram. Bilden ser ut som ett coupeglas medan texten säger margaritaglas, oförändrat sedan juli. `app.js?v=1.34`. Parallell e2e föll på tre tester som gick igenom seriellt (55/55, chromium).

**2026-09-24, audits från aifabriken (`tools/audit-run.mjs`).** Actions: `persist-credentials: false` på checkout i ci.yml. Nya auditrader Secrets (pass, två Firebase-nycklar granskade som publika i `.gitleaksignore`) och Actions (pass). Gick live med PR #19.

# Handoff: Sipdeck

## 2026-10-06, kväll: nattbatchen, **live sedan 2026-10-11** (PR #29 squash `479fc32`, rättning PR #30 squash `b43e291`)

Ägaren mergade båda 2026-10-11. Verifierat live på buildapp.se/sipdeck: `app.js?v=1.31` med barskedsraden i `batchText`. Commit-hasharna nedan är grenens, före squash.

- **Klicktest 2026-10-11** av v1.30 på `batch-2026-10-06.sipdeck.pages.dev` (gäst, Chromium, 390 och 1 280 px): 0 konsolfel, 0 4xx/5xx. Tre fynd rättade i PR #30 (v1.31): (1) en barsked räknas som 5 ml i satsen, samma mått som `formatLineAmount` skriver ut (Porn Star Martini, 2 glas: 36 cl, förut 34); (2) satsraden avrundar inte till hällsteg, per glas är totalen delad (Mai Tai: 25,5 cl totalt, 12,75 cl per glas; oz i decimaler utanför kvartarna); (3) `freshFirst` håller båda grupperna i blandad ordning, så ett filter mindre än minneslistan är slumpat igen, och bara det nyss sedda kortet flyttas från toppen. Kontrollerat över katalogen, 760 fall i cl och ml: totalen är alltid glas gånger per glas. v1.31 är inte klicktestad i webbläsare, bara `npm test` 6 211 + 39 och CI.
- **Lämnat, ägarens val 2026-10-11:** teskedar räknas inte i satsen (två av tre rader är socker; grenadinen saknar 0,5 cl per glas). **Fynd, inte åtgärdat:** Porn Star Martini räknar in vinet i satsen fast det serveras vid sidan av (raden saknar `top`); `tests/home.spec.js:133` räknar appens egna filer som läckor när `BASE_URL` är en förhandsvisning (2 röda där, gröna i CI); kommentaren vid `navigator.vibrate(12)` säger samma anrop som hjulet, som använder 18.

- **Satsvolymer (`286c604`):** från två glas visar kortets baksida och detaljvyn "Sats: 48 cl totalt, 24 cl per glas" (`batchText`, `[data-batch]`, uppdateras av `refreshRecipes`). Liter från 1 l, "före toppning" när receptet har en `top`-rad. Rader med `ml` och barskedar räknas; stänk, bitar, teskedar och utspädning från is ingår inte.
- **Blandning och haptik (`07fd7fe`):** `freshFirst` lägger besökets 12 senaste toppkort sist, sinsemellan blandade, i varje ny blandning (filterbyte eller slut på kort). Listan `seenTop` finns bara i minnet, inget nytt i `localStorage` eller synken. Spara på kortleken ger `navigator.vibrate(12)` (bara Android, **overifierat på riktig telefon**).
- **Avbockat efter kontroll (`0c59ab0`):** W3C (1 CSS-fel kvar, `paint-order`, giltig egenskap som validatorn inte känner), 16 px-fältet (finns inte längre, decimalkomma tas emot), kanonisk domän (301 till HTTPS och headers på plats, mätt med `curl`), varianter (levererat som F1). PR #15-raden är densamma som på `docs/backlog-pr15`.
- **Verifierat:** `npm test` 6 206 + Worker 39, e2e 55/55 i installerad Chrome lokalt (`--workers=4`). Blandningstestet faller 5 av 5 utan ändringen. Skärmbilder av satsraden på kort och detaljvy granskade på 390 px. `app.js` 180,9 kB av 185.
- **Överhoppat, behöver ägaren:** rikare filter (chipraden är mätt att sluta mot kortets kant och `other.spec.js` låser det, så fler chips är ett designval), alkoholfritt läge (ingen drink har taggen, reglaget vore alltid tomt), fler recept och alkoholfria recept (källgranskning och bilder), CSP-skärpning (kräver riktig inloggning på en förhandsvisning), skaka för att blanda (iOS kräver en behörighetsfråga), Hemma-gruppernas placering (smaksak), service worker (villkoret "verkligt behov" är inte uppfyllt).
- **Fynd, inte åtgärdat:** W3C Nu varnar för `aria-disabled="true"` på länken `#wheelEntry` i `index.html`, som har `href`. Det är laddningsläget och klicket stoppas i `app.js`; axe och Lighthouse klagar inte. Utanför det som var beställt.
- **Fällor:** en heredoc i Bash-verktyget halverar dubbla omvända snedstreck och kan lämna ett ensamt CR i filen; då ser git hela filen som ändrad (`git ls-files --eol` visar `w/-text`). Skriv regex-rader med Edit i stället. Arbetskopian är CRLF, så skriptade ersättningar måste följa filens radslut. `ux-checks.mjs` saknar sin Chromium (`chromium_headless_shell-1243`); mätningen här gjordes med installerad Chrome via repots Playwright.

## 2026-10-06: Hemma och Flaskor-kopplingen, **live** (PR #25, squash `cfce434`)

ADR 0001 byggd i chunkläge och utrullad 2026-10-06 på ägarens ja: Worker `909cc820` först (`/state` utan token 401), sedan PR #25. Verifierat live på buildapp.se/sipdeck: `app.js?v=1.28`, `#/skafferi` öppnar Hemma med ett gammalt state i Chrome på 390 px, `pantry` och favoriter orörda, inga konsolfel eller 4xx. D1 exporterad före till `C:/dev/sipdeck-backup-fore-hemma.sql`. Teknikvalen står i [ADR 0001 §Genomförande](../flaskor/docs/adr/0001-sipdeck-hemma.md); **utrullningsordning, återställning, ägar-QA och valen som togs åt ägaren står i [Flaskors HANDOFF.md](../flaskor/HANDOFF.md)** och upprepas inte här.

- **Modell:** `drinks.json` har relationerna `form`, `madeFrom`, `metBy`, `swap` och `shelf` på ingredienserna, sju nya saker man kan ha hemma (citron, apelsin, mynta, ananas, ägg, honung, torrt mousserande vin) och listan `products` (77 regler för flaskor från Flaskor). Katalogen: 95 drinkar, 159 ingredienser. Rena funktioner överst i `app.js`: `coverage`, `swapFor`, `bridgeHome`, `classify`, `homeSources`, `homeGives`, `shopping`, `normalizeHome`.
- **State:** nyckeln `home` i bloben. `pantry` lämnas orörd och är migreringens indata, se `bridgeHome`. `settle()` kör bron varje gång ett state kommer in (katalogen laddad, inloggningens hämtning, synkkonflikt). `reconcileState` och `mergeState` bär `home`; nyckelordningen måste vara densamma som i `normalizeState`, eftersom synken jämför state som JSON-text.
- **Worker:** `PUT /state` bär vidare lagrad `home` när en klient skickar bloben utan den. Inget schema ändrat.
- **Vy:** `#/hemma` (gamla `#/skafferi` kvar), `#/med/<fält>` för "drinkar med det här", `#/hemma/koppla/<kod>` för kopplingskoden (koden lyfts ur adressen direkt).
- **Flaskor-klienten:** `FLASKOR_API` i `app.js`. Ögonblicksbilden ligger i `localStorage` under `sipdeck-flaskor`, per inloggat konto, och tas bort vid utloggning, kontobyte, frånkoppling och svarskoderna `revoked` och `not_linked`. `flaskorEpoch` gör sena svar verkningslösa.
- **Budget:** `app.js` 178,8 kB, taket höjt 150 → 185 kB (agentens val, ägaren har satt taket förut). `app.js?v=1.29` (2026-10-06: inköpshjälpens ingress omskriven, "det nyttigaste först" lästes som hälsosammast). `info.html` version 1.4 beskriver kopplingen. `_headers` Report-Only tillåter `flaskor-api.buildapp.se`.
- **Verifierat 2026-10-06:** `npm test` 6 194 + Worker 39 (nya: `/state` med gammal klient). e2e 54/54 i installerad Chrome lokalt (`tests/home.spec.js` ny: migrering i webbläsaren, samma matchning i alla vyer, gäst på 390 px svenska och 1 280 px engelska, kopplat läge, sista flaskan slut, nätfel, 401, återkallad, sent svar efter frånkoppling, utloggning, kod i adressen, kontextlänk, inköpshjälp). Kontrasttestet fångade en för ljus text i mörkt läge på Hemma, rättad. Skärmbilder: `node img-src/homeshot.cjs http://127.0.0.1:4199 <mapp>`.
- **CI på PR #25 grön 2026-10-06 kl. 16:50** (körning 37481474508: Chromium, Firefox, WebKit och två mobilprofiler). Firefox även lokalt, 53 godkända och 1 överhoppad.
- **Overifierat:** riktig inloggning mot Flaskors Worker (Firebase och API:t är stubbade i e2e), iPhone.
- **Fällor:** `save()` körs innan resten av modulen är initierad, så `haveMemo` deklareras före den. `have()` ger en `Set`, `sources()` en `Map`: `missingIngredients` vill ha `Set` eller lista. Python-servern tappar ibland en anslutning vid 8 parallella e2e-arbetare; kör `--workers=4`.

## 2026-10-04: Hemma och Flaskor, beslutad byggöverlämning

Patrik godkände riktningen och beställde docs samt en ny Claude-byggprompt. [ADR 0001 i Flaskor](../flaskor/docs/adr/0001-sipdeck-hemma.md) är gemensam specifikation, BACKLOG äger Sipdecks arbetssteg. Bara dokumentation ändrad, funktionen är inte byggd. Utveckla med lokal testdata, bevara gästläge, egna drinkar och gamla klienters data. Befintlig ägar-QA kvarstår. Ingen merge till main eller produktionsdeploy är godkänd av denna docs-beställning.

## 2026-10-04: F4, generiska bilder för egna drinkar, **live** (PR #23, squash `0b4702b`)

- **Pausen från 2026-09-25 hävd av ägaren 2026-10-03** (Codex-kvot som annars brann inne vid midnatt). Ägaren godkände merge 2026-10-04; CI grön (6 min 40 s). **Verifierat live på buildapp.se/sipdeck:** `app.js?v=1.27`, alla 48 bilder svarar 200, och förhandsbilden i `#/egen` följer valet (coupe-clear → flute-pink, laddad i 640 px bredd). Hela e2e-sviten går inte att köra mot live som den är: testerna går till `/`, som är buildapp.se:s rot och inte `/sipdeck/`.
- **48 bilder** i `img-generic/<glas>-<färg>.webp` (8 glas × 6 färger, 640 × 800, 9,9–42,0 kB, 1,1 MB totalt). `artMarkup` ger egna drinkar bilden med silhuetten kvar bakom; ett synkat glas utanför de 8 saknar fil, då gömmer `wireArt` bilden och silhuetten står kvar. `app.js?v=1.26`, 147,3 kB.
- **Pipeline: `python img-src/generic.py [workers] [filter ...]`** (gitignorerad). `codex exec` med de fyra frysta referenserna och F4-prompten, sedan konvertering. Återupptagbar: färdig `img-src/generic/<namn>.png` hoppas över, flytta undan PNG:n för att rita om. Sista raden är domen (`PASS: 48/48`), exit 1 vid fel. Ca 2 min per bild.
- **Tre fällor, alla fångas nu av skriptets dom:** (1) Codex ger ibland genomskinlig bakgrund, som `convert("RGB")` gör svart: skriptet lägger bilden på `#FBF7EF` först (5 av 48). (2) Flute och andra höga glas ryms inte i mittbeskärningen 2:3 → 4:5: skriptet krymper och fyller ut sidorna med hörnets pappersfärg i stället för att kapa (avviker från steg 4 bara för dessa). (3) Vid 10 parallella körningar kopierade Codex två gånger en annan körnings bild ur den delade `~/.codex/generated_images` (md5-dubbletter): håll workers ≤ 4, prompten säger nu "kopiera den fil ditt eget anrop rapporterade". Underkända original: `img-src/generic/rejected/` (två dubbletter, en coupe-pink med grå skugga).
- **Granskat:** alla 48 visuellt på kontaktkartor (rätt glas och färg, hela glaset, ingen garnityr, ingen förväxlingsbar med en katalogdrink). Skalan varierar något (coupe-amber och wine-green är mindre).
- **Verifierat:** `npm test` 5 446 + worker 33 (nytt: alla 48 finns, 640 × 800, ≤ 80 kB), e2e 45/45 lokalt och mot https://f4-generic-art.sipdeck.pages.dev, där alla 48 svarar 200 `image/webp`. Skärmbilder av detaljvyn och Mina drinkar, ljust och mörkt.
- **Förhandsbild i formuläret (ägarens önskemål 2026-10-03):** `#customArt` (120 × 150 px) ovanför glas- och färgknapparna i `#/egen` visar samma `artMarkup({custom, glass, color})` som det sparade kortet och byts i en `change`-lyssnare på `#view`, utan omritning. `app.js?v=1.27`, 147,9 kB. `custom.spec.js` kontrollerar att bilden följer valet och laddas. e2e 45/45 lokalt och mot förhandsvisningen.
- **Inte gjort:** bilder för de fem glas Workern tillåter men formuläret inte erbjuder (goblet, hurricane, irish-coffee, julep, margarita). `test.js` låser formuläret till 8 glas; utan val i formuläret vore bilderna döda filer.

## 2026-09-25: T6, Google-inloggning i installerad app, **live** (PR #21, squash `47e8857`)

- **authDomain `sipdeck.buildapp.se`** (samma webbplats som buildapp.se, så redirect klarar blockerad tredjepartslagring). Kedjan: CNAME `sipdeck` → `sipdeck.web.app` DNS only i zonen buildapp.se; Firebase Hosting-sajten `sipdeck` med platshållarsida ur `C:\dev\sipdeck-authhost` (utanför repot, eftersom hela repot publiceras); custom domain registrerad via Hosting-API:t (`OWNERSHIP_ACTIVE`, certifikat klart 20:35, går ut 2026-12-24, Firebase förnyar); `sipdeck.buildapp.se` i Firebase Auth Authorized domains; `https://sipdeck.buildapp.se/__/auth/handler` och origin `https://sipdeck.buildapp.se` på OAuth-webbklienten. Ingen extra TXT behövdes.
- **Kod:** standalone (`display-mode: standalone` eller `navigator.standalone`) ger `signInWithRedirect`, annars popup. `getRedirectResult` vid start; fel visas via `authMessage()`/`authErrorKey()` i kontorutan som öppnas (`redirectError`, nollas vid nästa kontoåtgärd); `auth/redirect-cancelled-by-user` och stängd popup är tysta. `app.js?v=1.25`, 144,5 kB. Test: källkontroller i test.js (gamla "ingen signInWithRedirect"-kontrollen villkorad på den egna authDomain:en), `tests/auth.spec.js` (popup, redirect, fel, avbrott; display-mode emuleras genom att svara på `matchMedia`-frågan). Firebase-stubbar i e2e måste exportera `getRedirectResult`.
- **Verifierat:** npm test 5 398 + 33, CI 222 e2e i fem projekt, e2e 45/45 mot förhandsvisning och sipdeck.pages.dev, lokalt Firefox 44 + 1 överhoppad. Live på buildapp.se/sipdeck och pages.dev: Google-knappen öppnar `sipdeck.buildapp.se/__/auth/handler`, Google visar "Fortsätt till buildapp.se" utan `redirect_uri_mismatch`. **Overifierat:** en fullständig inloggning i Safari och i hemskärmsappen på iPhone.
- **Revert:** `authDomain: 'sipdeck.firebaseapp.com'` i `app.js` (kommentaren står vid raden), höj `app.js?v=`, PR, merge. DNS-posten, Hosting-sajten och listorna kan ligga kvar.
- **Fällor:** klassificeraren stoppar allt som använder firebase-tools-inloggningen (token), så registreringen av custom domain körs av ägaren med `!` (skriptet `hosting-domain.cjs create|get`, receptet i vaultnoten "Firebase Consent Screen"). Chrome-tillägget sitter i ABF-kontot, inte i Gmail-kontot som äger projektet. Lokal Firefox: `--project=firefox` finns bara i `playwright.config.js`, inte i `img-src/verify.config.cjs`: kör `BASE_URL=... npx playwright test --project=firefox`.

## 2026-09-25: designgranskningen, **live** (PR #19, squash `539318c`)

**Live 2026-09-25 ca 18:50:** PR #19 squash-mergad (repot tillåter inte merge-commits trots att API:et säger det). Grenhistoriken som hasharna nedan pekar på finns under taggen `design-granskning-2026-09-25` (`a4a07a1`), grenen raderades vid merge. buildapp.se/sipdeck (GitHub Pages från `main`) och sipdeck.pages.dev (Cloudflare Pages, deployad från `git archive origin/main`, deployment `450564c9`) kör båda `app.js?v=1.24`. CI på PR:en grön i alla fem projekt; e2e 41/41 mot sipdeck.pages.dev; buildapp.se röktestad (kortlek, lägeskortet, hjulet efter Pigg = cocktail + shots, shots förbockat, inga sidfel eller 4xx). Lokala gamla `main` (två commits som PR #16 ersatte) sparad som `backup/main-fore-pr19`.
- **Sista ändringar före merge (`0454d84`, `a4a07a1`):** shots förvalda (`wheelExtras` standard `['shot']`, ett uttryckligt tomt val står kvar), shots per nivå 2/1/0 på nivå 1–3 (ägaren bad om 2 och 1; nivå 3 satt till 0 så att de tre första nivåerna skiljer sig, ändra i `wheel.json` om det ska vara 1). `render()` behåller värdena i ett `form[data-id]` som ritas om: synken efter inloggning skrev annars över ett halvifyllt förslags- eller drinkformulär (hittat av CI Firefox). Förslagstestet väntar på synken och väljer variant med tangentbordet: Firefox valideringsbubbla efter tom inskickning tar klick på den ogiltiga radioknappen, även tvingade.
- **Lokal e2e i Firefox:** `npx playwright install firefox` gav `firefox-1532` som repots Playwright kräver; Chromium/WebKit-byggena för `npm run test:e2e` saknas fortfarande lokalt, så `img-src/verify.config.cjs` (installerad Chrome) plus `playwright.config.js --project=firefox` är den lokala matrisen. Firefox-drivrutinen ger ibland `browserContext.close: Protocol error` vid 4–8 workers; det är nedstängningen, inte testet.

Spec: `design_handoff_sipdeck/README.md` (lokal, ospårad mapp). Förhandsvisning, aldrig produktion:
`wrangler pages deploy <git archive HEAD> --project-name sipdeck --branch design-granskning` → https://design-granskning.sipdeck.pages.dev
- **Batch 1 klar** (`959e307`): fas 0 i PRODUCT.md, T1, T2, T3, T5. **T4 flyttad till batch 3**: utan förvalt läge går nivå 1 inte att välja med reglaget, knapparna i T14 löser det. **T6** gjordes inte i batch 1: `signInWithRedirect` med authDomain `sipdeck.firebaseapp.com` på `buildapp.se` fallerar i webbläsare som blockerar tredjepartslagring. Löst 2026-09-25 med underdomänen `sipdeck.buildapp.se` som authDomain (inte `/__/auth` i roten, som bara ett Firebase-projekt kan äga), se överst. **T5**: "GitHub Pages" står kvar, det är faktisk drift.
- **Batch 2 klar** (`d6dfc42`): T7–T13, deploy verifierad.
- **Batch 3 klar** (`701e01d` + `e766ad6`): T4, T14–T18. `app.js?v=1.15`, förhandsvisning deployad och e2e 25/25 grön mot den. Hjulet är ett lager `#wheelLayer` över kortleken (kortleken ligger kvar i `#view`; `render()` hoppar över `#view` via `keepBase`/`renderedBase`, och `#view`, headern och navet är `inert` medan lagret är öppet). FLIP i `wheelFlip(open)`, `runSpin` inbyggt i `spinWheel` (`wheelSpinId` stoppar övergivna snurr), vågpatch i `selectWheelMood`, `wheelPicker` styr väljare/resultatkort, ny inställning `wheelLabels`. Budget höjd 99 → 104 kB (103,0 kB nu). `wheel-view-draft.js` är inlagd; dess etikettmatte var fel och är rättad.
- **Batch 4 klar** (`daa32ae`): fas 4. `app.js?v=1.16`, budget 104 → 113 kB (111,6 kB nu), förhandsvisning deployad, e2e 29/29 lokalt och mot den (ny `tests/other.spec.js`). Skafferi: sökfält (`pantryQuery`, `filterPantry()` döljer i stället för att rendera om), live-räknare `#pantryCount`, "Nästan klart" först som **sidledes rad** (att bocka av ska aldrig trycka ner rutorna) och **dold vid tomt skafferi** (samma regel som batch 1), ingredienser efter `ingredientCounts()`. Inställningar: språk, enhet (`data-unit-setting`), hjul, sist kontot som `<details id="account">` ("Synka mellan enheter ›", `accountOpen` överlever render). **Enheten finns kvar på korten också**: fas 2 rad 90 kräver den där, så "flyttas hit" tolkades som "läggs till här". Konto: lägena `accountMode` login/register/forgot byts via `#accBody` utan render, e-posten följer med; radering i `<dialog id="accDelete">`; Firebase-koder via `authErrorKey()` (inkl. `auth/invalid-credential`, som moderna SDK:n ger i stället för wrong-password), stängd Google-popup visas inte som fel. Favoriternas tomma läge och "×"-ångra fanns redan. Nav: max 640 px centrerad, 12 px; "Inställningar" ryms vid 320 px så inget byte till "Mer". Sidbyte: 160 ms på `#view` bara när hashen ändras och `#view` ritas om (hjulet går via `keepBase`, räknas i e2e); sökvyn tonar bara, eftersom en transform på `#view` blir containing block för dess `position:fixed`.
- **Batch 5 klar** (`1850ee1`): F1 varianter. `drinks.json` schema 2 med 11 familjer ur kandidatlistan (spicy-margarita finns inte i katalogen och lades inte till: nytt recept kräver källgranskning), `variantLabel` på varje medlem, `aliases` bara där namnet inte räcker (tommys), valfritt `art`. `type` normaliserad till `spirit-forward`, validatorn tvingar typlistan och familjernas integritet. Rena funktioner `groupFamilies`, `deckCards` (enda filtrerade medlem, sparad, primary), `variantDiff`. Kortleken köar familjer (Alla-räknaren räknar kort: 81 av 95 drinkar), hjulet tar en medlem per familj (sparad först). Baksidan: `.variant-seg` byter kortet på plats via `switchVariant` (`deckQueue[0]` blir visad variant, så Spara sparar den; portionerna följer med), diff "ny"/"var 5 cl"/"Utan: …" (`[data-was]` patchas av `refreshRecipes`). Favoritdetaljen (dit sök och djuplänkar går) har samma kontroll; byte = `replaceState` + render utan sidbyte eller annonsering. Sök: direktträffar, "Varianter", "Taggad: …". Sync-formatet oförändrat (favoriter är fortfarande drink-id). `app.js?v=1.17`, budget 113 → 120 kB (118,7 kB nu), e2e 32/32 lokalt och mot förhandsvisningen (ny `tests/variants.spec.js`). **Fynd:** taggar är engelska id:n utan översättning, så "Taggad: spicy" visas på svenska och svenska sökord träffar inga taggar.
- **Fynd, öppna:** (1) ~~T16:s krav~~ stängt 2026-09-25: ägaren bryr sig inte om maxfarten; se "Hjul och inställningar" nedan. T16:s krav "derivatan ≤ 1000°/s" håller inte vid maxresan: 1 062°/s vid 4 varv + 359°, 957 vid typisk resa. Testet mäter typisk resa. Ägarbeslut om kurvan ska ändras. (2) Nivå 5:s resultatkort slutar på 659 px av 664 vid 390×844: ryms, men utan marginal. (3) Minihjulet är färgat, stora hjulet öppnar neutralt (T4), så färgen byts under flygningen. (4) I mörkt läge har skivan papperbakgrund så att nedtonade sektorer inte blir grumliga.
- Verktyg: port 4173 upptas av annat projekt; kör `python -m http.server 4199` och `BASE_URL=http://127.0.0.1:4199 npx playwright test -c img-src/verify.config.cjs`. Hjälpskript (gitignorerade): `img-src/shot.cjs`, `img-src/drag.cjs`, `img-src/wheelshot.cjs <url> <dir>` (hjulets lägen i 390×844/664, ljust/mörkt, `LABELS=1` för sektornamn, skriver panelens nederkant), `img-src/flipshot.cjs <url> <dir>` (bildrutor mitt i öppna/stäng). app.js-budget 150 kB (sedan 2026-09-25). dcg-hooken blockerar heredoc med `>` och `rm -rf` i Bash: använd Edit, skriptfil eller en ny mapp.
- **Batch 6 klar lokalt** (`e9a122b`): F2 + F3. `app.js?v=1.18`, budget 120 → 140 kB (138,7 kB nu, ca 6,5 kB är nya strängar), förhandsvisning deployad, e2e 36/36 lokalt och mot den (ny `tests/custom.spec.js`, inloggat läge med stubbad Firebase-modul och API via `page.route`). **F2:** formulär `#/egen` och `#/egen/<id>` (namn, 8 glas, 6 färger, ingredienser via `<datalist>` ur katalogen, fritext blir `label` + slug-id, mängd i cl/ml/oz eller qty-enheter, metod, källa), lagring `sipdeck.custom` = `[{id, drink, updatedAt}]`, `drink: null` är en radering som vinner över en inaktuell enhet. `db.catalog` + egna = `db.drinks` via `applyCustom()`. Egna drinkar: `bar: false` (aldrig i hjulet), märkta "Egen" (chip på kortet, meta i sök/listor), egen sektion "Mina drinkar" i Favoriter (inte dubbelt i favoritlistan), glassilhuett tills F4. Radering med ångra-toast. Synk: `pullCustom()` vid inloggning (GET /drinks, nyare lokala PUT/DELETE), `putCustom()` skickar direkt; gamla Workern ger 404 och allt stannar lokalt. **F3:** `similarDrink()` (Jaccard ≥ 0,6 på essentiella id:n, "3 av 4 ingredienser gemensamma"), `#/foresla/<id>` med obligatoriskt val variant/ny och godkännande, status Skickad/Granskas/Publicerad/Avböjd i Mina drinkar och detaljen. **Worker:** `/drinks`, `/drinks/:id`, `/suggestions`, `/suggestions/mine`, `/admin/suggestions[/:id]` (Bearer `ADMIN_TOKEN`, SHA-256-jämförelse), fel via `HttpError`. Formregler i `worker/drink-rules.js`, delade med test.js som kör hela katalogen genom dem. `worker/worker.test.mjs` (i `npm test`) kör Workern i node med `node:sqlite` och riktig RS256-verifiering mot egen nyckel, 28/28. Även kört i `wrangler dev --local` mot lokal D1 med CLI:t (pull/decline/publish). **Beslut:** `DELETE /account` raderar egna drinkar och nya/avböjda förslag, och kopplar loss accepterade/publicerade från UID (`firebase_uid = ''`) i stället för att behålla UID:t; info.html 1.3 säger så. **Rättat på vägen:** `buildCard` kopplade bildladdning på ett `<img>` som egna drinkar saknar.
- **Batch 6 fjärrsteg gjorda 2026-09-25 (ägarens ja):** `schema.sql` körd mot fjärr-D1 `sipdeck` (6 skrivna rader, `users` orörd med 8 rader), Worker `sipdeck-api` deployad (version `6bf0985e`, nya rutterna svarade efter ca en minuts spridning; första anropen gav blandat gammalt och nytt), secret `ADMIN_TOKEN` satt. Nyckeln ligger i `~/.config/sipdeck/admin-token` (utanför repot); CLI: `SIPDECK_ADMIN_TOKEN=$(cat ~/.config/sipdeck/admin-token) node scripts/suggestions.js pull`, verifierad mot live (0 förslag, fel nyckel ger 401). Förbrukning före: kontots D1 ca 2 500 skrivna och 88 000 lästa rader senaste dygnet. **Ej verifierat live:** inloggat flöde för egna drinkar och förslag med riktig Firebase-token (täcks av `worker.test.mjs` och e2e med stubbar). Frontenden gick live med PR #19 (se överst).
- **Fynd batch 6:** `deck.spec.js` "save button ... undone back onto the top" föll en gång av fyra körningar mot förhandsvisningen (undo lade inte tillbaka kortet överst i tid), grönt i tre omkörningar och lokalt. Koden där är orörd i batch 6; bevaka. Verktyg: `img-src/customshot.cjs <url> <dir>` (F2/F3-skärmar 390×844 ljust/mörkt, inloggat via stubbar). Port 8787 upptas av en annan dev-server: kör `wrangler dev --local --port 8799 --ip 127.0.0.1`. `worker/.dev.vars` (gitignorerad) har en lokal ADMIN_TOKEN.
- **Mejlavisering deployad 2026-09-25** (`sipdeck-api` version `ee38ec80`, 100 %, ägaren körde deployen; bindningar `ADMIN_TOKEN`, `DB`, `MAIL` → Gmail bekräftade via API, rutterna svarar 401/404 som väntat): `POST /suggestions` mejlar ägarens Gmail från `forslag@buildapp.se` via bindningen `MAIL` (`[[send_email]]` låst med `destination_address`), i `ctx.waitUntil` med `.catch`, så ett kastande mejl aldrig stoppar förslaget. Objektformen `send({from,to,subject,text})` i stället för egen MIME: inbyggd, inget beroende, testbar i node; bekräftad i workerd lokalt (probe gav `messageId`). `worker.test.mjs` 30/30 (mejl vid 201, inget vid 400/429, sparas när mejlet kastar). Email Routing påslaget på `buildapp.se` 2026-09-25 (Strato-MX på apex borttagen efter ägarens ja, `kontakt@buildapp.se` vidarebefordras till Gmail; se vaultnoten "Email Sending (Resend)"). **Verifierat live 2026-09-25:** ägaren fick mejlet i Gmail. Port 8799 upptas av en kvarglömd workerd (PID 61012 sedan 15:26): kör `wrangler dev` på annan port eller stäng den.
- **F4 pausad (ägarbeslut 2026-09-25, hävt 2026-10-03, se överst):** inga nya bilder förrän "Mina drinkar" är live och används. Signalen: Workern mejlar "Sipdeck: Mina drinkar används" när en person sparar sin första egna drink (ingen rad i `user_drinks` sedan tidigare; räknas i samma fråga som 100-gränsen, ingen extra läsning i anropet), med antal personer och inget av drinkens innehåll. Test 33/33. Deployad i samma version. Ägarens idé: återanvänd befintliga, generiska bilder (`img/`, `img-src/*-card.webp`) per glas och färg i stället; ej utrett.
- **Hjul och inställningar (`2139dd1`, ägarens ja 2026-09-25):** öl/cider, vin (med "Flaska!") och shots är av som standard och slås på i Inställningar (`wheelExtras`, ersätter `wheelOutcomesExcluded`; gamla bortval glöms). Vatten och Red Bull ligger kvar (nivå 4–5 bygger på dem). Rättat: "Flaska!" med vin av gav 11 sektorer, nu cocktail. Snurr: de tre första per besök `SPIN_SLOW` (5,6 s, `tail: 3`, ca 218° de sista 2 s), sedan `SPIN_FAST` (2 s, tre varv). Inställningar: kontot överst (**avviker från specens rad 141**, ägarbeslut), tre knappar "Även i hjulet" i stället för åtta rutor, hjälptexten borttagen. `app.js?v=1.19`, 139,2 kB. `npm test` 5 394 + worker 33, e2e 36/36 lokalt. Efter merge: en flik med gamla appen som inte laddats om kan tappa `wheelExtras` vid synk (blir standard). Shots blev sedan förvalt, se överst.
- **Kortlekens filterrad (`5530566`, ägarens rapport 2026-09-25):** "Bas ▾" öppnades inte: `.fchip::after` (förstorad tryckyta) låg över den osynliga `<select>`, nu `z-index:1`. Raden hade sidans kanter i stället för kortets; nu `margin: 0 calc(max(0px, (100% - 340px) / 2) - 5px)` (samma kanter som `.deck`, 5 px för fokusringen), pillrarna `flex:1 0 auto`, sidmarginal 13 → 10 px så att de ryms i 340. Kanterna ligger exakt mot kortet vid 390 och 430 px; vid 360 rullar raden 11 px. `app.js?v=1.20` (bara cache-nyckeln, `index.html` ändrad). Förhandsvisning deployad, e2e 38/38 lokalt och mot den (nytt test i `other.spec.js` vid 390/430). Inställningstestet föll en gång i första körningen mot färsk deploy, grönt i 5 + 38 omkörningar; bevaka tillsammans med deck-undo-fyndet.
- **Nivå 5:s resultatkort (`ff25f12`, ägarens ja 2026-09-25):** batch 3 hade gömt `repeatCopy` (visades bara i väljaren efter "Byt"). Nu visar kortets blå ruta landning 1 `copy`, 2 `repeatCopy[0]`, 3+ `repeatCopy[1]` (`forcedResultLine`); väljaren visar alltid `copy`. Säkerhetsraden finns bara på engelska (`wheel.json` `safety.en` "Don't drink and drive."; ägaren: uttrycket är engelskt) och står i etikettens plats ("Your order"), så kortet håller 659 px vid 390×844 (en extra rad gav 676). `app.js?v=1.21`, e2e 40/40 lokalt och mot förhandsvisningen. Fynd (2) om marginalen kvarstår oförändrat.
- **Hjulstarten (`d460a75` + `c879951`, ägarens val 2026-09-25, avviker från T4/T14):** före första valet i ett besök ligger lägena (emoji + namn, fem kolumner) i `#wheelIntro` över en nedtonad disk (`.wheel-intro .wheel-disc{scale:.88;opacity:.4}`, navet, pekaren och fönstret dolda, panelen under tom). Kortet tonas in 420 ms in i flygningen; `wheelFlip` delar ut CSS-`scale` ur flygtransformen (`scale` verkar utanför `transform`). Val: kortet blir `inert`, tappar `data-wheel-mood`, glider ner mot `.wheel-moods` under hjulet och tonas bort medan disken växer tillbaka och vågen fyller sektorerna. `wheel_pick_below` är nu "Välj ett läge". **Budget 140 → 150 kB** (ägarens beslut). OBS: `d460a75` committades med budgettestet rött (siffran missades), rättat i `c879951`; kontrollera exit-koden från `npm test`, inte bara grep-raden.
- **Skafferiets "Nästan klart" (`c9ef599`, ägarens val):** rubriken "Nästan klart · N", raden tonar ut mot höger (`mask-image`), knappen "Visa alla"/"Visa färre" (från 3 kort, `almostAll`, nollställs när man lämnar skafferiet) lägger samma kort i `grid auto-fill minmax(10rem,1fr)`, alltså två kolumner vid 390 px. Avbockning byter inte läge. `app.js?v=1.23`, 142,9 kB. e2e 41/41 lokalt och mot förhandsvisningen.
- Kvar: inget i designgranskningen. F4 gjord 2026-10-03, se överst.

## 2026-09-23: Rosa pantern, lokalt verifierad

PR #16 för Tinto de verano är mergad på `origin/main` som `2002a31`. Den nya lokala grenen `feat/rosa-pantern` utgår från den versionen. Ingen push eller driftsättning är gjord.

- `drinks.json`: Systembolagets recept med 20 ml vodka, 40 ml vaniljlikör, 120 ml mjölk och 15 ml grenadin, samt rött cocktailbär i highballglas. Nya ingredienser: `vanilla-liqueur` och `milk`. `bar: false` tills en separat bargranskning gjorts. Katalogen har 95 drinkar och 152 ingredienser.
- Bild: inbyggd ImageGen med de fyra frysta stilreferenserna. Källa och exakt prompt finns lokalt i `img-src/rosa-pantern.png` och `img-src/rosa-pantern-prompt.txt`; produktionsfilen är `img/rosa-pantern.webp`, 640 × 800, 27 586 byte, Pillow quality 72/method 6. Original och WebP har granskats visuellt.
- `node test.js`: 5 027 godkända, 0 fel. `git diff --check`: godkänd. `docs/PRODUCT.md` är rättad: den körbara validatorn kräver ett namn som sträng.

## 2026-09-16: Tinto de verano och receptkontroller, lokalt verifierat

Ägaren godkände publicering via PR och sedan merge den 2026-09-16, med förtydligandet att invänta CI och verifiera PR-grenen på Cloudflare först. Lokal verifiering nedan är klar; merge sker först efter grön CI och kontrollerad Pages-preview.

- `drinks.json`: Tinto de verano med 80 ml vardera torrt rödvin, sodavatten och citronläsk, samt citronskiva. Ny ingrediens `lemon-soda`, separat från citron- och limeläsk. Saveur använder lika delar vin och läsk med valfritt sodavatten; både källtext och metod märker vår 1:1:1-anpassning. `bar: false`, drinken har inte genomgått bargranskningen. Katalogen har nu 94 drinkar och 150 ingredienser.
- Bild skapad med inbyggd ImageGen och de fyra frysta referenserna. Original och exakt prompt: `img-src/tinto-de-verano.png` och `img-src/tinto-de-verano-prompt.txt`. Produktionsbild: `img/tinto-de-verano.webp`, 640 × 800, 46 776 byte, Pillow quality 72/method 6. Original och färdig bild visuellt kontrollerade.
- Enhets- och portionskontroller radbryts utan mindre tryckytor. Svenskt läge visar cl/ml; ett sparat oz-val visas och kopieras som cl men behålls för engelskt läge. Långa kortrecept scrollar inom kortet, knapparna ligger kvar. Native vertikal touchscroll behöver `touch-action:pan-y` på själva scrollbehållaren; bara på kortets förälder räcker inte. Avbruten pekargest städas utan att vända eller spara kortet.
- Verifierat: `node --check app.js`, `node test.js` (4 977 gröna), `git diff --check`, tio Playwright-test i installerad Chrome. 320/375/390 px, svenska/engelska, enhetsbyte, portionsskalning, bildladdning, kopiering, tangentbordsstyrning samt vertikal touchscroll och horisontellt spara-svep. En kommentarbaserad pekartest ersattes av beteendetest. Firefox och Safari inte körda i detta pass.
- Lokal verktygsväg: Playwrights förväntade browserrevision saknas; installerad Chrome fungerar via `channel: 'chrome'` och lokal `img-src/verify.config.cjs`. `uv` behöver skrivbar cache, här `img-src/.uv-cache`; Pillow hämtades med godkänd nätåtkomst. Inga appberoenden tillagda.

## 2026-09-16: tryckytor 44 px, PR #15

Fitts-fyndet rättat på branchen `fix/tryckytor-44px` (två commits): bottennav,
logga och filterväljare 44 px, kortens stegare, enheter och portionsfält 48 px
eftersom korten i leken ritas skalade ner till 0,93. Mätt lokalt mot
`http.server`: 2 ytor kvar, kryssrutorna (etiketten är ytan). `node test.js`
grönt; e2e inte körd, Playwright-webbläsarna för 1.61 saknas på maskinen.
**Mergad som `0fbef8f` via PR #15 den 2026-09-16.** Förhandsvisning av grenen på Cloudflare Pages (preview, inte produktion): https://fix-tryckytor-44px.sipdeck.pages.dev (2026-09-16, `wrangler pages deploy` ur `git archive`).

Read this first, then docs/PRODUCT.md (what to build + acceptance criteria), then BACKLOG.md
(what's next). Written for AI agent sessions picking this up cold.

## Recent work

- **2026-09-16, policy 1.2 (PR #13):** info.html said Cloudflare hosts the app; the files are on GitHub Pages, now named as host with its logs. Firebase code is fetched from gstatic.com only when the account feature is used, now stated in both languages. Found by an external privacy review of a sister site. `node test.js` 4936 passed. Merged by squash on the owner's order the same afternoon (`41f85a8`), policy 1.2 verified live.

**2026-09-08: Google-knappen enligt Googles riktlinjer, plus tre äldre commits som låg och väntade. Rebasad på main och pushad.**

- "Logga in med Google" under Inställningar → Konto följer nu
  developers.google.com/identity/branding-guidelines (ljust tema): vit, 1 px `#747775`,
  färgad G-logga som inline-SVG i `app.js`, medium 14/20. Roboto används bara om den
  finns lokalt, CSP:n har `font-src 'self'`. `.account .gsi` vinner över `.account button`
  på specificitet. Samma ändring gjord i Grammat och Beefcake samma dag.
- **Fälla som upptäcktes före pushen:** `policy-reachable` grenade av före `80c1528`,
  som skrev in Cloudflare Web Analytics i `info.html` (version 1.1). En merge rakt av
  hade backat policyn till version 1.0 och återinfört påståendet att sajten inte laddar
  någon klientbaserad analystjänst, vilket är fel och står på en publik sida. Branchen
  rebasades därför på `origin/main` först, och `info.html` är nu oförändrad mot main.
  Kontrollen som fångade det: `git diff origin/main..HEAD -- info.html`.
- `node test.js` 4 936 gröna efter rebasen, bundle-budgeten håller. Verifierat i Chrome
  på inställningsskärmen: knappen renderar med logga och 40 px höjd, exakt en länk till
  `info.html`, inga konsolfel.

**2026-08-27: bundle-budgettestet mätte fel sak.**

- `test.js` byte-räknade arbetskopian mot en budget på 89 kB. En Windows-utcheckning
  är CRLF och lägger på ~1,8 kB som aldrig deployas, så checken var röd utan att
  något faktiskt vuxit: 89 078 byte mot 89 000, medan filen i git är 87 243. Den
  strippar nu CR först och mäter alltså det git lagrar och Pages levererar.

**Samma dag, en ändring som togs tillbaka efter preview:** `viewSettings` fick en
länk till `info.html`, på antagandet att policysidan inte gick att nå utan konto.
Fel. `accountSection()` innehåller redan länken för både inloggat och utloggat läge
och renderas inuti `viewSettings`, så den var redan nåbar. Länken blev en synlig
dubblett på inställningsskärmen och plockades bort. Testet `split('href="info.html")
.length === 3` fångade det korrekt och lämnades orört.

**Läxa:** kontrollera renderingen innan du drar slutsatsen att något inte går att nå.
Ett grep på var länken står i källan visade två träffar i kontosektionen och sa
ingenting om vilken vy den hamnar i.

## Current state in one paragraph

**Cloudflare Web Analytics on the buildapp.se zone, info.html v1.1, 2026-08-27.** The
zone now auto-injects `beacon.min.js` (cookieless page-view stats) into all proxied HTML,
so `buildapp.se/sipdeck/` reports page views without any code change. `info.html` (sv + en)
describes it: new sentence under "Utan konto", a visit-statistics legal basis, and the
cookies paragraph no longer claims "no client-side analytics service". Pushed to main only,
which updates the GitHub Pages origin behind `buildapp.se`; **not** wrangler-uploaded to
`sipdeck.pages.dev`, which also gets no beacon (different zone). The enforced CSP in
`_headers` applies to the Pages origin only, so it does not block the beacon on the canonical
domain; if those headers are ever mirrored to the zone (nextAction), add
`https://static.cloudflareinsights.com` to `script-src`.

**Accessibility, metadata, response-header and wheel-transition pass 2026-07-24.**
The deck now keeps every non-top card and hidden card face `inert`; Enter/Space flips the
focused top card, Arrow Left/Right still skips/saves, and focus follows the promoted card.
Card faces synchronize `aria-hidden`/`aria-expanded`, unit buttons expose `aria-pressed`,
missing pantry ingredients have screen-reader text plus non-color visual cues, and Firebase
account feedback is a field-associated polite live region. The deck and search routes gained
localized visually hidden H1s; `index.html` and `info.html` declare their canonical
`buildapp.se` URLs. New `_headers` supplies `nosniff`, clickjacking protection, referrer and
permissions policies, a minimal enforced CSP, and a broader CSP Report-Only inventory for
Cloudflare Pages. This file does not fix the canonical domain's current Cloudflare→GitHub
Pages proxy: HTTP→HTTPS, matching response headers and any HSTS decision remain external
zone work; do not enable `includeSubDomains` before inventorying all of `buildapp.se`.

The same branch completes the premium wheel transition: the pointer has its own
View Transition layer and delayed entrance/early exit. Firefox keeps the shared native
transition geometry but uses a dedicated fade-only snapshot path to avoid nested compositor
transforms; the CSS fallback remains available for browsers without View Transitions and
stays active for 900 ms. Reduced motion disables the pointer animation, the cache key is
`app.js?v=1.12`, and the mobile
Safari project now targets iPhone 15 Pro. Tests: `node --check app.js` green,
`node test.js` 4,936 green, Chromium accessibility 2/2 green, Chromium wheel 2/2 green
(one Firefox-only case skipped), and the full non-Firefox matrix green across Chromium,
WebKit, mobile Chrome and mobile Safari with zero browser-console warnings/errors in manual
desktop/mobile checks. Firefox wheel tests pass 3/3 both locally and against the isolated
Cloudflare preview; ten repeated open/close cycles kept the native shared-element geometry
active in both directions with no console errors or clipped snapshots. The managed Windows
sandbox cannot spawn Firefox's tab subprocess, so Firefox must run outside that sandbox.
The wheel-only preview is `https://wheel-firefox-preview.sipdeck.pages.dev` (immutable build
`https://eb8ca1ab.sipdeck.pages.dev`); the accessibility/header changes are not deployed.

**Garnish-overlap artwork fix 2026-07-23.** Champagne Cocktail, Cosmopolitan, Bee's
Knees and El Presidente were precisely retouched so their citrus curls no longer pass
through the glass; the tiny Old Fashioned peel tip that crossed the liquid line was
removed as well. All five production assets remain exact 640×800 WebPs within the
80 kB budget. `node test.js`: 4,930 green.

**Editable recipe scaling 2026-07-23.** Recipe cards and favorite details now use a number
input plus minus/plus buttons for 1–100 servings. Native browser spinner arrows are hidden so
the larger controls remain the only visible steppers. The count is transient to the active drink,
so moving to another recipe starts at 1 instead of carrying a batch size across recipes.
The legacy `settings.servings` field remains in the v1 sync shape for compatibility but is no
longer used by the UI. The Settings screen no longer repeats the read-only unit, servings,
bar-only or base-spirit values because those controls already live in their working contexts.
`app.js?v=1.8` cache-busts the change.

**Wheel-transition follow-up 2026-07-23.** The shared mini-to-full wheel transition now runs
in Firefox again and is shortened from 560 ms to 360 ms. Opening displays the populated
full-wheel snapshot while it grows; closing explicitly keeps that same populated snapshot
visible while it shrinks, instead of scaling up the empty mini-wheel artwork first.
`app.js?v=1.7` cache-busts the route change. The privacy contact in both languages is now
`kontakt@orgutveckling.se`. `node test.js`: 4,930 green.

**Privacy/global-launch baseline deployed 2026-07-23 (`a66c15d`).** `info.html` contains
Swedish and English privacy information, local-storage/cookie information, terms and
responsible-alcohol guidance, and is linked from both account states. Fonts are now served
locally. Firebase is dynamically imported only after account use (or for a returning signed-in
user), so ordinary logged-out visits no longer contact Google or create Firebase storage.
No client analytics, consent banner or age gate was added. Cloudflare reports the existing D1
database with `jurisdiction: null`; an EU lock requires a separately planned create/migrate/swap.
`node test.js`: 4,924 green. The same release deployed the sync/security and wheel changes
below. Worker version: `1fa52455-c0af-4882-b331-d94efaf6ee07`; Pages deployment:
`fb6ece2f.sipdeck.pages.dev`, redirected to the custom domain. `buildapp.se/sipdeck/info.html`
returned 200 with the expected policy and unauthenticated `GET /state` returned 401 after
deployment. Previous paragraph, superseded below, kept for history:

**Sync/security hardening done 2026-07-23, deployed in `a66c15d`.** `PUT /state` now uses an
SHA-256 state tag plus atomic compare-and-swap; the browser persists a per-account sync base
and three-way merges conflicts, preserving both independent edits and removals. Account
deletion wipes state before deleting the Firebase user, leaves a two-hour tombstone so old
tokens cannot recreate data, and an hourly Worker cron purges that marker. Firebase token
verification now validates `iat`/`auth_time` and refreshes JWKS once on an unknown `kid`.
`node test.js`: 4,915 green. The wheel View Transition smoothing changes in `app.js` and
`index.html` were included in the same release. Previous paragraph, superseded below, kept
for history:

**BACKLOG 22 done, v1.5 closed, deployed in `a66c15d`.** Two independent wheel-preference toggles in
Settings, grilled first (`/grilling`) to resolve the opt-in/opt-out mismatch and empty-pool edge
cases. (1) "Bara favoritdrinkar" — `buildSpinLineup`'s cocktail slots draw first from
`state.favorites` (still intersected with `bar:true`), topping up from the full `bar:true`
catalog with no repeats whenever favorites can't fill every slot; zero favorites = toggle-off
behavior. (2) Per-outcome checkboxes for beer/cider, wine and shot (`wheel.json` outcomes), all
checked by default; emptying a whole category redirects that mood's slots to extra cocktails
instead of breaking the 12-sector lineup (`buildSpinLineup` precomputes "dead" category slots
before sampling cocktail picks). Both fields live in `state.settings`, last-write-wins on sync
like every other setting, no Worker/D1 schema change. `app.js` grew to 78,377 bytes; `test.js`
budget bumped 74 kB → 79 kB, 14 new cases. `node test.js`: 4,335 green. Chrome DevTools
MCP-verified on local HTTP: both settings persist across reload, wheel spins correctly with a
shot excluded and with favorites-only on but zero favorites saved (full-catalog fallback, no
crash), zero console errors. Not yet exercised: real multi-device sync of the two new settings
fields, or a spin with enough real favorites saved to see the "only mine" pool actually bite.
Follow-up same day: Konto (account/sign-in) moved up in `viewSettings()` to sit above both
wheel-preference blocks (split into a second `<dl class="settings">` after `accountSection()`),
markup reorder only, no new strings or state.
Previous paragraph, superseded below, kept for history:

**BACKLOG 21 done, v1.4 closed, deployed 2026-07-21.** Full-catalog search over all 92 drinks
by name or ingredient (`#/sok`), separate from filtering the saved favorites list — the ask was
to find *any* drink to read its recipe or save it, not narrow down what's already saved.
Reuses the wheel's established full-screen pattern: a new header icon (`#searchEntry`, visible
on every tab) opens `#/sok`, which reuses `.wheel-screen`/`.wheel-topbar` for the shell and the
existing `.fav-open`/`data-id` open-detail pattern (already shared by the favorites list and the
wheel result) to land on the `#/favoriter/<id>` detail view — Save/Remove and the full recipe
needed zero new code. New pure `searchHaystack(drink, ingredientNames)` +
`matchesSearch(haystack, query)`, substring/case-insensitive against the drink name and
current-language ingredient names. One bug caught before shipping: `render()`'s transient-state
reset was clearing `searchQuery` on the Back-from-a-result round trip, losing the typed query —
fixed with the same `detailId === null` guard the wheel-visit tracking already used for
surviving a detail peek. Live-as-you-type re-renders the whole view like every other control, so
the input handler saves/restores focus and cursor position around `render()`. Zero Worker/D1/
state-shape changes. `app.js` grew to 73,504 bytes; `test.js` budget bumped 71 kB → 74 kB.
`node test.js`: 4,321 green. Playwright-verified on local HTTP (phone viewport): search opened
from both Kortlek and Favoriter (Back returns to whichever tab it opened from), live filtering,
opening a result and saving it, no-match empty state, query+results surviving a detail round
trip, zero console errors. Committed (`722f51f`), pushed to main, and deployed: `npx wrangler
pages deploy . --project-name sipdeck --branch main` succeeded, both production origins
(`sipdeck.pages.dev` and `buildapp.se/sipdeck`) reverified serving the new `app.js` after
deploy. Not exercised: mobile Safari/real-device touch typing (only Playwright/Chromium tested
locally). Previous paragraph, superseded below, kept for history:

**Pantry-awareness pass done 2026-07-20 (grilled via `/grilling` before building, not on the
backlog as a numbered item yet).** Three things, all sharing one new pure helper
`missingIngredients(drink, pantry)` (app.js, next to `canMake`) that returns the essential
ingredient lines a drink is missing from `state.pantry`: (1) favorite list rows
(`viewFavorites()`) show a muted badge when a drink isn't makeable — the missing ingredient
name(s) if 1-2 are missing, "Missing 3+" past that; the favorite **detail** view is untouched
except missing essential ingredient rows get `--sd-ink-2` text via a new `.pantry-missing`
class, kept strictly separate from the pre-existing `favChecked` mixing-checkoff (`.done`,
strikethrough) — the two can coexist on the same row without conflict, verified in Playwright.
(2) `viewPantry()` gained a "Nästan klara"/"Almost there" section listing every drink missing
*exactly* one essential ingredient, each row a plain `<a href="#/drink/<id>">` (the existing
BACKLOG-16 deep-link route, free reuse). (3) Bugfix: `pullState()` no longer does unconditional
server-wins — it now unions `favorites`/`pantry` between local and server state via a new pure
`mergeState(local, server)` (settings stay server-wins, unchanged direction) so pantry/favorite
edits made while logged out survive the next login instead of being silently overwritten.
`pullState()` also now pushes the merged result back after merging, so the server converges to
the same union. No new state keys — still the exact `sipdeck` blob shape in docs/PRODUCT.md. Design
was grilled question-by-question first (three explicit decisions locked: badge text is
name+cutoff not a bare count; the "already have" bonus in the detail view is a plain muted
color, deliberately not reusing the save/skip gesture colors per the documented rule that
skip-red is gesture-only; and the sync fix is a pure union-merge, not a warn-dialog or a
pantry lock, since the "logged-out is the product" principle rules out locking and a union can
never lose data in either direction). `app.js` grew to 69,641 bytes; `test.js` budget bumped
70th time, 68 kB → 70 kB (comment dated in `test.js`). `node test.js`: 4,315 green (7 new:
`missingIngredients` essential/non-essential/empty-pantry cases, `mergeState` union/dedupe/
settings-server-wins cases). Playwright-verified on local HTTP (phone viewport, 390×760) with a
seeded pantry/favorites state covering all badge cases (0, 1, 2, 3+ missing): favorite list
badges render correct SV and EN text ("Saknar: Triple sec" / "Missing: Triple sec", etc.),
"Nästan klara" lists exactly the 1-missing drinks with working deep links, the detail view's
Triple sec row got `.pantry-missing` (muted color confirmed via computed style,
`rgb(110, 100, 85)` = `--sd-ink-2`) while non-essential garnish rows stayed unaffected, and
toggling the mixing checkbox on that same row added `.done` alongside `.pantry-missing` without
disturbing either. Zero console errors on a clean reload. The merge-on-login fix itself is only
unit-tested (`mergeState` in test.js) — a live two-device logged-out-edit-then-login scenario
against the real Worker needs real Firebase credentials, same standing limitation as the
Google-login and account-linking gaps noted below. Not yet promoted to a numbered BACKLOG item
or deployed. Previous paragraph, superseded below, kept for history:

**v1.2 is closed 2026-07-20 (BACKLOG 18 + 19, email + password sign-in and account
linking).** BACKLOG 19 (requested same session, right after 18): a couple can now share one
account across both sign-in methods instead of being forced into two separate accounts
(Firebase's default duplicate-email prevention rejects registering email/password on an
email already tied to a Google account — there was no way to combine them before this).
Signed-in `accountSection()` conditionally shows a "Koppla Google-inloggning" button
(`fb.linkWithPopup`) when the account lacks a `google.com` provider, or a "Skapa lösenord"
form (`fb.updatePassword` — adds the `password` provider to a Google-only account; this is
the same call recept already runs in production) when it lacks a `password` provider,
computed from `fbUser.providerData`. No risk/downside beyond the feature's own point (an
account reachable by two auth factors instead of one is what "share with your partner"
means) — no Worker/D1 changes, JWT verification stays provider-agnostic. `app.js` grew to
67,422 bytes; `test.js` budget bumped again, 67 kB → 68 kB. `node test.js`: 4,308 green.
Playwright-verified on local HTTP: a fresh password account shows exactly the "link Google"
button (not the password form, since one already exists); clicking it opens the correct
Firebase popup (`authType=linkViaPopup`, confirming the link flow, not a fresh sign-in); an
unexpected `auth/credential-already-in-use` response (the automated Chrome profile had a
cached Google session already linked elsewhere) surfaced cleanly in `#accError` with zero
console errors, which incidentally exercised the failure path too. Test account deleted
after. **Not exercised**: the Google-account → add-password direction end-to-end (needs a
real Google login, same standing limitation as BACKLOG 15 — left for the user's own first
try). One operational note from BACKLOG 18/19: `firebase_init` **overwrites** rather than
merges `auth.providers` in `firebase.json` — calling it with only `emailPassword: true`
silently dropped the already-configured `googleSignIn` block; caught via `git diff
firebase.json` before commit and restored, then redeployed. Diff `firebase.json` after any
`firebase_init` call that touches a feature with existing config. Previous paragraph,
superseded below, kept for history:

**v1.2 is closed 2026-07-20 (BACKLOG 18, email + password sign-in).** Second sign-in method
alongside Google, same Firebase project `sipdeck`, zero Worker/D1 changes (JWT verification
in `worker.js` is provider-agnostic). Firebase console step done via MCP instead of the
console UI: `firebase_init` with `auth.providers.emailPassword: true`, then
`firebase_deploy(only: "auth")` to provision the remote Identity Platform config (same
provisioning gotcha Google's provider hit in BACKLOG 15 — `firebase_init` only writes local
config, `firebase_deploy` pushes it remotely). `accountSection()` in `app.js` gained an
`#emailForm` (email + password inputs, Log in/Create account/Forgot password buttons) next
to the existing Google button, shown only when logged out; the logged-in view (email,
sign-out, delete) is unchanged. Event wiring: a `submit` delegate on `#view` for
`#emailForm` (mirrors the existing once-attached delegate pattern) calls
`createUserWithEmailAndPassword`/`signInWithEmailAndPassword` based on `e.submitter.dataset.mode`;
a new `forgot` branch in the existing `data-acc` click delegate calls
`sendPasswordResetEmail` and reuses `#accError` for the success message. No Firebase
error-code → i18n translation map was added — matches the existing ponytail decision on the
Google/delete flow (raw `err.message`, add a map only if real users hit it often).
`app.js` grew to 66,096 bytes, so the `test.js` bundle budget was bumped again (65 kB → 67
kB, comment dated in `test.js`). `node test.js`: 4,308 green. Playwright-verified on local
HTTP (phone viewport, 390×760): register with a fresh email → immediately signed in;
sign out → form reappears; log in with the same credentials → signed in again; forgot
password with the email field filled → "Återställningsmejl skickat." success message;
delete account (confirm dialog accepted via Playwright's dialog handler) → back to the
logged-out form. Zero console errors/warnings at every step. The test account was deleted
at the end, no leftover row. Previous paragraph, superseded below, kept for history:

**v1.1 is fully closed 2026-07-20, including BACKLOG 17 (security review of accounts+sync,
the last item).** Both the `security-review` skill and an independent cross-check sub-agent
reviewed `worker/worker.js` (JWT verification, D1 access, `/state` + `/account`),
`worker/schema.sql` and the new `app.js`/`index.html` auth/sync code, diffed from the
pre-BACKLOG-15 baseline (`e0cf8a2^..HEAD`). **No HIGH/MEDIUM confidence findings.** Verified:
every D1 query is parameterized (no SQLi); `/state` and `/account` scope by `u.id` looked up
via the JWT-verified `firebase_uid` (`claims.sub`), never a client-supplied id (no IDOR);
`header.alg !== 'RS256'` is rejected before any JWKS key lookup and the signature is verified
before claims are trusted, with `aud`/`iss` pinned to the `sipdeck` project (no algorithm-
confusion); `accountSection()` runs `fbUser.email`/`displayName` through the existing `esc()`
and pulled server state is re-run through `normalizeState()` before render/persist (no stored
XSS via sync); the wildcard CORS origin is safe because auth is Bearer-token, not cookie-based
(no CSRF vector). Two sub-threshold observations (confidence <8/10, logged not fixed): no
Firebase ID-token revocation check (only `exp`/`aud`/`iss`/signature — accepted JWT tradeoff,
not new); and the `/account` DELETE handler removed the D1 row before the client called
`fbUser.delete()`, so a failed Firebase call (e.g. `requires-recent-login`) could orphan a
deleted-but-still-existing Firebase account that silently re-provisioned an empty D1 row on
next login. **Fixed same day**: the client now grabs the ID token, calls `fbUser.delete()`
first (the irreversible, user-visible commitment), and only then fires the `/account` DELETE
using the pre-fetched token (fire-and-forget — `fbUser` is unusable for a fresh token once
deleted, and if this best-effort cleanup fails the only cost is a harmless orphaned row under
a now-dead `firebase_uid` that can never be reached again). If `fbUser.delete()` itself throws,
nothing else runs and the D1 row stays fully intact. `node test.js`: 4,308 green; `app.js` is
64,066 bytes (still under the 65 kB budget). Previous paragraph, superseded below, kept for
history:

**v1.1 accounts+sync (BACKLOG 15), the second-to-last v1.1 item, done.** Firebase
project `sipdeck` (Google account the owner's Gmail) + Cloudflare Worker `sipdeck-api`
(https://sipdeck-api.sipdeck.workers.dev, account subdomain `sipdeck`) + D1 `sipdeck`
(`users(id, firebase_uid UNIQUE, state)`) implement `GET/PUT /state` + `DELETE /account`
per the locked minimal cut. Client: Google Sign-In only (recept-style email+password was
skipped as YAGNI — the locked decision said "email+password and/or Google", either
satisfies it; add email+password later if a real friend asks). Settings view gained an
account section (signed-out: hint + Google button; signed-in: email + sign-out + delete).
`save()` triggers a debounced (800 ms) whole-blob `PUT /state` when logged in; auth state
change triggers `GET /state` (server-wins-on-load: adopts server state if non-null, else
uploads local to seed it); logged-out stays exactly the existing localStorage-only app.
Verified in Playwright (localhost, phone viewport): settings renders the account section,
clicking Google Sign-In opens the real Firebase OAuth popup for the `sipdeck` project.
First pass failed cleanly with `auth/unauthorized-domain` (caught, shown in `#accError`,
zero console errors/crashes) because Firebase's authorized-domains list only had the two
auto-created domains — user added `sipdeck.pages.dev`, `orgutveckling.se` and `localhost`
via Firebase Console → Authentication → Settings → Authorized domains (no MCP/API path
was found for this one setting; it's console-only). Re-verified same session: the popup
now proceeds all the way to Google's real account chooser
(`accounts.google.com/v3/signin/identifier`) instead of stopping at the domain check —
**this gap is closed.** Completing an actual login with real credentials was left to the
user, not attempted here. (Two benign console errors — `Cross-Origin-Opener-Policy policy
would block the window.closed call` — are a known cosmetic quirk of the Firebase Auth SDK's
popup-close polling under COOP, not an app bug.) Worker smoke-tested directly:
unauthenticated `GET /state` returns 401. `app.js` is 63,853 bytes — the 60 kB budget was deliberately
bumped to 65 kB in `test.js` for this feature (see "Decisions locked" below). `node
test.js`: 4,308 checks green (unchanged; no new pure functions, so no new pure-function
tests — the new code is all browser-only auth/sync wiring next to the existing app IIFE).
Two real bugs were caught and fixed by the Playwright pass before this could be called
done: a TDZ ReferenceError from calling `save()` (which now reads `fbUser`) before the new
`let fb, fbUser` block had executed, and a variable-shadowing bug where a pre-existing
local `const fb` (a favorite-button element ref) in the shared click handler shadowed the
new outer `fb` (the Firebase module) for the whole handler — renamed the local one to
`favBtn`. Previous paragraph, superseded below, kept for history:

**v1 (BACKLOG 1–14) closed 2026-07-19. v1.1 BACKLOG 16 (deep links) done 2026-07-20;
BACKLOG 15 (accounts + sync) is next and last for v1.1.** `#/drink/<id>` now opens any
drink's continuous illustrated detail directly (reuses the favorite-detail view/state,
see implementation notes below), with a Save/Remove-favorite toggle and a Back that
returns to the deck rather than the favorites list. Verified in a Playwright phone
viewport (390×760) against local HTTP: direct load of a valid id, saving from the
deep-link view, list pickup, Back-to-deck fallback, and an invalid id degrading
gracefully to the favorites list — all with zero console errors. `app.js` is 59,995
bytes (still under the 60 kB budget; the budget is tight, watch it on the next change).
`node test.js`: 4,308 checks green (5 new deep-link tests). Committed (`3cb2d5f`), pushed,
and deployed to both production origins on 2026-07-20. Previous paragraph, superseded
below in "v1 close-out", kept for history:

**BACKLOG items 1–12 done; item 13 next; item 14 partially verified** (updated 2026-07-19).
The approved 93-drink/123-ingredient seed and complete card artwork remain intact. Sipdeck
now has a localized, full-screen `#/hjul` spinning wheel opened by the starting-page "Pick
for me" / "Välj åt mig" mini-wheel. Its five required visit-local moods build exactly 12
visible sectors, use the current `bar: true` cocktail pool plus normal simple orders, and
apply the locked strength/water progression. Shitfaced/Kanon visibly has seven water sectors,
five non-water decoys and is guaranteed to land on water, with progressively firmer repeat
copy. Re-spin keeps the lineup; New wheel replaces it. Sound/mute, ticking, one landing
haptic, reduced-motion behavior and exact outcome geometry are implemented without changing
the persisted `sipdeck` blob. Thirteen new 512×512 production illustrations are committed;
their portrait masters and card-ready variants remain local under gitignored `img-src/`.
`test.js`: 4258 checks green; `app.js` remains below 60 kB. Local HTTP and static checks
pass. Browser discovery again returned `[]`, so the live phone/console and measured
performance gate is still not claimed. Item 13 must now perform the strict normal-bar audit
before item 14's remaining browser gate can close the v1 cut.

## Implementation notes for the next session (things the code assumes)

- `app.js` layout: pure functions top (exported), then one browser IIFE. Module vars
  `db` (fetched drinks.json), `deckQueue` (deck order, ids), `flippedId` (deck flip),
  `favOpenId`/`favChecked`/`favHistoryEntry` (favorite detail, mixing progress and whether
  Close can use browser Back) — all transient, never in the state blob. Favorite detail
  routes are parsed by the exported pure `favoriteIdFromHash()` helper; deep links
  (`#/drink/<id>`, BACKLOG 16) share the same detail view via the parallel
  `drinkIdFromHash()` helper (both thin wrappers around an internal `hid()` prefix
  matcher) and the same `favOpenId` state — `favDrink()` already looks up any id in `db`,
  not just favorited ones. The toolbar button in that view is a single add/remove
  favorite toggle (`data-act="fav"`) whose label depends on current membership; closing
  falls back to `#/` when opened via `#/drink/`, `#/favoriter` otherwise (checked via
  `drinkIdFromHash(location.hash)` at close time, not stored state).
- Card faces use fixed paper-ink hex (`#211B12`/`#6E6455`), not `--sd-ink` — cards never
  theme-invert (design rule). Gesture tints are opacity-only overlays (composited).
- Deck flip must animate by toggling `.flipped` on the LIVE element; a re-render rebuilds
  the card with the class pre-applied and snaps instead of animating. Favorite detail no
  longer flips: art and recipe are consecutive scroll sections.
- A committed deck swipe must call `promoteDeck(leavingCard)`, never `render()`. It updates
  `data-depth` on the surviving live cards, inserts only the new back card, and removes the
  outgoing card after its transform transition. This is what prevents the reported snap.
- The live card owns `pointerdown`: native image dragging and card text selection are
  disabled. Arrow Left/Right call `flyOff()` directly, ignore form controls/modifiers/repeat,
  and move focus to the promoted live card.
- `formatAmount` returns non-convertible unit labels as raw keys (`dash`); the view layer
  translates via `t('unit_' + key)`; unit `top` renders as just "toppa upp"/"top up".
- Card fronts try `img/<drink-id>.webp` for the top four live cards and retain the
  `glassPlaceholder(drink.glass)` inline silhouette until load or on error. The current
  seed uses `coupe`, `highball`, `rocks` and `martini`; unknown future values degrade to
  `rocks`. All 93 current ids have production art; the fallback remains resilient for
  future additions or failed requests. `convert()` uses 30 ml/oz (bar standard;
  docs/PRODUCT.md doesn't pin it).
- The `#view` click/change delegates are attached ONCE at startup (the element is never
  replaced). `#deck` listeners attach when the view is rendered and survive successive
  swipes; each newly promoted top card only gets its pointer handlers once.
- Wheel catalog/copy/slot ownership lives in lazy-loaded `wheel.json`; pure selection and
  SVG geometry helpers remain at the top of `app.js` for deterministic Node coverage. All
  wheel state (`wheelMoodId`, lineup, result, sound and repeat count) is visit-local module
  state. Never add any of it to localStorage or the v1.1 sync blob.
- Normal spins select an eligible visible sector before animating six to nine turns to that
  sector. Level 5 marks only water sectors eligible even though decoys remain visible. Keep
  the visible-sector/result relationship honest if geometry or sector count changes.

## Name & brand

**Name: Sipdeck** — locked by the user 2026-07-18 (chosen after briefly locking Drinkr
the same day; Svepa was the agent's recommendation).
Tagline: *"Swipe. Save. Shake."* Tone: stylish, dry, slightly playful.

**Visual identity is finalized** (2026-07-18, same Claude design session per
`docs/DESIGN-BRIEF.md`). Concept: "the garnished deck" — monoline wordmark/icon, one fixed
accent (vermouth green) as the only color the brand itself uses. Real assets live in
`design/`: `tokens.css`, `wordmark.svg`, `icon.svg` + `icon-48.svg` + `favicon.svg`,
plus `identity-full.html` (full archived rationale) and `README.md` (usage map). Summary
in docs/PRODUCT.md's "Visual identity" section. One implementation deviation from the raw
design output, documented in `tokens.css`'s header comment: dark mode is wired to
`prefers-color-scheme` automatically instead of a manual `[data-theme]` attribute,
because v1 has no theme toggle (YAGNI) — the color values themselves are unchanged.
**Do not check domain availability** — the domain/app-store/trademark check is the
user's own to-do before going public.

## Decisions locked 2026-07-18 (grilled in planning — don't relitigate without new info)

1. **Vanilla JS/CSS/HTML, no build, no deps.** Swipe physics is imperative in any stack;
   the rest is coarse re-renders. Switch point would be deep collaborative state — not on
   any roadmap.
2. **Accounts = v1.1, not v1** (pushback accepted: v1 already fat with pantry + i18n +
   asset pipeline; localStorage-first makes sync purely additive). v1's only obligation:
   state stays one sync-shaped blob under one key — already specified in docs/PRODUCT.md.
3. **Accounts backend = recept pattern, minimal cut**: Firebase Auth identity-only +
   Cloudflare Worker + D1, whole-state JSON blob, debounced PUT, last-write-wins. Only
   `GET/PUT /state` + `DELETE /account`. No feed/groups/PIN — deliberate subset.
4. **Hosting = Cloudflare Pages, direct upload** (`npx wrangler pages deploy .`), like
   Årshjul. Custom domain deferred until the name is final.

Earlier locked decisions (data model, units/rounding, filters, pantry, i18n, images) are
in docs/PRODUCT.md "Locked decisions".

## Accounts + sync implementation (locked 2026-07-20, BACKLOG 15 done)

- Firebase project `sipdeck` (Google account the owner's Gmail, same account as the
  `grammat` project). Web app SDK config is inlined in `index.html`'s `type="module"`
  script (apiKey is a public identifier, not a secret — same as recept's pattern).
- Cloudflare account subdomain `sipdeck` was registered (one-time, account-wide;
  the owner's Gmail account had none yet) so `sipdeck-api.sipdeck.workers.dev`
  could deploy without a custom domain. `worker/wrangler.toml` has no `routes` (unlike
  recept-api's custom domain) — deliberate, no custom domain needed for a tiny API.
- `worker/worker.js` + `worker/schema.sql`: nearly-verbatim copy of recept's Firebase
  JWT verification (RS256 against Google's JWKS, `aud`/`iss` check, key caching, zero SDK
  dependency), trimmed to the locked minimal cut — only `GET/PUT /state` and
  `DELETE /account`, table is just `users(id, firebase_uid UNIQUE, state)` (no name/PIN/
  legacy columns, no `recipes_index`/`groups`/`saves` — none of that applies here).
  Deploy: `cd worker && npx wrangler deploy` (D1 binding `DB` -> database `sipdeck`).
- `firebase_init`'s MCP `auth` feature only writes local `firebase.json`; it does **not**
  provision the remote Identity Platform config by itself — `firebase_deploy(only: "auth")`
  must run afterward, or `signInWithPopup` fails client-side with `CONFIGURATION_NOT_FOUND`
  from `identitytoolkit.googleapis.com`. Do this once per project; already done for
  `sipdeck`.
- Client is Google Sign-In only (YAGNI cut of "email+password and/or Google" — the locked
  decision's "and/or" permits either alone). `save()` calls `pushState()` (800 ms debounce)
  when `fbUser` is set; `onAuthStateChanged` calls `pullState()` on login (server-wins if
  server `state` is non-null, else uploads local to seed the row). Logged-out is 100%
  unchanged — no network calls happen unless `fbUser` is set.
- **Known gotcha for future edits near the account code**: the pre-existing click handler
  already had a local `const fb` (a favorite-button element reference) in the same
  function scope as the new outer `fb` (the Firebase module). `const`/`let` TDZ means the
  inner declaration shadows the outer one for the *entire* enclosing function, not just
  after its own line — this threw `Cannot access 'fb' before initialization` on every
  click until the local one was renamed to `favBtn`. Grep for bare `\bfb\b` before adding
  more code near either.
- Firebase's authorized-domains list (Console → Authentication → Settings) needed
  `sipdeck.pages.dev`, `orgutveckling.se` and `localhost` added manually — no MCP/CLI tool
  exposes this one setting (not in `firebase_init`'s auth schema), it's console-only. Done
  2026-07-20; re-verified the popup now reaches Google's real account chooser instead of
  stopping at `auth/unauthorized-domain`.
- `test.js`'s bundle-budget check was bumped 60 kB → 65 kB for this feature (comment above
  the check dates and explains it) — `app.js` is 63,853 bytes.
- Deployed 2026-07-20: committed (`77ffb2f`), pushed, `sipdeck-api` Worker deployed, and
  wrangler-uploaded to Cloudflare Pages (`img-src/` moved out and restored around the
  upload, as always). Both production origins reverified after deploy — `app.js` on each
  serves the `sipdeck-api.sipdeck.workers.dev` endpoint and `index.html` carries the
  correct `authDomain`.

## Reuse map — copy, don't reinvent (sibling projects under C:\dev, separate repos)

- `recept/PROJECT.md` — the whole architecture pattern this project follows:
  - State = one localStorage object, whole-blob debounced PUT (800 ms), server-wins-on-
    load, last-write-wins (its "Filer → app.js" section).
  - Worker: Firebase JWT verified RS256 against Google JWKS **without SDK**, aud/iss
    check, key caching (its "worker/" section). Lift this code nearly verbatim in v1.1.
  - `test.js` pattern: plain node asserts over exported pure functions, no framework.
  - PWA manifest with **relative** paths (site lives under a subpath — same gotcha here
    if ever hosted under one).
  - Canonical-unit + linear-scaling + display-formatting layering (g/ml there, ml here).
- `recept/PROJECT.md` "Konventioner": Swedish text = decimal comma, space thousands
  separator, never an em-dash. Applies to all sv strings here.
- `Årshjul/HANDOFF.md` — Cloudflare Pages/wrangler deploy motions; note its gotcha about
  piping secrets with PowerShell (CRLF) if Worker secrets ever get set from Windows.
- `sipdeck/design/` — the finalized visual identity (this session, 2026-07-18): tokens,
  wordmark, icon variants. Use these, don't design new ones. Map of files → use is in
  `design/README.md`.

## Conventions

- All doc files in English (project aims public); app UI is EN + SV from day 1.
- app.js: pure functions at top, exported for test.js; render functions per view; the
  card stack is the only place allowed to touch the DOM imperatively during animation.
- Amounts canonical in ml; ingredient ids kebab-case (`lime-juice`); `essential` explicit
  on every ingredient line.
- Commit messages: `sipdeck: <what>` (repo convention).
- Run `node sipdeck/test.js` after touching app.js pure functions or drinks.json.

## Image pipeline (operational spec)

1. **Frozen visual direction.** Keep this short form verbatim for every drink, only
   swapping the bracketed parts:
   > "Hand-drawn ink and watercolor sketch of a [DRINK NAME] cocktail in a [GLASS] glass,
   > single subject centered on a plain warm-white (#FBF7EF) background, loose confident
   > linework, limited palette with one or two accent colors true to the drink, generous
   > white space around the subject, no text, no watermark, no border, portrait
   > composition."
   The first-three trial passed and the direction is frozen. Margarita, Mojito and
   Negroni are the primary style references; the approved Daiquiri is a fourth reference
   when a broader set helps.

   **Ready-to-paste ChatGPT session opener** (first 3 test drinks — margarita/coupe,
   mojito/highball, negroni/rocks — chosen for distinct glass shapes and colors):

   > I need illustrations for a cocktail app, all in one exactly consistent style.
   > Portrait orientation (1024×1536). Style for every image: hand-drawn ink and
   > watercolor sketch, single subject centered on a plain warm-white (#FBF7EF)
   > background, loose confident linework, limited palette with one or two accent
   > colors true to the drink, generous white space around the subject, no text, no
   > watermark, no border.
   >
   > First image: a Margarita cocktail in a coupe glass with a salt rim and a lime
   > wheel.

   Then per follow-up, same chat: "Same exact style: a Mojito in a tall highball glass
   with mint sprig and lime" / "Same exact style: a Negroni in a rocks glass with a
   large ice cube and orange peel." Judge the 3 together for consistency before
   batch-generating the rest; adjust this section if the prompt needed changes.

   **First-three verdict (2026-07-18): pass, freeze the prompt.** Margarita, Mojito and
   Negroni share the same warm-white paper, confident fine ink, watercolor texture,
   centered portrait composition, generous whitespace and comparable line weight. The
   Mojito is naturally more detailed, but its rendering still clearly belongs to the
   same set. No prompt adjustment was needed for the rest of the seed.

2. **Generate in Codex with `$imagegen` / built-in `gpt-image-2`.** Make one call per
   distinct drink. Pass these local files as style references only:
   `img-src/margarita.png`, `img-src/mojito.png`, `img-src/negroni.png`, and optionally
   `img-src/daiquiri.png`. Use this structured prompt, replacing bracketed fields:

   > Use case: stylized-concept
   >
   > Asset type: portrait cocktail-card illustration for the Sipdeck app
   >
   > Input images: Images 1–4 are approved style references only. Match their shared
   > visual language exactly; do not edit, combine, trace, or reproduce their
   > drink-specific objects.
   >
   > Primary request: Create a brand-new illustration of a classic [DRINK] in a [GLASS].
   >
   > Scene/backdrop: plain warm-white (#FBF7EF) background.
   >
   > Subject: [DRINK-SPECIFIC COLOR, ICE AND GARNISH DETAILS], entire glass visible.
   >
   > Style/medium: the same hand-drawn fine ink and watercolor sketch as the references,
   > loose confident linework, delicate transparent washes, comparable line weight and
   > paper texture.
   >
   > Composition/framing: portrait 2:3 composition, single subject centered at the same
   > visual scale as the references, generous white space.
   >
   > Color palette: [ONE OR TWO RESTRAINED DRINK-TRUE ACCENTS]; clear glass remains
   > mostly paper-white.
   >
   > Constraints: no text, no watermark, no border, no extra objects, no cast shadow, no
   > table or environment. [DISTINGUISH FROM THE MOST SIMILAR EXISTING DRINK.] Preserve
   > the exact family resemblance of the approved references.

   Copy each approved built-in result from its reported
   `C:\Users\patri\.codex\generated_images\...` path to
   `img-src/<drink-id>.png`. Leave the generated original in place. `img-src/` is
   intentionally gitignored: source PNGs stay local and are never production assets.

3. **Curate before converting.** Check subject correctness, whole-glass framing,
   `#FBF7EF` paper, line weight, watercolor texture, whitespace, garnish accuracy and
   distinction from similar glass/color combinations. Regenerate only an outlier, with
   one targeted correction. All 93 current sources have passed this review.

4. **Convert approved sources.** Pillow is available as tooling and is not an app
   dependency. Center-crop the 2:3 source to 4:5, resize to exactly 640×800 and encode
   WebP with quality 72/method 6:

   ```powershell
   python -c "from pathlib import Path; from PIL import Image,ImageOps; name='DRINK_ID'; ImageOps.fit(Image.open(Path('img-src')/(name+'.png')).convert('RGB'),(640,800),Image.Resampling.LANCZOS).save(Path('img')/(name+'.webp'),'WEBP',quality=72,method=6)"
   ```

   Filename **must** be `img/<drink-id>.webp`; verify every output is 640×800 and
   ≤ 80 kB. Current range is 8,630–67,012 bytes across 93 production images.

   **Completed 66-drink expansion (2026-07-19).** Manhattan's preexisting reviewed source
   and 65 new one-call sources were curated in `drinks.json` order using Margarita, Mojito,
   Negroni and Daiquiri strictly as style references. Manhattan and the 65 new sources were
   converted together with the frozen quality 72/method 6 pipeline. Do not regenerate any
   current source unless a future task explicitly replaces this reviewed set.

   **2026-07-23 image refresh and Cranberry Jack addition.** Ramos Gin Fizz and Dirty
   Martini were regenerated from their committed artwork as precise edit targets to
   correct the foam height and olive geometry. Cranberry Jack was generated once from
   the four frozen style references, then all three approved sources were converted with
   the same 640×800 quality-72/method-6 pipeline.

   **2026-07-23 garnish-overlap correction.** Champagne Cocktail, Cosmopolitan, Bee's
   Knees and El Presidente were edited from their production artwork to remove citrus
   peel sections that appeared to pass through the glass. Old Fashioned received the
   same targeted treatment for the small peel tip crossing its liquid line. The built-in
   image editor was instructed to preserve the watercolor-and-ink style, composition and
   all unrelated details; the approved results were center-fitted to 640×800 WebP.

   **Wheel extension (2026-07-19).** The reviewed inventory is `beer`, `cider`, `red-wine`,
   `white-wine`, `sparkling-wine`, `jagermeister-shot`, `fernet-shot`, `tequila-shot`,
   `red-bull`, `water-plain`, `water-lemon`, `water-lime`, and `bottle-sparkling`. Generate
   these one at a time from the same four style references at 1024×1536. Preserve each PNG
   as `img-src/<id>.png`, plus a card-ready 640×800 quality-72/method-6 WebP as
   `img-src/<id>-card.webp`. For the committed wheel asset, detect the non-paper subject
   bounding box, add about 30 source pixels of breathing room, then use `ImageOps.pad` to
   512×512 on `(251,247,239)` and save quality 72/method 6 to `img-wheel/<id>.webp`.
   Padding rather than a blind square crop is required so tall glasses and the full bottle
   remain intact. All 13 current outputs are 8,228–24,592 bytes.

5. **Runtime behavior.** The app only creates the top four cards, uses
   `loading="lazy" decoding="async"`, keeps `glassPlaceholder(drink.glass)` behind the
   image until load and hides a failed `<img>` on error. Missing art must never break
   layout or animation.
   Before Wrangler deploy, temporarily move `img-src/` outside the repo root because
   Wrangler does not honor `.gitignore`, then restore it immediately afterward.

## Immediate next steps (in order)

**v1.2 is closed** (BACKLOG 1–19 all ✅, done 2026-07-20). No v2 item is prioritized yet;
see BACKLOG.md "v2 / ideas" for unordered candidates (richer filter UI, search, custom
domain, service worker/offline, "missing one ingredient" pantry view, shake-to-shuffle).

## v1 close-out (BACKLOG 13 + 14, 2026-07-19)

BACKLOG 13: strict normal-bar audit done per docs/BAR-AUDIT.md — 37 drinks stay `bar: true`,
20 flipped to false (blocking essentials documented per drink); the exact allowlist is
under regression in test.js (4,303 checks green). Recipes, ingredients and the seed are
untouched.

BACKLOG 14: throttled phone trace and live mobile smoke ran via Playwright CDP (Chrome
DevTools MCP was still unavailable; CDP `Network.emulateNetworkConditions` 150 ms RTT /
1,6 Mbps down / 750 kbps up + 4x CPU throttle, 390x844 viewport, cold cache) against both
production origins after the audit deploy. sipdeck.pages.dev: cold load event 1 790 ms,
LCP 1 928 ms, wall-to-deck 1 830 ms; repeat visit 429 ms wall. orgutveckling.se/sipdeck/:
cold load 1 642 ms, LCP 1 520 ms; repeat 302 ms. Budgets (< 2,5 s first, < 1 s repeat)
hold on both. Live smoke, all green with zero console/page errors: fixed bottom nav +
all four routes, pointer-drag save, ArrowRight save/ArrowLeft skip, flip with stepper and
oz toggle, missing-image fallback (bogus src hides img, silhouette remains), favorite
detail + Back, persistence across reload, EN/SV toggle, installable manifest + 512 icon,
wheel in both languages: five moods apply with 12 sectors, full-motion spin 7,5 s with
exact pointer/winning-sector landing, re-spin + New wheel relabel/reset, mute aria state,
reduced-motion fast path < 1,5 s, level-5 forced water with safety note and changing
repeat copy, dark-scheme render and landscape reachability. One smoke-harness gotcha:
`#wheelMood` listens on `change` (fires on release), not `input` — dispatch `change` when
driving it synthetically.

## How to run / deploy

```
python -m http.server            # from sipdeck/ — no build step
node test.js                     # pure-function + data validation tests
npm run test:e2e                 # wheel + accessibility matrix
$env:BASE_URL='https://preview.example'; npm run test:e2e  # deployed preview
npx wrangler pages deploy . --project-name sipdeck --branch main   # Cloudflare Pages
cd worker && npx wrangler deploy                                   # sipdeck-api Worker
```

(Inaktuellt: användarna finns bara på buildapp.se/sipdeck, pages.dev är granskningsyta; se **Drift** överst.)
Live: **https://sipdeck.pages.dev** (Cloudflare Pages, deploy = wrangler command above)
and **https://buildapp.se/sipdeck/** (custom domain/subpath; asset paths must therefore
stay relative). The custom domain, privacy page and API boundary were reverified after
the 2026-07-23 deployment. `_headers` applies to the Cloudflare Pages origin; verify the
same headers separately on `buildapp.se`, whose current proxy path exposes GitHub
Pages/Fastly response headers. The canonical domain still answered HTTP with `200` during
the 2026-07-24 audit, so configure an external permanent HTTP→HTTPS redirect before
considering HSTS. Delete `.playwright-mcp/` before wrangler
deploys — wrangler doesn't read `.gitignore`. API since 2026-07-20:
**https://sipdeck-api.sipdeck.workers.dev** (Cloudflare Worker + D1, deploy = command
above from `worker/`); smoke-tested directly (401 on unauthenticated `GET /state`).
Authorized domains fixed 2026-07-20 (see "Accounts + sync implementation" above); an
actual end-to-end logged-in session (real Google credentials completing `GET`/`PUT
/state` against the live Worker) has still not been exercised — that's the user's own
first real login to try.

## Git

Own repo at `C:\dev\sipdeck` → github.com/Elwyndaz/sipdeck (like recept; each project
under C:\dev is its own repo — ignore the stale parent repo at C:\dev, never push it).
Commit messages: `sipdeck: <what>`.

## Verification state

`node test.js`: 4936 green; `node --check app.js`: green; `git diff --check`: green.
`tests/a11y.spec.js` passes 2/2 in Chromium and passed in the non-Firefox projects during
the full matrix. `tests/wheel.spec.js` passes 2/2 in Chromium (the Firefox-only shared-
transition case is skipped there) and 3/3 in Firefox when run outside the managed Windows
sandbox. The same Firefox suite passes 3/3 against the Cloudflare preview; ten repeated
open/close cycles exercised the native `wheel-shared` group in both directions with zero
console errors. Inside the managed sandbox Firefox still cannot spawn its tab subprocess;
that is an execution-environment restriction, not an app failure. Manual Playwright at
390×844 and 1280×800 verified unchanged layout, keyboard flip/swipe focus continuity,
non-color missing/unit states and zero console warnings/errors.
The 93-drink dataset validates with 149 normalized ingredients, 13 supported glass values
and source URLs that are present and unique for every recipe. All 93 production filenames
exactly match the drink ids;
every WebP is 640×800 and 8,630–57,952 bytes. The 26 preexisting production files are
byte-identical to their committed versions, and the recorded SHA-256 hashes for Manhattan
plus the four frozen style references are unchanged. Ramos Gin Fizz and Dirty Martini use
the reviewed 2026-07-23 corrections; Cranberry Jack was generated once and visually
reviewed.

Recipe-source audit on 2026-07-23: all 93 recipes were compared with their exact live
published source. Sixty recipe deviations and three stale or insufficient source records
were corrected in `drinks.json`; the Gimlet and Caipiroska links now target Difford's
current recipes, and White Russian uses Kahlúa's direct 30/30/30 ml recipe. The ingredient
catalog grew from 123 to 149 entries to preserve source-specific ingredients instead of
silently substituting generic ones. Optional ingredients remain omitted only where the
source explicitly marks them optional. Dirty Martini is now 60 ml gin, 22,5 ml dry
vermouth and 15 ml olive brine.

Display follow-up on 2026-07-23: every `barspoon` amount now includes its 5 ml / 0,5 cl
equivalent after serving scaling, for example `2 barsked (1 cl)`. Cranberry Jack is a
highball topped with lemon-lime soda (`top`), without a fabricated fixed volume; Lynchburg
Lemonade separately retains its source's explicit 120 ml soda amount. `app.js` is 79,183
bytes unminified (< 79.2 kB).

Before conversion, local HTTP returned 404 for the intentionally absent Manhattan WebP;
source/runtime inspection confirmed the SVG placeholder remains while the failed image is
hidden. After conversion, local HTTP smoke returned 200 for `/`, `app.js`, `drinks.json`,
Manhattan and Hot Shot. Browser setup was attempted on 2026-07-19, but discovery returned
an empty backend list. The phone-viewport interaction pass and browser-console check were
therefore not performed or claimed. Both production origins returned the 92-drink data and
new expansion artwork after deployment. This file's "Current state" paragraph must be
updated at the end of every working session (recept/Årshjul convention).

Input/PWA verification on 2026-07-19: pure tests cover Arrow Left = skip and Arrow Right =
save; source guards disable native image drag and card text selection; all seven PNG exports
have their required dimensions; the manifest uses relative `id`, `start_url` and `scope`,
standalone display, finalized shell colors and no service worker. Local HTTP returned 200
with correct MIME types for the document, app, data, manifest and representative icons.
`app.js` is 59,745 bytes unminified (< 60 kB), uses one production JS file and two font
families. The worst-case uncompressed document/app/data/four-largest-image sum is 408,432
bytes. Chrome DevTools MCP was not configured and browser discovery returned `[]`, so item
14's measured phone performance and live mobile interaction/console checks remain open.
Both production origins returned the updated manifest, representative icons, 92-drink data
and corrected bar flags after deployment.

Wheel verification on 2026-07-19: deterministic tests cover all five exact 12-sector
lineups, strong-cocktail weights, shot/water progression, level-5 forced-water eligibility,
six-to-nine-turn landing geometry, repeat copy, EN/SV catalog completeness, route/motion/
accessibility source guards and unchanged persisted-state shape. All 13 committed Wheel
WebPs are validated as 512×512, 8,228–24,592 bytes. Local HTTP returned 200 with correct
MIME types for `/`, `app.js`, `wheel.json`, water and bottle art. Browser discovery was
retried after the build and again returned `[]`; no live wheel interaction or console claim
is made.

Wheel deploy on 2026-07-19: commit `dcce071` pushed to main; Cloudflare Pages deployed via
wrangler from a staging copy excluding `img-src/`. Both production origins returned 200 for
`wheel.json` and wheel art after deployment.

Wheel polish on 2026-07-19 (user feedback): the wheel now opens live on the first mood
(Pigg) instead of the empty intro state, and the home-entry mini symbol is the same
twelve-sector disc as the big wheel (neutral-mark icons removed). The three shot WebPs in
`img-wheel/` were regenerated from their `img-src/` masters with the subject scaled to 60%
of the 512 canvas (same paper pad, q72/m6), so shots read as shot glasses everywhere the
art is used; a first in-app radius hack was reverted in favor of this. Spin duration is
6,2-7,4 s (was 5-6 s). The result box lost its button row: the controls button and hub
relabel to "Snurra igen" and "Nytt hjul" joins the controls row after a spin. A landed
cocktail's name links to its recipe detail (`#/favoriter/<id>` via `.fav-open`), and
`resetWheelVisit` is skipped while a detail is open so Tillbaka returns to the intact
result. Verified in a Playwright phone viewport (390x760): live start, two spins, compact
result on-screen, cocktail link -> detail -> back with state kept, zero console messages.
app.js is 59,856 bytes; 4,264 tests green (six new source guards).

Shot-card and mini-wheel pass on 2026-07-19: `img/hot-shot.webp` and `img/b-52.webp` were
regenerated from masters with the glass at 42% of the 800px canvas height (the old cards
had the shot filling the frame like a tumbler; wheel shots use 60% of their square 512
canvas). The home-entry mini symbol gained the twelve art rings, a green pointer wedge and
a stronger alternating sector fill (`#ece1cd`, scoped to `.wheel-symbol`) so it reads as
the prize wheel rather than a blank disc.

Skip-gesture color changed 2026-07-20 (user feedback: left-swipe brown read as muddy next
to the green save tint): `--sd-skip` moved from bitters amber `#8A5A21` to a muted brick
red `#A03B2E` (dark mode `#D8A659` -> `#DE8070`), in `index.html`, `design/tokens.css` and
both design docs (`design/README.md`, `design/identity-full.html`, including its
recomputed contrast table rows). Still explicitly gesture feedback, never reused for
errors — docs/PRODUCT.md's D1/color section and the identity doc's usage rules were reworded
to say "skip-red" instead of "skip-amber". Contrast improved: 6.22:1 light (was 5.51:1),
6.54:1 dark AA (was 8.38:1 AAA — still comfortably above the 4.5:1 floor). Verified
visually via a Playwright drag-left/drag-right screenshot pair; deployed to both
production origins. 4,303 tests green throughout.

BACKLOG 16 (deep links) done 2026-07-20: `#/drink/<id>` reuses the favorite-detail view
and `favOpenId` state — `favDrink()` already resolved any id in `db`, not just favorited
ones, so no new render path was needed. Added the parallel `drinkIdFromHash()` helper
(both it and `favoriteIdFromHash()` are now thin wrappers around an internal `hid()`
prefix matcher, to stay inside the 60 kB budget), a single add/remove-favorite toggle
button (`data-act="fav"`) replacing the old unfavorite-only button, and a Back fallback
that goes to `#/` when opened via `#/drink/` vs `#/favoriter` otherwise (checked from
`location.hash` at close time). Verified in a Playwright phone viewport (390x760) against
local HTTP: direct load of `#/drink/margarita` (loading state then detail, matching the
existing db-fetch race handling), Save toggle -> label flips to "Ta bort favorit" and the
drink appears in the Favorites list, Back returns to `#/` (not `#/favoriter`) when opened
via the deep link, and an unknown id degrades to the favorites list with zero console
errors (existing "skip ids not in db" pattern already covered it, unchanged). `app.js` is
59,995 bytes — 5 bytes under the 60 kB test.js budget; the margin is thin, watch it on
the next app.js change. 4,308 tests green (5 new: `drinkIdFromHash` parsing/decoding/
rejection cases). Committed as `3cb2d5f`, pushed to main, and deployed: wrangler upload to
Cloudflare Pages (`img-src/` moved out of the repo root first, restored after) plus the
`git push` that updates the GitHub Pages origin. Both origins reverified after deploy —
`app.js` on each serves `drinkIdFromHash`, and a Playwright load of
`https://sipdeck.pages.dev/#/drink/margarita` produced zero console errors.

Wheel heading reflow 2026-07-20 (user feedback from a screenshot): the mood
emoji/name + "Hela hjulet är med." block sat above the wheel disc, cramped
under the topbar. Moved `.wheel-heading` in `viewWheel()` (`app.js`) to render
below `#wheelStage` and above `.wheel-controls`, so it now sits between the
wheel and the fyllenivå/berusningsnivå slider. `index.html`'s `.wheel-heading`
margin changed from `.1rem 0 .2rem` to `0 0 .5rem` (top margin dropped since
`.wheel-stage` already carries `.6rem` below it; bottom margin grown so the
text doesn't sit flush against the slider card border). Landscape mode is
unaffected — its grid already places `heading` above `controls` via named
grid-areas regardless of DOM order. `app.js` is 67,422 bytes, under the 68 kB
budget; 4,308 tests green (no test covers heading DOM order). Committed as
`a6f9f67` and pushed to main; not deployed to Cloudflare Pages/GitHub Pages
(not requested).

Reduced-motion spin feedback 2026-07-24 (bug report: iPhone 15 user saw no
wheel spin animation). Root cause: intentional reduced-motion fast path
(`spinWheel` in `app.js`) skips the WAAPI rotation entirely and lands the
result after a bare 180ms `setTimeout`, so a user with iOS Reduce Motion
enabled gets zero visual feedback that a spin happened. Added a `.wheel-pulse`
opacity-dip keyframe (`index.html`, 180ms, mid-point `opacity:.55`) toggled on
`#wheelDisc` for that branch only; it's a fade, not motion, so it's untouched
by the existing `prefers-reduced-motion` media query that zeroes the pointer
tick and view-transition durations.

## Granskning 2026-09-16

Cross-project audit run from elwyn-dash (session 5 in the daily note). Results written to `## Audits` in CONTEXT.md, findings appended to BACKLOG.md under `## Granskning 2026-09-16`. Headers on buildapp.se and the TLS grade are zone-level and are fixed once in Cloudflare, not here. Committed locally only: a push deploys GitHub Pages to live users. The branch `docs/audits-section` carries an older version of the same section; take main's when merging.

## Session 2026-09-24: Rosa pantern publicerad

Ägaren godkände PR, squash-merge och publicering. PR #17 mergades som `cf91f3a` efter grön CI (`tests`) och verifierad Cloudflare-preview `https://8f6a6369.sipdeck.pages.dev`. Den mergade `main`-versionen laddades upp till Cloudflare Pages som `https://399b846f.sipdeck.pages.dev`. Riktade Chrome-kontroller på både `https://sipdeck.pages.dev/#/drink/rosa-pantern` och `https://buildapp.se/sipdeck/#/drink/rosa-pantern` bekräftade recept, samtliga ingredienser, laddad 640 px-bild och inga sidfel i mobilvyn. Den första skärmbilden fångade avsiktlig bildfade; kontroll efter full opacitet visade rätt illustration utan synlig fallback.

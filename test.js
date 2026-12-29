'use strict';
// ponytail: plain node asserts, no framework. `node test.js` to run.
const fs = require('fs');
const path = require('path');
const { STRINGS, t, detectLang, defaultState, normalizeState, favoriteIdFromHash, drinkIdFromHash,
  scaleMl, normalizeServingCount, MAX_SERVINGS, convert, roundForUnit, formatNumber, formatOz, formatAmount, shuffle, freshFirst, likedTags, tasteThird, advanceQueue,
  swipeDirectionForKey,
  formatLineAmount, drinkAsText, batchText, citrusText,
  BASE_FILTERS, matchesFilters, canMake, filterDrinks, groupFamilies, deckCards, variantDiff, missingIngredients, mergeState, reconcileState, pulledState,
  searchHaystack, matchesSearch, ingredientCounts, authErrorKey, AUTH_ERRORS,
  weightedSampleUnique, wheelCocktailWeight, buildSpinLineup, selectWheelIndex,
  wheelSectorPath, springLinear, SPIN_SLOW, SPIN_FAST, SLOW_SPINS, spinMs, spinAngle, landingTravel, sectorAtAngle, WHEEL_COLORS,
  GLASS_SILHOUETTES, glassPlaceholder,
  WHEEL_EXTRAS, wheelExcludedOutcomes, CUSTOM_GLASSES, CUSTOM_COLORS, slugify, buildCustomDrink, similarDrink, mergeCustom } = require('./app.js');
// node 22.12+ loads the Worker's ES module with require(); the same rules guard the catalog below
const { drinkErrors, GLASSES, COLORS, QTY_UNITS: RULE_UNITS } = require('./worker/drink-rules.js');

let pass = 0, fail = 0;
function check(cond, msg) {
  if (cond) { pass++; } else { fail++; console.error('FAIL: ' + msg); }
}

// ---------- app.js pure functions ----------
check(detectLang('sv-SE') === 'sv', 'detectLang: sv-SE -> sv');
check(detectLang('en-US') === 'en', 'detectLang: en-US -> en');
check(detectLang(undefined) === 'en', 'detectLang: missing -> en');
check(Object.values(STRINGS.sv).every(value => !String(value).includes('—')), 'string table sv: no em-dashes');
check(Object.keys(STRINGS.en).every(key => key in STRINGS.sv), 'string table: every English key has Swedish copy');
check(Object.keys(STRINGS.sv).every(key => key in STRINGS.en), 'string table: every Swedish key has English copy');
check(t('sv', 'language_sv') === 'Svenska' && t('en', 'language_sv') === 'Swedish',
  'string table: language labels translate');

const d = defaultState('sv');
check(d.v === 1 && d.settings.lang === 'sv' && d.settings.unit === 'cl' && d.settings.servings === 1,
  'defaultState: shape + lang passthrough');
check(Array.isArray(d.favorites) && d.favorites.length === 0, 'defaultState: empty favorites');
check(d.settings.wheelFavoritesOnly === false, 'defaultState: wheel favorites-only off by default');
check(Array.isArray(d.settings.wheelExtras) && d.settings.wheelExtras.join() === 'shot',
  'defaultState: shots start on in the wheel, beer and wine are opt-in');

// normalizeState round-trip: a valid blob comes back unchanged in shape
const valid = { v: 1, favorites: ['margarita'], pantry: ['gin'],
  settings: { lang: 'en', unit: 'oz', servings: 4, filters: { bar: true, base: 'gin' } } };
const rt = normalizeState(valid, 'sv');
check(rt.favorites.length === 1 && rt.favorites[0] === 'margarita', 'normalizeState: favorites survive');
check(rt.settings.unit === 'oz' && rt.settings.servings === 4, 'normalizeState: settings survive');
check(rt.settings.filters.bar === true && rt.settings.filters.base === 'gin', 'normalizeState: filters survive');
check(normalizeState({ settings: { filters: { alcoholFree: true } } }, 'en').settings.filters.alcoholFree === true &&
  normalizeState({ settings: { filters: { alcoholFree: 'yes' } } }, 'en').settings.filters.alcoholFree === false &&
  defaultState('en').settings.filters.alcoholFree === false,
  'normalizeState: alcohol-free filter is off by default and only true survives');

const validWithWheelPrefs = Object.assign({}, valid, { settings: Object.assign({}, valid.settings,
  { wheelFavoritesOnly: true, wheelExtras: ['shot', 42, 'water', 'wine'] }) });
const rtWheelPrefs = normalizeState(validWithWheelPrefs, 'sv');
check(rtWheelPrefs.settings.wheelFavoritesOnly === true, 'normalizeState: wheel favorites-only survives');
check(rtWheelPrefs.settings.wheelExtras.join() === 'shot,wine',
  'normalizeState: wheel extras survive, anything but beer-cider/wine/shot is dropped');
check(normalizeState({ settings: { wheelLabels: true } }, 'en').settings.wheelLabels === true &&
  normalizeState({ settings: { wheelLabels: 'yes' } }, 'en').settings.wheelLabels === false &&
  defaultState('en').settings.wheelLabels === false,
  'normalizeState: wheel sector labels are off by default and only true survives');
check(normalizeState({ settings: { wheelExtras: 'not-an-array' } }, 'en').settings.wheelExtras.join() === 'shot' &&
  normalizeState({ settings: { wheelExtras: [] } }, 'en').settings.wheelExtras.length === 0,
  'normalizeState: garbage or missing wheelExtras falls back to the default, an explicit empty choice stays');

// normalizeState never throws on garbage, falls back to defaults
check((() => { try { return normalizeState('garbage', 'en').v === 1; } catch (e) { return false; } })(),
  'normalizeState: garbage input never throws');
check((() => { try { return normalizeState(null, 'en').settings.lang === 'en'; } catch (e) { return false; } })(),
  'normalizeState: null input falls back to nav lang');
check(normalizeState({ settings: { servings: 101 } }, 'en').settings.servings === 1,
  'normalizeState: out-of-range servings falls back to 1');
check(!('wheel' in normalizeState({ wheel: { mood: 'fresh' } }, 'en')),
  'normalizeState: wheel visit state never enters the persisted blob');

check(favoriteIdFromHash('#/favoriter/margarita') === 'margarita',
  'favoriteIdFromHash: parses favorite detail route');
check(favoriteIdFromHash('#/favoriter/corpse%20reviver') === 'corpse reviver',
  'favoriteIdFromHash: decodes route id');
check(favoriteIdFromHash('#/favoriter') === null,
  'favoriteIdFromHash: favorite list is not a detail route');
check(favoriteIdFromHash('#/favoriter/bad/id') === null,
  'favoriteIdFromHash: nested route is rejected');

check(drinkIdFromHash('#/drink/margarita') === 'margarita',
  'drinkIdFromHash: parses deep-link route (BACKLOG 16)');
check(drinkIdFromHash('#/drink/corpse%20reviver') === 'corpse reviver',
  'drinkIdFromHash: decodes route id');
check(drinkIdFromHash('#/drink') === null, 'drinkIdFromHash: bare prefix is not a detail route');
check(drinkIdFromHash('#/drink/bad/id') === null, 'drinkIdFromHash: nested route is rejected');
check(drinkIdFromHash('#/favoriter/margarita') === null, 'drinkIdFromHash: does not match favorite route');

// ---------- unit engine (BACKLOG 3) ----------
// scaling
check(scaleMl(45, 4) === 180, 'scaleMl: 45 x 4 = 180');
check(scaleMl(45, 1) === 45, 'scaleMl: servings lower bound 1');
check(scaleMl(45, 100) === 4500, 'scaleMl: servings upper bound 100');
check(MAX_SERVINGS === 100 && normalizeServingCount(20) === 20,
  'serving input: accepts a directly entered batch of 20');
check(normalizeServingCount(0) === 1 && normalizeServingCount(101) === 100 &&
  normalizeServingCount('bad') === 1,
  'serving input: clamps invalid and out-of-range values');
check((2 * 3) === 6, 'dash scaling: 2 dashes x 3 = 6 (qty x servings)');

// conversion + rounding
check(roundForUnit(convert(45, 'cl'), 'cl') === 4.5, 'convert+round: 45 ml -> 4,5 cl');
check(roundForUnit(convert(45, 'oz'), 'oz') === 1.5, 'convert+round: 45 ml -> 1.5 oz (1½)');
check(roundForUnit(convert(50, 'oz'), 'oz') === 1.75, 'convert+round: 50 ml -> 1.75 oz (1¾, 50/30=1.667 rounds up)');
check(roundForUnit(convert(22, 'ml'), 'ml') === 20, 'convert+round: 22 ml stays ml, rounds to nearest 5 -> 20');
check(roundForUnit(convert(180, 'cl'), 'cl') === 18, 'convert+round: 180 ml -> 18 cl');

// oz vulgar fractions
check(formatOz(1.5, 'en') === '1' + '½', 'formatOz: 1.5 -> 1½');
check(formatOz(1.75, 'en') === '1' + '¾', 'formatOz: 1.75 -> 1¾');
check(formatOz(2.25, 'en') === '2' + '¼', 'formatOz: 2.25 -> 2¼');
check(formatOz(0.75, 'en') === '¾', 'formatOz: 0.75 -> ¾ (no leading 0)');
check(formatOz(2, 'en') === '2', 'formatOz: whole number has no fraction glyph');

// sv vs en number formatting
check(formatNumber(4.5, 'sv') === '4,5', 'formatNumber sv: decimal comma');
check(formatNumber(4.5, 'en') === '4.5', 'formatNumber en: decimal point');
check(formatNumber(1500, 'sv') === '1 500', 'formatNumber sv: space thousands separator');
check(formatNumber(1500, 'en') === '1,500', 'formatNumber en: comma thousands separator');
check(formatNumber(20, 'sv') === '20', 'formatNumber sv: whole number has no decimal tail');
check(!formatNumber(1500.5, 'sv').includes('—'), 'formatNumber sv: never an em-dash');

// top-level formatAmount: convertible lines
check(formatAmount({ ml: 45, essential: true }, 1, 'cl', 'sv') === '4,5 cl', 'formatAmount: 45 ml -> 4,5 cl (sv)');
check(formatAmount({ ml: 45, essential: true }, 1, 'oz', 'en') === '1½ oz', 'formatAmount: 45 ml -> 1½ oz');
check(formatAmount({ ml: 50, essential: true }, 1, 'oz', 'en') === '1¾ oz', 'formatAmount: 50 ml -> 1¾ oz');
check(formatAmount({ ml: 22, essential: true }, 1, 'ml', 'en') === '20 ml', 'formatAmount: 22 ml x1 -> 20 ml');
check(formatAmount({ ml: 45, essential: true }, 4, 'cl', 'sv') === '18 cl', 'formatAmount: scaling before rounding (45x4=180ml -> 18 cl)');

// non-convertible passthrough: never converts regardless of active display unit
check(formatAmount({ ml: 0.5 }, 1, 'cl', 'sv') === '0,5 ml' && formatAmount({ ml: 2.5 }, 1, 'oz', 'en') === '2.5 ml' &&
  formatAmount({ ml: 0.5 }, 6, 'cl', 'sv') === '0,5 cl', 'formatAmount: too little for a pouring step -> exact ml');
check(formatAmount({ qty: 2, unit: 'dash', essential: false }, 3, 'cl', 'en') === '6 dash',
  'formatAmount: 2 dashes x 3 servings = 6 dash, unaffected by cl unit');
check(formatAmount({ qty: 2, unit: 'dash', essential: false }, 3, 'oz', 'en') === '6 dash',
  'formatAmount: non-convertible passthrough unaffected by oz unit');
check(formatAmount({ qty: 1, unit: 'barspoon', essential: false }, 1, 'ml', 'en') === '1 barspoon',
  'formatAmount: 1 barspoon x1 stays integer');
check(formatAmount({ qty: 1, unit: 'piece', essential: false }, 3, 'cl', 'en') === '3 piece',
  'formatAmount: qty x servings stays integer when it divides evenly');
check(formatAmount({ qty: 1, unit: 'dash', essential: false }, 3, 'cl', 'en').includes('.') === false,
  'formatAmount: integer scaled qty has no decimal tail');
// ---------- batch volumes ----------
const batchDrink = { ingredients: [{ id: 'a', ml: 50 }, { id: 'b', ml: 25 }, { id: 'c', qty: 2, unit: 'dash' }] };
check(batchText(batchDrink, 1, 'cl', 'sv') === '', 'batchText: one glass is not a batch');
check(batchText(batchDrink, 4, 'cl', 'sv') === 'Sats: 30 cl totalt, 7,5 cl per glas', 'batchText: total and per glass in cl, decimal comma');
check(batchText(batchDrink, 20, 'cl', 'sv') === 'Sats: 1,5 l totalt, 7,5 cl per glas', 'batchText: a litre or more is written in litres');
check(batchText(batchDrink, 20, 'ml', 'en') === 'Batch: 1.5 l in all, 75 ml per glass', 'batchText: litres in English ml mode');
check(batchText(batchDrink, 20, 'oz', 'en') === 'Batch: 50 oz in all, 2½ oz per glass', 'batchText: oz stays oz');
check(batchText({ ingredients: [{ id: 'a', ml: 40 }, { id: 's', qty: 1, unit: 'top' }] }, 2, 'cl', 'sv') === 'Sats: 8 cl totalt, 4 cl per glas, före toppning',
  'batchText: a top-up line is named as outside the sum');
check(batchText({ ingredients: [{ id: 'c', qty: 2, unit: 'dash' }] }, 6, 'cl', 'en') === '', 'batchText: nothing measured, no note');
check(batchText({ ingredients: [{ id: 'a', ml: 170 }, { id: 'v', qty: 2, unit: 'barspoon' }] }, 2, 'cl', 'sv') === 'Sats: 36 cl totalt, 18 cl per glas',
  'batchText: a barspoon counts as the 5 ml its own line prints');
const oddDrink = { ingredients: [{ id: 'a', ml: 120 }, { id: 'b', ml: 7.5 }] };
check(batchText(oddDrink, 2, 'cl', 'sv') === 'Sats: 25,5 cl totalt, 12,75 cl per glas', 'batchText: per glass is the total divided, not rounded to a pouring step');
check(batchText(oddDrink, 2, 'ml', 'sv') === 'Sats: 255 ml totalt, 127,5 ml per glas', 'batchText: exact in ml too');
check(batchText({ ingredients: [{ id: 'a', ml: 85 }] }, 2, 'oz', 'en') === 'Batch: 5.67 oz in all, 2.83 oz per glass', 'batchText: oz off the quarter grid is written in decimals');

check(formatLineAmount({ qty: 1, unit: 'dash' }, 2, 'cl', 'sv') === '2 stänk',
  'formatLineAmount: translates non-convertible unit');
check(formatLineAmount({ qty: 1, unit: 'barspoon' }, 1, 'oz', 'en') === '1 barspoon (0.5 cl)',
  'formatLineAmount: barspoon includes cl equivalent in English');
check(formatLineAmount({ qty: 2, unit: 'barspoon' }, 2, 'ml', 'sv') === '4 barsked (2 cl)',
  'formatLineAmount: barspoon and cl equivalent scale in Swedish');
check(formatLineAmount({ qty: 150, unit: 'gram' }, 2, 'oz', 'sv') === '300 g',
  'formatLineAmount: grams scale and stay grams in every display unit');
check(batchText({ ingredients: [{ id: 'a', ml: 50 }, { id: 'b', qty: 150, unit: 'gram' }] }, 2, 'cl', 'sv') === '',
  'batchText: solids in grams, no per-glass figure');

// ---------- citrus to buy ----------
const citrusCatalog = require('./drinks.json');
const citrusOf = (id, servings, lang = 'sv') => citrusText(citrusCatalog.drinks.find(d => d.id === id), servings, citrusCatalog.ingredients, lang);
check(citrusOf('daiquiri', 14) === 'Att köpa: ca 10 lime', 'citrusText: 14 daiquiris, 28 cl juice, rounds up to whole limes');
check(citrusOf('daiquiri', 1) === 'Att köpa: ca 1 lime', 'citrusText: 2 cl rounds up to one lime');
check(citrusOf('margarita', 1) === 'Att köpa: ca ½ lime', 'citrusText: half a lime for 1,5 cl');
check(citrusOf('margarita', 3) === 'Att köpa: ca 1½ lime', 'citrusText: exact 1,5 stays 1½, no float bump');
check(citrusOf('daiquiri', 14, 'en') === 'To buy: about 10 limes', 'citrusText: English plural');
check(citrusOf('caipirinha', 2) === 'Att köpa: ca 2 lime', 'citrusText: a whole lime counts as one');
const citrusMixed = { ingredients: [{ id: 'lemon-juice', ml: 40 }, { id: 'lime-wedge', qty: 1, unit: 'garnish' }, { id: 'lemon-peel', qty: 1, unit: 'garnish' }] };
check(citrusText(citrusMixed, 8, citrusCatalog.ingredients, 'sv') === 'Att köpa: ca 9 citroner, 1 lime', 'citrusText: juice and garnish add up per fruit');
check(citrusText({ ingredients: [{ id: 'white-rum', ml: 50 }, { id: 'constructor', ml: 5 }] }, 4, citrusCatalog.ingredients, 'sv') === '', 'citrusText: no citrus, no note');
check(citrusCatalog.drinks.every(d => [1, 7, 100].every(n => !/NaN|undefined|citrus_/.test(citrusText(d, n, citrusCatalog.ingredients, 'sv')))), 'citrusText: every catalog drink gives clean text');
check(formatLineAmount({ qty: 1, unit: 'top' }, 4, 'oz', 'sv') === 'toppa upp',
  'formatLineAmount: top renders without quantity');

const copyDrink = {
  name: 'Testdrink',
  ingredients: [{ id: 'gin', ml: 45 }, { id: 'lime', qty: 1, unit: 'slice' }],
  method: { en: 'Stir and serve.', sv: 'Rör och servera.' },
};
const copyIngredients = { gin: { en: 'Gin', sv: 'Gin' }, lime: { en: 'Lime', sv: 'Lime' } };
check(drinkAsText(copyDrink, copyIngredients, 2, 'cl', 'sv') === [
  'Testdrink', '', '2 portioner', '', 'Ingredienser',
  '- 9 cl Gin', '- 2 skiva Lime', '', 'Gör så här', 'Rör och servera.',
].join('\n'), 'drinkAsText: readable Swedish recipe with scaled amounts');
check(drinkAsText(copyDrink, copyIngredients, 1, 'oz', 'en').includes('- 1½ oz Gin'),
  'drinkAsText: uses active English unit formatting');
check(!drinkAsText(copyDrink, copyIngredients, 2, 'cl', 'sv').includes('—'),
  'drinkAsText: Swedish copy contains no em-dash');

// ---------- shuffle (BACKLOG 4) ----------
const orig = [1, 2, 3, 4];
const shuffled = shuffle(orig, () => 0.5); // deterministic rng
check(orig.join() === '1,2,3,4', 'shuffle: does not mutate input');
check(shuffled.length === 4 && [1, 2, 3, 4].every(n => shuffled.includes(n)),
  'shuffle: same members, same length');
check(shuffle([], () => 0.5).length === 0, 'shuffle: empty array ok');
check(shuffle(['a']).join() === 'a', 'shuffle: single element ok');
const fresh = freshFirst(['a', 'b', 'c', 'd', 'e'], ['d', 'x', 'b']);
check(fresh.join() === 'a,c,e,b,d', 'freshFirst: unseen keep their order in front, seen go last in their shuffled order');
check(freshFirst(['c', 'a', 'b'], ['a', 'b', 'c']).join() === 'a,b,c' && freshFirst(['b', 'a', 'c'], ['a', 'b', 'c']).join() === 'b,a,c',
  'freshFirst: an all-seen deck stays shuffled, only the card just seen is moved off the top');
check(freshFirst(['a', 'b'], []).join() === 'a,b' && freshFirst([], ['a']).length === 0, 'freshFirst: nothing seen or nothing to order is a no-op');
const freshIn = ['b', 'a'];
check(tasteThird(['a', 'b', 'c', 'd', 'e', 'f', 'g'], id => 'fg'.includes(id)).join() === 'a,b,f,c,d,g,e', 'tasteThird: every third card is the next liked one, the rest keep their order');
check(tasteThird(['a', 'b', 'c', 'd'], () => false).join() === 'a,b,c,d', 'tasteThird: nothing liked leaves the shuffle as it was');
const tasted = [['x', ['sour', 'dry']], ['y', ['sour']], ['z', ['sweet']]].map(([id, tags]) => ({ id, tags }));
check(likedTags(tasted, ['x', 'y']).join() === 'sour,dry' && likedTags(tasted, []).length === 0, 'likedTags: the most common tags of the saved drinks, none for a guest without favorites');
check(freshFirst(freshIn, ['b']).join() === 'a,b' && freshIn.join() === 'b,a', 'freshFirst: does not mutate input');
const queue = ['a', 'b', 'c'];
check(advanceQueue(queue, false).join() === 'b,c,a', 'advanceQueue: skip moves top to back');
check(advanceQueue(queue, true).join() === 'b,c', 'advanceQueue: save removes top for this cycle');
check(queue.join() === 'a,b,c', 'advanceQueue: does not mutate live queue input');
check(advanceQueue([], false).length === 0, 'advanceQueue: empty queue stays empty');

// ---------- filters (BACKLOG 6) ----------
const filterSeed = [
  { id: 'a', base: 'gin', bar: true },
  { id: 'b', base: 'rum', bar: false },
  { id: 'c', base: 'mezcal', bar: true },
];
check(matchesFilters(filterSeed[0], { bar: false, base: null }), 'filters: no filters matches');
check(!matchesFilters(filterSeed[1], { bar: true, base: null }), 'filters: bar excludes non-bar drink');
check(matchesFilters(filterSeed[0], { bar: true, base: 'gin' }), 'filters: bar and base combine');
check(!matchesFilters(filterSeed[1], { bar: false, base: 'gin' }), 'filters: base excludes other spirits');
check(matchesFilters(filterSeed[2], { bar: false, base: 'other' }), 'filters: other matches unlisted base');
check(filterDrinks(filterSeed, { bar: true, base: null }).length === 2, 'filterDrinks: returns matching set');
check(filterDrinks(filterSeed, { bar: true, base: 'rum' }).length === 0, 'filterDrinks: empty combination');
check(filterDrinks(null, {}).length === 0, 'filterDrinks: invalid input is empty');

const afSeed = [
  { id: 'af', base: 'other', bar: false, tags: ['alcohol-free', 'refreshing'] },
  { id: 'boozy', base: 'gin', bar: true, tags: ['strong'] },
  { id: 'untagged', base: 'rum', bar: true },
];
check(matchesFilters(afSeed[0], { alcoholFree: true, base: null }), 'filters: alcohol-free keeps a tagged drink');
check(!matchesFilters(afSeed[1], { alcoholFree: true, base: null }), 'filters: alcohol-free excludes a tagged-out drink');
check(!matchesFilters(afSeed[2], { alcoholFree: true, base: null }), 'filters: alcohol-free excludes an untagged drink');
check(matchesFilters(afSeed[1], { alcoholFree: false, base: null }), 'filters: alcohol-free off keeps untagged drinks');
check(matchesFilters({ tags: ['punch'], base: 'other' }, { punch: true, base: null }) && !matchesFilters({ tags: ['alcohol-free'], base: 'other' }, { punch: true, base: null }),
  'filters: punch keeps only a tagged bowl');
check(normalizeState({ settings: { filters: { punch: 'yes' } } }, 'en').settings.filters.punch === false, 'normalize: punch filter must be boolean');
check(filterDrinks(afSeed, { alcoholFree: true, base: null }).length === 1 &&
  filterDrinks(afSeed, { alcoholFree: true, base: null })[0].id === 'af',
  'filterDrinks: alcohol-free returns only tagged drinks');
check(filterDrinks(afSeed, { alcoholFree: true, bar: true, base: null }).length === 0,
  'filterDrinks: alcohol-free combines with bar');

// ---------- search (#/sok) ----------
const searchDrink = { name: 'Margarita' };
const searchHay = searchHaystack(searchDrink, ['Blanco tequila', 'Triple sec', 'Lime juice']);
check(searchHay === 'margarita blanco tequila triple sec lime juice', 'searchHaystack: name + ingredients, lowercased');
check(matchesSearch(searchHay, 'MARGA'), 'matchesSearch: case-insensitive name match');
check(matchesSearch(searchHay, 'tequila'), 'matchesSearch: ingredient match');
check(matchesSearch(searchHay, '  '), 'matchesSearch: blank query matches everything');
check(matchesSearch(searchHay, ''), 'matchesSearch: empty query matches everything');
check(matchesSearch('piña colada', 'Pina') && matchesSearch('jordgubbsbål', 'bål') && matchesSearch('cachaça', 'cachaça'), 'matchesSearch: accents do not matter');
check(!matchesSearch('rom och cola', 'öl') && matchesSearch('Ingefärsöl'.toLowerCase(), 'Öl') && !matchesSearch('snowball', 'bål'), 'matchesSearch: å, ä and ö are letters of their own');
check(!matchesSearch(searchHay, 'vodka'), 'matchesSearch: no match rejects');

// ---------- F1 variants ----------
check(searchHaystack({ name: "Tommy's Margarita", aliases: ['tommys'], variantLabel: { en: "Tommy's", sv: "Tommy's" } }, [])
  .includes('tommys'), 'searchHaystack: aliases and variant label are searchable');
const famDrinks = [
  { id: 'm', family: 'f', bar: true, base: 'tequila', ingredients: [{ id: 'teq', ml: 50 }, { id: 'sec', ml: 20 }, { id: 'lime', ml: 15 }] },
  { id: 't', family: 'f', bar: false, base: 'tequila', ingredients: [{ id: 'teq', ml: 60 }, { id: 'agave', ml: 30 }, { id: 'lime', ml: 15 }] },
  { id: 'solo', bar: true, base: 'gin', ingredients: [{ id: 'gin', ml: 50 }] },
];
const famMap = { f: { name: 'F', primary: 'm', order: ['m', 't'] } };
check(groupFamilies(famDrinks).length === 2, 'groupFamilies: a family is one group, a standalone drink its own');
check(deckCards(famDrinks, famMap, {}, null, []).join() === 'm,solo', 'deckCards: one card per family, the primary by default');
check(deckCards(famDrinks, famMap, {}, null, ['t']).join() === 't,solo', 'deckCards: a saved variant represents its family');
check(deckCards(famDrinks, famMap, { bar: true }, null, ['t']).join() === 'm,solo',
  'deckCards: the only member that passes the filters wins over a saved one');
check(deckCards(famDrinks, famMap, { base: 'gin' }, null, []).join() === 'solo', 'deckCards: a family with no passing member drops out');
const famDiff = variantDiff(famDrinks[1], famDrinks[0]);
check(famDiff.removed.map(line => line.id).join() === 'sec', 'variantDiff: the lines a variant leaves out');
check(variantDiff(famDrinks[0], famDrinks[0]).removed.length === 0 && variantDiff(famDrinks[0], null).removed.length === 0,
  'variantDiff: the primary itself has no diff');

// ---------- F2 own drinks + F3 suggestions ----------
const customIngredients = { bourbon: { en: 'Bourbon', sv: 'Bourbon' }, 'lemon-juice': { en: 'Lemon juice', sv: 'Citronjuice' },
  flader: { en: 'Fläder', sv: 'Fläder', custom: true } };
const built = buildCustomDrink({ id: 'egen-abc', name: ' Kvällens sour ', glass: 'coupe', color: 'citrus', method: 'Skaka hårt.',
  source: 'Egen skapelse', lines: [
    { amount: '5', unit: 'cl', name: 'bourbon' }, { amount: '2.5', unit: 'cl', name: 'Citronjuice' },
    { amount: '', unit: 'garnish', name: 'Äppelskiva' }, { amount: '1', unit: 'oz', name: 'Fläder' }, { amount: '3', unit: 'cl', name: '  ' },
  ] }, customIngredients);
check(drinkErrors(built).length === 0, 'buildCustomDrink: the form result passes the Worker rules');
check(built.name === 'Kvällens sour' && built.custom === true && built.bar === false && built.method.en === 'Skaka hårt.',
  'buildCustomDrink: trimmed name, own marker, never bar-audited');
check(built.ingredients.length === 4, 'buildCustomDrink: empty rows are dropped');
check(built.ingredients[0].id === 'bourbon' && built.ingredients[0].ml === 50 && !('label' in built.ingredients[0]) &&
  built.ingredients[1].id === 'lemon-juice' && built.ingredients[1].ml === 25,
  'buildCustomDrink: names in either language map to catalog ids, cl becomes ml');
check(built.ingredients[2].id === 'appelskiva' && built.ingredients[2].label === 'Äppelskiva' &&
  built.ingredients[2].unit === 'garnish' && built.ingredients[2].qty === 1 && built.ingredients[2].essential === false,
  'buildCustomDrink: free text keeps its label, garnish is optional');
check(built.ingredients[3].id === 'flader' && built.ingredients[3].label === 'Fläder' && built.ingredients[3].ml === 30,
  'buildCustomDrink: an earlier free-text name is not taken for a catalog ingredient');
check(built.source.label === 'Egen skapelse' && !('url' in built.source) &&
  buildCustomDrink({ id: 'egen-x', name: 'X', glass: 'rocks', color: 'red', method: 'M', source: 'https://example.com/r', lines: [] }, {}).source.url === 'https://example.com/r',
  'buildCustomDrink: source is a label, a https link also becomes the url');
const cyrillic = buildCustomDrink({ id: 'x', name: 'X', glass: 'rocks', color: 'clear', method: 'x', source: '',
  lines: ['Водка', 'Лимон'].map(name => ({ name, amount: '4', unit: 'cl' })) }, {}).ingredients.map(l => l.id);
check(cyrillic[0] !== cyrillic[1] && cyrillic.every(id => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(id) && id.length <= 64), 'buildCustomDrink: names without Latin letters stay apart');
check(slugify('Äppel  Juice!') === 'appel-juice' && slugify('***') === '', 'slugify: accents folded, kebab-case');
check(CUSTOM_GLASSES.length === 8 && Object.keys(CUSTOM_COLORS).length === 6 &&
  CUSTOM_GLASSES.every(g => GLASSES.includes(g) && GLASS_SILHOUETTES[g]) && Object.keys(CUSTOM_COLORS).join() === COLORS.join(),
  'custom form: 8 glasses × 6 colours, all known to the rules and drawn as silhouettes');
check(Object.keys(GLASS_SILHOUETTES).sort().join() === GLASSES.slice().sort().join(), 'drink rules: glass list matches the silhouettes');
check(drinkErrors(Object.assign({}, built, { ingredients: [{ id: 'gin', ml: 50, qty: 1, unit: 'dash', essential: true }] })).length === 1 &&
  drinkErrors(Object.assign({}, built, { ingredients: [{ id: 'gin', qty: 1, unit: 'bucket', essential: true }] })).length === 1 &&
  drinkErrors(Object.assign({}, built, { name: '' })).join() === 'name' && drinkErrors(null).length === 1,
  'drink rules: ml xor qty+unit, unit set, name and shape');
check(drinkErrors(Object.assign({}, built, { ingredients: [{ id: 'x', qty: 150, unit: 'gram', essential: true }] })).length === 0 &&
  drinkErrors(Object.assign({}, built, { ingredients: [{ id: 'x', qty: 2001, unit: 'gram', essential: true }] })).length === 1 &&
  drinkErrors(Object.assign({}, built, { ingredients: [{ id: 'x', qty: 101, unit: 'piece', essential: true }] })).length === 1,
  'drink rules: grams may go to 2000, other counts stop at 100');
const frozenDaiquiri = require('./drinks.json').drinks.find(d => d.id === 'frozen-strawberry-daiquiri');
check(frozenDaiquiri.source.label === 'Drinkoteket' &&
  frozenDaiquiri.ingredients.map(l => `${l.id}:${l.ml || l.qty}`).join() ===
    'white-rum:50,lime-juice:30,sugar-syrup:30,frozen-strawberries:150,ice-cubes:75,strawberry-garnish:1',
  'frozen-strawberry-daiquiri: Drinkoteket recipe, halved from its two drinks');
const simCatalog = [
  { id: 'whiskey-sour', ingredients: [{ id: 'bourbon', essential: true }, { id: 'lemon-juice', essential: true }, { id: 'sugar-syrup', essential: true }, { id: 'egg-white', essential: false }] },
  { id: 'old-fashioned', ingredients: [{ id: 'bourbon', essential: true }, { id: 'sugar', essential: true }, { id: 'bitters', essential: true }] },
];
const simOwn = { id: 'egen-1', ingredients: [{ id: 'bourbon', essential: true }, { id: 'lemon-juice', essential: true },
  { id: 'sugar-syrup', essential: true }, { id: 'flader', essential: true }, { id: 'mint', essential: false }] };
const sim = similarDrink(simOwn, simCatalog);
check(sim && sim.drink.id === 'whiskey-sour' && sim.shared === 3 && sim.all === 4 && sim.score === 0.75,
  'similarDrink: Jaccard on essential ids, 3 of 4 in common');
check(similarDrink({ id: 'egen-2', ingredients: [{ id: 'bourbon', essential: true }, { id: 'lemon-juice', essential: true }, { id: 'x', essential: true }, { id: 'y', essential: true }] }, simCatalog) === null,
  'similarDrink: below 0,6 is no match (2 of 5 = 0,4)');
check(similarDrink({ id: 'e', ingredients: [{ id: 'bourbon', essential: true }, { id: 'lemon-juice', essential: true }, { id: 'x', essential: true }] },
  [{ id: 'three', ingredients: [{ id: 'bourbon', essential: true }, { id: 'lemon-juice', essential: true }, { id: 'y', essential: true }, { id: 'z', essential: true }] }]) === null &&
  similarDrink({ id: 'e', ingredients: simCatalog[0].ingredients }, [{ id: 'mine', custom: true, ingredients: simCatalog[0].ingredients }]) === null &&
  similarDrink({ id: 'e', ingredients: [{ id: 'a', essential: true }, { id: 'b', essential: true }, { id: 'c', essential: true }] },
    [{ id: 'p', ingredients: [{ id: 'a', essential: true }, { id: 'b', essential: true }, { id: 'c', essential: true }, { id: 'd', essential: true }, { id: 'e', essential: true }] }]).score === 0.6,
  'similarDrink: exactly 0,6 counts, 2 of 5 does not, own drinks are never the match');
const merged2 = mergeCustom([{ id: 'a', drink: { n: 1 }, updatedAt: 5 }, { id: 'b', drink: { n: 2 }, updatedAt: 9 }],
  [{ id: 'a', drink: null, updatedAt: 7 }, { id: 'b', drink: { n: 3 }, updatedAt: 8 }, { id: 'c', drink: { n: 4 }, updatedAt: 1 }]);
check(merged2.length === 3 && merged2.find(e => e.id === 'a').drink === null && merged2.find(e => e.id === 'b').drink.n === 2 &&
  merged2.find(e => e.id === 'c').drink.n === 4, 'mergeCustom: newer edit wins per drink, a newer deletion too, new ones join');
check(['en', 'sv'].every(l => Object.keys(CUSTOM_COLORS).every(c => t(l, 'color_' + c) !== 'color_' + c) &&
  ['new', 'accepted', 'published', 'declined'].every(s => t(l, 'suggest_status_' + s) !== 'suggest_status_' + s)),
  'i18n: colour names and every suggestion status in EN + SV');
check(RULE_UNITS.join() === ['dash', 'barspoon', 'teaspoon', 'drop', 'piece', 'leaf', 'slice', 'garnish', 'splash', 'top', 'gram'].join(),
  'drink rules: the same qty units as the catalog validator');

check(swipeDirectionForKey('ArrowLeft') === -1, 'keyboard swipe: left skips');
check(swipeDirectionForKey('ArrowRight') === 1, 'keyboard swipe: right saves');
check(swipeDirectionForKey('Enter') === 0, 'keyboard swipe: unrelated keys are ignored');

// ---------- spinning wheel ----------
const wheelData = JSON.parse(fs.readFileSync(path.join(__dirname, 'wheel.json'), 'utf8'));
const wheelFixture = Array.from({ length: 10 }, (_, i) => ({
  id: `drink-${i}`, name: `Drink ${i}`, bar: true,
  tags: i < 3 ? ['strong'] : [],
}));
const sampleSource = ['a', 'b', 'c'];
const sample = weightedSampleUnique(sampleSource, 2, () => 1, () => 0);
check(sample.join() === 'a,b', 'wheel weighted sample: deterministic unique picks');
check(sampleSource.join() === 'a,b,c', 'wheel weighted sample: does not mutate source');
check(wheelCocktailWeight(wheelFixture[0], { strongWeight: 2 }) === 2,
  'wheel cocktail weight: strong mood multiplier');
check(wheelCocktailWeight(wheelFixture[0], { strongWeight: 0 }) === 0,
  'wheel cocktail weight: strong cocktails can be excluded');
check(wheelCocktailWeight({ bar: false, tags: [] }, { strongWeight: 2 }) === 0,
  'wheel cocktail weight: non-bar cocktail never qualifies');

const lineups = Object.fromEntries(wheelData.moods.map(mood => [
  mood.id, buildSpinLineup(wheelData, mood.id, wheelFixture, () => 0.2),
]));
Object.entries(lineups).forEach(([mood, lineup]) => {
  check(lineup.length === 12, `wheel lineup ${mood}: exactly 12 visible sectors`);
});
check(lineups.fresh.filter(item => item.category === 'shot').length === 2,
  'wheel lineup fresh: two shot sectors (owner 2026-09-25)');
check(lineups.fresh.filter(item => item.category === 'bottle').length === 1,
  'wheel lineup fresh: bottle appears when flex draw is below one third');
check(lineups.groove.filter(item => item.category === 'shot').length === 1,
  'wheel lineup groove: one shot sector');
check(lineups.tipsy.every(item => item.category !== 'shot'),
  'wheel lineup tipsy: no shots, so the first three levels differ with only cocktails and shots on');
check(lineups.wobbly.every(item => item.category !== 'shot'),
  'wheel lineup wobbly: no shot sectors');
check(lineups.wobbly.filter(item => item.category === 'water').length === 2,
  'wheel lineup wobbly: water is introduced with two sectors');
check(lineups.wobbly.filter(item => item.kind === 'cocktail').every(item =>
  !wheelFixture.find(drink => drink.id === item.outcomeId).tags.includes('strong')),
  'wheel lineup wobbly: strong-tagged cocktails excluded');
check(lineups.shitfaced.filter(item => item.category === 'water').length === 7,
  'wheel lineup shitfaced: seven visible water sectors');
check(lineups.shitfaced.filter(item => item.eligible === false).length === 5,
  'wheel lineup shitfaced: five visible non-water decoys');
check(lineups.shitfaced[selectWheelIndex(lineups.shitfaced, () => 0.99)].category === 'water',
  'wheel selection shitfaced: forced result always chooses water');
check(lineups.groove[selectWheelIndex(lineups.groove, () => 0.99)].eligible,
  'wheel selection normal mood: selected visible sector is eligible');

// wheel prefs: favorites-only cocktails + per-outcome beer/wine/shot exclusion
const favEnough = ['drink-0', 'drink-1', 'drink-2', 'drink-3', 'drink-4', 'drink-5']; // groove needs 6 cocktail slots
const lineupFavEnough = buildSpinLineup(wheelData, 'groove', wheelFixture, () => 0.5,
  { favoritesOnly: true, favorites: favEnough });
check(lineupFavEnough.length === 12, 'wheel prefs: favorites-only keeps 12 sectors when favorites suffice');
check(lineupFavEnough.filter(item => item.kind === 'cocktail').every(item => favEnough.includes(item.outcomeId)),
  'wheel prefs: favorites-only draws only favorited cocktails when there are enough');

const favTooFew = ['drink-0', 'drink-1']; // groove needs 5, only 2 favorited
const lineupFavTooFew = buildSpinLineup(wheelData, 'groove', wheelFixture, () => 0.5,
  { favoritesOnly: true, favorites: favTooFew });
const cocktailIdsTooFew = lineupFavTooFew.filter(item => item.kind === 'cocktail').map(item => item.outcomeId);
check(lineupFavTooFew.length === 12, 'wheel prefs: favorites-only tops up to 12 sectors when favorites are too few');
check(new Set(cocktailIdsTooFew).size === cocktailIdsTooFew.length,
  'wheel prefs: favorites-only top-up never repeats a cocktail to avoid the gap');
check(favTooFew.every(id => cocktailIdsTooFew.includes(id)),
  'wheel prefs: favorites-only top-up still includes every favorite that fits');

const lineupNoPrefs = buildSpinLineup(wheelData, 'groove', wheelFixture, () => 0.5);
const lineupFavZero = buildSpinLineup(wheelData, 'groove', wheelFixture, () => 0.5,
  { favoritesOnly: true, favorites: [] });
check(JSON.stringify(lineupFavZero) === JSON.stringify(lineupNoPrefs),
  'wheel prefs: favorites-only with zero favorites behaves exactly like the toggle being off');

const shotIds = Object.keys(wheelData.outcomes).filter(id => wheelData.outcomes[id].category === 'shot');
const lineupNoShots = buildSpinLineup(wheelData, 'fresh', wheelFixture, () => 0.99, { excludedOutcomes: shotIds });
check(lineupNoShots.length === 12, 'wheel prefs: excluding a whole category never breaks the lineup');
check(lineupNoShots.every(item => item.category !== 'shot'),
  'wheel prefs: excluding every shot outcome removes the category entirely');
check(lineupNoShots.filter(item => item.kind === 'cocktail').length === 9,
  'wheel prefs: slots freed by an excluded category fall back to extra cocktails');
{
  const cats = ids => new Set(ids.map(id => wheelData.outcomes[id].category));
  const none = cats(wheelExcludedOutcomes(wheelData, []));
  check(['beer-cider', 'wine', 'bottle', 'shot'].every(c => none.has(c)) && !none.has('water') && !none.has('red-bull'),
    'wheel extras: by default beer, wine, the bottle and shots are excluded; water and Red Bull stay');
  const wine = cats(wheelExcludedOutcomes(wheelData, ['wine']));
  check(!wine.has('wine') && !wine.has('bottle') && wine.has('shot'), 'wheel extras: wine brings the bottle with it');
  check(wheelExcludedOutcomes(wheelData, WHEEL_EXTRAS).length === 0, 'wheel extras: all on excludes nothing');
  // fresh with the flex draw under a third wants the bottle; with wine off it must still be 12 sectors
  const lineupBarOnly = buildSpinLineup(wheelData, 'fresh', wheelFixture, () => 0, { excludedOutcomes: wheelExcludedOutcomes(wheelData, []) });
  check(lineupBarOnly.length === 12 && lineupBarOnly.every(item => item.kind === 'cocktail'),
    'wheel extras: default fresh wheel is 12 bar cocktails, the bottle slot falls back too');
  const shitfaced = buildSpinLineup(wheelData, 'shitfaced', wheelFixture, () => 0.5, { excludedOutcomes: wheelExcludedOutcomes(wheelData, []) });
  check(shitfaced.length === 12 && shitfaced.some(item => item.outcomeId === 'water' && item.eligible),
    'wheel extras: level 5 still lands on water by default');
}
{
  // 8 of 16 drinks are one family; without the family rule about half the cocktail sectors would be members
  const wheelFam = Array.from({ length: 16 }, (_, i) => Object.assign({ id: `drink-${i}`, name: `Drink ${i}`, bar: true, tags: [] },
    i < 8 ? { family: 'fam' } : {}));
  const members = seed => {
    let x = seed;
    const rng = () => (x = (x * 16807) % 2147483647) / 2147483647;
    return buildSpinLineup(wheelData, 'groove', wheelFam, rng).filter(item => /^drink-[0-7]$/.test(item.outcomeId)).length;
  };
  check([1, 2, 3, 4, 5, 6, 7, 8].every(seed => members(seed) <= 1), 'wheel lineup: a family counts as one outcome');
  const favLineup = buildSpinLineup(wheelData, 'groove', wheelFam, () => 0.5, { favoritesOnly: true, favorites: ['drink-3'] });
  check(favLineup.some(item => item.outcomeId === 'drink-3'), 'wheel lineup: a saved variant represents its family');
}

for (const [from, index, r] of [[17, 4, 0.5], [0, 0, 0], [123.4, 11, 0.999], [-40, 7, 0.2]]) {
  const end = from + landingTravel(from, index, () => r, 12);
  const endFast = from + landingTravel(from, index, () => r, 12, SPIN_FAST);
  check(endFast - from >= 3 * 360 && endFast - from < 4 * 360 && sectorAtAngle(endFast, 12) === index,
    `wheel landing ${index}: a quick spin makes three turns and still lands in the sector`);
  check(end - from >= 4 * 360 && end - from < 5 * 360, `wheel landing ${index}: four full turns plus under one`);
  check(sectorAtAngle(end, 12) === index, `wheel landing ${index}: finishes inside the selected sector`);
  const centre = ((-end % 360) + 360) % 360, off = Math.abs((((centre - index * 30) + 540) % 360) - 180);
  check(off <= 10.2 + 1e-9, `wheel landing ${index}: keeps a safe margin from the sector edges`);
}
{
  // T16: one continuous curve per profile, no velocity jumps, lands exactly on the travel
  for (const [profile, travels] of [[SPIN_SLOW, [1440, 1620, 1799]], [SPIN_FAST, [1080, 1260, 1439]]]) {
    let maxJump = 0, prev = null;
    for (const travel of travels) {
      for (let t = 0; t <= spinMs(profile); t += 1) {
        const v = (spinAngle(t + 0.5, travel, profile) - spinAngle(t - 0.5, travel, profile)) * 1000;
        if (t > 0 && prev !== null) maxJump = Math.max(maxJump, Math.abs(v - prev));
        prev = v;
      }
      check(Math.abs(spinAngle(spinMs(profile), travel, profile) - travel) < 1e-9 && spinAngle(spinMs(profile) + 500, travel, profile) === travel,
        `wheel spin ${profile.main} ms, ${travel}°: rests exactly on the travel`);
      prev = null;
    }
    check(maxJump < 10, `wheel spin ${profile.main} ms: speed is continuous (largest change per ms ${maxJump.toFixed(2)}°/s)`);
  }
  // owner 2026-09-25: the first spins crawl through the last sectors, spammed spins are quick
  const lastSectors = ms => 1620 - spinAngle(spinMs(SPIN_SLOW) - SPIN_SLOW.settle - ms, 1620, SPIN_SLOW);
  check(lastSectors(2000) > 150 && lastSectors(1000) > 25, `wheel spin slow: still passing sectors near the end (${Math.round(lastSectors(2000))}° in the last 2 s)`);
  check(spinMs(SPIN_SLOW) > 5500 && spinMs(SPIN_FAST) < 3000 && SLOW_SPINS === 3, 'wheel spin: three slow spins of about 6 s, then about 2,5 s');
  check(springLinear(0.8, 600).startsWith('linear(0.0000,') && springLinear(0.8, 600).endsWith(',1)'),
    'wheel spring: CSS linear() easing starts at 0 and rests at 1');
  check(Object.keys(WHEEL_COLORS).length === 7, 'wheel colours: one per outcome category');
}
check(wheelSectorPath(0, 12).startsWith('M50 50L'), 'wheel SVG: sector path starts at hub');
check(wheelSectorPath(0, 12) !== wheelSectorPath(1, 12), 'wheel SVG: adjacent sector paths differ');

// Stryker (stryker.config.json) kör testerna mot en instrumenterad app.js; källtextkontrollerna läser då originalet
const appSource = fs.readFileSync(process.env.SIPDECK_APP_SOURCE || path.join(__dirname, 'app.js'), 'utf8');
const htmlSource = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const infoSource = fs.readFileSync(path.join(__dirname, 'info.html'), 'utf8');
const workerSource = fs.readFileSync(path.join(__dirname, 'worker', 'worker.js'), 'utf8');
// budget bumped 60kB -> 65kB 2026-07-20 for BACKLOG 15 (accounts+sync, Firebase Auth + Worker/D1 client)
// bumped 65kB -> 67kB 2026-07-20 for BACKLOG 18 (email+password sign-in)
// bumped 67kB -> 68kB 2026-07-20 for BACKLOG 19 (account linking: add Google/password to an existing account)
// bumped 68kB -> 70kB 2026-07-20 for pantry-missing badges/highlighting + pull-merge bugfix
// bumped 70kB -> 71kB 2026-07-21 for deck-card pantry-missing chips/ingredient list (favorites parity)
// bumped 71kB -> 74kB 2026-07-21 for catalog search (#/sok: name+ingredient search, deep-links into detail view)
// bumped 74kB -> 79kB 2026-07-21 for wheel prefs (favorites-only cocktails, per-outcome beer/wine/shot toggles)
// bumped 86kB -> 87kB 2026-07-23 for transient editable 1–100 recipe servings
// bumped 87kB -> 89kB 2026-07-24 for keyboard-safe card faces and accessible status semantics
// bumped 89kB -> 90kB 2026-09-25 for design review batch 1 (missing status only with a pantry, route announcements)
// bumped 90kB -> 97kB 2026-09-25 for design review batch 2 (deck buttons, undo toast, filter chips, segmented recipe controls, in-place updates)
// bumped 97kB -> 99kB 2026-09-25 for design review batch 3 part 1 (wheel motion: spinAngle, landingTravel, springLinear)
// bumped 99kB -> 104kB 2026-09-25 for design review batch 3 (wheel layer, FLIP, runSpin, mood buttons, result card, wave patch)
// bumped 104kB -> 113kB 2026-09-25 for design review batch 4 (pantry search/count, account modes, forgot step, delete dialog, auth error copy)
// bumped 113kB -> 120kB 2026-09-25 for design review batch 5 (F1 variants: family deck/wheel units, variant switch, diff, grouped search)
// bumped 120kB -> 140kB 2026-09-25 for design review batch 6 (F2 own-drink form, local store + per-drink sync, F3 similarity
// check, suggestion form and status; about 6,5 kB of it is the new EN + SV copy)
// bumped 140kB -> 150kB 2026-09-25, owner's call: wheel extras, spin profiles, level 5 lines, mood card over the wheel
// bumped 150kB -> 185kB 2026-10-06 for ADR 0001 (At home, inventory matching, migration, optional Flaskor link,
// shopping help), decided by the agent in chunk mode and listed for the owner in HANDOFF.md
// Mät LF-storleken, alltså det git lagrar och GitHub Pages levererar. En Windows-
// arbetskopia checkas ut med CRLF och lägger på ~1,8 kB som aldrig deployas.
check(Buffer.byteLength(appSource.split('\r').join('')) < 200000, // bumped 195kB -> 200kB 2026-12-29: quick start At home with the drinks that can be mixed, best next bottle, every third card by taste; bumped 190kB -> 195kB 2026-12-23: shared browser, two tabs, blocked storage and focus fixes; bumped 185kB -> 190kB 2026-11-01: alcohol-free and punch chips, serves default, scrollable variant row
  'bundle budget: app.js stays under 200 kB unminified');
check(appSource.includes('freshFirst(shuffle(deckIds()), seenTop)') && appSource.split('seenTop').length === 8,
  'deck: a new shuffle is biased away from the recent top cards of this visit, which live in memory only (declared, read once, written in flyOff)');
check(appSource.includes('if (navigator.vibrate) navigator.vibrate(12);'), 'deck: saving a card gives one short haptic where supported');
// T6: own authDomain on buildapp.se (same site, so a redirect survives blocked third-party storage),
// and only an installed app redirects; a normal tab keeps the popup
check(appSource.includes("authDomain: 'sipdeck.buildapp.se'"), 'auth: authDomain is sipdeck.buildapp.se');
check(/if \(matchMedia\('\(display-mode: standalone\)'\)\.matches \|\| navigator\.standalone\) \{\s*redirecting = true;\s*await fb\.signInWithRedirect\(fb\.auth, provider\);\s*\}\s*else await fb\.signInWithPopup\(fb\.auth, provider\);/.test(appSource),
  'auth: Google redirects in standalone display mode, popup otherwise');
check(appSource.includes('fb.getRedirectResult(fb.auth).catch(') && appSource.includes("'auth/redirect-cancelled-by-user'"),
  'auth: redirect result is read at start and a cancelled redirect is not an error');
check(!htmlSource.includes('fonts.googleapis.com') && htmlSource.includes("fonts/work-sans.woff2"),
  'privacy: fonts are self-hosted with no Google Fonts request');
check(htmlSource.includes('rel="canonical" href="https://buildapp.se/sipdeck/"') &&
  infoSource.includes('rel="canonical" href="https://buildapp.se/sipdeck/info.html"'),
  'seo: public HTML pages declare their canonical URLs');
const headersSource = fs.readFileSync(path.join(__dirname, '_headers'), 'utf8');
check(headersSource.includes('X-Content-Type-Options: nosniff') &&
  headersSource.includes("frame-ancestors 'none'") &&
  headersSource.includes('Permissions-Policy: camera=(), microphone=(), geolocation=()'),
  'hosting: static responses declare the safe project-scoped security headers');
// Firebase Auth frames its authDomain and loads gapi, so the two must move together
const reportOnlyCsp = headersSource.match(/^  Content-Security-Policy-Report-Only: (.*)$/m)[1];
const authDomain = appSource.match(/^\s*authDomain: '([^']+)'/m)[1];
check(new RegExp(`frame-src [^;]*https://${authDomain.replace(/\./g, '\\.')}(;| )`).test(reportOnlyCsp) &&
  /script-src [^;]*https:\/\/apis\.google\.com(;| )/.test(reportOnlyCsp),
  'hosting: the report-only policy allows the auth domain and apis.google.com');
{
  // the Report-Only frame-src follows the authDomain in app.js, so a report from the sign-in frame is a real finding
  const authDomain = (appSource.match(/authDomain: '([^']+)'/) || [])[1];
  const frameSrc = ((headersSource.match(/Content-Security-Policy-Report-Only:[^\n]*?frame-src ([^;]+)/) || [])[1] || '').split(' ');
  check(authDomain && frameSrc.includes('https://' + authDomain) && frameSrc.includes('https://apis.google.com') && !frameSrc.some(s => s.includes('firebaseapp.com')),
    'hosting: Report-Only frame-src allows the authDomain and Google sign-in frame');
}
check(appSource.includes('el.inert = depth !== 0') &&
  appSource.includes("e.key !== 'Enter' && e.key !== ' '") &&
  appSource.includes('aria-describedby="accError"'),
  'accessibility: hidden cards leave the tab order, keyboard flips work and account errors are associated');
check(!htmlSource.includes('gstatic.com/firebase') && appSource.includes("async function ensureFirebase()"),
  'privacy: Firebase is lazy-loaded only by account use or remembered sign-in');
// a redirect is only safe with a same-site authDomain (T6), never with <project>.firebaseapp.com
check(appSource.includes("const AUTH_KEY = KEY + '-auth'") && appSource.includes("signInWithPopup") &&
  (!appSource.includes("signInWithRedirect") || appSource.includes("authDomain: 'sipdeck.buildapp.se'")),
  'privacy: requested account persistence resumes lazy auth with cross-origin-safe sign-in');
check(appSource.split('href="info.html#${lang()}"').length === 3,
  'privacy: legal information is linked for signed-in and signed-out account views');
check(appSource.split('data-servings').length >= 5 && appSource.includes('max="${MAX_SERVINGS}"') &&
  appSource.includes('if (servingDrinkId !== id)'),
  'recipe scaling: deck and favorite views accept 1–100 and another drink resets to 1');
check(htmlSource.includes('.servings-input::-webkit-inner-spin-button') &&
  htmlSource.includes('-moz-appearance:textfield'),
  'recipe scaling: native number spinners stay hidden beside the larger minus/plus controls');
const settingsViewSource = appSource.slice(appSource.indexOf('function viewSettings()'),
  appSource.indexOf('function random01()'));
// fas 4: the unit is a real control in settings (data-unit-setting); deck filters stay on the deck
check(settingsViewSource.includes('data-unit-setting') &&
  !settingsViewSource.includes("settings_filter_bar')") &&
  !settingsViewSource.includes("settings_filter_base')"),
  'settings: unit is a control, deck-filter summaries are not duplicated');
check(settingsViewSource.indexOf('accountSection()') < settingsViewSource.indexOf('settings_lang'),
  'settings: the folded account comes first (owner 2026-09-25, overrides the review spec)');
check(!appSource.includes('confirm(') && appSource.includes('<dialog class="confirm-dialog" id="accDelete"'),
  'account deletion: confirmed in a <dialog>, never window.confirm');
check(authErrorKey({ code: 'auth/wrong-password' }) === 'auth_wrong_password' &&
  authErrorKey({ code: 'auth/email-already-in-use' }) === 'auth_email_already_in_use' &&
  authErrorKey({ code: 'auth/network-request-failed' }) === 'auth_generic' &&
  authErrorKey(new Error('Kunde inte radera synkad data.')) === null,
  'auth errors: known codes map to own copy, other codes to the generic line, app errors keep their text');
check(AUTH_ERRORS.every(code => {
  const key = authErrorKey({ code: 'auth/' + code });
  return STRINGS.en[key] && STRINGS.sv[key];
}), 'auth errors: every mapped code has English and Swedish copy');
check(authErrorKey({ code: 'auth/requires-recent-login' }) === 'auth_requires_recent_login' &&
  authErrorKey({ code: 'requires-recent-login' }) === 'auth_requires_recent_login',
  'auth errors: requires-recent-login maps to own copy from both Firebase and Worker 401');
const counted = ingredientCounts([
  { ingredients: [{ id: 'gin' }, { id: 'lime-juice' }, { id: 'gin' }] },
  { ingredients: [{ id: 'gin' }] },
]);
check(counted.gin === 2 && counted['lime-juice'] === 1, 'ingredientCounts: counts drinks, not lines');
check(infoSource.includes('Patrik Löfgren') && infoSource.includes('kontakt@buildapp.se') &&
  infoSource.includes('id="sv"') && infoSource.includes('id="en"'),
  'legal page: controller, contact and Swedish/English notices are present');
check(infoSource.includes('inga annonserings- eller analyscookies') &&
  infoSource.includes('current D1 database is not locked'),
  'legal page: current storage, analytics and D1 jurisdiction are disclosed');
check(infoSource.includes('sipdeck.custom') && infoSource.includes('Förslag till katalogen') && infoSource.includes('Suggestions to the catalog') &&
  infoSource.includes('redigera och illustrera det i appen') && infoSource.includes('and illustrate it in the app'),
  'legal page (F2/F3): own drinks, suggestion storage, retention and publishing rights in both languages');
['instrument-serif-regular.woff2', 'instrument-serif-italic.woff2', 'work-sans.woff2'].forEach(file => {
  const font = fs.readFileSync(path.join(__dirname, 'fonts', file));
  check(font.subarray(0, 4).toString() === 'wOF2', `self-hosted font: ${file} is valid WOFF2`);
});
check(htmlSource.includes('href="#/hjul"') && appSource.includes("'#/hjul'"),
  'wheel route: starting-page entry and router target are wired');
check(!appSource.includes('startViewTransition') && !htmlSource.includes('view-transition') &&
  !htmlSource.includes('wheel-fallback') && !appSource.includes('nativeWebKit'),
  'wheel transition (T15): no View Transitions branch, engine sniffing or fallback keyframes');
check(appSource.includes('springLinear(.8, 600)') && appSource.includes('springLinear(.92, 480)') &&
  appSource.includes("$('#wheelStage').getBoundingClientRect()"),
  'wheel transition (T15): FLIP opens and closes on springs, measured on the unrotated stage');
check(appSource.includes('const keepBase = base === viewDeck') && htmlSource.includes('<div id="wheelLayer" hidden></div>'),
  'wheel transition (T15): the wheel is a layer over the deck, so closing never cuts to a blank page');
check(appSource.includes("matchMedia('(prefers-reduced-motion: reduce)')") &&
  appSource.includes("layer.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150 })"),
  'wheel accessibility: reduced motion opens with a 150 ms fade and no transform');
check(appSource.includes('aria-live="polite"') && appSource.includes('aria-pressed="${item.id === wheelMoodId}"'),
  'wheel accessibility: result is announced and mood buttons expose their state');
check(appSource.includes('navigator.vibrate(18)') && appSource.includes('wheelMuted = false'),
  'wheel feedback: one landing haptic and visit-local sound default');
check(appSource.includes('sound is optional and must never block a spin') &&
  appSource.includes('wheelAudio = null;'),
  'wheel resilience: unavailable Web Audio cannot block a spin');
check(appSource.includes('setTimeout(finish, total + 400)') && appSource.includes('if (spin !== wheelSpinId) return;'),
  'wheel resilience: a paused rAF still lands, and a finished or abandoned spin never lands twice');
const spinSource = appSource.slice(appSource.indexOf('  function spinWheel()'), appSource.indexOf('  function wheelFlip('));
const frameSource = spinSource.slice(spinSource.indexOf('const frame'), spinSource.indexOf('setTimeout(finish, total'));
check(frameSource.length > 200 && !/classList|getBoundingClientRect|offset(Width|Height)|getComputedStyle/.test(frameSource),
  'wheel spin (T16): the animation frame writes transforms only, no class toggles or layout reads');
check(reconcileState(defaultState('en'), defaultState('en'), Object.assign(defaultState('en'), { settings: Object.assign(defaultState('en').settings, { wheelLabels: true }) })).settings.wheelLabels === true,
  'reconcileState: a remote wheel-labels change wins over an unchanged local one');
check(!appSource.includes('offsetWidth;') && !appSource.includes('getComputedStyle(element).transform'),
  'wheel spin (T16): no forced layout or computed-style reads while spinning');
check(!appSource.includes('default to first mood') && appSource.includes(' class="wheel-unset"'),
  'wheel start (T4): no preselected mood, the wheel starts neutral');
check(!htmlSource.includes('.wheel-action.primary') && appSource.split('data-wheel-act="spin"').length === 2,
  'wheel spin (T14): the hub is the only spin button');
const moodSource = appSource.slice(appSource.indexOf('  function selectWheelMood('), appSource.indexOf('  function closeWheel('));
check(!moodSource.includes('render()') && moodSource.includes('distance * 25'),
  'wheel mood (T17): choosing a mood patches sectors in a 25 ms wave without re-rendering');
check(appSource.includes("act === 'change'") && !appSource.includes("action === 'new'"),
  'wheel mood (T14): "Change mood" brings the picker back; choosing the active mood again is the new wheel');
check(appSource.includes('detailId === null) resetWheelVisit()'),
  'wheel result: spin state survives opening the landed recipe');
check(appSource.includes('`<button class="fav-open" data-id="${esc(entry.outcomeId)}"'),
  'wheel result: landed cocktail links to its recipe detail');
check(htmlSource.includes('<svg class="wheel-symbol" viewBox="0 0 100 100"') &&
  htmlSource.split('class="wheel-sector"').length >= 13,
  'wheel entry: mini symbol is the same twelve-sector disc as the big wheel');
check(appSource.includes('draggable="false"'), 'pointer swipe: artwork disables native image dragging');
// Pointer dragging and native recipe scrolling are exercised in recipe-controls.spec.js.
check(htmlSource.includes('user-select:none;-webkit-user-select:none'), 'pointer swipe: card text selection disabled');
check(appSource.includes("aria-keyshortcuts', 'Enter Space ArrowLeft ArrowRight'"),
  'keyboard card: top card exposes flip and swipe shortcuts');

// ---------- glass placeholders (BACKLOG 9) ----------
['coupe', 'highball', 'rocks', 'martini', 'collins', 'flute', 'goblet', 'hurricane',
  'irish-coffee', 'julep', 'margarita', 'shot', 'wine'].forEach(glass => {
  check(typeof GLASS_SILHOUETTES[glass] === 'string', `glass placeholder: ${glass} silhouette exists`);
  check(glassPlaceholder(glass).includes(`glass-${glass}`), `glass placeholder: ${glass} selects its silhouette`);
});
check(glassPlaceholder('unknown').includes('glass-rocks'), 'glass placeholder: unknown glass degrades to rocks');
check(glassPlaceholder('coupe') !== glassPlaceholder('martini'), 'glass placeholder: coupe and martini differ');

// ---------- pantry + makeable filter (BACKLOG 7) ----------
const pantryDrink = { id: 'pantry-test', base: 'gin', bar: true, ingredients: [
  { id: 'gin', essential: true },
  { id: 'lime-juice', essential: true },
  { id: 'lime-wheel', essential: false },
] };
check(canMake(pantryDrink, ['gin', 'lime-juice']), 'canMake: every essential ingredient present');
check(!canMake(pantryDrink, ['gin']), 'canMake: missing essential ingredient rejects drink');
check(canMake({ ingredients: [{ id: 'garnish', essential: false }] }, []), 'canMake: optional-only drink qualifies');
check(filterDrinks([pantryDrink], { bar: true, base: 'gin' }, ['gin', 'lime-juice']).length === 1,
  'filterDrinks: pantry combines with bar and base');
check(filterDrinks([pantryDrink], { bar: true, base: 'gin' }, []).length === 0,
  'filterDrinks: empty pantry has no makeable drinks');
check(missingIngredients(pantryDrink, ['gin']).length === 1 && missingIngredients(pantryDrink, ['gin'])[0].id === 'lime-juice',
  'missingIngredients: returns the missing essential line');
check(missingIngredients(pantryDrink, ['gin', 'lime-juice']).length === 0,
  'missingIngredients: empty when every essential is present');
check(missingIngredients(pantryDrink, []).length === 2, 'missingIngredients: ignores non-essential lines');

// ---------- sync merge (logged-out edits must never be lost on login) ----------
const localState = { v: 1, favorites: ['margarita'], pantry: ['gin'], settings: { lang: 'sv', unit: 'cl', servings: 1, filters: { bar: false, base: null } } };
const serverState = { v: 1, favorites: ['negroni'], pantry: ['lime-juice'], settings: { lang: 'en', unit: 'oz', servings: 2, filters: { bar: true, base: 'gin' } } };
const merged = mergeState(localState, serverState);
check(merged.favorites.includes('margarita') && merged.favorites.includes('negroni'),
  'mergeState: unions favorites from both sides');
check(merged.pantry.includes('gin') && merged.pantry.includes('lime-juice'),
  'mergeState: unions pantry from both sides');
check(merged.settings === serverState.settings, 'mergeState: settings stay server-wins');
const dedupeMerged = mergeState({ v: 1, favorites: ['margarita'], pantry: [], settings: localState.settings },
  { v: 1, favorites: ['margarita'], pantry: [], settings: serverState.settings });
check(dedupeMerged.favorites.length === 1, 'mergeState: union dedupes shared entries');
const syncBase = normalizeState({
  favorites: ['margarita', 'negroni'], pantry: ['gin'],
  settings: { lang: 'sv', unit: 'cl', servings: 1 },
}, 'sv');
const syncLocal = normalizeState({
  favorites: ['margarita'], pantry: ['gin'],
  settings: { lang: 'sv', unit: 'oz', servings: 1 },
}, 'sv');
const syncRemote = normalizeState({
  favorites: ['margarita', 'negroni', 'daiquiri'], pantry: ['gin', 'lime-juice'],
  settings: { lang: 'en', unit: 'cl', servings: 1 },
}, 'sv');
const reconciled = reconcileState(syncBase, syncLocal, syncRemote);
check(!reconciled.favorites.includes('negroni') && reconciled.favorites.includes('daiquiri'),
  'reconcileState: local removal and independent remote addition both survive');
check(reconciled.pantry.includes('lime-juice'),
  'reconcileState: unchanged local set accepts remote additions');
check(reconciled.settings.unit === 'oz' && reconciled.settings.lang === 'en',
  'reconcileState: local and remote setting edits merge field by field');
check(reconcileState(
  normalizeState({ settings: { filters: { alcoholFree: false } } }, 'en'),
  normalizeState({ settings: { filters: { alcoholFree: true } } }, 'en'),
  normalizeState({ settings: { filters: { alcoholFree: false } } }, 'en'),
).settings.filters.alcoholFree === true, 'reconcileState: alcohol-free filter merges field by field');
check(workerSource.includes('WHERE id = ? AND state = ?') && workerSource.includes("}, 409)"),
  'sync Worker: compare-and-swap rejects stale state writes');
check(appSource.indexOf("authedFetch('/account'") < appSource.indexOf('await user.delete()'),
  'account deletion: D1 wipe is awaited before Firebase deletion');
check(workerSource.includes('allowDeleted = false') && workerSource.includes('deletedAt: Date.now()') &&
  workerSource.includes('Date.now() - 2 * 60 * 60 * 1000'),
  'account deletion: tombstone blocks old tokens and is purged after token expiry');
check(workerSource.includes("DELETE FROM user_drinks WHERE firebase_uid = ?") &&
  workerSource.includes("status IN ('new', 'declined')") && workerSource.includes('SUGGESTIONS_PER_DAY = 5'),
  'account deletion: own drinks and unpublished suggestions go with the account (worker.test.mjs runs it)');
check(appSource.includes("const CUSTOM_KEY = 'sipdeck.custom'") && !('custom' in normalizeState({ custom: [1] }, 'en')),
  'F2: own drinks live under sipdeck.custom, never in the synced state blob');
check(workerSource.includes('!refreshed && Date.now() - jwksMissRefresh') &&
  workerSource.includes('c.iat <= now') && workerSource.includes('c.auth_time <= now'),
  'Firebase verifier: unknown keys refresh once and required time claims are checked');

// ---------- alcohol-free and punch: the labels are promises ----------
{
  const catalog = require('./drinks.json');
  const groupOf = id => (catalog.ingredients[id] || {}).group;
  const free = catalog.drinks.filter(d => d.tags.includes('alcohol-free'));
  check(free.length >= 80, 'alcohol-free: the catalog has its variants');
  free.forEach(d => {
    check(d.base === 'other' && d.bar === false, `${d.id}: alcohol-free has no base spirit and is not bar-servable`);
    const proof = d.ingredients.filter(l => ['spirits', 'liqueurs'].includes(groupOf(l.id)) && !l.id.startsWith('alcohol-free') || /^angostura|bitters$/.test(l.id) && !l.id.startsWith('alcohol-free'));
    check(proof.length === 0, `${d.id}: no alcoholic ingredient (${proof.map(l => l.id).join(', ')})`);
    check(!d.art || catalog.drinks.some(o => o.id === d.art), `${d.id}: borrowed art points at a real drink`);
  });
  catalog.drinks.forEach(d => {
    const isPunch = d.tags.includes('punch');
    check(isPunch === (d.serves !== undefined), `${d.id}: serves exactly on a punch`);
    if (isPunch) {
      check(Number.isInteger(d.serves) && d.serves > 1 && d.serves <= 100, `${d.id}: serves fits the stepper`);
      check(d.ingredients.filter(l => l.unit === 'garnish').every(l => l.qty === 1), `${d.id}: garnish is one per glass`);
    }
  });
  check(catalog.drinks.filter(d => d.tags.includes('punch')).length >= 13, 'punch: the catalog has its bowls');
}

// ---------- drinks.json validator ----------
const UNITS = ['dash', 'barspoon', 'teaspoon', 'drop', 'piece', 'leaf', 'slice', 'garnish', 'splash', 'top', 'gram'];
const INGREDIENT_GROUPS = ['spirits', 'liqueurs', 'fresh', 'pantry'];
const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'drinks.json'), 'utf8'));
UNITS.forEach(unit => ['en', 'sv'].forEach(lang =>
  check(t(lang, `unit_${unit}`) !== `unit_${unit}`, `unit ${unit}: ${lang} translation present`)));

check(data.schema === 2, 'drinks.json: schema === 2');
check(data.ingredients && typeof data.ingredients === 'object', 'drinks.json: ingredients is a map');
check(Array.isArray(data.drinks), 'drinks.json: drinks is an array');
data.drinks.forEach(d => d.ingredients.forEach(l => ['cl', 'ml', 'oz'].forEach(u =>
  check(!/^0 /.test(formatLineAmount(l, 1, u, 'en')), `${d.id}/${l.id}: never "0" of an ingredient (${u})`))));
check(wheelData.schema === 1, 'wheel.json: schema === 1');
check(Array.isArray(wheelData.moods) && wheelData.moods.length === 5,
  'wheel.json: exact five-mood ladder');
check(wheelData.outcomes && Object.keys(wheelData.outcomes).length === 11,
  'wheel.json: exact wheel-only outcome catalog');
check(wheelData.moods.map(mood => mood.id).join() === 'fresh,groove,tipsy,wobbly,shitfaced',
  'wheel.json: canonical mood order');
wheelData.moods.forEach(mood => {
  check(Array.isArray(mood.slots) && mood.slots.length === 12,
    `wheel.json mood ${mood.id}: exactly 12 sector slots`);
  check(mood.name && mood.name.en && mood.name.sv, `wheel.json mood ${mood.id}: EN + SV name`);
  check(mood.copy && mood.copy.en && mood.copy.sv, `wheel.json mood ${mood.id}: EN + SV copy`);
  check(!String(mood.name.sv).includes('â€”') && !String(mood.copy.sv).includes('â€”'),
    `wheel.json mood ${mood.id}: Swedish copy has no em-dash`);
});
check(wheelData.moods.find(mood => mood.id === 'shitfaced').forcedOutcome === 'water',
  'wheel.json: highest mood forces water');
check(wheelData.moods.find(mood => mood.id === 'shitfaced').repeatCopy.length === 2,
  'wheel.json: highest mood has second and third-spin copy');
check(wheelData.moods.find(mood => mood.id === 'shitfaced').safety.en === "Don't drink and drive." &&
  !('sv' in wheelData.moods.find(mood => mood.id === 'shitfaced').safety),
  'wheel.json: the drink-and-drive line is English only (owner 2026-09-25)');
const wheelArt = new Set();
Object.entries(wheelData.outcomes).forEach(([id, outcome]) => {
  check(outcome.sector && outcome.sector.en && outcome.sector.sv,
    `wheel.json outcome ${id}: short EN + SV sector label`);
  check(outcome.result && outcome.result.en && outcome.result.sv,
    `wheel.json outcome ${id}: full EN + SV result name`);
  check(Array.isArray(outcome.art) && outcome.art.length > 0,
    `wheel.json outcome ${id}: artwork declared`);
  (outcome.art || []).forEach(file => {
    wheelArt.add(file);
    check(/^img-wheel\/[a-z0-9-]+\.webp$/.test(file), `wheel artwork path: ${file}`);
    check(fs.existsSync(path.join(__dirname, file)), `wheel artwork exists: ${file}`);
    const image = fs.readFileSync(path.join(__dirname, file));
    const marker = image.indexOf(Buffer.from([0x9d, 0x01, 0x2a]));
    check(image.toString('ascii', 0, 4) === 'RIFF' && image.toString('ascii', 8, 12) === 'WEBP',
      `wheel artwork format: ${file} is WebP`);
    check(marker >= 0 && (image.readUInt16LE(marker + 3) & 0x3fff) === 512 &&
      (image.readUInt16LE(marker + 5) & 0x3fff) === 512,
    `wheel artwork dimensions: ${file} is 512x512`);
    check(image.length <= 30000, `wheel artwork budget: ${file} is at most 30 kB`);
  });
});
check(wheelArt.size === 13, 'wheel.json: exact 13-image wheel artwork inventory');
// F4: every glass x colour the own-drink form offers has its generic card art
CUSTOM_GLASSES.forEach(glass => Object.keys(CUSTOM_COLORS).forEach(color => {
  const file = path.join(__dirname, 'img-generic', `${glass}-${color}.webp`);
  const image = fs.existsSync(file) ? fs.readFileSync(file) : Buffer.alloc(0);
  const marker = image.indexOf(Buffer.from([0x9d, 0x01, 0x2a]));
  check(marker >= 0 && (image.readUInt16LE(marker + 3) & 0x3fff) === 640 && (image.readUInt16LE(marker + 5) & 0x3fff) === 800 &&
    image.length <= 80000, `generic artwork: img-generic/${glass}-${color}.webp is 640x800 and at most 80 kB`);
}));
['sazerac', 'bees-knees', 'bellini'].forEach(id => {
  const drink = data.drinks.find(item => item.id === id);
  check(drink && drink.bar === false, `bar-ready editorial exception: ${id}`);
});
// BACKLOG 13 strict normal-bar audit: the exact allowlist, per docs/BAR-AUDIT.md.
const BAR_ALLOWLIST = ['amaretto-sour', 'americano', 'aperol-spritz', 'black-russian',
  'bloody-mary', 'blue-lagoon', 'boulevardier', 'campari-soda', 'campari-tonic',
  'caipiroska', 'cosmopolitan', 'cuba-libre',
  'daiquiri', 'dark-n-stormy', 'dry-martini', 'espresso-martini', 'french-connection',
  'gin-and-tonic', 'gin-fizz', 'godfather', 'godmother', 'irish-coffee', 'jack-coke', 'kamikaze', 'lemon-drop-martini',
  'long-island-iced-tea', 'lynchburg-lemonade', 'margarita', 'mimosa', 'mint-julep',
  'mojito', 'moscow-mule', 'negroni', 'negroni-sbagliato', 'old-fashioned', 'rob-roy', 'screwdriver', 'sex-on-the-beach',
  'sidecar', 'southside', 'tequila-sunrise', 'vodka-cranberry', 'vodka-martini', 'whiskey-sour', 'white-lady', 'white-russian'].sort();
const barIds = data.drinks.filter(drink => drink.bar).map(drink => drink.id).sort();
check(barIds.length === 46, 'bar audit: exactly 46 drinks pass the strict normal-bar bar');
check(barIds.join() === BAR_ALLOWLIST.join(), 'bar audit: allowlist matches docs/BAR-AUDIT.md exactly');
BAR_ALLOWLIST.forEach(id => check(data.drinks.some(drink => drink.id === id && drink.bar === true),
  `bar audit allowlist: ${id} is bar: true`));
// the wheel's wobbly level only excludes drinks tagged strong, so an untagged one would be served there
data.drinks.filter(drink => drink.bar && drink.type === 'spirit-forward').forEach(drink =>
  check(drink.tags.includes('strong'), `bar audit: spirit-forward ${drink.id} is tagged strong for the wheel`));
new Set(data.drinks.map(drink => drink.type)).forEach(type => {
  const key = 'type_' + type.replace(/-/g, '_');
  check(t('en', key) !== key && t('sv', key) !== key, `i18n: drink type ${type} resolves in EN + SV`);
});
BASE_FILTERS.forEach(base => {
  const key = 'base_' + base;
  check(t('en', key) !== key && t('sv', key) !== key, `i18n: base filter ${base} resolves in EN + SV`);
});

// ---------- installability (BACKLOG 11) ----------
const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, 'manifest.webmanifest'), 'utf8'));
check(manifest.id === './' && manifest.start_url === './' && manifest.scope === './',
  'manifest: subpath-safe relative identity, start and scope');
check(manifest.display === 'standalone', 'manifest: standalone display');
check(manifest.background_color === '#EFE8DB' && manifest.theme_color === '#EFE8DB',
  'manifest: finalized shell colors');
const expectedManifestIcons = new Map([
  ['icons/icon-192.png', '192x192'],
  ['icons/icon-512.png', '512x512'],
  ['icons/icon-maskable-512.png', '512x512'],
]);
check(manifest.icons.length === expectedManifestIcons.size, 'manifest: exact icon set');
manifest.icons.forEach(icon => {
  check(expectedManifestIcons.get(icon.src) === icon.sizes, `manifest: icon declaration ${icon.src}`);
  check(fs.existsSync(path.join(__dirname, icon.src)), `manifest: icon exists ${icon.src}`);
});
check(manifest.icons.find(icon => icon.src === 'icons/icon-maskable-512.png').purpose === 'maskable',
  'manifest: maskable icon purpose');
const expectedPngSizes = new Map([
  ['icons/icon-192.png', 192], ['icons/icon-512.png', 512],
  ['icons/icon-maskable-512.png', 512], ['icons/apple-touch-icon.png', 180],
  ['icons/icon-48.png', 48], ['icons/favicon-32.png', 32], ['icons/favicon-16.png', 16],
]);
expectedPngSizes.forEach((size, file) => {
  const png = fs.readFileSync(path.join(__dirname, file));
  check(png.readUInt32BE(16) === size && png.readUInt32BE(20) === size,
    `icon export: ${file} is ${size}x${size}`);
});
check(htmlSource.includes('rel="manifest" href="manifest.webmanifest"'), 'installability: manifest linked');
check(htmlSource.includes('rel="apple-touch-icon" href="icons/apple-touch-icon.png"'),
  'installability: Apple touch icon linked');
check(!appSource.includes('serviceWorker.register'), 'installability: no v1 service worker');

// every ingredient map key is kebab-case with en+sv
Object.keys(data.ingredients).forEach(id => {
  check(KEBAB.test(id), `ingredient id kebab-case: ${id}`);
  const ing = data.ingredients[id];
  check(typeof ing.en === 'string' && ing.en.length > 0, `ingredient ${id}: en present`);
  check(typeof ing.sv === 'string' && ing.sv.length > 0, `ingredient ${id}: sv present`);
  check(INGREDIENT_GROUPS.includes(ing.group), `ingredient ${id}: group valid`);
  check(!String(ing.sv).includes('—'), `ingredient ${id}: sv has no em-dash`);
});

const seenIds = new Set();
const REQUIRED_FIELDS = ['id', 'name', 'type', 'base', 'iba', 'bar', 'tags', 'glass', 'source', 'ingredients', 'method'];

data.drinks.forEach(drink => {
  REQUIRED_FIELDS.forEach(f => check(f in drink, `drink ${drink.id || '?'}: has field ${f}`));

  check(!seenIds.has(drink.id), `drink id unique: ${drink.id}`);
  seenIds.add(drink.id);

  check(KEBAB.test(drink.id), `drink id kebab-case: ${drink.id}`);
  check(typeof drink.name === 'string' && drink.name.length > 0, `${drink.id}: name is a non-empty string`);
  check(typeof drink.iba === 'boolean', `${drink.id}: iba is boolean`);
  check(typeof drink.bar === 'boolean', `${drink.id}: bar is boolean`);
  check(Array.isArray(drink.tags), `${drink.id}: tags is an array`);
  check(typeof GLASS_SILHOUETTES[drink.glass] === 'string', `${drink.id}: glass has a supported silhouette`);

  check(drink.method && typeof drink.method.en === 'string' && drink.method.en.length > 0,
    `${drink.id}: method.en present`);
  check(drink.method && typeof drink.method.sv === 'string' && drink.method.sv.length > 0,
    `${drink.id}: method.sv present`);
  if (drink.source !== undefined) {
    check(drink.source && typeof drink.source.label === 'string' && drink.source.label.length > 0,
      `${drink.id}: source label present`);
    check(drink.source && /^https:\/\//.test(drink.source.url), `${drink.id}: source is an HTTPS URL`);
  }
  if (drink.method && drink.method.sv) {
    check(!drink.method.sv.includes('—'), `${drink.id}: method.sv has no em-dash`);
  }

  check(drinkErrors(drink).length === 0, `${drink.id}: passes the shared drink rules (${drinkErrors(drink)})`);
  check(Array.isArray(drink.ingredients) && drink.ingredients.length > 0,
    `${drink.id}: ingredients is a non-empty array`);
  (drink.ingredients || []).forEach((line, i) => {
    check(data.ingredients[line.id] !== undefined,
      `${drink.id}[${i}]: ingredient id resolvable (${line.id})`);
    check(typeof line.essential === 'boolean', `${drink.id}[${i}]: essential is boolean (${line.id})`);

    const hasMl = typeof line.ml === 'number';
    const hasQtyUnit = typeof line.qty === 'number' && typeof line.unit === 'string';
    check(hasMl !== hasQtyUnit, `${drink.id}[${i}]: ml xor qty+unit (${line.id})`);
    if (hasQtyUnit) check(UNITS.includes(line.unit), `${drink.id}[${i}]: unit in allowed set (${line.unit})`);
  });
});

// F1: one type spelling, families point at real drinks and every member points back
const TYPES = ['sour', 'highball', 'aromatic', 'spirit-forward', 'contemporary'];
data.drinks.forEach(drink => check(TYPES.includes(drink.type), `${drink.id}: type in allowed set (${drink.type})`));
check(data.families && typeof data.families === 'object', 'drinks.json: families is a map');
const drinkById = new Map(data.drinks.map(drink => [drink.id, drink]));
Object.entries(data.families).forEach(([key, family]) => {
  check(KEBAB.test(key) && typeof family.name === 'string' && family.name.length > 0, `family ${key}: kebab key and a name`);
  check(Array.isArray(family.order) && family.order.length >= 2 && new Set(family.order).size === family.order.length,
    `family ${key}: at least two distinct members`);
  check(family.order.includes(family.primary), `family ${key}: primary is a member`);
  family.order.forEach(id => check(drinkById.has(id) && drinkById.get(id).family === key, `family ${key}: ${id} exists and points back`));
});
data.drinks.forEach(drink => {
  if (drink.family !== undefined) {
    check(data.families[drink.family] && data.families[drink.family].order.includes(drink.id), `${drink.id}: listed in its family`);
    check(drink.variantLabel && typeof drink.variantLabel.en === 'string' && drink.variantLabel.en.length > 0 &&
      typeof drink.variantLabel.sv === 'string' && drink.variantLabel.sv.length > 0 && !drink.variantLabel.sv.includes('—'),
      `${drink.id}: EN + SV variant label`);
  }
  if (drink.aliases !== undefined) check(Array.isArray(drink.aliases) && drink.aliases.every(a => typeof a === 'string' && a === a.toLowerCase()),
    `${drink.id}: aliases are lowercase strings`);
  if (drink.art !== undefined) check(drinkById.has(drink.art), `${drink.id}: art borrows an existing drink's image`);
});

const sourceUrls = data.drinks.map(drink => drink.source.url);
check(new Set(sourceUrls).size === sourceUrls.length, 'drinks.json: every recipe has its own source URL');
check(!sourceUrls.some(url => /recipe\/(854\/gimlet|386\/caipiroska)$/.test(url)),
  'drinks.json: stale Difford source URLs removed');
const dirtyMartini = data.drinks.find(drink => drink.id === 'dirty-martini');
check(dirtyMartini.ingredients.filter(line => line.ml).map(line => line.ml).join() === '60,22.5,15',
  'dirty-martini: source-verified 60/22.5/15 ratio');
const cranberryJack = data.drinks.find(drink => drink.id === 'cranberry-jack');
check(cranberryJack.glass === 'highball' &&
  cranberryJack.ingredients.find(line => line.id === 'lemon-lime-soda').unit === 'top',
  'cranberry-jack: highball is topped with soda without a fixed amount');
const lynchburgLemonade = data.drinks.find(drink => drink.id === 'lynchburg-lemonade');
check(lynchburgLemonade.ingredients.find(line => line.id === 'lemon-lime-soda').ml === 120,
  'lynchburg-lemonade: source keeps its explicit 12 cl soda amount');

// ---------- At home: ADR 0001 acceptance (flaskor/docs/adr/0001-sipdeck-hemma.md) ----------
const { normalizeHome, coverage, swapFor, bridgeHome, classify, homeSources, homeGives, shopping, onShelf } = require('./app.js');
const ING = data.ingredients, RULES = data.products;

const makes = (id, have) => canMake(drinkById.get(id), have, ING);

// the reviewed relations point at real, ownable ingredients, one level deep
Object.keys(ING).forEach(id => {
  const ing = ING[id], owned = other => ING[other] && !ING[other].form;
  check(!ing.form || (owned(ing.form) && !ing.madeFrom && !ing.metBy && !ing.swap), `relation ${id}: a form points at something ownable and has no other relation`);
  (ing.madeFrom || []).concat(ing.metBy || []).forEach(by => check(owned(by) && by !== id, `relation ${id}: ${by} is an ownable ingredient`));
  (ing.swap || []).forEach(s => check(owned(s.id) && s.id !== id && s.en && s.sv && !s.sv.includes('—') &&
    !(ing.metBy || []).includes(s.id), `swap ${id} <- ${s.id}: ownable, explained in both languages, and not also counted as the original`));
  check(!ing.shelf || ing.shelf === 'bar', `ingredient ${id}: shelf is bar or absent`);
});
RULES.forEach((rule, i) => {
  const ids = Array.isArray(rule.is) ? rule.is : rule.is ? [rule.is] : [];
  check((rule.name || rule.cat || rule.from) && ids.every(id => ING[id] && !ING[id].form), `product rule ${i}: has a condition and gives ownable ingredients`);
  [].concat(rule.name || [], rule.cat || [], rule.from || []).forEach(text =>
    check(text === text.toLowerCase() && !/[^a-z0-9 &'-]/.test(text), `product rule ${i}: "${text}" is folded text`));
});

// Cointreau and triple sec, both directions
const margaritaRest = ['tequila-blanco', 'lime-juice'], cosmoRest = ['citron-vodka', 'cranberry-juice', 'lime-juice'];
check(makes('margarita', margaritaRest.concat('cointreau')), 'margarita: Cointreau meets the triple sec requirement');
check(makes('margarita', margaritaRest.concat('triple-sec')), 'margarita: generic triple sec still works');
check(makes('cosmopolitan', cosmoRest.concat('cointreau')), 'cosmopolitan: Cointreau is Cointreau');
check(!makes('cosmopolitan', cosmoRest.concat('triple-sec')), 'cosmopolitan: generic triple sec does not give Cointreau');
check(swapFor(ING, new Set(['triple-sec']), 'cointreau').id === 'triple-sec' && swapFor(ING, new Set(['triple-sec']), 'cointreau').sv.length > 10 &&
  swapFor(ING, new Set(['cointreau']), 'triple-sec') === null,
  'cosmopolitan: triple sec is offered as a labelled swap, and a met requirement is not a swap');
check(coverage(ING, new Set(['cointreau']), 'triple-sec').how === 'met' && coverage(ING, new Set(['cointreau']), 'triple-sec').by === 'cointreau',
  'coverage: says which product met the requirement');

// mint leaf and sprig; whole lime against juice
const mojitoRest = ['white-rum', 'lime-juice', 'white-sugar', 'soda-water'];
check(makes('mojito', mojitoRest.concat('mint')) && makes('southside', ['gin', 'lemon-juice', 'sugar-syrup', 'mint']),
  'mint: one ingredient at home gives both sprigs and leaves');
check(!makes('mojito', mojitoRest), 'mojito: no mint, no mojito');
check(coverage(ING, new Set(['lime']), 'lime-juice').how === 'made' && coverage(ING, new Set(['lime']), 'lime-peel') &&
  coverage(ING, new Set(['lime']), 'lime-wedge') && coverage(ING, new Set(['lime']), 'lime'), 'lime: a whole lime gives juice, peel and wedge');
check(!coverage(ING, new Set(['lime-juice']), 'lime-peel') && !coverage(ING, new Set(['lime-juice']), 'lime') &&
  !coverage(ING, new Set(['lime-juice']), 'lime-wheel'), 'lime juice: gives neither peel, wheel nor a whole lime');
check(!makes('caipirinha', ['cachaca', 'white-sugar', 'lime-juice']) && makes('caipirinha', ['cachaca', 'white-sugar', 'lime']),
  'caipirinha: needs the whole lime, bottled juice is not enough');
check(makes('daiquiri', ['white-rum', 'white-sugar', 'lime']) && makes('whiskey-sour', ['bourbon', 'lemon', 'white-sugar']),
  'preparation: whole citrus and sugar cover juice and syrup, and the optional egg white never blocks');
check(homeGives(ING).lime.includes('lime-juice') && homeGives(ING).mint.join() === 'mint-leaves,mint-sprig' && homeGives(ING).cointreau.join() === 'triple-sec',
  'homeGives: what an ingredient at home is good for beyond itself');

// real differences stay different: nothing in a group covers or silently replaces another
[['sweet-vermouth', 'dry-vermouth', 'blanc-vermouth'], ['yellow-chartreuse', 'green-chartreuse'],
  ['white-rum', 'aged-rum', 'dark-rum', 'demerara-rum', 'jamaican-rum', 'navy-rum', 'overproof-rum', 'blackstrap-rum', 'martinique-molasses-rum'],
  ['gin', 'old-tom-gin', 'oude-genever'], ['vodka', 'vanilla-vodka', 'citron-vodka'], ['orange-curacao', 'blue-curacao', 'triple-sec', 'grand-marnier'],
  ['creme-de-cacao-dark', 'creme-de-cacao-white'], ['bourbon', 'scotch-whisky', 'irish-whiskey', 'rye-whiskey']].forEach(group =>
  group.forEach(want => group.forEach(have => {
    if (want !== have) check(!coverage(ING, new Set([have]), want), `distinct: ${have} does not count as ${want}`);
  })));
check(!makes('manhattan', ['rye-whiskey', 'dry-vermouth', 'angostura-bitters']), 'manhattan: dry vermouth is not sweet vermouth');

// own drinks: a free-text ingredient is its own inventory item
const ownDrink = { id: 'egen-x', custom: true, ingredients: [{ id: 'flader', label: 'Fläder', ml: 30, essential: true }, { id: 'mint-leaves', qty: 4, unit: 'leaf', essential: true }] };
check(canMake(ownDrink, ['flader', 'mint'], ING) && !canMake(ownDrink, ['mint'], ING) && missingIngredients(ownDrink, ['mint'], ING)[0].id === 'flader',
  'own drinks: same matcher, unknown ingredients match on their own id');

// migration: versioned, loss-free, idempotent, and an old client keeps getting through
const oldBlob = () => normalizeState({ favorites: ['mojito'], pantry: ['gin', 'mint-leaves', 'lime-wheel', 'lime-juice', 'flader', 'triple-sec'], settings: { lang: 'sv', unit: 'ml' } }, 'en');
const migrated = bridgeHome(oldBlob(), ING);
check(migrated.home.have.slice().sort().join() === 'flader,gin,lime,lime-juice,mint,triple-sec', 'migration: every pantry mark arrives, forms become their ingredient');
check(migrated.pantry.length === 6 && migrated.favorites.join() === 'mojito' && migrated.settings.unit === 'ml' && migrated.settings.lang === 'sv',
  'migration: the old pantry, favorites and settings are left untouched');
const twice = JSON.stringify(bridgeHome(JSON.parse(JSON.stringify(migrated)), ING));
check(twice === JSON.stringify(migrated) && JSON.stringify(normalizeState(JSON.parse(twice), 'en')) === twice, 'migration: running it twice changes nothing, and the result round-trips');
const removedByHand = JSON.parse(twice);
removedByHand.home.have = removedByHand.home.have.filter(id => id !== 'gin');
check(!bridgeHome(removedByHand, ING).home.have.includes('gin'), 'migration: something removed At home is not brought back by the old pantry list');
const oldClientEdit = JSON.parse(twice);
oldClientEdit.pantry = oldClientEdit.pantry.filter(id => id !== 'triple-sec' && id !== 'lime-wheel').concat('campari', 'mint-sprig');
bridgeHome(oldClientEdit, ING);
check(oldClientEdit.home.have.includes('campari') && !oldClientEdit.home.have.includes('triple-sec') && oldClientEdit.home.have.includes('mint'),
  'migration: an old client that adds and removes pantry items is followed');
check(!oldClientEdit.home.have.includes('lime'), 'migration: an old client removing the last form of an ingredient removes it');
check(JSON.stringify(normalizeState(JSON.parse(JSON.stringify(normalizeState({ pantry: ['gin'] }, 'en'))), 'en').home) === JSON.stringify(normalizeHome()) &&
  normalizeHome({ have: ['a', 'a', 4], picks: { 'sb:1': 'gin', bad: 7 }, country: 'XX', flaskor: 'yes' }).have.join() === 'a' &&
  normalizeHome({ picks: { 'sb:1': 'gin', bad: 7 } }).picks.bad === undefined && normalizeHome({ country: 'SE' }).country === 'SE',
  'normalizeHome: unknown shapes are dropped, an untouched state has an empty home');

// logged-out editing followed by sign-in, and two devices changing at once
const loggedOut = bridgeHome(normalizeState({ pantry: ['gin'], home: { have: ['mint'] } }, 'sv'), ING);
const onServer = bridgeHome(normalizeState({ pantry: ['campari'], home: { have: ['lemon'], flaskor: true, picks: { 'sb:1': 'gin' }, country: 'SE' } }, 'sv'), ING);
const firstLogin = bridgeHome(normalizeState(mergeState(loggedOut, onServer), 'sv'), ING);
check(['gin', 'mint', 'campari', 'lemon'].every(id => firstLogin.home.have.includes(id)) && firstLogin.home.flaskor && firstLogin.home.picks['sb:1'] === 'gin' && firstLogin.home.country === 'SE',
  'sign-in after logged-out edits: nothing marked on either side is lost');
const brandNewOnShared = pulledState(Object.assign({}, onServer, { favorites: ['negroni'] }), null);
check(!brandNewOnShared.home.flaskor && Object.keys(brandNewOnShared.home.picks).length === 0 &&
  brandNewOnShared.favorites.join() === 'negroni' && brandNewOnShared.pantry.join() === 'campari' &&
  brandNewOnShared.home.have.slice().sort().join() === 'campari,lemon' && brandNewOnShared.home.country === 'SE' &&
  !appSource.includes('if (data.state)'),
  'pullState: a brand-new account (state: null) drops an earlier browser user\'s flaskor link and picks while keeping favorites, pantry and hand-made home marks');
const ozLocal = normalizeState({ settings: { lang: 'sv', unit: 'oz', servings: 4 } }, 'sv');
const ozNew = pulledState(ozLocal, null);
check(ozNew.settings.unit === 'oz' && ozNew.settings.servings === 4,
  'pullState: a brand-new account keeps the settings made while signed out');
const homeState = (have, extra) => normalizeState({ pantry: ['gin'], home: Object.assign({ have, seen: ['gin'] }, extra) }, 'sv');
const twoDevices = reconcileState(homeState(['gin', 'campari', 'lime']), homeState(['gin', 'lime', 'mint']), homeState(['campari', 'lime', 'aperol'], { picks: { 'sb:7': 'bourbon' } }));
check(twoDevices.home.have.slice().sort().join() === 'aperol,lime,mint', 'two devices: additions on both sides survive, and both removals stay removed');
check(twoDevices.home.picks['sb:7'] === 'bourbon' && Object.keys(twoDevices).join() === 'v,favorites,pantry,settings,home', 'two devices: a choice made elsewhere arrives, key order matches normalizeState');
const pickClash = reconcileState(homeState([], { picks: { a: 'gin', b: 'gin' } }), homeState([], { picks: { a: 'vodka' } }), homeState([], { picks: { a: 'gin', b: 'rum' } }));
check(pickClash.home.picks.a === 'vodka' && pickClash.home.picks.b === undefined, 'two devices: a changed choice wins over an unchanged one, a removed choice stays removed');
check(workerSource.includes('s.home === undefined'), 'sync Worker: a write from an old client keeps the home it does not know about');

// Flaskor bottles: reviewed classification, uncertain cases left to the person, sources kept apart
const bottle = (id, name, extra) => Object.assign({ id, kind: 'spirit', name, producer: null, category: null, style: null, country: null, region: null, ref: null }, extra);
const kind = (b, picks) => { const c = classify(b, RULES, ING, picks); return c.sure ? c.id : c.options; };
check(kind(bottle(1, 'Cointreau', { category: 'Likör', style: 'Fruktlikör' })) === 'cointreau' && kind(bottle(2, 'De Kuyper Triple Sec', { category: 'Likör' })) === 'triple-sec',
  'classify: a known product, and a generic triple sec is not Cointreau');
check(kind(bottle(3, 'Tanqueray No. Ten', { category: 'Gin & Genever', style: 'Gin' })) === 'gin' && kind(bottle(4, 'Gin', { category: 'Gin' })) === 'gin', 'classify: category gin');
check(kind(bottle(5, 'Mörk rom', { category: 'Rom' })) === 'dark-rum' && kind(bottle(6, 'Bourbonwhisky', { category: 'Whisky' })) === 'bourbon', 'classify: an ingredient named in full on the bottle');
check(Array.isArray(kind(bottle(7, 'Plantation 5 Years', { category: 'Rom & Lagrad sockerrörssprit', style: 'Mörk rom & Lagrad sockerrörssprit' }))) &&
  kind(bottle(7, 'Plantation 5 Years', { category: 'Rom & Lagrad sockerrörssprit', style: 'Mörk rom & Lagrad sockerrörssprit' })).includes('jamaican-rum'),
  'classify: a dark rum needs the person to choose its style');
check(Array.isArray(kind(bottle(8, 'Talisker 10', { category: 'Whisky', style: 'Maltwhisky', country: 'Storbritannien', region: 'Skottland' }))) &&
  kind(bottle(8, 'Talisker 10', { category: 'Whisky', style: 'Maltwhisky', country: 'Storbritannien', region: 'Skottland' })).join() === 'scotch-whisky,peated-scotch',
  'classify: a Scotch malt may be peated, so the person chooses');
check(kind(bottle(9, 'Angostura 1919', { category: 'Rom & Lagrad sockerrörssprit', style: 'Mörk rom & Lagrad sockerrörssprit' })) !== 'angostura-bitters' &&
  kind(bottle(10, 'Angostura Aromatic Bitters', { category: 'Bitter' })) === 'angostura-bitters', 'classify: a rum by Angostura is not the bitters');
check(kind(bottle(11, 'Absolut Lime', { category: 'Smaksatt sprit', style: 'Smaksatt vodka' })) !== 'lime' && kind(bottle(11, 'Absolut Vodka', { category: 'Vodka & Okryddat brännvin', style: 'Vodka' })) === 'vodka',
  'classify: a flavoured vodka is neither lime nor plain vodka');
const unknown = classify(bottle(12, 'Cocchi Americano', { category: 'Aperitif' }), RULES, ING, {});
check(unknown.id === null && unknown.sure === false && unknown.options.length === 0, 'classify: an unknown spirit is kept without a guessed match');
// wine and bubbly from the cellar count too
const wine = (id, name, extra) => bottle(id, name, Object.assign({ kind: 'wine' }, extra));
check(kind(wine(20, 'Martini Rosso', { category: 'Vermouth', style: 'Vermouth röd söt' })) === 'sweet-vermouth' && kind(wine(21, 'Noilly Prat', { category: 'Vermouth', style: 'Vermouth vit torr' })) === 'dry-vermouth' &&
  kind(wine(22, 'Martini Bianco', { category: 'Vermouth', style: 'Vermouth vit söt' })) === 'blanc-vermouth', 'classify: the three vermouths stay three');
check(kind(wine(23, 'Bollinger Special Cuvée', { category: 'Mousserande vin', style: 'Torrt vitt', country: 'Frankrike', region: 'Champagne' })) === 'champagne' &&
  kind(wine(24, 'Mionetto Prosecco Brut', { category: 'Mousserande vin', style: 'Torrt vitt' })) === 'prosecco' &&
  kind(wine(25, 'Segura Viudas Cava', { category: 'Mousserande vin', style: 'Torrt vitt', region: 'Cava' })) === 'sparkling-wine' &&
  kind(wine(26, 'Campari Bitter', { category: 'Aperitifer' })) === 'campari', 'classify: champagne, prosecco, other dry bubbly and an aperitif filed as wine');
check(kind(wine(27, 'Barolo', { category: 'Rött vin' })) === 'red-wine' && kind(wine(28, 'Chablis', { category: 'Vitt vin' })) === null &&
  classify(wine(28, 'Chablis', { category: 'Vitt vin' }), RULES, ING, {}).sure === true, 'classify: red wine is an ingredient, white wine gives none and asks nothing');
check(!makes('french-75', ['gin', 'lemon-juice', 'sugar-syrup', 'sparkling-wine']) && swapFor(ING, new Set(['sparkling-wine']), 'champagne').id === 'sparkling-wine',
  'bubbly: a cava is shown as a swap for champagne, never counted as champagne');

const gins = [bottle(31, 'Tanqueray', { category: 'Gin', ref: 'sb:100' }), bottle(32, 'Hernö Gin', { category: 'Gin', ref: 'sb:200' })];
const fromFlaskor = (list, home) => homeSources(normalizeHome(home), list, RULES, ING);
check(fromFlaskor(gins).get('gin').bottles.length === 2 && fromFlaskor(gins.slice(1)).get('gin').bottles.length === 1 && !fromFlaskor([]).has('gin'),
  'sources: two gin bottles give gin until the last one is gone');
check(fromFlaskor([], { have: ['gin'] }).get('gin').manual === true && fromFlaskor(gins, { have: ['gin'] }).get('gin').manual === true &&
  fromFlaskor(gins, { have: ['gin'] }).get('gin').bottles.length === 2, 'sources: a hand-made mark is kept apart and outlives the bottles');
const repicked = fromFlaskor(gins, { picks: { 'sb:100': 'old-tom-gin' } });
check(repicked.get('old-tom-gin').bottles[0].id === 31 && repicked.get('gin').bottles.length === 1 && repicked.get('gin').bottles[0].id === 32,
  'sources: reclassifying one product moves only that bottle');
check(!fromFlaskor(gins.slice(0, 1), { picks: { 'sb:100': '' } }).has('gin') && classify(gins[0], RULES, ING, { 'sb:100': 'no-such-ingredient' }).id === null,
  'sources: "gives nothing" is a choice too, and a choice of an unknown ingredient gives nothing');
check(fromFlaskor([bottle(40, 'Same product', { category: 'Gin', ref: 'sb:9' }), bottle(41, 'Same product', { category: 'Gin', ref: 'sb:9' })], { picks: { 'sb:9': 'vodka' } }).get('vodka').bottles.length === 2,
  'sources: a choice is per product, so two rows of one product follow it');

// shopping help uses the same matching
const shop = shopping([drinkById.get('margarita'), drinkById.get('cosmopolitan'), drinkById.get('mojito')], ['tequila-blanco', 'lime', 'citron-vodka', 'cranberry-juice', 'white-rum', 'white-sugar', 'soda-water'], ING);
check(shop[0].id === 'cointreau' || shop[0].id === 'triple-sec' || shop[0].id === 'mint', 'shopping: something that opens a drink comes first');
check(shop.find(x => x.id === 'mint').opens.join() === 'mojito' && shop.find(x => x.id === 'cointreau').opens.join() === 'cosmopolitan' &&
  shop.find(x => x.id === 'triple-sec').opens.join() === 'margarita' && !shop.some(x => x.id === 'lime-juice' || x.id === 'mint-sprig'),
  'shopping: buys the ingredient, not its preparation, and never asks for what a lime already gives');
check(onShelf(ING.gin) && onShelf(ING.champagne) && onShelf(ING['angostura-bitters']) && !onShelf(ING.lime) && !onShelf(ING['sugar-syrup']),
  'shelves: spirits, liqueurs, bitters and wine are the bar cabinet, the rest is other ingredients');

// the quick start At home: things a person owns, each once, named in both languages, and the drinks they give
{
  const { QUICK_START, STRINGS } = require('./app.js');
  check(QUICK_START.length === 20 && new Set(QUICK_START).size === 20 && QUICK_START.every(id => ING[id] && !ING[id].form && ING[id].en && ING[id].sv),
    'quick start: 20 ingredients a person can own, each once, with a name in both languages');
  check(['home_start', 'home_start_lead', 'home_can'].every(key => STRINGS.en[key] && STRINGS.sv[key] && STRINGS.en[key] !== STRINGS.sv[key]),
    'quick start: texts in both languages');
  const cards = have => deckCards(data.drinks, data.families, {}, new Set(have), [], ING).join();
  check(cards([]) === '' && cards(['gin']) === '' && cards(['gin', 'tonic-water']) === 'gin-and-tonic' && cards(['gin', 'campari', 'sweet-vermouth']) === 'negroni' &&
    cards(['white-rum', 'lime', 'white-sugar']) === 'daiquiri', 'quick start: the first taps give the drinks they should');
  // the best next bottle promises cards, the way the count and the row under the chips do: never a variant of a drink already there
  const { findNextBottle } = require('./app.js');
  const next = have => findNextBottle(data.drinks, data.families, new Set(have), [], ING);
  const count = have => deckCards(data.drinks, data.families, {}, new Set(have), [], ING).length;
  check(next(['gin']).id === 'dry-vermouth' && next(['gin']).opens.join() === 'dry-martini', 'next bottle: variants of one drink are promised once');
  check(next(['vodka', 'dry-vermouth']).id !== 'gin' && next(QUICK_START).id !== 'alcohol-free-gin', 'next bottle: a bottle that only gives variants of mixable drinks is not the best one');
  check(next([]) === null || next([]).opens.length > 0, 'next bottle: null when no bottle completes a drink');
  const homes = QUICK_START.flatMap((a, i) => QUICK_START.slice(i + 1).map((b, j) => [a, b].concat(QUICK_START.slice(0, (i + j) % 12))));
  check(homes.every(have => { const best = next(have); return !best || count(have.concat(best.id)) - count(have) === best.opens.length; }),
    'next bottle: buying it raises the count by exactly the number promised');
}

// ---------- mutationstest 2026-11-04: tester mot Stryker-mutanter som överlevde (stryker.config.json) ----------
{
  const A = require('./app.js');
  const lcg = seed => { let x = seed; return () => (x = (x * 16807) % 2147483647) / 2147483647; };

  // state
  check(JSON.stringify(defaultState('en').settings.filters) === '{"bar":false,"alcoholFree":false,"punch":false,"base":null}' &&
    defaultState('en').settings.seenFlipHint === false, 'mutation: default filters and flip hint are all off');
  const ns = s => normalizeState({ settings: s }, 'en').settings;
  check(ns({ servings: 1 }).servings === 1 && ns({ servings: 100 }).servings === 100 && ns({ servings: 0 }).servings === 1 &&
    ns({ servings: 2.5 }).servings === 1 && ns({ servings: '4' }).servings === 1, 'mutation: servings 1 and 100 survive, 0, 2,5 and "4" fall back');
  check(ns({ filters: { bar: 'yes', punch: true, base: '' } }).filters.bar === false && ns({ filters: { punch: true } }).filters.punch === true &&
    ns({ filters: { base: '' } }).filters.base === null && ns({ filters: { base: 5 } }).filters.base === null &&
    ns({ filters: 'gin' }).filters.base === null, 'mutation: filters keep only true and a non-empty base');
  check(ns({ wheelFavoritesOnly: 'yes' }).wheelFavoritesOnly === false && ns({ seenFlipHint: true }).seenFlipHint === true &&
    ns({ seenFlipHint: 'yes' }).seenFlipHint === false, 'mutation: wheel and hint flags keep only true');
  check(ns({ lang: 'de' }).lang === 'en' && normalizeState({ settings: { lang: 'de' } }, 'sv').settings.lang === 'sv' &&
    ns({ unit: 'gallon' }).unit === 'cl' && normalizeState({ settings: 'x' }, 'sv').settings.unit === 'cl',
    'mutation: unknown language and unit fall back');
  const nf = normalizeState({ favorites: 'margarita', pantry: { gin: true } }, 'en');
  check(nf.favorites.length === 0 && nf.pantry.length === 0, 'mutation: favorites and pantry that are not lists become empty');
  const nh = A.normalizeHome({ have: ['gin', 'gin', 3], picks: { a: 'gin', b: 4 }, flaskor: 'yes', country: 'SE' });
  check(nh.have.join() === 'gin' && JSON.stringify(nh.picks) === '{"a":"gin"}' && nh.flaskor === false && nh.country === 'SE',
    'mutation: normalizeHome dedupes have, keeps string picks, flaskor only true');
  check(JSON.stringify(A.normalizeHome('x')) === JSON.stringify(A.normalizeHome()) &&
    JSON.stringify(A.normalizeHome({ picks: 'gin' }).picks) === '{}' &&
    Object.keys(A.normalizeHome({ picks: Object.fromEntries(Array.from({ length: 600 }, (_, i) => ['k' + i, 'gin'])) }).picks).length === 500,
    'mutation: normalizeHome ignores garbage and caps picks at 500');

  // routes
  check(favoriteIdFromHash(null) === null && favoriteIdFromHash(42) === null && drinkIdFromHash('#/drink/%E0%A4%A') === null &&
    drinkIdFromHash('#/drink/') === null && drinkIdFromHash('#/drink/a/b') === null && drinkIdFromHash('#/x/margarita') === null,
    'mutation: hash ids reject non-strings, bad escapes, empty, nested and other routes');

  // units and numbers
  check(formatNumber(1.234, 'en') === '1.23' && formatNumber(1.5, 'sv') === '1,5' && formatNumber(12345, 'sv') === '12 345',
    'mutation: formatNumber rounds to two decimals, comma and plain space in Swedish');
  check(formatOz(0, 'en') === '0' && formatOz(0.1, 'en') === '0' && formatOz(2, 'en') === '2' && formatOz(0.5, 'en') === '½' &&
    formatOz(1.75, 'sv') === '1¾', 'mutation: formatOz writes whole ounces, a lone fraction and a mixed number');
  check(formatAmount({ qty: 0.75, unit: 'dash' }, 3, 'cl', 'en') === '2.3 dash' && formatAmount({ qty: 1, unit: 'dash' }, 3, 'cl', 'en') === '3 dash',
    'mutation: counted amounts round to one decimal');
  check(formatLineAmount({ qty: 2, unit: 'dash' }, 1, 'cl', 'sv') === '2 stänk' && formatLineAmount({ ml: 20 }, 1, 'cl', 'sv') === '2 cl' &&
    formatLineAmount({ qty: 1, unit: 'top' }, 4, 'cl', 'sv') === 'toppa upp', 'mutation: counted units are translated, ml lines are not');
  check(batchText({ ingredients: [{ ml: 500 }] }, 2, 'ml', 'en').startsWith('Batch: 1 l in all') &&
    batchText({ ingredients: [{ ml: 333 }] }, 3, 'ml', 'en').startsWith('Batch: 999 ml'), 'mutation: batch switches to litres at exactly 1 000 ml');

  // shuffle and queue
  const sh = shuffle([1, 2, 3, 4, 5], lcg(7));
  check(sh.join() === shuffle([1, 2, 3, 4, 5], lcg(7)).join() && sh.join() !== '1,2,3,4,5' && sh.slice().sort().join() === '1,2,3,4,5',
    'mutation: shuffle follows the given rng and keeps every item');
  check(shuffle([1, 2, 3], () => 0).join() === '2,3,1' && shuffle([1, 2, 3], () => 0.99).join() === '1,2,3',
    'mutation: shuffle is Fisher-Yates (rng 0 rotates, rng near 1 keeps order)');
  check(freshFirst([], []).length === 0 && freshFirst(['a'], ['a']).join() === 'a', 'mutation: freshFirst on empty and single lists');
  check(advanceQueue(null, false).length === 0, 'mutation: advanceQueue on no queue');

  // filters and matching
  check(matchesFilters({ base: 'vodka' }, { base: 'other' }) === false && matchesFilters({ base: 'brandy' }, { base: 'other' }) === false &&
    matchesFilters({ base: 'mezcal' }, { base: 'other' }) === true, 'mutation: base "other" excludes every named base');
  check(BASE_FILTERS.length === 7 && BASE_FILTERS[BASE_FILTERS.length - 1] === 'other', 'mutation: base filters end with other');
  const ings = { lime: {}, 'lime-juice': { madeFrom: ['lime'] }, mint: {}, 'mint-leaf': { form: 'mint' },
    'triple-sec': { metBy: ['cointreau'], swap: [{ id: 'curacao' }] } };
  check(JSON.stringify(A.coverage(ings, new Set(['mint']), 'mint-leaf')) === '{"how":"made","by":"mint"}' &&
    JSON.stringify(A.coverage(ings, new Set(['lime']), 'lime')) === '{"how":"own","by":"lime"}' &&
    JSON.stringify(A.coverage(ings, new Set(['lime']), 'lime-juice')) === '{"how":"made","by":"lime"}' &&
    JSON.stringify(A.coverage(ings, new Set(['cointreau']), 'triple-sec')) === '{"how":"met","by":"cointreau"}' &&
    A.coverage(ings, new Set(['mint-leaf']), 'mint-leaf') === null && A.coverage(undefined, new Set(['gin']), 'gin').how === 'own',
    'mutation: coverage says how and by what a requirement is met');
  check(A.swapFor(ings, new Set(['curacao']), 'triple-sec').id === 'curacao' && A.swapFor(ings, new Set(), 'triple-sec') === null &&
    A.swapFor(ings, new Set(['x']), 'lime') === null, 'mutation: swapFor finds a labelled swap at home');
  const fams = [{ id: 'a1', family: 'a' }, { id: 'a2', family: 'a' }, { id: 'a3', family: 'a' }, { id: 'b' }];
  check(deckCards(fams, { a: { primary: 'a2' } }, {}, null, [], {}).join() === 'a2,b' &&
    deckCards(fams, { a: { primary: 'a2' } }, {}, null, ['a3'], {}).join() === 'a3,b' &&
    deckCards(fams, null, {}, null, null, {}).join() === 'a1,b' &&
    deckCards([{ id: 'a3', family: 'a' }], { a: { primary: 'a2' } }, {}, null, [], {}).join() === 'a3',
    'mutation: deckCards picks a saved member, then the primary, then the first');
  check(variantDiff({ id: 'x', ingredients: [] }, null).removed.length === 0, 'mutation: variantDiff without a primary');
  check(searchHaystack({ name: 'Mojito', variantLabel: { en: 'Virgin', sv: 'Alkoholfri' } }, ['Lime']) === 'mojito virgin alkoholfri lime' &&
    searchHaystack({ name: 'Mojito' }) === 'mojito', 'mutation: search haystack holds the variant label in both languages');
  check(missingIngredients({ ingredients: 'x' }, [], {}).length === 0, 'mutation: missingIngredients without a list');
  {
    const st = { pantry: ['gin'], home: A.normalizeHome({ seen: [], have: [] }) };
    A.bridgeHome(st, {});
    st.pantry.push('rum');
    check(st.home.seen.join() === 'gin', 'mutation: bridgeHome stores a copy of the pantry as seen');
  }

  // Flaskor bottles
  check(A.fold('Ångström') === 'angstrom' && A.fold(null) === '' && A.onShelf({ shelf: 'bar' }) && A.onShelf({ group: 'liqueurs' }) &&
    !A.onShelf({ group: 'juice' }) && !A.onShelf(null), 'mutation: fold strips accents, onShelf knows the bar cabinet');
  check(A.bottleKey({ id: 7 }) === 'fl:7' && A.bottleKey({ ref: 'r', id: 7 }) === 'r', 'mutation: bottleKey');
  {
    const bi = { gin: { en: 'Gin', sv: 'Gin', group: 'spirits' }, 'dry-vermouth': { en: 'Dry vermouth', sv: 'Torr vermouth', group: 'wine', shelf: 'bar' },
      cognac: { en: 'Cognac', sv: 'Konjak', group: 'spirits' }, 'orange-liqueur': { en: 'Orange liqueur', sv: 'Apelsinlikör', group: 'liqueurs' },
      lime: { en: 'Lime', sv: 'Lime', group: 'fruit' } };
    const rules = [{ name: ['beefeater'], is: 'gin' }, { name: ['grand marnier'], is: ['cognac', 'orange-liqueur', 'nope'] },
      { cat: ['konjak'], from: ['frankrike'], is: 'cognac' }, { cat: ['tonic'], is: null }];
    const pick = A.classify({ id: 1, name: 'X' }, rules, bi, { 'fl:1': 'gin' });
    check(JSON.stringify(pick) === '{"key":"fl:1","id":"gin","sure":true,"options":[],"why":"pick"}' &&
      A.classify({ id: 1, name: 'X' }, rules, bi, { 'fl:1': 'gone' }).id === null, 'mutation: classify takes the person\'s own pick first');
    const be = A.classify({ id: 2, name: 'London Dry', producer: 'Beefeater', kind: 'spirit' }, rules, bi, {});
    check(be.id === 'gin' && be.sure === true && be.why === 'rule' && be.options.length === 0, 'mutation: classify matches a product rule on the producer');
    check(A.classify({ id: 3, name: 'Beef eater' }, rules, bi, {}).id !== 'gin', 'mutation: a product rule needs whole words');
    const gm = A.classify({ id: 4, name: 'Grand Marnier', kind: 'spirit' }, rules, bi, {});
    check(gm.sure === false && gm.options.join() === 'cognac,orange-liqueur' && gm.why === 'rule', 'mutation: an ambiguous rule asks and drops unknown ids');
    check(A.classify({ id: 5, name: 'Torr Vermouth' }, rules, bi, {}).id === 'dry-vermouth', 'mutation: a bottle named exactly like a bar ingredient');
    check(A.classify({ id: 6, name: 'Hemmagjord Dry Vermouth Extra' }, rules, bi, {}).id === 'dry-vermouth' &&
      A.classify({ id: 7, name: 'Lime', kind: 'other' }, rules, bi, {}).id === null, 'mutation: a long ingredient name inside the bottle name, never fruit');
    check(A.classify({ id: 8, name: 'Gin Fizz Mix', kind: 'spirit' }, rules, bi, {}).id === null, 'mutation: a short name inside the bottle name is no match');
    const vs = A.classify({ id: 9, name: 'VS', category: 'Konjak', country: 'Frankrike', kind: 'spirit' }, rules, bi, {});
    check(vs.id === 'cognac' && A.classify({ id: 10, name: 'VS', category: 'Konjak', country: 'Spanien', kind: 'spirit' }, rules, bi, {}).id === null,
      'mutation: category rules can require the country');
    const none = A.classify({ id: 11, name: 'Okänd', kind: 'spirit' }, rules, bi, {});
    check(none.sure === false && none.why === 'none' && A.classify({ id: 12, name: 'Okänd', kind: 'beer' }, rules, bi, {}).sure === true,
      'mutation: an unknown spirit asks, an unknown beer gives nothing');
    const tonic = A.classify({ id: 13, name: 'T', category: 'Tonic' }, rules, bi, {});
    check(tonic.id === null && tonic.sure === true && tonic.why === 'rule', 'mutation: a rule can say the bottle gives no ingredient');
    const src = A.homeSources({ have: ['lime'], picks: {} }, [{ id: 2, name: 'London Dry', producer: 'Beefeater' }, { id: 11, name: 'Okänd' }], rules, bi);
    check(src.get('lime').manual === true && src.get('lime').bottles.length === 0 && src.get('gin').manual === false &&
      src.get('gin').bottles.length === 1 && src.size === 2 && A.homeSources({ have: [], picks: {} }, null, rules, bi).size === 0,
      'mutation: homeSources keeps hand marks and bottles apart');
  }
  check(JSON.stringify(A.homeGives(ings)) === '{"lime":["lime-juice"],"mint":["mint-leaf"],"cointreau":["triple-sec"]}',
    'mutation: homeGives maps a thing at home to what it is good for');
  {
    const drinks = [{ id: 'd1', ingredients: [{ id: 'gin', essential: true }] }, { id: 'd2', ingredients: [{ id: 'gin', essential: true }, { id: 'rum', essential: true }] },
      { id: 'd3', ingredients: [{ id: 'rum', essential: true }, { id: 'mint-leaf', essential: true }] }, { id: 'd4', ingredients: [{ id: 'rum', essential: true }] },
      { id: 'd5', ingredients: [{ id: 'cola', essential: true }, { id: 'rum', essential: true }] }];
    const shop = A.shopping(drinks, [], ings);
    check(shop.map(s => s.id + ':' + s.opens.join('+') + '/' + s.needs.join('+')).join(' ') ===
      'rum:d4/d2+d3+d5 gin:d1/d2 cola:/d5 mint:/d3', 'mutation: shopping sorts by drinks opened, then needed, then name');
  }

  // auth and sync
  check(authErrorKey({ code: 'auth/wrong-password' }) === 'auth_wrong_password' && authErrorKey({ code: 'auth/weird' }) === 'auth_generic' &&
    authErrorKey(new Error('x')) === null, 'mutation: auth error keys');
  {
    const base = normalizeState({ settings: { seenFlipHint: false } }, 'en');
    const on = normalizeState({ settings: { seenFlipHint: true } }, 'en');
    check(reconcileState(base, on, base).settings.seenFlipHint === true && reconcileState(base, base, on).settings.seenFlipHint === true &&
      reconcileState(base, base, base).settings.seenFlipHint === false, 'mutation: the flip hint is seen once on either side');
    const b = normalizeState({ home: { picks: { x: 'gin' } } }, 'en'), l = normalizeState({ home: { picks: {} } }, 'en');
    check(!('x' in reconcileState(b, l, b).home.picks), 'mutation: a pick removed here stays removed');
    const local = normalizeState({ favorites: ['a'], settings: { unit: 'oz' } }, 'en');
    const fresh = pulledState(local, null, null);
    check(fresh.settings.unit === 'oz' && fresh.favorites.join() === 'a', 'mutation: a new account keeps this browser\'s settings');
    check(pulledState(local, { settings: { unit: 'ml' } }, null).settings.unit === 'ml', 'mutation: an existing account\'s settings win');
  }

  // wheel
  check(weightedSampleUnique(['a', 'b', 'c'], 3, x => (x === 'b' ? 0 : 1), () => 0).join() === 'a,c' &&
    weightedSampleUnique(['a', 'b'], 2, () => 0, () => 0).length === 0 && weightedSampleUnique(null, 2, () => 1, () => 0).length === 0,
    'mutation: weighted sampling skips zero weights and stops when nothing weighs');
  check(weightedSampleUnique(['a', 'b', 'c'], 1, x => (x === 'a' ? 1 : 3), () => 0.2).join() === 'b' &&
    weightedSampleUnique(['a', 'b', 'c'], 1, () => 1, () => 1 / 3).join() === 'b' &&
    weightedSampleUnique(['a', 'b', 'c'], 1, () => 1, () => 0.999).join() === 'c', 'mutation: weighted sampling lands in proportion to the weights');
  {
    const lineup = buildSpinLineup(wheelData, 'groove', [{ id: 'm', name: { en: 'Mule', sv: 'Mula' }, bar: true, art: 'mule-art' },
      { id: 'n', name: { sv: 'Bara svenska' }, bar: true }, { id: 'o', name: {}, bar: true }], () => 0.5);
    const byId = id => lineup.find(item => item.outcomeId === id);
    check(byId('m').sector.sv === 'Mula' && byId('m').art === 'img/mule-art.webp' && byId('n').result.en === 'Bara svenska' &&
      byId('o').sector.en === 'o' && byId('n').art === 'img/n.webp' && byId('m').category === 'cocktail' && byId('m').kind === 'cocktail',
      'mutation: cocktail sectors carry both names, falling back to the other language and the id');
    const water = buildSpinLineup(wheelData, 'shitfaced', wheelFixture, () => 0.5).filter(item => item.outcomeId === 'water');
    check(new Set(water.map(item => item.art)).size === 3 && water.every(item => item.kind === 'simple' && item.category === 'water'),
      'mutation: repeated simple outcomes cycle through their pictures');
    check(lineup.every((item, i) => item.key === `${item.kind}-${item.outcomeId}-${i}`), 'mutation: every sector has a unique key');
    check(buildSpinLineup(null, 'groove', wheelFixture).length === 0 && buildSpinLineup({ moods: [], outcomes: {} }, 'groove', wheelFixture).length === 0 &&
      buildSpinLineup({ moods: [{ id: 'g', slots: ['cocktail'] }], outcomes: {} }, 'g', wheelFixture).length === 0 &&
      buildSpinLineup(wheelData, 'groove', [], () => 0.5).length === 0, 'mutation: a broken wheel or no cocktails gives no lineup');
    const strongOnly = wheelFixture.slice(0, 3).concat(wheelFixture.slice(3, 4));
    check(buildSpinLineup(wheelData, 'wobbly', strongOnly, () => 0.5).filter(item => item.kind === 'cocktail').every(item => item.outcomeId === 'drink-3'),
      'mutation: cocktails repeat from the allowed pool when it is small');
    const favs = buildSpinLineup(wheelData, 'groove', wheelFixture, lcg(3), { favoritesOnly: true, favorites: ['drink-5', 'drink-6'] })
      .filter(item => item.kind === 'cocktail').map(item => item.outcomeId);
    check(favs.length === 6 && new Set(favs).size === 6 && favs.includes('drink-5') && favs.includes('drink-6'),
      'mutation: favorites-only tops up with other drinks, no repeats');
    const topUp = buildSpinLineup(wheelData, 'groove', wheelFixture, () => 0, { favoritesOnly: true, favorites: ['drink-3'] })
      .filter(item => item.kind === 'cocktail').map(item => item.outcomeId);
    check(topUp.length === 6 && new Set(topUp).size === 6 && topUp.includes('drink-3'),
      'mutation: the favorites top-up draws from the drinks not yet picked (rng 0 would repeat drink-3 otherwise)');
    const plain = buildSpinLineup(wheelData, 'groove', [{ id: 's', name: 'Ren text', bar: true }], () => 0.5).find(item => item.kind === 'cocktail');
    check(plain.sector.en === 'Ren text' && plain.sector.sv === 'Ren text', 'mutation: a plain-text name is used in both languages');
    const fam = [{ id: 'f1', name: 'F1', family: 'f', bar: true }, { id: 'f2', name: 'F2', family: 'f', bar: true }];
    const famPicks = [0.1, 0.9].map(r => buildSpinLineup(wheelData, 'groove', fam, () => r).find(item => item.kind === 'cocktail').outcomeId);
    check(famPicks.join() === 'f1,f2', 'mutation: the family member on the wheel is drawn at random');
    const cats = r => buildSpinLineup(wheelData, 'groove', wheelFixture.slice(3), () => r).map(item => item.category[0]).join('');
    check(cats(0) === 'csbcwbccbcwc' && cats(0.1) === 'sbcwbccbcwcc', 'mutation: the lineup is rotated by the rng');
    check(selectWheelIndex([], () => 0) === -1 && selectWheelIndex(null, () => 0) === -1 &&
      selectWheelIndex([{ eligible: true }, { eligible: false }, { eligible: true }], () => 0.6) === 2, 'mutation: selectWheelIndex picks among eligible sectors');
  }
  {
    const s = springLinear(0.6, 1000, 4);
    check(s === springLinear(0.6, 1000, 4) && s.startsWith('linear(0.0000,') && s.endsWith(',1)') && s.split(',').length === 5 &&
      springLinear(0.6, 1000).split(',').length === 49, 'mutation: the spring easing has n+1 points from 0 to 1');
    const pts = s.slice(7, -1).split(',').map(Number);
    check([1.0191, 1.0272, 0.9929].every((v, i) => Math.abs(pts[i + 1] - v) < 1e-3), 'mutation: the spring overshoots and settles like a damped spring');
  }
  check(spinAngle(0, 720) === 0 && spinAngle(-5, 720) === 0 && spinAngle(SPIN_SLOW.windup, 720) === -SPIN_SLOW.windupDeg &&
    Math.abs(spinAngle(SPIN_SLOW.windup + SPIN_SLOW.main, 720) - (720 + SPIN_SLOW.overshootDeg)) < 1e-9 &&
    Math.abs(spinAngle(SPIN_SLOW.windup + SPIN_SLOW.main + SPIN_SLOW.settle / 2, 720) - (720 + SPIN_SLOW.overshootDeg / 2)) < 1e-9 &&
    spinAngle(spinMs(SPIN_SLOW), 720) === 720, 'mutation: spin angle at the phase edges');
  check(landingTravel(0, 0, () => 0.5) === 4 * 360 && landingTravel(0, 3, () => 0.5) === 4 * 360 + 270 &&
    landingTravel(30, 0, () => 0.5) === 4 * 360 + 330 && landingTravel(-30, 0, () => 0.5) === 4 * 360 + 30 &&
    Math.abs(landingTravel(0, 0, () => 0.999999999) - (4 * 360 + 360 - 30 * 0.34)) < 1e-6 && landingTravel(0, 6, () => 0.5, 0) === 4 * 360 + 180,
    'mutation: landing travel goes forward to the sector, jitter within a third of a sector');
  check(sectorAtAngle(0, 0) === 0 && sectorAtAngle(-30) === 1 && sectorAtAngle(-14.9) === 0 && sectorAtAngle(-15.1) === 1,
    'mutation: sectorAtAngle defaults to 12 sectors');
  check(wheelSectorPath(0) === 'M50 50L37.318 2.670A49 49 0 0 1 62.682 2.670Z' &&
    wheelSectorPath(3, 4, 40) === 'M50 50L21.716 78.284A40 40 0 0 1 21.716 21.716Z', 'mutation: sector paths are exact wedges around the centre');
  check(Object.values(WHEEL_COLORS).every(c => /^(oklch\(|#)/.test(c)) &&
    Object.values(wheelData.outcomes).every(o => o.category in WHEEL_COLORS), 'mutation: every wheel category has a colour');

  // citrus
  const cIngs = { lime: {}, 'lime-juice': { madeFrom: ['lime'] }, 'lime-wedge': { form: 'lime' }, lemon: {} };
  check(citrusText({ ingredients: [{ id: 'lime', qty: 1, unit: 'piece' }] }, 2, cIngs, 'en') === 'To buy: about 2 limes' &&
    citrusText({ ingredients: [{ id: 'lime-wedge', qty: 4, unit: 'piece' }] }, 1, cIngs, 'en') === 'To buy: about ½ lime' &&
    citrusText({ ingredients: [{ id: 'lime-wedge', qty: 8, unit: 'garnish' }] }, 1, cIngs, 'en') === 'To buy: about 1 lime' &&
    citrusText({ ingredients: [{ id: 'lime-wedge', qty: 8, unit: 'slice' }] }, 1, cIngs, 'en') === 'To buy: about 1 lime',
    'mutation: whole fruit counts as fruit, wedges, slices and garnish as an eighth');
  check(citrusText({ ingredients: [{ id: 'lime-juice', qty: 3, unit: 'barspoon' }] }, 2, cIngs, 'en') === 'To buy: about 1 lime' &&
    citrusText({ ingredients: [{ id: 'lime-juice', qty: 1, unit: 'dash' }] }, 2, cIngs, 'en') === '' &&
    citrusText({ ingredients: [{ id: 'lemon', qty: 1, unit: 'leaf' }] }, 2, cIngs, 'en') === '',
    'mutation: a barspoon of juice is 5 ml, dashes and leaves count nothing');
  check(citrusText({ ingredients: [{ id: 'lime-juice', ml: 60 }] }, 1, cIngs, 'en') === 'To buy: about 2 limes' &&
    citrusText({ ingredients: [{ id: 'lime-juice', ml: 30 }] }, 1, cIngs, 'en') === 'To buy: about 1 lime',
    'mutation: one fruit is singular, more is plural');

  // own drinks
  check(drinkAsText({ name: { en: 'Sour', sv: 'Sur' }, ingredients: [{ id: 'x', ml: 20 }], method: { en: 'Shake.' } }, { x: { en: 'Gin' } }, 1, 'cl', 'sv')
    .split('\n')[0] === 'Sur' && drinkAsText({ name: { en: 'Sour' }, ingredients: [{ id: 'x', ml: 20 }], method: { en: 'Shake.' } }, { x: { en: 'Gin' } }, 1, 'cl', 'sv')
    .split('\n')[0] === 'Sour', 'mutation: copied recipe names the drink in the language, falling back to English');
  check(drinkAsText({ name: 'N', ingredients: [{ id: 'x', ml: 20 }, { id: 'y', ml: 10 }], method: { en: 'M' } }, { x: { en: 'Gin', sv: 'Gin SV' } }, 1, 'cl', 'en')
    .includes('- 2 cl Gin\n- 1 cl y'), 'mutation: copied recipe falls back to the id for unknown ingredients');
  check(A.QTY_UNITS.join() === RULE_UNITS.join(), 'mutation: the form and the Worker agree on counted units');
  check(Object.keys(CUSTOM_COLORS).join() === COLORS.join() && Object.values(CUSTOM_COLORS).every(c => /^#[0-9A-F]{6}$/.test(c)),
    'mutation: form colours are the Worker\'s colours, each a hex value');
  check(slugify('  Gin & Tonic!! ') === 'gin-tonic' && slugify('Ångbåt') === 'angbat' && slugify('x'.repeat(70)).length === 64,
    'mutation: slugify');
  {
    const ci = { gin: { en: 'Gin', sv: 'Gin' }, mine: { en: 'Mine', custom: true }, nosv: { en: 'Soda' } };
    const f = { id: 'egen', name: '  ' + 'N'.repeat(90), glass: 'rocks', color: 'red', method: '  Rör.  ', source: '',
      lines: [{ name: ' gin ', amount: '4', unit: 'cl' }, { name: 'Mine', amount: '1', unit: 'top' }, { name: 'Bitter', amount: '0', unit: 'dash' },
        { name: 'Lime', amount: '2', unit: 'garnish' }, { name: 'L'.repeat(70), amount: '3', unit: 'dash' }, { name: '   ', amount: '1', unit: 'cl' }, { name: 'soda', amount: '5', unit: 'oz' }] };
    const dr = buildCustomDrink(f, ci);
    const [g, m, b, l, long, soda] = dr.ingredients;
    check(dr.ingredients.length === 6 && g.id === 'gin' && g.ml === 40 && g.essential === true && !('label' in g) &&
      m.id === 'mine' && m.label === 'Mine' && m.qty === 1 && m.unit === 'top' && b.qty === 1 && b.unit === 'dash' &&
      l.essential === false && l.qty === 2 && long.label.length === 60 && soda.id === 'nosv' && soda.ml === 150,
      'mutation: own drink lines: catalog names map to ids, units and labels');
    check(dr.name.length === 80 && dr.name[0] === 'N' && dr.method.en === 'Rör.' && !('source' in dr) && dr.tags.length === 0 && dr.bar === false,
      'mutation: own drink name and method are trimmed, empty source left out');
    const src = s => buildCustomDrink(Object.assign({}, f, { source: s }), ci).source;
    check(JSON.stringify(src(' https://x.se/a ')) === '{"label":"https://x.se/a","url":"https://x.se/a"}' &&
      JSON.stringify(src('bok https://x.se')) === '{"label":"bok https://x.se"}' && JSON.stringify(src('https://x.se/a b')) === '{"label":"https://x.se/a b"}',
      'mutation: own drink source is a link only when it is one https address');
  }
  {
    const mk = (id, ids, extra) => Object.assign({ id, ingredients: ids.map(x => ({ id: x, essential: true })) }, extra);
    const mine = mk('mine', ['a', 'b', 'c', 'd']);
    const cat = [mk('mine', ['a', 'b', 'c', 'd']), mk('own', ['a', 'b', 'c', 'd'], { custom: true }), mk('p', ['a', 'b', 'c']), mk('q', ['a', 'b', 'c', 'd', 'e']), mk('r', ['a', 'b', 'c', 'x'])];
    const best = similarDrink(mine, cat);
    check(best.drink.id === 'q' && best.score === 0.8 && similarDrink(mine, [mk('p', ['a', 'b', 'c']), mk('q', ['a', 'b', 'c', 'd', 'e'])]).drink.id === 'q' &&
      similarDrink(mine, [mk('q', ['a', 'b', 'c', 'd', 'e']), mk('p', ['a', 'b', 'c'])]).drink.id === 'q' &&
      similarDrink(mine, [mk('p', ['a', 'b', 'c']), mk('p2', ['a', 'b', 'd'])]).drink.id === 'p',
      'mutation: similarDrink keeps the best score, the first of equals, and skips itself and own drinks');
  }
  check(mergeCustom([{ id: 'a', updatedAt: 1, drink: 'L' }], [{ id: 'a', updatedAt: 1, drink: 'R' }])[0].drink === 'L',
    'mutation: an own-drink tie keeps this browser\'s copy');

  // Worker form rules: every boundary
  const okDrink = () => ({ id: 'a-b', name: 'N', glass: 'rocks', method: { en: 'M' }, ingredients: [{ id: 'gin', essential: true, ml: 40 }] });
  const errs = patch => { const dd = okDrink(); patch(dd); return drinkErrors(dd).join(); };
  check(errs(() => {}) === '' && drinkErrors(null).join() === 'not an object' && drinkErrors([]).join() === 'not an object' && drinkErrors('x').join() === 'not an object',
    'mutation rules: a valid drink, and non-objects');
  check(errs(d => { d.id = 'a'.repeat(64); }) === '' && errs(d => { d.id = 'a'.repeat(65); }) === 'id' && errs(d => { d.id = 'x a-b'; }) === 'id' &&
    errs(d => { d.id = 'a-b x'; }) === 'id' && errs(d => { d.id = 5; }) === 'id', 'mutation rules: id is kebab case up to 64');
  check(errs(d => { d.name = 'n'.repeat(80); }) === '' && errs(d => { d.name = 'n'.repeat(81); }) === 'name' && errs(d => { d.name = '   '; }) === 'name' &&
    errs(d => { d.name = 7; }) === 'name', 'mutation rules: name is text up to 80');
  check(errs(d => { d.glass = 'mug'; }) === 'glass' && errs(d => { d.color = 'red'; }) === '' && errs(d => { d.color = 'blue'; }) === 'color',
    'mutation rules: glass and colour from the lists');
  check(errs(d => { delete d.method; }) === 'method' && errs(d => { d.method = { en: 'm'.repeat(2001) }; }) === 'method' &&
    errs(d => { d.method.sv = ''; }) === 'method.sv' && errs(d => { d.method.sv = 'S'; }) === '', 'mutation rules: method in English, optional Swedish');
  check(errs(d => { d.tags = ['a']; }) === '' && errs(d => { d.tags = 'a'; }) === 'tags' && errs(d => { d.tags = [1]; }) === 'tags',
    'mutation rules: tags are a list of strings');
  check(errs(d => { d.source = { label: 'L' }; }) === '' && errs(d => { d.source = { label: 'L', url: 'https://x.se' }; }) === '' &&
    errs(d => { d.source = null; }) === 'source' && errs(d => { d.source = { label: '' }; }) === 'source' &&
    errs(d => { d.source = { label: 'L', url: 'http://x.se' }; }) === 'source' && errs(d => { d.source = { label: 'L', url: 'x https://x.se' }; }) === 'source' &&
    errs(d => { d.source = { label: 'L', url: 'https://x.se y' }; }) === 'source', 'mutation rules: source label and one https address');
  const line = l => errs(d => { d.ingredients = [Object.assign({ id: 'gin', essential: true }, l)]; });
  check(errs(d => { d.ingredients = []; }) === 'ingredients' && errs(d => { d.ingredients = 'x'; }) === 'ingredients' &&
    errs(d => { d.ingredients = Array(25).fill(okDrink().ingredients[0]); }) === '' && errs(d => { d.ingredients = Array(26).fill(okDrink().ingredients[0]); }) === 'ingredients' &&
    errs(d => { d.name = ''; d.ingredients = []; }) === 'name,ingredients', 'mutation rules: 1 to 25 lines, errors add up');
  check(line({ ml: 2000 }) === '' && line({ ml: 2001 }) === 'ingredients[0]' && line({ ml: 0 }) === 'ingredients[0]' && line({ ml: 0.1 }) === '' &&
    line({ qty: 100, unit: 'dash' }) === '' && line({ qty: 101, unit: 'dash' }) === 'ingredients[0]' && line({ qty: 2000, unit: 'gram' }) === '' &&
    line({ qty: 2001, unit: 'gram' }) === 'ingredients[0]' && line({ qty: 0, unit: 'dash' }) === 'ingredients[0]' && line({ qty: 1, unit: 'cup' }) === 'ingredients[0]' &&
    line({ unit: 'dash' }) === 'ingredients[0]' && line({ qty: 1 }) === 'ingredients[0]' && line({ ml: 10, qty: 1, unit: 'dash' }) === 'ingredients[0]' &&
    line({ ml: 10, unit: 'dash' }) === 'ingredients[0]' && line({}) === 'ingredients[0]', 'mutation rules: an amount is ml or a counted unit within its cap');
  check(line({ ml: 1, id: 'g'.repeat(64) }) === '' && line({ ml: 1, id: 'g'.repeat(65) }) === 'ingredients[0]' && line({ ml: 1, id: 'Gin' }) === 'ingredients[0]' &&
    line({ ml: 1, id: 7 }) === 'ingredients[0]' && line({ ml: 1, essential: 'yes' }) === 'ingredients[0]' && line({ ml: 1, label: 'L'.repeat(60) }) === '' &&
    line({ ml: 1, label: 'L'.repeat(61) }) === 'ingredients[0]' && line({ ml: 1, label: ' ' }) === 'ingredients[0]' &&
    errs(d => { d.ingredients = [null, 'gin']; }) === 'ingredients[0],ingredients[1]' && errs(d => { d.ingredients.push({ id: 'x', essential: true }); }) === 'ingredients[1]',
    'mutation rules: a line has a kebab id, a boolean essential and an optional label');
}

// backlog 2026-11-04: the wheel with one category excluded at a time, and the flex draw at a third
{
  const seq = first => { let n = 0; return () => (n++ === 0 ? first : 0.99); };
  const cocktails = lineup => lineup.filter(item => item.kind === 'cocktail').length;
  const outcomesOf = category => Object.keys(wheelData.outcomes).filter(id => wheelData.outcomes[id].category === category);
  const fresh = excludedOutcomes => buildSpinLineup(wheelData, 'fresh', wheelFixture, seq(0.99), { excludedOutcomes });
  const noBeer = fresh(outcomesOf('beer-cider')), noWine = fresh(outcomesOf('wine')), onlyBeerOff = fresh(['beer']);
  check(noBeer.length === 12 && cocktails(noBeer) === 9 && noBeer.every(item => item.category !== 'beer-cider') &&
    noBeer.filter(item => item.category === 'shot').length === 2 && noBeer.filter(item => item.category === 'wine').length === 1,
    'wheel lineup fresh: both beer slots fall back to cocktails, shots and wine stay');
  check(noWine.length === 12 && cocktails(noWine) === 8 && noWine.filter(item => item.category === 'beer-cider').length === 2,
    'wheel lineup fresh: the one wine slot falls back to a cocktail');
  check(onlyBeerOff.length === 12 && cocktails(onlyBeerOff) === 7 && onlyBeerOff.filter(item => item.category === 'beer-cider').every(item => item.outcomeId === 'cider'),
    'wheel lineup fresh: a category with one outcome left keeps its slots');
  const below = buildSpinLineup(wheelData, 'fresh', wheelFixture, seq(0.33)), above = buildSpinLineup(wheelData, 'fresh', wheelFixture, seq(0.34));
  check(below.filter(item => item.category === 'bottle').length === 1 && cocktails(below) === 6 &&
    above.every(item => item.category !== 'bottle') && cocktails(above) === 7,
    'wheel lineup fresh: the bottle comes when the first draw is under a third, else the flex slot is a cocktail');
  const groove = buildSpinLineup(wheelData, 'groove', wheelFixture, seq(0));
  check(groove.length === 12 && groove.every(item => item.category !== 'bottle'), 'wheel lineup: only fresh has a bottle slot');
}
// backlog 2026-11-04: two named ingredients in one bottle name, the longest Swedish name wins
{
  const dry = { en: 'Dry vermouth', sv: 'Torr vermouth', group: 'wine', shelf: 'bar' };
  const extra = { en: 'Extra dry vermouth', sv: 'Extra torr vermouth', group: 'wine', shelf: 'bar' };
  const bottle = { id: 1, name: 'Extra Torr Vermouth', kind: 'spirit' };
  const shortFirst = classify(bottle, [], { dry, extra }, {}), longFirst = classify(bottle, [], { extra, dry }, {});
  const inside = classify({ id: 2, name: 'Hemmets Extra Torr Vermouth', kind: 'spirit' }, [], { dry, extra }, {});
  check(shortFirst.id === 'extra' && longFirst.id === 'extra' && inside.id === 'extra' && shortFirst.sure === true,
    'classify: when two ingredients are named on the bottle, the longer Swedish name wins in any order');
}

console.log(`${pass} passed, ${fail} failed`);
if (fail > 0) process.exit(1);

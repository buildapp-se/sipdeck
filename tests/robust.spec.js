const { test, expect } = require('@playwright/test');

// Shared browsers, two tabs, slow answers and odd input: what must never lose or mix up someone's data.
// Two fake accounts with one fake server; no request leaves the machine.
const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Access-Control-Allow-Methods': '*' };
const settings = { lang: 'sv', seenFlipHint: true };
const blob = extra => Object.assign({ v: 1, favorites: [], pantry: [], settings }, extra);
const own = (id, name, updatedAt = 1) => ({ id, updatedAt, drink: { id, custom: true, name, glass: 'rocks', color: 'amber', bar: false, tags: [],
  ingredients: [{ id: 'gin', ml: 40, essential: true }], method: { en: 'Rör.' } } });

async function seed(page, state, custom) {
  await page.addInitScript(([s, c]) => {
    if (localStorage.getItem('seeded')) return;
    localStorage.setItem('seeded', '1');
    localStorage.setItem('sipdeck', JSON.stringify(s));
    if (c) localStorage.setItem('sipdeck.custom', JSON.stringify(c));
  }, [blob(state), custom || null]);
}

// server.state[uid], server.drinks[uid] = entries; server.hold(call) may delay an answer, server.refuse(call) gives a status
async function accounts(page, server) {
  server.state = server.state || {};
  server.drinks = server.drinks || {};
  const js = body => ({ contentType: 'application/javascript', headers: cors, body });
  await page.route('https://www.gstatic.com/firebasejs/**/firebase-app.js', r => r.fulfill(js('export const initializeApp = () => ({});')));
  await page.route('https://www.gstatic.com/firebasejs/**/firebase-auth.js', r => r.fulfill(js(`
    export const getAuth = () => ({});
    export const getRedirectResult = async () => null;
    export const onAuthStateChanged = (auth, cb) => {
      window.signInAs = uid => cb(uid && { uid, email: uid + '@example.com', providerData: [{ providerId: 'password' }], getIdToken: async () => uid,
        delete: async () => { setTimeout(() => cb(null), 20); } });
    };`)));
  await page.route('https://sipdeck-api.sipdeck.workers.dev/**', async route => {
    const req = route.request(), path = new URL(req.url()).pathname, call = req.method() + ' ' + path;
    const reply = (data, status = 200) => route.fulfill({ status, contentType: 'application/json', headers: cors, body: JSON.stringify(data) }).catch(() => {});
    if (req.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    const uid = req.headers().authorization.slice(7);
    const status = server.refuse && server.refuse(call, uid);
    if (status) return reply({ error: 'x' }, status);
    const etag = () => 'e-' + JSON.stringify(server.state[uid] || null);
    let answer = { error: 'x' }, code = 404;
    if (call === 'GET /state') [answer, code] = [{ state: server.state[uid] || null, etag: etag() }, 200];
    if (call === 'PUT /state') {
      const body = req.postDataJSON();
      if (body.etag !== etag()) return reply({ state: server.state[uid] || null, etag: etag() }, 409);
      server.state[uid] = body.state;
      [answer, code] = [{ ok: true, etag: etag() }, 200];
    }
    if (call === 'GET /drinks') [answer, code] = [{ drinks: (server.drinks[uid] || []).slice() }, 200];
    if (call.startsWith('PUT /drinks/')) {
      const id = path.slice(8);
      server.drinks[uid] = (server.drinks[uid] || []).filter(e => e.id !== id).concat(Object.assign({ id }, req.postDataJSON()));
      [answer, code] = [{ ok: true }, 200];
    }
    if (call === 'GET /suggestions/mine') [answer, code] = [{ suggestions: [] }, 200];
    if (server.hold) await server.hold(call, uid);
    return reply(answer, code);
  });
  await page.addInitScript(() => localStorage.setItem('sipdeck-auth', '1')); // loads Firebase at start; nobody is signed in yet
}
const signIn = async (page, uid) => {
  await page.waitForFunction(() => window.signInAs);
  await page.evaluate(u => { window.signInAs(u); }, uid);
};
const stored = (page, key = 'sipdeck') => page.evaluate(k => JSON.parse(localStorage.getItem(k)), key);

test('own drinks made without an account survive a Google sign-in that was closed', async ({ page }) => {
  await seed(page, {}, [own('egen-1', 'Terrassen')]);
  await page.route('https://www.gstatic.com/firebasejs/**/firebase-app.js', r => r.fulfill({ contentType: 'application/javascript', headers: cors, body: 'export const initializeApp = () => ({});' }));
  await page.route('https://www.gstatic.com/firebasejs/**/firebase-auth.js', r => r.fulfill({ contentType: 'application/javascript', headers: cors, body: `
    export const getAuth = () => ({});
    export class GoogleAuthProvider {}
    export const getRedirectResult = async () => null;
    export const onAuthStateChanged = (auth, cb) => setTimeout(() => { cb(null); window.told = true; }, 20); // like Firebase: nobody, first
    export const signInWithPopup = async () => { throw { code: 'auth/popup-closed-by-user' }; };` }));
  await page.goto('/#/installningar');
  await page.locator('details#account summary').click();
  await page.locator('[data-acc="google"]').click();
  await page.waitForFunction(() => window.told);
  expect((await stored(page, 'sipdeck.custom') || []).length).toBe(1);
});

test('a second account in the same browser never removes the first one\'s favorites', async ({ page }) => {
  const server = { state: { a: blob({ favorites: ['margarita'] }), b: blob({ favorites: ['negroni'] }) } };
  await accounts(page, server);
  await seed(page, {});
  await page.goto('/#/favoriter');
  await signIn(page, 'a');
  await expect(page.locator('.fav-row')).toHaveCount(1);
  await expect.poll(() => stored(page, 'sipdeck-sync-a')).not.toBeNull();
  await signIn(page, null);
  await signIn(page, 'b');
  await expect.poll(() => server.state.b.favorites.slice().sort()).toEqual(['margarita', 'negroni']);
  await page.locator('[data-act="fav"][data-id="margarita"]').click();
  await expect.poll(() => server.state.b.favorites).toEqual(['negroni']);
  await signIn(page, null);
  await signIn(page, 'a');
  await expect.poll(() => server.state.a.favorites.slice().sort()).toEqual(['margarita', 'negroni']);
});

test('the same account still syncs its own removals after signing in again', async ({ page }) => {
  const server = { state: { a: blob({ favorites: ['margarita', 'negroni'] }) } };
  await accounts(page, server);
  await seed(page, {});
  await page.goto('/#/favoriter');
  await signIn(page, 'a');
  await expect(page.locator('.fav-row')).toHaveCount(2);
  await signIn(page, null);
  await page.locator('[data-act="fav"][data-id="margarita"]').click();
  await signIn(page, 'a');
  await expect.poll(() => server.state.a.favorites).toEqual(['negroni']);
});

test('a slow answer after signing out does not bring the account\'s data back', async ({ page }) => {
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  const server = { state: { a: blob({ favorites: ['margarita'] }) }, drinks: { a: [own('egen-1', 'Terrassen')] },
    hold: call => call === 'GET /drinks' ? gate : null };
  await accounts(page, server);
  await seed(page, {});
  await page.goto('/#/favoriter');
  const asked = page.waitForRequest(r => r.url().endsWith('/drinks') && r.method() === 'GET');
  await signIn(page, 'a');
  await asked;
  await signIn(page, null);
  release();
  await page.waitForTimeout(400);
  expect(await stored(page, 'sipdeck.custom')).toBeNull();
  await signIn(page, 'b');
  await expect.poll(() => stored(page, 'sipdeck-sync-b')).not.toBeNull();
  await page.waitForTimeout(300);
  expect(server.drinks.b || []).toEqual([]);
});

test('a slow state answer after signing out does not change the browser', async ({ page }) => {
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  const server = { state: { a: blob({ favorites: ['margarita'] }) }, hold: call => call === 'GET /state' ? gate : null };
  await accounts(page, server);
  await seed(page, { favorites: ['negroni'] });
  await page.goto('/#/favoriter');
  const asked = page.waitForRequest(r => r.url().endsWith('/state') && r.method() === 'GET');
  await signIn(page, 'a');
  await asked;
  await signIn(page, null);
  release();
  await page.waitForTimeout(400);
  expect((await stored(page)).favorites).toEqual(['negroni']);
});

test('the deck works while a slow sign-in is still syncing', async ({ page }) => {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  const server = { drinks: { a: [own('egen-1', 'Terrassen')] }, hold: call => call === 'GET /suggestions/mine' ? gate : null };
  await accounts(page, server);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await seed(page, {});
  await page.goto('/');
  const top = page.locator('.card[data-depth="0"]');
  await expect(top).toBeVisible();
  await signIn(page, 'a');
  await expect.poll(() => stored(page, 'sipdeck.custom')).not.toBeNull();
  await top.focus();
  await page.keyboard.press('Enter');
  await expect(top).toHaveClass(/flipped/);
  await page.keyboard.press('ArrowLeft');
  expect(errors).toEqual([]);
  release();
});

test('an own drink that never reached the account survives signing out, and only that account gets it back', async ({ page }) => {
  let offline = true;
  const server = { refuse: call => offline && call.startsWith('PUT /drinks/') ? 503 : 0 };
  await accounts(page, server);
  await seed(page, {}, [own('egen-1', 'Terrassen')]);
  await page.goto('/#/favoriter');
  await signIn(page, 'a');
  await expect.poll(() => stored(page, 'sipdeck-sync-a')).not.toBeNull();
  await expect(page.locator('.fav-row')).toHaveCount(1);
  await page.waitForTimeout(300);
  await signIn(page, null);
  await expect(page.locator('.fav-row')).toHaveCount(0); // not left in sight for the next person
  offline = false;
  await signIn(page, 'b');
  await expect.poll(() => stored(page, 'sipdeck-sync-b')).not.toBeNull();
  await page.waitForTimeout(300);
  expect(server.drinks.b || []).toEqual([]);
  await signIn(page, null);
  await signIn(page, 'a');
  await expect(page.locator('.fav-row .name')).toHaveText('Terrassen');
  await expect.poll(() => (server.drinks.a || []).map(e => e.drink.name)).toEqual(['Terrassen']);
  await expect.poll(async () => (await stored(page, 'sipdeck.custom'))[0].up).toBe(true); // the answer is in, not only the request
  await signIn(page, null); // uploaded now: nothing is kept behind
  expect(await page.evaluate(() => Object.keys(localStorage).filter(k => k.startsWith('sipdeck.custom')))).toEqual([]);
});

test('own drink form refuses what the account would never accept', async ({ page }) => {
  await seed(page, {});
  await page.goto('/#/egen');
  const form = page.locator('#customForm'), line = form.locator('.custom-line').first();
  await form.getByLabel('Namn').fill('   ');
  await form.locator('[name=method]').fill('Rör.');
  await line.locator('[name=ing]').fill('Gin');
  await line.locator('[name=amount]').fill('4');
  const save = form.locator('[type=submit]'), error = page.locator('#customError');
  await save.click();
  await expect(error).toContainText('Högst 25 ingredienser');
  await form.getByLabel('Namn').fill('Bålen');
  await line.locator('[name=amount]').fill('250');
  await save.click();
  await expect(error).toBeVisible();
  await expect(page).toHaveURL(/#\/egen$/);
  await line.locator('[name=amount]').fill('200');
  await save.click();
  await expect(page.locator('.fav-hero .card-name')).toHaveText('Bålen');
});

test('two open tabs keep each other\'s favorites and own drinks', async ({ page, context }) => {
  await seed(page, {});
  await page.goto('/#/drink/margarita');
  const other = await context.newPage();
  await other.goto('/#/drink/negroni');
  await expect(other.locator('[data-act="fav"]')).toBeVisible();
  await page.locator('[data-act="fav"]').click();
  await expect(other.locator('.nav-count')).toHaveText('1');
  await other.locator('[data-act="fav"]').click();
  await expect.poll(async () => (await stored(page)).favorites).toEqual(['margarita', 'negroni']);
  await expect(page.locator('.nav-count')).toHaveText('2');
  for (const [tab, name] of [[page, 'Ett'], [other, 'Två']]) {
    await tab.goto('/#/egen');
    await tab.locator('[name=name]').fill(name);
    await tab.locator('[name=method]').fill('Rör.');
    await tab.locator('[name=ing]').first().fill('Gin');
    await tab.locator('[name=amount]').first().fill('4');
  }
  await page.locator('#customForm [type=submit]').click();
  await expect.poll(async () => (await stored(other, 'sipdeck.custom') || []).length).toBe(1);
  await expect(other.locator('[name=name]')).toHaveValue('Två'); // the other tab's half-filled form is left alone
  await other.locator('#customForm [type=submit]').click();
  await expect.poll(async () => (await stored(page, 'sipdeck.custom')).length).toBe(2);
});

test('undo after saving: an earlier favorite stays saved, and the card beneath still opens', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await seed(page, {});
  await page.goto('/');
  const top = page.locator('.card[data-depth="0"]');
  const id = await top.getAttribute('data-id');
  await page.evaluate(x => { // saved before, seen again in the deck
    const s = JSON.parse(localStorage.getItem('sipdeck'));
    s.favorites = [x];
    localStorage.setItem('sipdeck', JSON.stringify(s));
  }, id);
  await page.reload();
  await expect(top).toBeVisible();
  for (let i = 0; i < 300 && await top.getAttribute('data-id') !== id; i++) await page.keyboard.press('ArrowLeft');
  await expect(top).toHaveAttribute('data-id', id);
  await page.keyboard.press('ArrowRight');
  await page.locator('#toast button').click();
  await expect(top).toHaveAttribute('data-id', id);
  expect((await stored(page)).favorites).toEqual([id]);
  await page.keyboard.press('ArrowLeft'); // the card that was on top when Undo was pressed
  await expect(top).not.toHaveAttribute('data-id', id);
  await expect(page.locator(`.card[data-id="${id}"][data-leaving]`)).toHaveCount(0);
  await top.focus();
  await page.keyboard.press('Enter');
  await expect(top).toHaveClass(/flipped/);
});

test('undo with the next card open closes it, and undo from another page works', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await seed(page, {});
  await page.goto('/');
  const top = page.locator('.card[data-depth="0"]');
  await expect(top).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await top.focus();
  await page.keyboard.press('Enter');
  await expect(top).toHaveClass(/flipped/);
  await page.locator('#toast button').click();
  await expect(page.locator('.card.flipped')).toHaveCount(0);
  await page.keyboard.press('ArrowRight');
  await page.locator('#nav a[data-match="#/favoriter"]').click();
  await expect(page.locator('.fav-row')).toHaveCount(1);
  await page.locator('#toast button').click();
  await expect(page.locator('.fav-row')).toHaveCount(0);
});

test('the favorites counter only counts drinks that still exist', async ({ page }) => {
  await seed(page, { favorites: ['margarita', 'egen-raderad'] });
  await page.goto('/#/favoriter');
  await expect(page.locator('.fav-row')).toHaveCount(1);
  await expect(page.locator('.nav-count')).toHaveText('1');
});

test('keyboard focus stays on the control that was used', async ({ page }) => {
  await seed(page, { favorites: ['margarita', 'negroni'] });
  await page.goto('/');
  const chip = page.locator('[data-chip="bar"]');
  await chip.focus();
  await page.keyboard.press('Enter');
  await expect(chip).toHaveAttribute('aria-pressed', 'true');
  await expect(chip).toBeFocused();
  await page.locator('[data-filter="base"]').focus();
  await page.locator('[data-filter="base"]').selectOption('gin');
  await expect(page.locator('[data-filter="base"]')).toBeFocused();
  await page.goto('/#/drink/daiquiri');
  await page.locator('[data-act="fav"]').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('[data-act="fav"]')).toBeFocused();
  await page.goto('/#/favoriter');
  await expect(page.locator('.fav-row')).toHaveCount(3);
  await page.locator('.fav-row [data-act="fav"]').first().focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.fav-row')).toHaveCount(2);
  await expect(page.locator('.fav-row [data-act="fav"]').first()).toBeFocused(); // the next row takes its place
});

test('a failed catalog load says so on every page, not only in the deck', async ({ page }) => {
  await seed(page, {});
  await page.route('**/drinks.json', r => r.abort());
  for (const route of ['#/favoriter', '#/hemma', '#/egen', '#/sok', '#/med/gin']) {
    await page.goto('/' + route);
    await page.reload();
    await expect(page.locator('#view .empty').first()).toContainText('Kunde inte ladda');
  }
});

test('blocked site storage still gives a working deck', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('denied', 'SecurityError'); } }));
  await page.goto('/');
  const top = page.locator('.card[data-depth="0"]');
  await expect(top).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('.nav-count')).toHaveText('1');
});

test('search: plain letters find accented names, and Back works when the page was opened directly', async ({ page }) => {
  await seed(page, {});
  await page.goto('/#/sok');
  await page.locator('#searchInput').fill('pina colada');
  await expect(page.locator('#searchResults [data-id="pina-colada"]')).toBeVisible();
  const direct = await page.context().newPage();
  await direct.goto('/#/sok');
  await direct.locator('[data-search-act="back"]').click();
  await expect(direct.locator('#deck')).toBeVisible();
});

test('two signed-in tabs: a favorite added in one can be removed in the other', async ({ page, context }) => {
  const server = {};
  await accounts(page, server);
  await seed(page, {});
  const other = await context.newPage();
  await accounts(other, server);
  await page.goto('/#/drink/margarita');
  await other.goto('/#/drink/margarita');
  await signIn(page, 'a');
  await signIn(other, 'a');
  await expect.poll(() => stored(page, 'sipdeck-sync-a')).not.toBeNull();
  await page.waitForTimeout(300);
  await page.locator('[data-act="fav"]').click();
  await expect.poll(() => (server.state.a || {}).favorites).toEqual(['margarita']);
  await page.waitForTimeout(300);
  await other.locator('[data-act="fav"]').click();
  await expect.poll(() => server.state.a.favorites).toEqual([]);
  await page.waitForTimeout(1200);
  expect(server.state.a.favorites).toEqual([]);
  expect((await stored(page)).favorites).toEqual([]);
});

test('deleting the account leaves no own drinks behind in the browser', async ({ page }) => {
  await accounts(page, { refuse: call => call.startsWith('PUT /drinks/') ? 503 : call === 'DELETE /account' ? 200 : 0 });
  await seed(page, {}, [own('egen-1', 'Terrassen')]);
  await page.goto('/#/installningar');
  await signIn(page, 'a');
  await expect.poll(() => stored(page, 'sipdeck-sync-a')).not.toBeNull();
  await page.locator('details#account summary').click();
  await page.locator('[data-acc="delete"]').click();
  await page.locator('[data-acc="delete-confirm"]').click();
  await expect(page.locator('#emailForm')).toBeVisible();
  const keys = await page.evaluate(() => Object.keys(localStorage).filter(k => /custom|sync/.test(k)));
  expect(keys).toEqual([]);
});

test('search: Back returns to the page the search button was pressed on, also an open drink', async ({ page }) => {
  await seed(page, { favorites: ['negroni'] });
  await page.goto('/#/drink/negroni'); // a shared link
  await page.locator('#searchEntry').click();
  await page.locator('[data-search-act="back"]').click();
  await expect(page).toHaveURL(/#\/drink\/negroni$/);
});

test('typing goes on where it was when a slow sign-in lands', async ({ page }) => {
  for (const [route, field, first, rest] of [['sok', '#searchInput', 'neg', 'roni'], ['hemma', '#pantrySearch', 'gi', 'n'], ['egen', '[name=name]', 'Terr', 'assen']]) {
    let release;
    const gate = new Promise(resolve => { release = resolve; });
    const uid = 'u-' + route, tab = await page.context().newPage();
    await accounts(tab, { state: { [uid]: blob({ favorites: ['margarita'] }) }, hold: call => call === 'GET /state' ? gate : null });
    await seed(tab, {});
    await tab.goto('/#/' + route);
    await signIn(tab, uid);
    if (route === 'egen') await tab.locator('[data-custom-act="add-line"]').click(); // one line more than a fresh form
    await tab.locator(field).click();
    await tab.keyboard.type(first);
    release();
    await expect.poll(() => stored(tab, 'sipdeck-sync-' + uid)).not.toBeNull();
    await tab.waitForTimeout(400);
    await tab.keyboard.type(rest);
    await expect(tab.locator(field)).toHaveValue(first + rest);
    await tab.close();
  }
});

test('undo of a saved own drink after signing out leaves a working deck', async ({ page }) => {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await accounts(page, {});
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await seed(page, {}, [own('egen-1', 'Terrassen')]);
  await page.goto('/');
  await signIn(page, 'a');
  await expect.poll(async () => ((await stored(page, 'sipdeck.custom')) || [{}])[0].up).toBe(true);
  await page.waitForTimeout(300);
  const top = page.locator('.card[data-depth="0"]');
  for (let i = 0; i < 300 && await top.getAttribute('data-id') !== 'egen-1'; i++) await page.keyboard.press('ArrowLeft');
  await expect(top).toHaveAttribute('data-id', 'egen-1');
  await page.keyboard.press('ArrowRight');
  await signIn(page, null);
  await page.locator('#toast button').click();
  await expect(top).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(top).toHaveClass(/flipped/);
  expect(errors).toEqual([]);
});

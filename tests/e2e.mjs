// Browser checks against dist/: search, filters, language, theme, keyboard, small screens, contrast.
//   npm run build && npm run e2e
// Needs `npx playwright install chromium` once. BROWSER=webkit or firefox uses that engine instead. SHOTS=<folder> also saves screenshots there.
import { readdirSync } from 'node:fs';
import * as playwright from 'playwright';
import { serve } from '../scripts/serve.mjs';

const total = readdirSync('src/content/people').filter((f) => f.endsWith('.ja.md')).length;
let failed = 0;
const check = (name, pass, detail = '') => {
  if (!pass) failed++;
  console.log(`${pass ? 'ok  ' : 'FAIL'} ${name}${pass ? '' : ` ${detail}`}`);
};

const { base, stop } = await serve();
const browser = await playwright[process.env.BROWSER ?? 'chromium'].launch();
const open = async (options) => {
  const context = await browser.newContext(options);
  // Keep test runs out of the page counts.
  await context.route(/goatcounter|gc\.zgo\.at/, (route) => route.fulfill({ body: '', headers: { 'access-control-allow-origin': '*' } }));
  return context;
};

async function behaviour() {
  const page = await (await open({ viewport: { width: 1280, height: 800 }, colorScheme: 'light' })).newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && !/integrity/.test(m.text()) && errors.push(m.text()));
  const shown = () => page.locator('.person:visible').count();
  const search = async (text) => (await page.fill('[name=q]', text), shown());

  const follow = async (selector, url) => {
    await page.locator(selector).first().click();
    await page.waitForURL(url);
  };

  await page.goto(base);
  check('list shows everyone', (await shown()) === total);
  check('count matches', (await page.locator('#count').textContent()).startsWith(`${total} of ${total}`));
  check('search by name', (await search('perlman')) === 1);
  check('search in Japanese on the English page', (await search('クヌース')) === 1);
  check('search ignores the dots in Japanese names', (await search('フォンノイマン')) === 1);
  check('search ignores hyphens', (await search('berners lee')) === 1 && (await search('berners-lee')) === 1);
  await search('');

  await page.selectOption('[name=field]', { index: 1 });
  const byField = await shown();
  check('field filter narrows the list', byField > 0 && byField < total);
  await follow('#lang', /\/ja\//);
  check('language switch keeps the filter', page.url().includes('/ja/?field=') && (await shown()) === byField, page.url());
  await page.goto(`${base}?field=nothing`);
  check('an unknown filter in the address is ignored', (await shown()) === total);

  check('no match shows a way back', (await search('zzzz')) === 0 && (await page.locator('#none').isVisible()));
  await page.click('#clear');
  check('clear brings everyone back', (await shown()) === total && !page.url().includes('?'));

  await follow('.person a', /\/people\/[^/]+\/$/);
  check('a row opens that person', await page.locator('h1').isVisible());
  await page.goto(base);
  // force: the link lies over the tile, which is the point of this check.
  await page.locator('.person .initials').first().click({ force: true });
  await page.waitForURL(/\/people\//, { timeout: 3000 }).catch(() => {});
  check('a tile without a photo is a link too', /\/people\//.test(page.url()), page.url());
  await follow('.tags a', /\?tag=/);
  const byTag = await shown();
  check('a tag opens the filtered list', byTag > 0 && byTag < total && page.url().includes('?tag='), page.url());

  await page.click('#theme');
  await page.reload();
  check('dark mode is remembered', (await page.locator('html').getAttribute('data-theme')) === 'dark');

  await page.goto(base);
  // Safari moves to links with Option+Tab unless the user changes a setting.
  await page.keyboard.press(process.env.BROWSER === 'webkit' ? 'Alt+Tab' : 'Tab');
  await page.keyboard.press('Enter');
  check('the skip link jumps to the list', page.url().endsWith('#main'));

  check('no browser errors', errors.length === 0, errors.join(' | '));

  const lost = await page.goto(`${base}people/nobody/`);
  check('an unknown address gets the 404 page', lost.status() === 404 && (await page.locator('.lost').isVisible()));
}

// Contrast of every visible piece of text against what is painted behind it.
function lowContrast() {
  const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const rgb = (c) => {
    probe.clearRect(0, 0, 1, 1);
    probe.fillStyle = c;
    probe.fillRect(0, 0, 1, 1);
    return [...probe.getImageData(0, 0, 1, 1).data];
  };
  const lum = ([r, g, b]) => {
    const f = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const root = getComputedStyle(document.documentElement);
  const behind = (el) => {
    for (let e = el; e; e = e.parentElement) {
      const s = getComputedStyle(e);
      if (rgb(s.backgroundColor)[3] === 255) return rgb(s.backgroundColor);
      if (s.backgroundImage.includes('gradient')) return rgb(root.getPropertyValue(el.closest('.gave') ? '--gave-bg' : '--chose-bg'));
    }
    return [255, 255, 255];
  };
  const bad = [];
  for (const el of document.querySelectorAll('body *')) {
    if (![...el.childNodes].some((n) => n.nodeType === 3 && n.data.trim()) || !el.checkVisibility() || el.closest('script, style, option')) continue;
    const [a, b] = [lum(rgb(getComputedStyle(el).color)), lum(behind(el))];
    const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    if (ratio < 7) bad.push(`${el.tagName}.${el.className} ${ratio.toFixed(1)}`);
  }
  return bad;
}

// On wide screens the colours split at the middle, so text must stay in its own half.
function strays() {
  if (innerWidth <= 700) return [];
  const middle = document.documentElement.clientWidth / 2;
  const bad = [];
  for (const el of document.querySelectorAll('.split .row > :is(.chose, .gave) *')) {
    if (el.closest('.visually-hidden')) continue;
    for (const node of el.childNodes) {
      if (node.nodeType !== 3 || !node.data.trim()) continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      const box = range.getBoundingClientRect();
      if (el.closest('.chose') ? box.right > middle : box.left < middle) bad.push(node.data.trim().slice(0, 30));
    }
  }
  return bad;
}

async function layout(width, colorScheme) {
  const context = await open({ viewport: { width, height: 800 }, colorScheme });
  const page = await context.newPage();
  for (const [name, path] of [['list', ''], ['photo', 'people/torvalds/'], ['initials', 'people/bainbridge/'], ['lost', 'nowhere/']]) {
    for (const lang of name === 'lost' ? [''] : ['', 'ja/']) {
      await page.goto(base + lang + path);
      await page.evaluate(() => document.fonts.ready);
      const label = `${lang ? 'ja' : 'en'} ${name} ${width}px ${colorScheme}`;
      const wide = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      const bad = await page.evaluate(lowContrast);
      const astray = await page.evaluate(strays);
      check(
        `${label}: fits and is readable`,
        wide <= 0 && bad.length === 0 && astray.length === 0,
        `overflow ${wide}, contrast ${bad.slice(0, 3)}, wrong half ${astray.slice(0, 3)}`,
      );
      if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${label.replaceAll(' ', '-')}.png`, fullPage: name !== 'list' });
    }
  }
  await context.close();
}

async function phone() {
  if (process.env.BROWSER === 'firefox') return;
  const page = await (await open(playwright.devices['iPhone 15'])).newPage();
  for (const tile of ['img.face', '.initials']) {
    await page.goto(base);
    await page.locator(`.person ${tile}`).first().tap({ force: true });
    await page.waitForURL(/\/people\//, { timeout: 3000 }).catch(() => {});
    check(`iPhone: tapping ${tile} opens the person`, /\/people\//.test(page.url()));
  }
  await page.goto(base);
  await page.locator('#theme').tap();
  check('iPhone: the theme button works', (await page.locator('html').getAttribute('data-theme')) === 'dark');
  const small = await page.evaluate(() => [...document.querySelectorAll('input, select')].filter((el) => parseFloat(getComputedStyle(el).fontSize) < 16).length);
  check('iPhone: fields do not make Safari zoom in', small === 0);
}

async function withoutScripts() {
  const page = await (await open({ javaScriptEnabled: false })).newPage();
  await page.goto(base);
  check('nothing dead is shown without JavaScript', !(await page.locator('#filters').isVisible()) && !(await page.locator('#theme').isVisible()));
  check('the list is readable without JavaScript', (await page.locator('.person:visible').count()) === total);
}

try {
  await Promise.all([behaviour(), phone(), withoutScripts(), ...[1280, 768, 701, 390, 320].flatMap((w) => ['light', 'dark'].map((c) => layout(w, c)))]);
} finally {
  await browser.close();
  stop();
}
console.log(failed ? `${failed} failed` : 'All browser checks passed');
process.exitCode = failed ? 1 : 0;

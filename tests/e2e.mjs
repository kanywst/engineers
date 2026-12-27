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
  const shown = () => page.locator('.names li:visible').count();
  const onStage = () => page.locator('.stage article:visible').evaluateAll((all) => all.map((a) => a.id).join());
  const search = async (text) => (await page.fill('[name=q]', text), shown());

  const follow = async (selector, url) => {
    await page.locator(selector).first().click();
    await page.waitForURL(url);
  };

  await page.goto(base);
  check('list shows everyone', (await shown()) === total);
  check('count matches', (await page.locator('#count').textContent()).startsWith(`${total} people`));
  check('search by name', (await search('perlman')) === 1);
  check('search in Japanese on the English page', (await search('クヌース')) === 1);
  check('search ignores the dots in Japanese names', (await search('フォンノイマン')) === 1);
  check('search ignores hyphens', (await search('berners lee')) === 1 && (await search('berners-lee')) === 1);
  check('the stage shows the person found', (await onStage()) === 'berners-lee', await onStage());
  await search('');

  const names = await page.locator('.names a').evaluateAll((all) => all.map((a) => a.dataset.id));
  await page.hover(`.names a[data-id="${names[4]}"]`);
  await page.waitForFunction((id) => document.getElementById(id).checkVisibility(), names[4]);
  check('pointing at a name puts that person alone on the stage', (await onStage()) === names[4], await onStage());
  await page.locator('.names a').first().focus();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  check('arrow keys move through the names', (await onStage()) === names[2], await onStage());

  await page.selectOption('[name=field]', { index: 1 });
  const byField = await shown();
  check('field filter narrows the list', byField > 0 && byField < total);
  await follow('#lang', /\/ja\//);
  check('language switch keeps the filter', page.url().includes('/ja/?field=') && (await shown()) === byField, page.url());
  check('the stage follows the filter', (await onStage()) === (await page.locator('.names a:visible').first().getAttribute('data-id')));
  await page.goto(`${base}?field=nothing`);
  check('an unknown filter in the address is ignored', (await shown()) === total);

  check('no match shows a way back', (await search('zzzz')) === 0 && (await page.locator('#none').isVisible()) && (await onStage()) === '');
  await page.click('#clear');
  check('clear brings everyone back', (await shown()) === total && !page.url().includes('?'));

  await follow('.names a', /\/people\/[^/]+\/$/);
  check('a name opens that person', await page.locator('h1').isVisible());
  await page.goto(base);
  await follow('.stage article:visible h2 a', /\/people\/[^/]+\/$/);
  // force: the link lies over the drawing, which is the point of this check.
  const first = page.url();
  await page.locator('.related .drawing').first().click({ force: true });
  await page.waitForURL((url) => url.href !== first, { timeout: 3000 }).catch(() => {});
  check('a related drawing is a link too', page.url() !== first && /\/people\//.test(page.url()), page.url());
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
  check('an unknown address gets the 404 page', lost.status() === 404 && (await page.locator('.missing').isVisible()));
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
  const behind = (el) => {
    for (let e = el; e; e = e.parentElement) {
      const color = rgb(getComputedStyle(e).backgroundColor);
      if (color[3] === 255) return color;
    }
    return [255, 255, 255];
  };
  const bad = [];
  for (const el of document.querySelectorAll('body *')) {
    if (![...el.childNodes].some((n) => n.nodeType === 3 && n.data.trim()) || !el.checkVisibility() || el.closest('script, style, option, svg')) continue;
    const [a, b] = [lum(rgb(getComputedStyle(el).color)), lum(behind(el))];
    const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    // Red text cannot reach 7 and still look red.
    if (ratio < (el.closest('.lost') ? 4.5 : 7)) bad.push(`${el.tagName}.${el.className} ${ratio.toFixed(1)}`);
  }
  return bad;
}

async function layout(width, colorScheme) {
  const context = await open({ viewport: { width, height: 800 }, colorScheme });
  const page = await context.newPage();
  for (const [name, path] of [['list', ''], ['photo', 'people/torvalds/'], ['no photo', 'people/bainbridge/'], ['lost', 'nowhere/']]) {
    for (const lang of name === 'lost' ? [''] : ['', 'ja/']) {
      await page.goto(base + lang + path);
      await page.evaluate(() => document.fonts.ready);
      const label = `${lang ? 'ja' : 'en'} ${name} ${width}px ${colorScheme}`;
      const wide = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      const bad = await page.evaluate(lowContrast);
      check(
        `${label}: fits and is readable`,
        wide <= 0 && bad.length === 0,
        `overflow ${wide}, contrast ${bad.slice(0, 3)}`,
      );
      if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${label.replaceAll(' ', '-')}.png`, fullPage: name !== 'list' });
    }
  }
  await context.close();
}

// Every person on the stage: nothing squashed, nothing on top of anything else.
async function stage(width, height, rootSize, lang) {
  const context = await open({ viewport: { width, height } });
  const page = await context.newPage();
  await page.goto(base + lang);
  await page.evaluate(() => document.fonts.ready);
  if (rootSize !== 16) await page.addStyleTag({ content: `html { font-size: ${rootSize}px }` });
  const bad = await page.evaluate(() => {
    const found = [];
    const box = (el) => el?.getBoundingClientRect();
    for (const a of document.querySelectorAll('.names a')) {
      a.focus({ preventScroll: true });
      const plate = document.getElementById(a.dataset.id);
      const [name, drawing, photo, side, trade, foot] = ['h2', '.drawing', '.portrait', '.side', '.trade'].map((s) => box(plate.querySelector(s))).concat(box(document.querySelector('.foot')));
      const wrong = {
        'small drawing': drawing.height < 120,
        'small photo': photo && photo.height < 120,
        'name under photo': photo && name.right > photo.left + 1,
        'side over text': side.bottom > trade.top + 1,
        'drawing over text': drawing.bottom > trade.top + 1,
        'text over footer': trade.bottom > foot.top + 1,
      };
      for (const [what, is] of Object.entries(wrong)) if (is) found.push(`${a.dataset.id}: ${what}`);
    }
    return found;
  });
  check(`every plate fits: ${lang || 'en/'} ${width}x${height}, ${rootSize}px text`, bad.length === 0, bad.slice(0, 5).join(', '));
  await context.close();
}

async function tablet() {
  if (process.env.BROWSER === 'firefox') return;
  const page = await (await open({ viewport: { width: 1180, height: 820 }, hasTouch: true, isMobile: true })).newPage();
  await page.goto(base);
  check('a wide touch screen shows everyone', (await page.locator('.stage article:visible').count()) === total);
}

async function phone() {
  if (process.env.BROWSER === 'firefox') return;
  const page = await (await open(playwright.devices['iPhone 15'])).newPage();
  await page.goto(base);
  check('iPhone: everyone is in one column', (await page.locator('.stage article:visible').count()) === total);
  check('iPhone: names are folded at first', !(await page.locator('.names li').first().isVisible()));
  await page.locator('#names').tap();
  check('iPhone: the button shows all names', (await page.locator('.names li:visible').count()) === total);
  await page.fill('[name=q]', 'perlman');
  check('iPhone: search narrows the column', (await page.locator('.stage article:visible').count()) === 1);
  await page.locator('.stage article:visible .portrait').tap({ force: true });
  await page.waitForURL(/\/people\/perlman\//, { timeout: 3000 }).catch(() => {});
  check('iPhone: tapping a portrait opens the person', /\/people\/perlman\//.test(page.url()), page.url());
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
  check('the list is readable without JavaScript', (await page.locator('.stage article:visible').count()) === total);
}

try {
  await Promise.all([behaviour(), phone(), tablet(), withoutScripts(), ...['', 'ja/'].flatMap((lang) => [stage(1280, 800, 16, lang), stage(1000, 620, 16, lang), stage(1680, 1050, 20, lang)]), ...[1280, 768, 701, 390, 320].flatMap((w) => ['light', 'dark'].map((c) => layout(w, c)))]);
} finally {
  await browser.close();
  stop();
}
console.log(failed ? `${failed} failed` : 'All browser checks passed');
process.exitCode = failed ? 1 : 0;

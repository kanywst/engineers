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
  const shown = () => page.locator('.people li:visible').count();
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
  await search('');

  const now = () => page.locator('.case:visible');
  check('one decision at a time', (await now().count()) === 1);
  const id = await now().getAttribute('data-id');
  await now().locator('.doors button:not([data-took])').click();
  const other = await now().locator('.who').textContent();
  check('picking the other option says so', other.includes('chose the other one') && !(await now().locator('.ask').isVisible()), other);
  check('what they gave up is crossed out', (await now().locator('.doors button:not([data-took]) span').evaluate((s) => getComputedStyle(s).backgroundSize)).startsWith('100%') || (await page.waitForTimeout(900), (await now().locator('.doors button:not([data-took]) span').evaluate((s) => getComputedStyle(s).backgroundSize)).startsWith('100%')));
  await now().locator('[data-took]').click();
  check('picking the same option says so', (await now().locator('.who').textContent()).includes('chose this too'));
  const seen = new Set([id]);
  for (let i = 1; i < total; i++) {
    await now().locator('.doors button').first().click();
    await now().locator('.next-case').click();
    seen.add(await now().getAttribute('data-id'));
  }
  check('the next button goes through everyone', seen.size === total, String(seen.size));
  await now().locator('.doors button').first().focus();
  await page.keyboard.press('Enter');
  check('a decision can be made with the keyboard', (await now().locator('.verdict').isVisible()) && (await now().locator('.verdict').evaluate((v) => v === document.activeElement)));
  await now().locator('.next-case').click();
  check('after the last one comes the first, unanswered', (await now().getAttribute('data-id')) === id && (await now().locator('.ask').isVisible()));

  await page.selectOption('[name=field]', { index: 1 });
  const byField = await shown();
  check('field filter narrows the list', byField > 0 && byField < total);
  await follow('#lang', /\/ja\//);
  check('language switch keeps the filter', page.url().includes('/ja/?field=') && (await shown()) === byField, page.url());
  await page.goto(`${base}?field=nothing`);
  check('an unknown filter in the address is ignored', (await shown()) === total);

  check('no match shows a way back', (await search('zzzz')) === 0 && (await page.locator('#none').isVisible()));
  await page.click('#clear');
  check('clear brings everyone back', (await shown()) === total && (await page.evaluate(() => location.search)) === '');

  await follow('.people a', /\/people\/[^/]+\/$/);
  check('a name opens that person', await page.locator('h1').isVisible());
  // force: the link lies over the photo, which is the point of this check.
  const first = page.url();
  await page.locator('.related .thing').first().click({ force: true });
  await page.waitForURL((url) => url.href !== first, { timeout: 3000 }).catch(() => {});
  check('a related photo is a link too', page.url() !== first && /\/people\//.test(page.url()), page.url());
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
  // The address changes a moment after the key press.
  const jumped = await page.waitForURL(/#main$/, { timeout: 5000 }).then(() => true, () => false);
  check('the skip link jumps to the list', jumped, page.url());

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
    if (ratio < 7) bad.push(`${el.tagName}.${el.className} ${ratio.toFixed(1)}`);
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

// Every decision, asked and answered: no text cut off, nothing on top of anything else.
async function decisions(width, height, rootSize, lang) {
  const context = await open({ viewport: { width, height } });
  const page = await context.newPage();
  await page.goto(base + lang);
  await page.evaluate(() => document.fonts.ready);
  if (rootSize !== 16) await page.addStyleTag({ content: `html { font-size: ${rootSize}px }` });
  const bad = await page.evaluate((lowContrast) => {
    const low = new Function(`return (${lowContrast})()`);
    const found = [];
    const box = (el) => el.getBoundingClientRect();
    const cases = [...document.querySelectorAll('.case')];
    for (const c of cases) {
      for (const o of cases) o.hidden = o !== c;
      const text = (s) => c.querySelector(s);
      for (const answered of [false, true]) {
        if (answered) c.querySelector('.doors button').click();
        const doors = box(text('.doors'));
        const last = answered ? text('.on') : text('.ask p');
        const wrong = {
          'text over the options': box(last).bottom > doors.top,
          'title over question': !answered && box(text('.ask h2')).bottom > box(text('.ask p')).top,
          'option cut off': [...c.querySelectorAll('.doors button')].some((b) => b.scrollHeight > b.clientHeight + 1 || b.scrollWidth > b.clientWidth + 1),
          'small photo': box(text('.thing')).height < 180,
          'page too wide': document.documentElement.scrollWidth > document.documentElement.clientWidth,
          'low contrast': !answered && low().length > 0,
        };
        for (const [what, is] of Object.entries(wrong)) if (is) found.push(`${c.dataset.id}: ${what}`);
      }
    }
    return found;
  }, lowContrast.toString());
  check(`every decision fits: ${lang || 'en/'} ${width}x${height}, ${rootSize}px text`, bad.length === 0, bad.slice(0, 5).join(', '));
  await context.close();
}

async function phone() {
  if (process.env.BROWSER === 'firefox') return;
  const page = await (await open(playwright.devices['iPhone 15'])).newPage();
  await page.goto(base);
  await page.locator('.doors button:visible').first().tap();
  check('iPhone: a tap answers', await page.locator('.verdict:visible').isVisible());
  await page.fill('[name=q]', 'perlman');
  check('iPhone: search narrows the list', (await page.locator('.people li:visible').count()) === 1);
  await page.locator('.people li:visible .thing').tap({ force: true });
  await page.waitForURL(/\/people\/perlman\//, { timeout: 3000 }).catch(() => {});
  check('iPhone: tapping a photo opens the person', /\/people\/perlman\//.test(page.url()), page.url());
  await page.goto(base);
  await page.locator('#theme').tap();
  check('iPhone: the theme button works', (await page.locator('html').getAttribute('data-theme')) === 'dark');
  const small = await page.evaluate(() => [...document.querySelectorAll('input, select')].filter((el) => parseFloat(getComputedStyle(el).fontSize) < 16).length);
  check('iPhone: fields do not make Safari zoom in', small === 0);
}

async function withoutScripts() {
  const page = await (await open({ javaScriptEnabled: false })).newPage();
  await page.goto(base);
  check('nothing dead is shown without JavaScript', !(await page.locator('#filters').isVisible()) && !(await page.locator('#theme').isVisible()) && !(await page.locator('.doors:visible').count()));
  check('the list is readable without JavaScript', (await page.locator('.people li:visible').count()) === total);
}

try {
  await Promise.all([behaviour(), phone(), withoutScripts(), ...['', 'ja/'].flatMap((lang) => [decisions(1280, 800, 16, lang), decisions(920, 620, 16, lang), decisions(1680, 1050, 20, lang), decisions(390, 844, 16, lang), decisions(320, 640, 16, lang)]), ...[1280, 768, 701, 390, 320].flatMap((w) => ['light', 'dark'].map((c) => layout(w, c)))]);
} finally {
  await browser.close();
  stop();
}
console.log(failed ? `${failed} failed` : 'All browser checks passed');
process.exitCode = failed ? 1 : 0;

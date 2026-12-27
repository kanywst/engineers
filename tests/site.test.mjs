import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const dist = new URL('../dist/', import.meta.url);
const read = (path) => readFileSync(new URL(path, dist), 'utf8');
const ids = readdirSync(new URL('../src/content/people/', import.meta.url))
  .filter((f) => f.endsWith('.md') && !f.endsWith('.ja.md'))
  .map((f) => f.slice(0, -3));

const langs = {
  en: { dir: '', headings: ['What they decided', 'What they gave up', 'Where it helps today', 'Sources'] },
  ja: { dir: 'ja/', headings: ['何を決めたか', '何を捨てたか', '今の仕事のどこに効くか', '出典'] },
};

for (const [lang, { dir, headings }] of Object.entries(langs)) {
  test(`${lang}: the list links to every person`, () => {
    const html = read(`${dir}index.html`);
    assert.match(html, new RegExp(`<html lang="${lang}"`));
    for (const id of ids) assert.ok(html.includes(`href="/engineers/${dir}people/${id}/"`), id);
  });

  test(`${lang}: every person page has the four fixed headings in order`, () => {
    for (const id of ids) {
      const html = read(`${dir}people/${id}/index.html`);
      const found = [...html.matchAll(/<h2[^>]*>([^<]+)<\/h2>/g)].map((m) => m[1]).filter((h) => headings.includes(h));
      assert.deepEqual(found, headings, id);
      assert.match(html, /class="sources"[^>]*>\s*<li/, id);
    }
  });
}

test('every person has a drawing on the list and on their page', () => {
  const list = read('index.html').split('<article ').slice(1);
  for (const id of ids) {
    const drawn = existsSync(new URL(`../src/content/people/${id}.svg`, import.meta.url));
    assert.ok(drawn, `${id}.svg is missing`);
    assert.match(list.find((a) => a.startsWith(`id="${id}"`)), /<svg /, id);
    assert.match(read(`people/${id}/index.html`), /class="caption"[^>]*>[^<]/, id);
  }
});

test('every internal link and asset exists', () => {
  const pages = Object.values(langs).flatMap(({ dir }) => [`${dir}index.html`, ...ids.map((id) => `${dir}people/${id}/index.html`)]);
  for (const page of pages) {
    for (const [, url] of read(page).matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
      assert.ok(url.startsWith('/engineers/'), `${page}: ${url} is outside the base path`);
      const path = decodeURIComponent(url.slice('/engineers/'.length).split(/[?#]/)[0]);
      assert.ok(existsSync(new URL(path === '' || path.endsWith('/') ? `${path}index.html` : path, dist)), `${page}: ${url}`);
    }
  }
});

const front = (id, suffix, key) =>
  readFileSync(new URL(`../src/content/people/${id}${suffix}.md`, import.meta.url), 'utf8').match(new RegExp(`^${key}: (.+)$`, 'm'))?.[1];
// Quotes and entities differ between the source and the page, so compare without them.
const plain = (text) => text.replace(/&[^;]+;|["'“”‘’]/g, '');

for (const [lang, { dir }] of Object.entries(langs)) {
  const suffix = lang === 'ja' ? '.ja' : '';

  test(`${lang}: pages show the text of their own language`, () => {
    const list = plain(read(`${dir}index.html`));
    for (const id of ids) {
      const page = plain(read(`${dir}people/${id}/index.html`));
      for (const key of ['decision', 'gaveUp']) {
        const text = plain(front(id, suffix, key));
        assert.ok(page.includes(text), `${id}: ${key} is missing from the page`);
        assert.ok(list.includes(text), `${id}: ${key} is missing from the list`);
      }
    }
  });

  test(`${lang}: every photo is credited on the page and on the list`, () => {
    const credits = read(`${dir}index.html`).split('<footer')[1];
    for (const id of ids) {
      const page = front(id, '', '  page')?.replaceAll('"', '');
      if (!page) continue;
      const credit = read(`${dir}people/${id}/index.html`).split('class="credit"')[1] ?? '';
      assert.ok(credit.includes(`href="${page}"`), `${id}: no credit on the page`);
      assert.ok(credits.includes(`href="${page}"`), `${id}: no credit on the list`);
    }
  });

  test(`${lang}: search engines get the right address and translation`, () => {
    const site = 'https://kanywst.github.io/engineers/';
    for (const path of ['', ...ids.map((id) => `people/${id}/`)]) {
      const html = read(`${dir}${path}index.html`);
      assert.ok(html.includes(`rel="canonical" href="${site}${dir}${path}"`), path);
      assert.ok(html.includes(`hreflang="en" href="${site}${path}"`), path);
      assert.ok(html.includes(`hreflang="ja" href="${site}ja/${path}"`), path);
    }
  });

  test(`${lang}: the "today" section is one or two sentences`, () => {
    const sentences = new Intl.Segmenter(lang, { granularity: 'sentence' });
    for (const id of ids) {
      const text = readFileSync(new URL(`../src/content/people/${id}${suffix}.md`, import.meta.url), 'utf8').split('## ').at(-1);
      const body = text.slice(text.indexOf('\n')).trim();
      const found = [...sentences.segment(body)].map((s) => s.segment.trim());
      assert.ok(found.length >= 1 && found.length <= 2, `${id}${suffix}.md: one or two sentences allowed, found ${found.length}: ${JSON.stringify(found)}`);
    }
  });
}

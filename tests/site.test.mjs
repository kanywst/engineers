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
      const article = html.slice(html.indexOf('<article'), html.indexOf('</article>'));
      const found = [...article.matchAll(/<h2[^>]*>([^<]+)<\/h2>/g)].map((m) => m[1]);
      assert.deepEqual(found, headings, id);
      assert.match(html, /class="sources"[^>]*>\s*<li/, id);
    }
  });
}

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

test('every photo shows its author and license', () => {
  for (const id of ids) {
    const html = read(`people/${id}/index.html`);
    const hero = html.slice(html.indexOf('split hero'), html.indexOf('<article'));
    if (hero.includes('<img')) assert.match(html, /class="credit"[^>]*>\s*Photo: <a href="https:\/\/commons\.wikimedia\.org/, id);
  }
});

test('the "today" section is one or two sentences', () => {
  for (const id of ids) {
    for (const [suffix, end] of [['', /[.?!](?=\s|$)/g], ['.ja', /。(?!」)/g]]) {
      const text = readFileSync(new URL(`../src/content/people/${id}${suffix}.md`, import.meta.url), 'utf8').split('## ').at(-1);
      const count = text.match(end)?.length ?? 0;
      assert.ok(count >= 1 && count <= 2, `${id}${suffix}.md has ${count}`);
    }
  }
});

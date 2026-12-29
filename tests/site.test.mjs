import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const dist = new URL('../dist/', import.meta.url);
const read = (path) => readFileSync(new URL(path, dist), 'utf8');
const ids = readdirSync(new URL('../src/content/people/', import.meta.url))
  .filter((f) => f.endsWith('.md') && !f.endsWith('.ja.md'))
  .map((f) => f.slice(0, -3));

// Only the list itself: the decisions above it name the same people.
const people = (html) => html.match(/<ol class="people".*?<\/ol>/s)[0];
// Without the head, whose description repeats the decision.
const main = (html) => html.slice(html.indexOf('<main'));

const langs = {
  en: { dir: '', headings: ['What they decided', 'What they gave up', 'Where it helps today', 'Sources'] },
  ja: { dir: 'ja/', headings: ['何を決めたか', '何を捨てたか', '今の仕事のどこに効くか', '出典'] },
};

for (const [lang, { dir, headings }] of Object.entries(langs)) {
  test(`${lang}: the list links to every person`, () => {
    const html = read(`${dir}index.html`);
    assert.match(html, new RegExp(`<html lang="${lang}"`));
    const list = people(html);
    for (const id of ids) assert.ok(list.includes(`href="/engineers/${dir}people/${id}/"`), id);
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

test('every person is a decision to make, and their drawing has a caption', () => {
  const cases = read('index.html').split('<article ').slice(1);
  assert.equal(cases.length, ids.length);
  for (const id of ids) {
    const one = cases.find((c) => c.includes(`data-id="${id}"`));
    assert.equal([...one.matchAll(/data-took/g)].length, 1, `${id}: exactly one option is what they decided`);
    assert.match(one, /<img /, id);
    if (existsSync(new URL(`../src/content/people/${id}.svg`, import.meta.url))) {
      assert.match(read(`people/${id}/index.html`), /class="sketch"[^>]*>.*?<svg .*?<figcaption[^>]*>[^<]/s, id);
    }
  }
});

test('the answer is not always on the same side', () => {
  const first = [...read('index.html').matchAll(/class="doors"[^>]*>\s*<button[^>]*?(data-took)?[^>]*>/g)].filter((m) => m[0].includes('data-took')).length;
  assert.ok(first >= ids.length / 4 && first <= (ids.length * 3) / 4, `first in ${first} of ${ids.length}`);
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
    const html = read(`${dir}index.html`);
    const cases = plain(html);
    const list = plain(people(html));
    for (const id of ids) {
      const page = plain(main(read(`${dir}people/${id}/index.html`)));
      for (const key of ['decision', 'gaveUp', 'moment', 'refused', 'why']) {
        const text = plain(front(id, suffix, key));
        if (!['refused', 'why'].includes(key)) assert.ok(page.includes(text), `${id}: ${key} is missing from the page`);
        assert.ok(cases.includes(text), `${id}: ${key} is missing from the decisions`);
        if (key === 'decision') assert.ok(list.includes(text), `${id}: ${key} is missing from the list`);
      }
    }
  });

  test(`${lang}: every photo is credited on the page and on the list`, () => {
    const credits = read(`${dir}index.html`).split('<footer')[1];
    for (const id of ids) {
      const credit = read(`${dir}people/${id}/index.html`).split('class="credit"')[1] ?? '';
      for (const [, page] of readFileSync(new URL(`../src/content/people/${id}.md`, import.meta.url), 'utf8').matchAll(/^  page: "?([^"\n]+)/gm)) {
        assert.ok(credit.includes(`href="${page}"`), `${id}: no credit on the page for ${page}`);
        assert.ok(credits.includes(`href="${page}"`), `${id}: no credit on the list for ${page}`);
      }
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

import { getCollection, type CollectionEntry } from 'astro:content';
import { fold } from './fold';
import { headings, type Lang } from './i18n';

export interface Person {
  id: string;
  name: string;
  otherName: string;
  decision: string;
  gaveUp: string;
  moment: string;
  refused: string;
  why: string;
  objectCaption?: string;
  /** The SVG next to the text, ready to put in the page. */
  drawing?: string;
  figure?: string;
  timeline: { year: number; text: string }[];
  awards: { year: number; name: string }[];
  todo: string[];
  shared: CollectionEntry<'people'>['data'];
  entry: CollectionEntry<'people'> | CollectionEntry<'peopleJa'>;
  searchText: string;
}

// Drop <id>.svg next to <id>.md and it is picked up here.
const drawings = import.meta.glob<string>('../content/people/*.svg', { query: '?raw', import: 'default', eager: true });
const drawing = (id: string) => drawings[`../content/people/${id}.svg`]?.replace('<svg ', '<svg aria-hidden="true" preserveAspectRatio="xMinYMid" ');

function checkBody(file: string, entry: Person['entry'], lang: Lang) {
  const found = (entry.rendered?.metadata?.headings ?? []) as { depth: number; text: string }[];
  const expected = headings[lang].map((h) => `## ${h}`);
  if (found.map((h) => `${'#'.repeat(h.depth)} ${h.text}`).join('\n') !== expected.join('\n')) {
    throw new Error(`${file}: headings must be exactly "${expected.join('", "')}", in that order.`);
  }
  if (/<\/h2>\s*(<h2|$)/.test(entry.rendered!.html)) throw new Error(`${file}: a section has no text.`);
}

// Markdown bodies get curly quotes from Astro; frontmatter does not.
const curly = (text: string) =>
  text
    .replace(/(^|[\s(])"/g, '$1“')
    .replace(/"/g, '”')
    .replace(/(^|[\s(])'/g, '$1‘')
    .replace(/'/g, '’');

export async function getPeople(lang: Lang): Promise<Person[]> {
  const en = await getCollection('people');
  const ja = new Map((await getCollection('peopleJa')).map((e) => [e.id, e]));

  for (const id of ja.keys()) {
    if (!en.some((e) => e.id === id)) throw new Error(`${id}.ja.md has no ${id}.md next to it.`);
  }

  return en
    .sort((a, b) => (a.data.born ?? Infinity) - (b.data.born ?? Infinity) || a.id.localeCompare(b.id, 'en'))
    .map((e) => {
      const j = ja.get(e.id);
      if (!j) throw new Error(`${e.id}.md has no ${e.id}.ja.md next to it.`);
      checkBody(`${e.id}.md`, e, 'en');
      checkBody(`${e.id}.ja.md`, j, 'ja');
      for (const key of ['timeline', 'awards', 'todo'] as const) {
        if (e.data[key].length !== j.data[key].length) {
          throw new Error(`${e.id}: "${key}" has ${e.data[key].length} items in English and ${j.data[key].length} in Japanese.`);
        }
      }

      const pieces = [drawing(e.id), e.data.figure, j.data.figure].filter(Boolean).length;
      if (pieces !== 0 && pieces !== 3) {
        throw new Error(`${e.id}: a drawing needs ${e.id}.svg and a "figure" line in both languages.`);
      }

      const about = [e.data.object, e.data.objectCaption, j.data.objectCaption].filter(Boolean).length;
      if (about !== 0 && about !== 3) {
        throw new Error(`${e.id}: a photo of an object needs an "object" and an "objectCaption" line in both languages.`);
      }
      if (!about && !e.data.photo) throw new Error(`${e.id}: needs an "object" or a "photo" to show on the list.`);

      const d = e.data;
      const isJa = lang === 'ja';
      return {
        id: e.id,
        name: isJa ? d.nameJa : d.name,
        otherName: isJa ? d.name : d.nameJa,
        decision: isJa ? j.data.decision : curly(d.decision),
        gaveUp: isJa ? j.data.gaveUp : curly(d.gaveUp),
        moment: isJa ? j.data.moment : curly(d.moment),
        refused: isJa ? j.data.refused : curly(d.refused),
        why: isJa ? j.data.why : curly(d.why),
        objectCaption: isJa ? j.data.objectCaption : d.objectCaption && curly(d.objectCaption),
        drawing: drawing(e.id),
        figure: isJa ? j.data.figure : d.figure && curly(d.figure),
        timeline: d.timeline.map((t, i) => (isJa ? { year: t.year, text: j.data.timeline[i] } : { ...t, text: curly(t.text) })),
        awards: d.awards.map((a, i) => (isJa ? { year: a.year, name: j.data.awards[i] } : { ...a, name: curly(a.name) })),
        todo: isJa ? j.data.todo : d.todo.map(curly),
        shared: { ...d, sources: d.sources.map((s) => ({ ...s, title: curly(s.title) })) },
        entry: isJa ? j : e,
        searchText: [d.name, d.nameJa, d.decision, d.gaveUp, j.data.decision, j.data.gaveUp].map(fold).join(' '),
      };
    });
}

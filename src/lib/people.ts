import { getCollection, type CollectionEntry } from 'astro:content';
import { headings, type Lang } from './i18n';

export interface Person {
  id: string;
  name: string;
  otherName: string;
  decision: string;
  gaveUp: string;
  timeline: { year: number; text: string }[];
  awards: { year: number; name: string }[];
  todo: string[];
  shared: CollectionEntry<'people'>['data'];
  entry: CollectionEntry<'people'> | CollectionEntry<'peopleJa'>;
  searchText: string;
}

function checkBody(file: string, body: string | undefined, lang: Lang) {
  const found = [...(body ?? '').matchAll(/^#{1,6} +(.+?) *$/gm)].map((m) => m[1]);
  if (found.join('|') !== headings[lang].join('|')) {
    throw new Error(`${file}: headings must be exactly "${headings[lang].join('", "')}", in that order.`);
  }
}

export async function getPeople(lang: Lang): Promise<Person[]> {
  const en = await getCollection('people');
  const ja = new Map((await getCollection('peopleJa')).map((e) => [e.id, e]));

  for (const id of ja.keys()) {
    if (!en.some((e) => e.id === id)) throw new Error(`${id}.ja.md has no ${id}.md next to it.`);
  }

  return en
    .sort((a, b) => a.id.localeCompare(b.id, 'en'))
    .map((e) => {
      const j = ja.get(e.id);
      if (!j) throw new Error(`${e.id}.md has no ${e.id}.ja.md next to it.`);
      checkBody(`${e.id}.md`, e.body, 'en');
      checkBody(`${e.id}.ja.md`, j.body, 'ja');
      for (const key of ['timeline', 'awards', 'todo'] as const) {
        if (e.data[key].length !== j.data[key].length) {
          throw new Error(`${e.id}: "${key}" has ${e.data[key].length} items in English and ${j.data[key].length} in Japanese.`);
        }
      }

      const d = e.data;
      const isJa = lang === 'ja';
      return {
        id: e.id,
        name: isJa ? d.nameJa : d.name,
        otherName: isJa ? d.name : d.nameJa,
        decision: isJa ? j.data.decision : d.decision,
        gaveUp: isJa ? j.data.gaveUp : d.gaveUp,
        timeline: d.timeline.map((t, i) => (isJa ? { year: t.year, text: j.data.timeline[i] } : t)),
        awards: d.awards.map((a, i) => (isJa ? { year: a.year, name: j.data.awards[i] } : a)),
        todo: isJa ? j.data.todo : d.todo,
        shared: d,
        entry: isJa ? j : e,
        searchText: [d.name, d.nameJa, d.decision, d.gaveUp, j.data.decision, j.data.gaveUp].join(' ').normalize('NFKC').toLowerCase(),
      };
    });
}

export const initials = (name: string) =>
  name
    .split(' ')
    .map((w) => w[0])
    .join('');

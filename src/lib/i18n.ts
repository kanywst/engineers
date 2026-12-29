import labelsJa from '../data/labels.ja.json';

export type Lang = 'en' | 'ja';

export const headings: Record<Lang, [string, string, string]> = {
  en: ['What they decided', 'What they gave up', 'Where it helps today'],
  ja: ['何を決めたか', '何を捨てたか', '今の仕事のどこに効くか'],
};

const en = {
  site: 'Engineers',
  homeTitle: 'Engineers: what they decided, what they gave up',
  tagline: 'What they decided, what they gave up',
  skip: 'Skip to content',
  description: 'Look up engineers by what they decided and what they gave up for it.',
  chose: 'What they decided',
  gaveUp: 'What they gave up',
  cost: 'Gave up: {what}',
  search: 'Search by name or decision',
  field: 'Field',
  tag: 'Tags',
  allFields: 'All fields',
  allTags: 'All tags',
  count: '{n} of {total} people',
  everyone: '{total} people, by year of birth',
  ask: 'What do you do?',
  same: '{name} chose this too.',
  different: '{name} chose the other one.',
  read: 'Read the whole story',
  nextCase: 'Next decision',
  everyDecision: 'All the decisions',
  next: 'Next: {name}',
  none: 'No one matches. Try a shorter word, or clear the filters.',
  clear: 'Clear filters',
  dark: 'Dark mode',
  otherLang: '日本語',
  sources: 'Sources',
  secondaryOnly: 'This page rests on secondary sources only.',
  kind: { primary: 'Primary source', 'own-words': 'In their own words', secondary: 'Secondary source' },
  timeline: 'Timeline',
  awards: 'Awards',
  todo: 'Not confirmed yet',
  related: 'Others who faced a similar choice',
  shared: 'Shared tags: {tags}',
  fix: 'Correct this page on GitHub',
  photo: 'Portrait',
  objectPhoto: 'Photo',
  resized: 'resized',
  cutOut: 'resized, background removed',
  credits: 'Photo credits',
  all: 'All people',
  noDates: 'No source found for birth year',
  bornIn: 'born {y}',
  diedIn: 'died {y}',
};

const ja: typeof en = {
  site: 'Engineers',
  homeTitle: 'Engineers: 何を決め、何を捨てたか',
  tagline: '何を決め、何を捨てたか',
  skip: '本文へ移動',
  description: '何を決め、代わりに何を捨てたかでエンジニアを引けるサイト。',
  chose: '何を決めたか',
  gaveUp: '何を捨てたか',
  cost: '捨てたもの：{what}',
  search: '名前や判断で検索',
  field: '分野',
  tag: 'タグ',
  allFields: 'すべての分野',
  allTags: 'すべてのタグ',
  count: '{total}人中{n}人',
  everyone: '{total}人（生年順）',
  ask: 'あなたならどうする？',
  same: '{name}も、こちらを選んだ。',
  different: '{name}は、もう一方を選んだ。',
  read: '詳しく読む',
  nextCase: '次の決断へ',
  everyDecision: 'すべての決断',
  next: '次の人: {name}',
  none: '該当する人がいません。短い言葉で試すか、絞り込みを解除してください。',
  clear: '絞り込みを解除',
  dark: 'ダークモード',
  otherLang: 'English',
  sources: '出典',
  secondaryOnly: 'このページの出典は二次情報だけです。',
  kind: { primary: '原典', 'own-words': '本人の言葉', secondary: '二次情報' },
  timeline: '年表',
  awards: '受賞歴',
  todo: 'まだ確認できていないこと',
  related: '似た選択をした人',
  shared: '共通のタグ: {tags}',
  fix: 'このページを GitHub で直す',
  photo: '肖像',
  objectPhoto: '写真',
  resized: '縮小',
  cutOut: '縮小し、背景を削除',
  credits: '写真のクレジット',
  all: '全員の一覧',
  noDates: '生年の出典が見つからない',
  bornIn: '{y}年生まれ',
  diedIn: '{y}年没',
};

export const ui = { en, ja };

export const label = (lang: Lang, key: string) =>
  lang === 'ja' ? ((labelsJa as Record<string, string>)[key] ?? key) : key;

const root = import.meta.env.BASE_URL.replace(/\/$/, '');
export const link = (lang: Lang, path = '') => `${root}/${lang === 'ja' ? 'ja/' : ''}${path}`;

export function years(lang: Lang, { born, died }: { born?: number; died?: number }) {
  if (born && died) return `${born}–${died}`;
  if (born) return ui[lang].bornIn.replace('{y}', String(born));
  if (died) return ui[lang].diedIn.replace('{y}', String(died));
  return ui[lang].noDates;
}

// Makes the share cards (public/og/<lang>/<id>.jpg and site.jpg) and the home-screen icon
// by photographing the built pages, so the cards always look like the site.
//   npm run build && npm run og [-- <id>]
// Needs `npx playwright install chromium` once.
import { mkdirSync, readdirSync, readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { serve } from './serve.mjs';

const only = process.argv[2];
const ids = readdirSync('src/content/people')
  .filter((f) => f.endsWith('.md') && !f.endsWith('.ja.md'))
  .map((f) => f.slice(0, -3))
  .filter((id) => !only || id === only);
if (!ids.length) throw new Error(`No person called "${only}".`);

const card = `
  .bar, .trade, .page, .related, .foot, .wall, figcaption { display: none !important; }
  body { overflow: hidden; }
  .case, .lead { height: 630px; min-height: 0; max-height: none; grid-template-rows: 1fr auto; }
  .lead { grid-template-rows: 1fr; }
  :is(.case, .lead) .thing.whole { inset: 0; height: 100%; padding: 40px; }
  .ask, .lead header { padding: 40px 44px; }
  .doors button { min-height: 200px; }
`;

const { base, stop } = await serve();
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: 'light' });
  const shoot = async (url, path) => {
    await page.goto(base + url);
    await page.addStyleTag({ content: card });
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].filter((i) => i.loading !== 'lazy').map((i) => i.decode()));
    });
    await page.screenshot({ path, type: 'jpeg', quality: 82 });
  };
  for (const lang of ['en', 'ja']) {
    const dir = lang === 'ja' ? 'ja/' : '';
    mkdirSync(`public/og/${lang}`, { recursive: true });
    if (!only) await shoot(dir, `public/og/${lang}/site.jpg`);
    for (const id of ids) await shoot(`${dir}people/${id}/`, `public/og/${lang}/${id}.jpg`);
  }

  if (!only) {
    await page.setViewportSize({ width: 180, height: 180 });
    await page.setContent(`<body style="margin:0">${readFileSync('public/favicon.svg', 'utf8').replace('<svg ', '<svg width="180" height="180" style="display:block" ')}`);
    await page.screenshot({ path: 'public/apple-touch-icon.png' });
  }
} finally {
  await browser.close();
  stop();
}

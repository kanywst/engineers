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
  .bar, .page, .related, .foot, .caption, .more, .line ~ p, #count { display: none !important; }
  body { overflow: hidden; }
  .hero { padding: 40px 48px; max-width: none; }
  .hero .plate { height: 550px; gap: 28px 36px; }
  .hero .drawing { height: 100%; }
  .hero .label { font-size: 22px; }
  .hero .line { font-size: 34px; }
  .hero header p { font-size: 22px; }
  .browse { padding: 24px 48px 0; }
  .js .stage article { height: 606px; min-height: 0; }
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

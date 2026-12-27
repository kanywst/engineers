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
  .bar, .page, .related, .foot { display: none !important; }
  body { overflow: hidden; }
  .hero .row { --face: 400px; height: 630px; }
  .hero .face { width: 400px; height: 630px; aspect-ratio: auto; }
  .hero .chose, .hero .gave { padding: 40px 36px; }
  .hero h1 { font-size: 64px; }
  .hero .big { font-size: 35px; min-height: 0; }
  .hero .label, .hero .years { font-size: 23px; }
  .split > .heads p { font-size: 48px; }
  .split > .heads { height: 100px; }
  .split > .heads .count { font-size: 26px; font-weight: 750; }
`;

const { base, stop } = await serve();
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: 'light' });
  const shoot = async (url, path) => {
    await page.goto(base + url);
    await page.addStyleTag({ content: card });
    await page.evaluate(async () => {
      const count = document.querySelector('#count');
      if (count) count.textContent = 'Engineers';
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

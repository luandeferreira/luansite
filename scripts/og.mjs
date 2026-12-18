// Gera public/og.png (1200×630) a partir do topo do site. Uso (com o site servido em BASE):
//   BASE=http://localhost:4400 node scripts/og.mjs
// Requer o Playwright instalado globalmente (não é dependência do projeto).
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT ?? 'playwright');

const base = process.env.BASE ?? 'http://localhost:4400';
const browser = await chromium.launch({ executablePath: process.env.CHROME });
const page = await (await browser.newContext({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' })).newPage();
await page.goto(`${base}/pt/index.html`);
await page.evaluate(() => document.fonts.ready);
await page.addStyleTag({ content: '.scroll-hint,.nav,.hero .links,.marquee{display:none!important}.hero{min-height:630px!important;padding-block:0!important}' });
await page.screenshot({ path: new URL('../public/og.png', import.meta.url).pathname });
await browser.close();

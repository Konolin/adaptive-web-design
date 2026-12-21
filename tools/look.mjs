// Takes pictures of single parts of a page, to look at after a change.
// Usage: node look.mjs <site> <id> [id ...]      Example: node look.mjs hierarchy design voices
// The pictures go to submission/<site>/look/ at 320, 1024 (dark) and 1280 px.
import { mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';

const here = path.dirname(fileURLToPath(import.meta.url));
const [site, ...ids] = process.argv.slice(2);
if (!site || !ids.length) { console.log('Usage: node look.mjs <site> <id> [id ...]'); process.exit(1); }
const out = path.join(here, '..', 'submission', site, 'look');
await mkdir(out, { recursive: true });
const browser = await chromium.launch({ executablePath: ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe'].find(existsSync) });
await Promise.all([[320, 'light'], [1024, 'dark'], [1280, 'light']].map(async ([width, colorScheme]) => {
  const tab = await browser.newPage({ viewport: { width, height: 900 }, colorScheme, reducedMotion: 'reduce' });
  await tab.goto(pathToFileURL(path.join(here, '..', 'sites', site, 'index.html')).href);
  await tab.evaluate(async () => { for (const i of document.images) i.loading = 'eager'; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
  for (const id of ids) await tab.locator('#' + id).screenshot({ path: path.join(out, `${id}-${width}.png`) });
  console.log(`${width}px: page height ${await tab.evaluate(() => document.documentElement.scrollHeight)} px`);
}));
await browser.close();
console.log('Pictures are in ' + path.relative(process.cwd(), out));

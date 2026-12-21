// Checks one site folder and takes the four submission screenshots.
// Usage: node check.mjs <site> [part ...]
// Parts: valid, layout, links, lighthouse (default: all)
// Example: node check.mjs hierarchy lighthouse
import { createServer } from 'node:http';
import { readFile, mkdir, writeFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { execFile } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const here = path.dirname(fileURLToPath(import.meta.url));
const [site, ...only] = process.argv.slice(2);
if (!site) { console.log('Usage: node check.mjs <site> [valid|layout|links|lighthouse]'); process.exit(1); }
const root = path.join(here, '..', 'sites', site);
const out = path.join(here, '..', 'submission', site);
const browserPath = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe'].find(existsSync);
const want = (part) => only.length === 0 || only.includes(part);
const problems = [];
const report = (ok, text) => { console.log((ok ? 'ok    ' : 'FAIL  ') + text); if (!ok) problems.push(text); };

const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2' };
const server = createServer(async (req, res) => {
  let file = path.join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (file.endsWith(path.sep)) file += 'index.html';
  try {
    if (!path.resolve(file).startsWith(path.resolve(root))) throw new Error('outside');
    let body = await readFile(file);
    const ext = path.extname(file);
    const head = { 'content-type': types[ext] ?? 'application/octet-stream', 'cache-control': 'max-age=600' };
    if (['.html', '.css', '.js', '.svg'].includes(ext)) { body = gzipSync(body); head['content-encoding'] = 'gzip'; }
    res.writeHead(200, head).end(body);
  } catch { res.writeHead(404).end('not found'); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}/`;
const pages = (await readdir(root)).filter((f) => f.endsWith('.html'));
await mkdir(path.join(out, 'form'), { recursive: true }); // form: the four screenshots to upload
const run = (cmd, args, env) => new Promise((r) => execFile(cmd, args, { maxBuffer: 5e7, env: { ...process.env, ...env } },
  (error, stdout, stderr) => r({ code: error?.code ?? 0, stdout, text: stdout + stderr })));
// curl, because Node's own fetch does not get through some company networks
const curl = (args) => run('curl', ['-s', ...args]);

async function valid() {
  const jar = path.join(here, 'node_modules/vnu-jar/build/dist/vnu.jar');
  const css = (await readdir(path.join(root, 'css'))).filter((f) => f.endsWith('.css'));
  await Promise.all([
    run('java', ['-jar', jar, ...pages.map((p) => path.join(root, p))])
      .then((r) => report(r.code === 0 && !r.text.trim(), 'HTML valid (W3C checker, offline)' + (r.text.trim() ? '\n' + r.text : ''))),
    ...css.map(async (f) => {
      const r = await curl(['-m', '40', '-F', `file=@${path.join(root, 'css', f)};type=text/css`, '-F', 'profile=css3svg', '-F', 'output=json',
        'https://jigsaw.w3.org/css-validator/validator']);
      try {
        const v = JSON.parse(r.stdout).cssvalidation;
        report(v.validity, `CSS valid (W3C online): ${f}` + (v.errors ?? []).map((e) => `\n      line ${e.line}: ${e.message.trim()}`).join(''));
      } catch (e) { report(false, `CSS check did not run for ${f}: ${e.message}`); }
    })]);
}

const devices = [['smartphone', 320, 844], ['tablet', 768, 815], ['netbook', 1024, 812], ['desktop', 1600, 810]];
async function layout() {
  const browser = await chromium.launch({ executablePath: browserPath });
  const axe = await readFile(path.join(here, 'node_modules/axe-core/axe.min.js'), 'utf8');
  const open = async (options, page, action) => {
    const context = await browser.newContext(options);
    const tab = await context.newPage();
    const errors = [];
    tab.on('pageerror', (e) => errors.push(e.message));
    tab.on('response', (r) => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
    await tab.goto(base + page, { waitUntil: 'networkidle' });
    await action(tab, errors);
    await context.close();
  };
  const jobs = [];
  for (const page of pages) {
    for (const [name, width, height] of devices) for (const colorScheme of ['light', 'dark']) {
      jobs.push(open({ viewport: { width, height }, colorScheme }, page, async (tab, errors) => {
        const wide = await tab.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        report(wide <= 0, `${page} ${width}px ${colorScheme}: no sideways scrolling` + (wide > 0 ? ` (${wide}px too wide)` : ''));
        report(!errors.length, `${page} ${width}px ${colorScheme}: no errors` + errors.map((e) => '\n      ' + e).join(''));
        if (page === 'index.html' && colorScheme === 'light') await tab.screenshot({ path: path.join(out, 'form', `${name}-${width}.png`) });
        await tab.evaluate(async () => { for (const i of document.images) i.loading = 'eager'; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
        await tab.screenshot({ path: path.join(out, `full-${page.replace('.html', '')}-${width}-${colorScheme}.png`), fullPage: true });
        await tab.evaluate(axe);
        const found = await tab.evaluate(async () => (await window.axe.run()).violations.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`));
        report(!found.length, `${page} ${width}px ${colorScheme}: accessibility (axe)` + found.map((f) => '\n      ' + f).join(''));
      }));
    }
    jobs.push(open({ viewport: { width: 512, height: 384 }, deviceScaleFactor: 2 }, page, async (tab) => {
      const wide = await tab.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      report(wide <= 0, `${page} 1024px at 200% zoom: no sideways scrolling` + (wide > 0 ? ` (${wide}px too wide)` : ''));
    }));
    jobs.push(open({ viewport: { width: 320, height: 844 }, javaScriptEnabled: false }, page, async (tab) => {
      const text = await tab.locator('main').innerText();
      report(text.length > 500, `${page}: content is there without JavaScript (${text.length} characters)`);
    }));
  }
  await Promise.all(jobs);
  await browser.close();
}

async function structuredData() {
  for (const page of pages) {
    const blocks = [...(await readFile(path.join(root, page), 'utf8')).matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    let text = blocks.length ? '' : ' (none found)';
    for (const [, json] of blocks) try { if (!JSON.parse(json)['@type']) text = ' (no @type)'; } catch (e) { text = ` (${e.message})`; }
    report(!text, `${page}: structured data${text}`);
  }
}

async function links() {
  const found = new Set();
  for (const page of pages) {
    const html = await readFile(path.join(root, page), 'utf8');
    const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
    for (const [, url] of html.matchAll(/<a [^>]*href="([^"]+)"/g)) {
      if (url.startsWith('http')) found.add(url);
      else if (url.startsWith('#')) { if (!ids.has(url.slice(1))) report(false, `${page}: no target for ${url}`); }
      else if (!existsSync(path.join(root, url.split('#')[0]))) report(false, `${page}: missing file ${url}`);
    }
  }
  await Promise.all([...found].map(async (url) => {
    const r = await curl(['-L', '-m', '15', '-A', 'Mozilla/5.0 (link check)', '-o', process.platform === 'win32' ? 'NUL' : '/dev/null', '-w', '%{http_code}', url]);
    const status = Number(r.stdout);
    if (status >= 200 && status < 300) report(true, `link ${url}`);
    else if ([403, 406, 429, 503].includes(status)) console.log(`look  link refused the robot (${status}), open it by hand: ${url}`);
    else report(false, `link ${status || 'no answer'} ${url}`);
  }));
}

async function lighthouse() {
  const cli = path.join(here, 'node_modules/lighthouse/cli/index.js');
  // Lighthouse cannot always start Edge by itself, so we start the browser and pass on its port
  const port = 9300 + Math.floor(Math.random() * 500);
  const browser = await chromium.launch({ executablePath: browserPath, args: [`--remote-debugging-port=${port}`] });
  for (const page of pages) for (const mode of ['mobile', 'desktop']) { // one at a time: they would slow each other down
    const file = path.join(out, `lighthouse-${page.replace('.html', '')}-${mode}.json`);
    const r = await run(process.execPath, [cli, base + page, '--quiet', '--output=json', `--output-path=${file}`,
      `--port=${port}`, ...(mode === 'desktop' ? ['--preset=desktop'] : [])], { CHROME_PATH: browserPath });
    if (!existsSync(file)) { report(false, `Lighthouse did not run: ${r.text.slice(0, 400)}`); continue; }
    const l = JSON.parse(await readFile(file, 'utf8'));
    const scores = Object.values(l.categories).map((c) => `${c.title} ${Math.round(c.score * 100)}`);
    console.log(`info  Lighthouse ${mode}, ${page}: ${scores.join(', ')}`);
    for (const c of Object.values(l.categories)) if (c.id !== 'performance') for (const a of c.auditRefs) {
      const audit = l.audits[a.id];
      if (audit.score !== null && audit.score < 0.9 && a.weight > 0) console.log(`      ${c.title}: ${audit.title}`);
    }
    console.log(`      LCP ${l.audits['largest-contentful-paint'].displayValue}, CLS ${l.audits['cumulative-layout-shift'].displayValue}`);
  }
  await browser.close();
}

await Promise.all([want('valid') && valid(), want('valid') && structuredData(), want('layout') && layout(), want('links') && links()]);
if (want('lighthouse')) await lighthouse();
server.close();
console.log(problems.length ? `\n${problems.length} problem(s)` : '\nNo problems found');
process.exitCode = problems.length ? 1 : 0;

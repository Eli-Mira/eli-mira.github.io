/**
 * Browser test for the deployed static page's language toggle.
 *
 * The page GitHub Pages publishes is the plain index.html/main.js pair, so
 * this serves those files itself and drives them in a real browser. Set
 * REDLINE_PREVIEW_URL to run against an already running server instead
 * (for example scripts/serve-with-headers.mjs, which applies the policy).
 *
 * One scenario: EN -> AR (RTL, Arabic h1, persisted) -> reload -> EN (LTR).
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { chromium } from 'playwright';

const root = path.resolve(import.meta.dirname, '..');
const STORAGE_KEY = 'elimirabuilds.lang';
const ARABIC = /[\u0600-\u06FF]/;

const FILES = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/index.html': ['index.html', 'text/html; charset=utf-8'],
  '/styles.css': ['styles.css', 'text/css; charset=utf-8'],
  '/main.js': ['main.js', 'text/javascript; charset=utf-8'],
  '/favicon.svg': ['favicon.svg', 'image/svg+xml'],
};

let server = null;
let url = process.env.REDLINE_PREVIEW_URL;

if (!url) {
  server = http.createServer((request, response) => {
    const entry = FILES[new URL(request.url, 'http://127.0.0.1').pathname];
    if (!entry) {
      response.writeHead(404);
      response.end();
      return;
    }
    response.writeHead(200, { 'content-type': entry[1] });
    response.end(fs.readFileSync(path.join(root, entry[0])));
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  url = `http://127.0.0.1:${server.address().port}/`;
}

const browser = await chromium.launch({
  headless: true,
  ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}),
});

const result = { id: 'language-toggle-rtl-persistence', status: 'failed' };

try {
  const page = await browser.newPage();
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));

  const settled = () => page.waitForFunction(() => document.documentElement.classList.contains('js-ready'));
  const html = () => page.locator('html');

  await page.goto(url);
  await settled();
  assert.equal(await html().getAttribute('lang'), 'en');
  assert.equal(await html().getAttribute('dir'), 'ltr');

  // EN -> AR: the document flips to Arabic and RTL, the h1 is translated,
  // and the choice is written to localStorage.
  await page.locator('#lang-toggle').click();
  assert.equal(await html().getAttribute('lang'), 'ar');
  assert.equal(await html().getAttribute('dir'), 'rtl');
  const arabicHeading = await page.locator('h1').innerText();
  assert.match(arabicHeading, ARABIC, `The h1 is not Arabic: ${arabicHeading}`);
  assert.equal(await page.evaluate(key => localStorage.getItem(key), STORAGE_KEY), 'ar');

  // The choice survives a reload, both in the document and in the h1.
  await page.reload();
  await settled();
  assert.equal(await html().getAttribute('lang'), 'ar', 'The language did not survive a reload');
  assert.equal(await html().getAttribute('dir'), 'rtl');
  assert.match(await page.locator('h1').innerText(), ARABIC);

  // AR -> EN: back to English, LTR, and the stored value follows.
  await page.locator('#lang-toggle').click();
  assert.equal(await html().getAttribute('lang'), 'en');
  assert.equal(await html().getAttribute('dir'), 'ltr');
  assert.equal(await page.locator('h1').innerText(), 'We build software for real work.');
  assert.equal(await page.evaluate(key => localStorage.getItem(key), STORAGE_KEY), 'en');

  assert.deepEqual(pageErrors, []);
  result.status = 'passed';
} finally {
  await browser.close();
  server?.close();
  console.log(JSON.stringify({ url, browser: browser.version(), ...result }, null, 2));
}

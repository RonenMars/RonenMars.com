// Export the CV page to a single-page A4 PDF at public/Ronen_Mars_CV_frontend-upgraded.pdf.
// Usage: npm run cv:pdf (from the repo root). Fails if the result is not exactly 1 page.
//
// Served over vite preview rather than opened as file:// because Chrome blocks
// ES module + stylesheet loads from file:// origins (CORS), rendering a blank page.

import puppeteer from 'puppeteer-core';
import { preview } from 'vite';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const output = path.resolve(__dirname, '../../public/Ronen_Mars_CV_frontend-upgraded.pdf');

const CHROME_CANDIDATES = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
];

const executablePath = CHROME_CANDIDATES.find((p) => existsSync(p));
if (!executablePath) {
  console.error('No Chrome/Edge install found. Edit CHROME_CANDIDATES in export-pdf.mjs.');
  process.exit(1);
}

const server = await preview({ root: __dirname, preview: { port: 4173 } });
const browser = await puppeteer.launch({
  executablePath,
  headless: 'new',
  args: ['--disable-gpu', '--no-sandbox'],
});

try {
  const page = await browser.newPage();
  await page.goto(server.resolvedUrls.local[0], { waitUntil: 'networkidle0' });
  await page.emulateMediaType('print');
  await page.pdf({ path: output, printBackground: true, preferCSSPageSize: true });
} finally {
  await browser.close();
  await server.close();
}

const pages = (readFileSync(output).toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
if (pages !== 1) {
  console.error(`FAIL: ${output} is ${pages} pages, expected 1. Trim content or font sizes.`);
  process.exit(1);
}
console.log(`Wrote ${output} (1 page)`);

// Smoke tests for the static export. Run with `npm test` (builds first).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

// Vercel refuses to deploy Next.js versions with known advisories; 15.5.29 is the first clean 15.x.
test('Next.js is at or above the patched 15.5.29', () => {
  const [major, minor, patch] = require('next/package.json').version.split('.').map(Number);
  const atLeast = major > 15 || (major === 15 && (minor > 5 || (minor === 5 && patch >= 29)));
  assert.ok(atLeast, `next ${require('next/package.json').version} is below 15.5.29`);
});

const routes = [
  '', 'login', 'signup', 'otp', 'dashboard', 'hosting', 'domain', 'checkout',
  'invoices', 'privacymanager', 'privacy&policy', 'university', 'university/course-a',
  'university/course-b', 'university/course-c',
];

for (const route of routes) {
  test(`exports /${route}`, () => {
    const file = `out/${route ? route + '/' : ''}index.html`;
    assert.ok(existsSync(file), `${file} missing; run next build`);
    assert.match(readFileSync(file, 'utf8'), /<html/);
  });
}

// BRAND.md: official name and tagline in the page title; no stray brand names.
test('pages carry the GROUPE TAKATAK brand', () => {
  const html = readFileSync('out/index.html', 'utf8');
  assert.match(html, /<title>GROUPE TAKATAK — Digital Solutions\. Real Results\.<\/title>/);
  assert.doesNotMatch(html, /TACHYTECH/i);
});

test('email login submits through the form with native email validation', () => {
  const html = readFileSync('out/login/index.html', 'utf8');
  const forms = Array.from(html.matchAll(/<form\b[^>]*>([\s\S]*?)<\/form>/g), (match) => match[1]);
  const form = forms.find((body) => body.includes('type="email"'));
  assert.ok(form, 'missing login form');
  assert.match(form, /<input\b(?=[^>]*type="email")(?=[^>]*\brequired\b)[^>]*>/);
  assert.match(form, /<button\b[^>]*type="submit"/);
});

test('Vercel exports identify the source revision in the page', {
  skip: !process.env.VERCEL_GIT_COMMIT_SHA,
}, () => {
  const html = readFileSync('out/index.html', 'utf8');
  assert.ok(html.includes(process.env.VERCEL_GIT_COMMIT_SHA));
});

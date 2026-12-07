// Redirect plan for issue #7 (docs/SWITCHOVER_PLAN.md). Draft: merging is the owner's decision.
// Checks vercel.json only; the live behaviour is verified on the Vercel preview, route by route.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const { redirects = [], buildCommand } = JSON.parse(readFileSync('vercel.json', 'utf8'));

// Same list as tests/build.test.mjs: every exported route of the old site.
const routes = [
  '', 'login', 'signup', 'otp', 'dashboard', 'hosting', 'domain', 'checkout',
  'invoices', 'privacymanager', 'privacy&policy', 'university', 'university/course-a',
  'university/course-b', 'university/course-c',
];

// Minimal matcher for the patterns used here: "(/?)" optional slash, ":path*" and "(.*)" wildcards.
const toRegExp = (source) => new RegExp('^' + source
  .replace(/[.+^${}[\]\\|]/g, '\\$&')
  .replace('(\\.*)', '(.*)')
  .replace('/:path*', '(?:/.*)?')
  .replace('(/?)', '/?') + '$');
const firstMatch = (path) => redirects.find((rule) => toRegExp(rule.source).test(path));

test('build command still runs lint and tests', () => {
  assert.equal(buildCommand, 'npm run lint && npm test');
});

test('every rule goes to https://takatak.ca and is temporary (307) during the trial', () => {
  assert.ok(redirects.length > 0);
  for (const rule of redirects) {
    assert.ok(rule.destination.startsWith('https://takatak.ca/'), rule.source);
    assert.equal(rule.permanent, false, `${rule.source} must stay 307 until the owner moves to 308`);
  }
});

test('the catch-all rule is last', () => {
  assert.equal(redirects.at(-1).source, '/(.*)');
  assert.equal(redirects.filter((rule) => rule.source === '/(.*)').length, 1);
});

for (const route of routes) {
  for (const path of route ? [`/${route}`, `/${route}/`] : ['/']) {
    test(`${path} has exactly one first matching rule`, () => {
      assert.ok(firstMatch(path), `${path} is not redirected`);
    });
  }
}

test('specific mappings from docs/REDIRECT_MAP.md', () => {
  const expect = {
    '/hosting/': 'https://takatak.ca/hosting/',
    '/invoices/': 'https://takatak.ca/dashboard/invoices/',
    '/otp/': 'https://takatak.ca/login/',
    '/privacy&policy/': 'https://takatak.ca/privacy/',
    '/privacy%26policy/': 'https://takatak.ca/privacy/',
    '/privacymanager/': 'https://takatak.ca/privacy-manager/',
    '/university/course-b/': 'https://takatak.ca/',
  };
  for (const [path, destination] of Object.entries(expect)) {
    assert.equal(firstMatch(path)?.destination, destination, path);
  }
});

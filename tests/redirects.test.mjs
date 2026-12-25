// Redirect table for issue #7 (docs/REDIRECT_MAP.md), live since PR #8. Moving to 308 is the owner's decision.
// Checks vercel.json only; live behaviour must be verified on the Vercel preview, route by route.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const { redirects = [], buildCommand } = JSON.parse(readFileSync('vercel.json', 'utf8'));

// Routes still represented by the legacy static export. This list is not an approval
// to change the current redirect strategy or to retire the old site.
const routes = [
  '', 'login', 'signup', 'otp', 'dashboard', 'hosting', 'domain', 'checkout',
  'invoices', 'privacymanager', 'privacy&policy', 'privacy%26policy', 'university', 'university/course-a',
  'university/course-b', 'university/course-c', 'university/course-a/intro/part-1',
];

// Minimal case-sensitive matcher for the standard Vercel redirect patterns used here: "(/?)" optional slash, ":path*" and "(.*)" wildcards.
const toRegExp = (source) => new RegExp('^' + source
  .replace(/[.+^$${}[\\]\\\\|]/g, '\\$&')
  .replace('(\\\\.*)', '(.*)')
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


test('every redirect target is a fixed HTTPS URL on the exact primary origin', () => {
  for (const rule of redirects) {
    const destination = new URL(rule.destination);
    assert.equal(destination.protocol, 'https:', rule.source);
    assert.equal(destination.origin, 'https://takatak.ca', rule.source);
    assert.equal(destination.username, '', rule.source);
    assert.equal(destination.password, '', rule.source);
    assert.equal(destination.search, '', rule.source);
    assert.equal(destination.hash, '', rule.source);
  }
});

test('the catch-all rule is last and unique', () => {
  assert.equal(redirects.at(-1).source, '/(.*)');
  assert.equal(redirects.filter((rule) => rule.source === '/(.*)').length, 1);
});

// Lock the complete current documented mapping table, rather than allowing the catch-all to
// make a missing or misdirected specific rule look like a passing route.
const expectedMappings = [
  ['/hosting(/?)', 'https://takatak.ca/hosting/'],
  ['/domain(/?)', 'https://takatak.ca/domain/'],
  ['/checkout(/?)', 'https://takatak.ca/checkout/'],
  ['/login(/?)', 'https://takatak.ca/login/'],
  ['/signup(/?)', 'https://takatak.ca/signup/'],
  ['/otp(/?)', 'https://takatak.ca/login/'],
  ['/dashboard(/?)', 'https://takatak.ca/dashboard/'],
  ['/invoices(/?)', 'https://takatak.ca/dashboard/invoices/'],
  ['/privacy&policy(/?)', 'https://takatak.ca/privacy/'],
  ['/privacy%26policy(/?)', 'https://takatak.ca/privacy/'],
  ['/privacymanager(/?)', 'https://takatak.ca/privacy-manager/'],
  ['/university/:path*', 'https://takatak.ca/'],
];

test('redirect table contains only the documented specific rules in order before the catch-all', () => {
  const expectedSources = [...expectedMappings.map(([source]) => source), '/(.*)'];
  assert.deepEqual(redirects.map((rule) => rule.source), expectedSources);
});

test('every documented specific route has exactly one exact source rule and destination', () => {
  for (const [source, destination] of expectedMappings) {
    const matchingRules = redirects.filter((rule) => rule.source === source);
    assert.equal(matchingRules.length, 1, `${source} must occur exactly once`);
    assert.equal(matchingRules[0].destination, destination, source);
    assert.equal(matchingRules[0].permanent, false, source);
  }
});

for (const route of routes) {
  for (const path of route ? [`/${route}`, `/${route}/`] : ['/']) {
    test(`${path} has a matching redirect rule`, () => {
      assert.ok(firstMatch(path), `${path} is not redirected`);
    });
  }
}


test('standard redirect matching is case-sensitive; uppercase legacy paths use the catch-all', () => {
  const cases = [
    ['/LOGIN/', '/(.*)'],
    ['/HOSTING', '/(.*)'],
    ['/PRIVACY%26POLICY/', '/(.*)'],
    ['/UNIVERSITY/COURSE-A/INTRO/PART-1', '/(.*)'],
  ];
  for (const [path, source] of cases) {
    assert.equal(firstMatch(path)?.source, source, path);
  }
});

test('university wildcard covers the bare prefix and nested paths without a shadowed duplicate', () => {
  const universityRules = redirects.filter((rule) => rule.source.startsWith('/university'));
  assert.deepEqual(universityRules.map((rule) => rule.source), ['/university/:path*']);
  for (const path of ['/university', '/university/', '/university/course-a', '/university/course-a/intro/part-1']) {
    assert.equal(firstMatch(path)?.source, '/university/:path*', path);
  }
});

test('each non-root documented route is handled by its specific rule before the catch-all', () => {
  const routeToSource = [
    ['login', '/login(/?)'],
    ['signup', '/signup(/?)'],
    ['otp', '/otp(/?)'],
    ['dashboard', '/dashboard(/?)'],
    ['hosting', '/hosting(/?)'],
    ['domain', '/domain(/?)'],
    ['checkout', '/checkout(/?)'],
    ['invoices', '/invoices(/?)'],
    ['privacymanager', '/privacymanager(/?)'],
    ['privacy&policy', '/privacy&policy(/?)'],
    ['privacy%26policy', '/privacy%26policy(/?)'],
    ['university', '/university/:path*'],
    ['university/course-a', '/university/:path*'],
    ['university/course-b', '/university/:path*'],
    ['university/course-c', '/university/:path*'],
    ['university/course-a/intro/part-1', '/university/:path*'],
  ];
  for (const [route, source] of routeToSource) {
    for (const path of [`/${route}`, `/${route}/`]) {
      assert.equal(firstMatch(path)?.source, source, path);
    }
  }
});

test('root and unknown paths are handled only by the final catch-all', () => {
  for (const path of ['/', '/route-inexistante-test/', '/nested/unknown/path']) {
    assert.equal(firstMatch(path)?.source, '/(.*)', path);
  }
});

test('unapproved /transfert paths stay on the catch-all until the owner approves a destination', () => {
  for (const path of ['/transfert', '/transfert/']) {
    assert.equal(firstMatch(path)?.source, '/(.*)', path);
  }
});

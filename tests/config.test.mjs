// The backend host must be configured in one place (AppContext.js, via NEXT_PUBLIC_API_URL).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';

const files = (dir) => readdirSync(dir).flatMap((name) => {
  const path = join(dir, name);
  return statSync(path).isDirectory() ? files(path) : [path];
});

test('backend host appears only as the API_URL default', () => {
  const hits = files('src')
    .filter((f) => /\.(js|jsx)$/.test(f))
    .flatMap((f) => readFileSync(f, 'utf8').split('\n')
      .filter((line) => line.includes('takatak.onrender.com'))
      .map((line) => `${f}: ${line.trim()}`));
  assert.deepEqual(hits, [
    "src/app/context/AppContext.js: export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://takatak.onrender.com';",
  ]);
});

test('exported pages use the configured backend', () => {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://takatak.onrender.com';
  const chunks = files('out/_next/static/chunks').filter((f) => f.endsWith('.js'));
  assert.ok(chunks.some((f) => readFileSync(f, 'utf8').includes(apiUrl)),
    'configured API URL missing from the client bundle');
});

test('Next resolves the same PostCSS installation as the site', () => {
  const require = createRequire(import.meta.url);
  const fromNext = createRequire(require.resolve('next/package.json'));
  assert.equal(fromNext.resolve('postcss/package.json'), require.resolve('postcss/package.json'));
});

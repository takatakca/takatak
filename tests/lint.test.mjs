import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { ESLint } = require('eslint');

// ESLint 9 matches only .js/.mjs/.cjs unless the config says otherwise; most
// components here are .jsx, and they were once skipped without any warning.
test('lint covers .jsx components', async () => {
  const eslint = new ESLint();
  assert.equal(await eslint.isPathIgnored('src/app/login/page.jsx'), false);
  const config = await eslint.calculateConfigForFile('src/app/login/page.jsx');
  assert.ok(config && Object.keys(config.rules || {}).length > 0, 'no rules apply to .jsx files');
});

test('lint has no errors', async () => {
  const results = await new ESLint().lintFiles(['.']);
  const jsx = results.filter((r) => r.filePath.endsWith('.jsx')).length;
  assert.ok(jsx >= 30, `only ${jsx} .jsx files were linted`);
  const errors = results.flatMap((r) =>
    r.messages.filter((m) => m.severity === 2).map((m) => `${r.filePath}:${m.line} ${m.ruleId}`));
  assert.deepEqual(errors, []);
});

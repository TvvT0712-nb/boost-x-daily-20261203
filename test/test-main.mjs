// Tests for the boost-x-daily-20261203 entry (run: node test/test-main.mjs).
//
// 1. Determinism: main.ts run twice writes byte-identical output, exit 0.
// 2. Shape: POSTS.json is {"posts": [...]} with 1-4 distinct
//    https://x.com/TvvTI/status/<id> addresses.
// 3. Validation: main.ts exits non-zero on a bad list (empty list, a
//    non-X URL, two different handles, a duplicated post id).
//
// Test-only helper: uses child_process to run main.ts in temp dirs. The
// entry program itself (main.ts) uses no child_process, no network, no eval.

import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(fileURLToPath(import.meta.url), '..', '..');
const MAIN = join(ROOT, 'main.ts');

let failures = 0;
function check(name, ok, detail = '') {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ` — ${detail}` : ''}`);
  if (!ok) failures += 1;
}

function runMain(botDir, outDir) {
  try {
    execFileSync(process.execPath, [MAIN], {
      env: { ...process.env, MAKEFUN_BOT_DIR: botDir, MAKEFUN_OUTPUT_DIR: outDir },
      stdio: 'pipe',
    });
    return 0;
  } catch (err) {
    return err.status ?? 1;
  }
}

function withPosts(postsJson, fn) {
  const dir = mkdtempSync(join(tmpdir(), 'boost-test-'));
  try {
    writeFileSync(join(dir, 'POSTS.json'), postsJson);
    const out1 = join(dir, 'out1');
    const out2 = join(dir, 'out2');
    return fn(dir, out1, out2);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const GOOD = JSON.stringify({
  posts: [
    'https://x.com/TvvTI/status/2127815299768492175',
    'https://x.com/TvvTI/status/2127762996738888175',
    'https://x.com/TvvTI/status/2127714998575321542',
    'https://x.com/TvvTI/status/2127715391745183835',
  ],
});

// 1. Determinism on a good list.
withPosts(GOOD, (dir, out1, out2) => {
  const c1 = runMain(dir, out1);
  const c2 = runMain(dir, out2);
  check('main.ts exits 0 on a good list', c1 === 0 && c2 === 0, `codes ${c1}/${c2}`);
  const b1 = readFileSync(join(out1, 'POSTS.json'));
  const b2 = readFileSync(join(out2, 'POSTS.json'));
  check('two runs write byte-identical output', b1.equals(b2));
  check('output is a byte copy of the input', b1.toString('utf8') === GOOD);
});

// 2. Shape of the real POSTS.json in the repo (passes once the 4 posted
//    URLs are filled in; until then it reports the pending placeholder).
try {
  const parsed = JSON.parse(readFileSync(join(ROOT, 'POSTS.json'), 'utf8'));
  const posts = parsed.posts;
  const shapeOk =
    Array.isArray(posts) &&
    posts.length >= 1 &&
    posts.length <= 4 &&
    posts.every((p) => /^https:\/\/x\.com\/TvvTI\/status\/\d+$/.test(p)) &&
    new Set(posts).size === posts.length;
  check('repo POSTS.json: list form, 4 distinct x.com/TvvTI status URLs', shapeOk,
    Array.isArray(posts) ? `${posts.length} item(s)` : 'not a list');
} catch (err) {
  check('repo POSTS.json parses', false, err.message);
}

// 3. Validation rejects bad lists.
const badCases = [
  ['empty list', '{"posts":[]}'],
  ['non-X URL', '{"posts":["https://example.com/TvvTI/status/123"]}'],
  ['two handles', '{"posts":["https://x.com/TvvTI/status/111","https://x.com/Other/status/222"]}'],
  ['duplicated post', '{"posts":["https://x.com/TvvTI/status/111","https://x.com/TvvTI/status/111"]}'],
  ['object form, not list', '{"url":"https://x.com/TvvTI/status/111"}'],
];
for (const [name, json] of badCases) {
  withPosts(json, (dir, out1) => {
    mkdirSync(out1, { recursive: true });
    check(`main.ts rejects: ${name}`, runMain(dir, out1) !== 0);
  });
}

if (failures > 0) {
  console.error(`${failures} check(s) failed`);
  process.exit(1);
}
console.log('all checks passed');

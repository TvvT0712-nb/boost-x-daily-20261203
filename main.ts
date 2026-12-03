// boost-x-daily-20261203-0800 — "Boost make.fun's newest posts on X".
//
// The entry is four quote posts on X from the public account @TvvTI, each
// quoting a different @makefunai pool post and carrying make.fun / @makefunai
// plus one of the entry's play codes. Their addresses live in POSTS.json at
// this repository's root. This program's only job is to hand that list to
// the grader: it copies POSTS.json byte for byte into the output directory
// and exits 0. Nothing it writes is scored — the house reads POSTS.json from
// the repository and each post's reposts, quotes and likes from X itself
// (2 points per repost, 2 per quote, 1 per like, summed over the posts).
//
// Node 22, standard library only, no network, no environment-driven code:
// the two directory paths are the only inputs, and both come from the
// grader's own environment variables (MAKEFUN_BOT_DIR, MAKEFUN_OUTPUT_DIR).
//
// Local run (mirrors the grader):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// Run it twice: out/POSTS.json must be byte-identical both times.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// One post address, exactly as X shows it. Query strings and fragments are
// not part of a post's address, so they are not accepted here.
const POST_URL = /^https:\/\/(x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)$/;

const src = join(BOT_DIR, 'POSTS.json');
const dst = join(OUTPUT_DIR, 'POSTS.json');

try {
  mkdirSync(OUTPUT_DIR, { recursive: true });
} catch (err) {
  console.error(`cannot create ${OUTPUT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

try {
  copyFileSync(src, dst);
} catch (err) {
  console.error(`cannot copy POSTS.json from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

// Validate the copy we just wrote, so a broken list fails loudly here
// instead of silently reaching the grader. Prints nothing on success, so
// two runs still write identical bytes.
try {
  const parsed: unknown = JSON.parse(readFileSync(dst, 'utf8'));
  const posts: unknown = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
    throw new Error('POSTS.json must list 1 to 4 posts');
  }
  const seen = new Set<string>();
  let handle: string | null = null;
  for (const post of posts) {
    if (typeof post !== 'string') {
      throw new Error('every entry in POSTS.json must be a post address string');
    }
    const match = POST_URL.exec(post);
    if (match === null) {
      throw new Error(`not a valid X post address: ${post}`);
    }
    if (handle === null) {
      handle = match[2];
    } else if (match[2] !== handle) {
      throw new Error('all posts must come from the same X account');
    }
    if (seen.has(match[3])) {
      throw new Error(`post listed twice: ${post}`);
    }
    seen.add(match[3]);
  }
} catch (err) {
  console.error(`POSTS.json failed validation: ${(err as Error).message}`);
  process.exit(1);
}

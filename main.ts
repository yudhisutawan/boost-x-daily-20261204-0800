// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261204-0800). Node 22, standard library only.
//
// What the bounty scores is not this program but the four X posts it lists:
// up to four quote posts from one public X account, each answering a
// different one of @makefunai's newest posts, each carrying make.fun (or the
// @makefunai tag) and one of the entrant's play codes. The house reads the
// post addresses from POSTS.json in this repository and each post's reposts,
// quotes and likes from X itself. This program's only job is to show the
// list is well formed and to hand an exact copy of it to the output
// directory, exiting 0. It uses no network and no secrets, so its two runs
// in the grader always write the same bytes.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// In the grader these point at /bot and /output; locally the caller sets
// them to the repository root and a scratch directory.
function envDir(name: string, fallback: string): string {
  const value = process.env[name];
  return value === undefined || value === '' ? fallback : value;
}

const botDir = envDir('MAKEFUN_BOT_DIR', '/bot');
const outDir = envDir('MAKEFUN_OUTPUT_DIR', '/output');

const POSTS_FILE = 'POSTS.json';
const source = join(botDir, POSTS_FILE);

// An address exactly as X shows it for a post:
// https://x.com/<handle>/status/<digits> (twitter.com, www. and mobile
// variants read the same). A "TODO: ..." line is not an address: it marks a
// slot whose post has not been published yet, and the list must hold real
// addresses before the entry is submitted.
function looksLikePostAddress(value: string): boolean {
  return /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/[0-9]+$/.test(value);
}

function fail(message: string): never {
  console.error(`${POSTS_FILE}: ${message}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(source, 'utf8');
} catch (err) {
  fail(`cannot be read (${(err as Error).message})`);
}

let data: unknown;
try {
  data = JSON.parse(raw);
} catch (err) {
  fail(`not valid JSON (${(err as Error).message})`);
}

if (typeof data !== 'object' || data === null || !Array.isArray((data as { posts?: unknown }).posts)) {
  fail('must be an object of the form {"posts": [...]}');
}

const posts = (data as { posts: unknown[] }).posts;
if (posts.length < 1 || posts.length > 4) {
  fail(`must name 1 to 4 posts, got ${posts.length}`);
}

const seen = new Set<string>();
for (const entry of posts) {
  if (typeof entry !== 'string' || entry === '') {
    fail('every entry must be a non-empty string');
  }
  if (!looksLikePostAddress(entry) && !entry.startsWith('TODO:')) {
    fail(`entry is neither a post address nor a TODO: placeholder: ${entry}`);
  }
  if (looksLikePostAddress(entry)) {
    if (seen.has(entry)) {
      fail(`the same post address appears twice: ${entry}`);
    }
    seen.add(entry);
  }
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, POSTS_FILE);
writeFileSync(target, raw, 'utf8');

// Read the copy back and confirm it is byte for byte the list we were
// given, so a silent short write can never pass as a good run.
if (readFileSync(target, 'utf8') !== raw) {
  fail('copy to the output directory does not match the original');
}

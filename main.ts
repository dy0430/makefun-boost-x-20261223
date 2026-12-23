/**
 * make.fun X-boost bot — main.ts (Node 22, standard library only)
 *
 * Reads POSTS.json from MAKEFUN_BOT_DIR, validates it, and copies the
 * exact original bytes to MAKEFUN_OUTPUT_DIR/POSTS.json.
 *
 * Environment variables:
 *   MAKEFUN_BOT_DIR  source directory (default: process.cwd())
 *   MAKEFUN_OUTPUT_DIR  output directory (default: "/output")
 *
 * Usage:
 *   MAKEFUN_BOT_DIR=/path/to/source \
 *   MAKEFUN_OUTPUT_DIR=/path/to/output \
 *   node main.js POSTS.json
 */

"use strict";

// Resolve source directory: env var or current directory
const SOURCE_DIR = process.env.MAKEFUN_BOT_DIR || process.cwd();
// Resolve output directory: env var or default "/output"
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Entrypoint
;(async () => {
  // Allow override via positional argument: node main.js <POSTS.json>
  const args = process.argv.slice(2);
  const postsPath = args[0] || "POSTS.json";
  const srcFile = `${SOURCE_DIR}/${postsPath}`;

  // Read the raw bytes from source
  let raw;
  try {
    const fs = require("node:fs");
    raw = fs.readFileSync(srcFile);
  } catch (_) {
    console.error(`Error: cannot read "${srcFile}" from MAKEFUN_BOT_DIR="${SOURCE_DIR}"`);
    process.exit(1);
  }

  // Parse JSON and validate structure
  let postsJson;
  try {
    postsJson = JSON.parse(raw.toString());
    if (!Array.isArray(postsJson.posts)) {
      console.error('Error: POSTS.json must have a "posts" array');
      process.exit(1);
    }
    if (postsJson.posts.length < 1 || postsJson.posts.length > 4) {
      console.error(`Error: POSTS.json "posts" array must have between 1 and 4 entries (got ${postsJson.posts.length})`);
      process.exit(1);
    }
    // Validate each entry is a string
    for (const entry of postsJson.posts) {
      if (typeof entry !== "string") {
        console.error('Error: every entry in "posts" must be a string');
        process.exit(1);
      }
    }

    // Validate each post is an https URL on x.com whose path contains /status/ followed by digits
        const seen = new Set();
        for (const post of postsJson.posts) {
          if (!post.startsWith("https://x.com/")) {
            console.error(`Error: each post must be an https URL on x.com: "${post}"`);
            process.exit(1);
          }
          const afterDomain = post.slice("https://x.com/".length);
          const statusIndex = afterDomain.indexOf("/status/");
          if (statusIndex === -1) {
            console.error(`Error: each post must contain /status/ in path: "${post}"`);
            process.exit(1);
          }
          const afterStatus = afterDomain.slice(statusIndex + "/status/".length);
          if (!/^\d+$/.test(afterStatus)) {
            console.error(`Error: /status/ must be followed by digits: "${post}"`);
            process.exit(1);
          }
          if (seen.has(post)) {
            console.error(`Error: duplicate post URL: "${post}"`);
            process.exit(1);
          }
          seen.add(post);
        }
  } catch (_) {
    console.error('Error: POSTS.json is not valid JSON');
    process.exit(1);
  }

  // Create output directory recursively if needed
  try {
    const fs = require("node:fs");
    require("node:fs").mkdirSync(OUTPUT_DIR, { recursive: true });
  } catch (_) {
    console.error(`Error: cannot create output directory "${OUTPUT_DIR}"`);
    process.exit(1);
  }

  // Write the exact original bytes to output (idempotent — running twice writes identical bytes)
  const outFile = `${OUTPUT_DIR}/POSTS.json`;
  try {
    const fs = require("node:fs");
    fs.writeFileSync(outFile, raw);
  } catch (_) {
    console.error(`Error: cannot write to "${outFile}"`);
    process.exit(1);
  }

  // Print how many posts were copied
  const count = (postsJson.posts || []).length;
  console.log(`Copied ${count} post(s) from ${postsPath} to ${OUTPUT_DIR}/POSTS.json`);
})();
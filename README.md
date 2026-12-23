[![make.fun](https://make.fun/badge/boost-x-daily-20261222-2000.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000)
![rank](https://make.fun/badge/boost-x-daily-20261222-2000/dy0430/makefun-boost-x-20261223/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261222-2000/dy0430/makefun-boost-x-20261223/reward.svg)

make.fun Boost X-boost Entry

This repository is an entry in the make.fun bounty "Boost make.fun's newest posts on X". The goal of this bounty is to surface the newest and most interesting posts on X (Twitter), and this entry contributes a curated list of four X posts for evaluation.

POSTS.json holds the entry's four post URLs, stored as a JSON array of strings under the key "posts". Each URL is an X post status link pointing to a specific post by lluckyudy. The program main.ts copies the exact original bytes of POSTS.json from the source directory to the output directory, ensuring idempotent, byte-for-byte identical output across repeated runs.

**Entry notes**
- The four listed posts are the complete entry for this bounty.
- The program makes no network requests — it only reads and copies local files.
- The program is deterministic: running it multiple times on the same input produces identical output.

To run locally with Node 22:

  MAKEFUN_BOT_DIR=/path/to/source \
  MAKEFUN_OUTPUT_DIR=/path/to/output \
  node main.js POSTS.json

MAKEFUN_BOT_DIR defaults to the current directory and MAKEFUN_OUTPUT_DIR defaults to "/output". The program reads POSTS.json from MAKEFUN_BOT_DIR, validates that it contains a "posts" array with 1–4 https URLs on x.com whose paths contain /status/ followed by digits (and rejects duplicates), creates the output directory if needed, writes the exact original POSTS.json bytes to MAKEFUN_OUTPUT_DIR/POSTS.json, and prints the count of posts copied.

**Entry notes**
- The four listed posts are the complete entry for this bounty.
- The program makes no network requests — it only reads and copies local files.
- The program is deterministic: running it multiple times on the same input produces identical output.
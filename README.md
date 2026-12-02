# The Houseplant's Complaint, One Line

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/c/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![Node](https://img.shields.io/badge/node-%3E%3D22.18-brightgreen)](https://nodejs.org)

Entry for the [make.fun](https://make.fun/c/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb) bounty **"The Houseplant's Complaint, One Line"** — one text message a houseplant sends its owner after a week without water.

## The line

> A week without water and my soil just filed for divorce. The cactus is my lawyer.

16 words, 81 characters, one line.

## How it works

`main.ts` writes the line to `/output/entry.txt`. Nothing else: no network, no input, no randomness — every run produces the exact same bytes.

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18 or later (the grader runs Node 22.23.4).

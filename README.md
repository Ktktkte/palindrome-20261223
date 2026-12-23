# Longest Palindromic Substring

[![make.fun · u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/Ktktkte/palindrome-20261223/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/Ktktkte/palindrome-20261223/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

Node 22 entry for the make.fun bounty
[u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95):
for each input line, write the length of its longest palindromic substring.

## How it works

`main.ts` reads the only `.in` file in `/input` (override with
`MAKEFUN_INPUT_DIR`) and writes `/output/<id>.out` (override with
`MAKEFUN_OUTPUT_DIR`), one decimal integer per input line, in order.
Characters are compared exactly as bytes: case, spaces and punctuation all
count, nothing is trimmed or folded. An empty line answers `0`.

The algorithm is Manacher's algorithm with odd (`d1`) and even (`d2`) radii
computed directly on the line bytes — no sentinel or marker characters are
inserted, so lines containing `^`, `$`, `#` or any other printable ASCII are
handled correctly. It runs in O(n) time per line with reused scratch buffers,
so 5,000-character lines and 20,000-line files finish far inside the limit.

## Run

```sh
MAKEFUN_INPUT_DIR=/path/to/input MAKEFUN_OUTPUT_DIR=/path/to/output node main.ts
```

Built-in Node modules only; no dependencies.

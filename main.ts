// Longest palindromic substring length per line.
// Input: the only file in /input (or MAKEFUN_INPUT_DIR), lines LF-terminated,
// printable ASCII compared exactly (case, spaces, punctuation all count).
// Output: /output/<same-id>.out (or MAKEFUN_OUTPUT_DIR), one integer per line.
// Algorithm: Manacher d1/d2 radii computed directly on the line bytes.
// No sentinel/marker characters are inserted, so lines containing ^ $ #
// (or any other printable character) are handled correctly. O(n) per line.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Longest palindromic substring length of buf[start .. start+len).
// d1[i] = number of odd palindromes centred at i (radius count),
// so the longest odd palindrome at i has length 2*d1[i]-1.
// d2[i] = number of even palindromes centred between i-1 and i,
// so the longest even palindrome there has length 2*d2[i].
// Scratch radii buffers, grown once to the longest line seen and reused
// for every line (up to 20,000 lines), avoiding per-line allocation.
let scratch1 = new Int32Array(0);
let scratch2 = new Int32Array(0);

function longestPalindrome(buf: Buffer, start: number, len: number): number {
  if (len === 0) return 0;
  if (len === 1) return 1;
  if (scratch1.length < len) {
    scratch1 = new Int32Array(len);
    scratch2 = new Int32Array(len);
  }
  const d1 = scratch1;
  let best = 1;
  let l = 0;
  let r = -1;
  for (let i = 0; i < len; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (
      i - k >= 0 &&
      i + k < len &&
      buf[start + i - k] === buf[start + i + k]
    ) {
      k++;
    }
    d1[i] = k;
    if (2 * k - 1 > best) best = 2 * k - 1;
    if (i + k - 1 > r) {
      l = i - k + 1;
      r = i + k - 1;
    }
  }
  // A whole-line odd palindrome cannot be beaten; skip the even pass.
  if (best === len) return best;
  const d2 = scratch2;
  l = 0;
  r = -1;
  for (let i = 0; i < len; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (
      i - k - 1 >= 0 &&
      i + k < len &&
      buf[start + i - k - 1] === buf[start + i + k]
    ) {
      k++;
    }
    d2[i] = k;
    if (2 * k > best) best = 2 * k;
    if (i + k - 1 > r) {
      l = i - k;
      r = i + k - 1;
    }
  }
  return best;
}

function main(): void {
  const files = readdirSync(inputDir).filter((f) => f.endsWith(".in")).sort();
  if (files.length === 0) return;
  const name = files[0];
  const data = readFileSync(join(inputDir, name));
  const answers: string[] = [];
  // Split on LF bytes. Every line is LF-terminated, including the last,
  // so a trailing LF does not start a new line; empty lines are lines.
  // An empty file (outside the spec) produces no answers.
  let lineStart = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] === 10) {
      answers.push(String(longestPalindrome(data, lineStart, i - lineStart)));
      lineStart = i + 1;
    }
  }
  // If the file somehow lacks a final LF, treat the tail as a last line.
  if (lineStart < data.length) {
    answers.push(
      String(longestPalindrome(data, lineStart, data.length - lineStart)),
    );
  }
  mkdirSync(outputDir, { recursive: true });
  const outName = name.slice(0, -3) + ".out";
  writeFileSync(
    join(outputDir, outName),
    answers.length ? answers.join("\n") + "\n" : "",
  );
}

main();

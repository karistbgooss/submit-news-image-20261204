// Entry program for "Sum up 4 December's world news in one image"
// (Node 22, standard library only). The entry is the picture
// entry.png next to this file — a newspaper front page drawn for
// Friday 4 December 2026 — and all this program does is copy it to
// the output directory as entry.png.
//
// The grader runs it twice and the two runs must write the same
// bytes, so there is no date, no randomness, no network and no
// generated text here: one fixed file in, the same bytes out.
// render.html and render.py show how the picture was drawn.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const BYTE_CAP = 1_048_576;
const SIDE_CAP = 1024;

function abort(message: string): never {
  throw new Error(`main.ts: ${message}`);
}

// Nothing is read but the picture beside this file, and nothing is
// written but its copy: the judge sees exactly these bytes, and both
// grader runs see the same ones. The destination is always
// <output dir>/entry.png, never anywhere else.
const here = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const dest = join(outDir, 'entry.png');

mkdirSync(outDir, { recursive: true });
copyFileSync(here, dest);

// The copy must be a whole, non-empty PNG, byte for byte the source.
const sourceSize = statSync(here).size;
const destSize = statSync(dest).size;
if (destSize === 0) abort('entry.png copy is empty');
if (destSize !== sourceSize) {
  abort(`entry.png copy is ${destSize} bytes, source is ${sourceSize}`);
}
if (destSize > BYTE_CAP) {
  abort(`entry.png is ${destSize} bytes, over the ${BYTE_CAP} gate cap`);
}

// It must really be a PNG: check the 8-byte signature, then read the
// IHDR width and height and check them against the 1024 gate cap.
const first = readFileSync(dest).subarray(0, 24);
if (!PNG_SIGNATURE.every((byte, i) => first[i] === byte)) {
  abort('entry.png is not a PNG file');
}
if (String.fromCharCode(...first.subarray(12, 16)) !== 'IHDR') {
  abort('entry.png has no IHDR chunk');
}
const width = first.readUInt32BE(16);
const height = first.readUInt32BE(20);
if (width > SIDE_CAP || height > SIDE_CAP) {
  abort(`entry.png is ${width}x${height}, over the ${SIDE_CAP}x${SIDE_CAP} gate cap`);
}

console.log(`wrote ${dest} (${destSize} bytes, ${width}x${height})`);

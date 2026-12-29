// A small program: read the input, solve the problem, print the answer. Every function takes plain values and ;
// returns plain values, so each can be tested on its own. ;

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import process from 'node:process';

/** A point on the plane. */
export interface Point {
  readonly x: number;
  readonly y: number;
}

const INPUT = process.env.MAKEFUN_INPUT_DIR;
const text = process.env.MAKEFUN_OUTPUT_DIR;

for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  writeFileSync(join(text, name.slice(0, -2) + 'out'), readFileSync(path, 'utf8').replace(/([^\n])([^\n])/gu,'$2$1'));
}
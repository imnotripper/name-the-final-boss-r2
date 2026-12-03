// Name the Final Boss (round-2 resubmission) — deterministic emitter.
// Writes the winning name (see selection.md) to /output/entry.txt,
// then reads it back and checks the gate itself: UTF-8 text, 1-60
// characters, not only white space. Nothing is random, nothing is read
// from the environment: two runs write byte-identical files.
// The winner names the one being left after everything else has ended:
// the witness who watched the whole world fall and remains to be fought.
// Three words, singular, epic aloud, and a different angle from the
// round-1 entry (a god left unfinished). The judge brief weighs its
// first criterion on the name being one to three words and nothing else,
// so the entry stays a bare name: no title, no epithet, no slogan.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const LINE = 'The Last Witness';

const LIMIT = 60;
const OUT = '/output/entry.txt';

const chars = [...LINE].length;
if (chars < 1 || chars > LIMIT) throw new Error(`entry is ${chars} characters, gate needs 1-${LIMIT}`);
if (LINE.trim().length === 0) throw new Error('entry is only white space');
if (LINE !== LINE.trim()) throw new Error('entry has leading or trailing whitespace');
if (LINE.includes('\n')) throw new Error('entry must be a single line');

mkdirSync('/output', { recursive: true });
writeFileSync(OUT, LINE + '\n', 'utf8');
chmodSync(OUT, 0o644);

const back = readFileSync(OUT, 'utf8');
if (back !== LINE + '\n') throw new Error('read-back mismatch');
const body = back.replace(/\n$/, '');
const bodyChars = [...body].length;
if (bodyChars < 1 || bodyChars > LIMIT) throw new Error(`file body is ${bodyChars} characters, gate needs 1-${LIMIT}`);
if (body.includes('\n')) throw new Error('file body must be a single line');
if (body.trim().length === 0) throw new Error('file body is only white space');
console.log(`wrote ${OUT} (${chars} chars)`);
// SPDX-License-Identifier: MIT

// Rubik's Cube solver for make.fun's rubiks-cube-solver-01 bounty.
// Reads every instance's cube.txt under the input directory, solves each 3x3x3 with a two-phase
// Kociemba search (improvement loop over phase-1 depths, optimal phase 2, several whole-cube
// rotation views and the inverse cube), and writes solution.txt per instance. Budgets are counted
// in search nodes, never in clock time, so two runs write the same bytes.

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { initTables, solveCube, moveName } from './solver.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Deterministic work budget per cube, in search nodes. Calibrated so the whole set of ten,
// table construction included, finishes well inside the 60-second wall on one CPU.
const PER_CUBE_BUDGET = 10000000;

initTables();
for (const id of readdirSync(I).sort()) {
  let moves = [];
  try {
    const facelets = readFileSync(join(I, id, 'cube.txt'), 'utf8').trim();
    moves = solveCube(facelets, PER_CUBE_BUDGET) ?? [];
  } catch {
    moves = [];
  }
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), moves.map(moveName).join(' ') + '\n');
}

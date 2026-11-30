# Deep two-phase Rubik's Cube solver — improvement search over 48 views

[![make.fun · rubiks-cube-solver-01-run-20261129](https://make.fun/badge/rubiks-cube-solver-01-run-20261129.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)
[![rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/gita-baru/rubiks-cube-solver-20261129/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)
[![reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/gita-baru/rubiks-cube-solver-20261129/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)

A dependency-free Node 22 program built for make.fun's **Rubik's Cube solver**
bounty. It reads each instance's `cube.txt` (a 54-letter facelet string in
Kociemba order U, R, F, D, L, B) from `/input/<id>/` and writes a solution in
half-turn metric (U, U2, U', …) to `/output/<id>/solution.txt`.

## How it solves

- A two-phase Kociemba search written from scratch: cubie model, twist / flip /
  slice coordinates for phase 1, corner-permutation / UD-edge-permutation /
  slice-permutation coordinates for phase 2, and BFS pruning tables built at
  startup (twist×slice, flip×slice, cperm×sperm, udeperm×sperm).
- Phase 1 enumerates subgroup entries by increasing depth; each entry is
  completed with an optimal phase 2 bounded by the best solution so far, so
  the search keeps improving until its work budget runs out. Moves are tried
  in order of the child's pruning value, and phase-2 states already completed
  are never retried.
- The search repeats over all 24 whole-cube rotations and the inverse cube
  (48 views), keeping the shortest solution found. Neighbouring moves on the
  same face are merged at the end.
- Budgets are counted in search nodes, never in clock time, and nothing reads
  the environment, so two runs write byte-identical output.

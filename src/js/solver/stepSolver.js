/**
 * stepSolver.js — Generator-based step-by-step solver for animation.
 * Each yield provides a snapshot of the board and the action type.
 */
import { STEP_TYPES } from '../utils/constants.js';

export function* stepSolverGenerator(n) {
  const board = Array.from({ length: n }, () => Array(n).fill('#'));
  const solutions = [];
  const cols = new Set();
  const diag1 = new Set();
  const diag2 = new Set();

  function snapshot() {
    return board.map(r => [...r]);
  }

  function* backtrack(row) {
    if (row === n) {
      solutions.push(board.map(r => r.join('')));
      yield {
        board: snapshot(),
        row: -1, col: -1,
        type: STEP_TYPES.SOLUTION,
        solutions: [...solutions],
        solutionCount: solutions.length
      };
      return;
    }

    for (let col = 0; col < n; col++) {
      if (cols.has(col) || diag1.has(row - col) || diag2.has(row + col)) {
        // Conflict — yield briefly to show it was tried
        yield {
          board: snapshot(),
          row, col,
          type: STEP_TYPES.CONFLICT,
          solutions: [...solutions],
          solutionCount: solutions.length
        };
        continue;
      }

      // Place queen
      board[row][col] = 'Q';
      cols.add(col); diag1.add(row - col); diag2.add(row + col);
      yield {
        board: snapshot(),
        row, col,
        type: STEP_TYPES.PLACE,
        solutions: [...solutions],
        solutionCount: solutions.length
      };

      yield* backtrack(row + 1);

      // Remove queen (backtrack)
      board[row][col] = '#';
      cols.delete(col); diag1.delete(row - col); diag2.delete(row + col);
      yield {
        board: snapshot(),
        row, col,
        type: STEP_TYPES.REMOVE,
        solutions: [...solutions],
        solutionCount: solutions.length
      };
    }
  }

  yield* backtrack(0);

  yield {
    board: snapshot(),
    row: -1, col: -1,
    type: STEP_TYPES.DONE,
    solutions: [...solutions],
    solutionCount: solutions.length
  };
}

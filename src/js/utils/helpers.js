/**
 * helpers.js — Utility functions for board formatting and DOM helpers
 */

/** Convert 2D board array to array of strings (Q/#) */
export function boardToStrings(board) {
  return board.map(row => row.join(''));
}

/** Format a solution for display: ["#Q##", "###Q", ...] */
export function formatSolution(solution) {
  return JSON.stringify(solution);
}

/** Async delay utility */
export function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/** Create an N×N blank board filled with '#' */
export function createBlankBoard(n) {
  return Array.from({ length: n }, () => Array(n).fill('#'));
}

/** Check if two (row,col) positions share a diagonal */
export function sameDiagonal(r1, c1, r2, c2) {
  return Math.abs(r1 - r2) === Math.abs(c1 - c2);
}

/** Animate a numeric counter from 0 to target */
export function animateCounter(el, target, duration = 800) {
  const start = performance.now();
  const from = parseInt(el.textContent) || 0;
  function tick(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(from + (target - from) * eased);
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/** Clamp a number between min and max */
export function clamp(val, min, max) {
  return Math.min(Math.max(val, min), max);
}

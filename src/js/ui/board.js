/**
 * board.js — Chessboard rendering & cell animations
 */
import { STEP_TYPES } from '../utils/constants.js';

/**
 * Render the main animated board
 * @param {HTMLElement} container
 * @param {Array} boardData - 2D array of '#' or 'Q'
 * @param {Object} highlight - { row, col, type } for current step highlight
 */
export function renderBoard(container, boardData, highlight = null) {
  const n = boardData.length;
  container.innerHTML = '';
  container.style.setProperty('--board-n', n);

  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const cell = document.createElement('div');
      cell.className = 'board-cell';
      cell.classList.add((r + c) % 2 === 0 ? 'cell-light' : 'cell-dark');
      cell.dataset.row = r;
      cell.dataset.col = c;

      const hasQueen = boardData[r][c] === 'Q';

      if (hasQueen) {
        cell.classList.add('has-queen');
        const q = document.createElement('span');
        q.className = 'queen-piece';
        q.textContent = '♛';
        cell.appendChild(q);
      }

      if (highlight) {
        if (highlight.type === STEP_TYPES.SOLUTION) {
          if (hasQueen) cell.classList.add('cell-solution');
        } else if (highlight.row === r && highlight.col === c) {
          if (highlight.type === STEP_TYPES.PLACE)    cell.classList.add('cell-place');
          else if (highlight.type === STEP_TYPES.CONFLICT) cell.classList.add('cell-conflict');
          else if (highlight.type === STEP_TYPES.REMOVE)   cell.classList.add('cell-remove');
        }
      }
      container.appendChild(cell);
    }
  }
}

/**
 * Render a small 2D read-only board with optional labels.
 * KEY FIX: CSS variables --board-n and --cell-size are set inline
 * so grid-template-columns correctly produces an NxN grid.
 *
 * @param {HTMLElement} container - the .mini-board div element
 * @param {string[]}    solution     - e.g. ["#Q##", "###Q", "Q###", "##Q#"]
 * @param {number}      cellSize     - pixel size per cell (default 44)
 * @param {boolean}     showLabels  - show A/B/C… col labels and 1/2/3… row labels
 */
export function renderMiniBoard(container, solution, cellSize = 44, showLabels = true) {
  const n = solution.length;

  // Clear and set CSS variables BEFORE adding class
  container.innerHTML = '';
  container.style.cssText = `--board-n:${n};--cell-size:${cellSize}px`;
  container.className = 'mini-board-grid';  // triggers grid layout

  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const cell = document.createElement('div');
      cell.className = 'mini-cell';
      cell.classList.add((r + c) % 2 === 0 ? 'mini-light' : 'mini-dark');
      if (solution[r][c] === 'Q') {
        cell.classList.add('mini-queen');
        cell.textContent = '♛';
      }
      container.appendChild(cell);
    }
  }
}

/**
 * Build an enhanced example board widget with:
 * - Column letters (A B C D…) across the top
 * - Row numbers (1 2 3 4…) down the left
 * - The 2D chessboard grid
 * - A string representation below showing "Q"/"#" notation
 *
 * @param {HTMLElement} wrapper   - container element to populate
 * @param {string[]}    solution  - e.g. ["#Q##","###Q","Q###","##Q#"]
 * @param {number}      cellSize  - pixel size per cell
 */
export function renderExampleBoard(wrapper, solution, cellSize = 44) {
  const n = solution.length;
  wrapper.innerHTML = '';

  // ── Column labels (A, B, C …) ──
  const colLabels = document.createElement('div');
  colLabels.className = 'board-col-labels';
  for (let c = 0; c < n; c++) {
    const lbl = document.createElement('span');
    lbl.className = 'col-label';
    lbl.style.width = cellSize + 'px';
    lbl.textContent = String.fromCharCode(65 + c); // A, B, C…
    colLabels.appendChild(lbl);
  }

  // ── Row labels (1, 2, 3…) + board ──
  const rowWrap = document.createElement('div');
  rowWrap.className = 'board-with-row-labels';

  const rowLabels = document.createElement('div');
  rowLabels.className = 'row-labels';
  for (let r = 0; r < n; r++) {
    const lbl = document.createElement('span');
    lbl.className = 'row-label';
    lbl.style.height = cellSize + 'px';
    lbl.style.lineHeight = cellSize + 'px';
    lbl.textContent = r + 1;
    rowLabels.appendChild(lbl);
  }

  // ── 2D Board Grid ──
  const boardEl = document.createElement('div');
  boardEl.style.cssText = `--board-n:${n};--cell-size:${cellSize}px`;
  boardEl.className = 'mini-board-grid';

  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const cell = document.createElement('div');
      cell.className = 'mini-cell';
      cell.classList.add((r + c) % 2 === 0 ? 'mini-light' : 'mini-dark');
      if (solution[r][c] === 'Q') {
        cell.classList.add('mini-queen');
        cell.textContent = '♛';
      }
      boardEl.appendChild(cell);
    }
  }

  rowWrap.appendChild(rowLabels);
  rowWrap.appendChild(boardEl);

  // ── String representation below board ──
  const stringsEl = document.createElement('div');
  stringsEl.className = 'board-strings';
  solution.forEach((rowStr, r) => {
    const rowEl = document.createElement('div');
    rowEl.className = 'board-string-row';
    rowEl.innerHTML = `<span style="color:var(--text3);margin-right:6px">Row ${r + 1}:</span>` +
      rowStr.split('').map(ch =>
        ch === 'Q'
          ? `<span class="sq sq-q">Q</span>`
          : `<span class="sq sq-e">#</span>`
      ).join('');
    stringsEl.appendChild(rowEl);
  });

  wrapper.appendChild(colLabels);
  wrapper.appendChild(rowWrap);
  wrapper.appendChild(stringsEl);
}

/**
 * Initialize a blank board (before solving)
 */
export function renderBlankBoard(container, n) {
  const blank = Array.from({ length: n }, () => Array(n).fill('#'));
  renderBoard(container, blank);
}

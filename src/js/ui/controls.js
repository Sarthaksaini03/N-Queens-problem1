/**
 * controls.js — Wires up all UI event listeners: slider, speed, solve/step/reset buttons
 */
import { getState, setState, resetSolverState } from '../state.js';
import { stepSolverGenerator } from '../solver/stepSolver.js';
import { solveNQueens } from '../solver/nQueens.js';
import { renderBoard, renderBlankBoard, renderMiniBoard } from './board.js';
import { updateSolutionCount, updateStepCount, updateStepType } from './stats.js';
import { SPEED_MAP, STEP_TYPES } from '../utils/constants.js';

let generator = null;
let animationTimer = null;

export function initControls() {
  const nSlider = document.getElementById('nSlider');
  const nDisplay = document.getElementById('nDisplay');
  const solveBtn = document.getElementById('solveBtn');
  const stepBtn = document.getElementById('stepBtn');
  const resetBtn = document.getElementById('resetBtn');
  const speedBtns = document.querySelectorAll('.speed-btn');
  const mainBoard = document.getElementById('mainBoard');

  // N Slider
  nSlider.addEventListener('input', () => {
    const n = parseInt(nSlider.value);
    setState({ n });
    nDisplay.textContent = n;
    nDisplay.classList.add('n-pop');
    setTimeout(() => nDisplay.classList.remove('n-pop'), 300);
    stopAnimation();
    renderBlankBoard(mainBoard, n);
    clearGallery();
    resetStatus();
  });

  // Speed buttons
  speedBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      speedBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      setState({ speed: btn.dataset.speed });
    });
  });

  // Solve button
  solveBtn.addEventListener('click', () => {
    const { isAnimating, n } = getState();
    if (isAnimating) {
      // Pause / Resume
      togglePause();
      return;
    }
    startAnimation(n);
  });

  // Step button
  stepBtn.addEventListener('click', () => {
    if (generator) stepOnce();
  });

  // Reset button
  resetBtn.addEventListener('click', () => {
    stopAnimation();
    const { n } = getState();
    renderBlankBoard(mainBoard, n);
    clearGallery();
    resetStatus();
    setMessage('Select N and click Solve to begin');
    document.getElementById('solveBtnText').textContent = '▶ Solve';
    stepBtn.disabled = true;
  });
}

function startAnimation(n) {
  stopAnimation();
  resetSolverState();
  resetStatus();
  clearGallery();

  generator = stepSolverGenerator(n);
  setState({ isAnimating: true, isPaused: false });

  document.getElementById('solveBtnText').textContent = '⏸ Pause';
  document.getElementById('stepBtn').disabled = false;
  setMessage('Solving…');

  tick();
}

function tick() {
  const { speed, isPaused, isAnimating } = getState();
  if (!isAnimating || isPaused) return;
  stepOnce();
  if (getState().isAnimating) {
    const ms = SPEED_MAP[speed] || 150;
    animationTimer = setTimeout(tick, ms);
    setState({ animationId: animationTimer });
  }
}

function stepOnce() {
  if (!generator) return;
  const result = generator.next();
  if (result.done || !result.value) {
    finishAnimation([]);
    return;
  }
  const step = result.value;
  processStep(step);
}

function processStep(step) {
  const mainBoard = document.getElementById('mainBoard');
  const { isAnimating } = getState();

  // Render board
  renderBoard(mainBoard, step.board, step);

  // Update counters
  setState({ stepCount: (getState().stepCount || 0) + 1 });
  updateStepCount(getState().stepCount);
  updateSolutionCount(step.solutionCount);
  updateStepType(step.type);

  if (step.type === STEP_TYPES.SOLUTION) {
    setState({ solutions: step.solutions });
    addSolutionToGallery(step.solutions[step.solutions.length - 1], step.solutionCount);
    setMessage(`🏆 Solution #${step.solutionCount} found!`);
  }

  if (step.type === STEP_TYPES.DONE) {
    finishAnimation(step.solutions);
  }
}

function finishAnimation(solutions) {
  stopAnimation();
  setState({ isAnimating: false, solutions });
  document.getElementById('solveBtnText').textContent = '▶ Solve';
  document.getElementById('stepBtn').disabled = true;
  const count = solutions.length;
  setMessage(`✅ Done! Found ${count} solution${count !== 1 ? 's' : ''} for N=${getState().n}`);
  updateGalleryMeta(count);
}

function togglePause() {
  const { isPaused } = getState();
  if (isPaused) {
    setState({ isPaused: false });
    document.getElementById('solveBtnText').textContent = '⏸ Pause';
    tick();
  } else {
    setState({ isPaused: true });
    clearTimeout(animationTimer);
    document.getElementById('solveBtnText').textContent = '▶ Resume';
  }
}

function stopAnimation() {
  clearTimeout(animationTimer);
  setState({ isAnimating: false, isPaused: false });
  generator = null;
}

function resetStatus() {
  updateSolutionCount(0);
  updateStepCount(0);
  updateStepType('—');
  setState({ stepCount: 0, solutionCount: 0 });
}

function setMessage(text) {
  const el = document.getElementById('messageText');
  if (el) el.textContent = text;
}

function clearGallery() {
  const gallery = document.getElementById('solutionsGallery');
  if (gallery) {
    gallery.innerHTML = `<div class="gallery-empty"><span class="empty-icon">♛</span><p>Solutions will appear here after solving</p></div>`;
  }
  const meta = document.getElementById('galleryMeta');
  if (meta) meta.innerHTML = `<div class="gallery-info">Run the solver to see all solutions here</div>`;
}

function addSolutionToGallery(solution, index) {
  const gallery = document.getElementById('solutionsGallery');
  // Remove empty placeholder on first solution
  const empty = gallery.querySelector('.gallery-empty');
  if (empty) empty.remove();

  const card = document.createElement('div');
  card.className = 'gallery-card animate-in';
  card.id = `solution-card-${index}`;

  const boardEl = document.createElement('div');
  boardEl.className = 'gallery-board';
  renderMiniBoard(boardEl, solution, 32);

  const label = document.createElement('div');
  label.className = 'gallery-label';
  label.textContent = `Solution #${index}`;

  const code = document.createElement('code');
  code.className = 'gallery-code';
  code.textContent = `[${solution.map(r => `"${r}"`).join(', ')}]`;

  card.appendChild(boardEl);
  card.appendChild(label);
  card.appendChild(code);
  gallery.appendChild(card);

  // Scroll gallery into view if first solution
  if (index === 1) {
    setTimeout(() => card.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 300);
  }
}

function updateGalleryMeta(count) {
  const meta = document.getElementById('galleryMeta');
  if (meta) {
    meta.innerHTML = `
      <div class="gallery-info">
        <span class="gallery-count-badge">${count}</span>
        distinct solution${count !== 1 ? 's' : ''} for N = ${getState().n}
      </div>`;
  }
}

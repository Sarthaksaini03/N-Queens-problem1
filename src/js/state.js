/**
 * state.js — Single source of truth for global application state
 */
import { DEFAULT_N } from './utils/constants.js';

let state = {
  n: DEFAULT_N,
  solutions: [],
  solutionCount: 0,
  stepCount: 0,
  currentStepType: '—',
  speed: 'normal',
  isAnimating: false,
  isPaused: false,
  theme: 'dark',
  animationId: null,
};

export function getState() {
  return { ...state };
}

export function setState(updates) {
  state = { ...state, ...updates };
}

export function resetSolverState() {
  state.solutions = [];
  state.solutionCount = 0;
  state.stepCount = 0;
  state.currentStepType = '—';
  state.isAnimating = false;
  state.isPaused = false;
  if (state.animationId) {
    clearTimeout(state.animationId);
    state.animationId = null;
  }
}

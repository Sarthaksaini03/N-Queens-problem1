/**
 * stats.js — Renders the n→solutions stats table and solution count badge
 */
import { QUEEN_COUNTS } from '../utils/constants.js';
import { animateCounter } from '../utils/helpers.js';

/** Build the full stats grid (n=1..9) */
export function renderStatsGrid(container) {
  container.innerHTML = '';
  Object.entries(QUEEN_COUNTS).forEach(([n, count]) => {
    const card = document.createElement('div');
    card.className = 'stat-card';
    card.innerHTML = `
      <div class="stat-n">n = ${n}</div>
      <div class="stat-count" data-target="${count}">0</div>
      <div class="stat-label">solution${count !== 1 ? 's' : ''}</div>
      <div class="stat-bar-wrap">
        <div class="stat-bar" style="--bar-pct: ${Math.round((count / 352) * 100)}%"></div>
      </div>
    `;
    container.appendChild(card);
  });
}

/** Animate all stat counters into view */
export function animateStatCounters(container) {
  container.querySelectorAll('.stat-count').forEach(el => {
    const target = parseInt(el.dataset.target);
    animateCounter(el, target, 1200);
  });
  container.querySelectorAll('.stat-bar').forEach(bar => {
    bar.classList.add('stat-bar-animate');
  });
}

/** Update the live solution count in the solver panel */
export function updateSolutionCount(count) {
  const el = document.getElementById('solutionCount');
  if (el) el.textContent = count;
}

/** Update steps taken counter */
export function updateStepCount(count) {
  const el = document.getElementById('stepCount');
  if (el) el.textContent = count;
}

/** Update the current step type tag */
export function updateStepType(type) {
  const el = document.getElementById('stepType');
  if (!el) return;
  const labels = {
    place: '✅ Placed',
    remove: '↩ Backtrack',
    conflict: '❌ Conflict',
    solution: '🏆 Solution!',
    done: '✔ Complete',
    '—': '—'
  };
  el.textContent = labels[type] || type;
  el.className = 'status-value status-tag tag-' + type;
}

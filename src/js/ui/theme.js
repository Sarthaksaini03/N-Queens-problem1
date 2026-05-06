/**
 * theme.js — Dark/light mode toggle
 */
import { getState, setState } from '../state.js';

export function initTheme() {
  const saved = localStorage.getItem('nq-theme') || 'dark';
  applyTheme(saved);
}

export function toggleTheme() {
  const current = getState().theme;
  const next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  setState({ theme: next });
  localStorage.setItem('nq-theme', next);
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  setState({ theme });
  const btn = document.getElementById('themeToggle');
  if (btn) {
    btn.querySelector('.theme-icon').textContent = theme === 'dark' ? '☀️' : '🌙';
    btn.title = theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
  }
}

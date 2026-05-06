/**
 * app.js — Entry point. Bootstraps all modules on DOMContentLoaded.
 */
import { initTheme, toggleTheme } from './ui/theme.js';
import { initControls } from './ui/controls.js';
import { renderStatsGrid, animateStatCounters } from './ui/stats.js';
import { renderMiniBoard, renderExampleBoard, renderBlankBoard } from './ui/board.js';
import { getState } from './state.js';

function init() {
  // 1. Init theme (dark by default)
  initTheme();

  // 2. Wire theme toggle button
  document.getElementById('themeToggle').addEventListener('click', toggleTheme);

  // 3. Render initial blank board
  const mainBoard = document.getElementById('mainBoard');
  renderBlankBoard(mainBoard, getState().n);

  // 4. Render example boards in Problem section
  renderExampleBoards();

  // 5. Init all solver controls
  initControls();

  // 6. Render stats grid
  const statsGrid = document.getElementById('statsGrid');
  renderStatsGrid(statsGrid);

  // 7. Scroll-triggered animations (IntersectionObserver)
  initScrollAnimations(statsGrid);

  // 8. Navbar scroll effect
  initNavbar();

  // 9. Hamburger menu
  initHamburger();
}

/* ── Hamburger / mobile drawer ── */
function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  const overlay   = document.getElementById('mobileOverlay');
  if (!hamburger) return;

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    overlay.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    // Prevent body scroll while drawer is open
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
}

/* Global so onclick="closeMenu()" in HTML works */
window.closeMenu = function () {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  const overlay   = document.getElementById('mobileOverlay');
  navLinks?.classList.remove('open');
  hamburger?.classList.remove('open');
  overlay?.classList.remove('active');
  hamburger?.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
};


function renderExampleBoards() {
  const ex1a = document.getElementById('example1a');
  const ex1b = document.getElementById('example1b');
  const ex2  = document.getElementById('example2');

  if (ex1a) renderExampleBoard(ex1a, ['#Q##', '###Q', 'Q###', '##Q#'], 46);
  if (ex1b) renderExampleBoard(ex1b, ['##Q#', 'Q###', '###Q', '#Q##'], 46);
  if (ex2)  renderExampleBoard(ex2,  ['Q'], 46);
}

function initScrollAnimations(statsGrid) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Animate stat counters when stats section enters view
        if (entry.target === statsGrid || entry.target.closest('#statsGrid')) {
          animateStatCounters(statsGrid);
        }
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

  // Stats grid observer
  if (statsGrid) {
    const statsObs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        animateStatCounters(statsGrid);
        statsObs.disconnect();
      }
    }, { threshold: 0.2 });
    statsObs.observe(statsGrid);
  }
}

function initNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('navbar-scrolled', window.scrollY > 60);
  });

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    navLinks.forEach(l => {
      l.classList.toggle('active', l.getAttribute('href') === `#${current}`);
    });
  });
}

document.addEventListener('DOMContentLoaded', init);

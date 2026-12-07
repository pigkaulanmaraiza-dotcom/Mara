/**
 * theme.js — Dark / Light Mode Toggle with Safe localStorage Persistence
 * Runs across all 8 portfolio pages. Uses safe try/catch storage helpers so
 * Firefox strict privacy or Edge file:// local opening never throws an error.
 */

(function () {
  const STORAGE_KEY = 'portfolio-theme';
  const root = document.documentElement;

  function safeGetStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeSetStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_) {
      // Ignore storage errors in restricted private/file:// modes
    }
  }

  /**
   * Determine the initial theme: saved preference -> OS preference -> light.
   */
  function getPreferredTheme() {
    const saved = safeGetStorage(STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
    if (typeof window.matchMedia === 'function') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
    }
    return 'light';
  }

  /**
   * Apply theme attribute to <html> and update toggle button icon/label.
   */
  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    const toggleBtn = document.getElementById('themeToggle');
    if (toggleBtn) {
      const isDark = theme === 'dark';
      toggleBtn.textContent = isDark ? '☀️' : '🌙';
      toggleBtn.setAttribute(
        'aria-label',
        isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'
      );
      toggleBtn.setAttribute('aria-pressed', String(isDark));
    }
  }

  // Apply immediately to prevent theme flash between pages
  applyTheme(getPreferredTheme());

  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(root.getAttribute('data-theme') || getPreferredTheme());

    const toggleBtn = document.getElementById('themeToggle');
    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      safeSetStorage(STORAGE_KEY, next);
      applyTheme(next);
    });
  });
})();

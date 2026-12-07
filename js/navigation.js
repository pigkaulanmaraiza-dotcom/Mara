/**
 * navigation.js — Interactive Mobile Menu, Active Page Highlight & Scroll-to-Top
 * Shared across all 8 HTML pages. Compatible with http:// and local file:// paths.
 */

document.addEventListener('DOMContentLoaded', () => {
  const siteHeader = document.querySelector('.site-header');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const scrollTopBtn = document.getElementById('scrollTopBtn');

  function closeMenu() {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.textContent = '☰';
  }

  // 1. Mobile / Tablet Hamburger Menu Toggle
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.textContent = isOpen ? '✕' : '☰';
    });

    // Close menu when a navigation link is clicked
    navMenu.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    // Close menu when tapping/clicking outside the header
    document.addEventListener('click', (event) => {
      if (
        navMenu.classList.contains('is-open') &&
        siteHeader &&
        !siteHeader.contains(event.target)
      ) {
        closeMenu();
      }
    });

    // Close menu on Escape key for keyboard accessibility
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
        closeMenu();
        navToggle.focus();
      }
    });

    // Close drawer automatically if window resizes up to laptop/desktop width
    window.addEventListener(
      'resize',
      () => {
        if (window.innerWidth > 1080 && navMenu.classList.contains('is-open')) {
          closeMenu();
        }
      },
      { passive: true }
    );
  }

  // 2. Highlight Active Page Link Automatically (works on http:// and file://)
  const rawPath = window.location.pathname.split('?')[0].split('#')[0];
  const segments = rawPath.split('/').filter(Boolean);
  const lastSegment = segments.length ? segments[segments.length - 1] : '';
  const currentFile = lastSegment && lastSegment.includes('.') ? lastSegment : 'index.html';

  document.querySelectorAll('.nav-link').forEach((link) => {
    const href = (link.getAttribute('href') || '').trim();
    if (href === currentFile) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  // 3. Scroll-to-Top Floating Button
  if (scrollTopBtn) {
    const toggleScrollBtn = () => {
      const scrollPos = window.scrollY || document.documentElement.scrollTop || 0;
      if (scrollPos > 240) {
        scrollTopBtn.classList.add('is-visible');
      } else {
        scrollTopBtn.classList.remove('is-visible');
      }
    };

    window.addEventListener('scroll', toggleScrollBtn, { passive: true });
    toggleScrollBtn();

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});

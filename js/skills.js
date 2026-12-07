/**
 * skills.js — Animated Skill Progress Bars
 * Loaded on skills.html. Animates each .skill-fill bar to its data-level
 * percentage when scrolled into the viewport using IntersectionObserver.
 */

document.addEventListener('DOMContentLoaded', () => {
  const skillBars = document.querySelectorAll('.skill-fill[data-level]');
  if (!skillBars.length) return;

  const animateBar = (bar) => {
    const targetLevel = bar.getAttribute('data-level');
    if (targetLevel) {
      bar.style.width = `${targetLevel}%`;
    }
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateBar(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    skillBars.forEach((bar) => observer.observe(bar));
  } else {
    // Graceful fallback if IntersectionObserver is unsupported
    skillBars.forEach(animateBar);
  }
});

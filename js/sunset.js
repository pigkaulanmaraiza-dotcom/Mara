/**
 * sunset.js — Shared 2D Illustrated Sunset Backdrop + Universal 3D Card Tilt & 2D Reveals
 * Loaded on all 8 pages. Touch-safe on mobile phones and smooth across Chrome, Edge, Firefox.
 */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const hasFinePointer =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // =========================================================================
  // 1. Mount Layered 2D Sunset Sky & Mountain Horizon Backdrop
  // =========================================================================
  if (!document.querySelector('.sunset-scene')) {
    const scene = document.createElement('div');
    scene.className = 'sunset-scene';
    scene.setAttribute('aria-hidden', 'true');
    scene.innerHTML = `
      <div class="sunset-stars"></div>
      <div class="sunset-sun-wrap" data-parallax-depth="14">
        <div class="sunset-sun-glow"></div>
        <div class="sunset-sun"></div>
      </div>
      <div class="sunset-cloud sunset-cloud--1"></div>
      <div class="sunset-cloud sunset-cloud--2"></div>
      <div class="sunset-cloud sunset-cloud--3"></div>
      <svg class="sunset-mountains" viewBox="0 0 1440 260" preserveAspectRatio="none" data-parallax-depth="24">
        <path class="sunset-mtn-far" d="M0,155 L140,105 L290,145 L460,82 L660,138 L850,74 L1050,128 L1240,86 L1440,134 L1440,260 L0,260 Z"></path>
        <path class="sunset-mtn-mid" d="M0,188 L190,132 L380,174 L590,118 L790,168 L980,124 L1190,166 L1340,136 L1440,164 L1440,260 L0,260 Z"></path>
        <path class="sunset-mtn-near" d="M0,218 L240,176 L460,210 L710,164 L930,206 L1160,172 L1350,204 L1440,190 L1440,260 L0,260 Z"></path>
      </svg>
      <div class="sunset-scrim"></div>
    `;
    document.body.prepend(scene);

    // Subtle 2D/3D mouse parallax on desktop/laptop pointers only
    if (!prefersReducedMotion && hasFinePointer) {
      const sunWrap = scene.querySelector('.sunset-sun-wrap');
      const mountains = scene.querySelector('.sunset-mountains');

      window.addEventListener(
        'pointermove',
        (event) => {
          if (event.pointerType !== 'mouse') return;
          const normX = event.clientX / window.innerWidth - 0.5;
          const normY = event.clientY / window.innerHeight - 0.5;

          if (sunWrap) {
            sunWrap.style.transform = `translate3d(calc(-50% + ${(normX * -18).toFixed(1)}px), ${(normY * -12).toFixed(1)}px, 0)`;
          }
          if (mountains) {
            mountains.style.transform = `translate3d(${(normX * -26).toFixed(1)}px, ${(normY * -8).toFixed(1)}px, 0)`;
          }
        },
        { passive: true }
      );
    }
  }

  // =========================================================================
  // 2. Universal 3D Interactive Tilt + Sunset Glare on Cards (Mouse/Laptop/PC)
  // =========================================================================
  if (!prefersReducedMotion && hasFinePointer) {
    const interactiveCards = document.querySelectorAll('.card');

    interactiveCards.forEach((card) => {
      // Keep the contact form card steady while typing for comfortable UX
      if (card.querySelector('form')) return;

      card.classList.add('tilt-3d-card');
      const maxTilt =
        card.classList.contains('project-card') || card.classList.contains('cert-card')
          ? 8
          : 5.5;

      const resetCard = () => {
        card.classList.remove('is-tilting');
        card.style.transform = '';
      };

      card.addEventListener('pointermove', (event) => {
        if (event.pointerType !== 'mouse') return;
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const relX = (event.clientX - rect.left) / rect.width;
        const relY = (event.clientY - rect.top) / rect.height;

        const rotateY = (relX - 0.5) * 2 * maxTilt;
        const rotateX = (0.5 - relY) * 2 * maxTilt;

        card.classList.add('is-tilting');
        card.style.transform =
          `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) ` +
          `rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
        card.style.setProperty('--card-glare-x', `${(relX * 100).toFixed(1)}%`);
        card.style.setProperty('--card-glare-y', `${(relY * 100).toFixed(1)}%`);
      });

      card.addEventListener('pointerleave', resetCard);
      card.addEventListener('pointercancel', resetCard);
    });
  }

  // =========================================================================
  // 3. Smooth 2D Staggered Scroll-Reveal Animations (All Devices)
  // =========================================================================
  const revealTargets = document.querySelectorAll(
    '.page-header, .card, .table-wrapper, .resume-sheet'
  );

  if (!revealTargets.length || prefersReducedMotion) return;

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );

    revealTargets.forEach((el, idx) => {
      el.classList.add('reveal-2d');
      el.style.transitionDelay = `${Math.min((idx % 4) * 70, 210)}ms`;
      observer.observe(el);
    });
  }
});

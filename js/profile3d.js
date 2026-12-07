/**
 * profile3d.js — Interactive & Continuous Multi-Layer 3D Profile Motion Engine
 * Powers the 3D pop-out portrait on index.html (and any [data-profile-3d] stage).
 * Features:
 *  - Continuous silky sinusoidal 3D floating & tilting motion across Phone, Laptop, PC
 *  - Spring-interpolated (lerp) mouse 3D tilt tracking on desktop/laptop pointers
 *  - Touch-safe on mobile phones (never locks scroll or freezes idle 3D animation)
 *  - Real-time specular light glare & dynamic depth shadow shifting
 *  - Respects prefers-reduced-motion for accessibility
 */

document.addEventListener('DOMContentLoaded', () => {
  const stages = document.querySelectorAll('[data-profile-3d]');
  if (!stages.length) return;

  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  stages.forEach((stage) => {
    const card = stage.querySelector('.profile-3d-card');
    if (!card) return;

    // Physics state (degrees & normalized glare coordinates)
    let isPointerActive = false;
    let targetRotateX = 0;
    let targetRotateY = 0;
    let currentRotateX = 0;
    let currentRotateY = 0;
    let targetGlareX = 50;
    let targetGlareY = 30;
    let currentGlareX = 50;
    let currentGlareY = 30;
    let pulseBoost = 0;

    const MAX_TILT_X = 14; // vertical tilt range in degrees
    const MAX_TILT_Y = 16; // horizontal tilt range in degrees
    const LERP_FACTOR = 0.09;

    function updateFromPointer(clientX, clientY) {
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const relX = (clientX - rect.left) / rect.width;   // 0..1
      const relY = (clientY - rect.top) / rect.height;   // 0..1

      const clampedX = Math.max(0, Math.min(1, relX));
      const clampedY = Math.max(0, Math.min(1, relY));

      targetRotateY = (clampedX - 0.5) * 2 * MAX_TILT_Y;
      targetRotateX = (0.5 - clampedY) * 2 * MAX_TILT_X;
      targetGlareX = clampedX * 100;
      targetGlareY = clampedY * 100;
    }

    function releasePointer() {
      isPointerActive = false;
      stage.classList.remove('is-interacting');
    }

    // Mouse-only hover tilt (keeps touch scrolling on phones smooth and unobstructed)
    stage.addEventListener('pointerenter', (e) => {
      if (prefersReducedMotion || e.pointerType !== 'mouse') return;
      isPointerActive = true;
      stage.classList.add('is-interacting');
      updateFromPointer(e.clientX, e.clientY);
    });

    stage.addEventListener('pointermove', (e) => {
      if (prefersReducedMotion || e.pointerType !== 'mouse') return;
      isPointerActive = true;
      updateFromPointer(e.clientX, e.clientY);
    });

    stage.addEventListener('pointerleave', releasePointer);
    stage.addEventListener('pointercancel', releasePointer);
    window.addEventListener('blur', releasePointer);

    // Subtle 3D depth flourish on click or mobile tap
    stage.addEventListener('click', () => {
      if (prefersReducedMotion) return;
      pulseBoost = 1;
    });

    // Main 60fps animation loop (continuous idle 3D motion + smooth pointer lerp)
    const startTime = performance.now();

    function animate(now) {
      const elapsed = (now - startTime) / 1000;

      if (!isPointerActive) {
        // Gentle continuous 3D figure-8 orbital tilt
        targetRotateY = Math.sin(elapsed * 0.95) * 8.5;
        targetRotateX = Math.cos(elapsed * 0.72) * 5.2;
        targetGlareX = 50 + Math.sin(elapsed * 0.95) * 32;
        targetGlareY = 36 + Math.cos(elapsed * 0.72) * 22;
      }

      // Smooth spring interpolation
      currentRotateX += (targetRotateX - currentRotateX) * LERP_FACTOR;
      currentRotateY += (targetRotateY - currentRotateY) * LERP_FACTOR;
      currentGlareX += (targetGlareX - currentGlareX) * LERP_FACTOR;
      currentGlareY += (targetGlareY - currentGlareY) * LERP_FACTOR;

      // Gentle vertical levitation + click/tap depth pulse
      const floatY = Math.sin(elapsed * 1.45) * 7;
      pulseBoost *= 0.9;
      const scale = 1 + pulseBoost * 0.035;

      // Apply 3D transform to the card
      card.style.transform =
        `translate3d(0, ${floatY.toFixed(2)}px, 0) ` +
        `rotateX(${currentRotateX.toFixed(2)}deg) ` +
        `rotateY(${currentRotateY.toFixed(2)}deg) ` +
        `scale3d(${scale.toFixed(3)}, ${scale.toFixed(3)}, 1)`;

      // Update CSS custom properties for dynamic specular glare & shadow shift
      card.style.setProperty('--glare-x', `${currentGlareX.toFixed(1)}%`);
      card.style.setProperty('--glare-y', `${currentGlareY.toFixed(1)}%`);
      card.style.setProperty('--shadow-x', `${(-currentRotateY * 1.1).toFixed(1)}px`);
      card.style.setProperty('--shadow-y', `${(18 + currentRotateX * 0.9).toFixed(1)}px`);

      requestAnimationFrame(animate);
    }

    if (!prefersReducedMotion) {
      requestAnimationFrame(animate);
    }
  });
});

/**
 * gallery.js — Achievement & Certificate Lightbox Modal
 * Loaded on achievements.html. Clicking any .cert-card opens a full preview
 * modal with image, title, issuer, date, and description.
 */

document.addEventListener('DOMContentLoaded', () => {
  const certCards = document.querySelectorAll('.cert-card');
  const modal = document.getElementById('certModal');
  const modalClose = document.getElementById('certModalClose');
  const modalImg = document.getElementById('certModalImg');
  const modalTitle = document.getElementById('certModalTitle');
  const modalMeta = document.getElementById('certModalMeta');
  const modalDesc = document.getElementById('certModalDesc');

  if (!certCards.length || !modal) return;

  let lastFocusedElement = null;

  function openModal(card) {
    lastFocusedElement = document.activeElement;

    const title = card.getAttribute('data-title') || '';
    const issuer = card.getAttribute('data-issuer') || '';
    const date = card.getAttribute('data-date') || '';
    const desc = card.getAttribute('data-description') || '';
    const imgSrc = card.getAttribute('data-image') || '';

    if (modalTitle) modalTitle.textContent = title;
    if (modalMeta) modalMeta.textContent = [issuer, date].filter(Boolean).join(' • ');
    if (modalDesc) modalDesc.textContent = desc;

    if (modalImg) {
      if (imgSrc) {
        modalImg.src = imgSrc;
        modalImg.alt = title;
        modalImg.style.display = 'block';
      } else {
        modalImg.style.display = 'none';
      }
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    if (modalClose) modalClose.focus();
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  certCards.forEach((card) => {
    card.addEventListener('click', () => openModal(card));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openModal(card);
      }
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });
});

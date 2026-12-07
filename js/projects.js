/**
 * projects.js — Interactive Project Category Filtering
 * Loaded on projects.html. Filters .project-card items based on the clicked
 * .filter-btn button's data-filter attribute ("all" or a category slug).
 */

document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('.filter-btn[data-filter]');
  const projectCards = document.querySelectorAll('.project-card[data-category]');

  if (!filterButtons.length || !projectCards.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedFilter = btn.getAttribute('data-filter');

      // Update active button state
      filterButtons.forEach((button) => {
        const isActive = button === btn;
        button.classList.toggle('active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
      });

      // Show or hide project cards
      projectCards.forEach((card) => {
        const categories = (card.getAttribute('data-category') || '')
          .toLowerCase()
          .split(',')
          .map((item) => item.trim());

        const shouldShow =
          selectedFilter === 'all' ||
          categories.includes(selectedFilter.toLowerCase());

        card.classList.toggle('is-hidden', !shouldShow);
      });
    });
  });
});

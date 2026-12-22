(() => {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.deck-card');
  const emptyState = document.getElementById('empty-state');
  document.querySelector('.filter-bar').hidden = false;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      let visibleCount = 0;

      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      cards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category.split(/\s+/).includes(filter);
        card.hidden = !match;
        if (match) visibleCount += 1;
      });

      emptyState.hidden = visibleCount > 0;
    });
  });
})();

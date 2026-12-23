(() => {
  const grid = document.querySelector('.hero-grid');
  if (!grid) return;
  const images = ['branding-selected', 'web-photo', 'social-selected', 'ai-video-photo',
    'seo-selected', 'motion-photo', 'performance-marketing', 'ai-search-selected'];
  const rows = Array.from({ length: 9 }, (_, i) => {
    const row = document.createElement('div');
    row.className = 'hero-grid-row';
    row.style.setProperty('--pivot', `calc(50% + ${4 - i} * (100% + 12px))`);
    for (let j = 0; j < 9; j++) {
      const tile = document.createElement('div');
      const image = images[(i * 3 + j) % images.length];
      tile.style.backgroundImage = `url("/assets/services/${image}-optimized.jpg")`;
      row.append(tile);
    }
    grid.append(row);
    return row;
  });

  const hero = grid.parentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let lit;
  hero.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || reduced.matches) return;
    const bounds = grid.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    const row = rows[4 + Math.round((y * bounds.height + x * bounds.width * .174) / (rows[0].offsetHeight + 12))];
    const tile = row && Array.from(row.children).find(item => {
      const rect = item.getBoundingClientRect();
      return event.clientX >= rect.left && event.clientX <= rect.right;
    });
    if (lit !== tile) {
      lit?.classList.remove('is-lit');
      tile?.classList.add('is-lit');
      lit = tile;
    }
    rows.forEach((item, i) => item.style.setProperty('--shift', `${x * (i % 2 ? -120 : 120)}px`));
  });
  hero.addEventListener('pointerleave', () => {
    lit?.classList.remove('is-lit');
    lit = null;
    rows.forEach(row => row.style.removeProperty('--shift'));
  });
})();

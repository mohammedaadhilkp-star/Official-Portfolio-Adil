(() => {
  const section = document.querySelector('.report-show');
  if (!section) return;

  const folder = section.querySelector('.campaign-folder');
  const cards = section.querySelector('.report-stage');
  const trigger = section.querySelector('.campaign-folder-toggle');
  const detail = section.querySelector('.report-detail');

  trigger.addEventListener('click', () => {
    const open = folder.toggleAttribute('data-open');
    trigger.setAttribute('aria-expanded', String(open));
    cards.inert = !open;
    cards.setAttribute('aria-hidden', String(!open));
  });

  section.addEventListener('click', event => {
    const button = event.target.closest('.report-sheet-open');
    if (!button) return;

    const card = button.closest('.report-sheet');
    const title = card.querySelector('h3').textContent;
    const preview = card.querySelector('.meta-preview').firstElementChild.cloneNode(true);
    if (preview.tagName === 'IMG') {
      preview.loading = 'eager';
      preview.alt = title + ' — ' + card.querySelector('p').textContent;
    }
    detail.querySelector('strong').textContent = title;
    detail.querySelector('div').replaceChildren(preview);
    detail.showModal();
  });
})();

(() => {
  const section = document.querySelector('.report-show');
  const stage = section.querySelector('.report-stage');
  const detail = section.querySelector('.report-detail');
  function openReport(card) {
    clearTimeout(timer);
    const title = card.querySelector('h3').textContent;
    const preview = card.querySelector('.meta-preview').firstElementChild.cloneNode(true);
    if (preview.tagName === 'IMG') {
      preview.loading = 'eager';
      preview.alt = title + ' — ' + card.querySelector('p').textContent;
    }
    detail.querySelector('strong').textContent = title;
    detail.querySelector('div').replaceChildren(preview);
    detail.showModal();
  }
  detail.addEventListener('close', schedule);
  const reports = [...stage.children];
  const status = section.querySelector('.report-status');
  // Repeat the reports at the edges so the deck can turn in either direction.
  reports.forEach(report => stage.append(report.cloneNode(true)));
  const cards = [...stage.children];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0;
  let timer;
  let visible = false;
  let keyboardFocus = false;
  let start;
  function schedule() {
    clearTimeout(timer);
    if (detail.open || !visible || document.hidden || reduced.matches || keyboardFocus || start !== undefined) return;
    timer = setTimeout(() => show(active + 1), 2000);
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }).observe(stage);
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', schedule);
  section.addEventListener('focusin', event => {
    keyboardFocus = event.target.matches(':focus-visible');
    schedule();
  });
  section.addEventListener('focusout', () => {
    keyboardFocus = false;
    schedule();
  });
  function show(index) {
    active = (index + cards.length) % cards.length;
    cards.forEach((card, i) => {
      const slot = (i - active + cards.length + reports.length) % cards.length - reports.length;
      card.dataset.slot = slot;
      card.style.setProperty('--side', Math.sign(slot));
      card.style.setProperty('--depth', Math.abs(slot));
      card.setAttribute('aria-hidden', String(slot !== 0));
    });
    const card = cards[active];
    status.textContent = card.dataset.caption;
    indicators.forEach((dot, i) => dot.toggleAttribute('data-current', i === active % reports.length));
    if (!reduced.matches && status.animate) {
      status.animate([{ opacity:0, transform:'translateY(7px)' }, { opacity:1, transform:'none' }],
        { duration:320, easing:'ease-out' });
    }
    schedule();
  }
  const indicators = reports.map(() => {
    const dot = document.createElement('span');
    section.querySelector('.report-dots').append(dot);
    return dot;
  });
  section.querySelectorAll('.report-nav button').forEach((button,i) => {
    button.addEventListener('click', () => show(active + (i ? 1 : -1)));
  });
  section.addEventListener('keydown', event => {
    if (detail.open) return;
    if (event.target === stage && event.key === 'Enter') return openReport(cards[active]);
    if (!['ArrowRight','ArrowLeft'].includes(event.key)) return;
    event.preventDefault();
    show(active + (event.key === 'ArrowRight' ? 1 : -1));
  });
  // Trackpad momentum produces many wheel events for one gesture.
  let lastWheel = -Infinity;
  let travel = 0;
  let advanced = false;
  stage.addEventListener('wheel', event => {
    if (event.ctrlKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    event.preventDefault();
    if (event.timeStamp - lastWheel > 160) {
      travel = 0;
      advanced = false;
    }
    lastWheel = event.timeStamp;
    if (advanced) return;
    travel += event.deltaX * (event.deltaMode === 1 ? 16 : 1);
    if (Math.abs(travel) >= 24) {
      advanced = true;
      show(active + Math.sign(travel));
    }
  }, { passive:false });
  stage.addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    start = event.clientX;
    schedule();
    stage.setPointerCapture(event.pointerId);
  });
  stage.addEventListener('pointercancel', () => { start = undefined; schedule(); });
  stage.addEventListener('pointerup', event => {
    if (start === undefined) return;
    const distance = start - event.clientX;
    start = undefined;
    schedule();
    const target = document.elementFromPoint(event.clientX,event.clientY)?.closest('.report-sheet');
    if (Math.abs(distance) > 30) show(active + Math.sign(distance));
    else if (cards.includes(target)) openReport(target);
  });
  show(0);
})();

(() => {
  const panels = [...document.querySelectorAll('.growth-panel')];
  const entered = new WeakSet();

  const revealCopy = panel => {
    panel.querySelector('.growth-copy').dispatchEvent(new Event('growth-copy-reveal', { bubbles: true }));
  };

  const activate = active => {
    const button = active.querySelector('button');
    if (button.getAttribute('aria-expanded') === 'true') return;

    panels.forEach(panel => {
      panel.querySelector('button').setAttribute('aria-expanded', String(panel === active));
    });
    if (entered.has(active)) revealCopy(active);
  };

  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      observer.unobserve(target);
      entered.add(target);
      if (target.getBoundingClientRect().top >= 0 && !target.contains(document.activeElement)) {
        target.classList.add('growth-panel-entering');
        if (target.querySelector('[aria-expanded=true]')) revealCopy(target);
      }
    });
  }) : null;

  panels.forEach(panel => {
    observer?.observe(panel);
    panel.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') activate(panel);
    });
    panel.querySelector('button').addEventListener('click', () => activate(panel));
    panel.addEventListener('focusin', () => {
      panel.classList.remove('growth-panel-entering');
      activate(panel);
    });
  });
})();

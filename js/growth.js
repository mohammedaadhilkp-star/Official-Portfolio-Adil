(() => {
  const panels = [...document.querySelectorAll('.growth-panel')];
  const activate = active => panels.forEach(panel => {
    panel.querySelector('button').setAttribute('aria-expanded', String(panel === active));
  });
  panels.forEach(panel => {
    panel.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') activate(panel);
    });
    panel.querySelector('button').addEventListener('click', () => activate(panel));
    panel.addEventListener('focusin', () => activate(panel));
  });
})();

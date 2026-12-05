(() => {
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  document.querySelectorAll('.footer-luxury > .wrap').forEach((panel) => {
    const name = panel.querySelector('.footer-giant-watermark');
    const light = document.createElement('div');
    light.className = 'footer-card-light';
    light.setAttribute('aria-hidden', 'true');
    panel.prepend(light);
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    const render = () => {
      frame = 0;
      const bounds = panel.getBoundingClientRect();
      panel.style.setProperty('--footer-x', `${pointerX - bounds.left}px`);
      panel.style.setProperty('--footer-y', `${pointerY - bounds.top}px`);
      if (name) {
        const textBounds = name.getBoundingClientRect();
        name.style.setProperty('--name-x', `${pointerX - textBounds.left}px`);
        name.style.setProperty('--name-y', `${pointerY - textBounds.top}px`);
      }
    };
    panel.addEventListener('pointermove', (event) => {
      if (!finePointer.matches || event.pointerType === 'touch') return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      panel.classList.add('is-hovered');
      if (!frame) frame = requestAnimationFrame(render);
    });
    const reset = () => {
      panel.classList.remove('is-hovered');
      cancelAnimationFrame(frame);
      frame = 0;
    };
    panel.addEventListener('pointerleave', reset);
    panel.addEventListener('pointercancel', reset);
    window.addEventListener('blur', reset);
  });
})();

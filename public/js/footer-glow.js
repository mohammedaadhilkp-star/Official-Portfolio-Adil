(() => {
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function createGrid(panel) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return () => {};
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
    panel.prepend(canvas);

    const spacing = 24;
    let dots = [];
    let frame = 0;
    let lastTime = 0;
    function draw(time) {
      frame = 0;
      const dt = Math.min(2, (time - lastTime) / 16.67);
      lastTime = time;
      let moving = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#b6d6ff';
      for (const dot of dots) {
        dot.speed = (dot.speed - dot.offset * .08 * dt) * Math.pow(.8, dt);
        dot.offset += dot.speed * dt;
        if (Math.abs(dot.offset) + Math.abs(dot.speed) > .03) moving = true;
        else dot.offset = dot.speed = 0;
        ctx.globalAlpha = .13 + Math.min(.22, Math.abs(dot.offset) * .045);
        ctx.beginPath();
        ctx.arc(dot.x + dot.dx * dot.offset, dot.y + dot.dy * dot.offset, 1, 0, Math.PI * 2);
        ctx.fill();
      }
      if (moving) frame = requestAnimationFrame(draw);
    }

    new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      const width = panel.clientWidth;
      const height = panel.clientHeight;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * scale;
      canvas.height = height * scale;
      ctx.scale(scale, scale);
      dots = [];
      for (let y = spacing / 2; y < height; y += spacing) {
        for (let x = spacing / 2; x < width; x += spacing) {
          dots.push({ x, y, dx: 0, dy: 0, offset: 0, speed: 0 });
        }
      }
      draw(performance.now());
    }).observe(panel);

    return (x, y, click = false) => {
      if (reducedMotion.matches) return;
      const radius = click ? 150 : 100;
      for (const dot of dots) {
        const distance = Math.hypot(dot.x - x, dot.y - y);
        if (!distance || distance >= radius) continue;
        dot.dx = (dot.x - x) / distance;
        dot.dy = (dot.y - y) / distance;
        dot.speed = (click ? 3 : 1.2) * (1 - distance / radius);
      }
      if (!frame) {
        lastTime = performance.now();
        frame = requestAnimationFrame(draw);
      }
    };
  }

  document.querySelectorAll('.footer-luxury > .wrap').forEach((panel) => {
    const name = panel.querySelector('.footer-giant-watermark');
    const light = document.createElement('div');
    light.className = 'footer-card-light';
    light.setAttribute('aria-hidden', 'true');
    panel.prepend(light);
    const ripple = createGrid(panel);
    panel.addEventListener('pointerdown', (event) => {
      const bounds = panel.getBoundingClientRect();
      ripple(event.clientX - bounds.left, event.clientY - bounds.top, true);
    });
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    const render = () => {
      frame = 0;
      const bounds = panel.getBoundingClientRect();
      ripple(pointerX - bounds.left, pointerY - bounds.top);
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

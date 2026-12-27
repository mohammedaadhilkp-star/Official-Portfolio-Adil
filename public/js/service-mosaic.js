(() => {
  const canvas = document.querySelector('.service-mosaic');
  const ctx = canvas?.getContext('2d');
  if (!ctx) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const palette = ['#081636', '#0a2152', '#0d3179', '#1046ac', '#1763ed',
    '#3886ff', '#67b2ff', '#a5dbff'];
  let columns, rows, size, visible = false, frame = 0, last = 0;

  function paint(time) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < columns; i++) {
      const x = i / columns;
      const crest = .66 + .18 * Math.sin(x * 6 + time)
        + .085 * Math.cos(x * 11 - time * .7);
      const second = .31 + .19 * Math.cos(x * 5 - time * .8);
      for (let j = 0; j < rows; j++) {
        const y = j / rows;
        const wave = Math.exp(-32 * (y - crest) ** 2)
          + .52 * Math.exp(-45 * (y - second) ** 2);
        const shade = Math.min(palette.length - 1, Math.floor(wave * 6.8));
        ctx.fillStyle = palette[shade];
        ctx.fillRect(i * size, j * size, size - 2, size - 2);
      }
    }
  }

  function tick(now) {
    if (now - last >= 40) {
      paint(now * .00042);
      last = now;
    }
    frame = requestAnimationFrame(tick);
  }

  function sync() {
    cancelAnimationFrame(frame);
    if (!visible || document.hidden) return;
    if (reduced.matches) paint(0);
    else frame = requestAnimationFrame(tick);
  }

  function resize() {
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
    size = Math.max(14, Math.round(canvas.width / 64));
    columns = Math.ceil(canvas.width / size);
    rows = Math.ceil(canvas.height / size);
    paint(reduced.matches ? 0 : performance.now() * .00042);
  }

  resize();
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(canvas);
  reduced.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
})();

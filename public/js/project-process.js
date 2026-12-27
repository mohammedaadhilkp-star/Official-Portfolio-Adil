// A native-scroll journey: measure the stops so the marker follows the rail.
(() => {
  const route = document.querySelector('.process-route');
  if (!route) return;
  const stops = [...route.querySelectorAll('.process-stop')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let scheduled = false;
  function update() {
    scheduled = false;
    const start = stops[0].offsetTop + 24;
    const end = stops[stops.length - 1].offsetTop + 24;
    const length = end - start;
    const travelled = Math.max(0, Math.min(length, innerHeight * .55 - route.getBoundingClientRect().top - start));
    route.style.setProperty('--route-start', `${start}px`);
    route.style.setProperty('--route-length', `${length}px`);
    route.style.setProperty('--route-progress', `${travelled}px`);
    stops.forEach(stop => {
      const passed = stop.offsetTop + 24 <= start + travelled + 1;
      stop.classList.toggle('is-passed', passed && !reduced.matches);
    });
  }
  function schedule() {
    if (!scheduled) { scheduled = true; requestAnimationFrame(update); }
  }
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  reduced.addEventListener('change', schedule);
  new ResizeObserver(schedule).observe(route);
  document.fonts.ready.then(schedule);
  update();
})();

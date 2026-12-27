// A negative delay starts each bar at its own point in the wave.
const bars = document.querySelector('.gradient-bars');
if (bars) {
  for (let i = 0; i < 36; i++) {
    const bar = document.createElement('span');
    bar.style.animationDelay = `-${i * 0.38}s`;
    bars.append(bar);
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      bars.classList.toggle('is-paused', !entry.isIntersecting);
    }).observe(bars);
  }
}

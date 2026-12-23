// Standalone blog navigation.
const header = document.querySelector('.floating-header');
const toggle = document.querySelector('.mobile-toggle');
const navigation = document.querySelector('.nav-pill-track');
function updateHeader() { header.classList.toggle('is-scrolled', window.scrollY > 20); }
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();
function closeMenu() { toggle.setAttribute('aria-expanded', 'false'); navigation.classList.remove('is-open'); }
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('is-open', open);
});
document.querySelector('.menu-backdrop').addEventListener('click', closeMenu);
navigation.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });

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

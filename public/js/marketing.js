if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('entered');
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll('.marketing').forEach(section => {
    section.querySelectorAll('.method details').forEach((step, index) => {
      step.style.setProperty('--delay', index * 80 + 'ms');
    });
    observer.observe(section);
  });
}

const stages = document.querySelectorAll('#framework details');
const tiers = document.querySelectorAll('.funnel .tier');
tiers.forEach((tier, index) => {
  const stage = stages[index];
  tier.parentElement.style.setProperty('--delay', index * 85 + 'ms');
  // One filament spacing completes a seamless turn of the repeating mesh.
  const [top, bottom] = tier.querySelectorAll('ellipse');
  function point(rim, angle) {
    const x = rim.rx.baseVal.value * Math.cos(angle);
    const y = rim.cy.baseVal.value + rim.ry.baseVal.value * Math.sin(angle);
    return [x.toFixed(2), y.toFixed(2)];
  }
  const mesh = document.createElementNS(tier.namespaceURI, 'path');
  mesh.classList.add('filaments');
  function meshAt(phase) {
    return Array.from({ length: 92 }, (_, line) => {
      const angle = (line + phase) * Math.PI / 46;
      return 'M' + point(top, angle) + 'L' + point(bottom, angle + .32);
    }).join('');
  }
  mesh.setAttribute('d', meshAt(0));
  const spin = document.createElementNS(tier.namespaceURI, 'animate');
  spin.setAttribute('attributeName', 'd');
  spin.setAttribute('values', [0, .5, 1].map(meshAt).join(';'));
  spin.setAttribute('dur', '0.52s');
  spin.setAttribute('repeatCount', 'indefinite');
  mesh.append(spin);
  tier.append(mesh);
  tier.addEventListener('click', () => {
    stage.open = true;
    if (stage.getBoundingClientRect().bottom > innerHeight) {
      stage.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }
  });
  stage.addEventListener('toggle', () => tier.classList.toggle('selected', stage.open));
});

const funnelGraphic = document.querySelector('#framework .funnel');
if (funnelGraphic && funnelGraphic.pauseAnimations) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = true;
  function syncRotation() {
    if (visible && !reducedMotion.matches) funnelGraphic.unpauseAnimations();
    else funnelGraphic.pauseAnimations();
  }
  reducedMotion.addEventListener('change', syncRotation);
  syncRotation();
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncRotation();
    }).observe(funnelGraphic);
  }
}

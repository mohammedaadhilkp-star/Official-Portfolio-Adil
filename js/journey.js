/* Keep the original blue experience path tied directly to native scroll. */
(() => {
  'use strict';
  const map=document.querySelector('.journey-map');
  const mask=map?.querySelector('.journey-fill-mask');
  const road=map?.querySelector('.journey-road');
  if(!map||!mask||!road)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const fullHeight=road.viewBox.baseVal.height||1400;
  let frame=0;
  function update(){
    frame=0;
    const rect=map.getBoundingClientRect();
    const progress=reduced.matches?1:Math.max(0,Math.min(1,(innerHeight*.7-rect.top)/Math.max(1,rect.height)));
    map.style.setProperty('--journey-progress',String(progress));
    // SVG coordinates avoid browser differences in CSS transforms on clip paths.
    mask.setAttribute('height',String(fullHeight*progress));
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(update);}
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule);
  addEventListener('pageshow',schedule);
  reduced.addEventListener('change',schedule);
  update();
})();

/* Ease the blue path toward native scroll without intercepting gestures. */
(() => {
  'use strict';
  const map=document.querySelector('.journey-map');
  const mask=map?.querySelector('.journey-fill-mask');
  const road=map?.querySelector('.journey-road');
  if(!map||!mask||!road)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const fullHeight=road.viewBox.baseVal.height||1400;
  let frame=0, previous=0, progress=null;
  function update(now){
    frame=0;
    const rect=map.getBoundingClientRect();
    const target=reduced.matches?1:Math.max(0,Math.min(1,(innerHeight*.7-rect.top)/Math.max(1,rect.height)));
    if(progress===target)return;
    const dt=Math.min(32,Math.max(1,now-previous));
    previous=now;
    progress=progress===null||reduced.matches?target:
      target+(progress-target)*Math.exp(-dt/65);
    if(Math.abs(target-progress)*rect.height<.2)progress=target;
    mask.setAttribute('height',String(fullHeight*progress));
    if(progress!==target)schedule();
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(update);}
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule);
  addEventListener('pageshow',schedule);
  reduced.addEventListener('change',schedule);
  schedule();
})();

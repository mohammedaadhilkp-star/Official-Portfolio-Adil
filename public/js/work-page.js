(() => {
'use strict';
const works = [
    ['Eatoz · Real Smash Taste',0,0,1120,1400,'eatoz-real-smash.jpg'],
    ['Urbanhub Innovations · Christmas',0,0,1120,1400,'urbanhub-christmas.jpg'],
    ['Eatoz · Burger and fries',0,0,1120,1400,'eatoz-burger-and-fries.jpg'],
    ['Eatoz · Retro diner',0,0,1050,1400,'eatoz-retro-diner.jpg'],
    ['Eatoz · Burger packaging',0,0,1120,1400,'eatoz-packaging.jpg'],
    ['Coconut water campaign',1220,28,400,355],
    ['Finder app concept',553,111,275,335],
    ['Noir Élan perfume campaign',810,266,320,366],
    ['Brand identity study',423,526,263,356],
    ['Purple app identity',731,725,326,382],
    ['Chickart fried chicken creative',1170,464,383,388],
    ['Chickart launch campaign',1645,218,405,382],
    ['App icon visual',1950,44,397,345],
    ['Academy admissions campaign',1995,477,387,393],
    ['Urbanhub website creative',2819,90,280,330],
    ['Food photography campaign',2440,264,352,363],
    ['Biryani menu creative',2906,500,302,382],
    ['Website design promotion',2502,733,344,389],
    ['Coconut water product visual',711,1211,331,388],
    ['Career skills campaign',1649,1201,383,413],
    ['Urbanhub ecommerce creative',2010,971,391,399],
    ['Chickart burger campaign',2020,1495,379,406],
    ['Chickart website design',2490,1245,384,393],
    ['Ecommerce mobile experience',2486,1755,366,365],
    ['Noir Élan product branding',2920,1971,279,368],
    ['Academy course creative',380,980,263,379],
    ['Football poster study',383,1454,258,365],
    ['Helmet product campaign',426,1914,283,331],
    ['Football tribute artwork',835,2166,306,319]
  ];
const canvas = document.querySelector('.creative-canvas');
const section = document.querySelector('.creative-scroll');
const stage = document.querySelector('.creative-stage');
const dialog = document.querySelector('.creative-dialog');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let opener;
function art(work, fit = 'contain') {
 const [,x,y,w,h,file] = work; const el = document.createElement('span');
 el.className = 'creative-art';
 if (file) {
   el.style.backgroundImage = `url("/assets/work/${file}")`;
   el.style.backgroundSize = fit;
   el.style.backgroundPosition = 'center';
   return el;
 }
 el.style.backgroundImage = 'url("/assets/work/design-collage.jpg")';
 el.style.backgroundSize = `${3840/w*100}% ${2621/h*100}%`;
 el.style.backgroundPosition = `${x/(3840-w)*100}% ${y/(2621-h)*100}%`;
 return el;
}
const tiles = works.map((work,i) => {
 const button = document.createElement('button'); button.className = 'creative-tile'; button.setAttribute('aria-label',work[0]); button.setAttribute('aria-haspopup','dialog'); button.append(art(work, 'cover')); canvas.append(button);
 button.addEventListener('click', () => { opener = button; document.querySelector('#art-title').textContent = work[0]; document.querySelector('.creative-preview').replaceChildren(art(work)); dialog.showModal(); document.body.style.overflow = 'hidden'; });
 return button;
});
document.querySelector('.creative-close').onclick = () => dialog.close();
dialog.addEventListener('click',e => {if(e.target === dialog) dialog.close();});
dialog.addEventListener('close',() => {document.body.style.overflow = ''; opener?.focus({preventScroll:true});});
const $=s=>document.querySelector(s);
const names=['Ideas','Concepts','Colors','Typography','Layouts','Visuals','Creatives'];
const times=[9.65,10.8,11.55,12.25,13,14,15];
const menu=names.map((name,i)=>{
 const b=document.createElement('button');
 b.textContent=name;
 b.onclick=()=>seek(times[i]);
 $('aside').append(b);
 return b;
});
$('article button').onclick=()=>seek(9.7);
const clamp=x=>Math.max(0,Math.min(1,x));
function smooth(x){x=clamp(x);return x*x*(3-2*x)}
const duration=17;
let t=0;
const span=()=>section.offsetHeight-stage.offsetHeight;
function seek(value){
 window.scrollTo(0,span()*value/duration);
}
let previous;
function render(now){
 const target=duration*clamp(scrollY/Math.max(1,span()));
 const dt=Math.min(32,Math.max(1,now-previous));
 const mobile=stage.clientWidth<=900;
 t=!mobile||previous===undefined||reduced.matches?target:
   target+(t-target)*Math.exp(-dt/70);
 previous=now;
 if(Math.abs(t-target)<.00025)t=target;
 const drift=reduced.matches||dialog.open?0:1-smooth((t-1.6)/.5);
 const seconds=now/1000;
 const w=stage.clientWidth,h=stage.clientHeight,m=w/h<.8;
 const u=Math.min(w,h*1.52),pi=Math.PI;
 function show(el,a,b,d=.45){
   const alpha=smooth((t-a)/d)*smooth((b-t)/d);
   el.style.opacity=alpha;
   el.inert=alpha<.1;
   el.style.visibility=alpha?'visible':'hidden';
   return alpha;
 }
 for(const sel of ['h1','.intro'])show($(sel),-1,2.85);
 const copy=show($('article'),5.7,8.15);
 $('article').style.transform='translateY('+(1-copy)*45+'px)';
 show($('aside'),9,15.8);
 const current=times.reduce((k,v,i)=>t>=v-.22?i:k,0);
 menu.forEach((b,i)=>b.classList.toggle('active',i===current));
 show($('.message'),15.5,16.95);
 $('.message').style.transform='translateX('+(16-t)*90+'vw)';
 const cx=w*(m?.5:.675),cy=h*(m?.69:.51);
 // Fit the designs below the mobile menu, centring any partial row.
 const columns=!m||w/h>.59?6:5;
 const rows=Math.ceil(tiles.length/columns);
 const pitch=Math.min(w*.995/columns,h*.62/(rows*1.13));
 const grid=smooth((t-11.05)/.43)*smooth((12.19-t)/.44);
 const size=m?Math.min(w*1.01,h*(.57-.16*grid)):Math.min(w*.50,h*(1.07-.44*grid));
 tiles.forEach((tile,i)=>{
   const a=i*2.4+t*.48,j=i-11.5,r=.23+(i%5)*.065;
   // Each pose stores centre, depth, width, three rotations and opacity.
   let pose=[w*(.5+r*Math.cos(a)),h*(.52+.82*r*Math.sin(a)),85*Math.sin(a),u*(.075+.022*(i%4)),25*Math.sin(a),45*Math.cos(a),35*Math.sin(i+t),i<17?1:0];
   const phase=seconds*1.05+i*2.4;
   pose[0]+=(m?4:6)*drift*Math.cos(phase);
   pose[1]+=(m?9:12)*drift*Math.sin(phase);
   function move(start,duration,next){
     const f=smooth((t-start)/duration);
     if(f)pose=pose.map((v,k)=>v+(next[k]-v)*f);
   }
   const angle=i*pi/12+t*.7;
   move(2.12+i*.018,.85,[w*.5+u*.18*Math.sin(angle),h*.51+u*.05*Math.cos(angle),140*Math.cos(angle),u*.145,8,(i-12)*15+(t-3)*40+30,0,1]);
   const col=i%4-1.5,row=Math.floor(i/4)-2.5;
   const cell=m?w*.21:Math.max(w*.155,h*.18);
   move(3.8+i*.065,1.02,[w*(m?.5:.23)+cell*(col+.36*row),h*(m?.23:.5)+cell*(row*.96-col*.29),0,cell*.96,29,0,-17,1]);
   const b=i*pi/6+t*1.45;
   move(7.65+i*.042,.82,[cx+size*.43*Math.sin(b),cy+size*.08*Math.cos(b),size*.38*Math.cos(b),size*.215,-12,(i%12-6)*30+(t-9.5)*83-111,0,i<12?1:0]);
   const c=i*pi/8+t*.85,rad=i<16?.43:.22;
   move(10.17,.58,[cx+size*rad*Math.cos(c),cy+size*rad*Math.sin(c),0,size*(i<16?.145:.105),0,0,(i%16-8)*22.5+(t-11)*49+86,1]);
   const line=Math.floor(i/columns);
   const count=Math.min(columns,tiles.length-line*columns);
   const gridPitch=m?pitch:size*.158;
   const gridX=cx+(i%columns-(count-1)/2)*gridPitch;
   const gridY=(m?h*.68:cy)+(line-(rows-1)/2)*gridPitch*1.13;
   move(11.05,.43,[gridX,gridY,0,gridPitch*.97,0,0,0,1]);
   move(11.75,.44,[cx,cy+size*(i-5-(t-12.2)*2),0,size*.84,0,0,0,Math.abs(i-5)<3?1:0]);
   if(m){
     const field=Math.min(w,h*.57);
     move(12.47,.5,[cx+field*.62*Math.cos(a)*r,h*.68+field*.56*Math.sin(a)*r,j*9,field*.35,12,20*Math.sin(a),j,1]);
   }else move(12.47,.5,[cx+size*.34*Math.cos(a)*r,cy+size*.44*Math.sin(a)*r,j*14,size*.19,12,20*Math.sin(a),j,1]);
   move(13.28,.6,[cx,cy-size*1.3*smooth((t-13.95-i*.1)/.36),-i*18,size*.84,0,0,i*2,i<6?1:0]);
   const trail=t*4-i*.22;
   move(14.39,.48,[cx+size*.33*Math.cos(trail),cy+size*.49*Math.sin(trail),-i*3,size*.26,0,0,j,i<13?1:0]);
   move(15.35+i*.021,.75,[w*.5+u*.015*(i-3),h*.5,-i*8,u*.19,0,0,(i-3)*4,i<7?1:0]);
   const [x,y,z,width,rx,ry,rz,opacity]=pose;
   if(tile.hidden!==(opacity<.01))tile.hidden=opacity<.01;
   if(tile.hidden)return;
   tile.style.opacity=opacity;
   // Keep the raster size stable while the artwork moves through depth.
   const base=mobile?180:320;
   if(tile.style.width!==base+'px'){
     tile.style.width=base+'px';
     tile.style.height=base*1.13+'px';
   }
   tile.style.transform='translate3d('+x+'px,'+y+'px,'+z+'px) translate(-50%,-50%) rotateX('+rx+'deg) rotateY('+ry+'deg) rotateZ('+rz+'deg) scale('+(width/base)+')';
 });
 const crop=smooth((t-5.1)/.65)*smooth((8.48-t)/.68);
 const menuInset=m?37*smooth((t-8.6)/.45)*smooth((15.8-t)/.45):0;
 canvas.style.clipPath=menuInset?'inset('+menuInset+'% 0 0)':crop?'inset(0 '+(m?0:48*crop)+'% '+(m?50*crop:0)+'% 0)':'none';
 if(drift||t!==target) schedule();
}
let frame=0;
function schedule(){
 if(frame||document.hidden)return;
 frame=requestAnimationFrame(now=>{
   frame=0;
   render(now);
 });
}
addEventListener('scroll',schedule,{passive:true});
addEventListener('resize',schedule);
dialog.addEventListener('close',schedule);
document.addEventListener('visibilitychange',schedule);
reduced.addEventListener('change',schedule);
render(performance.now());
})();

const player = document.querySelector('.film-player');
const film = player.querySelector('video');
const filmReduced = matchMedia('(prefers-reduced-motion: reduce)');
const filmPreviews = [...document.querySelectorAll('.film-card video[data-src]')];
const visibleFilmPreviews = new Set();

function updateFilmPreviews() {
  const canAnimate = !filmReduced.matches && !navigator.connection?.saveData && !player.open && !document.hidden;
  for (const video of filmPreviews) {
    if (canAnimate && visibleFilmPreviews.has(video)) {
      if (!video.getAttribute('src')) video.src = video.dataset.src;
      if (video.paused) video.play().catch(() => {}); // Keep the poster if autoplay is blocked.
    } else {
      video.pause();
    }
  }
}

const filmObserver = new IntersectionObserver(entries => {
  for (const { target, intersectionRatio } of entries) {
    if (intersectionRatio >= 0.25) visibleFilmPreviews.add(target);
    else visibleFilmPreviews.delete(target);
  }
  updateFilmPreviews();
}, { threshold: 0.25 });
for (const video of filmPreviews) {
  video.addEventListener('playing', () => video.setAttribute('data-playing', ''));
  video.addEventListener('pause', () => video.removeAttribute('data-playing'));
  filmObserver.observe(video);
}
filmReduced.addEventListener('change', updateFilmPreviews);
document.addEventListener('visibilitychange', updateFilmPreviews);
new MutationObserver(updateFilmPreviews).observe(player, { attributes: true, attributeFilter: ['open'] });

const reelLink = player.querySelector('.film-reel-link');
document.querySelectorAll('button[data-film]').forEach(card => {
  card.addEventListener('click', () => {
    player.querySelector('h2').textContent = card.querySelector('[data-film-title], .film-title').textContent;
    film.poster = card.querySelector('img').src;
    film.src = card.dataset.film;
    reelLink.hidden = !card.hasAttribute('data-film-instagram');
    player.showModal();
    film.play().catch(() => {}); // Native controls remain available.
  });
});
player.querySelector('button').onclick = () => player.close();
player.addEventListener('click', event => {
  if (event.target === player) player.close();
});
player.addEventListener('close', () => {
  film.pause();
  film.removeAttribute('src');
  film.load();
  reelLink.hidden = true;
});

const motionRail = document.querySelector('.motion-work-rail');
const motionControls = document.querySelector('.motion-work-controls');
const motionReduced = matchMedia('(prefers-reduced-motion: reduce)');
const motionVideos = [...motionRail.querySelectorAll('video')];
const motionVisibility = new Map();
let motionIndex = 0;
let motionSelection = null;

function updateMotionPreviews() {
  const visible = motionVideos.filter(video => (motionVisibility.get(video) ?? 0) >= 0.6);
  const selected = motionVideos[motionIndex];
  const active = !motionReduced.matches && !navigator.connection?.saveData && !player.open && !document.hidden
    ? visible.includes(selected) ? selected : visible[0]
    : undefined;
  for (const video of motionVideos) {
    if (video === active) {
      if (!video.getAttribute('src')) video.src = video.dataset.src;
      if (video.paused) video.play().catch(() => {}); // Keep the poster if autoplay is blocked.
    } else {
      video.pause();
    }
  }
}

const motionObserver = new IntersectionObserver(entries => {
  for (const { target, intersectionRatio } of entries) motionVisibility.set(target, intersectionRatio);
  updateMotionPreviews();
}, { threshold: 0.6 });
for (const video of motionVideos) {
  video.addEventListener('playing', () => video.setAttribute('data-playing', ''));
  video.addEventListener('pause', () => video.removeAttribute('data-playing'));
  motionObserver.observe(video);
}
motionReduced.addEventListener('change', updateMotionPreviews);
document.addEventListener('visibilitychange', updateMotionPreviews);
new MutationObserver(updateMotionPreviews).observe(player, { attributes: true, attributeFilter: ['open'] });

const motionArrows = [...motionControls.querySelectorAll('button')];
const motionDots = document.querySelector('.motion-work-dots');
const motionDotButtons = [...motionDots.querySelectorAll('button')];
const motionCards = [...motionRail.children];

function motionScrollPositions() {
  const start = motionCards[0].offsetLeft;
  const limit = motionRail.scrollWidth - motionRail.clientWidth;
  return motionCards.map(card => Math.min(limit, card.offsetLeft - start));
}

function updateMotionNavigation() {
  const positions = motionScrollPositions();
  const closest = positions.reduce((index, position, candidate) =>
    Math.abs(position - motionRail.scrollLeft) <= Math.abs(positions[index] - motionRail.scrollLeft) ? candidate : index, 0);
  motionIndex = motionSelection ?? closest;
  motionArrows[0].disabled = motionIndex === 0;
  motionArrows[1].disabled = motionIndex === motionCards.length - 1;
  for (const [index, dot] of motionDotButtons.entries()) {
    if (index === motionIndex) dot.setAttribute('aria-current', 'true');
    else dot.removeAttribute('aria-current');
  }
  updateMotionPreviews();
}

function showMotionCard(index) {
  motionSelection = index;
  motionRail.scrollTo({
    left: motionScrollPositions()[index],
    behavior: motionReduced.matches ? 'instant' : 'smooth',
  });
  updateMotionNavigation();
}

for (const button of motionArrows) {
  button.addEventListener('click', () => showMotionCard(motionIndex + Number(button.dataset.motionStep)));
}
for (const [index, button] of motionDotButtons.entries()) {
  button.addEventListener('click', () => showMotionCard(index));
}
for (const event of ['pointerdown', 'wheel', 'keydown']) {
  motionRail.addEventListener(event, () => { motionSelection = null; }, { passive: true });
}
motionRail.addEventListener('scroll', updateMotionNavigation, { passive: true });
new ResizeObserver(updateMotionNavigation).observe(motionRail);
motionControls.hidden = false;
motionDots.hidden = false;
updateMotionNavigation();

const resultsRail = document.querySelector('.meta-rail');
const resultView = document.querySelector('.meta-view');
const resultCards = Array.from(resultsRail.children);
const reportTrack = document.querySelector('.meta-track');
const reportStage = reportTrack.firstElementChild;
const motionAllowed = matchMedia('(prefers-reduced-motion: no-preference)');
let reportStep = 0;
let stageTop = 0;
const reportCaption = reportStage.querySelector('.meta-current');
const dotBar = reportStage.querySelector('.meta-dots');
const reportDots = resultCards.map((card, index) => {
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.setAttribute('aria-label', 'Show ' + card.querySelector('.meta-caption p').textContent);
  dot.addEventListener('click', () => {
    if (reportStep) {
      const count = resultCards.length;
      let delta = (index - targetReport % count + count) % count;
      if (delta > count / 2) delta -= count;
      if (delta) turnReport(delta);
    } else {
      resultsRail.scrollTo({left:card.offsetLeft - resultCards[0].offsetLeft,
        behavior:motionAllowed.matches ? 'smooth' : 'instant'});
    }
  });
  dotBar.append(dot);
  return dot;
});
let selectedDot = -1;
function selectReportDot(index) {
  if (selectedDot === index) return;
  reportDots[selectedDot]?.removeAttribute('aria-current');
  reportDots[index].setAttribute('aria-current', 'true');
  selectedDot = index;
}
let reportPosition = 0;
let targetReport = 0;
let scrollIndex = 0;
let turnFrame = 0;
let autoSlide;
let reportsVisible = false;

function scheduleReport() {
  clearTimeout(autoSlide);
  if (!reportStep || !reportsVisible || document.hidden || resultView.open ||
      reportStage.matches(':focus-within')) return;
  autoSlide = setTimeout(() => turnReport(1), 3800);
}

function paintReports() {
  const width = resultCards[0].offsetWidth;
  const step = width + parseFloat(getComputedStyle(resultsRail).columnGap);
  const visibleLimit = (resultsRail.clientWidth + width) / 2;
  const count = resultCards.length;
  const center = ((Math.round(reportPosition) % count) + count) % count;
  resultCards.forEach((card, i) => {
    // Wrap the fourth card only after it has cleared the visible row.
    const d = ((i - reportPosition + count / 2) % count + count) % count - count / 2;
    card.style.transform = `translate3d(${d * step}px,0,0)`;
    card.inert = Math.abs(d * step) >= visibleLimit;
    card.querySelector('button').tabIndex = i === center ? 0 : -1;
  });
  selectReportDot(center);
  const label = resultCards[center].querySelector('.meta-caption p').textContent;
  if (reportCaption.textContent !== label) reportCaption.textContent = label;
}

function renderReports() {
  if (!reportStep) return;
  const offset = (stageTop - reportTrack.getBoundingClientRect().top) / reportStep;
  const next = Math.max(0, Math.min(resultCards.length - 1, Math.round(offset)));
  if (next !== scrollIndex) {
    turnReport(next - scrollIndex);
    scrollIndex = next;
  }
}
function configureReports() {
  reportTrack.classList.toggle('is-spatial', motionAllowed.matches);
  const available = innerHeight - reportStage.offsetHeight;
  reportStep = motionAllowed.matches && available >= 78 ? Math.round(innerHeight * .65) : 0;
  reportTrack.classList.toggle('is-spatial', !!reportStep);
  stageTop = Math.max(78, Math.round(available / 2));
  reportTrack.style.setProperty('--report-top', stageTop + 'px');
  reportTrack.style.setProperty('--report-travel', reportStep * (resultCards.length - 1) + 'px');
  if (reportStep) {
    resultsRail.scrollLeft = 0;
    paintReports();
    renderReports();
  } else {
    cancelAnimationFrame(turnFrame);
    turnFrame = scrollIndex = targetReport = reportPosition = 0;
    resultCards.forEach(card => {
      card.style.removeProperty('transform');
      card.querySelector('button').removeAttribute('tabindex');
      card.inert = false;
    });
    updateRailDots();
  }
  scheduleReport();
}
function turnReport(direction) {
  if (!reportStep) return;
  cancelAnimationFrame(turnFrame);
  const from = reportPosition;
  targetReport += direction;
  const start = performance.now();
  function animate(now) {
    const t = Math.max(0, Math.min(1, (now - start) / 650));
    reportPosition = from + (targetReport - from) * t * t * (3 - 2 * t);
    paintReports();
    turnFrame = t < 1 ? requestAnimationFrame(animate) : 0;
  }
  turnFrame = requestAnimationFrame(animate);
  scheduleReport();
}
new IntersectionObserver(([entry]) => {
  reportsVisible = entry.intersectionRatio >= .6;
  scheduleReport();
}, {threshold:.6}).observe(resultsRail);
document.addEventListener('visibilitychange', scheduleReport);
reportStage.addEventListener('focusin', scheduleReport);
reportStage.addEventListener('focusout', () => requestAnimationFrame(scheduleReport));
resultView.addEventListener('close', scheduleReport);
let swipeTotal = 0;
let lastSwipe = -Infinity;
let swipeHandled = false;
reportStage.addEventListener('wheel', event => {
  if (!reportStep || event.ctrlKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
  event.preventDefault();
  // Trackpad momentum emits many events for a single swipe.
  if (event.timeStamp - lastSwipe > 160) {
    swipeTotal = 0;
    swipeHandled = false;
  }
  lastSwipe = event.timeStamp;
  if (swipeHandled) return;
  swipeTotal += event.deltaX * (event.deltaMode === 1 ? 16 : 1);
  if (Math.abs(swipeTotal) >= 24) {
    turnReport(Math.sign(swipeTotal));
    swipeHandled = true;
  }
}, { passive:false });
let reportFrame;
addEventListener('scroll', () => {
  if (!reportStep || reportFrame) return;
  reportFrame = requestAnimationFrame(() => { reportFrame = 0; renderReports(); });
}, {passive:true});
addEventListener('resize', configureReports);
motionAllowed.addEventListener('change', configureReports);
document.fonts.ready.then(configureReports);
resultsRail.addEventListener('keydown', event => {
  if (!reportStep || !['ArrowLeft','ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  turnReport(event.key === 'ArrowRight' ? 1 : -1);
});
configureReports();
function updateRailDots() {
  if (reportStep) return;
  const step = resultCards[1].offsetLeft - resultCards[0].offsetLeft;
  if (step) selectReportDot(Math.max(0, Math.min(resultCards.length - 1, Math.round(resultsRail.scrollLeft / step))));
}
resultsRail.addEventListener('scroll', updateRailDots, {passive:true});
new ResizeObserver(updateRailDots).observe(resultsRail);
resultsRail.querySelectorAll('button').forEach(button => {
  button.addEventListener('click', () => {
    const card = button.closest('.meta-card');
    const label = card.querySelector('.meta-caption p').textContent;
    const report = card.querySelector('.meta-preview').firstElementChild.cloneNode(true);
    if (report.tagName === 'IMG') {
      report.loading = 'eager';
      report.alt = label + ' — ' + button.textContent;
    }
    const screenshot = report.querySelector('img[loading="lazy"]');
    if (screenshot) screenshot.loading = 'eager';
    resultView.querySelector('h3').textContent = label;
    resultView.querySelector('.meta-content').replaceChildren(report);
    clearTimeout(autoSlide);
    resultView.showModal();
  });
});
resultView.addEventListener('click', event => {
  if (event.target === resultView) resultView.close();
});

// Keep touch scrolling native and let mouse users drag the reports.
let reportDrag;
resultsRail.addEventListener('dragstart', event => event.preventDefault());
resultsRail.addEventListener('pointerdown', event => {
  if ((!reportStep && event.pointerType !== 'mouse') || event.button !== 0) return;
  clearTimeout(autoSlide);
  reportDrag = { id:event.pointerId, x:event.clientX, left:resultsRail.scrollLeft };
});
resultsRail.addEventListener('pointermove', event => {
  if (reportDrag?.id !== event.pointerId || !event.buttons) return;
  const delta = event.clientX - reportDrag.x;
  if (!reportDrag.active) {
    if (Math.abs(delta) < 6) return;
    reportDrag.active = true;
    resultsRail.setPointerCapture(event.pointerId);
    resultsRail.classList.add('is-dragging');
  }
  if (!reportStep) resultsRail.scrollLeft = reportDrag.left - delta;
});
function finishReportDrag(event) {
  if (reportDrag?.id !== event.pointerId) return;
  const drag = reportDrag;
  reportDrag = null;
  scheduleReport();
  if (!drag.active) return;
  if (reportStep) {
    resultsRail.classList.remove('is-dragging');
    const dx = drag.x - event.clientX;
    if (event.type === 'pointerup' && Math.abs(dx) > 28) turnReport(Math.sign(dx));
    return;
  }
  const step = resultCards[1].offsetLeft - resultCards[0].offsetLeft;
  const distance = drag.x - event.clientX;
  const slides = Math.abs(distance) < 30 ? 0 : Math.sign(distance) * Math.max(1, Math.round(Math.abs(distance) / step));
  resultsRail.classList.remove('is-dragging');
  resultsRail.scrollTo({left:drag.left + slides * step, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
}
resultsRail.addEventListener('pointerup', finishReportDrag);
resultsRail.addEventListener('pointercancel', finishReportDrag);

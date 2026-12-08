/* Stable scroll reveals: preserve each text element's layout and gradient paint. */
(() => {
  'use strict';
  if(!('IntersectionObserver' in window)||!Element.prototype.animate)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const selector='main h1,main h2,main h3,main h4,main p,main li,main blockquote,main dt,main dd,footer h2,footer h3,footer p,[data-text-fx]';
  const exclude='nav,button,input,textarea,select,[aria-hidden="true"],[data-text-fx="off"],.name-track,.video-marquee-track,.global-visual,.work-dome,.work-art-dialog,.bento-stat-giant,.card-stat,.footer-name-highlight';
  const registered=new WeakSet(),played=new WeakSet(),active=new Map();
  function finish(el){
    const animation=active.get(el);active.delete(el);
    // Restore the visible base style before releasing an animation's fill state.
    el.classList.remove('text-fx-pending');
    animation?.cancel();
  }
  function reveal(el){
    if(played.has(el))return;
    played.add(el);observer.unobserve(el);
    if(reduced.matches){finish(el);return;}
    const heading=/^H[1-4]$/.test(el.tagName);
    try{
      // A single layer preserves natural word spacing, line breaks, inline colours
      // and background-clip:text. No DOM splitting or per-word blur layers.
      const animation=el.animate([
        {opacity:0,transform:`translateY(${heading?18:10}px)`},
        {opacity:1,transform:'translateY(0)'}
      ],{duration:heading?820:650,easing:'cubic-bezier(.25,.46,.45,.94)',fill:'both'});
      active.set(el,animation);
      animation.finished.then(()=>{if(active.get(el)===animation)finish(el);}).catch(()=>{
        if(active.get(el)===animation)finish(el);
      });
    }catch{finish(el);}
  }
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting)reveal(entry.target);});
  },{threshold:0,rootMargin:'0px 0px -40px 0px'});
  function register(root){
    const candidates=root.matches?.(selector)?[root,...root.querySelectorAll(selector)]:root.querySelectorAll(selector);
    candidates.forEach(el=>{
      if(registered.has(el)||!el.textContent.trim()||el.closest(exclude)||el.parentElement?.closest('.text-fx'))return;
      if(el.matches('li,blockquote')&&el.querySelector('p,h2,h3,h4'))return;
      registered.add(el);el.classList.add('text-fx');
      const bounds=el.getBoundingClientRect();
      // Text already on screen stays readable; lower sections are armed before
      // they enter, avoiding a visible -> hidden -> visible flash on scroll.
      if(bounds.top<innerHeight-40||reduced.matches){played.add(el);return;}
      el.classList.add('text-fx-pending');observer.observe(el);
    });
  }
  register(document);
  new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(node=>{
    if(node.nodeType===1&&!node.closest('.text-fx'))register(node);
  }))).observe(document.body,{childList:true,subtree:true});
  function finishActive(){[...active.keys()].forEach(finish);}
  reduced.addEventListener('change',()=>{
    if(!reduced.matches)return;
    finishActive();
    document.querySelectorAll('.text-fx-pending').forEach(el=>{played.add(el);observer.unobserve(el);finish(el);});
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)finishActive();});
  addEventListener('pagehide',finishActive);
  document.addEventListener('focusin',event=>{
    const el=event.target.closest('.text-fx');
    if(el){played.add(el);observer.unobserve(el);finish(el);}
  });
})();

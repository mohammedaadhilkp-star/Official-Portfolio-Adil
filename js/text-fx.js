/* Scroll entrances inspired by Motion Text FX: blur, rise and word stagger.
   Content remains readable without JS, and original text / inline links survive. */
(() => {
  'use strict';
  if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const selector = 'main h1,main h2,main h3,main h4,main p,main li,main blockquote,main dt,main dd,footer h2,footer h3,footer p,[data-text-fx]';
  const exclude = 'nav,button,input,textarea,select,[aria-hidden="true"],[data-text-fx="off"],.name-track,.video-marquee-track,.global-visual,.work-dome,.work-art-dialog,.bento-stat-giant,.card-stat,.footer-name-highlight';
  const registered = new WeakSet(), played = new WeakSet(), active = new Map();
  const easing = 'cubic-bezier(.22,1,.36,1)';
  const softBlur=matchMedia('(min-width: 900px)').matches;
  function animate(el) {
    if(played.has(el)||el.closest('[hidden],dialog:not([open])'))return;
    played.add(el);observer.unobserve(el);
    if(reduced.matches)return;
    const heading=/^H[1-4]$/.test(el.tagName);
    const animations=[];
    try{
    if(heading){
      let words=[...el.querySelectorAll('text-fx-word')];
      if(!words.length){
        const nodes=[], walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
        while(walker.nextNode()){
          const node=walker.currentNode;
          if(node.textContent.trim()&&!node.parentElement.closest('svg,[aria-hidden="true"],text-fx-word'))nodes.push(node);
        }
        nodes.forEach(node=>{
          const fragment=document.createDocumentFragment();
          node.textContent.split(/(\s+)/).forEach(part=>{
            if(!part.trim()){fragment.append(document.createTextNode(part));return;}
            // Custom inline element avoids the site's decorative span selectors.
            const word=document.createElement('text-fx-word');word.textContent=part;fragment.append(word);
          });
          node.replaceWith(fragment);
        });
        words=[...el.querySelectorAll('text-fx-word')];
      }
      const stagger=Math.min(35,210/Math.max(1,words.length-1));
      words.forEach((word,i)=>animations.push(word.animate([
        {opacity:0,filter:softBlur?'blur(3px)':'none',transform:'translateY(16px)'},
        {opacity:1,filter:softBlur?'blur(0px)':'none',transform:'translateY(0)'}
      ],{duration:600,delay:i*stagger,easing,fill:'backwards'})));
    }else{
      animations.push(el.animate([
        {opacity:0,transform:'translateY(10px)'},
        {opacity:1,transform:'translateY(0)'}
      ],{duration:480,easing,fill:'backwards'}));
    }
    }catch{animations.forEach(animation=>animation.cancel());return;}
    active.set(el,animations);
    Promise.all(animations.map(animation=>animation.finished.catch(()=>{}))).then(()=>{
      if(active.get(el)===animations){animations.forEach(animation=>animation.cancel());active.delete(el);}
    });
  }
  // Reveal once per page visit; viewport-edge changes never reset readable text.
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting)animate(entry.target);});
  },{threshold:0,rootMargin:'0px 0px -20px 0px'});
  function register(root){
    const candidates=root.matches?.(selector)?[root,...root.querySelectorAll(selector)]:root.querySelectorAll(selector);
    candidates.forEach(el=>{
      if(registered.has(el)||!el.textContent.trim()||el.closest(exclude)||el.parentElement?.closest('.text-fx'))return;
      // A list item containing its own paragraph is animated through that paragraph.
      if(el.matches('li,blockquote')&&el.querySelector('p,h2,h3,h4'))return;
      registered.add(el);el.classList.add('text-fx');observer.observe(el);
    });
  }
  register(document);
  // Reviews and other cards can be inserted after initial page load.
  new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(node=>{
    if(node.nodeType===1&&!node.matches('text-fx-word')&&!node.closest('.text-fx'))register(node);
  }))).observe(document.body,{childList:true,subtree:true});
  function finishActive(){active.forEach(animations=>animations.forEach(animation=>animation.cancel()));active.clear();}
  reduced.addEventListener('change',()=>{if(reduced.matches)finishActive();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)finishActive();});
  addEventListener('pagehide',finishActive);
  document.addEventListener('focusin',event=>{
    const el=event.target.closest('.text-fx');
    if(el){active.get(el)?.forEach(animation=>animation.cancel());active.delete(el);played.add(el);}
  });
})();

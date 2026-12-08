/* Scroll entrances inspired by Motion Text FX: blur, rise and word stagger.
   Content remains readable without JS, and original text / inline links survive. */
(() => {
  'use strict';
  if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const selector = 'main h1,main h2,main h3,main h4,main p,main li,main blockquote,main dt,main dd,footer h2,footer h3,footer p,[data-text-fx]';
  const exclude = 'nav,button,input,textarea,select,[aria-hidden="true"],[data-text-fx="off"],.name-track,.video-marquee-track,.global-visual,.work-dome,.work-art-dialog,.bento-stat-giant,.card-stat,.footer-name-highlight';
  const registered = new WeakSet(), played = new WeakSet(), active = new Map();
  const easing = 'cubic-bezier(.16,1,.3,1)';
  function animate(el) {
    if(reduced.matches || played.has(el) || el.closest('[hidden],dialog:not([open])'))return;
    played.add(el);
    const heading=/^H[1-4]$/.test(el.tagName);
    const animations=[];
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
      const stagger=Math.min(42,280/Math.max(1,words.length-1));
      words.forEach((word,i)=>animations.push(word.animate([
        {opacity:0,filter:'blur(7px)',transform:'translate3d(0,22px,0) rotateX(-12deg)'},
        {opacity:1,filter:'blur(0px)',transform:'translate3d(0,0,0) rotateX(0deg)'}
      ],{duration:760,delay:i*stagger,easing,fill:'backwards'})));
    }else{
      animations.push(el.animate([
        {opacity:0,transform:'translate3d(0,14px,0)'},
        {opacity:1,transform:'translate3d(0,0,0)'}
      ],{duration:640,delay:65,easing,fill:'backwards'}));
    }
    active.set(el,animations);
    Promise.all(animations.map(animation=>animation.finished.catch(()=>{}))).then(()=>{
      if(active.get(el)===animations)active.delete(el);
    });
  }
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting)animate(entry.target);
      // Replay only after scrolling back above a section, avoiding edge flicker.
      else if(entry.boundingClientRect.top>innerHeight-64){
        active.get(entry.target)?.forEach(animation=>animation.cancel());
        active.delete(entry.target);played.delete(entry.target);
      }
    });
  },{threshold:.08,rootMargin:'0px 0px -24px 0px'});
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
  reduced.addEventListener('change',()=>{
    if(reduced.matches){active.forEach(animations=>animations.forEach(animation=>animation.cancel()));active.clear();}
  });
  document.addEventListener('focusin',event=>{
    const el=event.target.closest('.text-fx');
    if(el){active.get(el)?.forEach(animation=>animation.cancel());active.delete(el);played.add(el);}
  });
})();

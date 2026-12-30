/* Motion Text FX-inspired blur reveals. Preserve gradients, links and whitespace. */
(() => {
  'use strict';
  if(!('IntersectionObserver' in window)||!Element.prototype.animate)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const desktop=matchMedia('(min-width: 900px)');
  const selector='main h1,main h2,main h3,main h4,main p,main li,main blockquote,main dt,main dd,footer h2,footer h3,footer p,[data-text-fx]';
  const exclude='nav,button,input,textarea,select,[aria-hidden="true"],[data-text-fx="off"],.name-track,.video-marquee-track,.global-visual,.work-dome,.work-art-dialog,.bento-stat-giant,.card-stat,.footer-name-highlight';
  const registered=new WeakSet(),played=new WeakSet(),active=new Map(),prepared=new WeakMap();
  const easing='cubic-bezier(.22,.61,.36,1)';
  function finish(el){
    const animations=active.get(el)||[];active.delete(el);
    el.classList.remove('text-fx-pending');
    animations.forEach(animation=>animation.cancel());
  }
  function hasGradient(el){
    // Filtering a child layer of background-clip:text breaks paint in some browsers.
    return [el,...el.querySelectorAll('span,em,strong')].some(node=>{
      const style=getComputedStyle(node);
      return style.backgroundClip?.includes('text')||style.webkitBackgroundClip==='text';
    });
  }
  function prepare(el){
    if(prepared.has(el))return prepared.get(el);
    const heading=/^H[1-4]$/.test(el.tagName);
    if(hasGradient(el)||el.childElementCount>12||el.textContent.length>900){
      const result={heading,words:[]};prepared.set(el,result);return result;
    }
    const nodes=[],walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
    while(walker.nextNode()){
      const node=walker.currentNode;
      if(node.textContent.trim()&&!node.parentElement.closest('svg,[aria-hidden="true"],text-fx-word'))nodes.push(node);
    }
    nodes.forEach(node=>{
      const fragment=document.createDocumentFragment();
      // Keep every original whitespace node, <br>, inline colour and link intact.
      node.textContent.split(/(\s+)/).forEach(part=>{
        if(!part.trim()){fragment.append(document.createTextNode(part));return;}
        const word=document.createElement('text-fx-word');word.textContent=part;fragment.append(word);
      });
      node.replaceWith(fragment);
    });
    const result={heading,words:[...el.querySelectorAll('text-fx-word')]};prepared.set(el,result);return result;
  }
  function reveal(el,replay=false){
    if(played.has(el)&&!replay)return;
    if(replay)finish(el);
    played.add(el);observer.unobserve(el);
    if(reduced.matches){finish(el);return;}
    const animations=[];
    try{
      const {heading,words}=prepare(el);
      const targets=words.length?words:[el];
      const spread=heading?240:180;
      const stagger=Math.min(heading?45:18,spread/Math.max(1,targets.length-1));
      targets.forEach((target,i)=>{
        const blur=desktop.matches?(heading?4:2):0;
        animations.push(target.animate([
          {opacity:0,filter:blur?`blur(${blur}px)`:'none',transform:`translateY(${heading?18:9}px)`},
          {opacity:1,filter:blur?'blur(0px)':'none',transform:'translateY(0)'}
        ],{duration:heading?740:580,delay:i*stagger,easing,fill:'both'}));
      });
      active.set(el,animations);
      // Child fill states now own visibility; release the pending parent immediately.
      el.classList.remove('text-fx-pending');
      Promise.all(animations.map(animation=>animation.finished.catch(()=>{}))).then(()=>{
        if(active.get(el)===animations)finish(el);
      });
    }catch{animations.forEach(animation=>animation.cancel());finish(el);}
  }
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting)reveal(entry.target);});
  },{threshold:0,rootMargin:'0px 0px -32px 0px'});
  function register(root){
    const candidates=root.matches?.(selector)?[root,...root.querySelectorAll(selector)]:root.querySelectorAll(selector);
    candidates.forEach(el=>{
      if(registered.has(el)||!el.textContent.trim()||el.closest(exclude)||el.parentElement?.closest('.text-fx'))return;
      if(el.matches('li,blockquote')&&el.querySelector('p,h2,h3,h4'))return;
      registered.add(el);el.classList.add('text-fx');
      // Direct anchor visits must not hide text already above the viewport.
      if(reduced.matches||el.getBoundingClientRect().bottom<0){played.add(el);return;}
      prepare(el);el.classList.add('text-fx-pending');observer.observe(el);
    });
  }
  document.addEventListener('growth-copy-reveal',event=>{
    const copy=event.target;
    if(reduced.matches||copy.contains(document.activeElement))return;
    copy.querySelectorAll('h3,p').forEach(el=>{
      if(el.textContent.trim())reveal(el,true);
    });
  });
  register(document);
  new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(node=>{
    if(node.nodeType===1&&!node.matches('text-fx-word')&&!node.closest('.text-fx'))register(node);
  }))).observe(document.body,{childList:true,subtree:true});
  function finishActive(){[...active.keys()].forEach(finish);}
  reduced.addEventListener('change',()=>{
    if(!reduced.matches)return;
    finishActive();document.querySelectorAll('.text-fx-pending').forEach(el=>{played.add(el);observer.unobserve(el);finish(el);});
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)finishActive();});
  addEventListener('pagehide',finishActive);
  document.addEventListener('focusin',event=>{
    const el=event.target.closest('.text-fx');if(el){played.add(el);observer.unobserve(el);finish(el);}
  });
})();

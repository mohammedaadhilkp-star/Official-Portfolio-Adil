/* Cylinder-projected video rail, with momentum and accessible Instagram playback. */
(() => {
  'use strict';
  const rail=document.querySelector('.bend-carousel');
  if(!rail)return;
  const section=document.querySelector('#videos'),cards=[...rail.querySelectorAll('.bend-card')];
  const toolbar=section.querySelector('.bend-toolbar'),pause=section.querySelector('.bend-pause'),count=section.querySelector('.bend-count');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)'),dialog=section.querySelector('.bend-dialog'),player=section.querySelector('.bend-dialog-player');
  let width=0,cw=0,ch=0,step=0,radius=0,focal=0,pos=0,velocity=0,target=null,frame=0,last=0;
  let visible=false,paused=reduced.matches,hover=false,focused=false,pointer=null,px=0,py=0,startX=0,startY=0,prevTime=0,lastManual=0;
  let index=0,opener=null,lastScrollProgress=null;
  const previews=cards.map((card,i)=>({video:card.querySelector('.bend-local-preview'),index:i,playing:false})).filter(item=>item.video);
  // Buffer the opening preview shortly before the carousel enters view.
  // The hero loads first; playback still waits until the card is visible.
  const storyPreview = previews[0]?.video;
  if (storyPreview) {
    const warmup = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || navigator.connection?.saveData || reduced.matches) return;
      if (!storyPreview.getAttribute('src')) {
        storyPreview.preload = 'auto';
        storyPreview.src = storyPreview.dataset.src;
        storyPreview.load();
      }
      warmup.disconnect();
    }, { rootMargin: '500px 0px' });
    warmup.observe(rail);
  }
  function syncPreviews(){
    previews.forEach(item=>{
      const {video}=item;
      const nearCentre=step>0&&Math.abs(wrap(item.index*step+pos,cards.length*step))<step*(width<650?.75:1.25);
      const shouldPlay=visible&&!document.hidden&&!dialog.open&&!paused&&!reduced.matches&&!navigator.connection?.saveData&&nearCentre;
      if(shouldPlay&&!item.playing&&!item.blocked){
        item.playing=true;video.muted=true;
        if(!video.getAttribute('src'))video.src=video.dataset.src;
        video.play().catch(error=>{
          if(error.name==='AbortError'||!item.playing)return;
          item.playing=false;item.blocked=true;
        });
      }else if(!shouldPlay){if(item.playing)video.pause();item.playing=false;item.blocked=false;}
    });
  }
  const wrap=(n,length)=>((n+length*.5)%length+length)%length-length*.5;
  const syncPause=()=>{if(!pause)return;pause.textContent=paused?'Resume motion':'Pause motion';pause.setAttribute('aria-pressed',String(paused));};
  function geometry(){
    const oldStep=step;width=rail.clientWidth;
    cw=Math.min(360,Math.max(180,width*(width<650?.59:.285)));ch=cw/.64;step=cw+22;
    if(oldStep)pos=pos/oldStep*step;
    radius=width*1.32;focal=width*.9;
    rail.style.height=`${Math.round(ch+105)}px`;
    cards.forEach(card=>{card.style.width=`${cw}px`;card.style.height=`${ch}px`;card.style.setProperty('--embed-scale',String(cw/360));});
    lastScrollProgress=scrollProgress();render();schedule();
  }
  function scrollProgress(){
    const rect=rail.getBoundingClientRect();
    // Keep the opening character centered until the rail passes mid-screen.
    return Math.max(0,(innerHeight-2*rect.top-rect.height-40)/(innerHeight+rect.height));
  }
  function onPageScroll(){
    const progress=scrollProgress();
    const delta=lastScrollProgress===null?0:progress-lastScrollProgress;
    lastScrollProgress=progress;
    if(!visible||paused||reduced.matches||dialog.open||pointer!==null)return;
    // Moving down the section advances the reel belt; moving up reverses it.
    pos-=delta*step*2;velocity=0;target=null;lastManual=performance.now();schedule();
  }
  addEventListener('scroll',onPageScroll,{passive:true});
  function project(along){const angle=along/radius,z=radius*(Math.cos(angle)-1),scale=focal/(focal-z);return {x:width/2+radius*Math.sin(angle)*scale,k:scale};}
  function render(){
    syncPreviews();
    const belt=cards.length*step,midY=(ch+105)/2;
    cards.forEach((card,i)=>{
      const along=wrap(i*step+pos,belt),left=project(along-cw/2),right=project(along+cw/2);
      const shown=Math.abs(along)<radius*1.52&&right.x>-cw&&left.x<width+cw;
      card.style.visibility=shown?'visible':'hidden';
      if(!shown)return;
      // Project both vertical edges onto the cylinder. The homography keeps
      // the whole media surface aligned with the bent rail, rather than tilting boxes.
      const g=(left.k/right.k-1)/cw,a=(right.x*(1+g*cw)-left.x)/cw;
      const topLeft=midY-ch/2*left.k,topRight=midY-ch/2*right.k;
      const b=(topRight*(1+g*cw)-topLeft)/cw;
      card.style.transform=`matrix3d(${a},${b},0,${g},0,${left.k},0,0,0,0,1,0,${left.x},${topLeft},0,1)`;
      card.style.zIndex=String(100-Math.round(Math.abs(along)/step));
      card.style.opacity=String(1-Math.min(.33,Math.abs(along)/Math.max(1,width)*.25));
    });
    const nearest=((Math.round(-pos/step)%cards.length)+cards.length)%cards.length;
    if(count&&(nearest!==index||!count.textContent)){index=nearest;count.textContent=`${String(index+1).padStart(2,'0')} / ${String(cards.length).padStart(2,'0')}`;}
  }
  function tick(time){
    frame=0;const dt=Math.min(40,time-(last||time));last=time;
    if(pointer===null){
      if(target!==null){
        const distance=target-pos;
        if(reduced.matches||Math.abs(distance)<.25){pos=target;target=null;velocity=0;}
        else pos+=distance*(1-Math.pow(.78,dt/16.67));
      }else if(Math.abs(velocity)>.005&&!reduced.matches){pos+=velocity*dt;velocity*=Math.pow(.92,dt/16.67);if(Math.abs(velocity)<=.005)target=Math.round(pos/step)*step;}
      else if(!paused&&!reduced.matches&&!hover&&!focused&&!dialog.open&&lastScrollProgress>0&&time-lastManual>1600)pos-=dt*.04;
    }
    render();
    if(visible&&!document.hidden&&(target!==null||Math.abs(velocity)>.005||(lastScrollProgress>0&&!paused&&!reduced.matches&&!hover&&!focused&&!dialog.open)))schedule();
  }
  function schedule(){if(!frame&&visible&&!document.hidden)frame=requestAnimationFrame(tick);}
  function move(direction){velocity=0;target=Math.round((target??pos)/step)*step-direction*step;lastManual=performance.now();if(reduced.matches){pos=target;target=null;render();}else schedule();}
  section.querySelector('.bend-prev')?.addEventListener('click',()=>move(-1));section.querySelector('.bend-next')?.addEventListener('click',()=>move(1));
  pause?.addEventListener('click',()=>{paused=!paused;velocity=0;target=null;syncPause();syncPreviews();schedule();});
  rail.addEventListener('pointerdown',event=>{
    if(event.button!==0||pointer!==null||event.target.closest('button,a'))return;
    pointer=event.pointerId;px=startX=event.clientX;py=startY=event.clientY;prevTime=performance.now();velocity=0;target=null;rail.classList.add('is-dragging');
  });
  rail.addEventListener('pointermove',event=>{
    if(event.pointerId!==pointer)return;
    const now=performance.now(),dx=event.clientX-px;
    if(!rail.hasPointerCapture(pointer)||px===startX){
      const distance=Math.abs(event.clientX-startX);
      if(distance<=8||distance<=Math.abs(event.clientY-startY))return;
      rail.setPointerCapture(pointer);
    }
    pos+=dx;velocity=reduced.matches?0:Math.max(-2,Math.min(2,dx/Math.max(8,now-prevTime)));
    px=event.clientX;py=event.clientY;prevTime=now;lastManual=now;render();
  });
  function release(event){
    if(event.pointerId!==pointer)return;
    pointer=null;rail.classList.remove('is-dragging');lastManual=performance.now();
    if(reduced.matches||Math.abs(velocity)<.02){velocity=0;target=Math.round(pos/step)*step;}
    schedule();
  }
  ['pointerup','pointercancel','lostpointercapture'].forEach(type=>rail.addEventListener(type,release));
  rail.addEventListener('wheel',event=>{
    if(Math.abs(event.deltaX)<=Math.abs(event.deltaY))return;
    event.preventDefault();pos-=event.deltaX;velocity=0;target=Math.round(pos/step)*step;lastManual=performance.now();render();schedule();
  },{passive:false});
  rail.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();move(event.key==='ArrowLeft'?-1:1);}});
  cards.forEach(card=>{
    card.addEventListener('mouseenter',()=>{hover=true;});
    card.addEventListener('mouseleave',()=>{hover=false;last=0;schedule();});
  });
  section.addEventListener('focusin',()=>{focused=true;});section.addEventListener('focusout',()=>queueMicrotask(()=>{focused=section.contains(document.activeElement);schedule();}));
  function openVideo(card,button){
    const reel=card.dataset.reel,local=card.dataset.video;
    if(!local&&!/^[A-Za-z0-9_-]+$/.test(reel||''))return;
    opener=button;velocity=0;target=null;
    const link=section.querySelector('.bend-instagram-link');
    section.querySelector('#bend-dialog-title').textContent=card.dataset.title||'AI video showcase';
    if(local){
      const video=document.createElement('video');video.controls=true;video.playsInline=true;video.preload='metadata';
      video.poster=card.querySelector('video').poster;video.src=local;
      video.setAttribute('aria-label',card.dataset.title||'Portfolio video');
      player.replaceChildren(video);dialog.showModal();video.play().catch(()=>{});
      link.href=local;link.textContent='Open video in a new tab';
    }else{
      const iframe=document.createElement('iframe');iframe.src=`https://www.instagram.com/reel/${reel}/embed/`;iframe.title='Instagram Reel player';iframe.allow='autoplay; encrypted-media; picture-in-picture';iframe.allowFullscreen=true;iframe.referrerPolicy='strict-origin-when-cross-origin';
      player.replaceChildren(iframe);dialog.showModal();link.href=`https://www.instagram.com/reel/${reel}/`;link.textContent='Watch this reel on Instagram';
    }
    syncPreviews();
  }
  cards.forEach(card=>card.querySelector('.bend-watch')?.addEventListener('click',event=>openVideo(card,event.currentTarget)));
  section.querySelector('.bend-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{const video=player.querySelector('video');if(video){video.pause();video.removeAttribute('src');video.load();}player.replaceChildren();opener?.focus();syncPreviews();last=0;schedule();});
  dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
  reduced.addEventListener('change',()=>{paused=reduced.matches;velocity=0;target=null;syncPause();render();schedule();});
  document.addEventListener('visibilitychange',()=>{syncPreviews();if(document.hidden){cancelAnimationFrame(frame);frame=0;}else{last=0;schedule();}});
  new ResizeObserver(geometry).observe(rail);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;syncPreviews();if(visible){last=0;schedule();}else{cancelAnimationFrame(frame);frame=0;}},{threshold:.1}).observe(rail);
  rail.classList.add('is-enhanced');toolbar.hidden=false;geometry();syncPause();
})();

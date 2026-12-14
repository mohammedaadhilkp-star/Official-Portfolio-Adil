/* Fan carousel for multiple client testimonials; a single review stays readable. */
(() => {
  'use strict';
  const section=document.querySelector('.reviews-riff-section');
  if(!section)return;
  const stage=section.querySelector('.reviews-riff-stage');
  const cards=[...stage.querySelectorAll('.review-riff-card')];
  if(cards.length<2){section.classList.add('is-single-review');return;}
  section.classList.remove('is-single-review');
  section.setAttribute('aria-roledescription','carousel');
  stage.tabIndex=0;stage.setAttribute('aria-label','Reviews. Drag left or right, scroll sideways with two fingers, or use arrow keys.');
  const mobile=matchMedia('(max-width: 700px)');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const prev=section.querySelector('.reviews-prev'),next=section.querySelector('.reviews-next');
  const dots=section.querySelector('.reviews-riff-dots'),count=section.querySelector('.reviews-riff-count');
  const pause=section.querySelector('.reviews-riff-pause'),status=section.querySelector('.reviews-riff-status');
  let index=0,frame=0,lastTime=0,position=0,target=null,pitch=0,visible=false,hover=false,focus=false,userPaused=true;
  let pointer=null,startX=0,startY=0,lastX=0,lastY=0,suppressClick=false,dragging=false,dragPosition=0,dragVelocity=0,dragTime=0;
  const wrap=n=>((n%cards.length)+cards.length)%cards.length;
  const dotButtons=cards.map((card,i)=>{
    const button=document.createElement('button');button.type='button';
    button.setAttribute('aria-label',`Show review ${i+1} from ${card.querySelector('.review-riff-author p').textContent}`);
    button.addEventListener('click',()=>go(i,true));dots?.append(button);return button;
  });
  function syncPause(){if(!pause)return;pause.textContent=userPaused?'Play autoplay':'Pause autoplay';pause.setAttribute('aria-pressed',String(userPaused));}
  function stop(){cancelAnimationFrame(frame);frame=0;lastTime=0;}
  function canCruise(){return !mobile.matches&&!reduced.matches&&!userPaused&&!hover&&!focus&&pointer===null;}
  function schedule(){
    if(!frame&&visible&&!document.hidden&&(target!==null||canCruise()))frame=requestAnimationFrame(tick);
  }
  function tick(time){
    frame=0;const dt=Math.min(40,time-(lastTime||time));lastTime=time;
    if(target!==null){
      const difference=target-position;
      if(reduced.matches||Math.abs(difference)<.001){position=target;target=null;}
      else position+=difference*(1-Math.pow(.79,dt/16.67));
    }else if(canCruise())position+=dt*.000085;
    render();schedule();
  }
  function render(){
    index=wrap(Math.round(position));
    cards.forEach((card,i)=>{
      if(mobile.matches){
        card.style.transform='none';card.style.zIndex='auto';card.style.opacity='1';
        card.style.visibility='visible';card.style.pointerEvents='auto';
        card.classList.toggle('is-active',i===index);card.removeAttribute('aria-hidden');
        card.setAttribute('aria-label',`Review ${i+1} of ${cards.length}`);
        return;
      }
      let delta=wrap(i-position);if(delta>cards.length/2)delta-=cards.length;
      const distance=Math.abs(delta),shown=distance<=3;
      const scale=1-Math.min(distance,2.5)*.12;
      card.style.transform=`translate3d(calc(-50% + ${delta*pitch}px), ${30+Math.min(distance,3)*23}px, 0) rotate(${Math.max(-11,Math.min(11,delta*7))}deg) scale(${scale})`;
      card.style.zIndex=String(100-Math.round(distance*10));card.style.opacity=String(Math.max(0,1-distance*.3));
      card.style.visibility=shown?'visible':'hidden';card.style.pointerEvents=shown?'auto':'none';
      card.classList.toggle('is-active',i===index);card.setAttribute('aria-hidden',String(i!==index));
      card.setAttribute('aria-label',`Review ${i+1} of ${cards.length}`);
    });
    dotButtons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
    if(count)count.textContent=`${String(index+1).padStart(2,'0')} / ${String(cards.length).padStart(2,'0')}`;
  }
  function layout(){
    pitch=cards[0].offsetWidth*(stage.clientWidth<700?.82:.84);
    stage.style.height=mobile.matches?'auto':`${Math.max(...cards.map(card=>card.offsetHeight))+130}px`;
    render();
    if(mobile.matches)stage.scrollLeft=cards[index].offsetLeft-cards[0].offsetLeft;
  }
  stage.addEventListener('scroll',()=>{
    if(!mobile.matches)return;
    const first=cards[0].offsetLeft;
    index=cards.reduce((best,card,i)=>Math.abs(card.offsetLeft-first-stage.scrollLeft)<Math.abs(cards[best].offsetLeft-first-stage.scrollLeft)?i:best,0);
    position=index;target=null;render();
  },{passive:true});
  mobile.addEventListener('change',()=>{stop();target=null;stage.scrollLeft=0;layout();schedule();});
  function go(destination,manual){
    const selected=wrap(destination);
    let distance=wrap(selected-position);if(distance>cards.length/2)distance-=cards.length;
    if(mobile.matches){
      stage.scrollTo({left:cards[selected].offsetLeft-cards[0].offsetLeft,behavior:reduced.matches?'instant':'smooth'});
      if(status)status.textContent=`Review ${selected+1} of ${cards.length}.`;
      return;
    }
    target=position+distance;
    if(manual){userPaused=true;syncPause();const name=cards[selected].querySelector('.review-riff-author p').textContent;status.textContent=`Review ${selected+1} of ${cards.length}, ${name}.`;}
    if(reduced.matches){position=target;target=null;render();}
    schedule();
  }
  prev.addEventListener('click',()=>go(index-1,true));next.addEventListener('click',()=>go(index+1,true));
  pause?.addEventListener('click',()=>{userPaused=!userPaused;if(userPaused){target=null;stop();}syncPause();schedule();});
  stage.addEventListener('wheel',event=>{
    // Trackpad sideways gestures move the rail; vertical scroll and pinch zoom stay native.
    if(mobile.matches||event.ctrlKey||pointer!==null||!pitch)return;
    const sideways=event.deltaX||(event.shiftKey?event.deltaY:0);
    if(!sideways||(!event.shiftKey&&Math.abs(event.deltaX)<=Math.abs(event.deltaY)))return;
    event.preventDefault();
    const unit=event.deltaMode===1?16:event.deltaMode===2?stage.clientWidth:1;
    target=null;dragVelocity=0;stop();position+=sideways*unit/pitch;render();schedule();
  },{passive:false});
  stage.addEventListener('keydown',event=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
    event.preventDefault();go(event.key==='Home'?0:event.key==='End'?cards.length-1:index+(event.key==='ArrowLeft'?-1:1),true);
  });
  cards.forEach((card,i)=>card.addEventListener('click',()=>{if(!suppressClick&&i!==index)go(i,true);}));
  stage.addEventListener('pointerdown',event=>{
    if(mobile.matches||event.button!==0||pointer!==null||!pitch)return;
    pointer=event.pointerId;startX=lastX=event.clientX;startY=lastY=event.clientY;
    dragging=false;dragPosition=position;dragVelocity=0;dragTime=performance.now();target=null;stop();
  });
  stage.addEventListener('pointermove',event=>{
    if(event.pointerId!==pointer)return;
    const dx=event.clientX-startX,dy=event.clientY-startY;
    if(!dragging){
      if(Math.abs(dx)<6||Math.abs(dx)<=Math.abs(dy))return;
      dragging=true;suppressClick=true;stage.setPointerCapture(pointer);stage.classList.add('is-dragging');
    }
    event.preventDefault();
    const time=performance.now(),nextPosition=dragPosition-dx/pitch;
    const speed=(nextPosition-position)/Math.max(8,time-dragTime);
    dragVelocity=dragVelocity*.4+Math.max(-.004,Math.min(.004,speed))*.6;
    position=nextPosition;lastX=event.clientX;lastY=event.clientY;dragTime=time;render();
  });
  function release(event){
    if(event.pointerId!==pointer)return;
    const moved=dragging;pointer=null;dragging=false;stage.classList.remove('is-dragging');
    if(moved){
      const momentum=event.type==='pointerup'&&!reduced.matches&&performance.now()-dragTime<100?dragVelocity*180:0;
      target=Math.round(position+momentum);
      if(reduced.matches){position=target;target=null;render();}
      setTimeout(()=>{suppressClick=false;},0);
    }
    dragVelocity=0;schedule();
  }
  ['pointerup','pointercancel','lostpointercapture'].forEach(type=>stage.addEventListener(type,release));
  cards.forEach(card=>{
    card.addEventListener('mouseenter',()=>{hover=true;if(target===null)stop();});
    card.addEventListener('mouseleave',()=>{hover=false;schedule();});
  });
  section.addEventListener('focusin',()=>{focus=true;stop();});
  section.addEventListener('focusout',()=>{queueMicrotask(()=>{focus=section.contains(document.activeElement);schedule();});});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else schedule();});
  reduced.addEventListener('change',()=>{if(reduced.matches){userPaused=true;if(target!==null){position=target;target=null;}stop();render();}syncPause();schedule();});
  section.classList.add('is-enhanced','is-continuous');section.querySelector('.reviews-riff-arrows').hidden=false;
  if('ResizeObserver' in window){const resize=new ResizeObserver(layout);resize.observe(stage);cards.forEach(card=>resize.observe(card));}else addEventListener('resize',layout);
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)schedule();else stop();},{threshold:.15}).observe(section);
  else {visible=true;schedule();}
  document.fonts?.ready.then(layout);
  layout();syncPause();
})();

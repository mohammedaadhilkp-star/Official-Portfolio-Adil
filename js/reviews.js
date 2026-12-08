/* Fan carousel inspired by Testimonial Riff. Original sample copy stays in HTML. */
(() => {
  'use strict';
  const section=document.querySelector('.reviews-riff-section');
  if(!section)return;
  const stage=section.querySelector('.reviews-riff-stage');
  const cards=[...stage.querySelectorAll('.review-riff-card')];
  if(cards.length<2)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const prev=section.querySelector('.reviews-prev'),next=section.querySelector('.reviews-next');
  const dots=section.querySelector('.reviews-riff-dots'),count=section.querySelector('.reviews-riff-count');
  const pause=section.querySelector('.reviews-riff-pause'),status=section.querySelector('.reviews-riff-status');
  let index=0,timer=0,visible=false,hover=false,focus=false,userPaused=reduced.matches;
  let pointer=null,startX=0,startY=0,lastX=0,lastY=0,suppressClick=false;
  const wrap=n=>(n+cards.length)%cards.length;
  const dotButtons=cards.map((card,i)=>{
    const button=document.createElement('button');button.type='button';
    button.setAttribute('aria-label',`Show review ${i+1} from ${card.querySelector('.review-riff-author p').textContent}`);
    button.addEventListener('click',()=>go(i,true));dots.append(button);return button;
  });
  function syncPause(){pause.textContent=userPaused?'Play autoplay':'Pause autoplay';pause.setAttribute('aria-pressed',String(userPaused));}
  function stop(){clearTimeout(timer);timer=0;}
  function schedule(){
    stop();
    if(visible&&!document.hidden&&!reduced.matches&&!userPaused&&!hover&&!focus&&pointer===null)timer=setTimeout(()=>go(index+1,false),7000);
  }
  function layout(){
    const width=cards[0].offsetWidth,pitch=width*(stage.clientWidth<700?.82:.84);
    const tallest=Math.max(...cards.map(card=>card.offsetHeight));stage.style.height=`${tallest+130}px`;
    cards.forEach((card,i)=>{
      let delta=wrap(i-index);if(delta>cards.length/2)delta-=cards.length;
      const distance=Math.abs(delta),shown=distance<=2;
      card.style.transform=`translate3d(calc(-50% + ${delta*pitch}px), ${30+Math.min(distance,3)*23}px, 0) rotate(${delta===0?0:Math.sign(delta)*7}deg) scale(${distance===0?1:Math.max(.74,.88-(distance-1)*.07)})`;
      card.style.zIndex=String(10-distance);card.style.opacity=distance===0?'1':distance===1?'.72':shown?'.38':'0';
      card.style.visibility=shown?'visible':'hidden';card.style.pointerEvents=shown?'auto':'none';
      card.classList.toggle('is-active',delta===0);card.setAttribute('aria-hidden',String(delta!==0));
      card.setAttribute('aria-label',`Sample review ${i+1} of ${cards.length}`);
    });
    dotButtons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
    count.textContent=`${String(index+1).padStart(2,'0')} / ${String(cards.length).padStart(2,'0')}`;
  }
  function go(target,manual){
    index=wrap(target);
    if(manual){userPaused=true;syncPause();const name=cards[index].querySelector('.review-riff-author p').textContent;status.textContent=`Sample review ${index+1} of ${cards.length}, ${name}.`;}
    layout();schedule();
  }
  prev.addEventListener('click',()=>go(index-1,true));next.addEventListener('click',()=>go(index+1,true));
  pause.addEventListener('click',()=>{userPaused=!userPaused;syncPause();schedule();});
  stage.addEventListener('keydown',event=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
    event.preventDefault();go(event.key==='Home'?0:event.key==='End'?cards.length-1:index+(event.key==='ArrowLeft'?-1:1),true);
  });
  cards.forEach((card,i)=>card.addEventListener('click',()=>{if(!suppressClick&&i!==index)go(i,true);}));
  stage.addEventListener('pointerdown',event=>{
    if(event.button!==0||pointer!==null)return;
    pointer=event.pointerId;startX=lastX=event.clientX;startY=lastY=event.clientY;
    stage.classList.add('is-dragging');stop();
  });
  stage.addEventListener('pointermove',event=>{if(event.pointerId===pointer){
    lastX=event.clientX;lastY=event.clientY;
    if(Math.abs(lastX-startX)>8&&Math.abs(lastX-startX)>Math.abs(lastY-startY))stage.setPointerCapture(pointer);
  }});
  function release(event){
    if(event.pointerId!==pointer)return;
    const dx=lastX-startX,dy=lastY-startY;pointer=null;stage.classList.remove('is-dragging');
    if(event.type==='pointerup'&&Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){
      suppressClick=true;go(index+(dx<0?1:-1),true);setTimeout(()=>{suppressClick=false;},0);
    }else schedule();
  }
  ['pointerup','pointercancel','lostpointercapture'].forEach(type=>stage.addEventListener(type,release));
  section.addEventListener('mouseenter',()=>{hover=true;stop();});section.addEventListener('mouseleave',()=>{hover=false;schedule();});
  section.addEventListener('focusin',()=>{focus=true;stop();});
  section.addEventListener('focusout',()=>{queueMicrotask(()=>{focus=section.contains(document.activeElement);schedule();});});
  document.addEventListener('visibilitychange',schedule);
  reduced.addEventListener('change',()=>{if(reduced.matches)userPaused=true;syncPause();schedule();});
  section.classList.add('is-enhanced');section.querySelector('.reviews-riff-arrows').hidden=false;section.querySelector('.reviews-riff-bottom').hidden=false;
  if('ResizeObserver' in window){const resize=new ResizeObserver(layout);resize.observe(stage);cards.forEach(card=>resize.observe(card));}else addEventListener('resize',layout);
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule();},{threshold:.15}).observe(section);
  document.fonts?.ready.then(layout);
  layout();syncPause();
})();

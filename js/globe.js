/* Geographic particle globe. Land sampled from Aceternity's public GeoJSON.
   Reference-inspired bloom, beaded routes and pins; no external runtime. */
(() => {
  'use strict';
  const section = document.querySelector('.global-section');
  if (!section) return;
  const canvas = section.querySelector('canvas'), ctx = canvas.getContext('2d');
  if (!ctx) return;
  const button = section.querySelector('.global-motion');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const rad = Math.PI / 180, tau = Math.PI * 2;
  const clamp = (x, min, max) => Math.max(min, Math.min(max, x));
  const vector = ([lat, lon]) => [Math.cos(lat*rad)*Math.sin(lon*rad), Math.sin(lat*rad), Math.cos(lat*rad)*Math.cos(lon*rad)];
  const places = [
    {name:'KERALA, INDIA', coordinates:[11.87,75.37], offset:[12,-18]},
    {name:'SHARJAH', coordinates:[25.35,55.42], offset:[14,-72]},
    {name:'CANADA', coordinates:[56.13,-106.35], offset:[12,-20]},
    {name:'QATAR', coordinates:[25.29,51.53], offset:[-16,-49]},
    {name:'SAUDI ARABIA', coordinates:[24.71,46.68], offset:[-16,-18]},
    {name:'UAE', coordinates:[24.45,54.38], offset:[14,-18]}
  ].map(place => ({...place, v:vector(place.coordinates)}));
  const origin = places[0].v;
  const routes = places.slice(1).map((place,index) => {
    const angle = Math.acos(clamp(origin.reduce((sum,n,i)=>sum+n*place.v[i],0),-1,1));
    return Array.from({length:81},(_,i)=>{
      const t=i/80, a=Math.sin((1-t)*angle)/Math.sin(angle), b=Math.sin(t*angle)/Math.sin(angle);
      const lift=1+Math.sin(Math.PI*t)*(.18+index*.014);
      return origin.map((n,j)=>(n*a+place.v[j]*b)*lift);
    });
  });
  let land=[], width=0, height=0, frame=0, visible=false, paused=reduced.matches;
  let yaw=-.6, tilt=.23, velocity=0, dragging=false, pointerId=null, px=0, py=0;
  let mouse=null, last=0, elapsed=0, scrollTurn=0;
  let cosYaw=1, sinYaw=0, cosTilt=1, sinTilt=0;
  const syncButton=()=>{button.textContent=paused?'Resume globe':'Pause globe';button.setAttribute('aria-pressed',String(paused));};
  function project(v,radius) {
    const x=v[0]*cosYaw+v[2]*sinYaw, z=-v[0]*sinYaw+v[2]*cosYaw;
    const y=v[1]*cosTilt-z*sinTilt, depth=v[1]*sinTilt+z*cosTilt;
    return [width*.5+x*radius,height*.47-y*radius,depth];
  }
  function draw(time) {
    frame=0;
    const dt=Math.min(40,time-(last||time));last=time;
    const animate=!paused&&!reduced.matches;
    if(animate){elapsed+=dt;if(!dragging){yaw+=dt*.000028+velocity;velocity*=.94;}}
    cosYaw=Math.cos(yaw+scrollTurn);sinYaw=Math.sin(yaw+scrollTurn);cosTilt=Math.cos(tilt);sinTilt=Math.sin(tilt);
    const progress=reduced.matches?1:clamp(elapsed/3000,0,1);
    const bloom=1-Math.pow(1-progress,4), radius=width*.385;
    ctx.clearRect(0,0,width,height);
    // A transparent particle shell, with a dim far hemisphere for depth.
    // Batch by opacity: thousands of dots need only a handful of fill operations.
    const buckets=Array.from({length:10},()=>[]), stride=width<420?2:1;
    for(let i=0;i<land.length;i+=stride){
      const seed=(Math.sin(i*127.1)*43758.5453)%1;
      const born=reduced.matches?1:clamp((progress-Math.abs(seed)*.18)/.82,0,1);
      const growth=1-Math.pow(1-born,4);
      if(growth<.02)continue;
      const p=project(land[i],radius*growth);
      const back=p[2]<0;
      let size=(width<420?.65:.73)*(0.8+Math.abs(seed)*.5)*(back?.8:1);
      let opacity=(back?.10:.32+.58*Math.pow(p[2],.5))*Math.min(1,born*5);
      if(mouse&&!reduced.matches&&!back){
        const distance=Math.hypot(p[0]-mouse[0],p[1]-mouse[1]);
        const halo=Math.max(0,1-distance/(width*.16));
        size*=1+halo*.75;opacity=Math.min(1,opacity+halo*.35);
      }
      buckets[clamp(Math.floor(opacity*10),0,9)].push([p[0],p[1],size]);
    }
    buckets.forEach((points,index)=>{
      ctx.fillStyle=`rgba(180,209,255,${(index+.5)/10})`;ctx.beginPath();
      points.forEach(([x,y,size])=>{ctx.moveTo(x+size,y);ctx.arc(x,y,size,0,tau);});ctx.fill();
    });
    // Travelling beads give the arcs a quieter rhythm than sweeping solid strokes.
    if(bloom>.8)routes.forEach((route,index)=>{
      const phase=(elapsed*.000065+index*.17)%1;
      for(let bead=0;bead<22;bead++){
        const t=(bead/22+phase)%1;
        const p=project(route[Math.floor(t*80)],radius);
        if(p[2]<0&&Math.hypot(p[0]-width*.5,p[1]-height*.47)<radius)continue;
        const alpha=(.25+.65*(1-t))*clamp((bloom-.8)*5,0,1);
        ctx.fillStyle=`rgba(91,155,255,${alpha})`;ctx.beginPath();ctx.arc(p[0],p[1],width<420?1:1.35,0,tau);ctx.fill();
      }
    });
    // Pin labels stay attached to real coordinates; Gulf callouts avoid overlaps.
    const placed=[];
    if(bloom>.9)places.forEach(place=>{
      const p=project(place.v,radius);
      if(p[2]<.025)return;
      const font=width<420?10:12;
      ctx.font=`500 ${font}px Geist, sans-serif`;
      const boxWidth=ctx.measureText(place.name).width+24, boxHeight=font+13;
      const [dx,dy]=place.offset, left=dx<0;
      const x=clamp(p[0]+dx-(left?boxWidth:0),5,width-boxWidth-5);
      let y=clamp(p[1]+dy-boxHeight,5,height-boxHeight-30);
      for(let tries=0;tries<8;tries++){
        if(!placed.some(box=>x<box.x+box.w+5&&x+boxWidth+5>box.x&&y<box.y+box.h+5&&y+boxHeight+5>box.y))break;
        y=Math.max(5,y-boxHeight-6);
      }
      placed.push({x,y,w:boxWidth,h:boxHeight});
      const endX=clamp(p[0],x+9,x+boxWidth-9),endY=y+boxHeight;
      ctx.strokeStyle='#5b9bff88';ctx.lineWidth=1;
      ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(endX,endY);ctx.stroke();
      // Small arrowhead ends precisely at the actual surface location.
      const heading=Math.atan2(p[1]-endY,p[0]-endX);
      ctx.beginPath();ctx.moveTo(p[0]-5*Math.cos(heading-.45),p[1]-5*Math.sin(heading-.45));ctx.lineTo(p[0],p[1]);ctx.lineTo(p[0]-5*Math.cos(heading+.45),p[1]-5*Math.sin(heading+.45));ctx.stroke();
      const pulse=reduced.matches?0:(elapsed*.0005)%1;
      ctx.strokeStyle=`rgba(91,155,255,${.5*(1-pulse)})`;
      ctx.beginPath();ctx.arc(p[0],p[1],4+pulse*10,0,tau);ctx.stroke();
      ctx.fillStyle='#5b9bff';ctx.beginPath();ctx.arc(p[0],p[1],3.5,0,tau);ctx.fill();
      ctx.fillStyle='#101a32';ctx.beginPath();ctx.roundRect(x,y,boxWidth,boxHeight,boxHeight/2);ctx.fill();
      ctx.fillStyle='#eaf1ff';ctx.fillText(place.name,x+12,y+font+6);
    });
    if(visible&&!document.hidden&&animate)frame=requestAnimationFrame(draw);
  }
  function schedule(){if(!frame&&visible&&!document.hidden)frame=requestAnimationFrame(draw);}
  new ResizeObserver(()=>{
    width=canvas.clientWidth;height=canvas.clientHeight;
    const dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);schedule();
  }).observe(canvas);
  new IntersectionObserver(entries=>{
    visible=entries[0].isIntersecting;
    if(visible){last=0;schedule();}else{cancelAnimationFrame(frame);frame=0;}
  },{threshold:.12}).observe(canvas);
  canvas.addEventListener('pointerdown',event=>{
    if(event.button!==0||pointerId!==null)return;
    pointerId=event.pointerId;dragging=true;px=event.clientX;py=event.clientY;velocity=0;
    canvas.setPointerCapture(pointerId);canvas.classList.add('is-dragging');
  });
  canvas.addEventListener('pointermove',event=>{
    const rect=canvas.getBoundingClientRect();mouse=[event.clientX-rect.left,event.clientY-rect.top];
    if(dragging&&event.pointerId===pointerId){
      const dx=event.clientX-px; yaw+=dx*.006;
      if(event.pointerType==='mouse')tilt=clamp(tilt+(event.clientY-py)*.004,-.85,.85);
      velocity=reduced.matches?0:clamp(dx*.001,-.035,.035);px=event.clientX;py=event.clientY;
    }
    schedule();
  });
  canvas.addEventListener('pointerleave',()=>{mouse=null;schedule();});
  function release(event){
    if(pointerId===null||event.pointerId!==pointerId)return;
    dragging=false;pointerId=null;canvas.classList.remove('is-dragging');last=0;schedule();
  }
  ['pointerup','pointercancel','lostpointercapture'].forEach(type=>canvas.addEventListener(type,release));
  canvas.addEventListener('keydown',event=>{
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key))return;
    event.preventDefault();velocity=0;
    yaw+=event.key==='ArrowLeft'?-.15:event.key==='ArrowRight'?.15:0;
    tilt=clamp(tilt+(event.key==='ArrowUp'?.1:event.key==='ArrowDown'?-.1:0),-.85,.85);schedule();
  });
  button.addEventListener('click',()=>{
    paused=!paused;velocity=0;if(paused)elapsed=Math.max(elapsed,3000);syncButton();schedule();
  });
  reduced.addEventListener('change',()=>{paused=reduced.matches;velocity=0;syncButton();schedule();});
  addEventListener('scroll',()=>{
    if(paused||reduced.matches)return;
    const rect=section.getBoundingClientRect();scrollTurn=clamp((innerHeight*.5-rect.top)/Math.max(1,rect.height),-1,1)*.16;schedule();
  },{passive:true});
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){cancelAnimationFrame(frame);frame=0;}else{last=0;schedule();}
  });
  fetch('assets/globe-land.json?v=2').then(response=>{
    if(!response.ok)throw new Error('Globe data unavailable');return response.json();
  }).then(points=>{land=points.map(vector);elapsed=0;schedule();}).catch(()=>{
    canvas.hidden=true;section.querySelector('.global-drag-help').textContent='Based in Kerala. Available worldwide.';button.hidden=true;
  });
  syncButton();
})();

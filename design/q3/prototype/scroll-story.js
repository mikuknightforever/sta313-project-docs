"use strict";
(() => {
 const journey=document.querySelector('#journey'),stage=document.querySelector('#story-stage'),stack=document.querySelector('#scene-stack');
 const scenes=[...document.querySelectorAll('.scene')],sectionTitle=document.querySelector('#section-title');
 const headingNames=["Ontario: what changed in the duration mix?","Regions: where is the long-term share higher than Ontario's, and does that last?","Regions: where is the long-term share higher than Ontario's, and does that last?","Background check: does unemployment align with long-term OW patterns?"];
 const dock=document.querySelector('#period-dock'),next=document.querySelector('#next-scene'),overlay=document.querySelector('#entity-transition'),host=document.querySelector('#entity-glyphs');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),NS='http://www.w3.org/2000/svg',N=40;
 const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),smooth=t=>t*t*(3-2*t),mix=(a,b,t)=>a+(b-a)*t;
 const phase=(t,a,b)=>smooth(clamp((t-a)/(b-a))),span=()=>stage.clientHeight;
 const palettes=[[247,243,235],[246,242,233],[248,244,237],[247,243,234]];
 let active=-1,position=0,raf=0,navAnimation=0,transition=null,settleTimer=0,dirty=true,cache={1:[],2:[]},glyphBoundary=-1,glyphs=[];
 const ontarioDock=document.querySelector('#ontario-dock');
 const animated='.control-line,.scene-content>.legend,.map-topline,.ranking-topline,.map-legend,.card-panel,.rho-row,.rho-axis,.rho-note,.take-box,#f2map g.blk,#f2map .labels,#f2map .map-callouts,#f3 .f3dot,#f5a .f5dot';
 function reset(){stack.querySelectorAll(animated).forEach(n=>{n.style.opacity='';n.style.transform='';});scenes.forEach(s=>{s.style.transform='none';s.style.clipPath='none';s.querySelector('.scene-content').style.transform='none';});}
 const point=(m,x,y,o)=>({x:m.a*x+m.c*y+m.e-o.left,y:m.b*x+m.d*y+m.f-o.top});
 function circle(node,o){
  const m=node.getScreenCTM();if(!m)return null;
  const row=node.closest('g.r'),code=node.dataset.code||row?.dataset.code,c=point(m,+node.getAttribute('cx'),+node.getAttribute('cy'),o),r=+node.getAttribute('r')*Math.hypot(m.a,m.b);
  if(!code||!Number.isFinite(c.x+c.y+r)||r<=0)return null;
  return {code,name:node.dataset.name||row?.dataset.name||code,center:c,kind:'point',node,fill:getComputedStyle(node).fill,
   selected:node.classList.contains('sel')||row?.classList.contains('sel'),
   points:Array.from({length:N},(_,i)=>({x:c.x+Math.cos(i/N*Math.PI*2)*r,y:c.y+Math.sin(i/N*Math.PI*2)*r}))};
 }
 function block(group,o){
  const path=group.querySelector('.rim')||group.querySelector('.sym'),top=group.querySelector('.sym');if(!path||!top)return null;
  const m=path.getScreenCTM(),length=path.getTotalLength(),b=path.getBBox();if(!m||!Number.isFinite(length)||length<=0)return null;
  return {code:group.dataset.code,name:group.dataset.name||group.dataset.code,center:point(m,b.x+b.width/2,b.y+b.height/2,o),kind:'block',node:top,fill:getComputedStyle(top).fill,
   selected:group.getAttribute('aria-pressed')==='true',points:Array.from({length:N},(_,i)=>{const p=path.getPointAtLength(length*i/N);return point(m,p.x,p.y,o);})};
 }
 function anchors(i,o){
  if(i===1)return [...document.querySelectorAll('#f2map g.blk[data-code]')].map(n=>block(n,o)).filter(Boolean);
  if(i===2&&!document.querySelector('#tableWrap').hidden)return [];
  return [...document.querySelectorAll(i===2?'#f3 .f3dot':'#f5a .f5dot')].map(n=>circle(n,o)).filter(Boolean);
 }
 function measure(){
  reset();const o=stage.getBoundingClientRect(),b=stack.getBoundingClientRect();overlay.setAttribute('viewBox',`0 0 ${stage.clientWidth} ${stage.clientHeight}`);
  const clip=document.querySelector('#entity-clip-rect');for(const [k,v]of Object.entries({x:b.left-o.left,y:b.top-o.top,width:b.width,height:b.height}))clip.setAttribute(k,v);
  const all=[null,anchors(1,o),anchors(2,o),anchors(3,o)];
  for(const i of [1,2]){const target=new Map(all[i+1].map(d=>[d.code,d]));cache[i]=all[i].filter(d=>target.has(d.code)).map(source=>({source,target:target.get(source.code)})).sort((a,b)=>a.source.code.localeCompare(b.source.code));}
  dirty=false;
 }
 function prepareGlyphs(boundary,pairs){
  if(glyphBoundary===boundary&&glyphs.length===pairs.length)return;
  host.replaceChildren();glyphs=[];glyphBoundary=boundary;
  pairs.forEach(({source})=>{const g=document.createElementNS(NS,'g'),p=document.createElementNS(NS,'path'),text=document.createElementNS(NS,'text');g.dataset.code=source.code;p.setAttribute('class','travelling-cma');text.setAttribute('class','travelling-label');text.textContent=source.name;g.append(p,text);host.append(g);glyphs.push({g,p,text});});
 }
 function morph(boundary,t){
  const pairs=cache[boundary];if(!pairs?.length)return false;
  prepareGlyphs(boundary,pairs);overlay.style.visibility='visible';overlay.dataset.from=boundary;overlay.dataset.to=boundary+1;overlay.dataset.progress=t.toFixed(3);
  pairs.forEach(({source:s,target:d},i)=>{
   const local=clamp((t-.055-i/Math.max(1,pairs.length-1)*.12)/.765),e=smooth(local),shape=s.kind==='block'?phase(local,0,.43):e;
   const cx=mix(s.center.x,d.center.x,e),cy=mix(s.center.y,d.center.y,e)+Math.sin(e*Math.PI)*(i%2?1:-1)*(12+i%4*7);
   const points=s.points.map((p,j)=>({x:cx+mix(p.x-s.center.x,d.points[j].x-d.center.x,shape),y:cy+mix(p.y-s.center.y,d.points[j].y-d.center.y,shape)}));
   const glyph=glyphs[i];glyph.p.setAttribute('d','M'+points.map(p=>`${p.x.toFixed(2)},${p.y.toFixed(2)}`).join('L')+'Z');glyph.p.setAttribute('fill',d3.interpolateRgb(s.fill,d.fill)(e));glyph.p.setAttribute('stroke',s.selected||d.selected?'#294e49':'#fffdf5');glyph.p.setAttribute('stroke-width',s.selected||d.selected?2:1);
   glyph.g.style.opacity=phase(t,0,.11)*(1-phase(local,.93,1));glyph.text.setAttribute('x',cx+12);glyph.text.setAttribute('y',cy-10);glyph.text.style.opacity=s.selected||d.selected?phase(local,.08,.25)*(1-phase(local,.8,1)):0;
   d.node.style.opacity=phase(local,.91,1);
  });return true;
 }
 function piece(node,a,x=0,y=0,angle=0){if(node){node.style.opacity=a;node.style.transform=`translate(${x}px,${y}px) rotate(${angle}deg)`;}}
 function stagedEntry(i,t){
  const scene=scenes[i];
  if(i===1){
   const blocks=[...scene.querySelectorAll('#f2map g.blk')];blocks.forEach((n,j)=>{const delay=j/Math.max(1,blocks.length-1)*.2,p=phase(t,.14+delay,.65+delay);piece(n,p,(1-p)*(j%2?14:-14),(1-p)*(28+j%3*8));});
   for(const sel of ['#f2map .labels','#f2map .map-callouts'])piece(scene.querySelector(sel),phase(t,.67,.96));
   piece(scene.querySelector('.map-topline'),phase(t,.08,.38),0,(1-phase(t,.08,.38))*-8);piece(scene.querySelector('.map-legend'),phase(t,.37,.69));const p=phase(t,.64,1);piece(scene.querySelector('.card-panel'),p,(1-p)*26);
  }
  if(i===3){scene.querySelectorAll('.rho-row').forEach((n,j)=>{const p=phase(t,.6+j*.06,.82+j*.06);piece(n,p,(1-p)*20);});for(const sel of ['.rho-axis','.rho-note','.take-box'])scene.querySelectorAll(sel).forEach(n=>piece(n,phase(t,.79,1)));}
 }
 // One gesture completes one view. Scroll position remains a native fallback.
 function update(){
  raf=0;
  const native=clamp((scrollY-journey.offsetTop)/span(),0,3);
  position=transition?mix(transition.from,transition.to,transition.t):native;
  const from=transition?transition.from:Math.min(2,Math.floor(position)),to=transition?transition.to:from+1;
  const raw=transition?transition.t:position>=3?1:position-from,t=reduced.matches?(raw>=.5?1:0):raw;
  const index=t>=.5?to:from,moving=t>0&&t<1,direction=to>from?1:-1,boundary=Math.min(from,to);
  if(index!==active){
   active=index;stage.dataset.scene=index;document.body.dataset.scene=index;
   sectionTitle.textContent=headingNames[index];
   dock.inert=index===0;dock.setAttribute('aria-hidden',index===0);
   ontarioDock.inert=index!==0;ontarioDock.setAttribute('aria-hidden',index!==0);
   next.textContent=index===3?'Back to start':'Next view';document.querySelector('#tip').hidden=true;
  }
  const sameHeading=headingNames[from]===headingNames[to];
  sectionTitle.style.opacity=!moving||sameHeading?1:t<.5?1-phase(t,.08,.43):phase(t,.55,.92);
  sectionTitle.style.transform=!moving||sameHeading?'none':`translateY(${t<.5?-phase(t,.08,.43)*7:(1-phase(t,.55,.92))*7}px)`;
  reset();
  if(moving&&boundary>0&&dirty)measure();
  const shared=moving&&Math.abs(to-from)===1&&boundary>0&&!reduced.matches&&morph(boundary,direction>0?t:1-t);
  if(!shared)overlay.style.visibility='hidden';
  const height=stack.clientHeight;
  scenes.forEach((s,i)=>{
   const isFrom=i===from,isTo=i===to,visible=(isFrom&&t<1)||(isTo&&t>0);
   let a=visible?1:0;
   if(shared&&isFrom)a=1-phase(t,0,.35);
   if(shared&&isTo)a=phase(t,.48,.98);
   s.style.opacity=a;s.style.visibility=visible?'visible':'hidden';s.style.zIndex=isTo?2:1;
   s.style.pointerEvents=i===index&&!moving?'auto':'none';s.inert=i!==index||moving;s.setAttribute('aria-hidden',i!==index);
   if(moving&&visible){
    // A moving outer crop and a slower inner plane produce the counter-motion.
    const offset=(isFrom?-direction*t:direction*(1-t))*height;
    s.style.clipPath='inset(0)';s.style.transform=`translate3d(0,${offset}px,0)`;
    s.querySelector('.scene-content').style.transform=`translate3d(0,${-offset*.78}px,0)`;
   }
  });
  if(moving&&!reduced.matches&&to===3)stagedEntry(3,t);
  const c=palettes[from].map((v,i)=>Math.round(mix(v,palettes[to][i],t)));
  stage.style.setProperty('--scene-bg',`rgb(${c.join(',')})`);
  stage.dataset.transition=moving?'moving':'settled';stage.dataset.motionPhase=!moving?'rest':t<.25?'leaving':t<.75?'travelling':'arriving';stage.dataset.position=position.toFixed(3);
  document.querySelector('#reading-progress').style.transform=`scaleX(${position/3})`;
 }
 function requestUpdate(){if(!raf)raf=requestAnimationFrame(update);}
 function cancelNavigation(){
  if(navAnimation)cancelAnimationFrame(navAnimation);
  navAnimation=0;transition=null;clearTimeout(settleTimer);
 }
 function goTo(index,nativeStart=null){
  index=clamp(index,0,3);
  if(navAnimation||index===active)return;
  clearTimeout(settleTimer);document.querySelector('.source-notes').open=false;
  const from=Math.max(0,active);
  if(reduced.matches){window.scrollTo({top:journey.offsetTop+index*span(),behavior:'instant'});requestUpdate();return;}
  const initial=nativeStart===null?0:clamp((nativeStart-from)/(index-from));
  transition={from,to:index,t:initial};dirty=true;
  const duration=Math.max(320,1450*(1-initial)),started=performance.now();
  const tick=time=>{
   const p=clamp((time-started)/duration);
   // Quintic easing keeps velocity and acceleration continuous at both ends.
   const e=p*p*p*(p*(p*6-15)+10);transition.t=mix(initial,1,e);
   window.scrollTo({top:journey.offsetTop+mix(from,index,transition.t)*span(),behavior:'instant'});
   update();
   if(p<1)navAnimation=requestAnimationFrame(tick);
   else{navAnimation=0;transition=null;position=index;requestUpdate();}
  };
  navAnimation=requestAnimationFrame(tick);
 }
 const interactive='input,select,textarea,button,summary,a,[role="button"],.brush,.source-notes[open]';
 function canScroll(target,delta){
  for(let n=target;n&&n!==stage;n=n.parentElement){
   if(n.scrollHeight<=n.clientHeight+2||!/(auto|scroll)/.test(getComputedStyle(n).overflowY))continue;
   if(delta>0&&n.scrollTop+n.clientHeight<n.scrollHeight-2)return true;
   if(delta<0&&n.scrollTop>2)return true;
  }
  return false;
 }
 let wheelAt=0,wheelTotal=0,gestureUsed=false;
 window.addEventListener('wheel',e=>{
  if(e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.target.closest('input,select,textarea,.source-notes[open]'))return;
  if(!navAnimation&&canScroll(e.target,e.deltaY))return;
  if(e.cancelable)e.preventDefault();
  const now=performance.now();
  if(now-wheelAt>190){wheelTotal=0;gestureUsed=false;}
  wheelAt=now;
  if(navAnimation||gestureUsed)return;
  const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1);
  if(Math.sign(delta)!==Math.sign(wheelTotal))wheelTotal=0;
  wheelTotal+=delta;
  if(Math.abs(wheelTotal)>=24){gestureUsed=true;goTo(active+(wheelTotal>0?1:-1));}
 },{passive:false});
 let touch=null;
 window.addEventListener('touchstart',e=>{
  if(e.touches.length!==1||e.target.closest(interactive)){touch=null;return;}
  touch={x:e.touches[0].clientX,y:e.touches[0].clientY,target:e.target,inner:false};
 },{passive:true});
 window.addEventListener('touchmove',e=>{
  if(!touch||e.touches.length!==1)return;
  const dy=touch.y-e.touches[0].clientY;
  if(touch.inner||canScroll(touch.target,dy)){touch.inner=true;return;}
  if(Math.abs(dy)>8&&e.cancelable)e.preventDefault();
 },{passive:false});
 window.addEventListener('touchend',e=>{
  if(!touch)return;
  const p=e.changedTouches[0],dy=touch.y-p.clientY,dx=touch.x-p.clientX;
  if(!touch.inner&&!navAnimation&&Math.abs(dy)>44&&Math.abs(dy)>Math.abs(dx))goTo(active+(dy>0?1:-1));
  touch=null;
 },{passive:true});
 next.addEventListener('click',()=>goTo((active+1)%4));
 window.addEventListener('scroll',()=>{
  if(navAnimation)return;
  requestUpdate();clearTimeout(settleTimer);
  settleTimer=setTimeout(()=>{
   const p=clamp((scrollY-journey.offsetTop)/span(),0,3),target=Math.round(p);
   if(Math.abs(p-target)<.003)return;
   // Scrollbar and assistive scrolling settle without moving backward first.
   active=p<target?Math.floor(p):Math.ceil(p);goTo(target,p);
  },180);
 },{passive:true});
 window.addEventListener('resize',()=>{
  const target=Math.max(0,active);cancelNavigation();dirty=true;
  window.scrollTo({top:journey.offsetTop+target*span(),behavior:'instant'});requestUpdate();
 });
 new MutationObserver(()=>{dirty=true;requestUpdate();}).observe(stack,{childList:true,subtree:true});
 new ResizeObserver(()=>{dirty=true;requestUpdate();}).observe(stack);
 stack.addEventListener('scroll',()=>{dirty=true;requestUpdate();},{capture:true,passive:true});
 reduced.addEventListener('change',()=>{const target=Math.max(0,active);cancelNavigation();dirty=true;window.scrollTo({top:journey.offsetTop+target*span(),behavior:'instant'});requestUpdate();});
 window.addEventListener('keydown',e=>{
  if(e.target.closest('input,select,textarea,button,summary,[role="button"]')||e.altKey||e.ctrlKey||e.metaKey)return;
  if(!['ArrowRight','ArrowDown','PageDown',' ','ArrowLeft','ArrowUp','PageUp','Home','End'].includes(e.key))return;
  if(canScroll(e.target,['ArrowUp','PageUp'].includes(e.key)?-1:1))return;
  e.preventDefault();
  if(e.key==='Home')goTo(0);else if(e.key==='End')goTo(3);
  else goTo(active+(['ArrowLeft','ArrowUp','PageUp'].includes(e.key)||e.shiftKey?-1:1));
 });
 const ready=()=>{document.querySelector('#load-status').hidden=true;document.body.classList.add('motion-ready');dirty=true;requestUpdate();};
 document.addEventListener('q3:ready',ready);if(document.body.dataset.ready==='1')ready();requestUpdate();
})();

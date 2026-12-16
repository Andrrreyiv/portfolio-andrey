/* The route is measured in CSS pixels. Its path, key and highlight share one curve. */
(()=>{
'use strict';
const q=selector=>document.querySelector(selector);
const root=document.documentElement, curtain=q('.passage'), hero=q('#home'), flight=q('.flight');
const dotted=q('.dotted'),trace=q('.trace'),key=q('.flying'),theatre=q('.theatre');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const calm=()=>root.classList.contains('still')||reduce.matches;
const limit=(n,min=0,max=1)=>Math.max(min,Math.min(max,n));
let trigger=75,length=0,request=0,point=.52,goal=.52,entered=false,previous=0;
function drawKey(p){
 const pos=dotted.getPointAtLength(p*length);
 key.style.transform='translate3d('+pos.x+'px,'+pos.y+'px,0) translate(-50%,-46%)';
 trace.style.strokeDashoffset=String(.055-p)
}
function tick(t){
 request=0;const dt=Math.min(50,t-previous);previous=t;
 point+= (goal-point)*(1-Math.exp(-dt/120));drawKey(point);
 if(Math.abs(goal-point)>.0005)request=requestAnimationFrame(tick)
}
function move(){
 const bounds=flight.getBoundingClientRect();
 const sticky=hero.getBoundingClientRect().bottom<=trigger;
 if(sticky===curtain.hidden){
  if(!sticky&&curtain.contains(document.activeElement))hero.focus({preventScroll:true});
  curtain.hidden=!sticky
 }
 if(calm()){
  cancelAnimationFrame(request);request=0;point=.5;drawKey(point);return
 }
 const h=innerHeight;
 if(bounds.top>h||bounds.bottom<0){entered=false;return}
 goal=.065+.875*limit((h-bounds.top-bounds.height*.46)/h);
 if(!entered){point=goal;entered=true;drawKey(point)}
 if(!request){previous=performance.now();request=requestAnimationFrame(tick)}
}
function size(){
 trigger=parseFloat(getComputedStyle(q('#programs')).scrollMarginTop)+1;
 const w=flight.clientWidth,h=flight.clientHeight;
 const path='M0 '+h*.68+' C'+w*.21+' '+h*.98+' '+w*.2+' '+(-h*.2)+' '+w*.35+' '+h*.33+
  ' S'+w*.58+' '+h*.86+' '+w*.72+' '+h*.44+' S'+w*.88+' '+h*.17+' '+w+' '+h*.52;
 [dotted,trace].forEach(el=>el.setAttribute('d',path));
 length=dotted.getTotalLength();drawKey(point);move()
}
addEventListener('scroll',move,{passive:true});
addEventListener('resize',size);new ResizeObserver(size).observe(flight);size();
addEventListener('pageshow',move);
addEventListener('popstate',()=>{
 if(q('#dialog').open)q('#dialog').close();
 const to=document.getElementById(location.hash.slice(1));
 if(to)to.focus({preventScroll:true})
});
/* A ring of sparks propagates with the iris and dissipates under gravity. */
const film=document.createElement('canvas'),ctx=film.getContext('2d');
film.className='room-fire';film.setAttribute('aria-hidden','true');theatre.appendChild(film);
const palettes=[['#ffcc7b','#f66139'],['#b4ffe1','#41e6b4'],['#ffeccd','#84cdff'],['#fffbd3','#ffbd35']];
let fire=0;
function stop(){cancelAnimationFrame(fire);fire=0;ctx.clearRect(0,0,film.width,film.height)}
function burst(){
 stop();if(calm())return;
 const w=film.width=theatre.clientWidth,h=film.height=theatre.clientHeight;
 const colors=palettes[Number(theatre.dataset.room)],cx=w*.5,cy=h*.46;
 const max=Math.hypot(w*.5,h*.54),start=performance.now();
 const stars=Array.from({length:w>700?290:160},(_,i)=>{
  const a=Math.random()*2*Math.PI;
  return {x:Math.cos(a),y:Math.sin(a),s:.42+Math.random()*.92,k:Math.random(),delay:Math.random()*.27,ink:colors[i%2]}
 });
 function paint(ts){
  const t=(ts-start)/1000;
  ctx.clearRect(0,0,w,h);ctx.globalCompositeOperation='lighter';
  if(t>1.18||calm()){stop();return}
  for(const s of stars){
   const f=t-s.delay;if(f<=0||f>.89)continue;
   const r=(1-Math.exp(-f*4))*s.s*max;
   const x=cx+s.x*r,y=cy+s.y*r+180*f*f;
   ctx.strokeStyle=s.ink;ctx.lineWidth=.9+1.6*s.k;
   ctx.globalAlpha=limit((1-f/.89)*(.7+.4*Math.sin(f*22+s.k*8)));
   ctx.beginPath();ctx.moveTo(x,y);const tail=3+14*Math.exp(-f*5);
   ctx.lineTo(x-s.x*tail,y-s.y*tail);ctx.stroke()
  }
  fire=requestAnimationFrame(paint)
 }
 fire=requestAnimationFrame(paint)
}
new MutationObserver(burst).observe(theatre,{attributes:true,attributeFilter:['data-room']});
new MutationObserver(()=>{if(calm())stop();move()}).observe(root,{attributes:true,attributeFilter:['class']});
})();

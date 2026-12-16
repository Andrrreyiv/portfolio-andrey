/* One clock for the living gallery. All distances in pixels of one 724px panel. */
(()=>{
'use strict';
const cards=[...document.querySelectorAll('button.portrait[data-portrait="1"],button.portrait[data-portrait="2"]')];
if(!cards.length)return;
const {sin,cos,min,max,PI,exp}=Math,clamp=x=>max(0,min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x));
const pulse=(t,c,r)=>exp(-(((t-c)/r)**2));
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),root=document.documentElement;
function light(rgb){
 const lamp=document.createElement('canvas');lamp.width=lamp.height=128;
 const g=lamp.getContext('2d'),f=g.createRadialGradient(64,64,0,64,64,64);
 for(const [x,a] of [[0,1],[.12,.77],[.38,.29],[.72,.062],[1,0]])f.addColorStop(x,'rgba('+rgb+','+a+')');
 g.fillStyle=f;g.fillRect(0,0,128,128);return lamp
}
const gold=light('255,151,35'),jade=light('92,244,106');
function glow(g,x,y,r,a,lamp=gold){
 if(a<.006)return;
 g.globalAlpha=clamp(a);g.drawImage(lamp,x-r,y-r,r*2,r*2);g.globalAlpha=1
}
function gleam(g,x,y,r,a,color,lamp){
 if(a<.025)return;
 glow(g,x,y,r*1.65,a*.77,lamp);
 g.save();g.translate(x,y);g.rotate(-.29);g.globalAlpha=clamp(a);g.fillStyle=color;
 g.beginPath();g.moveTo(-r,0);g.quadraticCurveTo(0,-.05*r,0,-r*1.26);
 g.quadraticCurveTo(.04*r,0,r,0);g.quadraticCurveTo(0,.05*r,0,r*1.26);
 g.quadraticCurveTo(-.04*r,0,-r,0);g.fill();g.restore()
}
function candle(g,x,y,t,r){
 g.save();g.translate(x,y);g.scale(r,r);
 const heat=.79+.08*sin(t*7)+.09*sin(t*13)+.03*cos(t*22);
 const breeze=3*sin(t*5)+1.4*cos(t*13);
 glow(g,breeze,-12,105,.34*heat);glow(g,0,-13,36,.57*heat);
 g.fillStyle='#ffae49';g.globalAlpha=heat;
 g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-11,-9,breeze-1,-21,breeze,-37*heat);
 g.bezierCurveTo(breeze+2,-25,10,-10,0,0);g.fill();
 g.fillStyle='#fff9cc';g.beginPath();g.ellipse(.2,-9,3.8,9,.08,0,7);g.fill();g.restore()
}
function potion(g,t,boost){
 g.save();g.clip(new Path2D('M603 260 Q595 224 627 205 Q656 216 710 201 Q733 232 715 277 L619 286 Z'));
 glow(g,667,270,99,.31+.11*cos(t*3)+.29*boost,jade);
 for(let i=0;i<19;i++){
  const f=(t*(.22+.016*(i%9))+i*.613)%1;
  const x=664+42*sin(16*i)+sin(i*7+f*10)*5,y=284-f*80;
  const r=1.5+f*(2.5+i%4),a=ease(f*6)*ease((1-f)*4);
  g.globalAlpha=a*.91;g.lineWidth=1.42;g.strokeStyle='#c9ff8d';
  g.beginPath();g.arc(x,y,r,0,2*PI);g.stroke();
  g.fillStyle='#ffffe3';g.beginPath();g.arc(x-r*.35,y-r*.52,r*.28,0,7);g.fill()
 }
 g.restore()
}
const eyes=[
 null,
 [[330.4,179.1,17,9.3,.28],[426.8,173.3,14,9.2,-.4]],
 [[346.2,153.6,19.5,12,.24],[440.5,148.8,18,11.8,-.4]]
];
const irises=[null,['#211003','#884408','#ffc64b'],['#14200c','#45741d','#c4f968']];
const lids=[null,['#3e1909','#a55b21'],['#261d18','#6c5a4d']];
function eye(g,i,shape,closed,x,y,focus){
 const [cx,cy,w,h,angle]=shape;
 g.save();g.translate(cx,cy);g.rotate(angle);
 
 function arc(height){g.bezierCurveTo(-w*.54,height*1.333,w*.55,height*1.333,w,0)}
 const a=h*(.22*closed-1.03*(1-closed)),b=h*(.22*closed+1.03*(1-closed));
 g.beginPath();g.moveTo(-w,0);arc(-h*1.09);
 g.bezierCurveTo(w*.55,h*1.47,-w*.54,h*1.47,-w,0);g.closePath();g.clip();
 const skin=g.createLinearGradient(0,-h,0,h);
 skin.addColorStop(0,lids[i][0]);skin.addColorStop(.4,lids[i][1]);skin.addColorStop(1,lids[i][0]);
 g.fillStyle=skin;g.fillRect(-w,-h*1.2,w*2,h*2.4);
 g.save();g.beginPath();g.moveTo(-w,0);arc(a);
 g.bezierCurveTo(w*.55,b*1.333,-w*.54,b*1.333,-w,0);g.closePath();g.clip();
 g.fillStyle='#100b07';g.fillRect(-w,-h*1.2,w*2,h*2.4);
 g.rotate(-angle);
 const dx=x*4.6+(i===1?-1:0),dy=y*2.55-1.7,r=i===2?15.6:12.45;
 const iris=g.createLinearGradient(0,-h,0,h);
 irises[i].forEach((col,j)=>iris.addColorStop([0,.66,1][j],col));
 g.fillStyle=iris;g.beginPath();g.arc(dx,dy,r,0,PI*2);g.fill();
 // Radial fibres and limbal shading keep the gaze in the painted light.
 g.save();g.clip();g.lineWidth=.85;
 for(let j=0;j<37;j++){
  const phi=j*(2*PI/37),v=.42+.17*sin(j*77);
  g.strokeStyle=j%3?'#1e140d32':'#ffffa321';
  g.beginPath();g.moveTo(dx+r*v*cos(phi),dy+r*v*sin(phi));
  g.lineTo(dx+r*cos(phi),dy+r*sin(phi));g.stroke()
 }
 const rim=g.createRadialGradient(dx,dy,0,dx,dy,r);
 rim.addColorStop(0,'#000000ad');rim.addColorStop(.71,'#160d0400');rim.addColorStop(1,'#080703b0');
 g.fillStyle=rim;g.fillRect(dx-r,dy-r,2*r,2*r);g.restore();
 g.fillStyle='#050403';g.beginPath();
 if(i===2){
  const slit=5+focus*2.6;
  g.moveTo(dx,dy-12);g.bezierCurveTo(dx-slit,dy-7,dx-slit,dy+5,dx,dy+8);
  g.bezierCurveTo(dx+slit,dy+5,dx+slit,dy-7,dx,dy-12)
 }else g.arc(dx,dy,5.4+focus*.9,0,2*PI);
 g.fill();const shade=g.createLinearGradient(0,-h,0,3);shade.addColorStop(0,'#090605e8');shade.addColorStop(1,'#0e070200');g.fillStyle=shade;g.fillRect(-w,-h,w*2,h+3);g.fillStyle='#fffffc';g.beginPath();g.ellipse(dx*.77+3,dy*.67-3.5,1.47,1.21,.32,0,7);g.fill();
 g.restore();g.strokeStyle='#110b08';g.lineWidth=2.3;g.beginPath();g.moveTo(-w,0);arc(a);g.stroke();g.restore()
}
const jewels=[null,[[429,518],[441,600],[423,482],[267,384]],[[470,388],[454,363],[408,489],[270,460]]];
function draw(s,dt){
 const {g,i}=s,t=s.t+=dt;
 const since=t-s.start,boost=pulse(since,.6,.81);
 const follow=s.hover||s.focus;
 const intent=follow||since<1.6;
 const glance=ease((t%6.7-1)*7)*(1-ease((t%6.7-3.1)*5));
 const dx=intent?(s.hover?s.mx:0):(.73*glance-.29)*cos(i*4+Math.floor(t/6.7)*3);
 const dy=intent?(s.hover?s.my:.54):glance*.46-.1;
 s.x+=(dx-s.x)*(1-exp(-dt*13));s.y+=(dy-s.y)*(1-exp(-dt*12));
 if(t>=s.next){s.blink=t;s.next=t+3.3+2.9*(.5+.5*cos(17*t+i))}
 const u=(t-s.blink)/(i===2?.52:.32);
 const shut=ease(u*3.4)*(1-ease((u-.39)/.61));
 g.clearRect(0,0,724,724);
 for(const shape of eyes[i])eye(g,i,shape,shut,s.x,s.y,boost);
 g.globalCompositeOperation='lighter';

 if(i===1){
  candle(g,631,101,t,1);candle(g,708,180,t+.91,.91);candle(g,9,210,t+2.3,.94);
  glow(g,473,258,245,.045+.025*sin(8*t)+.07*boost)
 }
 if(i===2)potion(g,t,boost);
 jewels[i].forEach(([x,y],j)=>{
  const a=max(pulse((t+1.77*j)%6.3,2.4,.33),pulse(since,.22+j*.21,.19));
  gleam(g,x,y,(j===0?25:16)*(1+boost*.49),a,'#fff6d2',i===2&&!j?jade:gold)
 });
 g.globalCompositeOperation='source-over'
}
let id=0,last=0;
const stopped=()=>reduced.matches||root.classList.contains('still')||document.hidden;
const panels=cards.map(card=>{
 const box=card.querySelector('.painting'),canvas=document.createElement('canvas');
 canvas.setAttribute('aria-hidden','true');canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
 box.append(canvas);const i=Number(card.dataset.portrait);
 const s={card,box,canvas,i,g:canvas.getContext('2d'),t:0,x:0,y:0,mx:0,my:0,next:.35+i*1.14,blink:-9,start:-9};
 function react(){
  if(stopped())return;
  s.start=s.t;s.blink=s.t+.06;s.next=s.t+3.53+i*.64
 }
 function track(e){
  const rect=box.getBoundingClientRect();
  s.mx=2*clamp((e.clientX-rect.left)/rect.width)-1;
  s.my=2*clamp((e.clientY-rect.top)/rect.height)-1
 }
 card.addEventListener('pointerenter',e=>{s.hover=true;track(e);react()});
 card.addEventListener('pointermove',track);
 card.addEventListener('pointerleave',()=>s.hover=false);
 card.addEventListener('focus',()=>{s.focus=true;react()});
 card.addEventListener('blur',()=>s.focus=false);
 card.addEventListener('click',react);
 return s
});
function frame(now){
 id=0;
 if(stopped()||!panels.some(s=>s.visible))return;
 id=requestAnimationFrame(frame);
 if(now-last<30)return;
 const dt=last?min(.065,(now-last)/1000):0;last=now;
 for(const s of panels)if(s.visible)draw(s,dt)
}
function sync(){
 cancelAnimationFrame(id);last=0;
 if(stopped()){for(const s of panels)s.g.clearRect(0,0,724,724)}
 else if(panels.some(s=>s.visible))id=requestAnimationFrame(frame)
}
const visibility=new IntersectionObserver(entries=>{
 for(const e of entries)panels.find(s=>s.box===e.target).visible=e.isIntersecting;
 sync()
});
const size=new ResizeObserver(entries=>{
 for(const e of entries){
  const s=panels.find(p=>p.box===e.target),px=max(1,min(724,Math.ceil(e.contentRect.width*min(devicePixelRatio||1,2))));
  s.canvas.width=s.canvas.height=px;s.g.setTransform(px/724,0,0,px/724,0,0)
 }
});
for(const p of panels){visibility.observe(p.box);size.observe(p.box)}
new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['class']});
reduced.addEventListener('change',sync);document.addEventListener('visibilitychange',sync)
})();

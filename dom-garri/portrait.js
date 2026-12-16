/* The supplied diptych and one matching alternate exposure share the same 1344 × 756 registration.
   Each portrait has an independent clock, a rigid articulated bust, a smile cel and two eyelids. */
(()=>{
'use strict';
const q=s=>document.querySelector(s), cards=[...document.querySelectorAll('.wall button.portrait')];
if(!cards.length)return;
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),root=document.documentElement;
const {sin,cos,min,max,exp,PI}=Math,clamp=x=>max(0,min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x));
const pulse=(t,c,r)=>exp(-(((t-c)/r)**2));
const W=672,H=756,cut=18,height=700;
const stop=()=>reduced.matches||root.classList.contains('still');
const still=()=>stop()||document.hidden;
const stadium=q('#stadium');
const winding=new IntersectionObserver(events=>events.forEach(e=>stadium.classList.toggle('visible-time',e.isIntersecting)),{threshold:.28});
winding.observe(q('.time-route'));
function light(rgb){
 const lamp=document.createElement('canvas');lamp.width=lamp.height=128;
 const g=lamp.getContext('2d'),f=g.createRadialGradient(64,64,0,64,64,64);
 for(const [x,a] of [[0,1],[.12,.77],[.38,.29],[.72,.062],[1,0]])f.addColorStop(x,'rgba('+rgb+','+a+')');
 g.fillStyle=f;g.fillRect(0,0,128,128);return lamp
}
const gold=light('255,151,35');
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

function layer(w=W,h=H){
 const cv=document.createElement('canvas');cv.width=w;cv.height=h;return cv.getContext('2d')
}
const poses=[
 {
  pivot:[336,515],eyes:[[282,304,31,13],[391,304,31,13]],eyeLine:309,
  mask:'M119 20H551V290Q539 331 465 375L444 445L392 480L335 510L280 480L226 450L217 385Q142 367 123 295Z',
  smile:'M227 346 Q277 366 308 356 Q333 385 370 357 Q401 370 443 345 L434 416 Q350 494 252 437Z',
  spark:[301,346],secondary:[434,300],period:7.65,delay:.22
 },
 {
  pivot:[338,491],eyes:[[283,266,29,11],[383,266,30,11]],eyeLine:271,
  mask:'M156 15H560L549 286L522 433Q459 491 452 521L383 580L394 612L404 738H302L300 594L203 511L148 409L135 230Z',
  smile:'M218 325 Q269 310 294 338 Q330 363 354 335 Q383 318 438 329 L431 415 Q333 489 235 418Z',
  spark:[255,313],secondary:[433,282],period:8.97,delay:1.55
 }
];
// Keep the outer contour in deep shadow and feather the collar seam once, outside the paint loop.
function mask(path,blur){
 const g=layer();g.filter='blur('+blur+'px)';g.fillStyle='white';g.fill(new Path2D(path));return g.canvas
}
function masked(img,matte){
 const g=layer();g.drawImage(img,0,0);g.globalCompositeOperation='destination-in';g.drawImage(matte,0,0);return g.canvas
}
function prepare(s,alt){
 const {photo,i,p}=s;
 const background=layer(),expression=layer();
 background.drawImage(photo,i*W,0,W,H,0,0,W,H);
 // Only the two expression patches cross the network. Restore their original registration.
 expression.drawImage(alt,i*288,0,288,272,i?184:196,i?204:226,288,272);
 s.bg=background.canvas;s.face=masked(s.bg,mask(p.mask,13));
 s.beam=masked(expression.canvas,mask(p.smile,9));
 const lids=layer();lids.fillStyle='#fff';lids.filter='blur(3px)';
 for(const [x,y,w,h] of p.eyes){
  lids.beginPath();lids.ellipse(x,y+1,w+5,h+7,0,0,PI*2);lids.fill()
 }
 s.lids=masked(expression.canvas,lids.canvas);
 s.ready=true;sync()
}
// The shutter follows the curved upper lash. During the blink the rims of the glasses remain still.
function blink(g,s,phase){
 if(phase<.004)return;
 g.save();g.beginPath();
 for(const [x,y,w,h] of s.p.eyes){
  const u=w+13,edge=y-h-7+phase*(2*h+17);
  g.moveTo(x-u,y-h-15);g.lineTo(x+u,y-h-15);g.lineTo(x+u,edge-4);
  g.quadraticCurveTo(x,edge+4,x-u,edge-4);g.closePath()
 }
 g.clip();g.globalAlpha=clamp(phase*3.1);g.drawImage(s.lids,0,0);g.restore()
}
const beam=(t,n)=>ease(t/(n?.78:.51))*(1-ease((t-(n?2.45:2.08))/(n?1:.76)));
function draw(s,dt){
 const {g,i,p}=s,t=s.t+=dt;
 const u=(t+p.period-p.delay)%p.period, response=t-s.action;
 const smile=max(beam(u,i),beam(response,i));
 if(t>=s.next){s.blink=t;s.next=t+2.85+.45*i+1.7*(.5+.5*sin(12*t+i))}
 const phase=(t-s.blink)/(i?.298:.238);
 const shutter=ease(phase*2.7)*(1-ease((phase-.48)/.52));
 // The professor bows after a pause. The younger sitter tips his head with his grin.
 const nod=max(pulse(u,1.08,.32),pulse(response,.82,.29));
 const tilt=(i?-1:1)*(.012*sin(t*1.54+i)+smile*(i?.014:.022)+.007*s.look);
 const dip=(i?7:3.3)*nod-smile*1.6+1.42*sin(t*2.4+.9*i);
 s.look+=(s.follow-s.look)*(1-exp(-8*dt));
 g.drawImage(s.bg,0,0);
 g.save();g.translate(p.pivot[0]+s.look*2,p.pivot[1]+dip);
 g.rotate(tilt);g.translate(-p.pivot[0],-p.pivot[1]);
 g.drawImage(s.face,0,0);
 if(smile>.003){g.globalAlpha=smile;g.drawImage(s.beam,0,0);g.globalAlpha=1}
 blink(g,s,shutter);
 g.globalCompositeOperation='lighter';
 const shine=max(pulse(u,1.46,.195),pulse(response,.45,.16));
 gleam(g,...p.spark,12,.76*shine,'#fffae2',gold);
 gleam(g,...p.secondary,9,.43*shine,'#fff2bb',gold);
 g.restore();
 g.save();g.globalCompositeOperation='lighter';
 if(!i){
  for(const [x,y,v] of [[35,308,1.23],[95,322,.91],[146,371,.84],[596,402,1.15]])candle(g,x,y,t+x,v);
  glow(g,153,372,205,.048+.02*sin(6*t));
 }else{
  candle(g,557,329,t,.96);candle(g,607,344,t+.85,.97);candle(g,111,493,t+1.7,.93);
  glow(g,117,166,102,.14+.048*sin(t*2.85));
  gleam(g,382,605,15,.63*pulse((t+1.3)%6.3,1.98,.32),'#fff',gold)
 }
 g.restore()
}

let id=0,last=0;
const panels=cards.map((card,i)=>{
 const box=card.querySelector('.painting'),photo=box.querySelector('img'),canvas=document.createElement('canvas');
 canvas.setAttribute('aria-hidden','true');box.append(canvas);
 const s={card,box,photo,canvas,i,p:poses[i],g:canvas.getContext('2d'),t:0,look:0,follow:0,
          next:i?2.54:.98,action:-19,blink:-18,visible:false,ready:false};
 function greet(){
  if(still()||s.t-s.action<.43)return;
  s.action=s.t;s.next=s.t+(i?.81:.59)
 }
 card.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')greet()});
 card.addEventListener('pointermove',ev=>{
  if(ev.pointerType!=='mouse')return;
  const rect=box.getBoundingClientRect();s.follow=clamp((ev.clientX-rect.left)/rect.width)*2-1
 });
 card.addEventListener('pointerleave',()=>s.follow=0);
 card.addEventListener('focus',greet);card.addEventListener('click',greet);
 return s
});
function frame(now){
 id=0;
 if(still()||!panels.some(s=>s.visible&&s.ready))return;
 id=requestAnimationFrame(frame);
 if(now-last<30)return;
 const dt=last?min(.074,(now-last)/1000):0;last=now;
 for(const s of panels)if(s.visible&&s.ready)draw(s,dt)
}
function sync(){
 cancelAnimationFrame(id);id=0;last=0;
 if(stop()){for(const s of panels)s.g.clearRect(0,0,W,H)}
 else if(!document.hidden&&panels.some(s=>s.visible&&s.ready))id=requestAnimationFrame(frame)
}
const visibility=new IntersectionObserver(entries=>{
 for(const e of entries)panels.find(s=>s.box===e.target).visible=e.isIntersecting;
 sync()
});
const size=new ResizeObserver(entries=>{
 for(const e of entries){
  const s=panels.find(p=>p.box===e.target),px=max(1,min(W,Math.ceil(e.contentRect.width*min(devicePixelRatio||1,2))));
  s.canvas.width=px;s.canvas.height=Math.round(px*height/W);
  s.g.setTransform(px/W,0,0,s.canvas.height/height,0,-cut*s.canvas.height/height)
 }
 sync()
});
const sheet=new Image(),exposure='assets/gallery.webp';
function prime(){
 if(!sheet.getAttribute('src')){
  sheet.fetchPriority='low';
  sheet.src=exposure.startsWith('data:')?exposure:exposure+'?faces=2'
 }
}
if(!stop())prime();
let loading=false;
function warm(){
 if(loading||stop())return;
 loading=true;
 prime();
 for(const s of panels){
  s.photo.loading='eager';
  Promise.all([s.photo.decode(),sheet.decode()]).then(()=>{
    if(sheet.naturalWidth===576&&sheet.naturalHeight===272&&s.photo.naturalWidth===W*2)prepare(s,sheet);
  }).catch(()=>{loading=false})
 }
}
const near=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting))warm()},{rootMargin:'900px 0px'});
for(const p of panels){visibility.observe(p.box);size.observe(p.box)}
near.observe(q('.wall'));
function preference(){if(!stop()&&panels.some(s=>s.visible))warm();sync()}
new MutationObserver(preference).observe(root,{attributes:true,attributeFilter:['class']});
reduced.addEventListener('change',preference);document.addEventListener('visibilitychange',sync)
})();

/* Полёт. Все траектории привязаны к времени и к ландшафту. Космонавт движется
   как одно твёрдое тело. Точки крепления троса и искры едут вместе с ним. */
const hero = document.querySelector('.hero');
const doc = document.documentElement;
const scene = hero.querySelector('.orbit');
const pilot = scene.querySelector('.traveller');
const horizon = scene.querySelector('.horizon');
const field = scene.querySelector('.orbit-sky');
const ctx = field.getContext('2d');
const glass = scene.querySelector('.visor');
const flare = scene.querySelector('.flare');
const led = scene.querySelector('.mission-light');
const radio = document.querySelector('.radio');
const contact = radio.closest('.contact');
let inView = false;
const controls = hero.querySelector('.flight-tools');
const mode = hero.querySelector('.change-sky');
const pause = hero.querySelector('.freeze');
const live = hero.querySelector('.flight-status');
const preference = matchMedia('(prefers-reduced-motion: reduce)');
const compact = matchMedia('(max-width:800px), (max-aspect-ratio:9/10)');
const landscape = matchMedia('(min-width:520px) and (min-aspect-ratio:3/2) and (max-height:500px)');
const sin = Math.sin, cos = Math.cos, tau = Math.PI * 2;
const lowData = !!navigator.connection?.saveData;
let w, h, size, px, py, scroll = 0, raf = 0, last = 0, elapsed = 0, alive = true;
let classic = false, paused = false, tx = 0, ty = 0, x = 0, y = 0;
let pulse = -10, impact = null, trails = [];
const clamp = (x, a=0, b=1) => Math.min(b, Math.max(a, x));
const random = (n) => (Math.sin(n * 876.345 + 662) * 19535.2 % 1 + 1) % 1;
const stars = Array.from({length: 232}, (_, i) => ({
  u: random(5*i+5), v: random(5*i+6), z: random(5*i+7), speed:random(5*i+8), phase:tau*random(5*i+9)
}));

function progress() {
  const view = Math.min(innerHeight,h);
  return clamp((scrollY - (h - view))/view);
}

function measure() {
  w = hero.offsetWidth; h = hero.offsetHeight;
  const dpr = Math.min(devicePixelRatio, w < 820 ? 1.6 : 1.25, 2050/w);
  field.width = Math.round(w*dpr); field.height = Math.round(h*dpr);
  ctx?.setTransform(dpr,0,0,dpr,0,0);
  size = pilot.offsetWidth; px = pilot.offsetLeft; py = pilot.offsetTop;
  scroll = progress();
  if (!raf && !classic && !preference.matches && !lowData) paint(elapsed);
}

function line(x1,y1,x2,y2,c,b) {
  ctx.strokeStyle=c; ctx.lineWidth=b;
  ctx.beginPath(); ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
}
function shine(cx,cy,r,color) {
  ctx.fillStyle=color;
  ctx.beginPath();ctx.moveTo(cx-r,cy);
  ctx.quadraticCurveTo(cx,cy,cx,cy-r*1.35);
  ctx.quadraticCurveTo(cx,cy,cx+r,cy);
  ctx.quadraticCurveTo(cx,cy,cx,cy+r*1.35);
  ctx.quadraticCurveTo(cx,cy,cx-r,cy);
  ctx.fill();
}
function light(cx,cy,r) {
  const bloom=ctx.createRadialGradient(cx,cy,0,cx,cy,r);
  bloom.addColorStop(0,'#fffce2');bloom.addColorStop(.09,'#ffb34eeb');
  bloom.addColorStop(.39,'#ff651e63');bloom.addColorStop(1,'#ff691300');
  ctx.fillStyle=bloom;ctx.fillRect(cx-r,cy-r,r*2,r*2);
}

// The umbilical trails behind the pack. Its free loop lags the pilot's rotation.
function tether(t,ax,ay,s,spin) {
  const m=sin(t*.72)*s*.035, j=cos(t*.87)*s*.025;
  const cable=new Path2D();
  cable.moveTo(ax,ay);
  const a=ax+s*.35, b=ay-s*(.11+spin*.3)+m;
  cable.bezierCurveTo(ax+s*.09,ay-s*.19+j, a-s*.13,b-s*.22,a,b);
  cable.bezierCurveTo(a+s*.11,b+s*.21, a-s*.12,b+s*.32+j, a-s*.105,b+s*.15+j);
  cable.bezierCurveTo(a-s*.09,b-s*.04, a+s*.18,b+s*.32+m, w+s*.22,b-s*.25+j);
  for(const [color,width] of [['#090f20',.015],['#fcd496',.010],['#a44529',.005]]){
    ctx.strokeStyle=color;ctx.lineWidth=Math.max(.85,s*width);ctx.stroke(cable);
  }
  ctx.setLineDash([s*.006,s*.065]);ctx.strokeStyle='#141b29';ctx.lineWidth=s*.012;ctx.stroke(cable);ctx.setLineDash([]);
}

function sky(t,boost) {
  ctx.clearRect(0,0,w,h);
  const mobile=compact.matches && !landscape.matches;
  const daylight=doc.dataset.theme==='light';
  const ox=w*(mobile?.51:.68),oy=h*(mobile?.70:.47);
  const total=w<700?108:232;
  ctx.globalCompositeOperation=daylight?'source-over':'lighter';
  for(let i=0;i<total;i++){
    const star=stars[i], f=star.z*star.z;
    // Perspective projection from a slow-moving star field.
    const z=1.28-((star.speed+.011*t*(1+.5*f))%1);
    const depth=1/z, dx=(star.u-.5)*w*1.35,dy=(star.v-.5)*h*1.25;
    const sx=ox+dx*depth+x*f*24, sy=oy+dy*depth+y*f*18+scroll*90*f;
    if(sx<0||sx>w||sy<0||sy>h) continue;
    const dim=mobile?(sy<py-size*.54?.24:1):(sx<w*.47?.29:1);
    const a=clamp((1.28-z)*8)*clamp((z-.28)*7)*dim*(.57+.39*sin(star.phase+t*(1+star.speed)));
    const r=(.55+f*.95)*Math.min(1.7,depth);
    ctx.globalAlpha=daylight?a*.62:a;
    if(boost>.02) line(sx,sy,sx-dx*depth*boost*.20,sy-dy*depth*boost*.20,'#ffc586',r*.8);
    if(i%11===1)shine(sx,sy,2.4*r,daylight?'#c73d11':'#ffdb98');
    else{ctx.fillStyle=daylight?'#764529':(i%4?'#ffe5bc':'#b4e7ff');ctx.fillRect(sx,sy,r,r);}
  }
  ctx.globalAlpha=1;
  for(let i=0;i<4;i++){
    const u=((t+2.35*i+.75)%(8.5+i)) / 1.65;
    if(u>1)continue;
    const cx=w*(mobile?1.12-.98*u:1.04-i*.145-.49*u);
    const cy=h*(mobile?.49+.27*u:.025+.08*(i%3)+.28*u);
    const length=Math.min(w*.13,190)*sin(Math.PI*u);
    const g=ctx.createLinearGradient(cx,cy,cx+length,cy-length*.38);
    g.addColorStop(0,'#ffeaca');g.addColorStop(.12,'#ff996a');g.addColorStop(1,'#ff886000');
    ctx.globalAlpha=sin(Math.PI*u)*.85;
    line(cx,cy,cx+length,cy-length*.38,g,1.3);
    light(cx,cy,7);
  }
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
}

function beacon(t,cx,cy,r) {
  ctx.globalCompositeOperation='lighter';
  light(cx,cy,r*2.7);shine(cx,cy,r,'#ffe19d');
  for(let i=0;i<23;i++){
    const a=i*2.4+t*.6,rad=r*(1.15+1.5*random(i+1));
    ctx.globalAlpha=.5+.4*sin(i*7+t*2);
    const bx=cx+cos(a)*rad,by=cy+sin(a)*rad*.45-cos(a)*rad*.42;
    if (i%9===1)shine(bx,by,r*.21,'#fff8c7');
    else {ctx.fillStyle='#ffae52';ctx.fillRect(bx,by,1.7,1.7);}
  }
  if(impact && t-pulse<1.6) {
    const d=t-pulse, u=d/1.6;
    for(let i=0;i<67;i++){
      const a=i*2.4, dist=(1-Math.pow(1-u,4))*size*(.24+.78*random(i));
      const bx=impact.x*w+cos(a)*dist,by=impact.y*h+sin(a)*dist;
      const len=(1-u)*dist*.17;
      ctx.globalAlpha=(1-u)**1.9;
      line(bx,by,bx-cos(a)*len,by-sin(a)*len,i%3?'#ffc070':'#ccfcff',1+random(i)*1.5);
    }
    ctx.globalAlpha=(1-u)**5;light(impact.x*w,impact.y*h,size*.28);
  }
  let k=0;
  for(const pt of trails){
    const age=t-pt.t;
    if(age>.85)continue;
    trails[k++]=pt;
    ctx.globalAlpha=(1-age/.85)**2*.9;
    shine(pt.x+age*pt.d,pt.y+age*26,pt.r*(1-age),'#ffd98f');
  }
  trails.length=k;
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
}

function paint(t) {
  const sm=compact.matches && !landscape.matches;
  const entrance=clamp(1-t/2.6)**3;
  const kick=clamp((t-pulse)/1.85);
  const boost=sin(Math.PI*kick)**2;
  const zoom=1+.025*sin(t*.71)-entrance*.4+scroll*.24-.14*boost;
  const s=size*zoom;
  const angle=-.213+.079*sin(t*.82)-.06*x+.05*y+.40*entrance+.17*boost-.19*scroll;
  const cx=px+size*(.025*sin(.95*t)+.035*x-.14*scroll+.28*entrance+.054*boost);
  const cy=py+size*(.040*cos(1.14*t)+.025*y-.06*scroll-.14*entrance-.075*boost);
  const at=(u,v)=>[cx+s*(u*cos(angle)-v*sin(angle)),cy+s*(u*sin(angle)+v*cos(angle))];
  pilot.style.transform='translate3d('+(cx-px)+'px,'+(cy-py)+'px,0) translate(-50%,-50%) rotate('+angle+'rad) scale('+zoom+')';
  horizon.style.transform='translate3d('+(-x*10)+'px,'+(-y*7+scroll*h*.25)+'px,0) scale('+(1+.024*(1+sin(t*.3))+.11*entrance+scroll*.11)+')';
  glass.style.transform='translateX('+(-26+50*((t/7.6)%1)+x*9)+'%)';
  led.style.opacity=sin(5*t)>.68?'1':'.08';
  flare.style.opacity=String(.5+sin(t*2.05)*.19+boost*.29);
  if (!ctx) return;
  sky(t,boost+entrance);
  tether(t,...at(.03,-.31),s,angle);
  const [bx,by]=at(-.493,.158);
  beacon(t,bx+.01*s*sin(t),by+.022*s*cos(2*t),s*(sm?.035:.028)*(1+.15*cos(t*2)));
}

function frame(now) {
  const dt=last?Math.min(.06,(now-last)/1000):0;
  last=now;elapsed+=dt;
  const damping=1-Math.exp(-dt*3.1);
  x+=(tx-x)*damping; y+=(ty-y)*damping;
  paint(elapsed);
  raf=requestAnimationFrame(frame);
}

function sync() {
  const quiet=preference.matches||lowData;
  const visible=alive && !document.hidden;
  const cover=!classic && scrollY+innerHeight<=h+1;
  if(doc.hasAttribute('data-orbit-cover')!==cover){
    doc.toggleAttribute('data-orbit-cover',cover);
    dispatchEvent(new Event('orbit-cover'));
  }
  if(visible && !paused && !quiet && !classic){
    if(!raf) {last=0;raf=requestAnimationFrame(frame);}
  } else {
    cancelAnimationFrame(raf);raf=0;last=0;
  }
  if(quiet && (pilot.style.transform || horizon.style.transform)) {
    pilot.style.removeProperty('transform');horizon.style.removeProperty('transform');
    glass.style.removeProperty('transform');
    ctx?.clearRect(0,0,w,h);trails=[];
  }
  if (pause.hidden!==quiet) pause.hidden=quiet;
  doc.toggleAttribute('data-flight-active', !quiet && !classic && !paused);
  radio.classList.toggle('transmitting',inView && !quiet && !document.hidden && !paused);
}

mode.addEventListener('click',()=>{
  classic=!classic;
  hero.classList.toggle('classic',classic);
  live.textContent=classic?'Монограмма и проекты':'Полёт над планетой';
  if(!classic&&!paused)elapsed=0;
  pulse=-10;trails=[];
  dispatchEvent(new Event('orbit-scene'));
  scroll=progress();
  if(!classic && !preference.matches && !lowData) paint(elapsed);
  sync();
});
pause.addEventListener('click',()=>{
  paused=!paused;
  pause.setAttribute('aria-pressed',String(paused));
  pause.setAttribute('aria-label',paused?'Продолжить анимацию обложки':'Приостановить анимацию обложки');
  sync();
});

hero.addEventListener('pointermove',e=>{
  if(!raf||e.pointerType!=='mouse')return;
  tx=e.clientX/w*2-1;ty=(e.clientY+scrollY)/h*2-1;
  if(e.target.closest('a,button')||e.clientX<w*.46)return;
  const prev=trails.at(-1),xx=e.clientX, yy=e.clientY+scrollY;
  if(!prev||Math.hypot(xx-prev.x,yy-prev.y)>12){
    trails.push({x:xx,y:yy,t:elapsed,r:2+Math.random()*5,d:(Math.random()-.5)*30});
    if(trails.length>48)trails.shift();
  }
},{passive:true});
hero.addEventListener('pointerleave',()=>{tx=ty=0;});
hero.addEventListener('click',e=>{
  if(!raf||e.target.closest('a,button,h1,p')||elapsed-pulse<.45)return;
  impact={x:e.clientX/w,y:(e.clientY+scrollY)/h};pulse=elapsed;
});
new IntersectionObserver(([entry])=>{alive=entry.isIntersecting;sync()}).observe(hero);
new ResizeObserver(()=>{measure();sync()}).observe(hero);
addEventListener('resize',()=>{measure();sync()},{passive:true});
addEventListener('scroll',()=>{scroll=progress();sync()},{passive:true});
preference.addEventListener('change',()=>{measure();sync()});
addEventListener('themechange',()=>{if(paused && !classic && !preference.matches && !lowData) paint(elapsed)});
document.addEventListener('visibilitychange',sync);
controls.hidden=false;
measure();sync();

// A slow change of attitude, plus the same light that follows the astronaut.
new IntersectionObserver(([entry])=>{
  inView=entry.isIntersecting;
  sync();
}).observe(radio);
contact.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse' || !radio.classList.contains('transmitting'))return;
  radio.style.setProperty('--rx', ((e.clientX/innerWidth-.5)*18)+'px');
  radio.style.setProperty('--ry', ((e.clientY/innerHeight-.5)*16)+'px');
},{passive:true});
contact.addEventListener('pointerleave',()=>{
  radio.style.removeProperty('--rx');
  radio.style.removeProperty('--ry');
});

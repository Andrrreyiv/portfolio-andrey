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
let sceneIndex=0, film=true, classic = false, paused = false, tx = 0, ty = 0, x = 0, y = 0;
let pulse = -10, impact = null, trails = [];
const clamp = (x, a=0, b=1) => Math.min(b, Math.max(a, x));
const random = (n) => (Math.sin(n * 876.345 + 662) * 19535.2 % 1 + 1) % 1;
const stars = Array.from({length: 610}, (_, i) => ({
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
  plane={x:horizon.offsetLeft,y:horizon.offsetTop,w:horizon.offsetWidth,h:horizon.offsetHeight};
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
  if(film){
    const l=new Path2D();
    l.moveTo(ax,ay);
    const bend=sin(t*.83)*s*.086;
    l.bezierCurveTo(ax+s*.40,ay+s*.19+bend,w-s*.17,ay-s*.19+bend,w+s*.11,ay-s*.29);
    const reflection=ctx.createLinearGradient(ax,ay,w,ay-s*.21);
    reflection.addColorStop(0,'#444a56');reflection.addColorStop(.65,'#dcac77');reflection.addColorStop(1,'#faf1d9');
    ctx.strokeStyle='#1b1921';ctx.lineWidth=s*.010;ctx.stroke(l);
    ctx.strokeStyle=reflection;ctx.lineWidth=s*.0065;ctx.stroke(l);
    ctx.save();ctx.translate(0,-s*.0016);ctx.strokeStyle='#fff5cc66';ctx.lineWidth=s*.0018;ctx.stroke(l);ctx.restore();
    return;
  }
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

// Orbital plane and atmosphere, in coordinates tied to the image of Earth.
const cloudBank=new Image();
if(!lowData) cloudBank.src=new URL('../orbit/clouds.webp',import.meta.url).href;
let plane={x:0,y:0,w:1,h:1}, limb;
function moveEarth(t,entrance) {
  const scale=1.044+.022*cos(t*.27)+.062*entrance+scroll*.11;
  const dx=-x*12+sin(t*.19)*plane.w*.024;
  const dy=-y*9+scroll*h*.25+sin(t*.27-.6)*plane.h*.023;
  horizon.style.transform='translate3d('+dx+'px,'+dy+'px,0) scale('+scale+')';
  limb={x:plane.x+dx+plane.w*.72*(1-scale),y:plane.y+dy+plane.h*.54*(1-scale),w:plane.w*scale,h:plane.h*scale};
}
function ground(u) {
  const d=1-u;
  return .281+.310*d+.51*d*d;
}

// Banks at different altitudes. The foreground overtakes the thin high cloud.
function weather(t,day) {
  if(!cloudBank.complete||!cloudBank.naturalWidth)return;
  ctx.save();
  const layer=(u,v,span,tilt,thickness,alpha)=>{
    ctx.save();
    ctx.translate(limb.x+u*limb.w,limb.y+v*limb.h);
    ctx.rotate(tilt);
    const wide=limb.w*span, high=wide*thickness;
    ctx.globalAlpha=alpha;
    ctx.drawImage(cloudBank,-wide/2,-high/2,wide,high);
    ctx.restore();
  };
  if(film){
    const far=.71+.103*sin(t*.097);
    const near=.73+.177*sin(t*.122-.75);
    layer(far,ground(far)+.121,.47,Math.atan(-(.31+1.02*(1-far))*limb.h/limb.w),.169,.59);
    layer(near,ground(near)+.34,.66,Math.atan(-(.31+1.02*(1-near))*limb.h/limb.w),.332,.82);
    const last=.99+.16*cos(t*.113);
    layer(last,ground(last)+.598,.59,-.19,.47,.68);
    // Specular highlight at the sunrise as it shifts behind the astronaut.
    const bx=limb.x+.87*limb.w,by=limb.y+.334*limb.h;
    ctx.globalCompositeOperation='lighter';
    ctx.globalAlpha=.38+.25*sin(t*1.07);
    light(bx,by,limb.w*.056);
  } else {
    layer(.56+.11*sin(t*.142),.649,.37,-.014,.226,day?.51:.23);
    layer(.78+.18*sin(t*.158-.75),.703,.48,.012,.17,day?.53:.29);
  }
  ctx.restore();
}

// Each comet has a solid nucleus, two tapering tails and a short dust trail.
function comets(t,sm,day) {
  const paths=sm?[[.92,.516,.13,.61],[.06,.525,.84,.654],[.78,.53,.07,.735]]
    :[[.67,.048,.32,.294],[.97,.106,.54,.317],[.08,.08,.51,.233]];
  const laps=[1.05,5.78,11.06];
  for(let i=0;i<paths.length;i++){
    const u=((t+16-laps[i])%16)/(i===1?1.86:2.43);
    if(u<0||u>=1)continue;
    const [x0,y0,x1,y1]=paths[i];
    const a=sin(Math.PI*u), ox=(x0+(x1-x0)*u)*w, oy=(y0+(y1-y0)*u-.022*a)*h;
    const vx=(x1-x0)*w,vy=(y1-y0-.022*Math.PI*cos(Math.PI*u))*h;
    const L=Math.min(254,w*.181)*a;
    const tone=day?'#c73e15':i===1?'#ffc784':'#c3e3ff';
    ctx.save();
    ctx.translate(ox,oy);ctx.rotate(Math.atan2(vy,vx));
    const s=sm?.72:1;
    ctx.scale(s,s);
    const trail=ctx.createLinearGradient(0,0,-L/s,0);
    trail.addColorStop(0,day?'#ff8b38':'#fff');trail.addColorStop(.13,tone);
    trail.addColorStop(1,tone+'00');
    for(const [width,alpha] of [[11,.075],[4,.20],[1.35,.90]]){
      ctx.globalAlpha=a*alpha;
      ctx.fillStyle=trail;ctx.beginPath();
      ctx.moveTo(1,0);ctx.lineTo(-L/s,width);ctx.lineTo(-L/s,-width);ctx.fill();
    }
    for(let n=0;n<27;n++){
      const p=(random(n+1)+u*4)%1;
      ctx.globalAlpha=a*(1-p)*.67;
      line(-p*L,(random(n+29)-.5)*p*18,-p*L-3,(random(n+29)-.5)*p*18,tone,.8);
    }
    ctx.globalAlpha=a*.91;
    const glow=ctx.createRadialGradient(0,0,0,0,0,19);
    glow.addColorStop(0,'#fff');glow.addColorStop(.12,tone);glow.addColorStop(.4,tone+'3a');glow.addColorStop(1,tone+'00');
    ctx.fillStyle=glow;ctx.fillRect(-19,-19,38,38);
    ctx.restore();
  }
}

function sky(t,boost) {
  ctx.clearRect(0,0,w,h);
  const mobile=compact.matches && !landscape.matches;
  const daylight=!film && doc.dataset.theme==='light';
  const ox=w*(mobile?.51:.68),oy=h*(mobile?.70:.47);
  const total=w<700?244:610;
  ctx.save();
  ctx.globalCompositeOperation=daylight?'source-over':'lighter';
  // A sidereal layer crosses the screen more slowly than the perspective field.
  // Limit work on small screens and exclude all pixels on the surface of Earth.
  if(film){
    const count=mobile?260:590;
    for(let i=0;i<count;i++){
      const pt=stars[i];
      const sx=((pt.u+t*(.0011+.003*pt.z))%1)*w;
      const sy=pt.v*h*.88+cos(t*.14+pt.phase)*pt.z*9;
      const above=ground((sx-limb.x)/limb.w)-(sy-limb.y)/limb.h;
      if(above<.03)continue;
      const dim=mobile?(sy<py-size*.62?.58:1):(sx<w*.46&&sy>h*.17?.52:1);
      const r=.7+pt.speed**4*1.07;
      ctx.globalAlpha=clamp((above-.03)*10)*(.53+.33*sin(t*(.65+pt.speed)+pt.phase))*dim;
      ctx.fillStyle=i%6===0?'#ffdab0':i%3===0?'#b4d6ff':'#e9f4ff';
      ctx.fillRect(sx,sy,r,r);
      if(i%43===2)shine(sx,sy,r*2.08,'#bbdaff');
    }
  }
  for(let i=0;i<total;i++){
    const star=stars[i], f=star.z*star.z;
    // Projection and twinkle use separate clocks. Distant stars barely shift.
    const z=1.35-((star.speed+(.007+.029*f)*t)%1);
    const depth=1/z, dx=(star.u-.5)*w*1.52,dy=(star.v-.5)*h*1.47;
    const sx=ox+dx*depth+x*f*24+sin(t*.25+f)*f*29;
    const sy=oy+dy*depth+y*f*18+scroll*90*f;
    if(sx<0||sx>w||sy<0||sy>h)continue;
    const u=(sx-limb.x)/limb.w,v=(sy-limb.y)/limb.h;
    let skyMask=film?clamp((ground(u)-v-.01)*19):clamp((.71-v)*15);
    if(!film) skyMask*=clamp((Math.hypot((u-.827)/.252,(v-.635)/.588)-1)*8);
    if(!skyMask)continue;
    const dim=mobile?(sy<py-size*.53?.4:1):(sx<w*.456&&sy>h*.17?.35:1);
    const a=clamp((1.35-z)*7)*clamp((z-.35)*7)*dim*skyMask*(.64+.35*sin(star.phase+t*(.92+star.speed)));
    const r=(.49+f*.79)*Math.min(1.68,depth);
    ctx.globalAlpha=daylight?a*.53:a;
    if(boost>.02)line(sx,sy,sx-dx*depth*boost*.17,sy-dy*depth*boost*.17,'#b3dcff',r*.79);
    if(i%18===1)shine(sx,sy,2.52*r,daylight?'#c73d11':'#e0eeff');
    else{ctx.fillStyle=daylight?'#704320':(i%4?'#e4f1ff':'#ffce99');ctx.fillRect(sx,sy,r,r);}
  }
  ctx.globalAlpha=1;
  comets(t,mobile,daylight);
  ctx.restore();
  weather(t,daylight);
}


function beacon(t,cx,cy,r) {
  if(film){
    const shade=ctx.createRadialGradient(cx,cy,0,cx,cy,r*3.4);
    shade.addColorStop(0,'#00030bc0');shade.addColorStop(1,'#0e111c00');
    ctx.fillStyle=shade;ctx.fillRect(cx-r*3.4,cy-r*3.4,r*6.8,r*6.8);
  }
  ctx.globalCompositeOperation='lighter';
  light(cx,cy,r*2.7);shine(cx,cy,r,'#ffe19d');
  for(let i=0;i<(film?10:23);i++){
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
  const angle=(film?-.062:-.213)+.079*sin(t*.82)-.06*x+.05*y+.40*entrance+.17*boost-.19*scroll;
  const cx=px+size*(.025*sin(.95*t)+.035*x-.14*scroll+.28*entrance+.054*boost);
  const cy=py+size*(.040*cos(1.14*t)+.025*y-.06*scroll-.14*entrance-.075*boost);
  const at=(u,v)=>[cx+s*(u*cos(angle)-v*sin(angle)),cy+s*(u*sin(angle)+v*cos(angle))];
  pilot.style.transform='translate3d('+(cx-px)+'px,'+(cy-py)+'px,0) translate(-50%,-50%) rotate('+angle+'rad) scale('+zoom+')';
  moveEarth(t,entrance);
  glass.style.transform='translateX('+(-26+50*((t/7.6)%1)+x*9)+'%)';
  led.style.opacity=sin(5*t)>.68?'1':'.08';
  flare.style.opacity=String(.5+sin(t*2.05)*.19+boost*.29);
  if (!ctx) return;
  sky(t,boost+entrance);
  tether(t,...(film?at(-.015,-.125):at(.03,-.31)),s,angle);
  const [bx,by]=film?at(-.497,sm?.032:.081):at(-.493,.158);
  beacon(t,bx+.01*s*sin(t),by+.022*s*cos(2*t),s*(film?(sm?.029:.022):(sm?.035:.028))*(1+.15*cos(t*2)));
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
  sceneIndex=(sceneIndex+1)%3;
  film=sceneIndex===0;classic=sceneIndex===2;
  hero.classList.toggle('film',film);
  if(!classic){
    const art=pilot.querySelector('img');
    art.src=new URL(film?'../orbit/eva.webp':'../orbit/pilot.webp',import.meta.url).href;
    hero.querySelector('#window-arc path').setAttribute('d',film?
      'M264 320C227 192 329 138 445 144C575 140 644 269 606 380C577 460 459 496 364 449C302 415 278 374 264 320Z':
      'M204 257C176 181 246 68 309 84C369 93 413 120 427 163C413 242 353 309 283 334C242 332 217 301 204 257Z');
    flare.parentElement.setAttribute('transform',film?'translate(282 31)':'translate(0 0)');
  }
  hero.classList.toggle('classic',classic);
  live.textContent=['Орбита Земли','Иллюстрация. Полёт над планетой','Монограмма и проекты'][sceneIndex];
  if(!classic&&!paused)elapsed=0;
  pulse=-10;trails=[];
  measure();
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

const hero = document.querySelector('.hero');
const doc = document.documentElement;
const scene = hero.querySelector('.exhibit');
const panel = scene.querySelector('.kit-inputs');
const swatches = [...scene.querySelectorAll('.swatches button')];
const photo = scene.querySelector('.fabric img');
const freeze = scene.querySelector('.freeze');
const input = panel.querySelector('.kit-number input');
const nameInput = panel.querySelector('.kit-surname input');
const canvas = scene.querySelector('.cloth');
const print = scene.querySelector('.lettering');
const ctx = print.getContext('2d');
const toggle = hero.querySelector('.change-sky');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const shades = swatches.map(btn=>({rgb:btn.dataset.dye.split(' ').map(Number),white:btn.hasAttribute('data-white')}));
const matrix = scene.querySelector('feColorMatrix');
let paused=false, manual=false, classic=hero.classList.contains("classic"), visible=true, active=0, previous=0;
let ready=false, engine=null, loading=false, anim=0, timer, last=0, start=0, blend=1;
let dirty=false, inputFrame=0, frameMs=16, currentScale=1, sinceResize=0;
function queuePrint(){
  dirty=true;
  if(!anim && !inputFrame) inputFrame=requestAnimationFrame(()=>{
    inputFrame=0;
    if(dirty) writePrint();
  });
}
function writePrint(){
  dirty=false;
  const surname=nameInput.value.trim().replace(/\s+/gu,' ').toLocaleUpperCase('ru-RU');
  const number=input.value;
  ctx.setTransform(1,0,0,1,-284,-130);
  ctx.clearRect(0,0,1000,1000);
  ctx.textAlign='center'; ctx.fillStyle='white';
  const lines=[surname];
  if(surname.length>17){
    const mid=Math.round(surname.length/2);
    const cuts=[...surname.matchAll(/[-\s‐‑]/gu)].map(m=>m.index+1).filter(i=>Math.abs(mid-i)<mid*.55);
    const pos=cuts.sort((a,b)=>Math.abs(a-mid)-Math.abs(b-mid))[0] || (surname.length>20?Array.from(surname).slice(0,Math.ceil(Array.from(surname).length/2)).join('').length:0);
    if(pos) lines.splice(0,1,surname.slice(0,pos).trim(),surname.slice(pos).trim());
  }
  ctx.font='870 '+(lines.length>1?49:68)+'px Onest, sans-serif';
  if ('letterSpacing' in ctx) ctx.letterSpacing='2px';
  lines.forEach((s,i)=>ctx.fillText(s,500,lines.length>1?207+i*52:248,365));
  if ('letterSpacing' in ctx) ctx.letterSpacing='-13px';
  ctx.font='880 340px Onest, sans-serif';
  ctx.save();ctx.translate(493,575);ctx.scale(.76,1);
  ctx.fillText(number,0,0,440);
  ctx.restore();
  engine?.print();
  if (!anim) render(0);
}
function fallback(){
  const [red,green,blue]=shades[active].rgb;
  const rows=[red,green,blue].map(c=>[c,.115,.885-c,0,0].join(' '));
  matrix.setAttribute('values',rows.join(' ')+' 0 0 0 1 0');
  photo.style.filter=active?'url(#kit-color)':'none';
  scene.classList.toggle('light-print',shades[active].white);
}
function render(dt){
  if(engine && !reduce.matches) engine.draw(dt,shades[previous],shades[active],blend);
}
function running(){return ready && visible && !document.hidden && !classic && !reduce.matches && !paused}
function tick(now){
  if(dirty) writePrint();
  anim=0;
  if (!running() || !engine) return;
  if (blend<1) {
    const s=Math.min(1,Math.max(0,(now-start)/(manual?280:810)));
    blend=manual ? .22+.78*(1-(1-s)**3) : s*s*(3-2*s);
  }
  if(last && now>last && now-last<170){
    frameMs=.90*frameMs+.10*(now-last);
    // Drop internal pixel count only if the device consistently misses the frame budget.
    if(++sinceResize>38 && frameMs>26 && currentScale>.70){
      currentScale=.69; sinceResize=0; engine.resize(currentScale);
    }
  }
  render(last?(now-last)*.001:0);
  last=now;
  anim=requestAnimationFrame(tick);
}
function choose(next){
  if(next===active) return;
  previous=active; active=next;
  scene.style.setProperty('--tone',swatches[active].style.getPropertyValue('--swatch'));
  swatches[previous].setAttribute('aria-pressed','false');
  swatches[active].setAttribute('aria-pressed','true');
  if (!engine || reduce.matches) fallback();
  blend=engine&&running()?0:1; start=performance.now();
  if(blend===1) render(0);
}
function resize(){
  if(!engine || classic || reduce.matches) return;
  engine.resize(currentScale); render(0);
}
function sync(){
  clearTimeout(timer);
  const on=running();
  scene.classList.toggle('playing',on);
  scene.classList.toggle('simulated',!!engine && !reduce.matches);
  freeze.setAttribute('aria-pressed',String(paused));
  const title=paused?'Продолжить показ':'Приостановить анимацию';
  freeze.setAttribute('aria-label',title);
  freeze.title=title;
  if (!on) {
    cancelAnimationFrame(anim); anim=last=0;
    if(dirty) queuePrint();
    if (blend<1){blend=1; render(0)}
    return;
  }
  if(engine && !anim) anim=requestAnimationFrame(tick);
  if(!manual) timer=setTimeout(()=>{choose((active+1)%swatches.length); sync()},4200);
  if(!engine && !loading && !navigator.connection?.saveData) loadCloth();
}
async function loadCloth(){
  loading=true;
  try {
    const {makeCloth}=await import('./cloth.js?v=2');
    if(!running()){loading=false;return}
    engine=makeCloth(canvas,photo,print);
    if(engine){resize();sync()}
  } catch {
    // All form controls remain usable with just the poster and the print overlay.
    engine=null;
    scene.classList.remove('simulated');
  }
}
function keepChoice(){manual=true;clearTimeout(timer)}
swatches.forEach((btn,i)=>{
  btn.title=btn.getAttribute('aria-label');
  btn.addEventListener('click',()=>{keepChoice(); choose(i)});
});
freeze.addEventListener('click',()=>{paused=!paused; sync()});
for (const field of [input,nameInput]){
  field.addEventListener('focus',()=>{keepChoice();field.select()});
  field.addEventListener('input',()=>{
    if(field===input) input.value=input.value.replace(/\D/g,'').slice(0,2);
    queuePrint();
  });
  field.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing)field.blur()});
}
canvas.addEventListener('webglcontextlost',e=>{
  e.preventDefault();engine=null;fallback();cancelAnimationFrame(anim);anim=0;sync();
});
canvas.addEventListener('webglcontextrestored',()=>{loading=false; sync()});
addEventListener('resize',resize);
function cover(){
  const blocked=!classic && scrollY+innerHeight<=hero.offsetHeight+1;
  if(doc.hasAttribute('data-orbit-cover')!==blocked){
    doc.toggleAttribute('data-orbit-cover',blocked);
    dispatchEvent(new Event('orbit-cover'));
  }
}
scene.inert=classic;
function swap(){
  classic=!classic;
  hero.classList.toggle('classic',classic);
  scene.inert=classic;
  toggle.querySelector('span').textContent=classic?'Конструктор':'Монограмма';
  toggle.title=classic?'Показать конструктор формы':'Показать монограмму из частиц';
  cover(); resize(); sync();
  dispatchEvent(new Event('orbit-scene'));
}
toggle.addEventListener('click',swap);
toggle.closest('.flight-tools').hidden=false;
document.addEventListener('visibilitychange',sync);
reduce.addEventListener('change',()=>{fallback();resize();sync()});
addEventListener('scroll',cover,{passive:true});
addEventListener('resize',cover);
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(hero);
}

function init(){
  ready=photo.naturalWidth>0;
  if (!ready) {
    if (!classic) swap();toggle.closest('.flight-tools').hidden=true;
    return;
  }
  writePrint();fallback();
  scene.classList.add('printed');
  panel.hidden=false;
  if(!document.fonts.check('870 64px Onest')) document.fonts.load('870 64px Onest').then(queuePrint);
  requestAnimationFrame(()=>requestAnimationFrame(sync));
}
cover();
panel.hidden=false;
if(photo.complete) init();
else {
  photo.addEventListener('load',init,{once:true});
  photo.addEventListener('error',init,{once:true});
}
hero.querySelector('.try-kit')?.addEventListener('click', e=>{
  if (!ready && photo.complete && !photo.naturalWidth) return;
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  if (classic) swap();
  const top = scene.getBoundingClientRect().top + scrollY;
  const target = Math.max(0,top-Math.max(64,(innerHeight-scene.offsetHeight)/2));
  window.scrollTo({top:target,behavior:reduce.matches?'instant':'smooth'});
  keepChoice();choose((active+1)%swatches.length);
  swatches[active].focus({preventScroll:true});
});

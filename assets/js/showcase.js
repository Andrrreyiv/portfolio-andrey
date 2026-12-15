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
let paused=false, manual=false, classic=false, visible=true, active=0, previous=0;
let ready=false, engine=null, loading=false, anim=0, timer, last=0, start=0, blend=1;
function writePrint(){
  const surname=nameInput.value.trim().replace(/\s+/gu,' ').toLocaleUpperCase('ru-RU');
  const number=input.value;
  ctx.setTransform(1.25,0,0,1.25,0,0);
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
  render(0);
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
  anim=0;
  if (!running() || !engine) return;
  if (blend<1) {
    const s=Math.min(1,Math.max(0,(now-start)/930));
    blend=s*s*(3-2*s);
  }
  render(last?(now-last)*.001:0);
  last=now;
  anim=requestAnimationFrame(tick);
}
function choose(next){
  if(next===active) return;
  previous=active; active=next;
  scene.style.setProperty('--tone',swatches[active].style.getPropertyValue('--swatch'));
  swatches.forEach((s,i)=>s.setAttribute('aria-pressed',String(i===active)));
  fallback();
  blend=engine&&running()?0:1; start=performance.now();
  if(blend===1) render(0);
}
function resize(){
  if(!engine || classic || reduce.matches) return;
  engine.resize(); render(0);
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
    const {makeCloth}=await import('./cloth.js');
    if(reduce.matches){loading=false;return}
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
    writePrint();
  });
  field.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing)field.blur()});
}
canvas.addEventListener('webglcontextlost',e=>{
  e.preventDefault();engine=null;cancelAnimationFrame(anim);anim=0;sync();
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
reduce.addEventListener('change',()=>{resize();sync()});
addEventListener('scroll',cover,{passive:true});
addEventListener('resize',cover);
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(hero);
}

function init(){
  ready=photo.naturalWidth>0;
  if (!ready) {
    swap();toggle.closest('.flight-tools').hidden=true;
    return;
  }
  writePrint();fallback();
  scene.classList.add('printed');
  panel.hidden=false;
  document.fonts.ready.then(writePrint);
  requestAnimationFrame(()=>requestAnimationFrame(sync));
}
cover();
if(photo.complete) init();
else {
  photo.addEventListener('load',init,{once:true});
  photo.addEventListener('error',init,{once:true});
}
hero.querySelector('.try-kit')?.addEventListener('click', e=>{
  if (!ready || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  if (classic) swap();
  const top = scene.getBoundingClientRect().top + scrollY;
  const target = Math.max(0,top-Math.max(64,(innerHeight-scene.offsetHeight)/2));
  window.scrollTo({top:target,behavior:reduce.matches?'instant':'smooth'});
  keepChoice();choose((active+1)%swatches.length);
  swatches[active].focus({preventScroll:true});
});

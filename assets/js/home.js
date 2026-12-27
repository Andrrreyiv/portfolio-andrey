// Сценарий главной страницы.
import { kineticType } from './kinetic-type.mjs';
import { gsap, ScrollTrigger, SplitText, reduce, lenis, withMotion, ready, splitHeading, batchReveal, loopVideos } from './core.js?v=2';

const root = document.documentElement;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

ready(() => {
  // Opening either cover from a partially scrolled view should show the complete scene.
  addEventListener('orbit-scene', () => {
    const bottom = Math.max(0, $('.hero').offsetHeight - innerHeight);
    if (scrollY <= bottom + 1) return;
    if (lenis) lenis.scrollTo(bottom, {immediate:true,force:true});
    else scrollTo({top:bottom,behavior:'instant'});
    ScrollTrigger.update();
  });
  loopVideos();
  alignInitialSection();
  startGLAfter().catch(err=>console.warn("Particle cover",err));
  withMotion(() => {
    hero();
    $$('main [data-split]').forEach((h) => { if (!h.closest('.hero')) splitHeading(h); });
    batchReveal('main [data-reveal]:not(.hero [data-reveal])');
    const shortcuts = $('.case-shortcuts');
    if (shortcuts) {
      gsap.from(shortcuts.querySelectorAll('a'), {
        y: 12, opacity: 0, duration: .56, ease: 'power3.out', stagger: .06,
        scrollTrigger: { trigger: shortcuts, start: 'top 99%', once: true },
      });
    }
    const groups = ['.landing .choices', '.brief-links'];
    for(const selector of groups){
      const section=$(selector);
      if(section) gsap.fromTo(section.children, {y:18,opacity:.38}, {
        y:0, opacity:1, clearProps:'opacity,transform', stagger:.055, duration:.64, ease:'power3.out',
        scrollTrigger:{trigger:section,start:'top 94%',once:true}});
    }
    finale();
    const sheet = $('#about');
    if (matchMedia('(pointer:fine) and (min-width:768px)').matches) {
      gsap.fromTo(sheet, {clipPath:'inset(0 3% 0 3% round 36px)'}, {
        clipPath:'inset(0 0% 0 0% round 0px)', ease:'none',
        scrollTrigger:{trigger:sheet,start:'top 96%',end:'top 26%',scrub:true}
      });
    }


  });
});
/* ── первый экран: заголовок по словам, потом подводка лесенкой ── */
function hero() {
  if (reduce) return null;
  const title = $('.hero-title');
  const { words } = SplitText.create(title, { type: 'words', mask: 'words', wordsClass: 'w', reduceWhiteSpace: false });
  gsap.set(title, { visibility: 'visible' });
  return gsap.timeline({ delay: 0 })
    .from(words, { yPercent: 100, duration: .68, ease: 'expo.out', stagger: 0.06 }, 0)
    .to($$('.hero [data-reveal]'), { opacity: 1, y: 0, duration: .56, ease: 'expo.out', stagger: 0.05 }, 0.13);
}

function finale() {
  const el = $('#contact');
  // на телефоне clip-path перерисовывал всю сцену в каждом кадре (замер 18.10, ×4: медиана 15,4 → 8,0 мс без него)
  if (!el || reduce || matchMedia('(max-width: 767px), (pointer: coarse)').matches) return;
  gsap.fromTo(el, { clipPath: 'inset(0% 5% 0% 5% round 48px)' }, {
    clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none',
    scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 25%', scrub: true },
  });
}
// All coordinates are derived from the space reserved beside or below the text.
function stage() {
  const box = $('.signature-stage').getBoundingClientRect();
  const h = $('#gl').clientHeight || innerHeight;
  const x = (2 * box.left + box.width - innerWidth) / h;
  const y = 1 - (2 * (box.top + scrollY) + box.height) / h;
  return [x, y, Math.min(box.width * .82, box.height * 1.09) / h];
}

function layout(aspect) {
  const [x,y,z] = stage();
  const sketch = [x, y, Math.min(z*.82, .5)];
  const opposite = [-.52 * aspect, -.13, Math.min(.38,aspect*.4)];
  return {
    anchors: [[x,y,z],[0,0,1],sketch,sketch,sketch,sketch,opposite,opposite,opposite,sketch,sketch],
    alphas: [.85,.22,.67,.67,.59,.65,.24,.25,.28,.84,.84],
    size:innerWidth<760 ? 2.14 : 2.4
  };
}

async function startGLAfter() {
  const canvas = $('#gl'), fallback = $('.signature-fallback');
  const pref = matchMedia('(prefers-reduced-motion: reduce)');
  const cores = navigator.hardwareConcurrency || 4;
  let api;
  // Сразу рисуем точки, даже пока браузер готовит буферы WebGL.
  const { mountParticles } = await import('./particles.js?v=12');
  fallback.dataset.ready='true';
  mountParticles(fallback);
  const connect = signature(null,fallback,pref);
  if (!reduce && !navigator.connection?.saveData && cores >= 4) {
    try {
      const { createGL } = await import('./gl.js?v=12');
      const count = innerWidth<768 ? 3600 : cores>=8 ? 11000 : 7500;
      api = await createGL(canvas,{count, layout});
    } catch (e) { console.warn('2D mode',e); }
  }
  const sync = () => root.classList.toggle('gl-on',!!api && !pref.matches);
  sync();
  pref.addEventListener('change',sync);
  connect(api);
  if (!api) return;
  driveGL(api);
  // A lost context should not leave an empty cover.
  canvas.addEventListener('webglcontextlost', () => {api=null;connect(null);sync();});
  dispatchEvent(new Event('gl-ready'));
}

function signature(api, fallback, pref) {
  const box = $('.signature'), link = $('a',box), pause = $('.signature-play',box);
  // Одна последовательность для монограммы, эскизов и кнопок шести работ.
  const items = [
    ['ab','Работы','cases/'],
    ...$$('.choices .pick').map(el=>[el.dataset.glyph, $('.pick-label',el).firstChild.textContent, el.getAttribute('href')])
  ];
  const caption=kineticType($('span',link));
  const stageEl=box.parentElement;
  const lens=$('.lens-light',stageEl);
  const fine=matchMedia('(pointer:fine)');
  // The foil tips towards the pointer. Touch scrolling and keyboard control stay independent.
  const neutral=()=>{
    stageEl.style.removeProperty('--tilt-x');
    stageEl.style.removeProperty('--tilt-y');
    lens?.classList.remove('lit');
  };
  stageEl.addEventListener('pointermove',ev=>{
    if (!fine.matches || ev.pointerType==='touch' || pref.matches || pos || stopped || !near || navigator.connection?.saveData) return;
    if (box.contains(ev.target)) return neutral();
    const r=stageEl.getBoundingClientRect();
    const dx=ev.clientX-r.left-r.width/2, dy=ev.clientY-r.top-r.height/2;
    stageEl.style.setProperty('--tilt-y',dx/r.width*32+'deg');
    stageEl.style.setProperty('--tilt-x',-dy/r.height*25+'deg');
    if (lens) {
      // The SVG uses a centered square viewBox, even on a wide stage.
      const units=100/Math.max(1,Math.min(r.width*.82,r.height*1.09));
      lens.style.transform=`translate(${dx*units}px,${dy*units}px)`;
      lens.classList.add('lit');
    }
  },{passive:true});
  stageEl.addEventListener('pointerleave',neutral);
  pref.addEventListener('change',neutral);
  addEventListener('pagehide',ev=>{if(!ev.persisted) caption.destroy()});
  let pos=0, timer, stopped=false, near=true;
  const active = () => $('.hero').classList.contains('classic');
  function schedule() {
    clearTimeout(timer);
    const hold=stopped || pref.matches || navigator.connection?.saveData || !near || document.hidden;
    box.parentElement.classList.toggle('at-rest',!!hold);
    api?.hold(!!hold);
    if(hold) neutral();
    pause.hidden=pref.matches || !!navigator.connection?.saveData;
    pause.setAttribute('aria-pressed',String(stopped));
    pause.setAttribute('aria-label',stopped ? 'Продолжить смену эскизов' : 'Остановить смену эскизов');
    if (!near || !active() || stopped || pause.hidden || document.hidden ||
        box.matches(':hover') || (box.contains(document.activeElement) && document.activeElement!==pause)) return;
    timer=setTimeout(()=>show(pos+1),pos===0 ? 7400 : 4400);
  }
  function show(next) {
    pos=(next+items.length)%items.length;
    const [key,title,href]=items[pos];
    if (api && pos && active()) {
      const [x,y,z]=stage();
      api.place(x,y,Math.min(z*.88,.53));
      api.glyph(key);
    }
    api?.focus(pos ? 1 : 0);
    if (fallback.dataset.shape!==key) fallback.dataset.shape=key;
    const ring=$('.orbit-print');
    const ribs=$('.orbit-ribs',ring);
    if (pref.matches || navigator.connection?.saveData) {
      ribs.getAnimations().forEach(a=>a.cancel());
    } else if(ring.dataset.art!==key){
      ribs.getAnimations().forEach(a=>a.cancel());
      ribs.animate([{transform:'rotate(-14deg) scale(.93)'},{transform:'rotate(0) scale(1)'}],
        {duration:1050,easing:'cubic-bezier(.19,1,.22,1)'});
    }
    ring.dataset.art=key;
    caption.set(title,{instant:pref.matches || !!navigator.connection?.saveData});
    if (pos) neutral();
    link.href=href;
    schedule();
  }
  function manual(delta) {stopped=true;show(pos+delta)}
  box.hidden=false;
  for (const btn of $$('[data-step]',box)) btn.addEventListener('click',()=>manual(Number(btn.dataset.step)));
  pause.addEventListener('click',()=>{stopped=!stopped;schedule()});
  box.addEventListener('keydown',e=>{
    if (!['ArrowRight','ArrowLeft'].includes(e.key)) return;
    e.preventDefault();manual(e.key==='ArrowRight' ? 1 : -1);
  });
  for (const event of ['pointerenter','pointerleave','focusin','focusout']) box.addEventListener(event,()=>queueMicrotask(schedule));
  pref.addEventListener('change',()=>show(pos));
  document.addEventListener('visibilitychange',schedule);
  addEventListener('orbit-scene',()=>show(0));
  addEventListener('resize',()=>{if (pos) show(pos)});
  addEventListener('scroll',()=>{
    const next=scrollY<innerHeight*.1;
    if (next!==near) {near=next;show(0)}
  },{passive:true});
  show(0);
  return renderer => { api=renderer; show(pos); };
}

// Scroll reverses the transformation. No pinned screen or hijacking the scroll wheel.
function driveGL(api) {
  const canvas=$('#gl'), stageEl=$('.signature-stage');
  let intro={v:scrollY<40 ? 0 : 1}, tween;
  const limit=(v)=>Math.max(0,Math.min(1,v));
  function update() {
    const y=scrollY, h=canvas.clientHeight || innerHeight;
    const progress=y/h;
    stageEl.style.setProperty('--cover-alpha',String(1-limit((progress-.01)/.13)));
    const idle = progress>1.16 || !$('.hero').classList.contains('classic');
    if (canvas.hasAttribute('data-idle')!==idle) {
      canvas.toggleAttribute('data-idle',idle);
      dispatchEvent(new Event('orbit-cover'));
    }
    if (idle) return;
    api.scroll(y);
    api.shift(0,Math.min(1.65,progress*1.65));
    if (progress>.02 && intro.v<1) {tween?.kill();intro.v=1}
    if (intro.v<1) api.set(1,0,intro.v);
    else if (progress<.26) api.set(0,2,limit(progress/.26));
    else if (progress<.45) api.set(2,3,limit((progress-.26)/.19));
    else api.set(3,1,limit((progress-.45)/.24));
  }
  function assemble() {
    tween?.kill();
    if (reduce || scrollY>innerHeight*.2) {intro.v=1;update();return}
    intro.v=.56;
    tween=gsap.to(intro,{v:1,duration:1.35,ease:'power3.out',onUpdate:update});
  }
  new ResizeObserver(()=>{api.resize(true);update()}).observe($('.signature-stage'));
  addEventListener('orbit-scene',()=>{api.resize(true);assemble()});
  addEventListener('scroll',update,{passive:true});
  addEventListener('resize',update);
  ScrollTrigger.addEventListener('refresh',update);
  update();assemble();
}
// Align a fresh navigation after layout, without disturbing history or manual scrolling.
function alignInitialSection() {
  const hash = location.hash;
  const target = document.getElementById(hash.slice(1));
  if (!target || performance.getEntriesByType('navigation')[0]?.type === 'back_forward') return;
  const controller = new AbortController();
  const cancel = () => controller.abort();
  for (const event of ['pointerdown','wheel','touchstart','keydown','hashchange']) {
    addEventListener(event,cancel,{signal:controller.signal,once:true,passive:true});
  }
  const align = () => requestAnimationFrame(() => requestAnimationFrame(() => {
    if (controller.signal.aborted || hash !== location.hash) return;
    if (target.closest('main')) {
      const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      const top = target.getBoundingClientRect().top + scrollY - margin;
      if (lenis) {
        lenis.resize();
        lenis.scrollTo(top,{immediate:true,force:true});
      } else scrollTo({top,behavior:'instant'});
      ScrollTrigger.update();
    }
    cancel();
  }));
  if(document.readyState==='complete') align();
  else addEventListener('load',align,{once:true,signal:controller.signal});
}

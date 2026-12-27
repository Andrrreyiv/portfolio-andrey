import { gsap, ScrollTrigger, reduce, ready, withMotion, splitHeading, batchReveal } from './core.js?v=2';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

function examples(nav) {
  const buttons = $$('button',nav);
  const panels = buttons.map(b => document.getElementById(b.getAttribute('aria-controls')));
  const block = $('#solutions');
  function select(index, save) {
    buttons.forEach((b,j) => {
      b.setAttribute('aria-pressed',String(j===index));
      panels[j].hidden = j!==index;
    });
    if (save) history.replaceState(history.state,'','#'+buttons[index].dataset.topic);
    ScrollTrigger.refresh();
  }
  buttons.forEach((b,i) => b.addEventListener('click',() => select(i,true)));
  const follow = () => {
    const key = location.hash.slice(1);
    const i = buttons.findIndex((b,j)=>b.dataset.topic===key || panels[j].id===key);
    if (i<0) return;
    select(i,false);
    block.scrollIntoView({block:'start',behavior:'instant'});
  };
  nav.hidden = false;
  select(0,false);
  follow();
  addEventListener('hashchange',follow);
}

function preview(box) {
  const img = $('img',box);
  const desktop = matchMedia('(min-width:901px) and (min-height:665px)');
  const update = event => {
    const link = event?.currentTarget?.dataset?.cover ? event.currentTarget : $('.offer-row[open] [data-cover]');
    box.hidden = !link || !desktop.matches;
    if (box.hidden) return;
    $('figcaption',box).textContent = link.textContent.replace('↗','').trim();
    if (img.getAttribute('src') === link.dataset.cover) return;
    img.src = link.dataset.cover;
    if (!reduce) box.animate?.([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:380,easing:'ease-out'});
  };
  for (const link of $$('[data-cover]')) {
    link.addEventListener('pointerenter',update);
    link.addEventListener('focus',update);
  }
  desktop.addEventListener('change',update);
  $$('.offer-row').forEach(row => row.addEventListener('toggle',update));
  update();
}

ready(() => {
  const box = $('.offer-preview');
  if (box) preview(box);
  const nav = $('.example-choices');
  if (nav) examples(nav);
  let timer;
  $$('details').forEach(row => row.addEventListener('toggle', () => {
    clearTimeout(timer);
    timer = setTimeout(()=>ScrollTrigger.refresh(),380);
  }));
  withMotion(() => {
    $$('main [data-split]').forEach(h=>splitHeading(h));
    if ($('main [data-reveal]')) batchReveal('main [data-reveal]');
    processLine();
  });
});
function processLine() {
  const line = $('.proc-line');
  if (!line) return;
  if (reduce) { line.style.transform = 'none'; return; }
  const steps = $$('.proc-steps li');
  // на телефоне линии нет и шаги стоят столбиком с одним отступом слева: порог по линии зажёг бы все кружки разом
  const flat = getComputedStyle(line).display === 'none';
  const lit = (p) => !flat && steps.forEach((li) => {
    const at = (li.offsetLeft + 40) / Math.max(1, line.parentElement.offsetWidth);
    li.classList.toggle('on', p >= at - 0.02);
  });
  gsap.to(line, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.proc', start: 'top 75%', end: 'bottom 60%', scrub: true, onUpdate: (st) => lit(st.progress) } });
  // на телефоне линии нет: шаг загорается сам, когда доезжает до экрана
  if (flat) steps.forEach((li) => ScrollTrigger.create({ trigger: li, start: 'top 75%', once: true, onEnter: () => li.classList.add('on') }));
}

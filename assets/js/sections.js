import { gsap, ScrollTrigger, reduce, ready, withMotion, splitHeading, batchReveal, counter } from './core.js';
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
    const current = panels[index];
    if (!current.dataset.played && !reduce) {
      current.dataset.played = '1';
      withMotion(()=>solutions(current));
    }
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
  const update = () => {
    const link = $('.offer-row[open] [data-cover]');
    box.hidden = !link || !desktop.matches;
    if (box.hidden) return;
    $('figcaption',box).textContent = link.textContent.replace('↗','').trim();
    if (img.getAttribute('src') === link.dataset.cover) return;
    img.src = link.dataset.cover;
    if (!reduce) box.animate?.([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:380,easing:'ease-out'});
  };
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
function bars(panel) {
  $$('.bars',panel).forEach((b) => {
    if (reduce) { $$('.bar', b).forEach((x) => (x.style.transform = 'none')); return; }
    gsap.to($$('.bar', b), { scaleY: 1, duration: 1.1, ease: 'expo.out', stagger: 0.09, scrollTrigger: { trigger: b, start: 'top 80%', once: true } });
  });
}

/* ── «Примеры решений»: каждый макет один раз разыгрывает свой сценарий, когда доезжает до экрана.
   Разметка — финальное состояние (тексты типовых примеров не меняются, решение владельца 10.10): сценарий только
   прячет и проявляет. Появления — expo.out, перемещения — power3.inOut, весь сценарий не дольше ~3,5 с. ── */
function solutions(panel) {
  bars(panel);
  if (reduce) return;
  const once = (el, build) => {
    if (!el || !panel.contains(el)) return;
    const tl = build(gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } }), el);
    ScrollTrigger.create({ trigger: el, start: 'top 72%', once: true, onEnter: () => tl.play() });
  };
  // перебор цифр или букв, который встаёт ровно в исходный текст (ширину держим заранее — соседи не ездят)
  const scramble = (el, chars, dur) => {
    const orig = el.textContent, o = { p: 0 };
    const width = el.style.minWidth;
    if (!el.closest('.tbl')) el.style.minWidth = `min(100%, ${Math.ceil(el.getBoundingClientRect().width)}px)`;
    return gsap.to(o, {
      p: 1, duration: dur, ease: 'none',
      onUpdate: () => {
        const keep = Math.floor(o.p * orig.length);
        el.textContent = orig.replace(/./g, (ch, i) => (i < keep || !chars.test(ch) ? ch
          : (chars === DIGIT ? String((Math.random() * 10) | 0) : 'abcdefghijklmnopqrstuvwxyz_'[(Math.random() * 27) | 0])));
      },
      onComplete: () => { el.textContent = orig; el.style.minWidth = width; },
      onInterrupt: () => { el.textContent = orig; el.style.minWidth = width; },
    });
  };
  const DIGIT = /\d/, WORD = /[a-z_]/;
  const press = (tl, el) => tl.to(el, { scale: 0.94, duration: 0.12, ease: 'power2.in' })
    .call(() => el.classList.add('on')).to(el, { scale: 1, duration: 0.4, ease: 'back.out(3)' });

  // 1. поддержка магазина: вопрос → ответ ассистента, строка источника раскрывается следом
  once($('.sol .chat'), (tl, chat) => {
    const bubs = $$('.bub', chat), src = $('.src', chat);
    bubs.forEach((b) => gsap.set(b, { autoAlpha: 0, y: 10, scale: 0.96, transformOrigin: b.classList.contains('u') ? '100% 100%' : '0% 100%' }));
    if (src) gsap.set(src, { clipPath: 'inset(0 100% 0 0)' });
    bubs.forEach((b, i) => {
      tl.to(b, { autoAlpha: 1, y: 0, scale: 1, duration: 0.6 }, i ? (b.classList.contains('u') ? '+=0.45' : '+=0.7') : 0.1);
      if (src && b.contains(src)) tl.to(src, { clipPath: 'inset(0 0% 0 0)', duration: 0.5, ease: 'power3.inOut' }, '-=0.2');
    });
    return tl;
  });

  // 2. мониторинг цен: строки въезжают лесенкой, цены перебираются и встают, оповещение выезжает снизу
  once($('.dash-top')?.closest('.sol-visual'), (tl, box) => {
    const rows = $$('tbody tr', box), foot = $('.dash-foot', box);
    tl.from(rows, { x: -12, autoAlpha: 0, duration: 0.6, stagger: 0.08 }, 0.1);
    rows.forEach((r, i) => { const td = r.children[2]; if (td) tl.add(scramble(td, DIGIT, 0.7), 0.25 + i * 0.1); });
    if (foot) tl.from(foot, { yPercent: 100, autoAlpha: 0, duration: 0.5 }, '-=0.2');
    return tl;
  });

  // 3. бот записи: реплики по очереди, «Комплекс» и «14:30» нажимаются, кнопка оплаты заливается
  once($('.tg-body'), (tl, body) => {
    const kids = [...body.children], pick = (txt) => $$('.tg-kb span', body).find((s) => s.textContent.trim() === txt);
    const pay = $('.pb', body);
    gsap.set(kids, { autoAlpha: 0, y: 8 });
    kids.forEach((k, i) => {
      tl.to(k, { autoAlpha: 1, y: 0, duration: 0.5 }, i ? '+=0.25' : 0.1);
      if (k.classList.contains('tg-kb')) {
        const btn = pick(i < 3 ? 'Комплекс' : '14:30');
        if (btn) { tl.to({}, { duration: 0.35 }); press(tl, btn); }
      }
    });
    if (pay) tl.fromTo(pay, { '--fill': '0%' }, { '--fill': '100%', duration: 0.7, ease: 'power3.inOut' }, '+=0.15');
    return tl;
  });

  // 4. аудит смарт-контракта: счётчики находок, находки лесенкой, имена ошибок «докручиваются», critical пульсирует раз
  once($('.sev-row')?.closest('.sol-visual'), (tl, box) => {
    $$('.sev .v', box).forEach((v, i) => { const play = counter(v); if (play) tl.call(play, null, 0.1 + i * 0.1); });
    const fs = $$('.finding', box);
    tl.from(fs, { y: 12, autoAlpha: 0, duration: 0.6, stagger: 0.15 }, 0.35);
    fs.forEach((f, i) => { const ft = $('.ft', f); if (ft) tl.add(scramble(ft, WORD, 0.6), 0.45 + i * 0.15); });
    const crit = $('.badge.c', box);
    if (crit) tl.fromTo(crit, { boxShadow: '0 0 0 0 rgba(192,57,43,.55)' }, { boxShadow: '0 0 0 10px rgba(192,57,43,0)', duration: 0.9, ease: 'power2.out' }, '-=0.1');
    return tl;
  });
}

/* ── линия процесса прорисовывается вместе с прокруткой ── */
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

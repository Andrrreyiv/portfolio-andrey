// Сборка статики без зависимостей: страницы кейсов из content/cases.json + templates/case.html,
// «Индекс работ», общие навигация и футер в index.html по маркерам, sitemap.xml.
// Запуск из корня репозитория: node scripts/build.mjs. Результат коммитится — у GitHub Pages сборки нет.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { recentWork, clips } from './recent.mjs';
import { renderExample, hasExample } from './examples.mjs';
import { fragments } from './fragments.mjs';
import { studio, compare, mail } from './studio.mjs';
import { outcome } from './outcomes.mjs';
import { renderTryout, tryoutFamily, tryoutActions } from './tryout.mjs';
import { catalog } from './catalog.mjs';
import { handoff } from './handoff.mjs';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const SITE = 'https://andrrreyiv.github.io/portfolio-andrey/';
const TG = 'https://t.me/Guru_Blockchain';
const read = (p) => readFileSync(join(ROOT, p), 'utf8');

// тире не открывает строку: пробел перед ним неразрывный (владелец 18.10, «— предложу» в начале строки)
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
  .replace(/ — /g, '&nbsp;— ');
const fill = (tpl, vars) => tpl.replace(/\{\{(\w+)\}\}/g, (m, k) => (k in vars ? vars[k] : m));
const pad = (i) => String(i).padStart(2, '0');
// Цифра в Playfair: пробелы внутри чисел неразрывные, а стрелку рисует текстовый шрифт —
// своя стрелка Playfair похожа на «»» и читается как кавычка (замер 10.10).
const figure = (s) => esc(s).replace(/(\d) (?=\d)/g, '$1 ').replace(/→/g, '<span class="ar">→</span>');

export function loadCases() {
  return JSON.parse(read('content/cases.json')).cases;
}
export function loadIndex() {
  const index = JSON.parse(read('content/index.json'));
  return { ...index, recent: index.listed.slice(0, 6) };
}

/* ── картинка: WebP нескольких ширин, размеры заданы — без скачков вёрстки ── */
function img({ img: name, widths, w, h, alt }, root, sizes, eager = false) {
  const src = (x) => `${root}assets/img/${name}-${x}.webp`;
  const srcset = widths.length > 1 ? ` srcset="${widths.map((x) => `${src(x)} ${x}w`).join(', ')}" sizes="${sizes}"` : '';
  const load = eager ? ' fetchpriority="high"' : ' loading="lazy"';
  return `<img src="${src(widths[0])}"${srcset} width="${w}" height="${h}" alt="${esc(alt)}"${load} decoding="async">`;
}

/* ── видео работы: без звука по кругу, грузится только когда видно (core.js → loopVideos),
   при reduced-motion и saveData остаётся постер ── */
export function video({ name, w, h, alt, controls = true }, root, cls = '') {
  const base = `${root}assets/video/${name}`;
  const mp4 = `<source src="${base}.mp4" type="video/mp4">`;
  const webm = `<source src="${base}.webm" type="video/webm">`;
  return `<video class="loop${cls ? ' ' + cls : ''}" muted loop playsinline preload="none" poster="${base}.webp" width="${w}" height="${h}" aria-label="${esc(alt)}"${controls ? ' controls' : ''}>`
    + (name.startsWith('screen-') ? mp4 + webm : webm + mp4) + '</video>';
}

/** Схема diagram-design прямо в разметку: без пролога и комментариев, id с префиксом файла, role="img" и подпись. */
export function inlineSvg(file, label) {
  const path = `assets/diagrams/${file}.svg`;
  if (!existsSync(join(ROOT, path))) throw new Error(`нет схемы ${path}`);
  let s = read(path).replace(/<\?xml[\s\S]*?\?>|<!DOCTYPE[^>]*>|<!--[\s\S]*?-->/gi, '').replace(/@import[^;]*;/g, '').trim();
  for (const [, id] of s.matchAll(/\bid="([^"]+)"/g)) {
    if (id.startsWith(`${file}-`)) continue;
    const to = `${file}-${id}`;
    s = s.split(`id="${id}"`).join(`id="${to}"`).split(`#${id})`).join(`#${to})`).split(`"#${id}"`).join(`"#${to}"`);
  }
  return s.replace(/<svg\b([^>]*)>/, (m, a) => `<svg${a.replace(/\s(?:width|height|role|aria-label|xmlns:xlink)="[^"]*"/g, '')} role="img" aria-label="${esc(label)}">`)
    .replace(/ — /g, ' — ');
}

const ext = (href, label, cls) =>
  `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener">${esc(label)} <span aria-hidden="true">↗</span></a>`;
// подзаголовок главы («Глава 2 · продвижение») над заголовком блока
const head = (b, extra = '') => (b.kicker
  ? `<div class="c-hd${extra}"><p class="c-chap mono">${esc(b.kicker)}</p><h2 class="c-h">${esc(b.title)}</h2></div>`
  : `<h2 class="c-h${extra}">${esc(b.title)}</h2>`);
const sec = (b, cls, inner) => `
<section class="c-block${cls} wrap"${b.id ? ` id="${b.id}"` : ''}>
  ${inner}
</section>`;

const blocks = {
  study: b => sec(b, ' case-study', `<div>${head(b)}<div class="c-body">${b.paras.map(p=>`<p>${esc(p)}</p>`).join('')}</div></div>${fragments.study()}`),
  registry: (b, root, entry) => `<div id="${esc(b.id)}">${outcome(entry)}</div>`,
  choice: b => sec(b, ' case-choice', `${head(b)}
  <div class="choice-list">
    <p>Выберите ответ, чтобы разобрать решение.</p>
    ${b.actions.map(([option, reason]) => `<details name="decision">
      <summary>${esc(option)}<span aria-hidden="true">+</span></summary>
      <p>${esc(reason)}</p>
    </details>`).join('')}
  </div>`),
  venues: (b, root) => sec(b, ' c-block--wide visit-showcase', `${head(b)}
  <div class="visit-tabs" aria-label="${b.series ? 'Этапы работы' : 'Раздел сайта'}" hidden>${b.items.map(({key,label}) =>
    `<button id="tab-${key}" type="button" aria-controls="visit-${key}">${esc(label)}</button>`).join('')}
  </div>
  ${b.items.map(({key,title,text,alt,phoneAlt,cta,href}) => {
    const file = root + 'assets/img/' + (b.series ? b.series + '-flow-' : 'visit-') + key;
    const wide = file + (b.series ? '-desk.webp' : '-1280.webp');
    const src = b.series ? `src="${wide}"` : `src="${file}-800.webp" srcset="${file}-800.webp 800w, ${wide} 1280w" sizes="(max-width: 960px) 71vw, 48vw"`;
    return `<article id="visit-${key}" class="visit-scene">
    <div class="visit-media">
      <a href="${wide}" class="visit-screen" aria-label="Увеличить снимок. ${esc(alt)}">
        <img ${src} width="1280" height="720" loading="lazy" decoding="async" alt="${esc(alt)}">
      </a>
      <a href="${file}-phone.webp" class="visit-mobile" aria-label="Увеличить мобильный экран. ${esc(phoneAlt)}">
        <img src="${file}-phone.webp" width="${b.phoneWidth || 540}" height="${b.phoneHeight || 1168}" loading="lazy" decoding="async" alt="${esc(phoneAlt)}">
      </a>
      <span class="visit-hint" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M7 10h6m-3-3v6"/></svg> Нажмите на снимок, чтобы увеличить</span>
    </div>
    <div class="visit-detail">
      <h3>${esc(title)}</h3>
      <p>${esc(text)}</p>
${href ? '      ' + ext(href,cta,'visit-open') + '\n' : ''}    </div>
  </article>`;
  }).join('')}
  <dialog class="visit-zoom" aria-label="Увеличенный снимок" data-lenis-prevent>
    <form method="dialog"><button class="chip" autofocus>Закрыть <span aria-hidden="true">×</span></button></form>
  </dialog>`),
  sources: (b) => sec(b, '', `${head(b)}
  <div class="c-resources">${b.items.map(it => `
    <a class="c-resource" href="${esc(it.href)}" target="_blank" rel="noopener">
      <span>${esc(it.label)}</span><small>${esc(it.host)}</small><b aria-hidden="true">↗</b>
    </a>`).join('')}
  </div>`),
  handoff: (b) => sec(b, ' c-block--wide', `${head(b)}${handoff()}`),
  compare: (b, root) => sec(b, ' c-block--wide', `${head(b)}<div class="compare-demo"><p>Переместите разделитель или выберите материал под снимком.</p>${compare(root)}</div>`),
  mail: (b) => sec(b, '', `${head(b)}${mail()}`),
  text: (b) => sec(b, '', `${head(b)}
  <div class="c-body">${b.paras.map((p) => `<p data-reveal>${esc(p)}</p>`).join('')}</div>`),

  products: (b, root) => sec(b, ' c-block--wide', `${head(b)}
  <div class="c-prods">${b.items.map((it, i) => `
    <article class="c-prod${it.h > it.w ? ' c-prod--tall' : ''}" data-reveal>
      <figure class="shot">${img(it, root, '(min-width:1024px) 50vw, 92vw')}</figure>
      <div class="c-prod-body">
        <p class="mono">${pad(i + 1)}</p>
        <h3>${esc(it.name)}</h3>
        <ul class="did">${it.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
        ${ext(it.href, 'Открыть на сайте', 'link-arrow')}
      </div>
    </article>`).join('')}
  </div>`),

  split: (b, root) => sec(b, '', `${head(b)}
  <div class="c-split">
    <figure class="shot c-split-shot" data-reveal>${img(b, root, '400px')}</figure>
    <ul class="did c-split-list">${b.points.map((p) => `<li data-reveal>${esc(p)}</li>`).join('')}</ul>
  </div>`),

  metrics: (b) => sec(b, '', `${head(b)}
  ${b.note ? `<div class="c-measure"><p>${esc(b.note)}</p>` : ''}<dl class="c-metrics">${b.items.map((m) => `<div data-reveal><dt>${figure(m.v)}</dt><dd>${esc(m.k)}</dd></div>`).join('')}</dl>${b.note ? '</div>' : ''}`),

  list: (b) => sec(b, '', `${head(b)}
  <ol class="c-list">${b.items.map((t, i) => `<li data-reveal><span class="mono">${pad(i + 1)}</span><p>${esc(t)}</p></li>`).join('')}</ol>`),

  // логика по шагам: линия слева дорисовывается прокруткой (case.js), шаг загорается, когда линия до него дошла
  steps: (b) => sec(b, '', `${head(b)}
  <ol class="c-steps">${b.items.map((s, i) => `<li data-reveal><span class="c-step-n mono">${pad(i + 1)}</span><h3>${esc(s.h)}</h3><p>${esc(s.p)}</p></li>`).join('')}</ol>`),

  // схема: широкая для экрана, высокая для телефона (CSS показывает одну); узлы и связи дорисовываются один раз
  diagram: (b) => {
    const tall = existsSync(join(ROOT, `assets/diagrams/${b.svg}-tall.svg`));
    return sec(b, ' c-block--wide', `${head(b)}
  <figure class="c-dg">
    <div class="dg dg--wide">${inlineSvg(b.svg, b.alt)}</div>${tall ? `
    <div class="dg dg--tall">${inlineSvg(`${b.svg}-tall`, b.alt)}</div>` : ''}
    <figcaption class="mono">${esc(b.caption)}</figcaption>
  </figure>`);
  },

  // настоящие экраны продукта: широкий кадр и телефоны рядом
  screens: (b, root) => sec(b, ' c-block--wide', `${head(b)}
  <div class="c-screens">${b.items.map((it) => `
    <figure class="shot${it.h > it.w ? ' shot--tall' : ''}" data-reveal>${img(it, root, it.h > it.w ? '320px' : '(min-width:1024px) 62vw, 92vw')}</figure>`).join('')}
  </div>`),

  video: (b, root) => sec(b, ' c-block--wide', `${head(b)}
  <div class="c-videos c-videos--${b.items.length}">${b.items.map((v) => `
    <figure class="c-video${v.h > v.w ? ' c-video--tall' : ''}" data-reveal>
      <div class="shot">${video(v, root)}</div>
      <figcaption class="mono">${esc(v.caption)}</figcaption>
    </figure>`).join('')}
  </div>`),

  gallery: (b, root) => `
<section class="c-gallery wrap" aria-label="Галерея">${b.items.map((it) =>
    `<figure class="shot${it.h > it.w ? ' shot--tall' : ''}" data-reveal>${img(it, root, '(min-width:1024px) 60vw, 92vw')}</figure>`).join('')}
</section>`,
};
// цифры и отмеченные блоки — на бежевой полосе во всю ширину: главы идут вперемежку (tokens.css, «Тона секций»)
const isBand = (b) => b.type === 'metrics' || b.band === true;
const renderBlock = (b, root, entry) => (isBand(b) ? `<div class="c-band tone-paper">${blocks[b.type](b, root, entry)}</div>` : blocks[b.type](b, root, entry));

/* ── проверка контента до сборки: падаем громко, а не собираем полуправду ── */
const NDA_OK = /1-SE|ГОСТ 7\.32|\b2026\b/g;
export function validate(cases) {
  const err = [];
  const slugs = new Set();
  for (const c of cases) {
    if (slugs.has(c.slug)) err.push(`${c.slug}: slug повторяется`);
    slugs.add(c.slug);
    for (const k of ['dir', 'year', 'title', 'titleHtml', 'description', 'lead', 'cover', 'fragment', 'row', 'updated']) if (!c[k]) err.push(`${c.slug}: нет поля ${k}`);
    if (c.fragment && !fragments[c.fragment.type]) err.push(`${c.slug}: неизвестный фрагмент ${c.fragment.type}`);
    c.blocks.forEach((b, i) => {
      if (!blocks[b.type]) err.push(`${c.slug}: неизвестный блок ${b.type}`);
      if (i && isBand(b) && isBand(c.blocks[i - 1])) err.push(`${c.slug}: две бежевые полосы подряд (${c.blocks[i - 1].type}, ${b.type})`);
      if (b.type === 'diagram' && (!b.alt || b.alt.length < 30)) err.push(`${c.slug}: у схемы ${b.svg} нет описания`);
    });
    if (c.nda) {
      err.push('NDA: закрытые работы исключены из публичной сборки');
      if (c.blocks.some((b) => b.type === 'metrics')) err.push(`${c.slug}: у NDA-кейса не бывает цифр (metrics)`);
      const text = JSON.stringify({ ...c, cover: c.cover.alt, row: { ...c.row, shot: '' }, slug: '', updated: '', blocks: c.blocks.map((b) => ({ ...b, svg: '' })) });
      const digits = text.replace(NDA_OK, '').match(/.{0,24}\d.{0,12}/);
      if (digits) err.push(`${c.slug}: цифра в NDA-кейсе — «${digits[0]}»`);
    }
  }
  for (const c of cases) if (!slugs.has(c.next)) err.push(`${c.slug}: следующий кейс ${c.next} не найден`);
  for (const c of cases) {
    if (c.slug === c.next || cases.find(item=>item.slug===c.next)?.unlisted) err.push(c.slug+': недопустимый переход');
    if (!c.unlisted && !c.tip) err.push(c.slug+': добавьте подсказку перед обращением');
  }
  if (err.length) throw new Error('content/cases.json:\n  ' + err.join('\n  '));
}

import { renderScope, walkthrough } from './scope.mjs';

export function renderMain(c, all, root) {
  const next = all.find((x) => x.slug === c.next);
  const links = c.links.map((l) => (l.primary
    ? `<a class="btn btn-accent" data-magnet href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} <span class="arr ne" aria-hidden="true">↗</span></a>`
    : ext(l.href, l.label, 'chip'))).join('\n      ');
  // у закрытых работ (бот у заказчика, NDA) основное действие — обсудить похожую задачу
  const samples = { 'sales-assistant':['handoff','Проверить передачу заказа'], 'chess-tools':['registry','Сверить игрока в архиве'] };
  const sample = samples[c.slug];
  const acts = sample ? '<a class="btn btn-accent" href="#'+sample[0]+'">'+sample[1]+' <span aria-hidden="true">↓</span></a>' : links || `<a class="btn btn-accent" data-magnet href="${TG}" target="_blank" rel="noopener">Обсудить похожую задачу <span class="arr ne" aria-hidden="true">↗</span></a>`;
  const num = c.hero ? `
    <p class="c-num"><span class="c-num-v">${figure(c.hero.v)}</span><span class="c-num-k">${esc(c.hero.k)}</span></p>` : '';
  const inlineCheck = c.blocks.some(block=>block.type==='registry');
  const example = renderExample(c.slug);
  const frag = fragments[c.fragment.type](c.fragment, c, root, { esc, video, img });
  return `<main id="main" class="case-main">
<header class="c-hero wrap">
  <div class="c-hero-txt">
    <a class="c-back mono" href="${root}cases/"><span aria-hidden="true">←</span> Работы</a>
    <p class="c-kicker mono">${esc(c.dir)} · ${esc(c.year)}</p>
    <h1 class="c-title">${c.titleHtml.replace(/ — /g, '&nbsp;— ')}</h1>
    <p class="c-task">${esc(c.task || c.lead)}</p>
    <a class="work-tools" href="#implementation">${esc(c.row.stack)}<span aria-hidden="true">↓</span></a>${num}
    <div class="c-acts">
      ${tryoutActions(c.slug, acts)}
    </div>${c.clips?.length ? `\n    ${clips(c, root, esc)}` : ''}
  </div>
  <div class="c-frag vt-${c.slug}"${example || c.fragment.type === 'audit' ? ' id="example" tabindex="-1"' : ''}>${example}${frag}</div>
</header>
${renderTryout(c, esc)}${walkthrough(c.clips?.[0], root, esc)}${inlineCheck ? '' : outcome(c)}
<section class="c-intro wrap" aria-label="Коротко о проекте">
  <div class="c-context">
    <p class="c-lead">${esc(c.lead)}</p>
    <div class="c-implementation" id="implementation">
      <h2>${esc(c.engineering.label)}</h2>
      <p>${esc(c.engineering.value)}</p>
    </div>
  </div>
  <dl class="c-meta" data-reveal>${c.meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
</section>
${c.blocks.filter(b => b.type === 'venues').map(b => renderBlock(b, root)).join('')}${renderScope(c.scope, esc, c.scenes, root, c.clips?.[0])}
${c.blocks.filter(b => b.type !== 'venues').map((b) => renderBlock(b, root, c)).join('\n')}
<section class="c-cta wrap" id="contact" tabindex="-1" data-sketch="${esc(c.row.glyph)}" aria-labelledby="cta-h">
  <h2 id="cta-h" class="c-cta-h">${esc(c.cta)}</h2>
${c.tip ? '  <p class="case-tip">'+esc(c.tip)+'</p>' : ''}
  <div class="case-contact">
    <a class="btn btn-accent" data-magnet href="${TG}" target="_blank" rel="noopener">Написать в Telegram <span class="arr ne" aria-hidden="true">↗</span></a>
    <a class="btn btn-line" href="mailto:brycun@mail.ru?subject=${encodeURIComponent('Обсудить проект по примеру «'+c.row.t+'»')}">По почте <span aria-hidden="true">↗</span></a>
  </div>
</section>
<nav class="c-next" aria-label="Следующий кейс">
  <a class="wrap c-next-in" href="../${next.slug}/">
    <span class="mono">Следующий кейс · ${esc(next.dir)}</span>
    <h2 class="c-next-title">${esc(next.title)}</h2>
    <span class="c-next-arr" aria-hidden="true">→</span>
    <span class="shot c-next-shot${next.cover.center ? ' is-center' : ''}">${img({ ...next.cover, alt: '' }, root, '(min-width:1320px) 1224px, 92vw')}</span>
  </a>
</nav>
</main>`;
}

export function renderCase(c, all, parts) {
  const root = '../../';
  const url = `${SITE}cases/${c.slug}/`;
  const jsonld = {
    '@context': 'https://schema.org', '@type': 'CreativeWork', name: c.title, description: c.description, url,
    image: `${SITE}assets/og/${c.slug}.png`, inLanguage: 'ru', dateModified: c.updated,
    creator: { '@type': 'Person', '@id': `${SITE}#person`, name: 'Андрей Брыкун' },
  };
  const features = c.unlisted ? [] : ['outcomes'];
  const fragmentStyle = ['room','chat'].includes(c.fragment.type)
    ? '<link rel="stylesheet" href="' + root + 'assets/css/' + c.fragment.type + '.css?v=12">'
    : '';
  if (c.blocks.some(b => b.type === 'venues')) features.push('visit');
  if (c.fragment.controls || c.blocks.some(b => b.type === 'choice')) features.push('story');
  if (c.blocks.some(b => b.type === 'handoff')) features.push('handoff');
  if (c.fragment.type === 'proof') features.push('proof');
  if (c.fragment.type === 'audit') features.push('audit');
  if (hasExample(c.slug)) features.push('examples');
  const family = tryoutFamily(c.slug);
  if (family) features.push('tryout', 'play-' + family);
  if (c.fragment.type === 'study' || c.blocks.some(b => ['compare', 'mail', 'study'].includes(b.type))) features.push('studio');
  return fill(parts.tpl, {
    styles: features.map(name => `<link rel="stylesheet" href="${root}assets/css/${name}.css?v=${name === 'visit' ? (['visitor-guide','neurochessai'].includes(c.slug) ? 14 : 13) : ['audit','examples','tryout'].includes(name) || name.startsWith('play-') ? 14 : 12}">`).join('\n'),
    modules: features.filter(name => name !== 'story' && !name.startsWith('play-')).map(name => `<script type="module" src="${root}assets/js/${name}.js?v=${name === 'visit' ? 5 : ['audit','examples','tryout'].includes(name) ? 6 : 4}"></script>`).join('\n'),
    root, url, fragmentStyle,
    indexing: c.unlisted ? '<meta name="robots" content="noindex,follow">' : '',
    pageTitle: esc(`${c.title} | Андрей Брыкун`),
    description: esc(c.description),
    ogImage: `${SITE}assets/og/${c.slug}.png`,
    jsonld: JSON.stringify(jsonld).replace(/</g, '\\u003c'),
    nav: fill(parts.nav, { root }).replace('href="' + root + '#contact"', 'href="#contact"').replace('href="' + root + 'cases/"', 'href="' + root + 'cases/" aria-current="location"'),
    footer: fill(parts.footer, { root }),
    main: renderMain(c, all, root),
  });
}

// Страницы разделов используют одну оболочку. Ссылки всегда относительны каталогу сайта.
const sections = {
  cases: {
    title: 'Работы', description: 'Подборка моих проектов. Сайты, конструкторы, AI-ассистенты, приложения и аудит. Выберите задачу и посмотрите, как я её решал.',
    styles:['catalog'], scripts:['catalog'], classes:'directory', image:'jetron',
    next:'../demo/', label:'Попробовать демо'
  },
  demo: {
    title:'Интерактивные демо', description:'Сравните отделку в интерьере, проверьте ход на доске и настройте цвет формы. Три интерактивных примера в браузере.',
    styles:['home','studio','recent'], scripts:['studio'], classes:'home inner demo-page', image:'stenarium',
    next:'../cases/', label:'Работы'
  },
  services: {
    title:'Услуги и этапы работы', description:'Разработка и доработка сайтов, приложений и AI-ассистентов. Этапы, оценка стоимости, ответы на вопросы и поддержка.',
    styles:['home','recent'], scripts:[], classes:'home inner service-page', image:'home',
    next:'../cases/', label:'Смотреть кейсы'
  }
};

function renderSection(key, parts, body) {
  const section = sections[key];
  const root = '../';
  const url = SITE + key + '/';
  const {title,description} = section;
  const meta = {
    '@context':'https://schema.org','@type':key==='cases'?'CollectionPage':'WebPage',
    name:title,description,url,inLanguage:'ru',isPartOf:{'@id': SITE+'#site'},author:{'@id':SITE+'#person'}
  };
  return fill(parts.section, {
    ...section, body, title:esc(title), description:esc(description), url,
    image: SITE + 'assets/og/' + section.image + '.png', jsonld: JSON.stringify(meta),
    nav: fill(parts.nav,{root}).replace('href="../'+key+'/"', 'href="../'+key+'/" aria-current="page"'),
    footer: fill(parts.footer,{root}),
    styles:section.styles.map(n=>`<link rel="stylesheet" href="../assets/css/${n}.css?v=${n === 'catalog' ? 16 : 12}">`).join('\n'),
    modules:section.scripts.map(n=>`<script type="module" src="../assets/js/${n}.js${n === 'catalog' ? '?v=14' : ''}"></script>`).join('\n')
  });
}

/** Вставляет кусок между <!--#имя--> и <!--/#имя-->. Без маркеров — ошибка, а не тихий пропуск. */
export function inject(html, name, chunk) {
  const re = new RegExp(`(<!--#${name}-->)[\\s\\S]*?(<!--\\/#${name}-->)`);
  if (!re.test(html)) throw new Error(`нет маркеров <!--#${name}--> в index.html`);
  return html.replace(re, `$1\n${chunk.trimEnd()}\n$2`);
}

function reelSelection(cases) {
  const chapters = [
    ['support','Подбор в каталоге','sparks'],
    ['pricing','Сверка сметы','estimate'],
    ['booking','Подписки','englishgamematters'],
    ['contract','Пошив на заказ','sheymarket'],
    ['search','Курс школы','gglass']
  ];
  const nav = chapters.map(([key,label]) =>
    `<button type="button" aria-controls="example-${key}" data-topic="${key}">${label}</button>`).join('\n      ');
  const articles = chapters.map(([key,,slug]) => {
    const {row,recent,clips:[clip]}=cases.find(c=>c.slug===slug);
    return `<article class="reel-story" id="example-${key}" aria-labelledby="heading-${key}">
      <a class="reel-stage" id="${key}" href="../assets/video/${clip.name}.mp4" data-film="${esc(clip.title)}" data-explain="${esc(clip.description)}" aria-label="Смотреть видео. ${esc(row.t)}, ${clip.seconds} с">
        <img src="../assets/video/${clip.name}.webp" width="1280" height="720" loading="lazy" alt="">
        <span><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M3 2 14 8 3 14Z"/></svg> Смотреть · ${clip.seconds} с</span>
      </a>
      <div>
        <div class="project-tools">${esc(row.stack)}</div>
        <h3 id="heading-${key}">${esc(row.t)}</h3>
        <p>${esc(recent.summary)}</p>
        <a class="reel-case" href="../cases/${slug}/">Смотреть кейс <span aria-hidden="true">↗</span></a>
      </div>
    </article>`;
  }).join('\n    ');
  return `<div class="example-choices" role="group" aria-label="Выбрать задачу" hidden>
      ${nav}
    </div>
    ${articles}`;
}

export function build({ write = true, cases = loadCases() } = {}) {
  validate(cases);
  const parts = { section:read('templates/section.html'), tpl: read('templates/case.html'), nav: read('partials/nav.html'), footer: read('partials/footer.html') };
  const out = {};
  for (const c of cases) out[`cases/${c.slug}/index.html`] = renderCase(c, cases, parts);
  let home = read('templates/home.html');
  home = inject(home, 'nav', fill(parts.nav, { root: './' }));
  home = inject(home, 'footer', fill(parts.footer, { root: './' }));
  home = inject(home, 'contact', read('partials/contact.html'));
  const index = loadIndex();
  if (cases.some(c=>index.listed.includes(c.slug) === !!c.unlisted)) throw new Error('Проверьте видимость работ в каталоге');
  home = inject(home, 'recent', recentWork(cases, index, img, esc));

  out['index.html'] = home;
  out['cases/index.html'] = renderSection('cases', parts, catalog(cases,index,esc));
  out['demo/index.html'] = renderSection('demo', parts, fill(read('partials/demo.html'), {studio:studio('../'),reels:reelSelection(cases)}));
  // Use the same cover for the focused service as for the linked case in the catalog.
  let firstCover;
  const offers = read('partials/services.html').replace(/<a href="\.\.\/cases\/([\w-]+)\/"/g, (link, slug) => {
    const {cover} = cases.find(c=>c.slug === slug);
    const src = '../assets/img/' + esc(cover.img) + '-' + cover.widths[0] + '.webp';
    firstCover ??= src;
    return link + ' data-cover="' + src + '"';
  });
  if (!firstCover) throw new Error('В услугах не найдена обложка первого кейса');
  out['services/index.html'] = renderSection('services', parts, fill(offers, {firstCover}));
  const last = cases.map((c) => c.updated).sort().pop();
  out['sitemap.xml'] = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE}</loc><lastmod>${last}</lastmod></url>
${Object.keys(sections).map(k=>`  <url><loc>${SITE}${k}/</loc><lastmod>${last}</lastmod></url>`).join('\n')}
${cases.filter(c=>!c.unlisted).map((c) => `  <url><loc>${SITE}cases/${c.slug}/</loc><lastmod>${c.updated}</lastmod></url>`).join('\n')}
</urlset>
`;
  if (write) {
    for (const [p, s] of Object.entries(out)) {
      mkdirSync(dirname(join(ROOT, p)), { recursive: true });
      writeFileSync(join(ROOT, p), s);
    }
  }
  return out;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const out = build();
  console.log('собрано:', Object.keys(out).join(', '));
}

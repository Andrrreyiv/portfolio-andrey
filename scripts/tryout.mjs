import { demos as products } from './play-products.mjs';
import { demos as operations } from './play-operations.mjs';
import { demos as engagement } from './play-engagement.mjs';
import { demos as studio } from './play-studio.mjs';

const scenes = new Map();
for (const [family, group] of Object.entries({ products, operations, engagement, studio })) {
  for (const [slug, spec] of Object.entries(group)) {
    if (scenes.has(slug) || !spec.title || !spec.prompt || !spec.html || spec.result?.length !== 2)
      throw new Error('Проверьте интерактивный пример ' + slug);
    scenes.set(slug, { ...spec, family });
  }
}
export const tryoutFamily = slug => scenes.get(slug)?.family;
const pointer = `<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M7 7l14 6-6 2-2 6z"/><path d="M8 1v2M1 8h2m0-5 1.5 1.5m7-1 1-1m-9 9-1 1"/></svg>`;
const actions = {
  jetron:'Собрать комплект',
  stenarium:'Сменить отделку',
  'visitor-guide':'Сравнить цены',
  sheymarket:'Подобрать образец',
  andrianov:'Сравнить до и после',
  sparks:'Подобрать привод',
  gglass:'Проверить сбой почты',
  'sales-assistant':'Изменить заказ',
  inventory:'Проверить прайс',
  estimate:'Сверить смету',
  'field-report':'Пересчитать часы',
  lookup:'Найти ответственного',
  englishgamematters:'Проверить подписку',
  'chess-tools':'Восстановить очередь',
  neurochessai:'Выбрать ход'
};
export function tryoutActions(slug, acts) {
  if (!scenes.has(slug)) return acts;
  return `<div class="try-other">${acts}</div>
      <a class="try-link" href="#example">${pointer}${actions[slug]}<span aria-hidden="true">↓</span></a>`;
}

export function renderTryout(c, esc) {
  if (!c.clips?.length) return '';
  const demo = scenes.get(c.slug);
  if (!demo) throw new Error('Нет интерактивного примера для ' + c.slug);
  const { family, title, prompt, result, html } = demo;
  return `<section class="tryout wrap" id="example" tabindex="-1" aria-labelledby="try-title" data-module="${family}">
  <div class="try-info">
    <p class="try-kicker">${pointer}${esc(c.row.t)} · Пример</p>
    <h2 id="try-title">${esc(title)}</h2>
    <p class="try-prompt">${esc(prompt)}</p>
  </div>
  <div class="try-scene" tabindex="-1" data-scene="${esc(c.slug)}" inert>${html}</div>
  <div class="try-end">
    <div class="try-feedback" role="status" aria-atomic="true">
      <strong>${esc(result[0])}</strong>
      <p>${esc(result[1])}</p>
    </div>
    <div class="try-controls">
      <button class="try-reset" type="button" hidden>
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4v6h6M3.3 10a9 9 0 1 1 1 7"/></svg>Сначала
      </button>
      <a href="#recordings">К видео <span aria-hidden="true">↑</span></a>
    </div>
    <p class="try-fallback" hidden>Пример не загрузился. <a href="${esc('../../assets/video/'+c.clips[0].name+'.mp4')}">Посмотреть видео</a></p>
    <noscript>Для управления примером включите JavaScript. Запись проекта доступна в начале страницы.</noscript>
  </div>
</section>\n`;
}

// Образец интерфейса по материалам аудита. Выбор варианта работает без JavaScript.
const calendar = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="21" height="21">
  <rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7.5 3v4m9-4v4M3 10h18m-12 5 2 2 4-4"/>
</svg>`;

// Линии напоминают бумажную ленту кардиографа. Это декоративный рисунок.
function trace() {
  const trails = Array.from({ length: 19 }, (_, i) =>
    `<use href="#ux-pulse" transform="translate(${i * 3} ${i * 2.5})" opacity="${(1 - i * .041).toFixed(2)}"/>`).join('');
  return `<svg class="ux-trace" viewBox="0 0 320 300" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
    <defs><path id="ux-pulse" d="M-65 129H33C55 129 54 105 67 105S77 129 92 129H103Q110 129 113 145L118 171Q121 181 124 163L141 21Q144 2 147 21L166 232Q169 250 172 232L188 148Q191 129 204 129C230 129 223 76 246 76S262 129 289 129H344"/></defs>
    ${trails}
  </svg>`;
}

export function auditFragment(c, root) {
  const caption = c.fragment.caption.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
  return `<figure class="frag ux-demo" data-frag="audit">
  <fieldset class="ux-compare" aria-describedby="ux-guide">
    <legend class="ux-sr">Доступность записи для слабовидящих</legend>
    <div class="ux-states">
      <input class="ux-sr" type="radio" name="ux-state" id="ux-found" aria-describedby="ux-found-note">
      <label for="ux-found">При проверке</label>
      <input class="ux-sr" type="radio" name="ux-state" id="ux-plan" aria-describedby="ux-plan-note" checked>
      <label for="ux-plan">Рекомендация</label>
      <div class="ux-sheet" aria-hidden="true">
        <div class="ux-mast">
          <span>Версия для слабовидящих</span>
          <span class="ux-mast-tag">Макет</span>
        </div>
        <div class="ux-main">
          ${trace()}
          <p>Приём<br><em>специалиста</em></p>
        </div>
        <div class="ux-actions">
          <span class="ux-book">${calendar}<span>Записаться онлайн</span></span>
          <span class="ux-call">Позвонить в клинику</span>
        </div>
      </div>
      <div class="ux-notes">
        <p id="ux-found-note">Пациент мог позвонить в клинику. Виджета онлайн-записи в этой версии сайта не было.</p>
        <p id="ux-plan-note">Предлагаю подключить тот же виджет записи, что и в обычной версии сайта. Пациент сам выберет, как записаться.</p>
      </div>
    </div>
  </fieldset>
  <figcaption class="frag-cap mono" id="ux-guide">${caption} <a href="#ux-check">Как проверить правку ↓</a></figcaption>
</figure>`;
}

// Образец интерфейса по материалам аудита. Выбор варианта работает без JavaScript.
const calendar = `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="21" height="21">
  <rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7.5 3v4m9-4v4M3 10h18m-12 5 2 2 4-4"/>
</svg>`;
const arrow = `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="21" height="21">
  <path d="M3 12h17m-7-7 7 7-7 7"/>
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
      <label for="ux-found">Как было</label>
      <input class="ux-sr" type="radio" name="ux-state" id="ux-plan" aria-describedby="ux-plan-note" checked>
      <label for="ux-plan">Рекомендация</label>
      <div class="ux-sheet" data-step="start">
        <div class="ux-mast">
          <span>Версия для слабовидящих</span>
          <span class="ux-mast-tag">Макет</span>
        </div>
        <div class="ux-pages">
          <div class="ux-page" data-page="start">
            <div class="ux-main">
              ${trace()}
              <p>Приём<br><em>специалиста</em></p>
            </div>
            <div class="ux-actions">
              <button type="button" class="ux-book" disabled aria-describedby="ux-plan-note">${calendar}Записаться онлайн</button>
              <span class="ux-call"><span>или</span><span>Только</span> по телефону</span>
            </div>
          </div>
          <div class="ux-page" data-page="doctor" hidden>
            <div class="ux-choice" role="group" aria-labelledby="ux-doctor-title">
              <p class="ux-title" id="ux-doctor-title">Выберите <em>врача</em></p>
              <div class="ux-options">
                <button type="button" data-doctor><span>Ортопед</span>${arrow}</button>
                <button type="button" data-doctor><span>Терапевт</span>${arrow}</button>
              </div>
            </div>
            <button type="button" class="ux-back" data-back="start">${arrow}К началу</button>
          </div>
          <div class="ux-page" data-page="time" hidden>
            <div class="ux-choice" role="group" aria-labelledby="ux-specialty ux-time-title">
              <p id="ux-specialty"></p>
              <p class="ux-title" id="ux-time-title">Выберите <em>время</em></p>
              <div class="ux-options ux-times">
                ${Array.from({ length: 4 }, () => '<button type="button" data-slot></button>').join('')}
              </div>
            </div>
            <button type="button" class="ux-back" data-back="doctor">${arrow}Сменить врача</button>
          </div>
          <div class="ux-page" data-page="result" hidden>
            <div class="ux-result" tabindex="-1" role="group" aria-labelledby="ux-finish ux-summary" aria-describedby="ux-end-note">
              <p id="ux-finish">
                <svg aria-hidden="true" viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="16" cy="16" r="14"/><path d="m9 16 5 5 9-10"/>
                </svg>
                Время выбрано
              </p>
              <p class="ux-title" id="ux-summary"></p>
              <p id="ux-end-note">Это макет. Запись не создана.</p>
            </div>
            <div class="ux-actions">
              <button type="button" data-edit>Изменить время</button>
              <button type="button" data-restart>Начать заново</button>
            </div>
          </div>
        </div>
      </div>
      <div class="ux-notes">
        <div class="ux-progress" aria-hidden="true"><span>Врач</span><span>Время</span><span>Итог</span></div>
        <p id="ux-found-note">В версии для слабовидящих форма исчезала. Оставался только звонок. Переключитесь на «Рекомендацию», чтобы пройти путь без звонка.</p>
        <p id="ux-plan-note"><span data-guide>Предложил подключить форму в обеих версиях, чтобы пациент мог выбрать время без звонка.</span></p>
      </div>
    </div>
  </fieldset>
  <figcaption class="frag-cap mono" id="ux-guide">${caption} <a href="#ux-check">Как проверить правку ↓</a></figcaption>
</figure>`;
}

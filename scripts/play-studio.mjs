const lesson = `<div class="sp sp-pass">
  <div class="sp-ticket">
    <div class="sp-face">
      <span>Game Matters</span>
      <svg class="sp-lock" viewBox="0 0 96 96" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" aria-hidden="true">
        <circle cx="48" cy="48" r="44" stroke-width="1" stroke-dasharray="1 4"/>
        <path class="sp-loop" d="M33 42V31a15 15 0 0 1 30 0v11"/>
        <rect x="25" y="40" width="46" height="34" rx="8" fill="currentColor"/>
        <path class="sp-lockmark" d="M48 54v7"/>
      </svg>
      <strong>Доступ закрыт</strong>
      <small>Кабинет учителя</small>
    </div>
    <div class="sp-stub"><span>Оплачено</span><strong data-term>0 дней</strong><div aria-hidden="true">${Array.from({length:30},(_,i)=>`<i style="--i:${i}"></i>`).join('')}</div></div>
  </div>
  <div class="sp-log"><span>Уведомлений <b>0</b></span><span>Оплат <b>0</b></span></div>
  <div class="sp-service"><span>Автопродление</span><b data-renew>Нет подписки</b></div>
  <button type="button" class="sp-go" data-pass>Подтвердить оплату</button>
  <button type="button" data-off hidden>Отключить автопродление</button>
</div>`;

const files = `<div class="sp sp-post">
  <div class="sp-top"><strong>KvetkaMail</strong><span>Учебная очередь</span></div>
  <div class="sp-modes" role="group" aria-label="Сценарий отправки">
    <button type="button" data-route="clean" aria-pressed="false">Без сбоя</button>
    <button type="button" data-route="fault" aria-pressed="true">Сбой связи</button>
  </div>
  <svg class="sp-route" viewBox="0 0 360 128" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
    <path d="M56 70 Q180 -2 304 70" opacity=".48" stroke-dasharray="1 8"/>
    <path class="sp-trace" pathLength="1" d="M56 70 Q180 -2 304 70"/>
    <g class="sp-archive"><rect x="18" y="49" width="76" height="61" rx="8"/><path d="M18 67h76M18 88h76M28 58h9m-9 20h9m-9 21h9"/></g>
    <g class="sp-bin"><path d="M268 80l11-28h50l12 28v30h-73zM269 80h21l5 8h19l5-8h21"/></g>
    <g class="sp-letter"><rect x="150" y="17" width="60" height="41" rx="6"/><path d="m151 21 29 20 29-20"/></g>
    <g class="sp-seal"><circle cx="325" cy="47" r="16"/><path d="m318 47 5 5 9-10"/></g>
  </svg>
  <div class="sp-row"><span>Архив партий</span><b data-queue>Готов</b></div>
  <div class="sp-row"><span>Письма игроку</span><b data-count>0</b></div>
  <div class="sp-row"><span>Отметка в почте</span><b data-flag>Ожидает</b></div>
  <button type="button" class="sp-go" data-mail>Отправить в примере</button>
</div>`;

// Original practice position. A legal knight move can still miss a double attack.
const board = Array.from({length:64}, (_,i) => (Math.floor(i/8)+i)%2
  ? `<rect x="${i%8*40}" y="${Math.floor(i/8)*40}" width="40" height="40"/>` : '').join('');
const king = '<path d="M9 33h22l-1-6Q43 8 24 11l-4 5-4-5Q-3 8 10 27zM20 3v10M16 7h8"/><path d="M10 27h20"/>';
const rank = Array.from('abcdefgh',(letter,i)=>`<text x="${36+40*i}" y="352">${letter}</text><text x="6" y="${40*i+40}">${8-i}</text>`).join('');
const chess = `<div class="sp sp-chess">
  <svg class="sp-board" viewBox="0 0 352 358" role="img" aria-label="Белые играют конём с d5. Чёрный ферзь на c8, король на g8.">
    <g class="sp-labels">${rank}</g>
    <g transform="translate(16 16)">
      <rect width="320" height="320" class="sp-ivory"/>
      <g class="sp-squares">${board}</g>
      <g class="sp-pieces">
        <g transform="translate(240 0)"><g class="sp-king">${king}</g></g>
        <g class="sp-white" transform="translate(240 280)">${king}</g>
        <g class="sp-queen" transform="translate(80 0)"><path d="M9 26 5 11l9 6 6-12 6 12 9-6-4 15v7H9zM9 26h22"/><circle cx="5" cy="10" r="2"/><circle cx="20" cy="5" r="2"/><circle cx="35" cy="10" r="2"/></g>
        ${[200,240,280].map(x=>`<path transform="translate(${x} 40)" d="M9 32v-4q7-3 7-11a7 7 0 1 1 8 0q0 8 7 11v4z"/>`).join('')}
        <g transform="translate(120 120)">
          <g class="sp-knight sp-white">
            <path d="M9 33v-5q10-3 10-12l-9 6-4-4L16 8V3q18 5 15 26v4H9zM10 28h20"/>
            <circle cx="16" cy="12" r="1" class="sp-eye"/>
          </g>
        </g>
      </g>
      <g class="sp-choice" fill="none" stroke-width="3"><circle cx="180" cy="60" r="14"/><circle cx="220" cy="180" r="14"/></g>
      <g class="sp-fork" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
        <path class="sp-right" d="M200 50l40-20-10-2m10 2-4 10"/><path d="M160 50l-40-20 10-2m-10 2 4 10"/>
      </g>
    </g>
  </svg>
  <div class="sp-choices" role="group" aria-label="Куда пойдёт конь?">
    <button type="button" data-move="f4" aria-pressed="false">Конь на f4</button>
    <button type="button" data-move="e7" aria-pressed="false">Конь на e7</button>
  </div>
  <div class="sp-turn"><b data-notation>Ход белых</b><button type="button" data-line disabled>Ответ чёрных</button></div>
</div>`;

export const demos = {
  englishgamematters:{
    title:'Одна оплата, два уведомления',
    prompt:'Подтвердите учебную оплату дважды. Проверьте срок доступа и отключите автопродление.',
    html:lesson,
    result:['Что увидит учитель?', 'Я связал две кассы с кабинетом на Tilda. Учитель получает доступ сразу после оплаты.']
  },
  'chess-tools':{
    title:'Письмо ушло. Связь прервалась.',
    prompt:'Сравните отправку со сбоем и без. Проверьте число писем после перезапуска очереди.',
    html:files,
    result:['Архив готов к отправке', 'Я сохраняю этап обработки в SQLite. При сбое KvetkaMail знает, с какого шага продолжить.']
  },
  neurochessai:{
    title:'Какой ход создаёт две угрозы?',
    prompt:'Выберите ход коня с d5 и разыграйте ответ чёрных. Сравните, где удастся забрать ферзя.',
    html:chess,
    result:['Ваш ход', 'В учебном примере, как и в разборе партии, можно проверить подсказку на доске и сравнить два продолжения.']
  }
};

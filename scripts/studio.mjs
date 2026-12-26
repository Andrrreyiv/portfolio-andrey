import { readFileSync } from 'node:fs';

// Тот же открытый этюд из партии Морфи, что и в реконструкции чата.
// Сохраняем рисунок фигур из локальной диаграммы и отдельную позицию каждой фигуры.
function board() {
  const svg = readFileSync(new URL('../assets/img/morphy-16.svg', import.meta.url), 'utf8');
  const pieces = svg.match(/<defs>.*?<\/defs>/s)[0] + svg.match(/<use [^>]+\/>/g).join('');
  return `<svg class="study-board" aria-hidden="true" viewBox="15 15 360 360" xmlns:xlink="http://www.w3.org/1999/xlink">
    <defs><pattern id="squares" x="15" y="15" width="90" height="90" patternUnits="userSpaceOnUse">
      <path fill="#f3e7d0" d="M0 0h90v90H0z"/><path fill="#81a18b" d="M0 45h45v45H0zM45 0h45v45H45z"/>
    </pattern></defs>
    <path fill="url(#squares)" d="M15 15h360v360H15z"/>
    <g fill="#efa438"><rect x="60" y="240" width="45" height="45"/><rect x="60" y="15" width="45" height="45"/></g>
    <path d="M82.5 242V57m-7 8 7-9 7 9" stroke="#a34516" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round" class="study-path"/>
    ${pieces.replaceAll('id="','id="study-').replaceAll('href="#','href="#study-').replace('<use href="#study-white-queen"', '<use class="study-queen" href="#study-white-queen"')}
  </svg>`;
}

export function study() {
  return `<div class="study" data-study>
    <div class="study-bar"><span>Проверка записи</span><span>Париж · 1858</span></div>
    <div class="study-grid">
      <div class="study-position" role="img" aria-label="Белый ферзь на b3, путь на b8 выделен">${board()}
        <span class="rank"><span>8</span><span>7</span><span>6</span><span>5</span><span>4</span><span>3</span><span>2</span><span>1</span></span>
        <span class="files"><span>a</span><span>b</span><span>c</span><span>d</span><span>e</span><span>f</span><span>g</span><span>h</span></span>
      </div>
      <div class="study-book">
        <p>Партия Морфи</p>
        <div class="study-line"><span>14.</span> <b>Rd1</b> <b>Qe6</b></div>
        <div class="study-line"><span>15.</span> <b>Bxd7+</b> <b>Nxd7</b></div>
        <div class="study-line"><span>16.</span> <b class="study-notes">Qb?</b> <b>…</b></div>
        <p class="study-hint" aria-live="polite">Проверьте ход ферзя с b3 на b8.</p>
        <button type="button" class="study-action" hidden>Подтвердить Qb8+</button>
      </div>
    </div>
  </div>`;
}

export function mail() {
  return `<div class="post" data-post>
    <div class="post-head"><span class="mono">Демо · входящие</span>
      <svg width="32" height="24" viewBox="0 0 32 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="1" y="1" width="30" height="22" rx="4"/><path d="m2 3 14 11L30 3"/></svg></div>
    <p class="post-quote">«Пришлите мои партии за ноябрь. Код игрока <span>DEMO</span>»</p>
    <div class="post-file"><span>PGN</span> Ноябрь · DEMO.pgn <b aria-hidden="true">✓</b></div>
    <div class="post-response" role="status">Нужно найти партии по коду игрока и подготовить письмо.</div>
    <button type="button" class="btn btn-accent" hidden>Подобрать файл</button>
    <small>Учебный пример. Письма не отправляются.</small>
  </div>`;
}

export function compare(root) {
  return `<div class="room-compare">
    <div class="room-frame">
      <img src="${root}assets/img/room-stone-960.webp" width="960" height="466" alt="Вариант с орехом, чёрным мрамором и камнем" loading="lazy">
      <img src="${root}assets/img/room-wood-960.webp" width="960" height="466" alt="Вариант с деревянными панелями" loading="lazy">
      <div class="room-edge" aria-hidden="true"><span><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 7l-5 5 5 5m6-10 5 5-5 5"/></svg></span></div>
      <input type="range" min="0" max="100" value="44" aria-label="Доля интерьера с деревянными панелями">
    </div>
    <div class="room-options"><button type="button" data-value="100">Дерево</button><button type="button" data-value="44">Сравнить</button><button type="button" data-value="0">Камень</button></div>
  </div>`;
}

function kit(root) {
  return `<div class="kit">
    <div class="kit-images"><img src="${root}assets/img/jersey-blue-790.webp" width="790" height="790" alt="Синяя форма, вид спереди и сзади" loading="lazy"><img src="${root}assets/img/jersey-red-790.webp" width="790" height="790" alt="Красная форма, вид спереди и сзади" loading="lazy" hidden></div>
    <div class="kit-colors" role="group" aria-label="Выберите цвет формы">
      <button type="button" aria-pressed="true">Синий</button><button type="button" aria-pressed="false">Красный</button>
    </div>
  </div>`;
}

export function studio(root = '') {
  const works = [
    ['Интерьер', 'Стенариум', 'Одна комната, две отделки', 'Потяните границу между снимками. Диван и свет останутся на месте, а отделка стен изменится.', 'stenarium', compare(root)],
    ['Шахматы', 'Программа для Windows', 'Какой ход записал игрок?', 'Распознавание пропустило цифру в записи хода. Подтвердите ход на доске и проверьте, как изменится бланк.', 'chess-tools', study()],
    ['Форма', 'Jetron', 'Цвета вашей команды', 'Переключите цвет и сравните форму с двух сторон. В полном конструкторе можно выбрать шрифт, добавить имя и номер.', 'jetron', kit(root)]
  ];
  return `<div class="studio" id="demo" data-choice>
    <div class="studio-nav" role="group" aria-label="Выберите демонстрацию" hidden>
      ${works.map(([name],i)=>`<button type="button" aria-pressed="${i===0}" aria-controls="sample-${i}">${name}</button>`).join('')}
    </div>
    ${works.map(([,label,title,desc,slug,scene],i)=>`<div class="sample" id="sample-${i}">
      <div class="sample-description" id="${['room','chess','kit'][i]}">
        <h3>${title}</h3>
        <p>${desc}</p>
        <a href="${root}cases/${slug}/">${label} <span aria-hidden="true">↗</span></a>
      </div>
      <div class="sample-stage">${scene}</div>
    </div>`).join('\n')}
  </div>`;
}

import { moments } from '../assets/js/moments.js';

function episode(clip, index, title, root, esc) {
  const chapters = moments[clip.name];
  const [start, label] = chapters[index];
  const end = chapters[index+1]?.[0] ?? clip.seconds;
  const name = esc(clip.name);
  const frame = clip.walkthrough?.frame === index + 1 ? 1280 : index + 1;
  const source = clip.source ? ' data-source="' + esc(clip.source) + '"' : '';
  return `      <a class="module-art" href="${root}assets/video/${name}.mp4#t=${start}" data-film="${esc(clip.title)}" data-explain="${esc(clip.description)}"${source} data-start="${start}" data-end="${end}" aria-label="Смотреть видео с главы «${esc(title)}», ${start} с">
        <div class="episode"><img src="${root}assets/img/${name}-${frame}.webp" width="1280" height="720" alt="" loading="lazy" decoding="async"></div>
        <span><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M3 2 14 8 3 14Z"/></svg>${esc(clip.walkthrough ? title : label)} <time datetime="PT${start}S">0:${String(Math.floor(start)).padStart(2,'0')}</time></span>
      </a>
`;
}

// Роль исполнителя и доступные клиенту возможности. Все тексты есть в HTML.
const marks = {
  "pay": "M3 5h18v14H3z M3 9h18 M7 15h3",
  "user": "M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M4 21a8 7 0 0 1 16 0",
  "room": "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h3v3h4v4 M14 18v3h2 M21 14h.1",
  "sliders": "M3 7h3m5 0h10M3 17h10m5 0h3 M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0 M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",
  "draw": "M3 21l1-5L17 3l4 4L8 20z M14 6l4 4 M14 21h7",
  "cart": "M2 3h3l3 12h11l3-9H6 M11 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0 M19 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0",
  "chat": "M4 4h16v13H9l-5 4z M8 9h8 M8 13h4",
  "search": "M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0 M16 16l5 5",
  "layers": "M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5",
  "share": "M10 14 14 10 M9 7l2-2a5.66 5.66 0 0 1 8 8l-2 2 M15 17l-2 2a5.66 5.66 0 0 1-8-8l2-2",
  "phone": "M6 4q0-2 2-2h8q2 0 2 2v16q0 2-2 2H8q-2 0-2-2z M11 18h2",
  "mail": "M2 5h20v14H2z M2 6l10 7L22 6",
  "check": "M3 12l6 6L21 5",
  "clock": "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M12 7v5l4 2"
};

export function renderScope(items, esc, scenes, root, clip) {
  return `<section class="scope wrap" aria-labelledby="scope-h">
  <h2 id="scope-h">Что я <em>сделал</em></h2>
  <ul class="scope-flow">${items.map(([mark,title,body], index) => {
    const [image, target, label] = scenes?.[index] || [];
    if (!marks[mark] || !title || !body) throw new Error('Проверьте описание работ: ' + title);
    return `
    <li>
      <span class="scope-symbol" aria-hidden="true">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${marks[mark]}"/></svg>
      </span>
${clip?.recorded ? episode(clip, index, title, root, esc) : image ? `      <a class="module-art" href="#${esc(target)}"><img src="${root}assets/img/${esc(image)}.webp" width="605" height="610" alt="" loading="lazy"><span>${esc(label)} <b aria-hidden="true">↓</b></span></a>
` : ''}      <h3>${esc(title)}</h3>
      <p>${esc(body)}</p>
    </li>`;
  }).join('')}
  </ul>
</section>`;
}

// Короткий технический показ дополняет интерактивный пример в начале кейса.
export function walkthrough(clip, root, esc) {
  const guide = clip?.walkthrough;
  if (!guide) return '';
  const cards = guide.labels.map((label, index) => episode(clip, index, label, root, esc)).join('');
  return `<section class="walkthrough wrap" aria-labelledby="walkthrough-h">
  <div class="walkthrough-info">
    <h2 id="walkthrough-h">${esc(guide.heading)}</h2>
    <p>${esc(clip.description)}</p>
  </div>
  <div class="walkthrough-scenes">
${cards}  </div>
</section>
`;
}

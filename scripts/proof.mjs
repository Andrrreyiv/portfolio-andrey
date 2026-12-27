// The complete evidence stays readable if JavaScript is unavailable.
export function proof({ label, slides, rows }, c, root, { esc }) {
  const tabs = slides.map(([tab], i) =>
    `<button type="button" aria-controls="sample-${i}" aria-pressed="${i===0}">${esc(tab)}</button>`).join('');
  const report = rows ? `<div class="proof-matrix" aria-hidden="true">${[...rows].map(key =>
    `<i class="cell-${key}"></i>`).join('')}</div>` : '';
  const panels = slides.map(([tab, title, text, shot, h], i) => {
    const picture = shot ? `<a class="proof-shot ix-a" target="_blank" rel="noopener" href="${root}assets/img/${esc(shot)}.webp" aria-label="Открыть экран «${esc(tab)}» целиком">
        <img class="ix-th" data-description="${esc(title)}. ${esc(text)}" data-full="${root}assets/img/${esc(shot)}.webp" src="${root}assets/img/${esc(shot)}.webp" alt="${esc(tab)}" width="390" height="${h}">
        <span aria-hidden="true">Увеличить ↗</span></a>` : '';
    return `<div id="sample-${i}" class="proof-readout">
${picture}
        <div><strong>${esc(title)}</strong>
          <p>${esc(text)}</p>
        </div>
      </div>`;
  }).join('\n');
  return `<figure class="proof proof-${esc(c.slug)}" id="proof" data-step="0">
    <figcaption>${esc(label)}</figcaption>
    <div class="proof-nav" role="group" aria-label="Выбрать пример" hidden>${tabs}</div>
${report}
    <div aria-live="polite" aria-atomic="true">${panels}</div>
  </figure>`;
}

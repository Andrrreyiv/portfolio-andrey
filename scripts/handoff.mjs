export function handoff() {
  return `
  <figure class="handoff" id="handoff" tabindex="-1">
    <div class="hf-pair" aria-live="polite" aria-atomic="true">
      <div class="hf-chat">
        <h3><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/></svg>Instagram</h3>
        <p>Хочу графитовый цвет и доставку.</p>
        <p data-hf-question>Успеете к пятнице?</p>
        <p class="hf-reply" data-hf-reply>Срок уточнит менеджер. Передаю ему ваш вопрос.</p>
      </div>
      <div class="hf-route" aria-hidden="true"><i></i></div>
      <div class="hf-crm">
        <h3><span>amoCRM</span> Сделка</h3>
        <dl>
          <div><dt>Цвет</dt><dd>Графитовый</dd></div>
          <div><dt>Доставка</dt><dd>Нужна</dd></div>
          <div><dt>Срок</dt><dd data-hf-term>Уточнит менеджер</dd></div>
          <div><dt>Диалог</dt><dd data-hf-state>В очереди у менеджера</dd></div>
        </dl>
      </div>
    </div>
    <div class="hf-act">
      <p data-hf-why>В базе знаний нет точного срока. Ассистент прекращает отвечать, а менеджер получает вопрос вместе с параметрами заказа.</p>
      <button type="button" class="btn btn-accent" hidden><span></span><span aria-hidden="true">→</span></button>
    </div>
    <figcaption>Реконструкция на демонстрационных данных</figcaption>
  </figure>`;
}

// Пятый круг (24.10): кейсы v2, «Индекс работ», NDA и обезличенные кейсы в ПУБЛИЧНОМ репозитории.
// Запуск: node --test tests/*.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { join } from 'node:path';
import { build, loadCases, loadIndex, validate, ROOT } from '../scripts/build.mjs';

const out = build({ write: false });
const pages = Object.entries(out).filter(([p]) => p.endsWith('.html'));
const cases = loadCases();
const clone = () => JSON.parse(JSON.stringify(cases));

test('переходы по близкой задаче ведут только на доступные в каталоге работы', () => {
  const listed = new Set(loadIndex().listed);
  for (const c of cases) {
    assert.ok(listed.has(c.next));
    assert.notEqual(c.slug,c.next);
    assert.ok(out['cases/'+c.slug+'/index.html'].includes('href="../'+c.next+'/"'));
  }
  for(const key of [cases[0].slug,'editorial','missing']){
    const bad=clone();
    bad[0].next=key;
    assert.throws(()=>validate(bad),/переход|не найден/);
  }
});

test('validate ловит неизвестный блок, две бежевые полосы подряд и цифры у NDA', () => {
  const a = clone(); a[0].blocks.push({ type: 'carousel' });
  assert.throws(() => validate(a), /неизвестный блок/);
  const b = clone(); const i = b[0].blocks.findIndex((x) => x.type === 'metrics');
  b[0].blocks.splice(i, 0, { type: 'steps', band: true, title: 'x', items: [] });
  assert.throws(() => validate(b), /две бежевые полосы/);
  const c = clone();
  const nda = c[0] = { ...c[0], nda:true };
  assert.throws(() => validate(c), /NDA/);
  nda.lead += ' Ошибка 12 %.';
  assert.throws(() => validate(c), /цифра в NDA/);
});

test('закрытые проекты исключены из публичной сборки даже без цифр', () => {
  assert.ok(cases.every(c => !c.nda));
  const synthetic = {slug:'test',next:'test',nda:true,year:'2026',updated:'2026-12-01',
    title:'Тест',titleHtml:'Тест',description:'Тест',dir:'Тест',lead:'Тест',cover:{alt:'Тест'},
    fragment:{type:'folio'},row:{t:'Тест'},blocks:[]};
  assert.throws(() => validate([synthetic]), /NDA: закрытые работы/);
});

test('каталог включает каждую работу без нумерации, из каждого кейса можно вернуться', () => {
  const catalog = out['cases/index.html'].match(/<main\b[^>]*>([\s\S]+?)<\/main>/)[1];
  assert.equal(catalog.match(/<section\b/g)?.length, 1, 'внутри каталога не должно быть других глав');
  assert.doesNotMatch(catalog, /class="scene|ix-n|>\s*0\d\s*<|\d+(?:\s|&nbsp;)+(?:работ|кейс)/u);
  for (const { slug } of cases.filter(c=>!c.unlisted)) {
    assert.ok(catalog.includes(`href="./${slug}/"`), `нет кейса ${slug}`);
    const page = out[`cases/${slug}/index.html`];
    assert.match(page, /class="c-back mono" href="\.\.\/\.\.\/cases\/"/, slug + ' не ведёт в каталог');
  }
  for (const row of loadIndex().items) {
    assert.ok(catalog.includes(row.t) && catalog.includes(`href="../${row.href}"`), row.t);
  }
});

test('схемы: встроенный SVG без внешних шрифтов, с role и подписью, id на странице уникальны', () => {
  let n = 0;
  for (const [p, html] of pages) {
    for (const [svg] of html.matchAll(/<svg\b[^>]*class="[^"]*"?[^>]*>[\s\S]*?<\/svg>/g)) {
      assert.doesNotMatch(svg, /fonts\.googleapis|@import|<\?xml/, `${p}: внешний шрифт или пролог в SVG`);
    }
    for (const [tag] of html.matchAll(/<div class="dg dg--(?:wide|tall)"><svg\b[^>]*>/g)) {
      n++;
      assert.match(tag, /role="img"/, `${p}: у схемы нет role="img"`);
      assert.match(tag, /aria-label="[^"]{30,}"/, `${p}: у схемы нет описания`);
    }
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
    const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
    assert.deepEqual(dup, [], `${p}: повтор id ${dup.join(', ')}`);
  }
  assert.ok(n >= 6, 'схемы пропали со страниц');
});

test('бот: показана запись веб-демо на учебной партии без фото учеников', () => {
  const html = out['cases/neurochessai/index.html'];
  assert.match(html, /Запись веб-демо[\s\S]*учебная партия/);
  assert.ok(html.includes('screen-neurochessai.mp4') && !html.includes('story-neurochessai.mp4'));
  assert.doesNotMatch(html, /foto\/|vidframes\/|\.jpe?g"/, 'в кейсе бота не должно быть снимков бланков');
});

test('публичный репозиторий: закрытые имена не встречаются ни в файлах, ни в их именах', () => {
  // Список закрытых названий остаётся за пределами публичного репозитория.
  const source = process.env.PORTFOLIO_PRIVATE_TERMS;
  const roots = source ? JSON.parse(readFileSync(source, 'utf8')) : [];
  const content = readFileSync(join(ROOT, 'content/cases.json'), 'utf8');
  assert.doesNotMatch(content, /\b[A-Za-z]:[\\/]|\.md\b|\.env\b/iu);
  assert.ok(cases.every(c => !c.nda));
  assert.ok(!source || (Array.isArray(roots) && roots.length));
  const files = execSync('git ls-files && git ls-files --others --exclude-standard', { cwd: ROOT, encoding: 'utf8' })
    .split('\n').filter(Boolean);
  for (const f of files) {
    const low = f.toLowerCase();
    for (const r of roots) assert.ok(!low.includes(r), `имя файла с закрытым словом: ${f}`);
    if (!/\.(html|md|json|mjs|js|css|py|svg|txt|xml)$/.test(f)) continue;
    const text = readFileSync(join(ROOT, f), 'utf8').toLowerCase();
    for (const r of roots) assert.ok(!text.includes(r), `${f}: закрытое слово (корень ${roots.indexOf(r) + 1})`);
  }
  for (const [p, html] of Object.entries(out)) {
    const low = html.toLowerCase();
    for (const r of roots) assert.ok(!low.includes(r), `${p}: закрытое слово`);
  }
});

test('кейсы не пишут, что результата ещё нет (владелец 24.10)', () => {
  for (const [p, html] of pages) {
    assert.doesNotMatch(html, /результат[а-я]* (ещё |пока )?нет|пилот не начат|замер «?после»?|ещё не запущ/i, `${p}: «результата нет»`);
  }
});

test('сборка выдерживает худший контент: длинный заголовок, одна цифра, без ссылок', () => {
  const w = clone();
  w[0].title = w[0].titleHtml = 'Очень длинный заголовок кейса, который не помещается ни в одну, ни в две, ни в три строки на телефоне';
  w[0].links = [];
  w[0].blocks = w[0].blocks.filter((b) => b.type !== 'video').map((b) => (b.type === 'metrics' ? { ...b, items: b.items.slice(0, 1) } : b));
  delete w[0].hero;
  const res = build({ write: false, cases: w });
  assert.match(res[`cases/${w[0].slug}/index.html`], /Обсудить похожую задачу/);
});

test('публичные описания проверок не содержат путей к внутренним файлам', () => {
  const data = JSON.parse(readFileSync(join(ROOT, 'content/cases.json'), 'utf8'));
  assert.deepEqual(Object.keys(data), ['cases']);
  JSON.stringify(data, (key, value) => {
    if (key === 'source') {
      assert.equal(typeof value, 'string');
      assert.doesNotMatch(value.replaceAll('Мбит/с', 'Мбит в секунду'), /[/\\]|\.md\b|\b[A-Z]:|\.xlsx?\b|\.docx?\b/i);
    }
    assert.ok(!key.startsWith('_'), 'служебное поле в открытых данных');
    return value;
  });
});

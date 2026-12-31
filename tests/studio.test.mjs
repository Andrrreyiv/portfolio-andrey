import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { ROOT, build, loadCases } from '../scripts/build.mjs';

const pages = build({ write: false });
const demo = pages['demo/index.html'];
const story = slug => pages[`cases/${slug}/index.html`];

test('демо доступны из меню, переключатели связаны с существующими примерами', () => {
  for (const [file, html] of Object.entries(pages)) {
    if (!file.endsWith('.html')) continue;
    const menu = html.match(/<nav [^>]*id="nav-links"[^>]*>[\s\S]*?<\/nav>/)[0];
    assert.match(menu, /href="(?:\.\/|(?:\.\.\/){1,2})demo\/"/, file);
    for (const [, ref] of html.matchAll(/aria-controls="([\w-]+)"/g)) {
      assert.ok(html.includes(`id="${ref}"`), file + ': ' + ref);
    }
    for (const [, src] of html.matchAll(/data-full="(.+?)"/g)) assert.ok(existsSync(join(ROOT, dirname(file), src)), src);
  }
  assert.equal((demo.match(/class="sample"/g) || []).length, 3);
  assert.match(demo, /class="room-frame"/);
  assert.match(demo, /class="kit-colors"/);
  assert.match(demo, /src="\.\.\/assets\/js\/studio\.js"/);
  for (const slug of ['stenarium', 'chess-tools', 'jetron']) {
    assert.ok(demo.includes(`href="../cases/${slug}/"`), slug);
  }
  assert.match(demo, /href="\.\.\/cases\/"/);
  assert.match(pages['cases/index.html'], /href="\.\.\/demo\/"/);
});

test('проверка хода, почта, передача диалога и аудит подключены к своим сценариям', () => {
  for (const [slug, feature] of [['chess-tools', 'studio'], ['sales-assistant', 'handoff'], ['ux-audit', 'audit'], ['stenarium', 'studio']]) {
    const html = story(slug);
    for (const ext of ['css','js']) assert.ok(html.includes(`assets/${ext}/${feature}.${ext}`));
    const js = readFileSync(join(ROOT, 'assets/js', feature + '.js'), 'utf8');
    assert.doesNotMatch(js, /\b(?:fetch|WebSocket|XMLHttpRequest|sendBeacon)\b/);
  }
  for (const html of [demo, story('chess-tools')]) {
    assert.match(html, /class="study-queen" href="#study-white-queen"/);
    assert.match(html, /id="study-white-queen"/);
  }
  assert.match(story('chess-tools'), /Письма не отправляются/);
  assert.match(story('sales-assistant'), /[Дд]емонстрационных данных/);
  assert.match(story('ux-audit'), /Рекомендация/);
  const neuro = story('neurochessai');
  for (const path of ['', 'analyze', 'example', '#pricing']) {
    assert.ok(neuro.includes('href="https://neurochessai.ru/'+path+'"'));
  }
  assert.doesNotMatch(neuro, /neurochessai-demo|только участникам тестирования/i);
  assert.equal((neuro.match(/class="visit-scene"/g)||[]).length,4);
  assert.ok(story('visitor-guide').includes('миргарри.рф'));
  assert.doesNotMatch(story('visitor-guide'), /href="[^"]*dom-garri-(five|studio)|тестовую главную/i);
});

test('все карточки для публикации размером 1200 на 630, старшие версии снимков на месте', () => {
  for (const slug of ['home', ...loadCases().map(c => c.slug)]) {
    const img = readFileSync(join(ROOT, 'assets/og', slug + '.png'));
    assert.deepEqual([img.readUInt32BE(16), img.readUInt32BE(20)], [1200,630], slug);
  }
  for (const [file, html] of Object.entries(pages)) {
    for (const [, set] of html.matchAll(/srcset="([^"]+)"/g)) {
      for (const src of set.split(', ')) {
        const path = src.split(' ')[0];
        assert.ok(existsSync(join(ROOT, file, '..', path)), path);
      }
    }
  }
});

test('обложка открытой услуги доступна до запуска скриптов', () => {
  const html = pages['services/index.html'];
  const preview = html.match(/<figure class="offer-preview"[^>]*>\s*<img src="([^"]+)"/);
  const target = html.match(/<details class="offer-row"[^>]* open>[\s\S]*?data-cover="([^"]+)"/);
  assert.ok(preview && target);
  assert.equal(preview[1],target[1]);
  assert.ok(existsSync(join(ROOT, 'services', preview[1])));
});

test('каждая демонстрация начинается с заголовка второго уровня', () => {
  const headings = [...demo.matchAll(/<div class="sample-description"[^>]*>\s*<(h\d)>/g)];
  assert.deepEqual(headings.map(m => m[1]), ['h2', 'h2', 'h2']);
});

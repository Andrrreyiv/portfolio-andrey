import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, build, loadCases } from '../scripts/build.mjs';

const pages = build({ write: false });
const index = pages['index.html'];
const story = slug => pages[`cases/${slug}/index.html`];

test('демо доступны из меню, переключатели связаны с существующими примерами', () => {
  for (const [file, html] of Object.entries(pages)) {
    if (!file.endsWith('.html')) continue;
    assert.match(html, /href="(?:\.\/|\.\.\/\.\.\/)#demo"/);
    for (const [, ref] of html.matchAll(/aria-controls="([\w-]+)"/g)) {
      assert.ok(html.includes(`id="${ref}"`), file + ': ' + ref);
    }
    for (const [, alt] of html.matchAll(/data-full="(.+?)"/g)) assert.ok(existsSync(join(ROOT, alt)), alt);
  }
  assert.equal((index.match(/class="sample"/g) || []).length, 3);
  assert.match(index, /class="room-frame"/);
  assert.match(index, /class="kit-colors"/);
  assert.match(index, /id="catalog"/);
});

test('проверка хода, почта, передача диалога и аудит подключены к своим сценариям', () => {
  for (const [slug, feature] of [['chess-tools', 'studio'], ['sales-assistant', 'handoff'], ['ux-audit', 'audit'], ['stenarium', 'studio']]) {
    const html = story(slug);
    for (const ext of ['css','js']) assert.ok(html.includes(`assets/${ext}/${feature}.${ext}`));
    const js = readFileSync(join(ROOT, 'assets/js', feature + '.js'), 'utf8');
    assert.doesNotMatch(js, /\b(?:fetch|WebSocket|XMLHttpRequest|sendBeacon)\b/);
  }
  for (const html of [index, story('chess-tools')]) {
    assert.match(html, /class="study-queen" href="#study-white-queen"/);
    assert.match(html, /id="study-white-queen"/);
  }
  assert.match(story('chess-tools'), /Письма не отправляются/);
  assert.match(story('sales-assistant'), /[Дд]емонстрационных данных/);
  assert.match(story('ux-audit'), /Рекомендация/);
  assert.match(story('neurochessai'), /neurochessai-demo\//);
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

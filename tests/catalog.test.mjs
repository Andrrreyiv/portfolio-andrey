import { shapeNames } from '../assets/js/gl.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { catalog } from '../scripts/catalog.mjs';

const read = file => JSON.parse(readFileSync(new URL('../content/' + file, import.meta.url), 'utf8'));
const { cases } = read('cases.json');
const index = read('index.json');
const html = catalog(cases, index, String);
const listed = index.listed.map(id=>cases.find(c=>c.slug===id));

test('до запуска скриптов каждая работа доступна ровно по одной ссылке', () => {
  const links = [...html.matchAll(/<a class="catalog-link[^"]*" href="([^"]+)"/g)].map(m => m[1]);
  const expected = [...listed.map(c => './' + c.slug + '/'), ...index.items.map(r => '../' + r.href)];
  assert.deepEqual(links, expected);
  assert.equal(new Set(links).size, links.length);
  assert.doesNotMatch(html, /<li [^>]*hidden/);
  assert.throws(() => catalog([...cases, cases[0]], index, String), /повторяются ссылки/);
});

test('у фильтров есть работы, у каждой работы есть фильтр', () => {
  const filters = [...html.matchAll(/data-filter="([^"]+)"/g)].map(m => m[1]);
  const groups = new Set([...html.matchAll(/data-category="([^"]+)"/g)].flatMap(m => m[1].split(" ")));
  assert.deepEqual(filters, ['all', 'sites', 'builders', 'ai', 'subscriptions', 'automation', 'audit', 'landing', 'stock']);
  assert.deepEqual(groups, new Set(filters.slice(1)));
  assert.equal(html.match(/aria-pressed="true"/g).length, 1);
});

test('кнопки возврата к полному каталогу доступны после загрузки модуля', () => {
  assert.match(html, /class="catalog-filters"[^>]*hidden>\s*<button [^>]*data-filter="all"[^>]*>.*Все работы<\/button>/);
  assert.match(html, /<\/ul>\s*<div class="catalog-return" hidden>\s*<button [^>]*aria-controls="catalog-list">\s*Показать все работы/);
});

test('общий холст декоративный, символы работ соответствуют исходным данным', () => {
  assert.equal(html.match(/<canvas\b/g).length, 1);
  assert.match(html, /<canvas class="catalog-art" aria-hidden="true" data-shape="ab"[^>]*hidden>/);
  const rows = [...listed.map(c => c.row), ...index.items];
  const symbols = [...html.matchAll(/<li [^>]*data-glyph="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(symbols, rows.map(row => row.glyph || 'ab'));
  for (const glyph of symbols) assert.ok(shapeNames.includes(glyph), glyph);
  assert.equal(new Set(cases.map(c => c.row.glyph)).size, cases.length);
});

test('все разрешения обложек доступны, полные снимки передаются просмотрщику', () => {
  assert.equal(html.match(/<img\b/g).length, listed.length + index.items.length);
  for (const [file] of html.matchAll(/\.\.\/assets\/img\/[\w-]+\.webp/g)) {
    assert.ok(existsSync(new URL(file, import.meta.url)), file);
  }
  for (const item of index.items) {
    assert.ok(html.includes(`class="catalog-link ix-a" href="../${item.href}"`));
    assert.ok(html.includes(`class="ix-th" data-full="../${item.href}"`));
  }
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { catalog } from '../scripts/catalog.mjs';

const read = file => JSON.parse(readFileSync(new URL('../content/' + file, import.meta.url), 'utf8'));
const { cases } = read('cases.json');
const index = read('index.json');
const html = catalog(cases, index, String);

test('до запуска скриптов каждая работа доступна ровно по одной ссылке', () => {
  const links = [...html.matchAll(/<a [^>]*href="([^"]+)"/g)].map(m => m[1]);
  const expected = [...cases.map(c => './' + c.slug + '/'), ...index.items.map(r => '../' + r.href)];
  assert.deepEqual(links, expected);
  assert.equal(new Set(links).size, links.length);
  assert.doesNotMatch(html, /<li [^>]*hidden/);
  assert.throws(() => catalog([...cases, cases[0]], index, String), /повторяются ссылки/);
});

test('у фильтров есть работы, у каждой работы есть фильтр', () => {
  const filters = [...html.matchAll(/data-filter="([^"]+)"/g)].map(m => m[1]);
  const groups = new Set([...html.matchAll(/data-category="([^"]+)"/g)].map(m => m[1]));
  assert.deepEqual(filters, ['all', 'sites', 'builders', 'ai', 'apps', 'audit', 'editing']);
  assert.deepEqual(groups, new Set(filters.slice(1)));
  assert.equal(html.match(/aria-pressed="true"/g).length, 1);
});

test('все разрешения обложек доступны, полные снимки передаются просмотрщику', () => {
  assert.equal(html.match(/<img\b/g).length, cases.length + index.items.length);
  for (const [file] of html.matchAll(/\.\.\/assets\/img\/[\w-]+\.webp/g)) {
    assert.ok(existsSync(new URL(file, import.meta.url)), file);
  }
  for (const item of index.items) {
    assert.ok(html.includes(`class="catalog-link ix-a" href="../${item.href}"`));
    assert.ok(html.includes(`class="ix-th" data-full="../${item.href}"`));
  }
});

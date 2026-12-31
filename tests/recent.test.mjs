import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { build, loadIndex, loadCases, ROOT } from '../scripts/build.mjs';

const pages = build({ write: false });
const index = pages['index.html'];
const newest = loadIndex().recent;

test('главная и каталог показывают подборку и предлагают запросить другие примеры', () => {
  assert.match(index, /class="latest-all" href="cases\/">Работы\s*<span/);
  assert.match(index, /href="cases\/" aria-atomic="true"><span data-kinetic-type>Работы<\/span><\/a>/);
  for (const [file, href] of [['index.html', '#contact'], ['cases/index.html', '../#contact']]) {
    const note = pages[file].match(/<p class="work-selection">(.+?)<\/p>/)?.[1] || '';
    assert.match(note, /часть моих (проектов|работ)/, file);
    assert.match(note, /другие примеры/, file);
    assert.ok(note.includes('href="' + href + '"'), file);
  }
  for (const [file, html] of Object.entries(pages)) {
    assert.doesNotMatch(html, /все(?:\s|&nbsp;)+работы/iu, file);
  }
});

test('свежие работы ведут на доступные страницы и обходятся без скриптов', () => {
  for (const slug of newest) {
    assert.ok(pages[`cases/${slug}/index.html`]);
    assert.ok(index.includes(`href="cases/${slug}/" id="pick-${slug}" aria-controls="story-${slug}"`));
    assert.ok(index.includes(`id="story-${slug}" aria-labelledby="pick-${slug}"`));
  }
  assert.equal(new Set(newest).size, newest.length);
  assert.ok(!loadCases().some(c => c.nda));
  assert.doesNotMatch(index,/href="[^"]*review\//);
});

test('гостям доступны последняя главная и пять разделов', () => {
  const page = pages['cases/visitor-guide/index.html'];
  for (const section of ['', 'event','museum','cafe','kvest','slytherin']) {
    assert.ok(page.includes('href="https://миргарри.рф/'+section+'"'));
    const snapshot = section ? 'dom-garri-five/' + section : 'dom-garri-studio';
    assert.match(readFileSync(join(ROOT, snapshot, 'index.html'), 'utf8'), /<h1/);
  }
});
test('новые описания сохраняют статус работ и первоисточники', () => {
  assert.match(pages['cases/field-report/index.html'],/передана на проверку/);
  assert.match(pages['cases/sales-assistant/index.html'],/пилот/i);
  assert.match(pages['cases/andrianov/index.html'],/andrianov-agency\.ru\/otzyvy\//);
  assert.match(pages['cases/englishgamematters/index.html'],/автопродлени/);
  assert.match(pages['cases/jetron/index.html'],/расцветки/);
});

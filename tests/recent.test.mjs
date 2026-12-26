import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { build, loadIndex, loadCases, ROOT } from '../scripts/build.mjs';

const pages = build({ write: false });
const index = pages['index.html'];
const newest = loadIndex().recent;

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
  for (const p of ['dom-garri-studio/',...['event','museum','cafe','kvest','slytherin'].map(s=>'dom-garri-five/'+s+'/')]) {
    assert.ok(page.includes(`href="../../${p}"`));
    assert.match(readFileSync(join(ROOT, p, 'index.html'), 'utf8'), /<h1/);
  }
});
test('новые описания сохраняют статус работ и первоисточники', () => {
  assert.match(pages['cases/field-report/index.html'],/передана на проверку/);
  assert.match(pages['cases/sales-assistant/index.html'],/пилот/i);
  assert.match(pages['cases/andrianov/index.html'],/andrianov-agency\.ru\/otzyvy\//);
  assert.match(pages['cases/englishgamematters/index.html'],/автопродлени/);
  assert.match(pages['cases/jetron/index.html'],/расцветки/);
});

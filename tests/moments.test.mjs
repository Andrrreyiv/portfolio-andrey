import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadCases, build } from '../scripts/build.mjs';
import { moments } from '../assets/js/moments.js';

const works = loadCases();
const html = build({write:false});

test('все фильмы разбиты на короткие главы с точками увеличения в пределах кадра', () => {
  const films = works.flatMap(c => c.clips);
  assert.deepEqual(Object.keys(moments).sort(), films.map(c => c.name).sort());
  for (const {name,seconds} of films) {
    const steps = moments[name];
    assert.equal(steps[0][0], 0);
    assert.ok(steps.length >= 3 && steps.length <= 4);
    for (const [i,[at,label,x=50]] of steps.entries()) {
      assert.ok(label.length > 1 && label.length <= 12, label);
      assert.ok(x>=0 && x<=100);
      assert.ok(at >= 0 && (steps[i+1]?.[0] ?? seconds) - at >= 1.25, name);
    }
  }
});

test('клиент может управлять превью без автозапуска и запросить оценку проекта письмом', () => {
  for (const c of works) {
    const text=html['cases/'+c.slug+'/index.html'];
    for (const [tag] of text.matchAll(/<video\b[^>]*>/g)) {
      assert.match(tag, / controls\b/,c.slug);
      assert.doesNotMatch(tag, / autoplay\b/);
    }
    assert.ok(text.includes('mailto:brycun@mail.ru?subject='+encodeURIComponent('Обсудить проект по примеру «'+c.row.t+'»')),c.slug);
  }
  assert.ok(html['index.html'].includes('Все работы ('+works.filter(c=>!c.unlisted).length+')'));
  assert.ok(readFileSync(new URL('../assets/js/viewer.js',import.meta.url),'utf8').includes('film-chapters'));
});

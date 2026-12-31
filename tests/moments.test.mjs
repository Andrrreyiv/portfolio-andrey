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
    assert.ok(steps.every(cue=>cue[3]?.length>25), name);
    assert.equal(steps[0][0], 0);
    if (name === 'visit-event') {
      // The walkthrough has one separately seekable chapter per live page.
      assert.deepEqual(steps.map(([start]) => start), [0, 3.2, 6.4, 9.6, 12.8]);
    } else {
      assert.ok(steps.length >= 3 && steps.length <= 4);
    }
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
  assert.ok(readFileSync(new URL('../assets/js/viewer.js',import.meta.url),'utf8').includes('film-chapters'));
});

test('Все шесть страниц «Мира Гарри» показаны на двух экранах со ссылкой на рабочий сайт', () => {
  const page = html['cases/visitor-guide/index.html'];
  const screens = ['home', 'event', 'museum', 'slytherin', 'kvest', 'cafe'];
  assert.equal((page.match(/class="visit-scene"/g) || []).length, screens.length);
  assert.match(page, /visit-plan.mp4/);
  for (const screen of screens) {
    assert.ok(page.includes('href="https://миргарри.рф/' + (screen === 'home' ? '' : screen) + '"'));
    for (const size of ['800', '1280', 'phone']) {
      const file = 'assets/img/visit-' + screen + '-' + size + '.webp';
      assert.ok(page.includes(file), file);
      assert.equal(readFileSync(new URL('../' + file, import.meta.url)).toString('ascii', 8, 12), 'WEBP');
    }
  }
});

test('Записи интерфейсов открываются на нужной главе без заставок', () => {
  const cases = works.filter(c => c.clips[0]?.recorded);
  assert.deepEqual(cases.map(c=>c.slug).sort(), ['estimate','gglass','neurochessai','sheymarket']);
  for (const {slug, scope, clips:[film, original]} of cases) {
    const page = html['cases/'+slug+'/index.html'];
    assert.equal(original,undefined);
    assert.equal(film.name, 'screen-'+slug);
    assert.ok(page.includes('poster="../../assets/video/'+film.name+'.webp"'));
    assert.doesNotMatch(page,/video\/story-/);
    const chapters = moments[film.name];
    assert.equal(chapters.length, scope.length);
    chapters.forEach(([start, , , description], i) => {
      assert.ok(description.length > 30 && description.length <= 110, film.name);
      const file = film.name + '-' + (i+1) + '.webp';
      const asset = new URL('../assets/img/'+file, import.meta.url);
      assert.equal(readFileSync(asset).toString('ascii', 8, 12), 'WEBP');
      assert.ok(page.includes('href="../../assets/video/'+film.name+'.mp4#t='+start+'"'));
      assert.ok(page.includes('data-start="'+start+'" data-end="'+(chapters[i+1]?.[0] ?? film.seconds)+'"'));
      assert.ok(page.includes('assets/img/'+file));
    });
  }
  assert.match(html['cases/editorial/index.html'], /noindex/);
  assert.doesNotMatch(html['cases/index.html'], /story-editorial/);
});

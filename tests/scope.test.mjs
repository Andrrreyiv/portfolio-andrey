import test from 'node:test';
import assert from 'node:assert/strict';
import { build, loadIndex, loadCases } from '../scripts/build.mjs';

const pages = build({ write: false });
const cases = loadCases();

test('даже без JS каждый кейс показывает вклад, возможности клиента и своё приглашение', () => {
  const calls = new Set();
  for (const c of cases) {
    const page = pages['cases/' + c.slug + '/index.html'];
    assert.ok(c.task.length > 65 && c.lead !== c.task, c.slug);
    assert.ok(c.scope.length >= 3 && c.scope.length <= 4, c.slug);
    assert.equal(new Set(c.scope.map(([,title]) => title)).size, c.scope.length);
    assert.ok(page.includes('class="scope-flow"') && page.includes(c.cta));
    for (const [,title,body] of c.scope) {
      assert.ok(body.length > 50 && page.includes(title) && page.includes(body), c.slug);
    }
    assert.ok(!JSON.stringify(c).includes('\u2014'), c.slug);
    calls.add(c.cta);
  }
  assert.equal(calls.size, cases.length);
});

test('первый выбор показывает сервис подписки и демонстрацию урока', () => {
  assert.equal(loadIndex().recent[0], 'englishgamematters');
  const story = pages['index.html'].split('id="story-englishgamematters"')[1].split('</article>')[0];
  assert.match(story, /сервис подписок/i);
  assert.match(story, /кабинетом учителя/);
  assert.match(story, /game-matters\.mp4/);
  assert.match(pages['cases/englishgamematters/index.html'], /нагрузочный тест/i);
});

test('лендинги открываются из каталога и ведут к демонстрациям', () => {
  for (const [slug, demo] of [['gglass','gglass-academy'],['sheymarket','sheymarket-landing']]) {
    const path = 'cases/' + slug + '/';
    assert.ok(pages['index.html'].includes('href="' + path + '"'));
    assert.ok(pages[path + 'index.html'].includes('https://andrrreyiv.github.io/' + demo + '/'));
    assert.ok(pages['sitemap.xml'].includes(path));
  }
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { build, loadCases, ROOT } from '../scripts/build.mjs';

const pages = build({ write: false });
const cases = loadCases();

test('по кнопке видео доступен тот же MP4 без JavaScript', () => {
  const withClips = cases.filter(c => c.clips?.length);
  assert.ok(withClips.length >= 5);
  for (const c of withClips) {
    const page = pages[`cases/${c.slug}/index.html`];
    for (const v of c.clips) {
      assert.match(v.name, /^[a-z0-9-]+$/);
      assert.ok(v.title && v.description.length > 20);
      assert.ok(Number.isInteger(v.seconds) && v.seconds > 0);
      assert.ok(page.includes(`href="../../assets/video/${v.name}.mp4" data-film=`));
      const file = join(ROOT, 'assets/video', v.name);
      const data = readFileSync(file + '.mp4');
      assert.ok(data.includes('ftyp') && data.length < 1024 * 1024, v.name);
      assert.ok(statSync(file + '.webp').size > 500, v.name);
    }
  }
  for (const name of ['visit-event','jetron-order','sparks-match','andrianov','game-membership','screen-neurochessai']) {
    assert.ok(pages['index.html'].includes(`href="assets/video/${name}.mp4" data-film=`));
  }
});

test('условия и даты сравнений остаются рядом с показателями', () => {
  for (const [slug, keys] of [
    ['jetron', ['21 декабря','15 сентября','150 мс','1,6 Мбит/с','недоступных размеров']],
    ['andrianov', ['15 октября','20 октября','29 ноября','19 декабря','Яндекс Картах','2ГИС']]
  ]) {
    const html = pages[`cases/${slug}/index.html`];
    for (const key of keys) assert.ok(html.includes(key), key);
    assert.ok(cases.find(c=>c.slug===slug).hero.source);
  }
});

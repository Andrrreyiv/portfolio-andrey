import {test} from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { build, loadCases, ROOT } from '../scripts/build.mjs';

const cases = loadCases();
const pages = build({ write:false });

test('в разделе кейсов нет забытых страниц вне публичного списка', () => {
  const dirs = readdirSync(join(ROOT, 'cases'), {withFileTypes:true})
    .filter(d=>d.isDirectory() && readdirSync(join(ROOT,'cases',d.name)).includes('index.html'))
    .map(d=>d.name).sort();
  assert.deepEqual(dirs, cases.map(c=>c.slug).sort());
});

test('ролики декабря доступны с главной и страницы кейса, у встроенных есть управление', () => {
  for (const slug of ['aervik','ritm','estimate','visibility','lookup','inventory','sales-assistant']) {
    const c=cases.find(x=>x.slug===slug);
    const file='assets/video/'+c.clips[0].name+'.mp4';
    const page=pages['cases/'+slug+'/index.html'];
    assert.ok(pages['index.html'].includes(file) && page.includes(file));
    assert.ok(statSync(join(ROOT,'assets/og/'+slug+'.png')).size>500);
    if(c.fragment.type==='video'){
      assert.match(page, /<video [^>]+ controls>/);
      assert.ok(page.includes('assets/css/story.css'));
    }
  }
});

test('пояснения раскрываются без JavaScript, статус демонстраций указан явно', () => {
  for (const slug of ['estimate','lookup','inventory','visibility']) {
    const page=pages['cases/'+slug+'/index.html'];
    assert.equal(page.match(/<details name="decision">/g)?.length,2);
    assert.match(page, /<summary>[^<]+<span aria-hidden="true">\+<\/span><\/summary>\s+<p>[^<]{60}/);
  }
  assert.match(pages['cases/inventory/index.html'],/синтетическ/i);
  assert.match(pages['cases/lookup/index.html'],/демопортал/i);
  assert.match(pages['cases/sales-assistant/index.html'],/вымышленными данными/);
});

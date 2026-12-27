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

test('Декабрьские проекты показывают запись рабочего прототипа или проверяемый пример', () => {
  for (const slug of ['estimate','visibility','lookup','inventory','sales-assistant']) {
    const c=cases.find(x=>x.slug===slug);
    const page=pages['cases/'+slug+'/index.html'];
    assert.ok(pages['cases/index.html'].includes('href="./'+slug+'/"'));
    if (c.clips.length) {
      const file='assets/video/'+c.clips[0].name+'.mp4';
      assert.ok(pages['cases/index.html'].includes(file) && page.includes(file));
    } else assert.match(page,/id="(?:proof|handoff)"/);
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
  const lookup = pages['cases/lookup/index.html'];
  assert.match(lookup,/тестовые ответы Битрикс24/i);
  assert.match(pages['cases/index.html'],/Встроил в Битрикс24 проверку дублей по телефону/);
  for (const path of ['cases/index.html','cases/lookup/index.html','cases/sales-assistant/index.html']) {
    assert.doesNotMatch(pages[path],/демо[- ]?портал/i);
  }
  assert.match(pages['cases/sales-assistant/index.html'],/на тестовых данных/i);
});

test('CSV показывает все строки повторной сверки в исходном порядке',()=>{
  const c=cases.find(x=>x.slug==='inventory');
  assert.equal(c.fragment.rows,'su'.repeat(149)+'sr');
  const html=pages['cases/inventory/index.html'];
  assert.equal(html.match(/class="cell-u"/g).length,149);
  assert.equal(html.match(/class="cell-s"/g).length,150);
  assert.equal(html.match(/class="cell-r"/g).length,1);
});

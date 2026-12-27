import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { build, loadCases } from '../scripts/build.mjs';

const pages = build({ write:false });
const open = ['analytics','ux-audit','visibility'];
const all = [...open,'editorial'];
const catalog = pages['cases/index.html'];
const page = slug => pages['cases/'+slug+'/index.html'];

test('Из каталога можно перейти к интерактивам всех открытых кейсов. Биография доступна только по прямой ссылке',()=>{
  const links = [...catalog.matchAll(/class="catalog-try" href="\.\/([\w-]+)\/#example"/g)].map(m=>m[1]);
  assert.deepEqual(links.sort(), loadCases().filter(c => !c.unlisted).map(c => c.slug).sort());
  assert.match(page('editorial'),/name="robots" content="noindex,follow"/);
  assert.doesNotMatch(catalog,/editorial\//);
  for (const slug of all) {
    const html = page(slug);
    assert.equal(html.split(' id="example"').length,2);
    assert.doesNotMatch(html,/<video\b|data-film=|<form\b|<iframe\b/);
    assert.deepEqual(loadCases().find(c=>c.slug===slug).clips,[]);
  }
});

test('Каждая демонстрация объясняет свой метод и не требует данных посетителя',()=>{
  assert.equal((page('visibility').match(/data-ref="/g)||[]).length,3);
  assert.match(page('visibility'),/role="switch" aria-checked="false"/);
  assert.match(page('analytics'),/Учебный заказ/);
  assert.match(page('analytics'),/data-order="main"/);
  assert.equal((page('editorial').match(/data-source-id="/g)||[]).length,2);
  assert.match(page('ux-audit'),/Рекомендация/);
  assert.match(page('ux-audit'),/Запись не создана/);
  assert.equal((page('ux-audit').match(/data-doctor\b/g)||[]).length,2);
  assert.equal((page('ux-audit').match(/data-slot\b/g)||[]).length,4);
  for (const slug of all.filter(s=>s!=='ux-audit')) {
    const html = page(slug);
    assert.ok(html.includes('data-example="'+slug+'" hidden'));
    assert.match(html,/role="status" aria-atomic="true"/);
    assert.match(html,/assets\/js\/examples\.js/);
    assert.match(html,/assets\/css\/examples\.css/);
    assert.equal((html.match(/class="proof-readout"/g)||[]).length,3);
  }
  for(const file of ['examples','audit']){
    const js=readFileSync(new URL('../assets/js/'+file+'.js', import.meta.url),'utf8');
    assert.doesNotMatch(js,/\b(fetch|sendBeacon|XMLHttpRequest|WebSocket|localStorage|sessionStorage|innerHTML)\b/);
    assert.match(js,/prefers-reduced-motion/);
  }
});

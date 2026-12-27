import test from 'node:test';
import assert from 'node:assert/strict';
import { build, loadCases } from '../scripts/build.mjs';

const pages = build({ write:false });
const page = slug => pages['cases/' + slug + '/index.html'];

test('Из результата можно вернуться к видео текущего проекта',()=>{
  const films = loadCases().filter(c => c.clips.length);
  for(const {slug,row} of films){
    const html = page(slug);
    assert.ok(html.includes(row.t + ' · Пример'),slug);
    assert.match(html,/class="try-controls"[\s\S]*?href="#recordings"/,slug);
    assert.equal(html.split(' id="recordings"').length,2,slug);
    assert.match(html,/id="recordings" tabindex="-1"><a [^>]+data-film=/,slug);
  }
  assert.doesNotMatch(pages['index.html'],/id="recordings"/);
});

test('Каждый сценарий показывает конкретный результат для заказчика',()=>{
  const checks = {
    jetron:['data-kit-name','data-kit-spec','data-kit-total'],
    stenarium:['data-room-view="original"','data-room-view="chosen"'],
    sheymarket:['data-sew-copy','data-sew-text'],
    'visitor-guide':['data-event-day="weekday"','data-event-day="weekend"'],
    sparks:['ep-brief','data-ep="many"'],
    andrianov:['ep-description','data-ep="after"'],
    'sales-assistant':['ep-change','ep-total'],
    gglass:['ep-record','data-ep="fail"'],
    lookup:['data-op-count','data-op-doc'],
    estimate:['op-check','op-total'],
    inventory:['data-op-price','op-guard'],
    'field-report':['op-letter','data-op-deviations'],
    'chess-tools':['data-route="clean"','data-route="fault"','data-flag'],
    englishgamematters:['data-term','data-renew','data-off'],
    neurochessai:['data-line','data-notation'],
    analytics:['data-shop','data-metrika'],
    visibility:['data-profile','data-mention'],
    editorial:['cite-controls','cite-locate'],
    'ux-audit':['ux-progress','ux-summary']
  };
  assert.deepEqual(Object.keys(checks).sort(),loadCases().map(c=>c.slug).sort());
  for(const [slug,markers] of Object.entries(checks)){
    const demo = page(slug).split(' id="example"')[1];
    for (const marker of markers) assert.ok(demo.includes(marker),slug+' / '+marker);
  }
});

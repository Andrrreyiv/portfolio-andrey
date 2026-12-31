import test from 'node:test';
import assert from 'node:assert/strict';
import { build, loadIndex, loadCases } from '../scripts/build.mjs';
const pages = build({write:false});
const index=loadIndex();
const catalog=pages['cases/index.html'];

test('статья открывается только по прямому адресу',()=>{
  assert.match(pages['cases/editorial/index.html'],/noindex,follow/);
  for (const [file,page] of Object.entries(pages)) {
    if(file!=='cases/editorial/index.html')assert.doesNotMatch(page,/editorial\/|Википеди/,file);
  }
});
test('направления, подсказки для обсуждения и предложения охватывают все открытые проекты',()=>{
  const ids = index.directions.flatMap(group=>group.works);
  assert.deepEqual(new Set(ids),new Set(index.listed));
  for (const dir of index.directions){
    assert.ok(catalog.includes('data-order="'+dir.works.join(' ')+'"'));
    assert.equal(new Set(dir.works).size,dir.works.length);
  }
  const route=key=>index.directions.find(d=>d.id===key).works;
  assert.deepEqual(route('landing'),['sheymarket','gglass']);
  assert.deepEqual(route('stock'),['inventory','estimate']);
  assert.deepEqual(route('subscriptions'),['englishgamematters','neurochessai']);
  assert.deepEqual(route('sites').slice(0,2),['visitor-guide','andrianov']);
  assert.deepEqual(route('ai').slice(0,2),['sparks','neurochessai']);
  assert.ok(route('automation').includes('sparks')&&route('ai').includes('sparks'));
  for(const c of loadCases().filter(c=>!c.unlisted)){
    const page=pages['cases/'+c.slug+'/index.html'];
    assert.ok(c.tip.length>45 && page.includes(c.tip),c.slug);
    assert.match(page,/class="oc wrap"|data-oc-answers/);
    assert.ok(pages['services/index.html'].includes('../cases/'+c.slug+'/'),c.slug);
  }
});

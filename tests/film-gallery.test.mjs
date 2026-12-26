import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { build, loadIndex, loadCases, ROOT } from '../scripts/build.mjs';

const pages = build({ write:false });
const works = loadCases();
const order = works.map(c => c.slug);
const catalog = pages['cases/index.html'];

test('приоритет сохраняется при переходах и на обеих витринах', () => {
  assert.deepEqual(order.slice(0,5), ['englishgamematters','jetron','sparks','sales-assistant','andrianov']);
  assert.deepEqual(loadIndex().recent, order);
  assert.deepEqual(works.map(c=>c.next), order.slice(1).concat(order[0]));
  assert.deepEqual([...catalog.matchAll(/class="catalog-link" href="\.\/([^/]+)\//g)].map(m=>m[1]),order);
  assert.deepEqual([...pages['index.html'].matchAll(/id="story-([\w-]+)"/g)].map(m=>m[1]),order);
});

test('каждый кейс имеет самостоятельную демонстрацию в каталоге, на главной и на своей странице', () => {
  const reels = works.map(c=>c.clips[0].name);
  assert.equal(new Set(reels).size, works.length);
  assert.deepEqual([...catalog.matchAll(/class="catalog-film" href="\.\.\/assets\/video\/([\w-]+)\.mp4"/g)].map(m=>m[1]),reels);
  assert.doesNotMatch(catalog, /<video\b/);
  for (const c of works) {
    const file = 'assets/video/' + c.clips[0].name;
    const story = pages['index.html'].split('id="story-'+c.slug+'"')[1].split('</article>')[0];
    assert.ok(story.includes('href="'+file+'.mp4" data-film='),c.slug);
    assert.ok(pages['cases/'+c.slug+'/index.html'].includes('href="../../'+file+'.mp4" data-film='),c.slug);
    for(const clip of c.clips){
      const data = readFileSync(join(ROOT, 'assets/video', clip.name+'.mp4'));
      assert.ok(data.indexOf('moov')>0 && data.indexOf('moov')<data.indexOf('mdat'),clip.name);
    }
    if(c.fragment.type==='video'){
      const preview = join(ROOT,'assets/video',c.fragment.name+'.webm');
      assert.ok(statSync(preview).size>5000,c.slug);
    }
  }
});

test('увеличенные оригиналы карточек не потеряны',()=>{
  assert.equal(loadIndex().items.length,0);
  assert.match(pages['cases/analytics/index.html'],/analytics-1600\.webp/);
  assert.match(pages['cases/editorial/index.html'],/editorial-1440\.webp/);
  assert.doesNotMatch(pages['index.html'],/class="more-examples"/);
});

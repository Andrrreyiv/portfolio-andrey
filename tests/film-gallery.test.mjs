import { moments } from '../assets/js/moments.js';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { build, loadIndex, loadCases, ROOT } from '../scripts/build.mjs';

const pages = build({ write:false });
const all = loadCases();
const works=loadIndex().listed.map(slug=>all.find(c=>c.slug===slug));
const order = works.map(c => c.slug);
const catalog = pages['cases/index.html'];

test('общая витрина, каталог и персональные подборки решают разные задачи', () => {
  assert.deepEqual(order.slice(0,6), ['jetron','visitor-guide','sparks','neurochessai','englishgamematters','andrianov']);
  assert.deepEqual(loadIndex().recent, order.slice(0,6));
  assert.equal(order.length,18);
  assert.deepEqual([...catalog.matchAll(/class="catalog-link" href="\.\/([^/]+)\//g)].map(m=>m[1]),order);
  assert.deepEqual([...pages['index.html'].matchAll(/id="story-([\w-]+)"/g)].map(m=>m[1]),order.slice(0,6));
});

test('каждый кейс имеет самостоятельную демонстрацию в каталоге и на своей странице, у шести есть видео на главной', () => {
  const recorded = works.filter(c => c.clips.length);
  const reels = recorded.map(c=>c.clips[0].name);
  assert.equal(recorded.length,15);
  assert.ok(reels.every(name=>!name.startsWith('story-')));
  assert.equal(new Set(reels).size, recorded.length);
  assert.deepEqual([...catalog.matchAll(/class="catalog-film" href="\.\.\/assets\/video\/([\w-]+)\.mp4"/g)].map(m=>m[1]),reels);
  assert.doesNotMatch(catalog, /<video\b/);
  for (const c of all.filter(c=>!c.clips.length || c.clips[0].walkthrough)) {
    const html = pages['cases/'+c.slug+'/index.html'];
    if (!c.clips.length) assert.doesNotMatch(html, /data-film=|<video\b/);
    if (c.slug==='sales-assistant') assert.match(html,/id="handoff"/);
    else if (c.slug==='chess-tools') {
      assert.equal(html.match(/class="study" data-study/g)?.length,1);
      assert.match(html,/class="study-wrap" id="position"/);
    }
    else if (c.slug==='ux-audit') assert.match(html,/assets\/js\/audit\.js/);
    else {
      assert.equal(c.fragment.type,'proof');
      assert.equal((html.match(/class="proof-readout"/g)||[]).length,3);
      for (const [i, [label, title, copy]] of c.fragment.slides.entries()){
        assert.ok(html.includes('aria-controls="sample-'+i+'"') && html.includes('id="sample-'+i+'"'), c.slug);
        assert.ok(html.includes(label) && html.includes(title) && html.includes(copy) && copy.length>40,c.slug);
      }
    }
  }
  for (const c of recorded) {
    const file = 'assets/video/' + c.clips[0].name;
    if (loadIndex().recent.includes(c.slug)) {
    const story = pages['index.html'].split('id="story-'+c.slug+'"')[1].split('</article>')[0];
    assert.ok(story.includes('href="'+file+'.mp4" data-film='),c.slug);
    }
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

test('Записи на тестовых данных и веб-примеры обозначены, каждый шаг открывает нужное место', () => {
  const demos = all.filter(c=>c.clips[0]?.walkthrough);
  assert.deepEqual(demos.map(c=>c.slug).sort(), ['chess-tools','field-report','inventory','lookup','sales-assistant']);
  assert.deepEqual(all.filter(c=>!c.clips.length).map(c=>c.slug).sort(), ['analytics','editorial','ux-audit','visibility']);
  for (const {slug, clips:[clip]} of demos) {
    const html = pages['cases/'+slug+'/index.html'];
    const steps = moments[clip.name];
    assert.equal(steps.length,3);
    assert.ok(clip.source && clip.description && clip.walkthrough.heading);
    assert.ok(html.includes(clip.description));
    assert.ok(catalog.includes('data-source="'+clip.source+'"'));
    assert.equal((html.match(/data-start="/g)||[]).length,3);
    assert.equal((html.match(/data-source="/g)||[]).length,4);
    for(const [i,[start,,,caption]] of steps.entries()){
      assert.ok(html.includes(clip.name+'.mp4#t='+start+'"') && html.includes(clip.walkthrough.labels[i]),slug);
      assert.ok(caption.length<=110,caption);
    }
    assert.ok(statSync(join(ROOT, 'assets/video', clip.name+'.mp4')).size < 1000000);
  }
});

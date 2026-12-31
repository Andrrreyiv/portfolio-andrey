import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { build, loadCases, loadIndex, ROOT } from '../scripts/build.mjs';
import { moments } from '../assets/js/moments.js';
import { shapeNames } from '../assets/js/gl.js';

const pages = build({ write: false });
const jobs = loadCases();

test('all six featured projects and NeuroChessAI have paired screenshots and seekable chapters', () => {
  const featured = loadIndex().recent;
  assert.equal(featured.length,6);
  const highlights = jobs.filter(c=>c.blocks.some(b=>b.type==='venues'));
  assert.deepEqual(highlights.map(c=>c.slug).sort(),[...featured, 'neurochessai'].sort());
  for (const c of highlights) {
    const item = c.blocks.find(b=>b.type==='venues');
    const page = pages['cases/'+c.slug+'/index.html'];
    assert.equal(pages['index.html'].includes('id="pick-'+c.slug+'"'), featured.includes(c.slug));
    assert.equal(new Set(item.items.map(v=>v.key)).size,item.items.length);
    assert.ok(item.items.length>=3);
    assert.ok(page.includes('href="#'+item.id+'"'));
    assert.equal((page.match(/class="visit-scene"/g)||[]).length,item.items.length);
    for(const entry of item.items) {
      assert.ok(entry.alt && entry.phoneAlt && entry.text.length>=75);
      const file = (item.series ? item.series+'-flow-' : 'visit-')+entry.key;
      for(const size of [item.series ? 'desk' : '1280','phone']){
        const path='assets/img/'+file+'-'+size+'.webp';
        assert.ok(page.includes('href="../../'+path+'"'),path);
        assert.ok(statSync(join(ROOT,path)).size>1500,path);
      }
    }
    const film = c.clips[0];
    if (film.recorded) assert.equal(moments[film.name].length,c.scope.length);
    else assert.ok(moments[film.name].length>=4);
    const bytes=readFileSync(join(ROOT,'assets/video/'+film.name+'.mp4'));
    assert.ok(bytes.indexOf('moov')>0 && bytes.indexOf('moov')<bytes.indexOf('mdat'),film.name);
  }
});

test('each case uses its own registered sketch and all pages include motion styles',()=>{
  for (const job of jobs) {
    assert.ok(shapeNames.includes(job.row.glyph),job.slug);
    assert.ok(pages['cases/'+job.slug+'/index.html'].includes('data-sketch="'+job.row.glyph+'"'));
  }
  for(const [name,html] of Object.entries(pages)){
    if(!name.endsWith('index.html')) continue;
    assert.ok(html.includes('assets/js/draw.js?') && html.includes('assets/css/draw.css?'),name);
  }
});

test('Kvetka links the three programs to working examples from one catalog entry',()=>{
  const listing=pages['cases/index.html'];
  const page=pages['cases/chess-tools/index.html'];
  assert.equal((listing.match(/data-work="chess-tools"/g)||[]).length,1);
  const attrs=listing.match(/<li [^>]+data-work="chess-tools"[^>]*>/)[0];
  for(const key of ['ai','automation','tech-windows','tech-python'])assert.ok(attrs.includes(key),key);
  for (const [module,anchor] of [['KvetkaOCR','position'],['KvetkaPGN','registry'],['KvetkaMail','mail']]) {
    assert.ok(page.includes(module));
    assert.ok(page.includes('href="#'+anchor+'"') && page.includes('id="'+anchor+'"'));
  }
  assert.ok(page.includes('data-study') && page.includes('data-post'));
  assert.ok(pages['demo/index.html'].includes('KvetkaOCR'));
  assert.ok(pages['services/index.html'].includes('Kvetka для Windows'));
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { build, loadCases } from '../scripts/build.mjs';
import { tryoutFamily } from '../scripts/tryout.mjs';

const pages = build({ write: false });
const cases = loadCases().filter(c => c.clips?.length);
const read = path => readFileSync(new URL('../' + path,import.meta.url), 'utf8');

test('Каждый видеокейс сохраняет свои записи и получает отдельный интерактивный пример', () => {
  const titles = new Set();
  assert.equal(cases.length, 15);
  for (const {slug, clips} of cases) {
    const html = pages['cases/' + slug + '/index.html'];
    const family = tryoutFamily(slug);
    assert.ok(family, slug);
    assert.equal(html.split(' id="example"').length, 2, slug);
    assert.ok(html.includes('class="try-link" href="#example"'), slug);
    assert.ok(html.includes('data-scene="' + slug + '"'), slug);
    assert.ok(html.includes('css/play-' + family + '.css'), slug);
    assert.ok(html.includes('js/tryout.js'), slug);
    assert.ok(pages['cases/index.html'].includes('href="./' + slug + '/#example"'), slug);
    const section = html.match(/<section class="tryout wrap"[\s\S]*?<\/section>/)?.[0];
    assert.ok(section, slug);
    assert.match(section,/role="status" aria-atomic="true"/);
    assert.match(section,/class="try-reset"/);
    assert.match(section,/<button[^>]+data-/);
    assert.doesNotMatch(section,/<form\b|<iframe\b|<script\b|\s(?:src|href)="https?:/);
    const title = section.match(/<h2 id="try-title">(.+?)<\/h2>/)?.[1];
    assert.ok(title && !titles.has(title),slug);
    titles.add(title);
    for(const clip of clips) {
      assert.ok(html.includes('href="../../assets/video/' + clip.name + '.mp4" data-film='),slug);
    }
    for (const [,file] of section.matchAll(/(?:src|href)="\.\.\/\.\.\/(assets\/img\/[^"]+)"/g)) {
      assert.ok(existsSync(new URL('../' + file,import.meta.url)),file);
    }
  }
});

test('Примеры работают локально без отправки данных и учитывают настройки движения',()=>{
  const families = new Set(cases.map(c => tryoutFamily(c.slug)));
  for (const name of ['tryout', ...Array.from(families, f=>'play-'+f)]) {
    const js = read('assets/js/'+name+'.js');
    assert.doesNotMatch(js, /\b(?:fetch|XMLHttpRequest|sendBeacon|WebSocket|localStorage|sessionStorage|document\.cookie)\b/,name);
    assert.match(read('assets/css/'+name+'.css'), /prefers-reduced-motion/,name);
  }
  for(const c of loadCases().filter(c=>!c.clips?.length)){
    assert.equal(tryoutFamily(c.slug),undefined);
    assert.doesNotMatch(pages['cases/'+c.slug+'/index.html'], /tryout\.js/);
  }
});

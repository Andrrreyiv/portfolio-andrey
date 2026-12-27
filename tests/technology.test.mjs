import test from 'node:test';
import assert from 'node:assert/strict';
import { build, loadCases, loadIndex } from '../scripts/build.mjs';

const pages = build({write:false});
const works = loadCases();

test('У каждой работы есть связанное с задачей описание технологий',()=>{
  const texts = new Set();
  for (const {slug,row,engineering} of works) {
    const page=pages['cases/'+slug+'/index.html'];
    assert.ok(engineering.value.length>=100 && !texts.has(engineering.value),slug);
    texts.add(engineering.value);
    assert.ok(page.includes(engineering.label) && page.includes(engineering.value),slug);
    assert.ok(page.includes(row.stack),slug);
    if(loadIndex().listed.includes(slug))assert.ok(pages['cases/index.html'].includes(row.stack),slug);
    if(loadIndex().recent.includes(slug))assert.ok(pages['index.html'].includes(row.stack),slug);
    assert.match(page, /class="work-tools" href="#implementation"/);
    assert.match(page, /class="c-implementation" id="implementation"/);
    assert.doesNotMatch(page, /class="c-(?:title|task|acts)" data-(?:reveal|split)/);
  }
});
test('В каталог попадают только действующие работы с указанными платформами',()=>{
  const catalog=pages['cases/index.html'];
  const cards=[...catalog.matchAll(/<li data-category="[^"]+" data-tech="([^"]*)"[^>]*>\s*<a class="catalog-link" href="\.\/([^/]+)/g)];
  assert.equal(cards.length,loadIndex().listed.length);
  for(const [name,projects] of Object.entries({
    wordpress:['jetron','andrianov'],amocrm:['sparks','sales-assistant'],
    bitrix24:['lookup'],seo:['andrianov','visibility'],tilda:['englishgamematters','stenarium','visibility']
  })){
    const shown=cards.filter(([,keys])=>keys.split(' ').includes('tech-'+name)).map(([, ,slug])=>slug);
    for(const slug of projects)assert.ok(shown.includes(slug),name+' '+slug);
    assert.ok(catalog.includes('value="tech-'+name+'"'));
  }
  for(const page of Object.values(pages))assert.doesNotMatch(page,/вымышленн|учебный сайт|демосайт/i);
});
test('В кейсе о продвижении видны сделанная работа, анализ и рекомендации',()=>{
  const html=pages['cases/visibility/index.html'];
  assert.match(html,/Провёл SEO-продвижение/);
  for (const word of ['JSON-LD','Яндекс Метрик','два замера','страницы услуг']) assert.ok(html.includes(word),word);
});

test('Пять примеров в демо ведут к видео и описанию тех же проектов',()=>{
  const html=pages['demo/index.html'];
  const articles=html.match(/<article class="reel-story"[\s\S]*?<\/article>/g);
  assert.equal(articles.length,5);
  for (const article of articles) {
    const slug = article.match(/href="\.\.\/cases\/([^/]+)/)[1];
    const c=works.find(work=>work.slug===slug);
    assert.ok(article.includes('video/'+c.clips[0].name+'.mp4'));
    assert.ok(article.includes(c.recent.summary));
  }
  assert.doesNotMatch(html,/×3,2|−60%|~70%|№4821/);
});

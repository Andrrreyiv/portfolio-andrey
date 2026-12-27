// Сборка, ссылки и честность цифр. Запуск: node --test tests/*.test.mjs
import { test } from 'node:test';
import { moments } from '../assets/js/moments.js';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { build, loadCases, inject, ROOT, SITE } from '../scripts/build.mjs';

const out = build({ write: false });
const pages = Object.entries(out).filter(([p]) => p.endsWith('.html'));

test('сборка: у каждого кейса своя страница, метки шаблона заменены', () => {
  for (const c of loadCases()) assert.ok(out[`cases/${c.slug}/index.html`], `нет страницы ${c.slug}`);
  for (const [p, html] of pages) assert.doesNotMatch(html, /\{\{\w+\}\}/, `незаменённая метка в ${p}`);
});

test('сборка совпадает с закоммиченными файлами (не забыли node scripts/build.mjs)', () => {
  // git на Windows (autocrlf) отдаёт рабочую копию с CRLF — сравниваем без учёта переводов строк
  const lf = (s) => s.replace(/\r\n/g, '\n');
  for (const [p, html] of Object.entries(out)) {
    assert.equal(lf(readFileSync(join(ROOT, p), 'utf8')), lf(html), `${p} устарел — запустите node scripts/build.mjs`);
  }
});

test('inject без маркеров падает, а не пропускает молча', () => {
  assert.throws(() => inject('<body></body>', 'nav', 'x'), /нет маркеров/);
});

test('все локальные ссылки, файлы и якоря работают с учётом вложенности страниц', () => {
  const base = new URL(SITE);
  for (const [p, html] of pages) {
    const refs = [...html.matchAll(/\s(src|href|poster|srcset|data-full|data-cover)="([^"]+)"/g)]
      .flatMap(([, name, value]) => name === 'srcset' ? value.split(',').map(s => s.trim().split(' ')[0]) : value);
    for (const ref of refs) {
      if (/^(https?:|mailto:|tel:|data:)/.test(ref)) continue;
      const target = new URL(ref, new URL(p, base));
      assert.ok(target.href.startsWith(SITE), `${p}: ${ref} выходит из каталога сайта`);
      const path = decodeURIComponent(target.pathname.slice(base.pathname.length));
      const file = path + (target.pathname.endsWith('/') ? 'index.html' : '');
      const disk = join(ROOT, file);
      assert.ok(existsSync(disk) && statSync(disk).isFile(), `${p}: нет файла для ${ref}`);
      if (target.hash) {
        const id = decodeURIComponent(target.hash.slice(1));
        // Media fragments seek to an existing chapter instead of an HTML element.
        if (file.endsWith('.mp4')) {
          const key = file.split('/').pop().slice(0, -4);
          assert.ok(moments[key]?.some(([start]) => id === 't=' + start), ref);
          continue;
        }
        const destination = out[file] ?? readFileSync(disk, 'utf8');
        assert.ok(destination.includes(`id="${id}"`), `${p}: у ссылки ${ref} нет цели в ${file}`);
      }
    }
  }
});

test('меню, логотип, контакты и подвал ведут к разделам с любой страницы', () => {
  const links = html => [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map(m => m[1]);
  for (const [p, html] of pages) {
    const root = '../'.repeat(p.split('/').length - 1) || './';
    const header = html.match(/<header [^>]*id="nav"[^>]*>[\s\S]+?<\/header>/)[0];
    const menu = header.match(/<nav [^>]*id="nav-links"[^>]*>[\s\S]+?<\/nav>/)[0];
    const footer = html.match(/<footer\b[\s\S]+?<\/footer>/)[0];
    const items = ['cases/', 'demo/', 'services/', 'services/#process', 'services/#faq'];
    assert.deepEqual(links(menu), items.map(item => root + item), p);
    const isCase = /^cases\/[^/]+\/index\.html$/.test(p);
    assert.ok(links(header).includes(root + '#top'), p + ' #top');
    assert.ok(links(header).includes(isCase ? '#contact' : root + '#contact'), p + ' #contact');
    if (isCase) assert.match(html, /<section\b(?=[^>]*\bid="contact")(?=[^>]*\btabindex="-1")[^>]*>/, p);
    for (const hash of ['#top', '#contact']) assert.ok(links(footer).includes(root + hash), p + ' ' + hash);
    for (const section of ['cases/', 'demo/', 'services/']) {
      assert.ok(links(footer).includes(root + section), p + ' ' + section);
      if (p === section + 'index.html') {
        assert.equal(menu.match(/aria-current="page"/g)?.length, 1, p);
        assert.ok(menu.includes(`href="${root}${section}" aria-current="page"`), p);
      }
    }
  }
});

test('карта сайта и канонические URL покрывают главную, разделы и открытые кейсы ровно по разу', () => {
  const urls = ['', 'cases/', 'demo/', 'services/', ...loadCases().filter(c=>!c.unlisted).map(c => 'cases/' + c.slug + '/')];
  const expected = urls.map(path => SITE + path).sort();
  const sitemap = [...out['sitemap.xml'].matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
  assert.deepEqual(sitemap.sort(), expected);
  assert.deepEqual(pages.filter(([,html])=>!html.includes('content="noindex,follow"')).map(([p]) => SITE + p.replace(/index\.html$/, '')).sort(), expected);
  for (const path of urls) {
    const html = out[path + 'index.html'];
    const canonical = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map(m => m[1]);
    assert.deepEqual(canonical, [SITE + path], path);
    assert.ok(html.includes(`property="og:url" content="${SITE}${path}"`), path);
  }
});

test('запрещённые ссылки: демо конструкторов на Pages, рабочий стенд Спаркса, демо-папка', () => {
  for (const [p, html] of pages) {
    assert.doesNotMatch(html, /andrrreyiv\.github\.io\/(jetron|tshirt|poster)-constructor/, `${p}: ссылка на Pages-демо конструктора`);
    assert.doesNotMatch(html, /widget\.sparks\.su/, `${p}: рабочий стенд Спаркса`);
    assert.doesNotMatch(html, /sparks-widget-live/, `${p}: ссылка на демо-папку`);
  }
});

test('кейсы Jetron и Спаркс содержат ссылки на действующие сайты и все конструкторы', () => {
  const jetron = out['cases/jetron/index.html'];
  for (const u of ['https://jetronsport.ru/', 'https://jetronsport.ru/onlajn-konstruktor-formy/',
    'https://jetronsport.ru/onlajn-konstruktor-futbolok/', 'https://jetronsport.ru/onlajn-konstruktor-posterov/']) {
    assert.ok(jetron.includes(`href="${u}"`), `в кейсе Jetron нет ${u}`);
  }
  assert.ok(out['cases/sparks/index.html'].includes('href="https://sparks.su/"'));
});

test('честность: у каждой цифры реального кейса есть источник', () => {
  for (const c of loadCases()) {
    for (const b of c.blocks.filter((x) => x.type === 'metrics')) {
      for (const m of b.items) assert.ok(m.source && m.source.length > 8, `${c.slug}: у «${m.v}» нет source`);
    }
  }
});

test('цифры на первом экране и в таблицах совпадают с проверенными данными своего кейса', () => {
  assert.doesNotMatch(out['index.html'], /hero-stats/);
  const text = s => s.replace(/<[^>]+>/g, '').replace(/&nbsp;|\u00a0/g, ' ').trim();
  for (const c of loadCases()) {
    const page = out[`cases/${c.slug}/index.html`];
    if (c.hero) assert.ok(c.hero.source?.trim().length > 8, `${c.slug}: нет источника для ${c.hero.v}`);
    const hero = [...page.matchAll(/<span class="c-num-v"[^>]*>([\s\S]*?)<\/span>\s*<span class="c-num-k">/g)];
    assert.deepEqual(hero.map(m => text(m[1])), c.hero ? [text(c.hero.v)] : [], c.slug);
    const tables = [...page.matchAll(/<dl class="c-metrics">([\s\S]*?)<\/dl>/g)];
    const numbers = tables.flatMap(([, body]) => [...body.matchAll(/<dt>([\s\S]*?)<\/dt>/g)].map(m => text(m[1])));
    const expected = c.blocks.filter(b => b.type === 'metrics').flatMap(b => b.items.map(item => text(item.v)));
    assert.deepEqual(numbers, expected, c.slug);
  }
});

test('видео работ: постер, оба формата и вес до 1 МБ', () => {
  const vids = pages.flatMap(([p, html]) => [...html.matchAll(/<video\b[^>]*>[\s\S]*?<\/video>/g)].map(([tag]) => [p, tag]));
  assert.ok(vids.length >= 5, 'видео пропали со страниц');
  for (const [p, tag] of vids) {
    if (p === 'index.html' && tag.startsWith('<video class="interior"')) {
      assert.match(tag, /^<video class="interior" muted playsinline preload="none" poster="assets\/video\/viz\.webp"/);
      assert.doesNotMatch(tag, /\s(?:autoplay|loop)\b/);
    } else {
      assert.match(tag, /^<video class="loop" muted loop playsinline preload="none" poster="[^"]+\.webp"/, `${p}: видео без постера или автозагрузка`);
    }
    assert.match(tag, /aria-label="[^"]{12,}"/, `${p}: у видео нет описания`);
    const dir = join(ROOT, p, '..');
    const files = [...tag.matchAll(/(?:poster|src)="([^"]+)"/g)].map((m) => m[1]);
    assert.ok(files.some((f) => f.endsWith('.webm')) && files.some((f) => f.endsWith('.mp4')), `${p}: нужны webm и mp4`);
    for (const f of files) {
      const file = join(dir, f);
      assert.ok(existsSync(file), `${p}: нет файла ${f}`);
      assert.ok(statSync(file).size <= 1024 * 1024, `${p}: ${f} тяжелее 1 МБ`);
    }
  }
});

test('andrianov: только о новом сайте, без закрытых тем клиента', () => {
  // Темы, которые клиент просил не публиковать, открытым текстом не пишем: репозиторий публичный.
  // Список и причины — andrianov-site/CLAUDE.md; здесь только корни слов в base64.
  const banned = ['0YLRjtC80LXQvQ==', '0LDQtNC80LjQvdC40YHRgtGA0LDRhg=='].map((b) => Buffer.from(b, 'base64').toString('utf8'));
  for (const [p, html] of pages) {
    const low = html.toLowerCase();
    for (const w of banned) assert.ok(!low.includes(w), `${p}: закрытая тема клиента`);
  }
  const andr = [
    out['cases/andrianov/index.html'],
    out['index.html'].match(/<article [^>]*id="story-andrianov"[\s\S]*?<\/article>/)[0],
    out['cases/index.html'].match(/<a [^>]*href="\.\/andrianov\/"[\s\S]*?<\/a>/)[0],
  ];
  for (const html of andr) {
    assert.doesNotMatch(html, /стар(ый|ого|ом) сайт|было\s*\/\s*стало|5,5\s*МБ/i, 'andrianov: речь о старом сайте');
    // владелец 18.10: «с использованием макета в Figma», без «макета клиента»
    assert.doesNotMatch(html, /макет[а-яё]*(&nbsp;|\s)+клиента/i, 'andrianov: «макет клиента»');
  }
});

test('короткая главная и светлые главы остаются на своих страницах', () => {
  const sections = file => [...out[file].matchAll(/<section\b[^>]*>/g)].map(([tag]) => ({
    id: tag.match(/\sid="([^"]+)"/)?.[1],
    paper: /\btone-paper\b/.test(tag),
  }));
  assert.deepEqual(sections('index.html').map(s => s.id), ['top', 'about', 'explore', 'contact']);
  for (const [file, id] of [['index.html','about'], ['demo/index.html','solutions'], ['services/index.html','faq']]) {
    assert.deepEqual(sections(file).filter(s => s.paper).map(s => s.id), [id], file);
  }
  for (const [p, html] of pages) assert.doesNotMatch(html, /tone-ink/, `${p}: петроль снят`);
});

test('тире не открывает строку: в видимом тексте перед ним неразрывный пробел (владелец 18.10)', () => {
  for (const [p, html] of pages) {
    const text = html.replace(/<head>[\s\S]*?<\/head>/, '').replace(/<script\b[\s\S]*?<\/script>/g, '')
      .replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, '');
    const bad = text.match(/.{0,30} — .{0,20}/);
    assert.equal(bad, null, `${p}: обычный пробел перед тире — «${bad && bad[0].trim()}»`);
  }
});

test('разбиваемые заголовки в одну строку и без двойных пробелов (SplitText с reduceWhiteSpace: false)', () => {
  // reduceWhiteSpace: false держит «задачу&nbsp;—» одним словом, но перенос строки в разметке дал бы слово «\n»
  for (const [p, html] of pages) {
    for (const [, , body] of html.matchAll(/<(h[12])\b[^>]*(?:data-split|hero-title|c-title)[^>]*>([\s\S]*?)<\/\1>/g)) {
      assert.doesNotMatch(body, /\n| {2}/, `${p}: заголовок «${body.slice(0, 40)}» с переносом строки или двойным пробелом`);
    }
  }
});

test('у картинок есть размеры и alt', () => {
  for (const [p, html] of pages) {
    for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
      assert.match(tag, /\bwidth="\d+"/, `${p}: ${tag.slice(0, 80)} без width`);
      assert.match(tag, /\bheight="\d+"/, `${p}: ${tag.slice(0, 80)} без height`);
      assert.match(tag, /\balt="/, `${p}: ${tag.slice(0, 80)} без alt`);
    }
  }
});

test('обложка загружает только подходящее изображение формы и укладывается в бюджет', () => {
  const page = out['index.html'];
  const preload = [...page.matchAll(/<link rel="preload" href="(assets\/img\/kit-[^"]+)" media="([^"]+)" as="image" fetchpriority="high">/g)];
  assert.equal(preload.length, 2);
  const [, small, media] = preload[0];
  const [, large] = preload[1];
  assert.ok(page.includes(`<source media="${media}" srcset="${small}">`));
  assert.ok(page.includes(`src="${large}"`));
  assert.ok(statSync(join(ROOT, small)).size <= 72 * 1024);
  assert.ok(statSync(join(ROOT, large)).size <= 160 * 1024);
  assert.ok(!page.includes('kit-studio.webp'));
});

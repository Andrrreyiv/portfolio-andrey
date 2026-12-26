import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, build } from '../scripts/build.mjs';

const read = file => readFileSync(join(ROOT, file), 'utf8');
const tokens = read('assets/css/tokens.css');
const design = Object.fromEntries([...read('DESIGN.md').matchAll(/^  ([\w-]+): "([^"]+)"/gm)]
  .map(([, key, value]) => [key, value.toLowerCase()]));
const pages = Object.entries(build({ write: false })).filter(([file]) => file.endsWith('index.html'));

test('Палитра и скругления в DESIGN.md соответствуют стилям сайта', () => {
  const values = Object.fromEntries([...tokens.matchAll(/--([\w-]+):\s*(#[\da-f]{6}|\d+px);/gi)]
    .map(([, key, value]) => [key, value.toLowerCase()]));
  const check = (css, spec = css) => {
    assert.ok(design[spec], 'DESIGN.md / ' + spec);
    assert.equal(values[css], design[spec], '--' + css);
  };
  for (const key of ['night','night-raised','night-deep','bone','bone-muted','ember','ember-soft',
    'device-rim','lesson-stage','lesson-phone','report-stage']) check(key);
  check('paper-ember', 'ember-on-paper');
  check('paper-deep-ember', 'ember-on-sand');
  check('r', 'frame');
  for (const radius of ['tip','small','control','device','handset','pill']) check('r-' + radius, radius);
});

test('Основной текст и подписи кнопок сохраняют контраст в обеих темах', () => {
  function luminance(key) {
    const [r, g, b] = design[key].slice(1).match(/../g).map(hex => {
      const c = parseInt(hex, 16) / 255;
      return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
    });
    return .2126 * r + .7152 * g + .0722 * b;
  }
  for (const [light, dark] of [['bone','night'], ['bone-muted','night-deep'], ['ember','on-ember'],
    ['day-bg','day-ink'], ['paper','paper-ink'], ['white','ember-on-paper'], ['paper','ember-on-paper'],
    ['sand','ember-on-sand']]) {
    const contrast = (luminance(light) + .05) / (luminance(dark) + .05);
    assert.ok(contrast >= 4.5, [light, dark, contrast.toFixed(2)].join(' / '));
  }
});

test('Все страницы подключают общие стили, логотип и навигацию кейсов', () => {
  const styles = new Set();
  for (const [file, html] of pages) {
    assert.match(html, /assets\/css\/tokens\.css/, file);
    assert.match(html, /assets\/css\/base\.css/, file);
    assert.equal(html.match(/class="orbit-logo"/g)?.length, 2, file);
    if (/^cases\/[^/]+\//.test(file)) assert.match(html, /aria-current="location">Кейсы</, file);
    for (const [, path] of html.matchAll(/href="[^"]*?(assets\/css\/[\w-]+\.css)/g)) styles.add(path);
  }
  for (const path of styles) {
    assert.doesNotMatch(read(path), /border-radius:\s*\d+(?:\.\d+)?px\b/, path + ' / используйте --r');
  }
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

function contrast(foreground, background) {
  function luminance(hex) {
    const [r, g, b] = hex.slice(1).match(/../g).map(channel => {
      const c = parseInt(channel, 16) / 255;
      return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
    });
    return .2126 * r + .7152 * g + .0722 * b;
  }
  const a = luminance(foreground), b = luminance(background);
  return (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
}

for (const name of ['sparks-widget', 'sparks-widget-live']) {
  test(name + ': readable instructions, labels, status and chat header', () => {
    const html = read(name + '/index.html');
    const colors = [...html.matchAll(/--(muted(?:-soft)?|ok):\s*(#[\da-f]{6})/gi)];
    assert.ok(colors.length >= 3);
    for (const [, token, value] of colors) {
      const bg = { muted:'#DCEBFA', 'muted-soft':'#FFFFFF', ok:'#EAF7EE' }[token];
      assert.ok(contrast(value, bg) >= 4.5, token + ' ' + value + ' on ' + bg);
    }
    const lastStop = html.match(/\.cw-head\s*\{[^}]*?(#[\da-f]{6}) 100%/i)[1];
    assert.ok(contrast('#FFFFFF', lastStop) >= 4.5);
    assert.doesNotMatch(html, /font-size:\s*(?:\d|1[01])(?:\.\d+)?px/);
    assert.match(html, /prefers-reduced-motion:\s*reduce/);
    assert.doesNotMatch(html, /globalTimeline\.timeScale/);
  });
}

test('Sparks demo: contacts, callback and mock submission stay local', async () => {
  const window = { fetch() { assert.fail('Unexpected network request'); } };
  runInNewContext(read('sparks-widget-live/demo-mock.js'), {
    window, setTimeout: fn => fn()
  });
  assert.equal(window.sparksDemoReady, true);
  const api = async (path, body = {}) =>
    (await window.fetch('/api/' + path, { body: JSON.stringify(body) })).json();
  const session = await api('session');
  const contact = session.header.find(option => option.label === 'Контакты');
  const { chips } = await api('chat', { next: contact.next });
  assert.equal(chips.find(c => c.label === 'Обратный звонок').kind, 'call');
  assert.equal(chips.find(c => c.label === 'Оставить заявку').kind, 'lead');
  assert.ok(chips.some(c => c.next === 'equipment' && c.reset));
  assert.equal((await api('lead')).demo, true);
});

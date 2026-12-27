// Облако частиц на чистом WebGL2: одна система, много форм.
// Формы рисуются на скрытом 2D-холсте и выбираются точками; шейдер перетекает между двумя
// соседними формами по фазе прокрутки. Библиотек нет: Three.js стоил бы 195 КБ gzip ради
// одного вызова drawArrays(POINTS).

// Порядок форм в атрибутах: 0 «АБ», 1 пыль, 2 форма с номером, 3 облака чата, 4 стеновые панели,
// 5 окно браузера (сайт andrianov-agency.ru), 6 лупа, 7 сеть, 8 вопрос — последние три живут на бежевых главах;
// 9 и 10 — два слота «фокуса» «Индекса работ»: прежний и новый знак наведённой работы (glyph()).
export const SHAPES = 11;
const ZONES = 6;   // бежевых глав на странице меньше: шейдер смотрит не дальше uZoneN

const VERT = `#version 300 es
in vec2 aP0; in vec2 aP1; in vec2 aP2; in vec2 aP3; in vec2 aP4; in vec2 aP5; in vec2 aP6; in vec2 aP7; in vec2 aP8; in vec2 aP9; in vec2 aP10; in vec4 aR;
uniform float uFrom, uTo, uMix, uTime, uAspect, uSize, uDpr, uMouseOn;
// фокус «Индекса работ»: uFocus — насколько облако ушло в знак (0…1), uFocusMix — переход слот 9 → слот 10
uniform float uFocus, uFocusMix;
uniform vec3 uAnchor[${SHAPES}];
uniform float uAlpha[${SHAPES}];
uniform vec2 uMouse;
uniform vec3 uPulse;
uniform vec3 uColA, uColB;
// бежевые главы: верх, низ и полуширина листа в координатах экрана (-1…1), свои чернила и акцент
uniform vec3 uZone[${ZONES}];
uniform int uZoneN;
uniform vec3 uPaperA, uPaperB;
uniform float uPaperK, uEdge;
// фигуры бежевых глав (6–8) едут вместе с главой медленнее текста — глубина без 3D; «АБ» (0) — свой сдвиг
uniform float uShift, uShiftAB;
out float vA; out vec3 vC; out float vP;
vec2 shape(float i){
  vec2 p = i < .5 ? aP0 : i < 1.5 ? aP1 : i < 2.5 ? aP2 : i < 3.5 ? aP3 : i < 4.5 ? aP4
         : i < 5.5 ? aP5 : i < 6.5 ? aP6 : i < 7.5 ? aP7 : i < 8.5 ? aP8 : i < 9.5 ? aP9 : aP10;
  vec3 a = uAnchor[int(i + .5)];
  return a.xy + p * a.z + vec2(0., i > 5.5 && i < 8.5 ? uShift : i < .5 || (i > 1.5 && i < 5.5) ? uShiftAB : 0.);
}
// точка над листом бумаги: z = (верх, низ, полуширина); край по высоте мягкий на uEdge — на тач-экранах
// прокрутка нативная, и граница, посчитанная в главном потоке, на кадр-другой отстаёт от листа
float onPaper(vec3 z, vec2 p){
  return smoothstep(z.y - uEdge, z.y + uEdge, p.y) * (1. - smoothstep(z.x - uEdge, z.x + uEdge, p.y))
       * step(abs(p.x / uAspect), z.z);
}
void main(){
  float d = aR.w * .35;
  float t = clamp((uMix - d) / .65, 0., 1.);
  t = t * t * (3. - 2. * t);
  vec2 a = shape(uFrom), b = shape(uTo);
  vec2 p = mix(a, b, t);
  // перелёт по дуге: каждая точка уходит вбок на свою величину и возвращается к цели
  // (только при смене формы: «АБ → АБ» над «Обо мне» — это удержание, без разлёта)
  vec2 dir = normalize(b - a + 1e-5);
  p += vec2(-dir.y, dir.x) * sin(t * 3.14159) * (aR.x - .5) * .55 * step(.5, abs(uFrom - uTo));
  // «Индекс работ»: облако собирается в знак наведённой работы; смена знака — тот же перелёт по дуге, лесенкой по aR.w
  float tf = clamp((uFocusMix - d) / .65, 0., 1.);
  tf = tf * tf * (3. - 2. * tf);
  vec2 fa = shape(9.), fb = shape(10.);
  vec2 fd = normalize(fb - fa + 1e-5);
  vec2 fp = mix(fa, fb, tf) + vec2(-fd.y, fd.x) * sin(tf * 3.14159) * (aR.x - .5) * .4;
  float tk = clamp((uFocus - d) / .65, 0., 1.);
  tk = tk * tk * (3. - 2. * tk);
  p = mix(p, fp, tk);
  // При смене рисунка точки разворачиваются по общей спирали вокруг центра эскиза.
  // В неподвижном состоянии координаты точно совпадают с исходными контурами.
  float changing = sin(3.141593 * t) * step(.5,abs(uFrom-uTo)) * (1.-tk);
  float fan = max(changing, max(sin(tf*3.141593)*tk, sin(tk*3.141593)));
  vec2 pivot = uAnchor[0].xy + vec2(0., uShiftAB);
  vec2 rel = p - pivot;
  float turn = fan * (.52 + aR.z*.56);
  p = pivot + mat2(cos(turn),sin(turn),-sin(turn),cos(turn)) * rel * (1.+fan*(aR.x-.42)*.32);
  float gleam = pow(max(0.,cos(rel.x*4.+rel.y*2.-uTime*1.35)),18.);

  // A small fraction of the particles shed from the silhouette and curl back.
  float face = mix(1.-step(.5, uFrom),1.-step(.5,uTo),t) * (1.-tk);
  float sparks = step(.885,aR.x)*face;
  float life = fract(aR.z*9.41+uTime*(.19+.075*aR.y));
  float wave = sin(3.14159 * life);
  float angle = wave * (.28+.58*aR.w);
  p += sparks * wave * (vec2(-rel.y,rel.x)*angle + rel*(aR.y-.3)*.36);
  // дыхание на месте; пыль дрейфует заметнее (в знаке фокуса — нет)
  float dust = ((uFrom == 1. ? 1. - t : 0.) + (uTo == 1. ? t : 0.)) * (1. - tk);
  float tt = uTime * .35;
  p += vec2(sin(tt * (.6 + aR.y) + aR.z * 6.283), cos(tt * (.5 + aR.x) + aR.y * 6.283)) * (.004 + .01 * aR.z + .05 * dust);
  // курсор раздвигает и закручивает точки, рядом с ним они загораются акцентом
  vec2 m = p - uMouse;
  vec2 nm = normalize(m + 1e-5);
  float f = uMouseOn * (1.-smoothstep(0., .39, length(m)));
  p += nm * f * .17 + vec2(-nm.y, nm.x) * f * .06;
  // клик или касание: волна от точки нажатия
  vec2 q = p - uPulse.xy;
  float w = uPulse.z * (1.-smoothstep(0., .9, length(q)));
  p += normalize(q + 1e-5) * w * .22;
  // над бумагой та же точка печатается в две краски — чернилами и терракотой (её 20 %, а не 10 %) — и чуть
  // крупнее: тёмная точка на светлом читается мельче светлой на тёмном. Граница цвета идёт по краю листа.
  float paper = 0.;
  for (int k = 0; k < ${ZONES}; k++) {
    if (k >= uZoneN) break;
    paper = max(paper, onPaper(uZone[k], p));
  }
  gl_Position = vec4(p.x / uAspect, p.y, 0., 1.);
  gl_PointSize = uSize * uDpr * (.55 + aR.y * .9) * (1. + f * .5 + gleam * .28 + fan * .18) * mix(1., 1.15, paper);
  vA = mix(mix(uAlpha[int(uFrom + .5)], uAlpha[int(uTo + .5)], t), uAlpha[9], tk) * (.45 + .55 * aR.z) * (1. + f * .9 + w)
     * mix(1., uPaperK, paper);
  vec3 ca = mix(uColA, uPaperA, paper), cb = mix(uColB, uPaperB, paper);
  // угли акцента: на чёрном 14 % точек, на бумаге 20 % — печать в две краски
  vC = mix(mix(ca, cb, step(mix(.86, .8, paper), aR.x)), cb, min(1., f * 1.4 + w));
  vC = mix(vC, cb, min(.84, .64*gleam + .55*fan));
  vA *= mix(1.,.32+.59*wave,sparks) * (1.-.52*face*(1.-sparks));
  vC = mix(vC, cb, sparks*.79);
  vP = paper;
}`;

// На чёрном точки светятся: альфа ниже цвета, и плотные штрихи знака складываются как свет, а не сыплются
// серым песком. На бумаге и в светлой теме (uGlow = 1) — обычная печать: тёмное на светлом светом не сложится.
const FRAG = `#version 300 es
precision mediump float;
in float vA; in vec3 vC; in float vP; out vec4 o;
uniform float uGlow;
void main(){
  float a = (1. - smoothstep(.12, .5, length(gl_PointCoord - .5))) * vA;
  if (a < .01) discard;
  o = vec4(vC * a, a * mix(uGlow, 1., vP));
}`;

/* ── формы: рисуем белым на чёрном в квадрате 100×100 условных единиц ── */
function drawAB(ctx) {
  const path = document.getElementById("cut-ab")?.getAttribute("d") || "M2 75 29.5 24H44L49.5 75H36L35.35 64H21.6L16.2 75ZM26.5 53.8H34.65L33.6 38.8ZM51 75 59.9 24H97L95 35H70.4L69 43H78.8C90.4 43 96.6 48.5 95.1 58.2C93.5 69.1 85.9 75 72.7 75ZM66.95 53.2 64.98 64.5H74.6C79.55 64.5 82.4 62.9 83 58.8C83.6 55 81.5 53.2 76.6 53.2Z";
  ctx.fill(new Path2D(path), "evenodd");
}
function drawJersey(ctx) {
  ctx.beginPath();
  ctx.moveTo(34, 8); ctx.bezierCurveTo(40, 15, 60, 15, 66, 8);
  ctx.lineTo(82, 13); ctx.lineTo(97, 32); ctx.lineTo(86, 43); ctx.lineTo(78, 36);
  ctx.lineTo(78, 94); ctx.lineTo(22, 94); ctx.lineTo(22, 36); ctx.lineTo(14, 43);
  ctx.lineTo(3, 32); ctx.lineTo(18, 13); ctx.closePath(); ctx.fill();
  ctx.globalCompositeOperation = 'destination-out';
  ctx.font = '700 40px Onest, Arial, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('7', 50, 60);
}
function drawChat(ctx) {
  ctx.beginPath(); ctx.roundRect(4, 10, 66, 42, 11); ctx.fill();
  ctx.beginPath(); ctx.moveTo(14, 50); ctx.lineTo(28, 50); ctx.lineTo(9, 63); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.roundRect(32, 58, 64, 30, 10); ctx.fill();
  ctx.beginPath(); ctx.moveTo(78, 86); ctx.lineTo(90, 86); ctx.lineTo(95, 97); ctx.closePath(); ctx.fill();
  ctx.globalCompositeOperation = 'destination-out';
  for (const x of [24, 37, 50]) { ctx.beginPath(); ctx.arc(x, 31, 4.2, 0, Math.PI * 2); ctx.fill(); }
}
function drawWall(ctx) {
  // угол комнаты в одноточечной перспективе: вертикальные рейки остаются вертикальными
  const slats = (x0, x1, top0, top1, bot0, bot1, n, curve) => {
    ctx.save();
    ctx.beginPath(); ctx.moveTo(x0, top0); ctx.lineTo(x1, top1); ctx.lineTo(x1, bot1); ctx.lineTo(x0, bot0); ctx.closePath(); ctx.clip();
    for (let i = 0; i < n; i++) {
      const u = Math.pow(i / n, curve), u2 = Math.pow((i + .62) / n, curve);
      ctx.fillRect(x0 + (x1 - x0) * u, 0, (x1 - x0) * (u2 - u), 100);
    }
    ctx.restore();
  };
  slats(3, 31, 4, 22, 96, 78, 9, .75);
  slats(31, 69, 22, 22, 78, 78, 12, 1);
  slats(97, 69, 4, 22, 96, 78, 9, .75);
}

function drawBrowser(ctx) {
  // окно сайта: рамка, строка адреса, крупный заголовок, кнопка и три карточки услуг
  const frame = () => { ctx.beginPath(); ctx.roundRect(4, 12, 92, 76, 6); };
  frame(); ctx.fill();
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath(); ctx.roundRect(7, 21, 86, 64, 3); ctx.fill();
  for (const x of [10, 15, 20]) { ctx.beginPath(); ctx.arc(x, 16.5, 1.6, 0, Math.PI * 2); ctx.fill(); }
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillRect(12, 28, 46, 6); ctx.fillRect(12, 37, 34, 6);           // заголовок в две строки
  ctx.fillRect(12, 47, 30, 1.6); ctx.fillRect(12, 50.5, 26, 1.6);     // подзаголовок
  ctx.beginPath(); ctx.roundRect(12, 56, 18, 6, 3); ctx.fill();        // кнопка
  ctx.beginPath(); ctx.roundRect(64, 26, 24, 38, 3); ctx.fill();       // портрет
  for (const x of [12, 38, 64]) { ctx.beginPath(); ctx.roundRect(x, 69, 24, 13, 2); ctx.fill(); }
}

/* фигуры бежевых глав: лупа над строками страницы («Ещё проекты»: лендинги и аудит),
   сеть с узлом-ядром («Примеры решений»: автоматизация), курсивный вопрос («Вопросы») */
function drawLoupe(ctx) {
  ctx.beginPath(); ctx.arc(40, 40, 31, 0, Math.PI * 2); ctx.arc(40, 40, 24, 0, Math.PI * 2, true); ctx.fill();
  ctx.save(); ctx.translate(40, 40); ctx.rotate(Math.PI / 4);
  ctx.beginPath(); ctx.roundRect(31, -6.5, 37, 13, 6.5); ctx.fill();
  ctx.restore();
  ctx.fillRect(25, 31, 30, 3.6); ctx.fillRect(25, 39, 22, 3.6); ctx.fillRect(25, 47, 26, 3.6);
  ctx.lineWidth = 3; ctx.strokeStyle = '#fff';
  ctx.beginPath(); ctx.arc(40, 40, 17, Math.PI * 1.08, Math.PI * 1.42); ctx.stroke();
}
function drawNet(ctx) {
  const N = [[12, 22], [44, 10], [82, 20], [28, 50], [60, 44], [90, 58], [14, 84], [50, 80], [80, 90]];
  const E = [[0, 1], [1, 2], [0, 3], [1, 4], [2, 4], [3, 4], [4, 5], [3, 6], [4, 7], [6, 7], [7, 8], [5, 8], [2, 5]];
  ctx.lineWidth = 2.2; ctx.strokeStyle = '#fff';
  E.forEach(([a, b]) => { ctx.beginPath(); ctx.moveTo(...N[a]); ctx.lineTo(...N[b]); ctx.stroke(); });
  N.forEach(([x, y], i) => { ctx.beginPath(); ctx.arc(x, y, i === 4 ? 10 : 5.5, 0, Math.PI * 2); ctx.fill(); });
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath(); ctx.arc(60, 44, 5.5, 0, Math.PI * 2); ctx.fill();
}
function drawAsk(ctx) {
  ctx.font = 'italic 500 104px Playfair, Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('?', 50, 56);
}

/* знаки «Индекса работ» сверх фигур глав: конь (бот), QR (комнаты по коду) */
function drawKnight(ctx) {
  // силуэт коня по контуру фигуры python-chess (45×45), растянут на квадрат 100
  ctx.save(); ctx.translate(4, 3); ctx.scale(2.62, 2.62); ctx.translate(-5, -6);
  ctx.fill(new Path2D('M22 10C32.5 11 38.5 18 38 39L15 39C15 30 25 32.5 23 18Z'));
  ctx.fill(new Path2D('M24 18C24.38 20.91 18.45 25.37 16 27C13 29 13.18 31.34 11 31C9.958 30.06 12.41 27.96 11 28C10 28 11.19 29.23 10 30C9 30 5.997 31 6 26C6 24 12 14 12 14C12 14 13.89 12.1 14 10.5C13.27 9.506 13.5 8.5 13.5 7.5C14.5 6.5 16.5 10 16.5 10L18.5 10C18.5 10 19.28 8.008 21 7C22 7 22 10 22 10Z'));
  ctx.fillRect(12, 37, 29, 3.4);
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath(); ctx.arc(9, 25.5, 1, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
function drawQR(ctx) {
  const n = 21, m = 92 / n, at = (x, y) => ctx.fillRect(4 + x * m, 4 + y * m, m + .05, m + .05);
  let seed = 305;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const finder = (x0, y0) => {
    for (let y = 0; y < 7; y++) for (let x = 0; x < 7; x++) {
      const ring = Math.max(Math.abs(x - 3), Math.abs(y - 3));
      if (ring !== 2) at(x0 + x, y0 + y);
    }
  };
  const inFinder = (x, y) => (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!inFinder(x, y) && rnd() < .47) at(x, y);
  finder(0, 0); finder(n - 7, 0); finder(0, n - 7);
}
// Distinct silhouettes for the service, venue, mobile report, sales, archive, workshop and school.
const silhouettes = {
  "basket": "M4 13H21L25 26H94L82 63H33L36 72H83V80H30L15 21H4ZM31 34L36 55H45L42 34ZM49 34L51 55H61L63 34ZM70 34L68 55H76L83 34ZM32 90a7 7 0 1 0 14 0a7 7 0 1 0-14 0M68 90a7 7 0 1 0 14 0a7 7 0 1 0-14 0",
  "book": "M6 17Q26 10 46 23V84Q27 70 6 79ZM54 23Q74 10 94 17V79Q73 70 54 84ZM14 28Q26 25 39 33V40Q26 32 14 35ZM14 45Q26 42 39 50V57Q26 49 14 52ZM61 33Q74 25 86 28V35Q74 32 61 40ZM61 50Q74 42 86 45V52Q74 49 61 57Z",
  "people": "M29 27A14 14 0 1 0 57 27A14 14 0 1 0 29 27M7 79Q8 47 43 47Q54 47 61 51Q45 57 46 79ZM49 72A20 20 0 1 0 89 72A20 20 0 1 0 49 72M57 72A12 12 0 1 0 81 72A12 12 0 1 0 57 72M88 83L98 93L92 99L82 89Z",
  "spool": "M26 10H72C103 10 103 83 72 83H43C63 67 63 23 26 10ZM65 19Q86 46 65 74H72Q94 46 72 19ZM56 47A25 37 0 1 1 6 47A25 37 0 1 1 56 47M45 47A14 24 0 1 1 17 47A14 24 0 1 1 45 47M37 47A6 12 0 1 1 25 47A6 12 0 1 1 37 47M28 87H95V94H28Z",
  "carton": "M7 26L26 17L68 38L50 47ZM34 13L50 5L93 26L76 34ZM7 33L46 53V96L7 75ZM15 61L29 69V75L15 68ZM54 53L70 45V62L81 56V39L93 33V75L54 96Z",
  "citation": "M9 10H68V51Q51 56 51 77H9ZM19 21V28H58V21ZM19 35V42H48V35ZM19 49V56H42V49ZM56 71A17 17 0 1 0 90 71A17 17 0 1 0 56 71M63 71A10 10 0 1 0 83 71A10 10 0 1 0 63 71M89 80L99 91L93 97L83 86Z",
  "game": "M31 24Q16 21 12 38L4 69C0 86 13 92 25 78L36 65H64L75 78C87 92 100 86 96 69L88 38Q84 21 69 24L60 28H40ZM24 35H31V43H39V50H31V58H24V50H16V43H24ZM65 49a5 5 0 1 0 10 0a5 5 0 1 0-10 0M75 39a5 5 0 1 0 10 0a5 5 0 1 0-10 0",
  "castle": "M6 90V35L17 14L28 35V54H35V32L50 5L65 32V54H72V35L83 14L94 35V90H60V77A10 10 0 0 0 40 77V90ZM46 35V48H54V35ZM13 40V50H21V40ZM79 40V50H87V40Z",
  "mail": "M5 25Q5 20 10 20H90Q95 20 95 25V75Q95 80 90 80H10Q5 80 5 75ZM11 27L50 54L89 27H76L50 45L24 27ZM12 72L35 53L30 49L9 66ZM88 72L65 53L70 49L91 66Z",
  "sales": "M5 64H26V91H5ZM38 48H59V91H38ZM71 33H92V91H71ZM5 43L30 18L47 31L70 10H61V3H85V26H78V14L48 42L31 29L11 49Z",
  "rook": "M19 9H32V21H43V9H57V21H68V9H81V31L70 43V65L79 73V78H21V73L30 65V43L19 31ZM31 32V37H69V32ZM35 63V68H65V63ZM14 82H86V93H14Z",
  "thread": "M25 25C21 14 32 5 42 13L50 21L58 13C68 5 79 14 75 25L60 45L88 81L81 87L50 56L19 87L12 81L40 45ZM30 21a7 7 0 1 0 14 0a7 7 0 1 0-14 0M56 21a7 7 0 1 0 14 0a7 7 0 1 0-14 0M47 46a3 3 0 1 0 6 0a3 3 0 1 0-6 0",
  "academy": "M4 36L50 14L96 36L50 58ZM20 51L50 65L80 51V72Q50 94 20 72ZM87 44H93V66H87ZM90 64L97 83H83Z"
};
const GLYPHS = { knight: drawKnight, qr: drawQR };
for (const [key,path] of Object.entries(silhouettes)) {
  GLYPHS[key] = ctx => ctx.fill(new Path2D(path),'evenodd');
}


function sample(draw, n, edgeShare) {
  // 200 px хватает: точка всё равно разбрасывается внутри пикселя, а обход в 3,2 раза короче (на телефоне ×4
  // одна выборка 360 px стоила 65 мс и попадала на вступление первого экрана)
  const S = 200, k = S / 100;
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.fillStyle = '#fff';
  ctx.scale(k, k);
  draw(ctx);
  const px = ctx.getImageData(0, 0, S, S).data;
  const fill = [], edge = [];
  const on = (x, y) => x >= 0 && y >= 0 && x < S && y < S && px[(y * S + x) * 4 + 3] > 127;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    if (!on(x, y)) continue;
    const i = y * S + x;
    fill.push(i);
    if (!on(x - 1, y) || !on(x + 1, y) || !on(x, y - 1) || !on(x, y + 1)) edge.push(i);
  }
  const out = new Float32Array(n * 2);
  if (!fill.length) return out;
  for (let j = 0; j < n; j++) {
    const pool = edge.length && Math.random() < edgeShare ? edge : fill;
    const i = pool[(Math.random() * pool.length) | 0];
    out[j * 2] = (((i % S) + Math.random()) / S) * 2 - 1;
    out[j * 2 + 1] = 1 - (((i / S | 0) + Math.random()) / S) * 2;
  }
  return out;
}
// Те же исходные рисунки в небольших холстах каталога и в резервном 2D-режиме.
const drawings = {ab:drawAB, jersey:drawJersey, chat:drawChat, wall:drawWall,
  browser:drawBrowser, loupe:drawLoupe, net:drawNet, ask:drawAsk, ...GLYPHS};
export const shapeNames = Object.keys(drawings);
export function sampleShape(name, count) {
  return sample(drawings[name] || drawAB, count, name === 'qr' ? .18 : .36);
}
function dust(n, aspect) {
  const out = new Float32Array(n * 2), w = aspect + .15;
  for (let j = 0; j < n; j++) { out[j * 2] = (Math.random() * 2 - 1) * w; out[j * 2 + 1] = (Math.random() * 2 - 1) * 1.12; }
  return out;
}

function compile(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src); gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
  return s;
}
const hex = (v) => { const n = parseInt(v.replace('#', ''), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };

/**
 * @param {HTMLCanvasElement} canvas
 * @param {{count:number, layout:(aspect:number)=>{anchors:number[][], alphas:number[], size:number}}} opts
 * @returns {Promise<null | {set:Function, zones:Function, resize:Function}>}
 */
export async function createGL(canvas, { count, layout }) {
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' });
  if (!gl) return null;
  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);

  const U = {};
  ['uFrom', 'uTo', 'uMix', 'uTime', 'uAspect', 'uSize', 'uDpr', 'uMouseOn', 'uAnchor', 'uAlpha', 'uMouse', 'uPulse', 'uColA', 'uColB',
    'uZone', 'uZoneN', 'uPaperA', 'uPaperB', 'uPaperK', 'uEdge', 'uShift', 'uShiftAB', 'uGlow', 'uFocus', 'uFocusMix']
    .forEach((n) => { U[n] = gl.getUniformLocation(prog, n); });

  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const buf = (name, data, size) => {
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, name);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
    return b;
  };
  let aspect = innerWidth / (canvas.clientHeight || innerHeight);
  const dustBuf = buf('aP1', dust(count, aspect), 2);
  // Формы выбираются по одной в свободное время между кадрами: девять выборок 360×360 подряд —
  // заметная заминка, если человек в этот миг листает страницу.
  const idle = () => new Promise((r) => ('requestIdleCallback' in window ? requestIdleCallback(() => r(), { timeout: 150 }) : setTimeout(r, 16)));
  // выборки фигур глав запоминаем: знаки «Индекса работ» (футболка, чат, панели, сайт, лупа) — те же самые
  const lib = {};
  for (const [name, draw, edge, key] of [['aP0', drawAB, .45], ['aP2', drawJersey, .4, 'jersey'], ['aP3', drawChat, .4, 'chat'],
    ['aP4', drawWall, .25, 'wall'], ['aP5', drawBrowser, .35, 'browser'], ['aP6', drawLoupe, .35, 'loupe'], ['aP7', drawNet, .3], ['aP8', drawAsk, .45]]) {
    const pts = sample(draw, count, edge);
    if (key) lib[key] = pts;
    buf(name, pts, 2);
    await idle();
  }
  const slots = [buf('aP9', lib.loupe, 2), buf('aP10', lib.loupe, 2)];
  // новые знаки (конь, QR, зёрна) — в свободное время после старта: нужны только на компьютере, у индекса
  const glyphOf = (key) => {
    if (!lib[key] && GLYPHS[key]) lib[key] = sample(GLYPHS[key], count, .35);
    return lib[key] || lib.browser;
  };
  if (matchMedia('(pointer: fine)').matches) {
    (async () => { for (const key of ['game','knight','castle']) { await idle(); glyphOf(key); } })();
  }
  const r = new Float32Array(count * 4);
  for (let i = 0; i < r.length; i++) r[i] = Math.random();
  buf('aR', r, 4);

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  const state = { focus: 0, focusT: 0, fmix: 0, fmixT: 0, glyph: 'loupe', pending: null, busy: false, from: 0, to: 0, mix: 0, mx: 9, my: 9, tx: 9, ty: 9, px: 9, py: 9, pulse: 0, running: false, raf: 0, t0: performance.now(), shift: 0, shiftAB: 0, sy: scrollY };
  let dpr = 1, vw = 0, vh = innerHeight, L = null;
  // опоры фигур: из раскладки, а слотам фокуса (9, 10) home.js даёт место под кадром «Индекса работ»
  const pinned = {};
  const putAnchors = () => gl.uniform3fv(U.uAnchor, L.anchors.map((a, i) => pinned[i] || a).flat());

  function resize(force = false) {
    // Холст стоит на 100lvh (home.css): на телефоне адресная строка меняет innerHeight при каждой прокрутке,
    // а холст — нет. Пересоздавать буфер и сдвигать фигуры незачем: это и давало рывки.
    const w = innerWidth, h = canvas.clientHeight || innerHeight;
    const d = Math.min(devicePixelRatio || 1, 1.5);
    if (force !== true && w === vw && h === vh && d === dpr) return;
    vw = w; vh = h; dpr = d;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    const a = w / h;
    if (Math.abs(a - aspect) > .2) {   // пыль должна покрывать новую ширину экрана
      gl.bindBuffer(gl.ARRAY_BUFFER, dustBuf);
      gl.bufferData(gl.ARRAY_BUFFER, dust(count, a), gl.STATIC_DRAW);
    }
    aspect = a;
    L = layout(aspect);
    putAnchors();
    gl.uniform1fv(U.uAlpha, L.alphas);
    gl.uniform1f(U.uSize, L.size);
    gl.uniform1f(U.uAspect, aspect);
    gl.uniform1f(U.uDpr, dpr);
  }
  function theme() {
    const cs = getComputedStyle(document.documentElement);
    gl.uniform1f(U.uGlow, document.documentElement.dataset.theme === 'light' ? 1 : 0.3);
    gl.uniform3fv(U.uColA, hex(cs.getPropertyValue('--fg').trim() || '#F0FFF9'));
    gl.uniform3fv(U.uColB, hex(cs.getPropertyValue('--accent').trim() || '#D6FA61'));
    // цвета бумаги — с настоящей бежевой главы: светлая тема переопределяет их в tokens.css
    const paper = document.querySelector('.tone-paper');
    const ps = paper ? getComputedStyle(paper) : cs;
    gl.uniform3fv(U.uPaperA, hex(ps.getPropertyValue('--fg').trim() || '#092F32'));
    gl.uniform3fv(U.uPaperB, hex(ps.getPropertyValue('--accent').trim() || '#005D56'));
    gl.uniform1f(U.uPaperK, parseFloat(ps.getPropertyValue('--gl-paper-k')) || 1);
  }
  // бежевые главы в координатах документа: [верх, высота, ширина листа 0…1]; в кадре переводим их в координаты экрана.
  // Ширина нужна на входе и уходе главы: лист тогда сужен до карточки, и в боковых зазорах — чёрный фон.
  let zones = [];
  const zbuf = new Float32Array(ZONES * 3);
  function putZones() {
    const n = Math.min(zones.length, ZONES);
    for (let k = 0; k < n; k++) {
      const top = zones[k][0] - state.sy;   // прокрутку передаёт home.js: чтение scrollY в кадре пересчитывало бы стили
      zbuf[k * 3] = 1 - top / vh * 2;
      zbuf[k * 3 + 1] = 1 - (top + zones[k][1]) / vh * 2;
      zbuf[k * 3 + 2] = zones[k][2] ?? 1;
    }
    gl.uniform3fv(U.uZone, zbuf);
    gl.uniform1i(U.uZoneN, n);
  }
  let held=false, clock=0;
  function frame(now) {
    state.raf = requestAnimationFrame(frame);
    // затухания — по времени, а не по кадрам: на экране 144 Гц они иначе шли в 2,4 раза быстрее, чем на 60 Гц
    const k = Math.min(4, (now - (state.last || now)) / 16.667) || 1;
    state.last = now;
    const ease = 1 - (1 - .08) ** k;
    state.mx += (state.tx - state.mx) * ease;
    state.my += (state.ty - state.my) * ease;
    if (!held) clock+=k/60;
    gl.uniform1f(U.uTime, clock);
    gl.uniform1f(U.uFrom, state.from);
    gl.uniform1f(U.uTo, state.to);
    gl.uniform1f(U.uMix, state.mix);
    gl.uniform2f(U.uMouse, state.mx, state.my);
    // фокус «Индекса работ»: облако уходит в знак и возвращается; смена знака доводится до конца, потом следующий
    state.focus += (state.focusT - state.focus) * (1 - .93 ** k);
    state.fmix += (state.fmixT - state.fmix) * (1 - .9 ** k);
    if (state.busy && Math.abs(state.fmixT - state.fmix) < .01) {
      state.fmix = state.fmixT; state.busy = false;
      if (state.pending) { const p = state.pending; state.pending = null; glyph(p); }
    }
    gl.uniform1f(U.uFocus, state.focus);
    gl.uniform1f(U.uFocusMix, state.fmix);
    state.pulse *= .94 ** k;
    gl.uniform3f(U.uPulse, state.px, state.py, state.pulse);
    putZones();
    gl.uniform1f(U.uShift, state.shift);
    gl.uniform1f(U.uShiftAB, state.shiftAB);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, count);
  }
  /** Знак наведённой работы: пишется в скрытый слот, затем облако перетекает в него. Пока идёт переход,
      новый знак ждёт своей очереди (иначе точки прыгали бы посреди перелёта). */
  function glyph(key) {
    if (!key || key === state.glyph) { state.pending = null; return; }
    if (state.busy) { state.pending = key; return; }
    const hidden = state.focus < .02 && state.focusT === 0;   // облако не в знаке — переписываем видимый слот сразу
    const slot = hidden ? (state.fmixT > .5 ? 1 : 0) : (state.fmixT > .5 ? 0 : 1);
    gl.bindBuffer(gl.ARRAY_BUFFER, slots[slot]);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, glyphOf(key));
    state.glyph = key;
    if (!hidden) { state.fmixT = slot; state.busy = true; }
  }

  const start = () => { if (!state.running) { state.running = true; state.raf = requestAnimationFrame(frame); } };
  const stop = () => { state.running = false; cancelAnimationFrame(state.raf); };

  resize(); theme();
  const fine = matchMedia('(pointer: fine)').matches;
  gl.uniform1f(U.uMouseOn, fine ? 1 : 0);
  gl.uniform1f(U.uEdge, fine ? 0.004 : 0.03);
  addEventListener('resize', resize, { passive: true });
  addEventListener('themechange', theme);
  addEventListener('pointermove', (e) => {
    if (e.target.closest?.('button,a,input,select')) {
      state.tx = state.ty = state.mx = state.my = 9;
      return;
    }
    state.tx = (e.clientX / innerWidth * 2 - 1) * aspect;
    state.ty = 1 - e.clientY / vh * 2;
  }, { passive: true });
  const pulse = (e) => {
    if (e.target.closest?.('button,a,input,select')) return;
    state.px = (e.clientX / innerWidth * 2 - 1) * aspect;
    state.py = 1 - e.clientY / vh * 2;
    state.pulse = 1;
  };
  // волна — от нажатия мыши; на тач-экране pointerdown приходит в начале каждого жеста прокрутки,
  // и облако вздрагивало от любого касания, поэтому там волна только от тапа (click)
  addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') pulse(e); }, { passive: true });
  if (!fine) addEventListener('click', pulse, { passive: true });
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const sync = () => document.hidden || preference.matches || canvas.hasAttribute('data-idle') || document.documentElement.hasAttribute('data-orbit-cover') ? stop() : start();
  addEventListener('orbit-cover', sync);
  // A click on the scene switch should not repel the letters as they assemble.
  addEventListener('orbit-scene', () => {
    state.tx = state.ty = state.mx = state.my = 9;
    state.pulse = 0;
  });
  document.addEventListener('visibilitychange', sync);
  preference.addEventListener('change', sync);
  sync();

  return {
    /** Фаза между двумя формами: from/to — номера форм, mix — 0…1. */
    set(from, to, mix) { state.from = from; state.to = to; state.mix = mix; },
    /** Бежевые главы: [[верх в документе, высота, ширина листа 0…1], …] — частицы над ними печатаются чернилами.
        Массив читается в каждом кадре, поэтому вызывающий код меняет ширину прямо в нём. */
    zones(list) { zones = list; },
    /** Текущая прокрутка (из обработчика ScrollTrigger) и сдвиг фигур бежевых глав в координатах экрана. */
    scroll(y) { state.sy = y; },
    shift(v, ab = 0) { state.shift = v; state.shiftAB = ab; },
    /** «Индекс работ»: 1 — облако собирается в знак работы, 0 — возвращается к фазе прокрутки. */
    focus(v) { state.focusT = v; },
    hold(value){held=value},
    glyph,
    /** Место знака в координатах холста: x, y (−1…1 по высоте) и полуразмер z — для слотов 9 и 10. */
    place(x, y, z) { pinned[9] = pinned[10] = [x, y, z]; if (L) putAnchors(); },
    resize,
  };
}

// The last illustration is the same drawing as the opening sketch, seen in depth.
const still = matchMedia('(prefers-reduced-motion: reduce)');
const host = document.querySelector('[data-sketch],.page-out');
const clamp = x => Math.max(0, Math.min(1, x));
const { PI, sin, cos } = Math;

function installSketch(host, shape, sample) {
  const panel = document.createElement('canvas');
  panel.className = 'etching';
  panel.setAttribute('aria-hidden', 'true');
  const g = panel.getContext('2d');
  if (!g) return;
  host.append(panel);
  const n = innerWidth < 600 ? 1550 : 2800;
  const pts = sample(shape, n);
  const cloud = Array.from({length:n}, (_, i) => {
    const x = pts[2*i], y = -pts[2*i+1];
    const a = i * 2.399963, depth = sin(i * 42.581);
    return {x, y, depth, a, fromX:cos(a)*(1.3+.21*depth), fromY:sin(2*a)*.69-.2*cos(a),
      delay:.18*(x+1)+.09*(depth+1)};
  });
  let raf = 0, visible = false, started = 0, drawn = false;
  let pulse = -10000, px = 0, py = 0, r = 1, ink, blue, mid;
  function paint(time) {
    raf = 0;
    if (!visible || document.hidden) return;
    if (!started) started = time;
    const t = still.matches || drawn ? 1 : clamp((time-started)/1640);
    const v = still.matches ? 1 : clamp((time-pulse)/1100);
    const w = panel.width, h = panel.height;
    const tilt = .72 * (1-t)**3;
    g.setTransform(1,0,0,1,0,0);
    g.clearRect(0,0,w,h);
    g.translate(w/2,h/2);
    // Fine projected strands come to rest around the object.
    g.lineWidth = Math.max(.85,r*.005);
    for(let i=0;i<15;i++){
      const u = i/14, a = u*PI*.58 + t*.75;
      g.beginPath();
      for (let k=0;k<=128;k++) {
        const f = k*PI/64;
        const x = cos(f)*(1.42+.18*cos(a)) + .07*sin(3*f+a);
        const y = sin(f)*(.67+.25*u) + cos(f)*(.39-.65*u) + .11*cos(3*f+a);
        g.lineTo(r*x, r*y);
      }
      g.globalAlpha = .12+.28*u;
      g.strokeStyle = i%4 ? mid : blue;
      g.stroke();
      if (!(i%5)) {
        const f = 2*PI*t+u*PI*1.6;
        g.beginPath();
        g.arc(r*(cos(f)*(1.42+.18*cos(a))+.07*sin(3*f+a)),
          r*(sin(f)*(.67+.25*u)+cos(f)*(.39-.65*u)+.11*cos(3*f+a)), r*.022,0,2*PI);
        g.globalAlpha = .89;
        g.fillStyle = blue;
        g.fill();
      }
    }
    const size = Math.max(1.45,r*(n<2000 ? .025 : .021));
    for (const p of cloud) {
      const q = 1-(1-clamp((t-p.delay)/.46))**3;
      let x = p.fromX+(p.x-p.fromX)*q, y = p.fromY+(p.y-p.fromY)*q;
      const z = .08*p.depth;
      x = x*cos(tilt) + z*sin(tilt) + .22*(1-q)*sin(7*t+p.a);
      y += .18*(1-q)*cos(8*t+p.a);
      const d = v<1 ? Math.hypot(x-px,y-py)-v*2.7 : 10;
      const wave = Math.max(0,1-Math.abs(d)*4.3)*(1-v);
      const sweep = Math.max(wave, 1-Math.abs((x+1.4)-t*3)*4);
      const s = size*(.88+.23*p.depth+.62*sweep);
      g.globalAlpha = (.25+.73*q)*(.88+.12*p.depth);
      g.fillStyle = sweep>.12 || p.depth>.69 ? ink : p.depth<-.58 ? mid : blue;
      g.fillRect(r*(x+wave*.08*p.depth)-s/2,r*(y+wave*.13*sin(p.a))-s/2,s,s);
    }
    if (t===1) drawn = true;
    if (t<1 || v<1) schedule();
  }
  function schedule() {
    if (!raf && visible && !document.hidden) raf = requestAnimationFrame(paint);
  }
  function sync() {
    const dpr = Math.min(2,devicePixelRatio || 1);
    panel.width = Math.round(panel.clientWidth*dpr);
    panel.height = Math.round(panel.clientHeight*dpr);
    r = Math.min(panel.width/3.5,panel.height/2.3);
    const tokens = getComputedStyle(panel);
    [ink,blue,mid] = ['--fg','--sea','--metal'].map(k=>tokens.getPropertyValue(k).trim());
    schedule();
  }
  function ripple(x,y) {
    if(still.matches || !drawn) return;
    px=x;py=y;pulse=performance.now();schedule();
  }
  panel.addEventListener('pointerenter', e=>{
    const b = panel.getBoundingClientRect();
    ripple((e.clientX-b.left-b.width/2)*panel.width/b.width/r,
           (e.clientY-b.top-b.height/2)*panel.height/b.height/r);
  });
  host.addEventListener('focusin',()=>ripple(-.6,.4));
  new ResizeObserver(sync).observe(panel);
  new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    if (visible) sync();
  }).observe(panel);
  still.addEventListener('change',schedule);
  document.addEventListener('visibilitychange',schedule);
}

if(host) {
  const shape = host.dataset.sketch || (document.querySelector('.catalog')?'jersey':
    document.querySelector('.playground')?'knight':'net');
  import('./gl.js?v=12').then(({sampleShape})=>installSketch(host,shape,sampleShape));
}

// A single plotter pass per new frame. Never dim a working control or a caption.
const frames = document.querySelectorAll('.module-art, .frag-win, .latest-shot, .visit-screen, .catalog-cover, .finish-view, .offer-preview, .reel-stage');
const passes = new WeakMap();
function expose(el) {
  if (still.matches || !el.offsetWidth) return;
  if (getComputedStyle(el).position === 'static') el.classList.add('print-anchor');
  passes.get(el)?.remove();
  const pass = document.createElement('i');
  pass.className = 'print-pass';
  pass.ariaHidden = 'true';
  passes.set(el,pass);
  el.append(pass);
  const wipe = pass.animate([
    {transform:'translateX(-104%)',opacity:0},
    {opacity:.78,offset:.21},
    {opacity:.66,offset:.66},
    {transform:'translateX(104%)',opacity:0}
  ],{duration:940,easing:'cubic-bezier(.27,.58,.38,.99)'});
  wipe.oncancel = wipe.onfinish = () => pass.remove();
}

function trace(heading, seed) {
  const ns = 'http://www.w3.org/2000/svg';
  const lines = document.createElementNS(ns,'svg');
  lines.setAttribute('viewBox','0 0 124 32');
  lines.setAttribute('aria-hidden','true');
  lines.classList.add('ink-wave');
  for(let i=0;i<9;i++){
    const path = document.createElementNS(ns,'path');
    let d='M1 16';
    for(let k=1;k<=60;k++){
      const u=k/60;
      const angle = (2.4+seed%5*.28)*PI*u + i*.27;
      const y=16+sin(PI*u)**1.4 * (12.7*sin(angle)+2.5*cos(angle*2.35));
      d+=' L'+(1+u*122).toFixed(1)+' '+y.toFixed(1);
    }
    path.setAttribute('d',d);
    path.setAttribute('pathLength','1');
    path.style.setProperty('--delay',i*44+'ms');
    path.setAttribute('opacity',String(.32+.08*i));
    lines.append(path);
  }
  heading.append(lines);
}

if ('IntersectionObserver' in window && Element.prototype.animate) {
  const shots = new IntersectionObserver(items=>{
    for(const entry of items) if(entry.isIntersecting) {
      expose(entry.target);
      if(!entry.target.matches('.visit-screen,.latest-shot,.offer-preview')) shots.unobserve(entry.target);
    }
  },{threshold:.18});
  frames.forEach(el=>shots.observe(el));
  const offer = document.querySelector('.offer-preview');
  offer?.querySelector('img')?.addEventListener('load',()=>expose(offer));
  const items = document.querySelectorAll('.case-body .c-kicker, .catalog-head, .routes-copy, .playground .page-intro, .offer .page-intro');
  const seed = [...(host?.dataset.sketch || location.pathname)].reduce((a,c)=>a+c.charCodeAt(0),0);
  for (const el of items) {
    trace(el,seed);
    const wave=el.lastElementChild;
    const pen = new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting) return;
      wave.classList.add('ink-in');
      pen.disconnect();
    });
    pen.observe(wave);
  }
  still.addEventListener('change',()=>{
    if(still.matches) for(const pass of document.querySelectorAll('.print-pass')) pass.remove();
  });
}

import { sampleShape } from './gl.js?v=12';

// A small 2D projection of the same drawings used by the full-screen WebGL scene.
// No animation loop when settled. A new selection starts at the current coordinates.
export function mountParticles(canvas) {
  const ctx = canvas?.getContext('2d');
  if (!ctx) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const large = canvas.matches('.signature-fallback,.case-glyph');
  const count = large ? 5400 : 1250;
  const shapes = new Map();
  const seed = Float32Array.from({length:count}, () => Math.random());
  const current = new Float32Array(count * 2);
  const from = current.slice();
  let w, h, frame = 0, start, target, visible = false, wash, accent, name;
  function paint(now) {
    frame = 0;
    if (!w || !h || !target || !visible || document.hidden) return;
    const t = motion.matches || navigator.connection?.saveData ? 1 : Math.min(1, (now-start)/820);
    const monogram = name === 'ab' && large;
    const scale = monogram ? Math.min(h*.545,w*.41) : Math.min(h*.44,w*.45);
    const radius = Math.max(.68, Math.min(1.43, scale / (large ? 158 : 62)));
    ctx.clearRect(0,0,w,h);
    for (let group=0; group<2; group++) {
      ctx.fillStyle = group ? accent : wash;
      ctx.globalAlpha = group ? .94 : .86;
      ctx.beginPath();
      for (let k=group; k<count; k+=2) {
        const i = k*2;
        const p = Math.min(1, Math.max(0, (t-seed[k]*.22)/.78));
        const f = p*p*(3-2*p);
        const bend = Math.sin(Math.PI*f)*(seed[k]-.5)*.54;
        const dx = target[i]-from[i], dy = target[i+1]-from[i+1];
        const x = current[i] = from[i]+f*dx+dy*bend;
        const y = current[i+1] = from[i+1]+f*dy-dx*bend;
        const r = radius*(.48+seed[k]*.71);
        ctx.moveTo(w/2+x*scale+r,h/2-y*scale);
        ctx.arc(w/2+x*scale,h/2-y*scale,r,0,Math.PI*2);
      }
      ctx.fill();
    }
    if (t<1) frame = requestAnimationFrame(paint);
  }
  function refresh() {
    const cs = getComputedStyle(canvas);
    const ink = cs.getPropertyValue('--fg').trim();
    accent = cs.getPropertyValue('--accent').trim();
    w = canvas.clientWidth; h = canvas.clientHeight;
    const dpr = Math.min(devicePixelRatio,2);
    canvas.width = Math.round(w*dpr); canvas.height = Math.round(h*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    wash = ctx.createLinearGradient(w*.22,h*.29,w*.78,h*.71);
    wash.addColorStop(0,ink);
    wash.addColorStop(.38,ink);
    wash.addColorStop(1,accent);
    if (!frame) frame = requestAnimationFrame(paint);
  }
  function select() {
    if (!visible || document.hidden || !canvas.clientWidth) return;
    const next = canvas.dataset.shape || 'ab';
    if (name !== next) {
      if (!shapes.has(next)) shapes.set(next, sampleShape(next,count));
      from.set(current);
      if (!name) for (let i=0;i<from.length;i++) from[i] = (Math.random()-.5)*2.5;
      name = next;
      target = shapes.get(name);
      start = performance.now();
    }
    refresh();
  }
  new IntersectionObserver(([entry]) => {visible=entry.isIntersecting;select()}).observe(canvas);
  new ResizeObserver(refresh).observe(canvas);
  new MutationObserver(select).observe(canvas,{attributes:true,attributeFilter:['data-shape']});
  addEventListener('themechange', refresh);
  document.addEventListener('visibilitychange',select);
  motion.addEventListener('change',refresh);
  document.fonts.ready.then(() => {
    if (name === 'ab') { shapes.delete(name); name = null; select(); }
  });
}

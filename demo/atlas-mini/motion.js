// Visual feedback only. The storefront owns all navigation and cart updates.
(() => {
  const modal = document.getElementById('sheet');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!modal || !Element.prototype.animate) return;

  const active = new Set();
  const visible = box => box.width && box.height && box.bottom > 0 && box.top < innerHeight;
  const easeOut = 'cubic-bezier(.2,.8,.2,1)';
  let origin;

  // The storefront may redraw the whole view after a category or favourite
  // changes. Keep the banner still unless the featured photograph changed.
  const root = document.getElementById('root');
  let banner;
  const updateBanner = () => {
    const hero = root.querySelector('.hero');
    const src = hero?.querySelector('.heroImage img')?.src;
    if (src && src !== banner && !reduced.matches) hero.classList.add('reveal');
    banner = src;
  };
  new MutationObserver(updateBanner).observe(root, {childList:true});
  updateBanner();

  function play(el, frames, duration, done, easing = easeOut) {
    const motion = el.animate(frames, { duration, easing });
    active.add(motion);
    const finish = () => {
      active.delete(motion);
      done?.();
    };
    motion.finished.then(finish, finish);
  }
  function cancel() {
    active.forEach(m => m.cancel());
  }
  reduced.addEventListener?.('change', cancel);
  window.addEventListener('resize', cancel);
  document.addEventListener('visibilitychange', cancel);

  // Match object-fit:cover at both ends. One uniform scale keeps round objects
  // round even when the tile and the detail image have different proportions.
  function crop(img, box, radius, source = img) {
    const [x,y] = getComputedStyle(img).objectPosition.split(' ').map(v => parseFloat(v)/100);
    const scale = Math.max(box.width/source.naturalWidth, box.height/source.naturalHeight);
    const width = source.naturalWidth*scale, height = source.naturalHeight*scale;
    const left = (width-box.width)*x, top = (height-box.height)*y;
    const inset = [top/height, (width-box.width-left)/width, (height-box.height-top)/height, left/width];
    return {
      transform: `translate(${box.left-left}px,${box.top-top}px) scale(${scale})`,
      clipPath: `inset(${inset.map(v => v*100+'%').join(' ')} round ${radius/scale}px ${radius/scale}px ${source === img ? radius/scale : 0}px ${source === img ? radius/scale : 0}px)`
    };
  }
  function openPhoto({ img, box, radius }, target) {
    if (img.src !== target.src) return;
    const photo = document.createElement('img');
    photo.alt = '';
    photo.src = img.src;
    photo.className = 'movingPhoto';
    const from = crop(img, box, radius);
    const to = crop(target, target.getBoundingClientRect(), parseFloat(getComputedStyle(modal).borderTopLeftRadius) || 0, img);
    modal.append(photo);
    play(target, [{opacity:0},{opacity:0}], 300);
    play(photo, [from, to], 300, () => photo.remove());
  }
  function toCart({ img, box }) {
    const cart = [...document.querySelectorAll('nav [data-id="cart"]')].find(el => visible(el.getBoundingClientRect()));
    if (!cart) return;
    const icon = cart.querySelector('svg') || cart;
    const end = icon.getBoundingClientRect();
    const photo = document.createElement('img');
    photo.alt = '';
    photo.className = 'movingPhoto bagPhoto';
    photo.src = img.src;
    const x = box.left + box.width/2 - 32, y = box.top + box.height/2 - 32;
    const dx = end.left + end.width/2 - 32 - x, dy = end.top + end.height/2 - 32 - y;
    document.body.append(photo);
    play(photo, [
      {transform:`translate(${x}px,${y}px) scale(1.15)`},
      {transform:`translate(${x+dx*.42}px,${y+dy*.28-24}px) scale(.85)`, offset:.4},
      {transform:`translate(${x+dx}px,${y+dy}px) scale(.18)`}
    ], 355, () => photo.remove(), 'cubic-bezier(.35,.03,.35,1)');
    play(cart.querySelector('b') || icon, [
      {transform:'scale(1)',offset:.6},{transform:'scale(1.28)',offset:.79},{transform:'scale(1)'}
    ], 480);
  }
  document.addEventListener('click', event => {
    origin = null;
    if (reduced.matches) return;
    const btn = event.target.closest('[data-x]');
    if (!btn) return;
    cancel();
    if (!['product','feature','add'].includes(btn.dataset.x)) return;
    const img = btn.closest('.card,.product,.hero,.shopRow')?.querySelector('img');
    if (!img?.naturalWidth) return;
    const box = img.getBoundingClientRect();
    if (!visible(box)) return;
    const radius = parseFloat(getComputedStyle(img.parentElement).borderRadius) || 0;
    origin = {img, box, radius, count:document.querySelector('nav [data-id="cart"] b')?.textContent};
  }, true);

  // Registered after app.js. Only animate an observed change, never a failed
  // add or an option picker. No timers hold up input or the underlying action.
  document.addEventListener('click', () => {
    const start = origin;
    origin = null;
    if (!start || reduced.matches) return;
    const detail = modal.querySelector('.detail');
    if (modal.open && detail && start.img !== detail) openPhoto(start,detail);
    else if (!modal.open && document.querySelector('nav [data-id="cart"] b')?.textContent !== start.count) toCart(start);
  });
})();

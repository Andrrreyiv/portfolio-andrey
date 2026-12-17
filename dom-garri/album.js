(() => {
 'use strict';
 const book=document.querySelector('#dg-viewer'),photos=Array.from(document.querySelectorAll('.dg-print'));
 if(!book||!photos.length)return;
 let index=0,from=0;
 const stage=book.querySelector('.dg-focus'), caption=book.querySelector('#dg-caption');
 function flip(n) {
  index=(n+photos.length)%photos.length;
  const src=photos[index], image=src.querySelector('img').cloneNode();
  image.loading='eager';
  stage.replaceChildren(image);
  caption.textContent=src.querySelector('span').textContent+' · '+(index+1)+' / '+photos.length
 }
 photos.forEach((p,i)=>p.addEventListener('click',()=>{flip(i);book.showModal()}));
 book.querySelector('.dg-close').onclick=()=>book.close();
 book.querySelector('.dg-ribbon button').onclick=()=>flip(index-1);
 book.querySelector('.dg-ribbon button:last-child').onclick=()=>flip(index+1);
 book.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();flip(index+(e.key==='ArrowRight'?1:-1))}
 });
 book.addEventListener('click',e=>{if(e.target===book)book.close()});
 stage.addEventListener('touchstart',e=>{from=e.touches[0].clientX},{passive:true});
 stage.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-from;if(Math.abs(dx)>50)flip(index+(dx<0?1:-1))},{passive:true});
})();

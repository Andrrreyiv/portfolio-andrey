// События остаются в памяти страницы. Никаких внешних скриптов, cookies и содержимого форм.
const layer = window.dataLayer ||= [];
const slug = location.pathname.match(/\/cases\/([\w-]+)\//)?.[1];
const source = slug || (location.pathname.match(/\/(cases|demo|services)\//)?.[1] ?? 'home');
const track = (event, details={}) => layer.push({event, portfolio_page:source, ...details});
track('portfolio_visit');
if (slug) track('portfolio_case_view');
document.addEventListener('click', event => {
  const link=event.target.closest('a[href]');
  if (!link || link.hasAttribute('data-film') || link.getAttribute('role')==='tab') return;
  const channel=link.hostname==='t.me'?'telegram':link.protocol==='mailto:'?'email':link.protocol==='tel:'?'phone':null;
  if (channel) track('portfolio_contact_click',{channel});
  const project = link.origin===location.origin && link.pathname.match(/\/cases\/([\w-]+)\//)?.[1];
  if(project) track('portfolio_case_click',{project});
}, {capture:true});
document.addEventListener('playing', event => {
  const movie=event.target;
  if (movie.matches('dialog.film video') && movie.currentSrc!==movie.dataset.counted) {
    movie.dataset.counted=movie.currentSrc;
    track('portfolio_demo_play',{clip:movie.currentSrc.split('/').pop().split('.')[0]});
  }
}, {capture:true});

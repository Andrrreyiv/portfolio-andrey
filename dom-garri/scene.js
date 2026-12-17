/* One canvas for atmospheric light. All coordinates refer to the uncut landscape. */

(()=>{

'use strict';

const q=s=>document.querySelector(s), hero=q('.hero'),sky=q('#sky'), ctx=sky.getContext('2d'),

      img=q('#castle'), post=q('#letter'), pause=q('#motion'), root=document.documentElement;

const reduce=matchMedia('(prefers-reduced-motion: reduce)');

let still=reduce.matches, visible=true, suspended=false, w,h,iw,ih,ix,iy,ex,ey,small,dpr;

let letterWidth=0,t=0,last=0,departure=0,frameId=0,p={x:0,y:0,dx:0,dy:0}, trail=[], burst=[];

const {PI,sin,cos,pow,min,max,random:r}=Math, range=(a,b)=>a+r()*(b-a),clamp=x=>max(0,min(1,x));

function bloom(stops) {

 const c=document.createElement('canvas');c.width=c.height=128;

 const b=c.getContext('2d'),g=b.createRadialGradient(64,64,0,64,64,64);

 stops.forEach(([s,v])=>g.addColorStop(s,v));b.fillStyle=g;b.fillRect(0,0,128,128);return c;

}

const light=bloom([[0,'#fffae7'],[.065,'#fff7c0'],[.15,'#ffce5cbd'],[.37,'#ff922f45'],[1,'#ff700000']]),

 moon=bloom([[0,'#c7e9ffc7'],[.25,'#9cdcff68'],[1,'#92c4ff00']]),

 fog=bloom([[0,'#92d1df8c'],[1,'#55859900']]);

const dust=Array.from({length:190},()=>[r(),r(),r(),r(),r()]),

 stars=Array.from({length:155},()=>[r(),r()*.46,r(),r()]),

 glimmers=Array.from({length:105},()=>[range(.838,.99),[.565,.60,.684,.696,.717,.765,.8,.814,.85,.872,.908][Math.floor(r()*11)]+range(-.014,.014),r(),r()]),

 clouds=Array.from({length:34},()=>[range(.0,1.08),range(.59,.84),r(),r()]),

 lamps=[[.737,.27],[.669,.33],[.786,.414],[.689,.46],[.714,.467],[.565,.517],[.581,.454],[.508,.526],[.64,.52],[.752,.609],[.77,.68],[.814,.733],[.867,.524],[.972,.45]];

function point(x,y,s,a,b=light) {

 if(a<=0||x < -s || x>w+s || y< -s||y>h+s)return;

 ctx.globalAlpha=min(1,a);ctx.drawImage(b,x-s,y-s,2*s,2*s)

}

function star(x,y,z,a){

 point(x,y,z*1.6,a);

 ctx.globalAlpha=clamp(a);ctx.fillStyle='#ffefb6';ctx.beginPath();

 ctx.moveTo(x,y-z);ctx.lineTo(x+.11*z,y-.1*z);ctx.lineTo(x+.68*z,y);

 ctx.lineTo(x+.11*z,y+.1*z);ctx.lineTo(x,y+z);ctx.lineTo(x-.11*z,y+.1*z);

 ctx.lineTo(x-.68*z,y);ctx.lineTo(x-.11*z,y-.1*z);ctx.fill();

}

function measure(){

 let rect=hero.getBoundingClientRect(),ar=img.getBoundingClientRect(),b=post.getBoundingClientRect();

 letterWidth=post.offsetWidth;w=rect.width;h=rect.height;dpr=min(devicePixelRatio||1,w>1500?1.25:1.55);

 sky.width=Math.round(w*dpr);sky.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);

 const scale=max(ar.width/1672,ar.height/941),hold=parseFloat(getComputedStyle(img).objectPosition)/100;

 iw=1672*scale;ih=941*scale;iy=ar.top-rect.top;ix=ar.left-rect.left+(ar.width-iw)*hold;

 ex=b.left+b.width*.50-rect.left;ey=b.top+b.height*.50-rect.top;small=ex<w*.5;

 if(still) render()

}

function place(x,y){return [ix+x*iw,iy+y*ih]}

function atmosphere(){

 for(const [x,y,z,j] of stars){

  const u=x*w,v=y*h, phase=pow(.5+.5*cos(t*(.7+z)+j*145),7);

  const a=(.26+phase*.7)*clamp((.47-y)*8);

  if(z>.958)star(u,v,2.4+phase*4,a);else point(u,v,1.9+z*2.7,a,moon)

 }

 const lunar=place(.823,.263);

 point(...lunar,ih*.22,.19+.06*sin(t),moon);

 for(const [x,y,z,k] of clouds){

  const u=ix+iw*(x+.04*sin(.16*t+40*k)),v=iy+ih*(y+.012*sin(.22*t+z*38)),sw=iw*(.08+z*.10);

  if(u+sw<0||u-sw>w)continue;

  ctx.globalAlpha=(.038+k*.155)*(.65+.25*sin(t*.4+z*55));

  ctx.drawImage(fog,u-sw,v-ih*.063,sw*2,ih*.126)

 }

 for(const [x,y] of lamps)point(...place(x,y),ih*.055,.18+.12*sin(2*t+x*72)+.05*cos(t*4+y*74));

 if(!small)for(const [y,x,z,k] of glimmers){

   const u=ix+iw*(x+.004*sin(3*t+k*35)),v=iy+ih*(y+.002*cos(2*t+z*31));

   const a=pow((.5+.5*sin(t*(1.9+z*2)+k*75)),3);

   ctx.globalAlpha=clamp(.65*a*(1-y)*6);ctx.drawImage(light,u-12-14*z,v-2,24+28*z,4)

 }

 const n=small?85:dust.length;

 for(let i=0;i<n;i++){

   let [x,y,z,k,l]=dust[i];const v=h*((y+2-(t*(.014+.033*z))%1)%1),u=w*x+22*sin(t*(.3+k*.8)+l*55)+p.x*z*14;

   let a=(.38+.6*sin(1.7*t+k*61))*(z*.75+.18)*clamp(v/h*5)*clamp((1-v/h)*7);

   if(small&&v>h*.54)a*=.53;

   point(u,v,(3+z*z*9)*(small?.75:1),a);

 }

 for(let i=0;i<38;i++){

   let [x,y,z,k]=dust[i];let a=t*(.25+.46*z)+k*30,rad=letterWidth*(.54+x*.38);

   point(ex+cos(a)*rad,ey+sin(a)*rad*.39-cos(a)*rad*.22,3+6*z,(.4+.5*sin(t*2+y*32)))

 }

}

/* A wand stroke swept from the highest spire to the letter, followed by ballistic sparks. */

function fly(u){

 const [x0,y0]=place(.735,.055);

 const f=1-u,X=w*(small?.18:.098),Y=h*(small?.047:.079);

 return [x0*f+ex*u-X*sin(u*PI)*(.94+1.23*sin(u*PI*2)),y0*f+ey*u-Y*sin(2.8*u*PI)*sin(u*PI)]

}

function spell(){

 const s=(t+.25-departure)%12.8, u=min(s/3.15,1);if(s>4.5)return;

 const power=clamp((4.5-s)*1.5)*clamp(s*2.7),scale=small?.69:1;

 if(u>0){

  for(let j=0;j<3;j++){

   ctx.beginPath();

   for(let i=0;i<=84;i++){

    let b=i/84, [x,y]=fly(max(0,u-(1-b)*.34));

    ctx.lineTo(x+j*5*sin(9*b+t*2)*(1-b),y+j*10*(1-b)*cos(8*b+t*4))

   }

   ctx.lineWidth=j?.68:1.65;

   ctx.globalAlpha=power*(j?.24:.74);

   const from=fly(max(0,u-.34)),to=fly(u),g=ctx.createLinearGradient(...from,...to);

   g.addColorStop(0,'#ffbb5900');g.addColorStop(.76,'#ffc25288');g.addColorStop(1,'#ffffcd');ctx.strokeStyle=g;ctx.stroke()

  }

  for(const [x,y,z,k] of dust){

   let age=(u+z*15)%1,b=u-age*.42;

   if(b<0)continue;

   let [a,c]=fly(b);

   point(a+age*62*(x-.5)*scale,c+age*(y-.5)*61*scale+age*age*22,scale*(3+7*k),power*(1-age)*(.48+k))

  }

  star(...fly(u),scale*(17+4*cos(16*t)),power);

  point(...fly(u),54*scale,power*.85)

 }

}

/* A small flock banks across the moon. Each bird has two articulated wings. */

function flock(){

 const phase=t%16;

 if(still||phase>9.5)return;

 ctx.save();ctx.globalCompositeOperation='source-over';ctx.fillStyle='#061320';

 for(let i=0;i<7;i++){

  const u=(phase-i*.27)/7.6;if(u<0||u>1)continue;

  const z=1+.25*sin(5*i),x=.63+.43*u,y=.328-.14*u+.033*sin(i*3.4+u*5)-.048*sin(PI*u);

  const [a,b]=place(x,y),size=ih*(small?.011:.0087)*z;

  ctx.save();ctx.translate(a,b);ctx.rotate(-.24+.38*sin(u*6+i));ctx.scale(size,size);

  ctx.globalAlpha=.92*clamp(u*8)*clamp((1-u)*7);

  const beat=sin(t*(6.6+i*.28)+i*4.3)*(.64+.3*sin(u*14)),stretch=1-.28*Math.abs(beat);

  ctx.beginPath();

  ctx.moveTo(-.19,.07);ctx.quadraticCurveTo(-.44,-.38+beat*.6,-1.25*stretch,-.43+beat*.81);

  ctx.quadraticCurveTo(-.43,-.62+beat*.75,.04,-.11);

  ctx.quadraticCurveTo(.47,-.57+beat*.73,1.22*stretch,-.55+beat*.94);

  ctx.quadraticCurveTo(.52,-.35+beat*.63,.15,.06);

  ctx.lineTo(-.07,.2);ctx.lineTo(-.26,.24);ctx.closePath();ctx.fill();ctx.restore()

 }

 ctx.restore()

}


// Use the decoded lettering as the alpha mask. CSS mask URLs would download it a second time on cold visits.
const title=q('.cover h1 img'),surface=q('.cover .glint'),brush=surface.getContext('2d');
let lit=false,shone=-1,firstShine=-1;
function sheen(){
 if(!title.complete||!title.naturalWidth)return;
 if(firstShine<0)firstShine=t;
 const u=((t-firstShine)%12.8-1.05)/2.34;
 if(still||u<0||u>=1){
  if(lit){brush.clearRect(0,0,surface.width,surface.height);lit=false}
  return
 }
 if(t-shone<.024)return;
 shone=t;
 const width=min(960,title.naturalWidth),height=Math.round(width*title.naturalHeight/title.naturalWidth);
 if(surface.width!==width){surface.width=width;surface.height=height}
 const x=width*(-.41+1.82*(.5-.5*cos(PI*u)));
 brush.clearRect(0,0,width,height);
 brush.globalCompositeOperation='source-over';brush.drawImage(title,0,0,width,height);
 const g=brush.createLinearGradient(x-.15*width,0,x+.15*width,.09*width);
 for(const [k,v] of [[0,'#ffecac00'],[.28,'#ffda8544'],[.43,'#fffde5df'],[.5,'#fff2b577'],[.62,'#fff2b500'],[.75,'#fff2b54d'],[1,'#ffebb000']])g.addColorStop(k,v);
 brush.globalCompositeOperation='source-in';brush.fillStyle=g;brush.fillRect(0,0,width,height);
 lit=true;
}

function render(){
 sheen();

 ctx.clearRect(0,0,w,h);ctx.globalCompositeOperation='lighter';atmosphere();flock();

 if(!still&&(!hero.courier||t-departure>7.3))spell();

 if(hero.mail)hero.mail({ctx,t,still,w,h,small,ex,ey,pointer:p});

 if(hero.courier){

  ctx.save();ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;

  hero.courier({ctx,t:t-departure,still,w,h,small,ex,ey,lunar:place(.823,.263),pointer:p,point,star});

  ctx.restore()

 }

 for(const pt of trail){

  const a=(t-pt.b)/.77;

  if(a<1)point(pt.x+pt.vx*a,pt.y+pt.vy*a+28*a*a,pt.s*(1-a*.68),clamp(1-a))

 }

 for(const pt of burst){

   let a=(t-pt.b)/1.2;

   if(a<=1)star(pt.x+pt.vx*(1-pow(1-a,3)),pt.y+pt.vy*(1-pow(1-a,3))+a*a*46,pt.s*(1-a),.9*(1-a))

 }

 ctx.globalAlpha=1;

}

function tick(now){

 frameId=0;

 if(still||!visible||document.hidden||suspended)return;

 const delta=last?min(.06,(now-last)/1000):0;

 last=now;t+=delta;p.x+=(p.dx-p.x)*delta*4;p.y+=(p.dy-p.y)*delta*4;

 trail=trail.filter(pt=>pt.b>t-.8);burst=burst.filter(pt=>pt.b>t-1.21);

 render();frameId=requestAnimationFrame(tick)

}

function sync(){

 last=0;

 if(still||suspended||!visible||document.hidden){cancelAnimationFrame(frameId);frameId=0}

 else if(!frameId)frameId=requestAnimationFrame(tick);

}

function setStill(v){

 still=v;root.classList.toggle('still',v);pause.setAttribute('aria-pressed',String(v));

 pause.title=v?'Включить анимацию':'Остановить анимацию';pause.setAttribute('aria-label',pause.title);

 document.querySelectorAll('.hero *, .programs *, #dialog *').forEach(el=>el.getAnimations().forEach(a=>{if(a instanceof Animation && !('animationName' in a))a.cancel()}));

 if(v){trail=[];burst=[];render()}sync();

}

hero.addEventListener('pointermove',ev=>{

 if(still||ev.pointerType==='touch')return;

 const y=ev.clientY-hero.getBoundingClientRect().top,x=ev.clientX;

 p.dx=x/w-.5;p.dy=y/h-.5;

 if(trail.length<90)trail.push({x,y,vx:range(-21,21),vy:range(-32,14),s:range(3,10),b:t})

});

function flash(){

 if(still)return;

 burst=Array.from({length:46},()=>({x:ex,y:ey,vx:range(-120,120),vy:range(-106,52),b:t,s:range(4,13)}))

}

post.addEventListener('pointerenter',flash);post.addEventListener('focus',flash);

pause.addEventListener('click',()=>setStill(!still));reduce.addEventListener('change',ev=>setStill(ev.matches));

new ResizeObserver(measure).observe(hero);img.addEventListener('load',measure);

window.addEventListener('resize',measure);

new IntersectionObserver(es=>{visible=es[0].isIntersecting;sync()}).observe(hero);

document.addEventListener('visibilitychange',sync);

new MutationObserver(()=>{suspended=q('dialog').open;sync()}).observe(q('dialog'),{attributes:true,attributeFilter:['open']});

hero.addEventListener('postflight',()=>{departure=t;measure();if(!still)sync()});

measure();setStill(still);

if(!still){

 const ease='cubic-bezier(.18,.8,.24,1)';

 if(q('.cover h1 img').complete&&performance.now()<900)q('.cover h1').animate([{opacity:.84,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:420,easing:ease});

 post.animate([{opacity:.55},{opacity:1}],{duration:860,easing:ease})

}

const cards=new IntersectionObserver(entries=>{

 entries.forEach(e=>{

  if(!e.isIntersecting)return;

  cards.unobserve(e.target);

  if(!still)e.target.animate([{transform:'translateY(31px)',opacity:.23},{transform:'none',opacity:1}],{duration:720,delay:Number(e.target.dataset.open)*95,easing:'cubic-bezier(.17,.8,.24,1)',fill:'backwards'})

 })

},{threshold:.08});

document.querySelectorAll('.program').forEach(el=>cards.observe(el));

})();


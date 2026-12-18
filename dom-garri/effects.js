(() => {
 'use strict';
 const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const arena=q('.arena'),hold=q('#race-hold'),again=q('#race-again'),toggle=q('#motion'),tools=q('.match-tools');
 const standing=()=>root.classList.contains('still');
 const silent=()=>reduce.matches||standing();
 function updateControls(){
  const paused=standing(),set=paused?'Включить анимацию':'Остановить анимацию';
  tools.hidden=reduce.matches;
  hold.title=set;hold.setAttribute('aria-label',set);hold.setAttribute('aria-pressed',String(paused));
 }
 hold.addEventListener('click',()=>toggle.click());
 again.addEventListener('click',()=>arena.dispatchEvent(new Event('race-replay')));
 new MutationObserver(updateControls).observe(root,{attributes:true,attributeFilter:['class']});
 reduce.addEventListener('change',updateControls);updateControls();
 // Keep the decorative field ready for fast scrolling, without delaying the title.
 const field=q('.arena img');
 function preparePitch(){
  field.loading='eager';
  if(field.decode)field.decode().catch(()=>{});
 }
 if('IntersectionObserver' in window){
  const approach=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){approach.disconnect();preparePitch()}
  },{rootMargin:'2200px 0px'});
  approach.observe(arena)
 }else preparePitch();
 // A single visibility-controlled scheduler for small local effects.
 const {PI,sin,cos,min,max,exp,abs}=Math,turn=PI*2;
 const clip=t=>max(0,min(1,t)),ease=t=>clip(t)**2*(3-2*clip(t)),frac=v=>v-Math.floor(v);
 const scenes=new Map(),a11y=q('#dialog');
 let timer=0,previous=0;
 function schedule(){
  if(document.hidden||silent()||a11y.open||![...scenes.values()].some(e=>e.show)){
   cancelAnimationFrame(timer);timer=previous=0;return;
  }
  if(!timer)timer=requestAnimationFrame(loop)
 }
 function loop(now){
  const dt=previous?min(.065,(now-previous)/1000):0;
  previous=now;
  for(const s of scenes.values()){
   if(!s.show)continue;
   s.t+=dt;
   if(s.t-s.last<1/46)continue;
   s.last=s.t;paint(s)
  }
  timer=requestAnimationFrame(loop)
 }
 function paint(s){
  if(!s.w||!s.h)return;
  s.g.clearRect(0,0,s.w,s.h);s.g.save();s.draw(s.g,s.t,s.w,s.h,s);s.g.restore()
 }
 function fit(s){
  const w=s.el.clientWidth,h=s.el.clientHeight;if(!w||!h)return;
  if(s.w!==w||s.h!==h){
   s.w=w;s.h=h;
   const d=min(devicePixelRatio,1.65,1520/w,910/h);
   s.canvas.width=Math.round(w*d);s.canvas.height=Math.round(h*d);
   s.g.setTransform(s.canvas.width/w,0,0,s.canvas.height/h,0,0);
   const img=s.el.querySelector('img'),style=getComputedStyle(img||s.el);
   s.pos=(img?style.objectPosition:style.backgroundPosition).split(' ').map(v=>parseFloat(v)/100);
   paint(s)
  }
 }
 const observer=new IntersectionObserver(events=>{
  for(const e of events){
   const s=scenes.get(e.target);s.show=e.isIntersecting;
   if(s.show)fit(s);
   s.el.closest('.chapter')?.classList.toggle('onscreen',s.show);
  }
  schedule()
 },{rootMargin:'35px'});
 const sizing=new ResizeObserver(entries=>entries.forEach(e=>{const s=scenes.get(e.target);if(s.show)fit(s)}));
 function scene(el,draw,canvas){
  if(!canvas){
   canvas=document.createElement('canvas');canvas.className='scene-ink';
   canvas.setAttribute('aria-hidden','true');el.appendChild(canvas)
  }
  const s={el,draw,canvas,g:canvas.getContext('2d'),t:0,last:-1,flash:-8,id:0};
  scenes.set(el,s);observer.observe(el);sizing.observe(el);return s
 }
 document.addEventListener('visibilitychange',schedule);
 new MutationObserver(schedule).observe(a11y,{attributes:true,attributeFilter:['open']});
 function reset(){schedule();for(const s of scenes.values())if(s.show)paint(s)}
 new MutationObserver(reset).observe(root,{attributes:true,attributeFilter:['class']});
 reduce.addEventListener('change',reset);
 let seed=127;
 const rand=()=>((seed=Math.imul(seed,48271)>>>0)/4294967296);
 const motes=Array.from({length:100},()=>[rand(),rand(),rand(),rand()]);
 const gold='#ffd384',icy='#9eeaff',mint='#78ffcd';
 function tile(size){
  const c=document.createElement('canvas');c.width=c.height=size;return c
 }
 const lights=new Map();
 function glow(c,x,y,r,tint=gold,alpha=1){
  if(r<.2||alpha<.004)return;
  if(!lights.has(tint)){
   const canvas=tile(100),b=canvas.getContext('2d'),g=b.createRadialGradient(50,50,0,50,50,50);
   g.addColorStop(0,'#fffde4');g.addColorStop(.09,tint+'ed');g.addColorStop(.28,tint+'60');g.addColorStop(.62,tint+'13');g.addColorStop(1,tint+'00');
   b.fillStyle=g;b.fillRect(0,0,100,100);lights.set(tint,canvas)
  }
  c.save();c.globalAlpha*=clip(alpha);c.drawImage(lights.get(tint),x-r,y-r,2*r,2*r);c.restore()
 }
 function glint(c,x,y,r,tint=gold,alpha=1){
  if(r<.2||alpha<.005)return;
  glow(c,x,y,r*3.1,tint,alpha*.67);
  c.save();c.translate(x,y);c.globalAlpha*=clip(alpha);c.scale(r*.68,r);c.fillStyle='#fffee5';
  c.beginPath();c.moveTo(0,-1);
  for(let i=0;i<4;i++){c.quadraticCurveTo(.055,-.05,1,0);c.rotate(PI/2)}
  c.fill();c.restore()
 }
 function circle(c,x,y,r,col,lw){
  c.beginPath();c.arc(x,y,r,0,turn);
  if(lw){c.lineWidth=lw;c.strokeStyle=col;c.stroke()}else{c.fillStyle=col;c.fill()}
 }
 function cover(c,w,h,sw,sh,px,py){
  const k=max(w/sw,h/sh);c.translate((w-sw*k)*px,(h-sh*k)*py);c.scale(k,k)
 }
 // Engraved dial, fixed point sizes in the working coordinate system.
 function clockFace(){
  const b=tile(740),c=b.getContext('2d');c.translate(370,370);c.scale(2,2);
  const brass=c.createLinearGradient(-94,-142,80,160);
  ['#543615','#ffe0a2','#9f6422','#e1b45e','#533411','#f6c577'].forEach((a,i)=>brass.addColorStop(i/5,a));
  const night=c.createRadialGradient(0,-24,18,0,0,152);
  night.addColorStop(0,'#193d50');night.addColorStop(1,'#040f20');
  for(const [r,color] of [[163,brass],[157,'#3b2312'],[152,brass],[148,night]])circle(c,0,0,r,color);
  for(const r of [169,161,155,145,131,109,105,82,52])circle(c,0,0,r,brass,r===109?2:.85);
  c.save();
  for(let i=0;i<60;i++){
   c.rotate(turn/60);
   c.fillStyle=brass;c.fillRect(-.9,-143,1.8,i%5?7:12);
   circle(c,0,-154,1.5,'#301908');
   if(!(i%5)){glint(c,0,-168,6,gold,.82);circle(c,0,-98,3,brass)}
  }
  c.restore();c.font='bold 17px Georgia,serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#f9d99b';
  'XII I II III IV V VI VII VIII IX X XI'.split(' ').forEach((s,i)=>c.fillText(s,120*sin(i*PI/6),-119*cos(i*PI/6)));
  for(const [a,d,z] of motes.slice(0,75))circle(c,98*a*cos(d*turn),98*a*sin(d*turn),z*.97+.2,'#dcd3b3');
  for(let i=0;i<16;i++){
   c.rotate(PI/8);c.fillStyle=i%2?'#a16a31':'#e9b766';
   c.beginPath();c.moveTo(-6,-18);c.lineTo(0,i%2?-49:-79);c.lineTo(6,-18);c.closePath();c.fill();
   c.beginPath();c.moveTo(0,-17);c.lineTo(0,i%2?-49:-79);c.lineTo(6,-18);c.fillStyle='#56301a';c.fill()
  }
  return b
 }
 let face,offset=0;
 function horology(c,t,w,h,state){
  face=face||clockFace();
  c.translate(w*.5,h*.5);c.scale(w/370,h/370);
  c.drawImage(face,-185,-185,370,370);
  const pulse=t-state.flash;offset+=(state.id-offset)*(silent()?1:.12);
  for(const [a,d,b] of [[t*.27+offset*2.7,82,13],[-t*.17+offset*3+2.6,52,6]]){
   const x=d*cos(a),y=d*sin(a);
   glow(c,x,y,b*3,b===13?icy:gold,.85);
   circle(c,x,y,b,b===13?'#fff5ce':gold);
   if(b===13)circle(c,x+5,y-3,b*.87,'#0e2736')
  }
  for(const [angle,len,wide] of [[t*.012+offset*.67-1.08,69,6],[t*.144+offset*8+.61,106,4.7],[Math.floor(t*2)*PI/60+offset*turn,134,1.4]]){
   c.save();c.rotate(angle);
   c.beginPath();c.moveTo(0,-len);c.lineTo(wide*1.35,-len*.78);c.lineTo(wide*.64,-len*.73);c.lineTo(wide,26);c.lineTo(-wide,26);c.lineTo(-wide*.64,-len*.73);c.lineTo(-wide*1.35,-len*.78);c.closePath();
   c.fillStyle='#ffe2a0';c.strokeStyle='#321707';c.lineWidth=1.3;c.stroke();c.fill();c.restore()
  }
  circle(c,0,0,11,'#482615');circle(c,0,0,8,'#febf55');glint(c,-2,-2,7);
  if(!silent()&&pulse<1.6){
   for(const [a,d,b] of motes.slice(0,37)){
    const r=(.4+.62*b)*176*ease(pulse/.86);
    glint(c,cos(a*turn)*r,sin(a*turn)*r,3+6*d,gold,clip(1.3-pulse))
   }
  }
 }
 const dial=scene(q('.orrery'),horology,q('.dial'));
 const whispers=[
  ['В этих часах всегда найдётся время для приключения.','Ещё один поворот, и полночь настанет чуть раньше.'],
  ['«Загляни в гостиную Гриффиндора. У камина я всегда чувствую себя дома».','«На первом уроке я бы выбрал волшебную палочку. А ты?»'],
  ['«Переведи стрелки на часах. Иногда и времени хочется пошалить».','«Секрет хорошего зелья? Позволь друзьям помешать его по очереди».']
 ];
 const taps=[0,0,0];
 all('.wall button').forEach(button=>button.addEventListener('click',()=>{
  const i=Number(button.dataset.portrait||0),n=taps[i]++%2;
  q('#whisper').textContent=whispers[i][n];
  dial.id+=i?.28:1;dial.flash=dial.t;
  if(silent())paint(dial);
  document.dispatchEvent(new Event('magic-chime'))
 }));
 // The two lit edges of each arch meet at its keystone.
 function lightArch(c,t,w,h,index){
  const u=(t-index*.15-.18)/1.58;
  if(u<0||u>1.17)return;
  const d=w<190?5.5:7.5,rx=(w-2*d)*.48,ry=(h-2*d)*.39;
  const tint=[icy,gold,mint,gold][index];
  for(let i=0;i<18;i++){
   const p=u-i*.01;
   if(p<0||p>=1)continue;
   const arc=max(0,(p-.34)/.66)*PI/2;
   const y=d+ry*(1-sin(arc))+max(0,.34-p)*h;
   const alpha=(1-i/18)*ease(p*6)*ease((1-p)*9);
   for(const side of [1,-1]){
    const x=w*.5+side*(rx*cos(arc)+.02*(w-2*d)*(1-sin(arc)));
    if(!i)glint(c,x,y,w*.034,tint,alpha);
    else glow(c,x,y,w*.027,tint,.8*alpha)
   }
  }
 }
 // Four independent miniature effects, aligned to the artwork in each arch.
 all('.portal').forEach((el,k)=>scene(el,(c,t,w,h)=>{
  c.globalCompositeOperation='lighter';
  lightArch(c,t,w,h,k);
  if(k===0){
   for(let j=0;j<3;j++){
    const a=turn*j/3+t*.78;
    glint(c,w*.52+w*.182*cos(a),h*.627-h*.086*sin(a+.45),w*.025,icy,.84)
   }
   for(const [a,d,v] of motes.slice(0,29)){
    let u=frac(v+t*.096);
    glow(c,w*(.25+a*.26+.16*u),h*(.67-.56*u),.8+d*3,icy,sin(u*PI)*.81)
   }
  }else if(k===1){
   for(let j=0;j<29;j++){
    const u=frac(t*.27-j*.007),angle=u*7.7;
    const x=w*(.78-.36*u+.079*sin(angle)),y=h*(.59-.62*u);
    glint(c,x,y,j?.8+w*.01:w*.039,gold,(1-j/29)*sin(u*PI))
   }
   glow(c,w*.804,h*.59,w*.14,gold,.4+.4*sin(3*t))
  }else if(k===2){
   for(const [a,d,v] of motes.slice(0,18)){
    const u=frac(t*(.21+.18*d)+a);
    const x=w*(.513+(v-.5)*.51*sin(PI*u)+.022*sin(t*4+a*9)),y=h*(.731-u*.412);
    const r=(.005+.011*d)*w;
    c.globalAlpha=sin(u*PI)*.71;circle(c,x,y,r,mint,.8);circle(c,x-r*.28,y-r*.4,.26*r,'#f1ffff');
   }
   c.globalAlpha=1;
   for(let j=0;j<50;j++){
    const u=frac(t*.52+j/50);
    glow(c,w*(.51+sin(u*8.6-t*2)*(.032+.108*u)-.08*u),h*(.196-.208*u),w*(.025+.09*u),mint,.08*sin(u*PI))
   }
  }else{
   for(let j=0;j<11;j++){
    const a=j/10;
    glow(c,w*(.22+a*.56),h*(.357+.064*sin(j*2.7)),w*(.045+.02*sin(4*t+j)),gold,.71+.2*sin(t*7+a*39))
   }
   for(const [a,b,d] of motes.slice(0,14)){
    const u=frac(t*.22+b);
    glint(c,w*(.12+a*.76),h*(.47-d*.08-u*.42),1.3+2*d,gold,sin(u*PI))
   }
  }
 }));
 // Four banners, four different shooting stars above the long tables.
 const hall=scene(q('.banquet'),(c,t,w,h,s)=>{
  cover(c,w,h,1942,809,s.pos[0],s.pos[1]);c.globalCompositeOperation='lighter';
  const color=[gold,'#ffb68f',icy,mint][s.id],u=t-s.flash;
  // Foil ribbons unroll over the long tables and turn edge-on as they fall.
  if(u<4)for(const [a,b,z,f] of motes.slice(0,44)){
   const p=(u-b*.85)/(2.3+f*.85);
   if(p<=0||p>=1)continue;
   const phase=turn*z+p*(8+10*f),drift=sin(phase*.56);
   const x=1110+702*a+drift*56,y=40+570*p+19*cos(phase);
   c.save();c.translate(x,y);c.rotate(drift*.82+p*1.9);
   c.globalAlpha=sin(p*PI)*(.6+.38*sin(phase));
   c.strokeStyle=z>.58?'#fff9c1':color;c.lineWidth=.9+4*abs(cos(phase));
   c.beginPath();c.moveTo(-2,-5-f*5);c.quadraticCurveTo(6*drift,0,-1,6+3*f);c.stroke();
   c.restore()
  }
  for(const [x,y] of [[1122,190],[1266,174],[1551,226],[1602,119],[1690,107],[1795,162],[1413,605],[1392,621],[1436,624],[1703,416]]){
   glow(c,x,y,39+9*cos(t*5+x),gold,.4+.14*sin(y+t*7))
  }
  for(const [a,b,d] of motes.slice(0,39)){
   const z=.5+.5*sin(t*(1+d)+b*75);
   glint(c,1365+(a-.5)*385,51+(b-.5)*107,1+4*z,icy,z*.93)
  }
  for(let n=0;n<3;n++){
   const k=t*(.54+n*.25)+n*2.15+.28*sin(t)+turn*ease(u/2.5);
   for(let j=0;j<25;j++){
    const a=k-j*.026;
    const x=1702+cos(a)*(159-n*33),y=417+sin(a)*(48+n*18)-cos(a)*(36-33*n);
    const opacity=(1-j/25)*(.67+.33*sin(a));
    if(!j)glint(c,x,y,12+n*2,color,opacity);
    else glow(c,x,y,6-j*.13,color,.46*opacity)
   }
  }
  const p=u<3?u/3:frac((t-3.1)/7);
  for(let j=0;j<52;j++){
   const a=p-j*.0036;if(a<0)break;
   const x=1070+a*610,y=139-118*sin(a*PI)+a*47;
   if(!j)glint(c,x,y,17,color,sin(p*PI));
   else glow(c,x,y+1.6*sin(j*8)*j/21,2.2+6*(1-j/52),color,(1-j/52)*sin(p*PI))
  }
 });
 hall.flash=0;
 // The photograph and all light sources share the same 1836 × 856 coordinate space.
 const wicks=[[669,330,31],[784,196,40],[1011,324,44],[1066,318,47],
              [1120,291,48],[1172,323,45],[1224,316,48]];
 const farLights=[[1218,136],[1283,131],[1326,132],[1655,59],[1685,78],[1700,45],
                  [1761,78],[1801,117],[1606,166],[1705,183],[1756,157],[1780,196],[1656,210],[1693,238]];
 function taper(c,t,x,y,h,i){
  const phase=2.7*i+t*3.1, draft=sin(phase)+sin(t*8.6+i)*.42+sin(t*13+i*5)*.24;
  const power=.66+.16*sin(phase)+.12*sin(2.2*phase)+.045*cos(phase*4.3);
  glow(c,x,y-h*.47,h*3.9,'#ff9945',.25*power);
  glow(c,x,y-h*.49,h*.88,'#ffba61',.74*power);
  c.save();c.translate(x,y);
  const dy=-h*(1.015+.092*sin(t*8+i*7)+.043*cos(t*12.7+i)),tip=draft*h*.115;
  c.beginPath();c.moveTo(0,-2);
  c.bezierCurveTo(-h*.2,-h*.25,-h*.1+tip*.5,-h*.62,tip,dy);
  c.bezierCurveTo(tip*.6+h*.08,dy*.63,h*.18,dy*.26,0,-2);
  c.fillStyle='#ffae49';c.globalAlpha=.48*power;c.fill();
  c.restore()
 }
 // Two feathered lids meet along a curve. The eye and head stay anchored.
 function eyelid(c,x,y,angle,u){
  if(u<=0)return;
  c.save();c.translate(x,y);c.rotate(angle);c.scale(.79,.70);
  c.globalCompositeOperation='source-over';
  c.beginPath();c.ellipse(0,0,15.9,14.4,0,0,turn);c.clip();
  const stop=-17+20*u;
  c.beginPath();c.moveTo(-17,-18);c.lineTo(17,-18);
  c.lineTo(17,stop-5);c.quadraticCurveTo(0,stop+6,-17,stop-5);c.closePath();
  c.moveTo(-17,18);c.lineTo(17,18);c.lineTo(17,17-19*u);
  c.quadraticCurveTo(0,17-10*u,-17,17-19*u);c.closePath();
  const sheen=c.createLinearGradient(-14,-7,11,9);
  sheen.addColorStop(0,'#9b795a');sheen.addColorStop(.52,'#e1c8b3');sheen.addColorStop(1,'#a29185');
  c.fillStyle=sheen;c.fill();c.clip();
  c.lineWidth=.85;
  for(let n=-16;n<=16;n+=1.3){
   c.beginPath();c.moveTo(n,-16);c.quadraticCurveTo(n*.73,-1,n+1,14);
   c.strokeStyle=n%3<1.6?'#fff5dc5a':'#5b413036';c.stroke()
  }
  c.beginPath();c.moveTo(-17,stop-5);c.quadraticCurveTo(0,stop+6,17,stop-5);
  c.lineWidth=1.8;c.strokeStyle='#1f130f';c.stroke();c.restore()
 }
 // A single ribbon travels from the wand past the cake, then catches each wick.
 function wishPoint(u){
  if(u<.5){
   const k=u*2,inv=1-k;
   return [1002*inv**3+3*606*inv*inv*k+3*749*inv*k*k+1010*k**3,
           799*inv**3+3*631*inv*inv*k+3*264*inv*k*k+296*k**3]
  }
  const v=(u-.5)*8,j=min(3,Math.floor(v)),f=v-j;
  const a=wicks[2+j],b=wicks[3+j];
  return [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f-27-39*sin(PI*f)]
 }
 function wish(c,u,tint){
  if(u<0||u>3.9)return;
  const head=u/2.63;
  c.save();
  for(let j=0;j<68;j++){
   const k=j/68,v=head-k*.178;
   if(v<0)break;if(v>1)continue;
   const [x,y]=wishPoint(v),life=(1-k)**1.6*clip(v*22)*clip((1.09-head)*10);
   glow(c,x,y,9-k*5,tint,life*.57);
   if(j===0)glint(c,x,y,16,tint,life);
   const [a,b,z]=motes[j];
   glow(c,x+(a-.5)*k*65,y+(b-.5)*k*90+39*k*k,1.8+z*4,tint,life*.87)
  }
  for(let i=0;i<5;i++){
   const [x,y]=wicks[i+2],dt=u-(.5+i*.125)*2.63;
   if(dt<0||dt>1.17)continue;
   glow(c,x,y-25,126,tint,.50*exp(-dt*5));
   for(let j=0;j<13;j++){
    const [a,b,z]=motes[i*13+j],dx=(a-.5)*128*dt,dy=-dt*(32+b*119)+dt*dt*71;
    glow(c,x+dx,y-28+dy,1.8+z*4,tint,.88*clip(1-dt/1.1))
   }
  }
  c.restore()
 }
 const dinner=scene(q('.film-still'),(c,t,w,h,s)=>{
  const img=s.el.querySelector('img');
  if(!img.naturalWidth||silent())return;
  cover(c,w,h,1836,856,s.pos[0],s.pos[1]);
  c.globalCompositeOperation='lighter';
  wicks.forEach(([x,y,d],i)=>taper(c,t,x,y,d,i));
  farLights.forEach(([x,y],j)=>glow(c,x,y,38,'#ffb460',.21+.12*sin(3*t+j*7)+.07*sin(8*t-j)));
  const fire=.55+.19*cos(2*t)+.07*sin(8.7*t);
  glow(c,1108,417,301,'#ec7926',.085*fire);
  glow(c,1350,209,185,'#ffb55e',.12*fire);
  // Flecks of dust lit only where they pass through the window light.
  for(const [a,b,z,f] of motes.slice(0,50)){
   const k=frac(b+t*(.016+z*.017)),x=766+a*869+41*sin(t*.4+6*f),y=528-k*526;
   const light=exp(-(((x+(.41*y)-1224)/302)**2))*sin(PI*k)**2;
   glow(c,x,y,1.1+z*3.3,z>.34?gold:icy,light*(.34+.23*sin(t*1.6+f*19)))
  }
  // Silver plate, goblet rim, wax, and one pinpoint reflected in each eye.
  for(const [x,y,delay] of [[884,601,.7],[742,489,3],[1605,620,6.6],[1247,616,8]]){
   const u=frac((t-delay)/10.7);
   if(u<.145)glint(c,x+8*u,y,10,gold,.78*sin(PI*u/.145)**3)
  }
  for(const [x,y] of [[1421,171],[1479,144]])glow(c,x,y,2.4,gold,.48*fire);
  const phase=t%13.6;
  for(const start of [3.15,8.52,9.03]){
   const p=(phase-start)/.28;
   if(p<0||p>1)continue;
   const close=ease(p/.35)*ease((1-p)/.54);
   eyelid(c,1416.7,175,-.18,close);eyelid(c,1476.7,148,-.58,close)
  }
  const elapsed=t-s.flash;
  wish(c,elapsed%11.8-.22,[gold,'#ffb98a',icy,'#95ffd4'][s.id])
 });
 dinner.flash=0;
 q('#occasions .art-direction a').addEventListener('click',()=>{dinner.flash=dinner.t+.32});
 all('[data-occasion]').forEach(btn=>btn.addEventListener('click',()=>{
  const id=Number(btn.dataset.occasion);
  for(const current of [hall,dinner]){
   if(current.id===id)continue;
   current.id=id;current.flash=current.t
  }
 }));
 const lamp=q('.town-light');
 const atlas=scene(q('.town'),(c,t,w,h,s)=>{
  c.scale(w/1000,h/1000);
  const a=s.route||[490,400,490,400],since=t-s.flash;
  const [x,y,X,Y]=a,dx=X-x,dy=Y-y,u=silent()?1:ease(since/.92);
  const arc=min(99,Math.hypot(dx,dy)*.26),px=x+u*dx,py=y+u*dy-arc*sin(u*PI);
  s.point=[px,py];
  c.save();c.globalCompositeOperation='lighter';
  glow(c,px,py,90+9*sin(t*2),gold,.73);
  if(since<1.6){
   for(let j=0;j<33;j++){
    const v=max(0,u-j*.015);glow(c,x+dx*v,y+dy*v-arc*sin(v*PI),13-j*.21,gold,.65*(1-j/33)*clip(2-since))
   }
  }
  glint(c,px,py,22+5*sin(t*3));
  for(let i=0;i<4;i++){const f=i*PI/2+t*.62;glow(c,px+cos(f)*40,py+sin(f)*20,7,gold,.8)}
  c.restore();
  const r=31+4*sin(t*2);circle(c,px,py,r,'#ffe898',2.4);
  // Follow the bearing along the engraved rim, leaving the printed needle visible.
  const bearing=Math.atan2((py-688)/.74,px-816);
  c.save();c.translate(816,688);c.scale(1,.74);c.rotate(bearing);
  c.beginPath();c.arc(0,0,78,-.44,.44);c.strokeStyle='#ffde8a';c.lineWidth=3;c.stroke();
  glint(c,78,0,14,gold,.9);c.restore();
  if(since<2.6)circle(c,X,Y,31+80*ease((since-1)/1.4),'rgba(255,232,158,'+clip(2.42-since)*ease(since-1)+')',3)
 });
 all('[data-place]').forEach(btn=>btn.addEventListener('click',()=>{
  const prev=atlas.point||[490,400],target=[parseFloat(lamp.style.left||'49%')*10,parseFloat(lamp.style.top||'40%')*10];
  if(atlas.route?.[2]===target[0]&&atlas.route?.[3]===target[1])return;
  atlas.route=prev.concat(target);atlas.flash=silent()?-8:atlas.t;
  if(silent())atlas.point=target
 }));
 atlas.el.classList.add('atlas-lit');
 // A twisting trail rises from the crease of the open book, with each question.
 const volume=scene(q('.volume'),(c,t,w,h,s)=>{
  c.scale(w/500,h/500);c.globalCompositeOperation='lighter';
  const v=t-s.flash;
  // The quill traces the printed orbit in the open book on each answer.
  if(v<2.6){
   const p=ease(v/2.5);
   glow(c,225,168,45,gold,.78*(1-p));
   c.save();c.translate(315,230);c.rotate(-.63);
   for(let i=0;i<34;i++){
    const a=turn*p-.041*i-1.42;
    if(!i)glint(c,61*cos(a),37*sin(a),14,gold,1-p);
    else glow(c,61*cos(a),37*sin(a),7,gold,(1-p)*(1-i/34))
   }
   c.restore()
  }
  for(let j=0;j<3;j++){
   for(let k=0;k<52;k++){
    const u=frac(t*.22+j/3-k*.0039),angle=u*10+t*.81,amp=28+84*u;
    const x=236+sin(angle)*amp,y=219-u*214-9*cos(t*2+u*2);
    const z=sin(u*PI)*(1-k/52);
    if(k===0)glint(c,x,y,8+4*u,j===0?icy:gold,z);
    else glow(c,x,y,2.8+1.8*z,j===0?icy:gold,z*.46)
   }
  }
  if(v<2) for(const [a,b,d] of motes.slice(0,46)){
   const f=clip(v*.63),x=225+sin(a*9)*(42+128*d)*ease(f*2),y=235-f*(295+b*120)+155*f*f;
   glint(c,x,y,3.8+6*b,gold,clip(1.2-f*1.25))
  }
 });
 volume.flash=0;all('.questions details').forEach(el=>el.addEventListener('toggle',()=>{if(el.open&&!silent()&&volume.show)volume.flash=volume.t}));
 // Thin highlights in the lamplight, rain and expanding puddle ripples.
 scene(q('.door-scene'),(c,t,w,h,s)=>{
  const left=w<680?.06:.49, span=1-left;
  c.globalCompositeOperation='lighter';
  for(const [a,b,z,f] of motes){
   const u=frac(t*(.65+.6*z)+b);
   const x=(left+span*frac(a-u*.082))*w,y=u*h*.91,l=h*(.008+.024*f);
   c.beginPath();c.moveTo(x,y);c.lineTo(x-l*.21,y+l);c.strokeStyle=z>.65?'#ffe9b2':'#cae5fc';c.globalAlpha=(.07+.24*f)*sin(u*PI);c.lineWidth=.55+z*.55;c.stroke()
  }
  for(const [a,b,z] of motes.slice(0,18)){
   const u=frac(t*.62+b);
   c.beginPath();c.ellipse((left+span*a)*w,(.813+.102*z)*h,u*w*.036,u*h*.005,0,0,turn);
   c.strokeStyle='#ffcb85';c.globalAlpha=sin(u*PI)*.26;c.lineWidth=.8;c.stroke()
  }
  cover(c,w,h,1672,941,...s.pos);
  c.globalAlpha=1;
  for(const [x,y] of [[923,345],[1470,324]]){
   glow(c,x,y,145,'#ffb854',.42+.1*sin(t*4+x)+.06*sin(t*10+y))
  }
  const breath=.5+.5*sin(t*1.35);
  glow(c,1294,682,114+38*breath,gold,.38+.4*breath);
  // Reflected flecks break up on the wet stone.
  for(const [a,b,z] of motes.slice(0,34)){
   const y=797+a*95,x=1248+(b-.5)*(100+98*a)+10*cos(t*2+z*28);
   c.save();c.translate(x,y);c.scale(1,.115);
   glow(c,0,0,28+z*52,gold,(.28+.44*breath)*(.55+.45*sin(t*4+b*63)));
   c.restore()
  }
 });
 // Follow the price link to the exact weekday offer. Ordinary navigation preserves choices.
 q('a.from').addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button)return;
  q('[name="day"][value="0"]').checked=true;
  const unguided=q('[name="format"][value="1"]');unguided.checked=true;
  unguided.dispatchEvent(new Event('change',{bubbles:true}))
 });
 // CSS details share a single visibility observer. A paused page paints no sweeps.
 const accents=new IntersectionObserver(events=>events.forEach(e=>{
  e.target.classList.toggle('in-light',e.isIntersecting)
 }));
 all('.hero,.theatre,.stub,.guests,footer .end').forEach(el=>accents.observe(el));
 const stub=q('.stub'),seal=stub.querySelector('img');
 let flash;
 function cancelStamp(){flash?.cancel();stub.classList.remove('stamped')}
 function stopStamp(){if(silent())cancelStamp()}
 reduce.addEventListener('change',stopStamp);
 new MutationObserver(stopStamp).observe(root,{attributes:true,attributeFilter:['class']});
 new MutationObserver(()=>{
  if(silent()||!stub.classList.contains('in-light')||!seal.animate)return;
  cancelStamp();
  if(seal.clientWidth)flash=seal.animate([{transform:'scale(1.18) rotate(-8deg)',opacity:.5},{transform:'scale(.94) rotate(2deg)',offset:.52},{transform:'none',opacity:1}],{duration:320,easing:'cubic-bezier(.23,1,.32,1)'});
  stub.classList.add('stamped')
 }).observe(q('#sum'),{childList:true});
})();

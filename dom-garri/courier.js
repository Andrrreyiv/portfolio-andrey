/* Mail by moonlight. Flight is computed in body lengths and seconds.
 * Each wing has three articulated bones. Project the fan and covert rows
 * from the current skeleton instead of scaling a painted wing. */
(()=>{
'use strict';
const q=s=>document.querySelector(s), hero=q('.hero'),owl=q('#courier'),post=q('#letter'),replay=q('#replay');
const {sin,cos,PI,max,min,exp,abs,pow}=Math;
const clamp=t=>max(0,min(1,t)),ease=t=>clamp(t)**2*(3-2*clamp(t)),mix=(a,b,t)=>a+(b-a)*t;
let seed=3401;
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
// Paint the pennaceous vanes once, leaving the edge translucent like down.
function vane(n){
 const c=document.createElement('canvas');c.width=92;c.height=288;
 const a=c.getContext('2d'),d=n%4,blue=(n%8)>3,shadow=n>=8;
 const ramp=a.createLinearGradient(0,0,89,0);
 [blue?['#554338','#a68457','#dec7a4','#fff4dc','#e2ddd0','#a6b0bd','#effbff']:
 ['#533524','#a06d43','#e4ba83','#fff0d4','#ffdeaa','#d49a5d','#fff3bf']][0].forEach((col,i)=>ramp.addColorStop([0,.15,.37,.45,.67,.91,1][i],col));
 a.beginPath();a.moveTo(46,1);a.bezierCurveTo(30,13,-4,88,7,209);
 a.quadraticCurveTo(13,282,37,285);a.bezierCurveTo(71,275,93,198,84,108);a.quadraticCurveTo(77,28,46,1);a.clip();
 a.fillStyle=ramp;a.fillRect(0,0,92,288);
 for(let i=0;i<(shadow?2:4);i++){
  const y=91+i*52+7*d;
  a.fillStyle=['#603e2967','#633e2850','#4b392f33','#82553b3e'][d];
  a.beginPath();a.moveTo(0,y-18);a.quadraticCurveTo(32,y-9,43,y+3);
  a.lineTo(91,y-13);a.lineTo(85,y+4);a.lineTo(45,y+11);a.quadraticCurveTo(12,y-5,0,y+7);a.fill()
 }
 for(let i=0;i<230;i++){
  const y=rand()*280;
  a.strokeStyle=rand()<.52?'#fffbd73d':'#3e2f261c';a.lineWidth=.2+rand()*1.5;
  a.beginPath();a.moveTo(0,y+19);a.quadraticCurveTo(23,y+12,43,y);a.quadraticCurveTo(65,y+10,92,y+24);a.stroke()
 }
 for(let i=0;i<27;i++){
  const x=5+81*rand(),y=30+248*rand();
  a.fillStyle='#42281988';a.beginPath();a.ellipse(x,y,rand()*2.2,1.7+rand()*3,.34,0,7);a.fill()
 }
 a.strokeStyle='#6b492b7f';a.lineWidth=1.6;a.beginPath();a.moveTo(45,0);a.quadraticCurveTo(50,139,36,279);a.stroke();
 a.strokeStyle='#feedd2bb';a.lineWidth=1.4;a.stroke();
 const edge=a.createLinearGradient(0,0,0,288);
 edge.addColorStop(0,'#1f1314c4');edge.addColorStop(.4,'#65362027');edge.addColorStop(.94,'#461f0e12');edge.addColorStop(1,'#ffffe8e8');a.fillStyle=edge;a.fillRect(0,0,92,288);
 if(shadow){
  const tone=a.createLinearGradient(0,0,45,282);
  tone.addColorStop(0,blue?'#3a394ac9':'#5f3415bb');
  tone.addColorStop(.58,blue?'#4436329b':'#773b1caa');tone.addColorStop(1,'#97582c50');
  a.fillStyle=tone;a.fillRect(0,0,92,288)
 }
 return c
}
let vanes=[],sparkles=[],prior=0,wasFlying=false;
function wing(a,side,phase,beat,spread,bank){
 a.save();a.scale(side,1);
 const bend=0;
 const up=(k)=>beat*sin(phase-k);
 const sweep=(lift,len,sag)=>[len*cos(lift)*cos(sag),len*sin(lift),len*cos(lift)*sin(sag)];
 const add=(p,v)=>p.map((n,i)=>n+v[i]);
 const joint=[.138,-.46,.01];
 const elbow=add(joint,sweep(.59*up(0)-.12+.72*bend,.43,.24+.63*bend));
 const wrist=add(elbow,sweep(.81*up(.69)-.23+1.35*bend,.47,-.28+1.2*bend));
 const tip=add(wrist,sweep(.95*up(1.13)-.04+1.9*bend,.47,.10+.54*bend));
 const bones=[joint,elbow,wrist,tip];
 function project(x,y,z){
  const k=1/(1+.24*z);
  const f=1-spread;
  return [mix(x*k,.16+.115*cos(x*2.35)+z*.06,f),mix((y+.39*z)*k,-.46+.266*x+.16*z,f)]
 }
 function edge(u){
  const j=min(2,Math.floor(u*3)),p=bones[j],s=bones[j+1],f=u*3-j;
  return [mix(p[0],s[0],f),mix(p[1],s[1],f),mix(p[2],s[2],f)]
 }
 const feather=(n,x,y,u,v,width)=>{
  const dx=u-x,dy=v-y,len=Math.hypot(dx,dy);
  if(len<.007)return;
  a.save();a.translate(x,y);
  a.rotate(Math.atan2(-dx,dy));a.drawImage(vanes[(n%4)+(side===1?4:0)+(n>32?8:0)],-width*.5,-len*.032,width,len*1.04);a.restore()
 };
 // Broad primaries separate at the tips. Secondaries remain interlocked.
 for(let row=0;row<4;row++){
  const num=[20,21,24,27][row],ratio=[1,.72,.47,.29][row];
  for(let i=num-1;i>=0;i--){
   const f=i/(num-1),distal=ease((f-.44)/.56);
   const v=edge(f*(.74+.06*row));
   const chord=(.66+.07*sin(PI*f)-.06*distal+.025*sin(i*1.35))*ratio;
   const theta=.10+.36*f+distal*1.16+.065*sin(i*2.42);
   const flex=.8*up(.72+f*.86)-.1;
   const outward=chord*sin(theta),back=chord*cos(theta);
   const start=project(v[0],v[1]-.052+.08*row*.15,v[2]);
   const end=project(v[0]+outward*cos(flex),v[1]+outward*sin(flex)+back*(.35+.14*up(1.4)),v[2]+back*.84);
   feather(i+row*2+(row>=2?36:0),...start,...end,(.195-.038*f+.069*distal)*[1,.96,.89,.75][row]*(.49+.51*spread))
  }
 }
 // The leading edge is a continuous cushion of short, pale coverts.
 for(let j=25;j>=0;j--){
  const v=edge(.92*j/25),o=project(v[0],v[1]-.053,v[2]);
  feather(j+38,...o,o[0]+.042,o[1]+.075+.03*sin(j*.099),.115*(.45+.55*spread))
 }
 a.restore()
}
const flight=(a)=>{
 const {ctx:g,t,still,w,h,small,ex,ey,lunar,pointer,point,star}=a;
 const u=still?8:t,land=4.75;
 const width=post.offsetWidth;
 const rest=min(width*(small?.91:.86),h*(small?.113:.166));
 const xEnd=ex-width*.026,yEnd=ey-.181*width;
 const wingroom=min(w*.24,h*.40);
 const body=min(wingroom,rest*(small?1.32:1.55));
 const clock=u/land,s=ease(clock),peak=sin(PI*s);
 const flightDir=small?-1:1;
 const wind=sin(s*PI*2);
 const sway=small?-.097:.081;
 const x=mix(min(w*.9,max(w*.57,lunar[0])),xEnd,s)+w*peak*sway*(wind+.10)+(small?.068*w*sin(PI*s):0);
 const y=mix(lunar[1],yEnd,s)+(small?.063:.115)*h*peak*(.25-sin(PI*2*s-.52)*.39);
 const size=mix(rest*.112,rest,ease(clock*1.31))+(body-rest)*ease((clock-.18)*2.1)*ease((1-clock)*3.1);
 const fold=ease((u-4.05)/.64);
 const spread=1-fold;
 const phase=u*11.8+.65*sin(4*u)+2.4*ease((u-3.5)*1.4);
 const beat=(.92-.77*ease((u-1.28)*2)*ease((2.72-u)*3))*(1-fold);
 const roll=flightDir*peak*(.43*cos(2*PI*s)-.06)+.014*(still?0:sin(u*2.7));
 const center=y+.044*size*beat*cos(phase)-.065*size*exp(-((u-4.41)**2)/.022);
 const contact=clamp((u-4.28)/.44);
 const transform=(c)=>{
  c.translate(x,center);c.scale(size,size);
  c.rotate(roll)
 };
 if(u<.02)return;
 const dt=min(.055,max(0,t-prior));prior=t;
 if(still)sparkles=[];
 if(!still&&u<4.64){
   if(!vanes.length)vanes=Array.from({length:16},(_,n)=>vane(n));
   const n=Math.ceil(dt*85);
   for(let j=0;j<n;j++){
    const side=rand()<.5?1:-1,l=rand(),v=rand();
    sparkles.push({x:x+size*side*l*spread,y:center-size*(.38-v*.32),vx:(rand()-.5)*size*.6,vy:(rand()-.56)*size*.39,b:t,d:.42+.98*rand(),z:1.4+rand()*size*.036})
   }
 }
 if(!still&&u>=4.37&&wasFlying){
  for(let j=0;j<52;j++){
   const k=2*PI*rand(),v=width*(.32+rand()*.77);
   sparkles.push({x:x+3*cos(k),y:yEnd,vx:v*cos(k),vy:v*sin(k)*.57,b:t,d:.5+rand()*.91,z:1.8+rand()*4})
  }
 }
 wasFlying=u<4.37;
 if(sparkles.length){
  g.save();g.globalCompositeOperation='lighter';
  sparkles=sparkles.filter(m=>t-m.b<m.d&&t>=m.b);
  for(const m of sparkles){
   const b=(t-m.b)/m.d,l=1-exp(-b*1.4);
   const X=m.x+m.vx*l,Y=m.y+m.vy*l+b*b*34;
   const A=(1-b)*(.75+.23*sin(b*14+m.vx));
   if(m.z>4.1)star(X,Y,m.z*(1.3-b),A);
   else point(X,Y,m.z*1.5,A)
  }
  g.restore()
 }
 g.save();g.globalCompositeOperation='lighter';point(x,y-size*.51,size*.84,.23*ease(u*2)*(1-.43*contact));g.restore();
 g.save();g.globalAlpha=ease(u*2.3);transform(g);
 if(spread>.025){
  g.save();g.globalAlpha*=ease(spread*2.8);
  wing(g,-1,phase+.085,beat,spread,roll);wing(g,1,phase,beat,spread,roll);
  g.restore()
 }
 // Feet stay locked to the letter while the head inclines toward the visitor.
 const tilt=still?0:contact*(.034*sin(t*1.24)+.125*sin(t*.71)**7+clamp(pointer.x+.5)*.064);
 const birdW=2/3;
 g.save();g.translate(0,-.492);g.rotate(tilt);g.translate(0,.492);
 g.drawImage(owl,-birdW/2,-.8,birdW,1);
 g.restore();g.restore()
};
function restart(){
 prior=0;sparkles=[];wasFlying=false;
 hero.dispatchEvent(new Event('postflight'))
}
function ready(){
 if(!owl.naturalWidth||hero.courier)return;
 post.classList.add('postal');hero.courier=flight;
 replay.hidden=false;replay.addEventListener('click',restart);
 restart()
}
if(owl.complete)ready();else owl.addEventListener('load',ready,{once:true})
})();

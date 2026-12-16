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
const ramp=(t,a,b)=>ease((t-a)/(b-a));
const bell=(t,c,r)=>exp(-(((t-c)/r)**2));
// Rigid sections of the existing portrait. Neck and hip rotate independently.
// The wings, fan and flight silhouette are built directly in camera space.
function cut(path){
 const c=document.createElement('canvas');c.width=512;c.height=768;
 const g=c.getContext('2d');g.clip(new Path2D(path));g.drawImage(owl,0,0,512,768);
 return c
}
let head,breast,feet;
function rig(){
 head=cut('M0 0H512V220L408 214Q352 292 258 296Q135 282 85 213H0Z');
 breast=cut('M0 248L110 202Q262 154 395 198L512 240V550L350 547Q300 584 257 580Q186 566 159 547L0 534Z');
 feet=cut('M169 504Q198 493 224 532L221 568L240 608L231 646L200 639L204 655L130 655L126 607L164 572Z M294 507L329 507L339 567L368 602L367 652L290 656L304 632L273 640L258 615L280 577Z');
}
function plume(g,index,x,y,u,v,width){
 const dx=u-x,dy=v-y,len=Math.hypot(dx,dy);
 if(len<.007)return;
 g.save();g.transform(dy/len,-dx/len,dx/len,dy/len,x,y);
 g.drawImage(vanes[index],-width*.5,-len*.032,width,len*1.04);g.restore()
}
// Positive y points down and positive z away from the viewer. During recovery
// the elbow sweeps aft while the wrist leads and the outer fingers trail.
function wing(g,side,phase,beat,bank,yaw,brake,fold,small){
 g.save();g.scale(side,1);
 const turn=side*yaw, inner=side*bank;
 // The near wing presents its full span on approach. The far one sweeps back.
 const swept=small&&side<0?.58*brake*(1-fold):0;
 const p=phase+.07*side+inner*.24;
 const recovery=beat*pow(.5-.5*cos(p-.21),2);
 const stroke=(lag)=>beat*sin(p-lag)*(1+.29*inner);
 const root=[.125,0,.03];
 function joint(base,l,r,s){
  const pitch=mix(r,.27,fold),sweep=mix(s+swept,1.52,fold);
  return [base[0]+l*cos(pitch)*cos(sweep),base[1]+l*sin(pitch),base[2]+l*cos(pitch)*sin(sweep)]
 }
 const elbow=joint(root,.39,stroke(0)*.62-.14-.22*brake,.32+.65*recovery);
 const wrist=joint(elbow,.46,stroke(.41)*.88-.17-.27*brake,-.38-.26*recovery+swept*.66);
 const hand=joint(wrist,.32,stroke(.85)*1.01+.045-.14*brake,.16+.6*recovery);
 const bones=[root,elbow,wrist,hand];
 function project(x,y,z){
  const k=1/(1+.24*(z*cos(turn)-x*sin(turn)));
  return [(x*cos(turn)+z*sin(turn))*k,(y+.18*z)*k]
 }
 function edge(u){
  const j=min(2,Math.floor(u*3)),a=bones[j],b=bones[j+1],f=u*3-j;
  return [mix(a[0],b[0],f),mix(a[1],b[1],f),mix(a[2],b[2],f)]
 }
 const rows=small?[17,18,21]:[19,21,23,24];
 for(let row=0;row<rows.length;row++){
  const n=rows[row],ratio=(small?[1,.66,.36]:[1,.74,.5,.31])[row];
  for(let i=n-1;i>=0;i--){
   const f=i/(n-1),fan=ease((f-.47)/.53);
   const v=edge(f*(.82+.048*row));
   const chord=(.553+.085*sin(PI*f)+.155*fan+.014*sin(i*1.35))*ratio;
   const theta=.15+.22*f+1.01*fan+.028*sin(2.42*i);
   const flex=mix(.96*stroke(.61+f*.79)+.13-.23*brake,.28,fold);
   const sweep=mix(.1+.54*recovery*fan+swept,1.6,fold);
   const twist=.39+.29*brake+.13*stroke(1.33)-.13*recovery;
   const outward=chord*sin(theta),back=chord*cos(theta);
   const a=project(v[0],v[1]-.04+.006*row,v[2]);
   const b=project(v[0]+outward*cos(flex)*cos(sweep),
      v[1]+outward*sin(flex)+back*sin(twist),
      v[2]+back*cos(twist)+outward*cos(flex)*sin(sweep));
   const width=(.197-.034*f+.019*fan)*(1-row*.075)*(1-.29*fold);
   plume(g,(i+2*row)%4+(side>0?4:0)+(row>=2?8:0),...a,...b,width)
  }
 }
 for(let j=20;j>=0;j--){
  const v=edge(.96*j/20),o=project(v[0],v[1]-.055,v[2]);
  plume(g,8+j%4+(side===1?4:0),...o,o[0]+.04,o[1]+.09,.135)
 }
 g.restore()
}
function body(g,u,bank,yaw,brake,fold,reach,impact,live,pointer){
 const hover=(1-brake);
 const nod=live*(.009*sin(u*2.7)+.014*bell(u,5.35,.17));
 const look=live*(.15*bell(u,5.58,.32)+.096*sin(u*.87)**9-.13*pointer.x);
 // The tail opens into the slipstream as the feet come down.
 const fan=.2+.37*brake-.45*fold;
 for(let j=-5;j<=5;j++){
  const r=j/5,theta=fan*r-yaw*.57;
  const length=(.163+.29*brake-.112*fold-.043*r*r);
  plume(g,(j+9)%4+8,.081*r,.087,.064*r+length*sin(theta),.087+length*cos(theta),.134)
 }
 function layer(image,x,y,angle,scale,cx,cy){
  g.save();g.translate(x,y);g.rotate(angle);g.scale(scale/768,scale/768);
  g.drawImage(image,-cx,-cy);g.restore()
 }
 // Feet lock in world space at contact. Chest settles against bent knees.
 function talons(){if(reach>0){
  g.save();g.globalAlpha*=ease(reach*2.5);
  layer(feet,0,.356-.2*(1-reach),-.125*reach,.85+.15*reach,250,610);g.restore()}
 }
 g.save();g.translate(0,impact+nod);
 const core=1-.09*hover;
 layer(breast,-.038*yaw,-.031*hover,-yaw*.24,core,256,342);

 const tilt=.178*hover-.83*bank+.25*yaw+look-.08*bell(u,4.59,.18);
 layer(head,.17*yaw,-.235+.103*hover+impact*.42+nod,tilt,1-.036*hover,250,161);
 g.restore();talons()
}
function flight({ctx:g,t,still,w,h,small,ex,ey,lunar,pointer,point,star}){
 const u=still?8:t,land=4.44;
 if(u<.015)return;
 const width=post.offsetWidth;
 const rest=min(width*.86,h*(small?.115:.166));
 const xEnd=ex-.015*width,yEnd=ey-.249*width;
 const glide=ramp(u,1.26,1.81)*(1-ramp(u,2.88,3.54));
 const brake=ramp(u,3.31,4.27),reach=ramp(u,3.73,4.29);
 const contact=ramp(u,4.14,land),fold=ramp(u,4.38,5.19);
 const live=still?0:ramp(u,4.84,5.27);
 const since=max(u-land,0);
 const impact=.114*sin(since*12.7)*exp(-since*6.38);
 const s=ramp(u,.05,land);
 const turn=bell(u,1.49,.89)-.42*bell(u,3.46,.65);
 const bank=(-.37*turn+.038*sin(4*u))*(1-contact);
 const yaw=(.069-.28*bell(u,2.26,1.08))*(1-brake)+(small?.28*brake*(1-fold):0);
 const peak=sin(PI*s);
 const startX=min(w*.865,max(w*.57,lunar[0]));
 const x=mix(startX,xEnd,s)+w*peak*(small?.088+.021*sin(1.7*u):.032+.046*sin(1.75*u));
 const maxSize=small?min(w*.216,h*.115):min(w*.115,h*.238);
 const size=mix(rest*.113,rest,ramp(u,0,3.3))+(maxSize-rest)*ramp(u,.8,2.56)*(1-ramp(u,3,4.4));
 const phase=(u<3.12?u*12.53+.47*sin(u*3.86)+.05:38.91+(u-3.12)*9.44-2.65*max(0,u-3.63)**2);
 const beat=(.95-.9*glide)*(1-ramp(u,4.4,4.85));
 const height=mix(lunar[1],yEnd-size*.356,s)+peak*h*(small?-.016:.028)*sin(2.48*u)
   -rest*(.31*bell(u,4.06,.33)+.093)*(1-contact);
 const center=height+.049*size*beat*(-sin(phase-.83))*(1-contact);
 const dt=min(.055,max(0,t-prior));prior=t;
 if(still)sparkles=[];
 if(!still&&u<land){
   const n=Math.floor(dt*58+rand());
   for(let j=0;j<n;j++){
    const side=rand()<.5?1:-1,l=rand(),v=rand();
    sparkles.push({x:x+size*side*l,y:center+size*(.018+v*.17+side*l*bank),vx:(rand()-.5)*size*.6,vy:(rand()-.56)*size*.39,b:t,d:.42+.98*rand(),z:1.4+rand()*size*.029})
   }
 }
 if(!still&&u>=land&&wasFlying){
  for(let j=0;j<36;j++){
   const k=2*PI*rand(),v=width*(.32+rand()*.77);
   sparkles.push({x:x+3*cos(k),y:yEnd,vx:v*cos(k),vy:v*sin(k)*.57,b:t,d:.5+rand()*.91,z:1.8+rand()*4})
  }
 }
 wasFlying=u<land;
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
 g.save();g.globalCompositeOperation='lighter';point(x,center-size*.11,size*.84,.23*ease(u*2)*(1-.43*contact));g.restore();
 g.save();g.globalAlpha=ease(u*2.3);g.translate(x,center);g.scale(size,size);g.rotate(bank);
 if(fold<1){
  g.save();g.translate(0,impact);
  g.globalAlpha*=1-ramp(fold,.77,1);
  wing(g,-1,phase,beat,bank,yaw,brake,fold,small);
  wing(g,1,phase,beat,bank,yaw,brake,fold,small);
  g.restore()
 }
 body(g,u,bank,yaw,brake,fold,reach,impact,live,pointer);
 g.restore()
}

function restart(){
 prior=0;sparkles=[];wasFlying=false;
 hero.dispatchEvent(new Event('postflight'))
}
function ready(){
 if(!owl.naturalWidth||hero.courier)return;
 rig();vanes=Array.from({length:16},(_,n)=>vane(n));
 post.classList.add('postal');hero.courier=flight;
 replay.hidden=false;replay.addEventListener('click',restart);
 restart()
}
if(owl.complete)ready();else owl.addEventListener('load',ready,{once:true})
})();

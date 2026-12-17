(()=>{
'use strict';
const q=s=>document.querySelector(s), hero=q('.hero'),owl=q('#courier'),post=q('#letter'),replay=q('#replay');
const {sin,cos,PI,max,min,exp,abs,pow}=Math;
const clamp=t=>max(0,min(1,t)),ease=t=>clamp(t)**2*(3-2*clamp(t)),mix=(a,b,t)=>a+(b-a)*t;
// Two photographic exposures of one bird. The flight rig uses hinged humerus,
// forearm and primary groups with perspective, delayed tips and wrist recovery.
const rand=Math.random;let sparkles=[],prior=0,wasFlying=false;
const ramp=(t,a,b)=>ease((t-a)/(b-a)),bell=(t,c,r)=>exp(-(((t-c)/r)**2));
let sitting,torso,mask,parts;
function cut(path,x,y,w,h){
 const c=document.createElement('canvas');c.width=w;c.height=h;
 const b=c.getContext('2d');b.translate(-x,-y);
 if(path)b.clip(new Path2D(path));
 b.drawImage(owl,0,0,1254,1254);
 return c
}
function rig(){
 sitting=cut(null,374,452,482,795);
 torso=cut('M518 144 Q536 143 553 91 L695 86 Q711 123 736 147 Q710 214 732 259 L784 309 728 361 563 365 458 313 522 253 Q546 191 518 144Z',450,78,340,300);
 mask=cut('M432 645 L434 458 752 452 770 656 Q632 791 467 703Z',420,452,356,317);
 // Separate shoulder coverts from primary feathers. Local origins are the
 // centre line of the shoulder joint. Spans are signed along the skeleton.
 parts=[-1,1].map(side=>{
  const c=document.createElement('canvas');c.width=545;c.height=323;
  const b=c.getContext('2d');b.scale(side,1);b.translate(-(side<0?541:713),0);
  b.drawImage(owl,0,0,1254,1254);
  b.setTransform(1,0,0,1,0,0);b.globalCompositeOperation='destination-in';
  b.fill(new Path2D('M0 151 L85 112 372 0 545 0 545 300 135 300 83 293 71 282 37 268 0 240Z'));
  return c
 });
}
function wing(g,tex,side,phase,beat,bank,yaw,brake,fold,small){
 g.save();g.scale(side,1);
 const omega=phase+side*.086, rise=(1-cos(omega-.42))*.5;
 const near=side*yaw,back=rise*rise*beat;
 // A partial sweep hides primaries behind the shoulders at touchdown.
 let X=77,Y=190,Z=0;
 const stroke=(lag)=>beat*sin(omega-lag)*(1+.17*side*bank);
 const N=small?20:30;
 for(let i=0;i<N;i++){
  const t=(i+.5)/N;
  const ulna=ramp(t,.19,.44),hand=ramp(t,.52,.73);
  const ang=mix(stroke(.12+.46*ulna+.79*hand)*(.49+.17*ulna+.26*hand)-brake*(.28+.18*hand),.93,fold);
  const sweep=mix(.16+back*(.29+hand*.48)-ulna*.29+hand*.25+near,1.49,fold);
  const twist=1-.28*back-.22*fold+.13*brake;
  const step=543/N;
  const k=1/(1+Z/1510), rise0=190-t*81;
  const dx=step*cos(ang)*cos(sweep),dy=step*(sin(ang)+.075*sin(sweep)),dz=step*cos(ang)*sin(sweep);
  const k2=1/(1+(Z+dz)/1510);
  const nx=(X+dx)*k2,ny=(Y+dy-190)*k2+190;
  const vx=X*k,vy=(Y-190)*k+190;
  const s=i*step;
  const roll=(ang*.47)*(1-.8*fold);
  const tx=-sin(roll)*twist*k,ty=cos(roll)*twist*k;
  const xx=(nx-vx)/step+.15*tx,xy=(ny-vy)/step+.15*(ty-1);
  // Overlap seams in the covert row while preserving individual tips.
  g.save();
  g.transform(xx,xy,tx,ty,vx-tx*rise0,vy-ty*rise0-(190-rise0));
  g.drawImage(tex,s,0,step+3.1,323,0,0,step+3.1,323);
  g.restore();X+=dx;Y+=dy;Z+=dz
 }
 g.restore()
}
function bird(g,u,bank,yaw,brake,fold,reach,impact,live,pointer,phase,beat,small){
 const perch=ramp(u,3.98,4.52), t=u-4.45;
 const breathe=live*.006*sin(t*2.72);
 const look=live*(.16*bell(u,5.51,.44)+.055*sin(t*1.41)-.108*pointer.x+.23*bell((u-5)%13,7.44,.86));
 const tilt=live*.022*sin(t*1.2);
 g.save();g.translate(0,impact);
 if(fold<1){
  g.save();g.scale(1/382,1/382);g.translate(0,-195);
  g.globalAlpha*=1-ramp(fold,.66,.99);
  wing(g,parts[0],-1,phase,beat,bank,yaw,brake,fold,small);
  wing(g,parts[1],1,phase,beat,bank,yaw,brake,fold,small);
  g.restore()
 }
 if(perch<1){
  g.save();g.globalAlpha*=1-ramp(perch,.48,1);
  g.translate(.06*yaw,.03*brake);g.rotate(-bank*.72-.02*yaw);g.scale(1/382,1/382);
  g.drawImage(torso,-177,-117);g.restore()
 }
 if(perch>0){
  g.save();g.globalAlpha*=ramp(perch,0,.62);
  // The head stays at a consistent height as the feet reach down.
  g.translate(0,.388-impact);g.scale((1.14-.14*perch)/798,(1+breathe+.7*impact)/798);g.rotate(tilt*.3);
  g.drawImage(sitting,-244,-748);
  if(live){
   g.save();g.translate(-27,-622);g.rotate(look);g.drawImage(mask,-171,-126);g.restore()
  }
  g.restore()
 }
 g.restore()
}

function flight({ctx:g,t,still,w,h,small,ex,ey,lunar,pointer,point,star}){
 const u=still?8:t,land=4.44;
 if(u<.015)return;
 const width=post.offsetWidth;
 const rest=min(width*.92,h*(small?.125:.185));
 const xEnd=ex-.015*width,yEnd=ey-.243*width;
 const glide=ramp(u,1.26,1.81)*(1-ramp(u,2.88,3.54));
 const brake=ramp(u,3.31,4.27),reach=ramp(u,3.73,4.29);
 const contact=ramp(u,4.14,land),fold=ramp(u,4.38,5.19);
 const live=still?0:ramp(u,4.84,5.27);
 const since=max(u-land,0);
 const impact=.114*sin(since*12.7)*exp(-since*6.38);
 const s=ramp(u,.05,land);
 const turn=bell(u,1.49,.89)-.42*bell(u,3.46,.65);
 const bank=(-.27*turn+.038*sin(4*u))*(1-contact);
 const yaw=(.069-.28*bell(u,2.26,1.08))*(1-brake)+(small?.28*brake*(1-fold):0);
 const peak=sin(PI*s);
 const startX=min(w*.865,max(w*.57,lunar[0]));
 const x=mix(startX,xEnd,s)+w*peak*(small?.102+.021*sin(1.7*u):.032+.046*sin(1.75*u));
 const maxSize=small?min(w*.216,h*.115):min(w*.118,h*.228);
 const size=mix(rest*.14,rest,ramp(u,0,3.3))+(maxSize-rest)*ramp(u,.8,2.56)*(1-ramp(u,3,4.4));
 const phase=(u<3.12?u*12.53+.47*sin(u*3.86)+.05:38.91+(u-3.12)*9.44-2.65*max(0,u-3.63)**2);
 const beat=(.95-.9*glide)*(1-ramp(u,4.4,4.85));
 const height=mix(lunar[1],yEnd-size*.382,s)+peak*h*(small?-.016:.028)*sin(2.48*u)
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
 g.save();g.globalCompositeOperation='lighter';point(x,center-size*.11,size*.76,.12*ease(u*2)*(1-.43*contact));g.restore();
 g.save();g.globalAlpha=ease(u*2.3);g.translate(x,center);g.scale(size,size);g.rotate(bank);
 bird(g,u,bank,yaw,brake,fold,reach,impact,live,pointer,phase,beat,small);
 g.restore()
}
function restart(){
 prior=0;sparkles=[];wasFlying=false;
 hero.dispatchEvent(new Event('postflight'))
}
function ready(){
 if(!owl.naturalWidth||hero.courier)return;
 rig();
 post.classList.add('postal');hero.courier=flight;
 replay.hidden=false;replay.addEventListener('click',restart);
 restart()
}
if(owl.complete)ready();else owl.addEventListener('load',ready,{once:true})
})();

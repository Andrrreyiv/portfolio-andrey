/* The wind carries sealed letters behind the courier. All motion uses scene time. */
(()=>{
'use strict';
const hero=document.querySelector('.hero');
const {PI,sin,cos,min,max}=Math;
// Period, phase, scale and four control points, ordered from distant to near.
const wide=[
 [16,.53,.34,1.04,.28,.84,.12,.59,.22,.46,.18],
 [13,.28,.42,.67,.34,.50,.23,.64,.59,.39,.75],
 [18,.78,.49,.95,.43,.70,.25,.58,.11,.45,.28],
 [11,.56,.63,.77,.21,.45,.16,.60,.82,.45,.86],
 [14,.54,.76,.135,.84,.075,.82,.02,.66,-.05,.44],
 [12,.43,1,1.08,.76,.86,.54,.88,.36,1.05,.17]
];
const narrow=[
 [14,.72,.44,.98,.18,.74,.35,.65,.13,.32,.19],
 [13,.38,.55,1.04,.36,.76,.19,.68,.44,.48,.42],
 [10,.81,.79,.38,.19,.60,.11,.83,.34,1.09,.20],
 [11,.32,1,1.10,.28,.84,.36,.90,.46,.46,.415]
];
const fade=x=>{x=max(0,min(1,x));return x*x*(3-2*x)};
// Each corner and fold is projected independently. Raised wax catches the moonlight.
function envelope(g,size,roll,yaw,pitch){
 const cy=cos(yaw),sy=sin(yaw),cx=cos(pitch),sx=sin(pitch);
 function project(x,y,z=0){
  const d=y*sx+z*cx,k=size/(1+(d*cy-x*sy)*.44);
  return [(x*cy+d*sy)*k,(y*cx-z*sx)*k]
 }
 const a=project(-.5,-.295),b=project(.5,-.295),c=project(.5,.295),d=project(-.5,.295);
 g.rotate(roll);
 function panel(points,colors,edge){
  const fill=g.createLinearGradient(...points[0],...points[2]);
  colors.forEach((v,i)=>fill.addColorStop(i/(colors.length-1),v));
  g.beginPath();for(const p of points)g.lineTo(...p);g.closePath();
  g.fillStyle=fill;g.fill();g.strokeStyle=edge;g.stroke()
 }
 g.lineJoin='round';g.lineWidth=max(.5,size*.013);
 panel([a,b,c,d],['#dbaf71','#fff0c7','#c28c54'],'#7c5235');
 panel([d,project(0,-.038,-.012),c],['#ffebc1','#ffe1a1','#c78f50'],'#95643a');
 panel([a,b,project(.035,.12,-.03),project(-.035,.12,-.03)],['#f5cb88','#fff1c8','#e0a961'],'#764323');
 g.strokeStyle='#fff4d5';g.lineWidth=max(.48,size*.01);
 g.beginPath();g.moveTo(...d);g.lineTo(...a);g.lineTo(...b);g.stroke();
 const [x,y]=project(0,.067,-.043),u=project(.105,.067,-.043),v=project(0,.172,-.043);
 g.transform(u[0]-x,u[1]-y,v[0]-x,v[1]-y,x,y);
 const wax=g.createRadialGradient(-.36,-.45,.05,0,0,1.07);
 ['#ffb368','#c83215','#8c0f12','#460912'].forEach((col,i)=>wax.addColorStop(i/3,col));
 g.beginPath();g.arc(0,0,1,0,2*PI);g.fillStyle=wax;g.fill();
 if(size>31){
  g.lineWidth=.09;g.beginPath();g.arc(0,0,.71,0,2*PI);g.strokeStyle='#e77839';g.stroke();
  g.beginPath();
  for(let i=0;i<8;i++){const r=i%2?.15:.52;g.lineTo(r*sin(i*PI/4),r*cos(i*PI/4))}
  g.fillStyle='#ffcb70';g.fill()
 }
}
hero.mail=({ctx:g,t,w,h,small,pointer})=>{
 const routes=small?narrow:wide;
 const width=small?min(66,w*.124,h*.067):min(100,w*.062,h*.098);
 for(let i=0;i<routes.length;i++){
  const [period,phase,z,ax,ay,bx,by,cx,cy,dx,dy]=routes[i];
  const u=(t/period+phase)%1,v=1-u;
  const arc=(a,b,c,d)=>v*v*v*a+3*v*v*u*b+3*v*u*u*c+u*u*u*d;
  const wind=2*PI*u+i*1.97,flutter=t*1.65+i*3.71;
  const x=w*arc(ax,bx,cx,dx)+width*(.23*sin(2*wind)+.21*pointer.x*z);
  const y=h*arc(ay,by,cy,dy)+width*(.31*cos(wind*2.7)+.13*sin(flutter)+.18*pointer.y*z);
  const size=width*z*(.86+.25*sin(PI*u)+.08*cos(2*wind));
  const roll=.45*sin(wind*1.77)+.25*sin(flutter*.74);
  const yaw=.73*sin(wind*1.3)+.27*sin(flutter);
  const pitch=.69*cos(wind*2.2)+.32*sin(flutter*1.39);
  const opacity=fade(u*7)*fade(v*7)*(.32+.65*z)*(.79+.21*cos(yaw-pitch));
  if(opacity<.012)continue;
  g.save();g.globalCompositeOperation='source-over';g.globalAlpha=opacity;
  g.translate(x,y);
  envelope(g,size,roll,yaw,pitch);
  g.restore()
 }
};
})();

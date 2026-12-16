(() => {
  'use strict';
  const canvas = document.querySelector('#race');
  if (!canvas) return;
  const g = canvas.getContext('2d');
  if (!g) return;
  const root = document.documentElement;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const {sin,cos,PI,min,max,exp,abs} = Math;
  const tau = 2*PI, period = 13.2;
  const phase = t => t - Math.floor(t/period)*period;
  const clamp = x => min(1,max(0,x));
  let seed=6082;
  const random = () => (seed=seed*16807%2147483647)/2147483647;
  const samples = n => Array.from({length:n},()=>[random(),random(),random(),random()]);
  const dust=samples(116), crowd=samples(240), twigs=samples(180);
  const lamp=document.createElement('canvas');
  lamp.width=lamp.height=96;
  const l=lamp.getContext('2d');
  const stops=(grad,colors)=>{
    colors.forEach((v,i)=>grad.addColorStop(i/(colors.length-1),v));
    return grad;
  };
  l.fillStyle=stops(l.createRadialGradient(48,48,0,48,48,48),
    ['#fff8c7','#ffc55280','#ff902430','#fa69100e','#f9480800']);
  l.fillRect(0,0,96,96);
  const shine=(x,y,r,s=r)=>g.drawImage(lamp,x-r,y-s,2*r,2*s);
  function spark(x,y,r) {
    shine(x,y,r*5);
    g.fillStyle='#fff7cc';
    g.fillRect(x-r*.5,y-r,r,2*r);
    g.fillRect(x-r,y-r*.35,2*r,.7*r);
  }
  function line(color,width,...pts) {
    g.beginPath();
    g.moveTo(...pts[0]);
    if(pts.length===4) g.bezierCurveTo(...pts[1],...pts[2],...pts[3]);
    else if(pts.length===3) g.quadraticCurveTo(...pts[1],...pts[2]);
    else g.lineTo(...pts[1]);
    g.strokeStyle=color;g.lineWidth=width;g.stroke();
  }
  let w,h,unit,rx,ry,radius,ball,flight,time=0,frame=0,last=0,visible=false;
  // Time-keyed Hermite curves. Off-screen breaks jump only while the props
  // and their trails are clear of the crop. Endpoints share a tangent.
  function curve(keys) {
    const n=keys.length-1;
    const slopes=keys.map((p,i)=>{
      const a=keys[i===0?n-1:i-1],b=keys[i===n?1:i+1];
      const dt=b[0]-a[0]+((i===0||i===n)?period:0);
      return p.map((v,k)=>(b[k]-a[k])/dt);
    });
    return t=>{
      t=phase(t);
      let i=0;
      while(i<n-1 && t>=keys[i+1][0]) i++;
      const a=keys[i],b=keys[i+1],dt=b[0]-a[0],u=(t-a[0])/dt,v=1-u;
      const at=k=>a[k]+(b[k]-a[k])*u*u*(3-2*u)+dt*u*v*(slopes[i][k]*v-slopes[i+1][k]*u);
      return {x:w*at(1),y:h*at(2),size:unit*at(3),yaw:a.length>4?at(4):0};
    };
  }
  function resize() {
    w=canvas.clientWidth;h=canvas.clientHeight;
    if(!w||!h) return;
    const d=min(devicePixelRatio,2,2880/w);
    canvas.width=w*d;canvas.height=h*d;
    g.setTransform(d,0,0,d,0,0);
    g.lineJoin=g.lineCap='round';
    const k=max(w/2172,h/724);
    rx=.7*w+(1651-2172*.7)*k;ry=.5*h-96*k;radius=47*k;
    unit=min(w*.79,h*1.52);
    const goal=rx/w;
    ball=curve([
      [0,.725,.34,.8],[.63,.812,.268,.51],[1.24,.937,.43,.32],
      [1.73,.94,.495,.21],[2.30,goal,ry/h,.19],[2.86,.579,.275,.25],
      [3.7,.32,.49,.33],[4.4,.103,.38,.43],[4.86,.12,.43,.51],
      [5.48,.336,.655,.67],[6.26,.627,.372,.85],[6.92,.78,.284,1.19],
      [7.56,1.121,.6,1.88],[8,1.58,.78,2],[8.65,1.6,.57,.4],
      [9.58,1.24,.35,.3],[10.26,.755,.45,.365],[11.28,.208,.25,.42],
      [11.77,.164,.39,.59],[12.35,.355,.57,.75],[period,.725,.34,.8]
    ]);
    // Radius of turn and timing differ from the ball. The handle aims into
    // the bend while the brush is still travelling along its old heading.
    flight=curve([
      [0,.372,.525,.815,.18],[.8,.634,.365,.54,.49],
      [1.42,.84,.443,.29,.88],[2.07,.913,.57,.212,1.62],
      [2.91,goal,ry/h,.192,2.95],[3.57,.515,.36,.243,3.2],
      [4.57,.234,.476,.353,3.49],[5.16,.135,.469,.448,4.14],
      [5.51,.138,.545,.56,4.93],[6.22,.334,.588,.702,5.97],
      [6.97,.497,.428,.924,6.17],[7.38,.614,.415,1.13,6.1],
      [8.14,1.54,.668,1.89,6.22],[8.76,2.58,.6,2.01,6.25],
      [9.4,2.62,.73,1.8,6.24],[10.17,-1.23,.77,.27,.1],
      [10.8,-1.13,.77,.28,-.35],[11.5,-.35,.47,.42,-.45],
      [12.13,.011,.526,.588,-.43],[12.65,.18,.62,.768,-.14],
      [period,.372,.525,.815,.18]
    ]);
    sync();
  }
  // Local camera basis for the handle, brass hoops and the willow bundle.
  // Normal and binormal exchange depth on a turn so the shaft never flips.
  function pose(t) {
    if(phase(t)>9.35 && phase(t)<10.3) return null;
    const p=flight(t);
    if(p.x<-.75*p.size||p.x>w+.75*p.size) return null;
    const a=flight(t-.14), b=flight(t+.24);
    const pitch=Math.atan2(b.y-a.y,Math.hypot(b.x-a.x,.068*w))*.86;
    const sy=sin(p.yaw),cy=cos(p.yaw),cp=cos(pitch),sp=sin(pitch);
    const s=p.size/680;
    const project=(x,y=0,z=0)=>{
      const u=x*cp-y*sp;
      const k=s/(1+(sy*u+cy*z)*.00044);
      return [p.x+k*(cy*u-sy*z),p.y+k*(x*sp+y*cp)];
    };
    const lag=flight(t-.22), lead=flight(t+.22);
    const flex=(lead.y+lag.y-2*p.y)/h;
    const tip=project(-321,12+132*flex,51*sin(lag.yaw-p.yaw));
    return {...p,s,project,tip,flex,sy,cy,lag};
  }
  const wood=['#2c171d','#552323','#8b4329','#c87c44','#efb869','#a05632','#4b231b'];
  const gold=['#27171a','#d1883b','#fff7cc','#b97028','#633315','#ffe8a0','#472114'];
  function broom(p,t) {
    const {s,project:P,flex,sy,cy,yaw,lag}=p;
    const ring=(x,y,r,width)=>{
      const [a,b]=P(x,y);
      const grad=stops(g.createLinearGradient(a,b-r*s,a,b+r*s),gold);
      g.beginPath();
      g.ellipse(a,b,s*max(1,r*abs(sy)),s*r,0,0,tau);
      g.fillStyle=grad;g.fill();g.strokeStyle='#321c18';g.lineWidth=(width+2.3)*s;g.stroke();
      g.strokeStyle=grad;g.lineWidth=s*width;g.stroke();
    };
    function brush() {
      const sway=51*sin(lag.yaw-yaw);
      for(const [a,b,c,d] of twigs) {
        const angle=a*tau,rad=42+20*b,u=cos(angle)*rad,v=sin(angle)*rad;
        const x=-270-c*68-abs(u)*.32;
        const tip=P(x,u+26*d+132*flex+6*sin(23*tau*t/period+d*10),v+sway);
        const stroke=[P(-99,u*.16,v*.16),P(-177,u*1.35-17,v*1.16),
          P(-213,u*.55+24*c+63*flex,v*.86+sway*.61),tip];
        const shade=Math.floor(max(0,min(5,1.25+d*2.5-u*.022)));
        line('#351a1b',s*(2.45+b*3.65),...stroke);
        line(wood[shade],s*(.95+b*3.65),...stroke);
        if(c>.41) line(u<0?'#ffe9a49c':'#daa15a80',s*.71,...stroke);
        if(b>.74) line(wood[shade],s*1.13,tip,P(x-8,u+26*d+132*flex,v+sway),P(x-23,u*1.25+26*d+132*flex,v+sway));
      }
    }
    function shaft() {
      const shaftLine=(y,color,width)=>{
        line(color,s*width,P(-122,y),P(-42,y-1),P(-15,y+42),P(92,y+9));
        line(color,s*width,P(92,y+9),P(221,y-31),P(294,y-6),P(333,y-32));
      };
      shaftLine(0,'#2b1517',30);
      for(let j=11;j>=-11;j-=2) {
        const k=Math.round(2.5-j*.18+.59*cos(j*2.7));
        shaftLine(j,wood[k],4.8);
      }
      shaftLine(-11.4,'#ffe5a4',2.2);
      shaftLine(-5,'#733619',1.3);
      for(let j=0;j<20;j++) {
        const [a,b,c]=twigs[j],y=-10+j;
        const colour=c<.51?'#ffc48380':'#4b1618a6';
        line(colour,s*(.42+a*.8),P(-106,y),P(-43,y+7*b),P(-15,y+35+8*a),P(92,y+9));
        line(colour,s*(.48+b*.73),P(92,y+9),P(221,y-33+5*b),P(294,y-6),P(333,y-32));
      }
      line('#c57a42',s*13,P(317,-21),P(330,-25),P(336,-34));
      line('#ffe197',s*2,P(316,-27),P(332,-34),P(336,-40));
      for(let j=0;j<10;j++) ring(201+6*j,-12-j*.35,14,4);
      ring(196,-12,16,6);ring(262,-16,16,6);ring(305,-21,14,5);
    }
    if(sy>0) shaft();
    brush();
    ring(-154,-2,31,8);ring(-139,-2,27,6);ring(-110,0,21,19);
    if(sy<=0) shaft();
    ring(-92,0,17,6);
    const [x,y]=P(-110,0,-22*cy);
    g.save();g.globalCompositeOperation='lighter';
    spark(x,y,s*(5+sin(7*t)));
    g.restore();
  }
  function orb(t,p) {
    const r=(4.3+p.size*.021)*min(1,w/640+.26);
    const d=sin(52*tau*t/period);
    const tilt=.27*sin(tau*t*6/period);
    g.save();g.translate(p.x,p.y);g.rotate(tilt);g.scale(r,r);
    g.save();g.globalCompositeOperation='lighter';shine(0,0,5.1);g.restore();
    // Curved overlapping vanes with a flexible tip. The beat changes both
    // span and elevation, with the rim catching light on the upstroke.
    for(const side of [-1,1]) {
      g.save();g.scale(side,1);g.translate(.74,-.23);g.rotate(.39*d-.26);
      const sheen=stops(g.createLinearGradient(0,-2.4,1,.65),
        ['#fff8d8','#e6fbfac9','#83c2e0be','#ffe4a8']);
      for(let i=3;i>=0;i--) {
        const x=3.35-i*.54,y=-1.52+i*.57+.3*sin(tau*52*t/period-.9);
        g.beginPath();g.moveTo(0,0);
        g.bezierCurveTo(.75,-.99,x-.93,y-.66,x,y);
        g.bezierCurveTo(x-.47,y+.57,.98,.44,0,0);
        g.fillStyle=sheen;g.fill();g.lineWidth=.055;g.strokeStyle='#fff3c2';g.stroke();
        line('#92703a99',.034,[0,0],[1,-.28],[x,y]);
      }
      g.restore();
    }
    g.fillStyle=stops(g.createRadialGradient(-.38,-.48,.06,0,0,1.04),
      ['#fffddc','#ffd569','#ed9223','#73320c','#ffbd3d']);
    g.beginPath();g.arc(0,0,1,0,tau);g.fill();g.lineWidth=.056;g.strokeStyle='#ffeab0';g.stroke();
    for(const k of [-1,1]) {
      line('#692904',.061,[k*.97,-.24],[k*.42,-.19],[0,.49]);
      line('#ffe795',.045,[k*.97,-.17],[k*.42,-.12],[0,.56]);
    }
    spark(-.41,-.49,.18+.07*cos(tau*9*t/period));
    g.restore();
  }
  // Three heights of shell. Each ember has an initial velocity, drag
  // and gravity. The field below catches only the warm light of the burst.
  const shells=[
    [2.30,0,0,.24],[3.32,.29,.315,.16],
    [7.74,.34,.326,.286],[8.26,.726,.36,.25],
    [8.83,.535,.316,.326],[9.13,.37,.45,.152],[9.63,.19,.425,.17],[10.19,.815,.29,.19],
    [12.69,.258,.304,.197]
  ];
  function stands(t) {
    const k=max(w/2172,h/724);
    for(const [a,b,c,d] of crowd) {
      const x=w*a;
      const y=h*.5+k*(203+50*b-79*Math.pow(abs((x-.7*w)/k+434)/1086,5));
      const wave=exp(-(((t-2.27-2*(1-a))/.32)**2))+exp(-(((t-8-2.6*a)/.63)**2));
      g.globalAlpha=clamp(.19+.26*cos(d*19+tau*t*9/period)+wave*.89);
      shine(x,y,(2+c*5)*min(1,w/700+.18)*(1+wave*.51));
    }
    for(const [start,x,y,size] of shells) {
      const age=phase(t-start+.72)-.72;
      if(age>2.05) continue;
      const cx=x?x*w:rx,cy=x?y*h:ry,r=h*size;
      if(age<0) {
        if(x) {
          const u=(age+.72)/.72;
          for(let j=0;j<12;j++) {
            const q=max(0,u-j*.012);
            g.globalAlpha=clamp(q*7)*(1-j/12);
            spark(cx+r*.35*(1-q),cy+(.79*h-cy)*(1-q)**1.39,1.8-j*.10);
          }
        }
        continue;
      }
      const flash=exp(-3.9*age);
      g.globalAlpha=.84*flash;shine(cx,cy,r*1.65);
      g.globalAlpha=.49*exp(-2.2*age);shine(cx,.79*h,r*2.35,.27*h);
      shine(cx,.865*h,r*1.5,.06*h);
      if(!x) {
        g.beginPath();g.arc(cx,cy,radius,0,tau);
        g.strokeStyle='#ffdc78';g.lineWidth=3.4;g.globalAlpha=exp(-2*age);g.stroke();
      }
      const speed=(1-exp(-1.85*age))*r*1.14,fall=age*age*r*.19;
      let j=0;
      for(const [a,b,c,d] of dust) {
        const f=clamp((1.11+c*.91-age)*1.13);
        if(!f) continue;
        const arc=(a+start)*tau, vx=cos(arc),vy=sin(arc);
        const dist=(x?0:radius)+speed*(.24+.79*b);
        const px=cx+vx*dist,py=cy+vy*dist+fall;
        g.globalAlpha=f*(.75+.23*sin(age*12+d*32));
        const trail=min(.81*dist,exp(-1.27*age)*r*(.15+.61*b));
        if(j++%3!==0) line(c>.72?'#b4eaffcf':'#ffb54bcc',.62+d*.88,
          [px,py],[px-vx*trail*.55,py-vy*trail*.55-age*r*.02],
          [px-vx*trail,py-vy*trail-age*r*.032]);
        spark(px,py,(.52+1.85*d)*(.52+.48*f)*min(1.17,w/950+.33));
      }
    }
  }
  function race(t) {
    t=phase(t);
    g.clearRect(0,0,w,h);
    const p=pose(t),orbital=ball(t);
    g.save();g.globalCompositeOperation='lighter';
    stands(t);
    // Stagger the emission times so the flecks drift after leaving the brush.
    const trails=Array.from({length:29},(_,i)=>pose(t-i*.029));
    for(let i=0;i<dust.length;i++) {
      const [u,b,c,d]=dust[i],index=Math.floor(28*u);
      const q=trails[index],next=trails[index+1],f=28*u-index;
      g.globalAlpha=(1-u)**1.6*(.73+.26*cos(tau*t*27/period+d*32));
      if(q && next) {
        const x=q.tip[0]*(1-f)+next.tip[0]*f;
        const y=q.tip[1]*(1-f)+next.tip[1]*f;
        const spread=q.size*(.14+.24*u);
        spark(x+(b-.5)*spread*.61,y+(c-.5)*spread+u*u*37,(.85+2.71*d)*min(1.35,.4+q.s));
      }
      if(i<58) {
        const a=ball(t-u*.49);
        spark(a.x+(b-.5)*18*u,a.y+(c-.5)*(7+25*u),.69+1.38*d);
      }
    }
    g.restore();
    if(p) broom(p,t);
    if(orbital.x>-.44*w && orbital.x<1.44*w) orb(t,orbital);
  }
  function tick(now) {
    if(last) time=phase(time+min(.055,(now-last)/1000));
    last=now;race(time);
    frame=requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);last=0;
    if(!w||!h||document.hidden||!visible) return;
    if(motion.matches) time=0;
    race(time);
    if(!motion.matches && !root.classList.contains('still')) frame=requestAnimationFrame(tick);
  }
  canvas.closest('.arena').addEventListener('race-replay',()=>{time=0;sync();});
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();}).observe(canvas);
  new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['class']});
  motion.addEventListener('change',sync);
  document.addEventListener('visibilitychange',sync);
})();

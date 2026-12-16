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
  const dust=samples(116), crowd=samples(240), twigs=samples(116);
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
    const s=p.size/680*(.65+.08*clamp((720-w)/400));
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
  const gold=['#613612','#e4a247','#fff6bd','#b56925','#55301b','#f2bf6a','#632c0e'];
  const hide=['#291622','#9c4920','#c88341','#72301d','#37161b','#6d3021','#231419'];
  const bark=['#321721','#53241b','#73301e','#894024','#a75b2c','#c17b3d','#ebb566'];
  const blend=(a,b,f)=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];
  function broom(p,t) {
    const {s,project:P,flex,sy,yaw,lag}=p;
    const fine=s>.35;
    function brush() {
      const sway=51*sin(lag.yaw-yaw), bend=132*flex;
      // The dense inner bundle carries the shadow. Longer switch tips split
      // into separate sprays, lagging slightly behind the binding on a turn.
      const base=P(-110,1), top=P(-191,-54), foot=P(-191,42);
      g.fillStyle=stops(g.createLinearGradient(...top,...foot),
        ['#a45222','#62311e','#3d1c19','#220f18','#763820']);
      g.beginPath();g.moveTo(...base);
      g.bezierCurveTo(...P(-166,-41),...P(-206,-53+bend*.3,sway*.4),...P(-293,12+bend*.81,sway*.85));
      g.bezierCurveTo(...P(-223,44+bend*.5,sway*.5),...P(-178,32),...base);
      g.fill();
      for(let j=0;j<(fine?twigs.length:52);j++) {
        const [a,b,c,d]=twigs[j], u=2*a-1, z=(2*b-1)*Math.sqrt(1-u*u);
        const outer=j%7===0, r=outer?1.17:.96;
        const x=-267-76*c+18*abs(u)-(outer?13:0);
        const wind=sin(23*tau*t/period+10*d)*(outer?6:3);
        const y=16+u*(52-27*c)*r+wind+bend-15*c*c;
        const A=P(-107,1+u*11,z*10), B=P(-167,-20+u*49*r,z*39);
        const C=P(-205,-13+u*64*r+19*d+bend*.5,z*43+sway*.5), D=P(x,y,z*22+sway);
        const shade=min(6,max(0,Math.floor(2.5-u*1.95+d*2.7-1.6*b)));
        const width=s*(1.9+2.2*b)*(fine?1:1.55);
        line('#240f18b0',width+.38*s,A,B,C,D);
        line(bark[shade],width*.76,A,B,C,D);
        if(!fine && d>.68) line('#f8c07199',1.14*s,A,B,C,D);
        if(fine && (d>.43||outer)) {
          line(u<0?'#ffe5a986':'#e3995466',.79*s,A,B,C,D);
          const E=P(x-11-18*b,y+(d-.5)*16-3,z*26+sway);
          line(bark[shade],1.22*s,D,P(x-7,y+1,z*23+sway),E);
          if(outer) line('#d68e4e',.86*s,D,P(x-11,y+2,z*22+sway),P(x-17,y+wind+3,z*23+sway));
        }
      }
    }
    // Project the ferrules onto the local tangent. The exposed end of each
    // sleeve changes sides as the broom banks towards the viewer.
    function band(x,y,slope,r,len,palette=gold,engraved=false) {
      const [a,b]=P(x,y),[c,d]=P(x+1,y+slope);
      const half=len*.5*Math.hypot(c-a,d-b)/s;
      const cap=r*abs(sy)*.91;
      g.save();g.translate(a,b);g.rotate(Math.atan2(d-b,c-a));g.scale(s,p.cy<0?-s:s);
      const paint=stops(g.createLinearGradient(0,-r,0,r),palette);
      g.fillStyle=paint;
      g.beginPath();g.moveTo(-half,-r);g.lineTo(half,-r);
      g.bezierCurveTo(half+1.33*cap,-r,half+1.33*cap,r,half,r);
      g.lineTo(-half,r);
      g.bezierCurveTo(-half-1.33*cap,r,-half-1.33*cap,-r,-half,-r);
      g.closePath();g.lineWidth=1.65;g.strokeStyle='#24111a';g.stroke();g.fill();
      if(cap>.55){
        g.beginPath();g.ellipse(sy>0?-half:half,0,cap,r*.94,0,0,tau);
        g.fillStyle='#2c101a82';g.fill();
      }
      if(engraved && fine) {
        for(const side of [-1,1]) {
          const k=side*(half-2.8);
          line('#4f2116',1.8,[k,-r],[k+sy*r*.86,0],[k,r]);
          line('#ffe4a6',.82,[k+1,-r],[k+1+sy*r*.86,0],[k+1,r]);
        }
        for(let j=-1;j<=1;j++){
          const v=j*r*.52,h=sy*r*.37;
          g.beginPath();g.moveTo(h,v-4);g.lineTo(h+4,v);
          g.lineTo(h,v+4);g.lineTo(h-4,v);g.closePath();
          g.fillStyle='#173944';g.fill();g.lineWidth=.9;g.strokeStyle='#fff7c0';g.stroke();
        }
      }
      g.restore();
    }
    function shaft() {
      // Split walnut grain drifts around the crook, with a slender tip
      // and a reflected amber line along the shadow side.
      function grain(y,col,width,drift=0) {
        g.beginPath();g.moveTo(...P(-114,y));
        g.bezierCurveTo(...P(-49,y-2+drift),...P(-8,y+39),...P(92,y*.81+9));
        g.bezierCurveTo(...P(196,y*.8-22+drift),...P(281,y-5),...P(329,y*.62-32));
        g.lineWidth=width*s;g.strokeStyle=col;g.stroke();
      }
      grain(0,'#2c1218',20);
      grain(-.8,'#70321b',17);
      grain(-3,'#a85629',12);
      grain(-5,'#ce8341',7);
      grain(-7,'#ffd680',2.4);
      grain(6,'#a85629',1.6);
      if(fine) {
        for(let j=0;j<14;j++){
          const [a,b,c]=twigs[j];
          grain(-7+15*a,c>.48?'#ffcf8180':'#3f12157d',.5+.81*c,(b-.5)*9);
        }
        for(const side of [-1,1]) {
          line('#5c281c',1.3*s,P(-46,12),P(-7,17+side*7),P(6,23+side*2),P(48,18));
          line('#ffe197',.8*s,P(15,13),P(29,12+side*3),P(50,12+side*2),P(83,5));
        }
      }
      // Leather grip between milled brass stops.
      for(let j=0;j<9;j++) band(197+j*7.1,-9-j*.42,-.19,11,7.1,hide);
      band(188,-8,-.095,12.6,7);band(260,-13,-.09,12.6,7);
      band(179,-7,-.1,10.6,2.4);band(268,-14,-.12,10.6,2.4);
      band(316,-26,-.43,10.4,8);band(329,-32,-.51,9.3,9);
    }
    function ferrules(){
      band(-156,-3,.03,32,6);
      for(let i=0;i<5;i++) band(-149+i*5,-3+i*.55,-.075,30-i*2.1,5,hide);
      band(-123,0,.03,22,6);
      band(-109,0,.035,19,19,gold,true);
      band(-95,1,.05,14,5);
      band(-85,2,.07,11.4,3);
      const [x,y]=P(-112,-10,-14*p.cy);
      g.save();g.globalCompositeOperation='lighter';
      spark(x,y,s*(3.25+sin(15*tau*t/period)));
      g.restore();
    }
    if(sy>.83){shaft();ferrules();brush();}
    else{brush();shaft();ferrules();}
  }
  function orb(t,p) {
    const r=(3.45+p.size*.0136)*min(1,w/640+.29);
    const beat=52*tau*t/period, d=sin(beat), tilt=.27*sin(tau*t*6/period);
    g.save();g.translate(p.x,p.y);g.rotate(tilt);g.scale(r,r);
    g.save();g.globalCompositeOperation='lighter';shine(0,0,4.7);g.restore();
    // Primaries fan around a brass hinge. Flexible tips trail the downbeat.
    for(const side of [-1,1]) {
      g.save();g.scale(side,1);g.translate(.78,-.18);g.rotate(.39*d-.26);
      g.scale(.94+.06*cos(beat),.86+.14*d);
      const moon=stops(g.createLinearGradient(0,.35,1.3,-1.62),
        ['#ca8b45','#fff2c2','#a3ccdd','#efffff','#fff6c4']);
      const lag=.39*sin(beat-1);
      const n=r<7?5:7;
      for(let i=n-1;i>=0;i--) {
        const f=i/(n-1), x=3.36-f*1.94, y=-1.52+2.03*f+lag*(1-f);
        const mid=[x*.56,y*.45-.38+f*.23];
        g.beginPath();g.moveTo(0,0);
        g.bezierCurveTo(.47,-.54+f*.46,x*.59,y-.34,x,y);
        g.bezierCurveTo(x*.62,y+.54,.89,.26+f*.28,0,0);
        g.fillStyle=moon;g.fill();g.lineWidth=.043;g.strokeStyle='#ffeab9';g.stroke();
        line('#725325bf',.044,[0,0],mid,[x,y]);
        line('#fffde4',.025,[0,-.035],[mid[0],mid[1]-.045],[x,y]);
        if(r>9) {
          g.beginPath();
          for(let k=1;k<=5;k++){
            const q=.22+k*.105;
            const a=blend([0,0],mid,q), b=blend(mid,[x,y],q);
            const [u,v]=blend(a,b,q);
            g.moveTo(u,v);g.lineTo(u+.28,v+(b[1]-a[1])*.16+.116);
          }
          g.lineWidth=.022;g.strokeStyle='#69431d96';g.stroke();
        }
      }
      line('#713915',.22,[0,0],[.31,-.29],[.85,-.35]);
      line('#fff4ab',.11,[0,-.06],[.32,-.35],[.85,-.38]);
      g.restore();
    }
    g.fillStyle=stops(g.createRadialGradient(-.36,-.46,.04,0,0,1.02),
      ['#fffdf2','#ffe282','#df9121','#9d4c12','#54220b','#f7a930','#ffdf7b']);
    g.beginPath();g.arc(0,0,1,0,tau);g.fill();g.lineWidth=.057;g.strokeStyle='#fff0bb';g.stroke();
    g.save();g.clip();
    for(const k of [-1,1]) {
      line('#804008',.058,[k*.91,-.5],[k*.41,-.73],[k*.18,-.5],[0,-.25]);
      line('#ffed9f',.034,[k*.91,-.46],[k*.41,-.69],[k*.18,-.46],[0,-.21]);
      line('#532009',.11,[k*1.02,-.26],[k*.61,-.3],[k*.33,-.03],[0,.44]);
      line('#fff6b8',.056,[k*1.02,-.19],[k*.61,-.23],[k*.33,.04],[0,.51]);
      line('#ffbc4c',.041,[k*1.01,.04],[k*.49,.04],[0,.77]);
      if(r>8) {
        for(let i=0;i<4;i++){
          g.fillStyle='#ffdc7f';g.beginPath();g.arc(k*(.3+i*.143),.49-.15*i+.018*i*i,.031,0,tau);g.fill();
        }
      }
    }
    g.restore();
    spark(-.38,-.47,.15+.06*cos(tau*9*t/period));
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
    const trailScale=.68+.32*clamp((w-320)/448);
    for(let i=0;i<dust.length;i++) {
      const [u,b,c,d]=dust[i],index=Math.floor(28*u);
      const q=trails[index],next=trails[index+1],f=28*u-index;
      g.globalAlpha=(1-u)**1.6*(.73+.26*cos(tau*t*27/period+d*32));
      if(q && next) {
        const x=q.tip[0]*(1-f)+next.tip[0]*f;
        const y=q.tip[1]*(1-f)+next.tip[1]*f;
        const spread=q.s*680*(.11+.23*u);
        spark(x+(b-.5)*spread*.61,y+(c-.5)*spread+u*u*37,(.85+2.71*d)*min(1.35,.4+q.s)*trailScale);
      }
      if(i<58) {
        const a=ball(t-u*.49);
        spark(a.x+(b-.5)*18*u,a.y+(c-.5)*(7+25*u),(.69+1.38*d)*trailScale);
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

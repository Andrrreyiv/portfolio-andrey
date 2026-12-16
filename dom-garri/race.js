(() => {
  'use strict';
  const canvas = document.querySelector('#race');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const root = document.documentElement;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const {sin, cos, atan2, PI, min, max} = Math;
  let seed = 3024;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const colors = (g, values) => {
    values.forEach((v, i) => g.addColorStop(i / (values.length-1), v));
    return g;
  };
  function layer(w,h) {
    const el = document.createElement('canvas');
    el.width = w;
    el.height = h;
    return el;
  }
  const glow = layer(96,96), lamp = glow.getContext('2d');
  lamp.fillStyle = colors(lamp.createRadialGradient(48,48,0,48,48,48),
    ['#fff8bdff','#ffc45194','#ff8a2530','#ff672010','#ff501100']);
  lamp.fillRect(0,0,96,96);
  const dust = Array.from({length:155},()=>[rnd(),rnd(),rnd(),rnd()]);
  let w,h,track,ring,broom,time=.58,frame=0,last=0,visible=false;
  const still = () => motion.matches || root.classList.contains('still');
  function resize() {
    w=canvas.clientWidth; h=canvas.clientHeight;
    if(!w||!h) return;
    const d=min(devicePixelRatio,2,2880/w);
    canvas.width=w*d; canvas.height=h*d;
    ctx.setTransform(d,0,0,d,0,0);
    const k=max(w/2172,h/724);
    ring=[.7*w+(1651-2172*.7)*k,.5*h-96*k,47*k];
    const close=min(w*.76,h*1.52);
    track=[[-.36,.63,.24],[.06,.5,.32],[.36,.28,.4],[.59,.48,.31],
      [ring[0]/w,ring[1]/h,.21],[.923,.28,.26],[.81,.61,.41],
      [.56,.66,.54],[.255,.36,.38],[.185,.68,.52],
      [.45,.55,.88],[.94,.37,1.35],[2.25,.67,2.4]]
      .map(([x,y,z])=>[x*w,y*h,z*close]);
    sync();
  }
  // Catmull-Rom interpolation in screen space, including apparent depth.
  function point(t) {
    t=max(0,min(11.999,t));
    const j=Math.floor(t),u=t-j;
    const a=track[max(j-1,0)],b=track[j],c=track[j+1],d=track[min(j+2,12)];
    return b.map((v,i)=>v+.5*u*(c[i]-a[i]+u*(2*a[i]-5*v+4*c[i]-d[i]+u*(3*(v-c[i])+d[i]-a[i]))));
  }
  function pose(t) {
    const [x,y,z]=point(t), a=point(t-.29), b=point(t+.19);
    const angle=atan2(b[1]-a[1],b[0]-a[0]);
    const span=z*(1-.53*sin(angle)**2);
    return {x,y,z,angle,span};
  }
  function shine(x,y,r) {
    ctx.drawImage(glow,x-r,y-r,r*2,r*2);
  }
  function spark(x,y,r) {
    shine(x,y,r*5);
    ctx.fillStyle='#ffedab';
    ctx.fillRect(x-r*.5,y-r,r,r*2);
    ctx.fillRect(x-r,y-r*.35,r*2,r*.7);
  }
  function firefly(t) {
    const [x,y,z]=point(t);
    const s=min(1.65,.53+z/600);
    ctx.save(); ctx.translate(x,y);
    ctx.scale(s,s);
    shine(0,0,58);
    ctx.rotate(.27*sin(t*9));
    for (const side of [-1,1]) {
      ctx.save(); ctx.scale(side,1); ctx.rotate(sin(t*47)*.44);
      ctx.fillStyle='#d3faffad'; ctx.strokeStyle='#fffbcc';
      ctx.beginPath(); ctx.moveTo(1,-2); ctx.bezierCurveTo(8,-27,34,-23,18,-11);
      ctx.quadraticCurveTo(11,-5,1,-2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(3,-4); ctx.lineTo(22,-18); ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle='#fff9b8';
    ctx.beginPath();ctx.ellipse(0,0,5,7,0,0,2*PI);ctx.fill();
    shine(0,0,18);
    ctx.restore();
  }
  function race(t) {
    ctx.clearRect(0,0,w,h);
    if(t>14 || !track) return;
    if(!broom) {
      // Prefilter distant views so fine grain and willow do not shimmer on turns.
      broom=[makeBroom()];
      for(const size of [810,405,202]) {
        const view=layer(size,Math.round(size*224/720));
        const brush=view.getContext('2d');
        brush.imageSmoothingQuality='high';
        brush.drawImage(broom[broom.length-1],0,0,size,view.height);
        broom.push(view);
      }
    }
    const {x,y,z,angle,span}=pose(t);
    ctx.save();
    ctx.globalCompositeOperation='lighter';
    const hit=t+.88-4;
    if(hit>=0 && hit<1.6){
      const [rx,ry,r]=ring;
      ctx.globalAlpha=(1-hit/1.6)**2;
      shine(rx,ry,3*r);
      for (const [a,b,c] of dust) {
        const dist=r*(1+3*b*hit);
        spark(rx+cos(a*PI*2)*dist,ry+sin(a*PI*2)*dist+hit*hit*r, .6+c*1.7);
      }
    }
    for (const [u,b,c,f] of dust) {
      const age=u*1.6, p=pose(t-age);
      const dx=cos(p.angle),dy=sin(p.angle);
      const tail=p.span*(.39+f*.08), spread=p.z*(b-.5)*(.13+.33*age);
      const px=p.x-tail*dx-spread*dy,py=p.y-tail*dy+spread*dx+age*age*28;
      ctx.globalAlpha=(1-u)**1.5*(.74+.26*sin(t*15+b*32));
      spark(px,py,(.7+c*2.7)*min(1.6,.45+p.z/670));
      if(f<.48) {
        const [fx,fy]=point(t+.88-u*.71);
        spark(fx+(b-.5)*14,fy+(c-.5)*18,.65+c);
      }
    }
    ctx.globalAlpha=.68;
    shine(x-cos(angle)*span*.37,y-sin(angle)*span*.37,z*.27);
    ctx.restore();
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);
    ctx.scale(span/680,z/680);
    const pixels=z*canvas.width/w;
    ctx.drawImage(broom[pixels<193?3:pixels<386?2:pixels<772?1:0],-360,-112,720,224);
    ctx.globalCompositeOperation='lighter';
    shine(-114,0,15);
    spark(-114,0,3.8);
    ctx.restore();
    if(t<11.12) firefly(t+.88);
  }
  function tick(now) {
    if(last) time+=min(.07,(now-last)/1000);
    last=now;
    if(time>=14*.68+3.4) time=0;
    if(time<=14*.68) race(time/.68);
    frame=requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    last=0;
    if(!visible || document.hidden || !w || !h) return;
    if(still()) race(10);
    else {
      race(time/.68);
      frame=requestAnimationFrame(tick);
    }
  }
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting; sync();
  }).observe(canvas);
  new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['class']});
  motion.addEventListener('change',sync);
  document.addEventListener('visibilitychange',sync);
  // Draw the ash shaft, hand-bound willow and chased brass once at high resolution.
  function makeBroom() {
    const el = layer(1620, 504), g = el.getContext('2d');
    g.scale(2.25, 2.25);
    g.translate(360,112);
    g.lineJoin = g.lineCap = 'round';
    const path = (d, fill, line, w=1) => {
      const p = new Path2D(d);
      if (fill) {g.fillStyle=fill; g.fill(p);}
      if (line) {g.strokeStyle=line; g.lineWidth=w; g.stroke(p);}
      return p;
    };
    const metal = (r) => colors(g.createLinearGradient(0,-r,0,r),
      ['#b76b26','#fffbd6','#e6a849','#854310','#ffe182','#673416','#281b17','#ecaa4a']);
    const brass = (x,y,r,w,a) => {
      g.save(); g.translate(x,y); g.rotate(a);
      path('M-'+w+' -'+r+'Q'+(-w+7)+' 0 -'+w+' '+r+'h'+(2*w)+'Q'+(w+7)+' 0 '+w+' -'+r+'Z',
        metal(r),'#371e18',1.3);
      path('M'+(-w+2)+' -'+r+'q7 '+r+' 0 '+(2*r),null,'#fff0b0',1.2);
      g.restore();
    };
    const twigs = ['#311621','#422126','#673223','#8c4629','#b1703b','#d79b52','#ffe097'];
    path('M-100 0 Q-141 -54 -230 -48 Q-287 -40 -324 -54 Q-295 32 -332 70 Q-270 44 -211 56 Q-165 56 -100 0',
      '#321e20');
    for(let i=0;i<195;i++) {
      const u=rnd()*2-1;
      const tip=-280-rnd()*53-u*u*12;
      const y=u*54+rnd()*39-9;
      const d='M-95 '+(u*10)+'C-167 '+(u*89-17)+' -232 '+(u*34+13*rnd())+' '+tip+' '+y;
      const w=rnd()*4+.9;
      path(d,null,'#1f1016',w+1.5);
      path(d,null,twigs[Math.floor(1+rnd()*3.8-u)],w);
      if(i%3===0) path(d,null,u<0?'#fec884':'#bd6f3a',.6);
      if(i%5===0) path('M'+tip+' '+y+'q-14 3 -23 '+(u*15),null,twigs[4],1);
    }
    for(let i=0;i<6;i++) {
      const u=i/5;
      path('M-118 -11 Q-211 '+(-71-u*19)+' -331 '+(-43-u*18),null,'#ffd991',.85);
    }
    const shaft='M-132 -16 C-43 -17 -16 28 85 1 S217 -36 278 -27 Q311 -25 326 -40 C350 -46 346 -14 320 -10 C243 -13 210 -15 118 16 C6 53 -49 5 -132 18 Z';
    const outline=path(shaft,'#4e2319','#26121b',3);
    g.save(); g.clip(outline);
    const grain='M-135 0 C-47 -5 -8 42 100 8 S222 -21 278 -18 Q321 -15 345 -38';
    for(let i=-21;i<=19;i+=.8){
      g.save(); g.translate(0,i);
      const k=max(0,min(6,Math.floor(4-i*.19+rnd()*1.8-1)));
      path(grain,null,twigs[k],2);
      g.restore();
    }
    for(let i=0;i<32;i++) {
      g.save(); g.translate(rnd()*8-4,rnd()*29-14);
      path(grain,null,i%3?'#3f15165c':'#ffe59890',rnd()*1.2);
      g.restore();
    }
    g.restore();
    path('M-122 -16 C-43 -17 -16 28 85 1 S217 -36 278 -27 Q311 -25 326 -40',null,'#ffecb3',2.4);
    path('M-130 13 Q-100 -30 -54 -2 Q-32 19 -17 11 Q-22 23 -43 16 Q-86 -1 -130 13',metal(20),'#301514');
    for(let i=0;i<10;i++) brass(202+i*6,-20-.2*i,10,3,-.24);
    brass(199,-19,13,4,-.14); brass(263,-22,13,4,.02);
    brass(300,-20,11,3,-.04);
    brass(-159,2,38,5,.05); brass(-143,1,32,5,.05);
    brass(-118,0,22,12,.01); brass(-96,0,18,4,.01);
    path('M-136 1 L-114 -14 L-85 0 L-114 14Z',metal(15),'#401e20');
    path('M-125 1L-114 -8 L-101 0 L-114 8Z','#12708a','#fff3b4',1.4);
    path('M-124 0L-114 -7L-112 0Z','#b6ffff');
    return el;
  }

})();

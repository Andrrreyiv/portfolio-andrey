// A 24 x 30 spring grid. The shoulders carry the load, the lower edge is free.
// One photograph, one print mask and one draw call. The mesh remains local to the demo.
export function makeCloth(canvas, photo, print) {
  const gl=canvas.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:false,depth:false,powerPreference:'low-power'});
  if (!gl) return null;
  const program=gl.createProgram();
  function shader(type,source) {
    const s=gl.createShader(type);
    gl.shaderSource(s, source); gl.compileShader(s); gl.attachShader(program,s); gl.deleteShader(s);
  }
  shader(gl.VERTEX_SHADER,`
    attribute vec2 coord;
    attribute vec3 pos;
    attribute vec2 slope;
    varying vec2 uv;
    varying float light;
    void main() {
      uv=coord;
      vec3 n=normalize(vec3(-slope.x,-slope.y,1.0));
      light=clamp(0.66+0.425*dot(n,vec3(-0.49,-0.36,0.8)),0.80,1.13);
      float depth=1.0-pos.z*.64;
      gl_Position=vec4((pos.xy-0.5)*vec2(2.0,-2.0)/1.16,0.,depth);
    }`);
  shader(gl.FRAGMENT_SHADER,`
    precision mediump float;
    varying vec2 uv;
    varying float light;
    uniform sampler2D image;
    uniform sampler2D ink;
    uniform vec3 oldTint;
    uniform vec3 newTint;
    uniform float sweep;
    uniform float oldWhite;
    uniform float newWhite;
    vec3 dyed(vec3 tex, vec3 tint) {
      // Preserve seams, deep shadows, highlights and the pattern in black.
      float strength=max(0.0,tex.r-tex.b);
      vec3 rgb=vec3(tex.b)+strength*tint+vec3(max(0.0,tex.g-tex.b)*0.115);
      return mix(tex, rgb, smoothstep(.045,.22,strength));
    }
    void main(){
      vec4 tex=texture2D(image,uv);
      float amount=smoothstep(-.032,.032,sweep*1.72-.07-uv.x-uv.y*.58);
      vec3 tint=mix(oldTint,newTint,amount);
      vec3 cloth=dyed(tex.rgb,tint);
      vec3 dye=mix(cloth*.075+vec3(.039,.032,.031),vec3(.99,.962,.895)*(.69+.31*tex.r),mix(oldWhite,newWhite,amount));
      vec3 frag=mix(cloth,dye,texture2D(ink,(uv-vec2(.284,.13))/vec2(.432,.488)).a);
      gl_FragColor=vec4(frag*light,tex.a);
    }`);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) { gl.deleteProgram(program); return null; }
  gl.useProgram(program);
  const u={};
  for (const key of ['image','ink','oldTint','newTint','sweep','oldWhite','newWhite'])
    u[key]=gl.getUniformLocation(program,key);
  const textures=[gl.createTexture(),gl.createTexture()];
  function upload(unit,img) {
    gl.activeTexture(gl.TEXTURE0+unit);
    gl.bindTexture(gl.TEXTURE_2D,textures[unit]);
    for (const edge of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D,edge,gl.CLAMP_TO_EDGE);
    for (const scale of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D,scale,gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
  }
  upload(0,photo); upload(1,print);
  gl.uniform1i(u.image,0); gl.uniform1i(u.ink,1);
  const nx=24,ny=30,row=nx+1,N=row*(ny+1);
  const geo=new Float32Array(N*7), z=new Float32Array(N), speed=new Float32Array(N);
  // The spatial part of each travelling wave is fixed. Evaluate only the
  // time-dependent phases per step, even when catching up on a slow frame.
  const windMap=new Float32Array(6*N), rippleX=new Float32Array(ny+1), rippleY=new Float32Array(row);
  const index=[];
  for(let j=0;j<=ny;j++) for(let i=0;i<=nx;i++){
    const k=j*row+i;
    geo[7*k]=i/nx; geo[7*k+1]=j/ny;
    const x=i/nx, v=j/ny, free=(v*v+.23*Math.abs(2*x-1)*v)*(1-.48*v);
    const a=10*x+4*v,b=18*x-6*v,c=7*x+8*v;
    windMap[6*k]=free*1.9*Math.sin(a); windMap[6*k+1]=free*1.9*Math.cos(a);
    windMap[6*k+2]=free*.85*Math.sin(b); windMap[6*k+3]=free*.85*Math.cos(b);
    windMap[6*k+4]=free*.34*Math.sin(c); windMap[6*k+5]=free*.34*Math.cos(c);
    if(i<nx && j<ny) index.push(k,k+1,k+row, k+row,k+1,k+row+1);
  }
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(index),gl.STATIC_DRAW);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,geo.byteLength,gl.DYNAMIC_DRAW);
  for(const [name,n,offset] of [['coord',2,0],['pos',3,2],['slope',2,5]]){
    const loc=gl.getAttribLocation(program,name);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc,n,gl.FLOAT,false,28,offset*4);
  }
  let t=0, carry=0;
  // Fixed integration steps keep the fabric stable across frame rates.
  function solve(dt) {
    t+=dt;
    const c1=Math.cos(3.1*t), s1=Math.sin(3.1*t), c2=Math.cos(4.1*t), s2=Math.sin(4.1*t);
    const c3=Math.cos(1.6*t), s3=Math.sin(1.6*t);
    for(let k=0;k<N;k++){
      const h=6*k,i=k%row;
      const lap=(i>0?z[k-1]:z[k])+(i<nx?z[k+1]:z[k])+(k>=row?z[k-row]:0)+(k<N-row?z[k+row]:z[k])-4*z[k];
      const wind=windMap[h]*c1-windMap[h+1]*s1+windMap[h+2]*c2-windMap[h+3]*s2+windMap[h+4]*c3-windMap[h+5]*s3;
      speed[k]+=dt*(wind+lap*75-30*z[k]-5.3*speed[k]);
    }
    for(let k=row;k<N;k++)z[k]+=speed[k]*dt;
  }
  function draw(dt,a,b,progress){
    carry+=Math.min(.067,dt);
    while(carry>=1/60){solve(1/60);carry-=1/60}
    const drift=Math.sin(1.48*t), swing=.016*drift+.0035*Math.sin(2.94*t);
    for(let j=0;j<=ny;j++)rippleX[j]=.004*(j/ny)*Math.sin(6*j/ny-2.22*t);
    for(let i=0;i<=nx;i++)rippleY[i]=.004*Math.sin(10*i/nx-2.8*t);
    for(let k=0;k<N;k++){
      const h=k*7,x=geo[h],y=geo[h+1],i=k%row;
      const free=y*y;
      geo[h+2]=x+swing*free+rippleX[(k/row)|0]+.07*z[k];
      geo[h+3]=y+.003*drift+free*rippleY[i]-.13*z[k];
      geo[h+4]=z[k];
      geo[h+5]=.5*nx*((i<nx?z[k+1]:z[k])-(i?z[k-1]:z[k]));
      geo[h+6]=.5*ny*((k<N-row?z[k+row]:z[k])-(k>=row?z[k-row]:z[k]));
    }
    gl.bufferSubData(gl.ARRAY_BUFFER,0,geo);
    gl.uniform3fv(u.oldTint,a.rgb); gl.uniform3fv(u.newTint,b.rgb);
    gl.uniform1f(u.oldWhite,+a.white); gl.uniform1f(u.newWhite,+b.white);
    gl.uniform1f(u.sweep,progress);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawElements(gl.TRIANGLES,index.length,gl.UNSIGNED_SHORT,0);
  }
  return {
    print(){
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D,textures[1]);
      gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,print);
    },
    resize(scale=1){
      const w=Math.min(960,Math.ceil(canvas.clientWidth*Math.min(1.7,devicePixelRatio)*scale));
      if(w>16 && w!==canvas.width){canvas.width=canvas.height=w;gl.viewport(0,0,w,w)}
    },
    draw
  };
}

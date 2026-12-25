/* Small WebGL viewer for the packed anatomy meshes (bones.json, soft.json). */
function Viewer(cv,opt){
  const gl=cv.getContext('webgl',{antialias:true,alpha:true,premultipliedAlpha:true,stencil:true});
  if(!gl) return null;
  const HALF=opt.half, parts=[], byId={};
  const VS=`attribute vec3 p;attribute vec3 n;attribute vec2 a;uniform mat4 m;uniform float h;varying vec3 vn;varying vec2 va;varying vec3 vp;
  void main(){vec3 q=p*h;vn=n;va=a;vp=q;gl_Position=m*vec4(q,1.);}`;
  const FS=`precision mediump float;varying vec3 vn;varying vec2 va;varying vec3 vp;uniform vec3 c,sh,eye,L,field;uniform float dim,ghost,gloss;
  void main(){
    vec3 N=normalize(vn);vec3 V=normalize(eye-vp);if(dot(N,V)<0.)N=-N*.6+V*.4;N=normalize(N);
    float k=dot(N,L);float w=clamp(k*.6+.4,0.,1.);w*=w;
    float ao=va.x*va.x*.8+va.x*.2;vec3 bc=mix(c,vec3(.86,.72,.56),va.y),sc=mix(sh,vec3(.2,.09,.06),va.y);
    float sky=N.y*.5+.5,nv=clamp(dot(N,V),0.,1.),rim=pow(1.-nv,3.);
    vec3 H=normalize(L+V);float sp=pow(clamp(dot(N,H),0.,1.),34.)*gloss*ao;
    vec3 col=mix(sc,bc,clamp(w*(.3+.7*ao)*1.12+.14*sky*ao,0.,1.));
    float fill=clamp(-k*.5+.35,0.,1.);col+=(field*.9+.02)*fill*ao*(.35+.65*bc);
    col+=bc*rim*.2*ao*sky;col+=sp*vec3(1.,.95,.88);
    col=mix(col,mix(field,col,.3),dim);
    col=pow(clamp(col,0.,1.),vec3(.4545));gl_FragColor=vec4(col*ghost,ghost);}`;
  const PF=`precision mediump float;uniform vec3 id;void main(){gl_FragColor=vec4(id,1.);}`;
  const QV=`attribute vec3 p;uniform mat4 m;void main(){gl_Position=m*vec4(p,1.);}`;
  const QF=`precision mediump float;uniform vec4 c;void main(){gl_FragColor=vec4(c.rgb*c.a,c.a);}`;
  function prog(v,f){const P=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(P,o);}
    gl.bindAttribLocation(P,0,'p');gl.bindAttribLocation(P,1,'n');gl.bindAttribLocation(P,2,'a');gl.linkProgram(P);const u={};const n=gl.getProgramParameter(P,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(P,i);u[a.name]=gl.getUniformLocation(P,a.name);}return{P,u};}
  const main=prog(VS,FS),pick=prog(VS,PF),quad=prog(QV,QF);
  const lin=h=>[1,3,5].map(i=>Math.pow(parseInt(h.slice(i,i+2),16)/255,2.2));
  // ---- decode one record
  function add(r){
    const s=atob(r.d),B=new Uint8Array(s.length);for(let i=0;i<s.length;i++)B[i]=s.charCodeAt(i);
    let o=0;const vi=()=>{let x=0,k=0,b;do{b=B[o++];x|=(b&127)<<k;k+=7}while(b&128);return x>>>0};
    const nv=r.nv,P=new Int16Array(nv*4),N=new Int8Array(nv*4);
    for(let a=0;a<3;a++){let c=0;for(let i=0;i<nv;i++){const z=vi();c+=(z>>>1)^-(z&1);P[i*4+a]=c}}
    const nx=new Int8Array(B.buffer,o,nv),ny=new Int8Array(B.buffer,o+nv,nv);o+=2*nv;
    for(let i=0;i<nv;i++){let x=nx[i]/127,y=ny[i]/127,z=1-Math.abs(x)-Math.abs(y);if(z<0){const t=x;x=(1-Math.abs(y))*(t>=0?1:-1);y=(1-Math.abs(t))*(y>=0?1:-1)}
      const l=Math.hypot(x,y,z)||1;N[i*4]=x/l*127;N[i*4+1]=y/l*127;N[i*4+2]=z/l*127;}
    const A=new Uint8Array(nv*4);for(let i=0;i<nv;i++)A[i*4]=B[o+i];o+=nv;if(r.layer==='muscle'){for(let i=0;i<nv;i++)A[i*4+1]=B[o+i];o+=nv}
    const I=new Uint16Array(r.nt*3);let hw=0;for(let i=0;i<I.length;i++){const c=vi();I[i]=hw-c;if(!c)hw++}
    mesh(r,P,N,A,I);
  }
  // ---- upload one mesh (P int16 x4, N int8 x4, A uint8 x4 = shade + tendon, I uint16)
  function mesh(r,P,N,A,I){
    const buf=(t,d)=>{const o=gl.createBuffer();gl.bindBuffer(t,o);gl.bufferData(t,d,gl.STATIC_DRAW);return o};
    const vb=buf(gl.ARRAY_BUFFER,P),nb=buf(gl.ARRAY_BUFFER,N),ab=buf(gl.ARRAY_BUFFER,A),ib=buf(gl.ELEMENT_ARRAY_BUFFER,I),m=opt.material(r.id,r.layer);
    const q={id:r.id,layer:r.layer,c:r.c,r:r.r,vb,nb,ab,ib,n:I.length,col:lin(m[0]),sh:lin(m[1]),gloss:m[2]||0,ghost:1,dim:0,k:parts.length+1};
    parts.push(q);byId[r.id]=q;dirty=true;
  }
  // ---- camera
  const cam={yaw:-.42,pitch:.04,H:1010,t:[0,345,0]},goal={yaw:-.42,pitch:.04,H:1010,t:[0,345,0]};
  let dirty=true,W=1,Hh=1,VP=new Float32Array(16),eye=[0,0,1],anim=0;const F=22*Math.PI/180;
  function mats(){
    const d=cam.H/2/Math.tan(F/2),cp=Math.cos(cam.pitch),sp=Math.sin(cam.pitch),cy=Math.cos(cam.yaw),sy=Math.sin(cam.yaw);
    const z=[sy*cp,sp,cy*cp],x=[cy,0,-sy],y=[-sy*sp,cp,-cy*sp];
    eye=[0,1,2].map(i=>cam.t[i]+z[i]*d);
    const f=1/Math.tan(F/2),asp=W/Hh,nr=Math.max(20,d-1500),fr=d+1500,D=(e,v)=>-(e[0]*v[0]+e[1]*v[1]+e[2]*v[2]);
    const a=f/asp,b=f,c=(fr+nr)/(nr-fr),e=2*fr*nr/(nr-fr),tx=D(x,eye),ty=D(y,eye),tz=D(z,eye);
    VP.set([a*x[0],b*y[0],c*z[0],-z[0],a*x[1],b*y[1],c*z[1],-z[1],a*x[2],b*y[2],c*z[2],-z[2],a*tx,b*ty,c*tz+e,-tz]);
    return{x,y,z};
  }
  function bind(q){
    gl.bindBuffer(gl.ARRAY_BUFFER,q.vb);gl.vertexAttribPointer(0,3,gl.SHORT,true,8,0);
    gl.bindBuffer(gl.ARRAY_BUFFER,q.nb);gl.vertexAttribPointer(1,3,gl.BYTE,true,4,0);
    gl.bindBuffer(gl.ARRAY_BUFFER,q.ab);gl.vertexAttribPointer(2,2,gl.UNSIGNED_BYTE,true,4,0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,q.ib);
  }
  let field=lin(opt.field),plane=null;const qb=gl.createBuffer();
  function draw(){
    const ax=mats();
    gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT|gl.STENCIL_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.enableVertexAttribArray(0);gl.enableVertexAttribArray(1);gl.enableVertexAttribArray(2);
    const u=main.u;gl.useProgram(main.P);gl.uniformMatrix4fv(u.m,false,VP);gl.uniform1f(u.h,HALF);gl.uniform3fv(u.eye,eye);gl.uniform3fv(u.field,field);
    const l=[-.5,.52,.72],L=[0,1,2].map(i=>ax.x[i]*l[0]+ax.y[i]*l[1]+ax.z[i]*l[2]),n=Math.hypot(...L);gl.uniform3f(u.L,L[0]/n,L[1]/n,L[2]/n);
    const one=(q,g)=>{gl.uniform3fv(u.c,q.hi||q.col);gl.uniform3fv(u.sh,q.sh);gl.uniform1f(u.gloss,q.gloss);gl.uniform1f(u.dim,q.dim);gl.uniform1f(u.ghost,g);bind(q);gl.drawElements(gl.TRIANGLES,q.n,gl.UNSIGNED_SHORT,0)};
    const se=parts.filter(q=>q.sel);
    for(const q of parts)if(q.ghost>=1&&!q.sel)one(q,1);
    // the selected part goes last and leaves a mark where it is really visible
    if(se.length){gl.enable(gl.STENCIL_TEST);gl.stencilFunc(gl.ALWAYS,1,255);gl.stencilOp(gl.KEEP,gl.KEEP,gl.REPLACE);for(const q of se)one(q,1);gl.disable(gl.STENCIL_TEST)}
    const gh=parts.filter(q=>q.ghost>0&&q.ghost<1);
    if(gh.length){gl.colorMask(false,false,false,false);for(const q of gh)one(q,q.ghost);gl.colorMask(true,true,true,true);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthFunc(gl.LEQUAL);for(const q of gh)one(q,q.ghost);gl.disable(gl.BLEND);gl.depthFunc(gl.LESS)}
    // where something covers it, show it again as one clean see-through layer
    if(se.length){gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.STENCIL_TEST);gl.stencilFunc(gl.NOTEQUAL,1,255);gl.stencilOp(gl.KEEP,gl.KEEP,gl.KEEP);
      gl.colorMask(false,false,false,false);for(const q of se)one(q,1);gl.colorMask(true,true,true,true);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthFunc(gl.LEQUAL);for(const q of se)one(q,.5);gl.depthFunc(gl.LESS);gl.disable(gl.BLEND);gl.disable(gl.STENCIL_TEST)}
    if(plane){const v=plane.v,qv=quad.u;gl.useProgram(quad.P);gl.disableVertexAttribArray(1);gl.disableVertexAttribArray(2);gl.bindBuffer(gl.ARRAY_BUFFER,qb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v.flat()),gl.DYNAMIC_DRAW);gl.vertexAttribPointer(0,3,gl.FLOAT,false,12,0);
      gl.uniformMatrix4fv(qv.m,false,VP);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.uniform4f(qv.c,1,1,1,.3);gl.drawArrays(gl.TRIANGLE_FAN,0,4);gl.uniform4f(qv.c,1,1,1,.95);gl.drawArrays(gl.LINE_LOOP,0,4);gl.depthMask(true);gl.disable(gl.BLEND);}
    if(opt.onframe)opt.onframe();
  }
  function size(){const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2.5);W=Math.max(1,r.width);Hh=Math.max(1,r.height);const w=Math.round(W*d),h=Math.round(Hh*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;dirty=true}}
  let last=0,visible=true;
  function tick(t){anim=0;const dt=Math.min(.05,(t-last)/1000||.016);last=t;const k=opt.still?1:1-Math.exp(-dt*7);let mv=false;
    for(const p of['yaw','pitch','H']){const e=goal[p]-cam[p];if(Math.abs(e)>(p==='H'?.4:.0004)){cam[p]+=e*k;mv=true}else cam[p]=goal[p]}
    for(let i=0;i<3;i++){const e=goal.t[i]-cam.t[i];if(Math.abs(e)>.2){cam.t[i]+=e*k;mv=true}else cam.t[i]=goal.t[i]}
    if(mv||dirty){dirty=false;draw()} if((mv||dirty)&&visible)kick();}
  function kick(){if(!anim&&visible)anim=requestAnimationFrame(tick)}
  function project(v){const c=[0,1,2,3].map(i=>VP[i]*v[0]+VP[4+i]*v[1]+VP[8+i]*v[2]+VP[12+i]);return[(c[0]/c[3]*.5+.5)*W,(.5-c[1]/c[3]*.5)*Hh]}
  // ---- picking
  let fb=null,tex,rb,fw=0,fh=0;
  function at(x,y,rad){
    const w=Math.ceil(W),h=Math.ceil(Hh);if(!fb){fb=gl.createFramebuffer();tex=gl.createTexture();rb=gl.createRenderbuffer()}
    gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
    if(fw!==w||fh!==h){fw=w;fh=h;gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);gl.bindRenderbuffer(gl.RENDERBUFFER,rb);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,rb)}
    mats();gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);
    gl.enableVertexAttribArray(0);gl.disableVertexAttribArray(1);gl.disableVertexAttribArray(2);gl.useProgram(pick.P);gl.uniformMatrix4fv(pick.u.m,false,VP);gl.uniform1f(pick.u.h,HALF);
    for(const q of parts){if(q.ghost<.6)continue;gl.uniform3f(pick.u.id,q.k/255,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,q.vb);gl.vertexAttribPointer(0,3,gl.SHORT,true,8,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,q.ib);gl.drawElements(gl.TRIANGLES,q.n,gl.UNSIGNED_SHORT,0)}
    const R=rad||9,x0=Math.max(0,Math.round(x)-R),y0=Math.max(0,h-1-Math.round(y)-R),w2=Math.min(w-x0,2*R+1),h2=Math.min(h-y0,2*R+1),px=new Uint8Array(w2*h2*4);
    if(w2>0&&h2>0)gl.readPixels(x0,y0,w2,h2,gl.RGBA,gl.UNSIGNED_BYTE,px);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    let best=0,bd=1e9;const cx=Math.round(x)-x0,cy=h-1-Math.round(y)-y0;
    for(let j=0;j<h2;j++)for(let i=0;i<w2;i++){const k=px[(j*w2+i)*4];if(k){const d=(i-cx)**2+(j-cy)**2;if(d<bd){bd=d;best=k}}}
    dirty=true;kick();return best?parts[best-1]:null;
  }
  const ro=new ResizeObserver(()=>{size();dirty=true;kick()});ro.observe(cv);size();
  if('IntersectionObserver'in window){const io=new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(visible){dirty=true;kick()}});io.observe(cv)}
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();if(opt.onlost)opt.onlost()});
  return{add,mesh,parts,byId,cam,goal,at,project,lin,kick(){dirty=true;kick()},snap(){Object.assign(cam,{yaw:goal.yaw,pitch:goal.pitch,H:goal.H});cam.t=goal.t.slice();dirty=true;draw()},set plane(p){plane=p;dirty=true;kick()},get plane(){return plane},set field(h){field=lin(h);dirty=true;kick()},get size(){return[W,Hh]}};
}

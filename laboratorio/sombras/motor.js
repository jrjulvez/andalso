// Motor de láminas: cada imagen es una escena con profundidad, figuras sueltas que se mueven y sombras que oscurecen la pared.
const AN=1080,AL=1920,DPI=1.5;const G=document.createElement('canvas');G.width=AN;G.height=AL;const g=G.getContext('webgl',{preserveDrawingBuffer:true,depth:true,antialias:false});g.getExtension('OES_element_index_uint');
const lim=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),tr=(t,a,b)=>lim((t-a)/(b-a)),mez=(a,b,q)=>a+(b-a)*q,su=q=>q*q*(3-2*q),sal=q=>1-Math.pow(1-q,3),ent=q=>q*q*q;
const cla=(K,t)=>{let i=K.findIndex(q=>q[0]>t);if(i<0)return K[K.length-1].slice(1);if(!i)return K[0].slice(1);const a=K[i-1],b=K[i],q=su((t-a[0])/(b[0]-a[0]));return a.slice(1).map((z,j)=>mez(z,b[j+1],q))};
const RU=`float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13+p.y*3.7);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+7.;a*=.5;}return s;}`;
const VS=`precision highp float;attribute vec2 a;uniform sampler2D P;uniform vec4 caja;uniform vec3 cam,mov;uniform float zf,usaP,base,alto;uniform vec2 ancla;uniform vec4 H[8],Q[8];uniform vec2 K[8];varying vec2 u,w;
float zz(float d){return 1./(.38+.62*d);}
void main(){vec2 p=mix(caja.xy,caja.zw,a);u=a;w=p/vec2(720.,1280.);vec2 r=p;
 float an=clamp((base-p.y)/alto,0.,1.3);r+=ancla*an;
 for(int i=0;i<8;i++){vec4 h=H[i],q=Q[i];float pe=h.w>5000.?1.:smoothstep(h.w,h.w*.35,distance(p,h.xy));if(pe<=0.)continue;float c=cos(q.x),s=sin(q.x);vec2 v=(p-K[i]);v=mat2(c,s,-s,c)*v*q.w;r+=pe*(v+K[i]+q.yz-p);}
 float d=texture2D(P,usaP>.5?r/vec2(720.,1280.):clamp(a,0.,1.)).r;float Z=zz(d);vec2 X=(r-vec2(360.,640.))/720.;
 vec2 U=(cam.xy-vec2(360.,640.))/720.;vec2 Uc=(U*zf-mov.xy)/(zf-mov.z);float zc=max(.05,Z-mov.z);vec2 s=((X*Z-mov.xy)/zc-Uc*1.)*cam.z*(zf-mov.z)/zf;
 gl_Position=vec4(s.x*2.,-s.y*2.*720./1280.,(zc-.05)/4.,1.);}`;
const FS=`precision highp float;uniform sampler2D I,M;uniform float t,modo,fuego,vientoa,blanco,silu,op,frio;uniform vec3 gana;uniform vec4 luzp,luz2;varying vec2 u,w;${RU}
void main(){vec2 p=u;vec4 c;
 if(modo<.5){vec4 m=texture2D(M,w);vec2 q=u;
  if(m.b>.02){} 
  if(m.g>.01){q.x+=m.g*(sin(w.y*420.+t*3.1)*.0022+sin(w.y*170.-t*2.1+w.x*20.)*.003)*(.4+(w.y-.6)*5.);q.y+=m.g*sin(w.y*300.+t*2.4)*.0012;}
  if(m.b>.01){q+=m.b*vientoa*vec2(sin(t*1.9+w.x*24.+w.y*15.)+.5*sin(t*4.3+w.x*70.),.45*sin(t*2.7+w.x*40.))*.0016;}
  c=texture2D(I,clamp(q,.002,.998));
  if(m.r>.02){vec3 s=vec3(0.);float ww=0.;for(int i=0;i<2;i++){float f=fract(t*1.35+float(i)*.5),pe=1.-abs(2.*f-1.);vec2 z=u+vec2((fbm(vec2(w.x*34.+float(i)*9.,w.y*20.+t*4.2))-.47)*.05*m.r,(f-.35)*.062*m.r);s+=texture2D(I,clamp(z,.002,.998)).rgb*pe;ww+=pe;}s/=ww;s*=.8+.55*fbm(vec2(w.x*26.,w.y*15.+t*6.));c.rgb=mix(c.rgb,s*1.25,min(1.,m.r*1.6));}
 }else c=texture2D(I,p);
 if(modo>1.5){vec3 z=mix(vec3(1.),c.rgb,op);if(blanco>.5)z=mix(vec3(1.),mix(vec3(.03,.02,.02),vec3(1.),smoothstep(.45,.66,dot(c.rgb,vec3(.33)))),op);gl_FragColor=vec4(z,1.);return;}
 float A=modo<.5?1.:c.a*op;vec3 k=c.rgb*gana;
 vec2 e=w*vec2(.5625,1.);float fl=.84+.3*fbm(vec2(t*4.7,3.))+.1*sin(t*17.)*n(vec2(t*5.,1.));
 float a1=smoothstep(luzp.z,0.,distance(e,luzp.xy*vec2(.5625,1.)));float a2=smoothstep(luz2.z,0.,distance(e,luz2.xy*vec2(.5625,1.)));
 float cal=clamp((c.r-c.b)*2.4,0.,1.);float l=mix(1.,fl,luzp.w*cal);k*=mix(1.,mix(.1,1.,a1*fuego*1.6),step(.001,luzp.z)*(1.-min(1.,a2*luz2.w)))*l;
 k=mix(k,vec3(dot(k,vec3(.3,.5,.2)))*vec3(.55,.75,1.25),frio);
 k=mix(k,vec3(.03,.02,.02),silu);k=mix(k,vec3(1.,.985,.95),blanco);
 gl_FragColor=vec4(k*A,A);}`;
const FP=`precision highp float;uniform sampler2D A,B,D;uniform float mz,t,bl,brillo,expo,blanco,negro,vin,foco,rojo,gr;uniform vec2 lat,sol;uniform float ray,zoomb;varying vec2 v;${RU}
vec3 S(vec2 q){vec3 a=texture2D(A,q).rgb;if(mz>.001)a=mix(a,texture2D(B,q).rgb,mz);return a;}
void main(){vec2 q=v;vec3 c=vec3(0.);
 if(length(lat)>.0005||abs(zoomb)>.001){for(int i=0;i<14;i++){float f=(float(i)+h(gl_FragCoord.xy))/14.-.5;c+=S(clamp(q+lat*f+(q-.5)*zoomb*f,.001,.999));}c/=14.;}
 else c=S(q);
 vec3 b=texture2D(D,q).rgb;c=mix(c,b,foco);
 vec3 bb=max(b-.42,0.);c+=bb*brillo;
 if(ray>.001){vec3 r=vec3(0.);vec2 d=(sol-q)/22.;vec2 z=q;float pe=1.;float j=h(gl_FragCoord.xy+t);z+=d*j;for(int i=0;i<22;i++){r+=max(texture2D(D,z).rgb-.5,0.)*pe;z+=d;pe*=.95;}c+=r*ray/11.;}
 c*=expo;c=mix(c,c*vec3(1.12,.9,.8),rojo);float mx=max(c.r,max(c.g,c.b));if(mx>.72){float y=.72+.28*(1.-exp(-(mx-.72)/.42));float ca=clamp((c.r-c.b)/mx,0.,1.);c=mix(c/mx*y,mix(vec3(y),vec3(y,y*.84,y*.52),ca),smoothstep(.95,2.8,mx)*.8);}
 c=mix(c,vec3(1.,.985,.95),blanco);
 float vg=smoothstep(1.02,.3,length((q-.5)*vec2(.8,1.02)));c*=mix(1.,vg,vin*(1.-blanco));c*=1.-negro;c+=(h(gl_FragCoord.xy+fract(t)*913.)-.5)*gr;gl_FragColor=vec4(c,1.);}`;
const FB=`precision highp float;uniform sampler2D A,B;uniform float mz;uniform vec2 d;varying vec2 v;void main(){vec3 c=vec3(0.);float s=0.;for(int i=-6;i<=6;i++){float f=float(i),p=exp(-f*f/14.);vec3 a=texture2D(A,v+d*f).rgb;if(mz>.001)a=mix(a,texture2D(B,v+d*f).rgb,mz);c+=a*p;s+=p;}gl_FragColor=vec4(c/s,1.);}`;
const VQ='attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
const VM=`precision highp float;attribute vec4 a;uniform vec3 cam,mov;uniform float t,zf,sube,tam;varying float f;varying float cc;void main(){vec3 p=a.xyz;float y=fract(p.y-t*sube*(.4+a.w)*.12);float x=fract(p.x+sin(t*.6*(.5+a.w)+a.w*40.)*.02);float Z=mix(.75,2.4,p.z);vec2 X=(vec2(x,y)-.5)*vec2(1.3,2.3);vec2 U=(cam.xy-vec2(360.,640.))/720.;float zc=Z-mov.z;vec2 Uc=(U*zf-mov.xy)/(zf-mov.z);if(zc<.12){gl_Position=vec4(9.);return;}vec2 s=((X*Z-mov.xy)/zc-Uc)*cam.z*(zf-mov.z)/zf;gl_Position=vec4(s.x*2.,-s.y*2.*.5625,0.,1.);gl_PointSize=clamp(tam*(1.+a.w*2.)*cam.z/zc,1.5,46.);cc=clamp(gl_PointSize/30.,0.,1.);f=(.45+.55*sin(t*(3.+a.w*7.)+a.w*90.))*smoothstep(0.,.1,y)*smoothstep(1.,.8,y);}`;
const FM='precision highp float;uniform vec3 col;varying float f;varying float cc;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(col*f*smoothstep(1.,mix(.1,.7,cc),d)*mix(1.,.22,cc),0.);}';
const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(x));return x};
const prog=(v,f)=>{const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,v));g.attachShader(p,sh(g.FRAGMENT_SHADER,f));g.bindAttribLocation(p,0,'a');g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));const U={};p.u=n=>n in U?U[n]:U[n]=g.getUniformLocation(p,n);return p};
const PL=prog(VS,FS),PP=prog(VQ,FP),PB=prog(VQ,FB),PM=prog(VM,FM);
const quad=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,quad);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);
const mota=g.createBuffer();{let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647,a=[];for(let i=0;i<420;i++)a.push(r(),r(),r(),r());g.bindBuffer(g.ARRAY_BUFFER,mota);g.bufferData(g.ARRAY_BUFFER,new Float32Array(a),g.STATIC_DRAW)}
const malla=(nx,ny,m=0)=>{const v=[],ix=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)v.push(mez(-m,1+m,i/nx),mez(-m,1+m,j/ny));for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i;ix.push(a,a+1,a+nx+1,a+1,a+nx+2,a+nx+1)}const b=g.createBuffer(),e=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array(v),g.STATIC_DRAW);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,e);g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint32Array(ix),g.STATIC_DRAW);return{b,e,n:ix.length}};
const MF=malla(180,320,.07),MC=malla(48,64);
const tex=async(f,pre)=>{const i=new Image();i.src=f;await i.decode();const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.NONE);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,i);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);return t};
const fbo=(w,h,z)=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,w,h,0,g.RGBA,g.UNSIGNED_BYTE,null);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);const f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);if(z){const r=g.createRenderbuffer();g.bindRenderbuffer(g.RENDERBUFFER,r);g.renderbufferStorage(g.RENDERBUFFER,g.DEPTH_COMPONENT16,w,h);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,r)}return{t,f,w,h}};
const F1=fbo(AN,AL,1),F2=fbo(AN,AL,1),B1=fbo(270,480),B2=fbo(270,480);
const E={};
async function carga(e,orden,sombras){const J=await(await fetch(`capas/${e}.json`)).json(),s=E[e]={J,orden,sombras,c:{}};await bordes(e);s.f=await tex(`capas/${e}_f.jpg`);s.p=await tex(`capas/${e}_fp.png`);s.m=await tex(`${e}_m.png`);for(const k of[...orden,...sombras])s.c[k]={t:await tex(`capas/${e}_${k}.png`),p:sombras.includes(k)?s.p:await tex(`capas/${e}_${k}_p.png`)}}
async function bordes(e){const i=new Image();i.src=`capas/${e}_fp.png`;await i.decode();const c=document.createElement('canvas');c.width=72;c.height=128;const x=c.getContext('2d');x.drawImage(i,0,0,72,128);const d=x.getImageData(0,0,72,128).data,D=(u,v)=>d[(v*72+u)*4]/255;E[e].bo={i:[...Array(128)].map((_,v)=>[2,v*10+5,D(0,v)]),d:[...Array(128)].map((_,v)=>[718,v*10+5,D(71,v)]),a:[...Array(72)].map((_,u)=>[u*10+5,2,D(u,0)]),b:[...Array(72)].map((_,u)=>[u*10+5,1278,D(u,127)])}}
// la cámara nunca enseña el canto de la imagen
function encaja(s){const B=E[s.esc].bo,zf=zde(s.d??.15),m=s.mov||[0,0,0];let[cx,cy,z]=s.cam;const pr=(p)=>{const Z=zde(p[2]),zc=Math.max(.05,Z-m[2]),e=(zf-m[2])/zf*z;return[((((p[0]-360)/720)*Z-m[0])/zc-(((cx-360)/720)*zf-m[0])/(zf-m[2]))*e,((((p[1]-640)/720)*Z-m[1])/zc-(((cy-640)/720)*zf-m[1])/(zf-m[2]))*e]};
 for(let n=0;n<14;n++){let L=-9,R=9,A=-9,Q=9;const dentroY=y=>Math.abs(y)<.93,dentroX=x=>Math.abs(x)<.54;for(const p of B.i){const[x,y]=pr(p);if(dentroY(y))L=Math.max(L,x)}for(const p of B.d){const[x,y]=pr(p);if(dentroY(y))R=Math.min(R,x)}for(const p of B.a){const[x,y]=pr(p);if(dentroX(x))A=Math.max(A,y)}for(const p of B.b){const[x,y]=pr(p);if(dentroX(x))Q=Math.min(Q,y)}
  const l=Math.max(0,L+.5),r=Math.max(0,.5-R),a=Math.max(0,A+.889),b=Math.max(0,.889-Q);if(l+r+a+b<.001)break;if((l&&r)||(a&&b)||(l&&R<.51)||(r&&L>-.51)||(a&&Q<.9)||(b&&A>-.9))z*=1+Math.max(l,r,a,b)*.9+.002;cx+=(l-r)*720/z;cy+=(a-b)*720/z}return[cx,cy,z]}
const bi=(i,t)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t)};
const zde=d=>1/(.38+.62*d);
// est: {esc,cam:[x,y,zoom],mov:[x,y,z],d:profundidad del punto mirado,t,capas:{k:{h:[[cx,cy,r,px,py,ang,tx,ty,esc]],ancla:[x,y],base,alto,op,silu}},fuego,...}
function lamina(F,s){if(!s.libre)s.cam=encaja(s);const S=E[s.esc],p=PL;g.bindFramebuffer(g.FRAMEBUFFER,F.f);g.viewport(0,0,F.w,F.h);g.clearColor(0,0,0,1);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.useProgram(p);const f=(n,x)=>g.uniform1f(p.u(n),x);g.uniform1i(p.u('I'),0);g.uniform1i(p.u('P'),1);g.uniform1i(p.u('M'),2);bi(2,S.m);
 const zf=zde(s.d??.15);g.uniform3fv(p.u('cam'),s.cam);g.uniform3fv(p.u('mov'),s.mov||[0,0,0]);f('zf',zf);f('t',s.t);f('fuego',s.fuego??1);f('vientoa',s.viento??1);f('frio',s.frio||0);g.uniform4fv(p.u('luzp'),s.luz||[0,0,0,0]);g.uniform4fv(p.u('luz2'),s.luz2||[0,0,.001,0]);
 const dib=(m,c,o)=>{const h=new Float32Array(32),q=new Float32Array(32),kk=new Float32Array(16);for(let i=0;i<8;i++){const z=o.h&&o.h[i];h[i*4+3]=.001;q[i*4+3]=1;if(z){h.set([z[0],z[1],0,z[2]],i*4);kk.set([z[3],z[4]],i*2);q.set([z[5]||0,z[6]||0,z[7]||0,z[8]||1],i*4)}}g.uniform4fv(p.u('H[0]'),h);g.uniform4fv(p.u('Q[0]'),q);g.uniform2fv(p.u('K[0]'),kk);g.uniform2fv(p.u('ancla'),o.ancla||[0,0]);f('base',o.base||1280);f('alto',o.alto||300);g.uniform4fv(p.u('caja'),c);f('op',o.op??1);f('silu',o.silu||0);f('blanco',o.blanco??(s.blancoFondo||0));g.uniform3fv(p.u('gana'),o.gana||s.gana||[1,1,1]);g.bindBuffer(g.ARRAY_BUFFER,m.b);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,m.e);g.drawElements(g.TRIANGLES,m.n,g.UNSIGNED_INT,0)};
 g.disable(g.BLEND);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);f('modo',0);f('usaP',1);bi(0,S.f);bi(1,S.p);dib(MF,[0,0,720,1280],{});
 g.disable(g.DEPTH_TEST);g.enable(g.BLEND);
 g.blendFunc(g.DST_COLOR,g.ZERO);f('modo',2);for(const k of S.sombras){const o=(s.capas||{})[k]||{};if(o.op===0)continue;bi(0,S.c[k].t);dib(MC,S.J[k],o)}
 g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);f('modo',1);f('usaP',0);for(const k of S.orden){const o=(s.capas||{})[k]||{};if(o.op===0)continue;bi(0,S.c[k].t);bi(1,S.c[k].p);dib(MC,S.J[k],o)}
 if(s.motas){g.useProgram(PM);g.blendFunc(g.ONE,g.ONE);g.uniform3fv(PM.u('cam'),s.cam);g.uniform3fv(PM.u('mov'),s.mov||[0,0,0]);g.uniform1f(PM.u('zf'),zf);g.uniform1f(PM.u('t'),s.t+30);g.uniform1f(PM.u('sube'),s.motas[1]);g.uniform1f(PM.u('tam'),s.motas[2]);g.uniform3fv(PM.u('col'),s.motas[3]);g.bindBuffer(g.ARRAY_BUFFER,mota);g.vertexAttribPointer(0,4,g.FLOAT,false,0,0);g.drawArrays(g.POINTS,0,s.motas[0])}
 g.disable(g.BLEND)}
function pasa(p,F){g.bindFramebuffer(g.FRAMEBUFFER,F?F.f:null);g.viewport(0,0,F?F.w:AN,F?F.h:AL);g.bindBuffer(g.ARRAY_BUFFER,quad);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);g.drawArrays(g.TRIANGLES,0,3)}
function final(o,t,b){g.disable(g.DEPTH_TEST);g.disable(g.BLEND);const mz=b?o.mz:0;g.useProgram(PB);g.uniform1i(PB.u('A'),0);g.uniform1i(PB.u('B'),1);bi(0,F1.t);bi(1,F2.t);g.uniform1f(PB.u('mz'),mz);const an=o.ancho||1;g.uniform2f(PB.u('d'),an/270,0);pasa(PB,B1);bi(0,B1.t);g.uniform1f(PB.u('mz'),0);g.uniform2f(PB.u('d'),0,an/480);pasa(PB,B2);
 g.useProgram(PP);['A','B','D'].forEach((n,i)=>g.uniform1i(PP.u(n),i));bi(0,F1.t);bi(1,F2.t);bi(2,B2.t);const f=(n,x)=>g.uniform1f(PP.u(n),x);f('mz',mz);f('t',t);f('brillo',o.brillo??.7);f('expo',o.expo??1);f('blanco',o.blanco||0);f('negro',o.negro||0);f('vin',o.vin??.75);f('foco',o.foco||0);f('rojo',o.rojo||0);f('gr',o.gr??.045);f('ray',o.ray||0);f('zoomb',o.zoomb||0);g.uniform2fv(PP.u('lat'),o.lat||[0,0]);g.uniform2fv(PP.u('sol'),o.sol||[.5,.5]);pasa(PP,null)}

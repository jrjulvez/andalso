// «La caverna» en una sola toma. t = segundos de la voz ya colocada.
const T0=23.0,T1=49.2;let M,IM={},VZ;const X1=1880,YS=4700,NP=11,AND=100,ALT=72,YT=YS-NP*ALT,XT=X1+NP*AND;
const cv=(w=AN,h=AL)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};const[LZ,z]=cv(),[AU,au]=cv(),[AU2,a2]=cv();
const suelo=x=>x<X1?YS:x>=XT?YT:YS-ALT*(1+Math.floor((x-X1)/AND));
const HU=[];{for(let x=1130;x<1870;x+=91)HU.push([x,YS]);for(let i=0;i<NP;i++)HU.push([X1+AND*(i+.36),YS-ALT*(i+1)]);for(let x=XT+42;x<3230;x+=88)HU.push([x,YT])}
const HB=[];{for(let x=3216;x>XT;x-=90)HB.push([x,YT]);for(let i=NP-1;i>=0;i--)HB.push([X1+AND*(i+.62),YS-ALT*(i+1)]);HB.push([1850,YS],[1770,YS],[1690,YS],[1615,YS],[1540,YS],[1465,YS],[1395,YS],[1330,YS])}
const nI=HU.length,nB=HB.length;
const pu=(K,t)=>cla(K,t)[0];const pul=(t,a,d)=>t<a?0:Math.exp(-(t-a)/d);
const faseI=t=>t<27?0:pu([[27,0.02],[28.75,3],[30.35,8.4],[33.9,8.4+NP],[35.0,nI-1.02]].map(a=>a),t);const lineal=(K,t)=>{let i=K.findIndex(k=>k[0]>t);if(i<0)return K[K.length-1][1];if(!i)return K[0][1];const a=K[i-1],b=K[i];return mez(a[1],b[1],(t-a[0])/(b[0]-a[0]))};
const pI=t=>lineal([[27,.02],[28.7,3],[30.3,8.2],[33.8,8.2+NP],[34.9,nI-1.02]],t),i0=nB-8,pB=t=>lineal([[37.95,.02],[38.9,2.6],[42.15,i0],[42.55,i0+1],[43.3,i0+1.5],[45.3,nB-1.02]],t);
const mezP=(a,b,q)=>a&&b?[mez(a[0],b[0],q),mez(a[1],b[1],q)]:b||a;
function heroe(t){ // devuelve posición, sentido y postura en espacio propio (origen: x del cuerpo, suelo absoluto)
 const G={id:0,cinta:true,ojo:1,vuelo:0,py:0};
 if(t<27){const l=su(tr(t,24.95,25.85)),g=tr(t,26.1,26.45),d=t<26.28?-1:1;let x=1130;
  G.py=mez(-24,-174,l)+10*S(l*Math.PI);G.torso=mez(.12,.05,l)+.5*S(l*Math.PI)-.1*pul(t,24.94,.12);G.sentado=l<.35;G.pieA=[mez(74,26,su(tr(t,24.95,25.3))),0];G.pieB=[mez(58,-22,su(tr(t,25.2,25.6))),0-14*S(Math.PI*tr(t,25.2,25.6))];G.manoA=mezP([72,-68],[30,G.py-2],l);G.manoB=mezP([60,-58],[-26,G.py],l);G.dA=G.dB=2;G.argolla=t<24.94;G.cab=-.05+.08*S(t*1.3);
  const es=su(tr(t,26.4,26.9));if(es)G.manoA=mezP(G.manoA,[50,G.py-128],es);if(es>.5){G.dA=0;G.gA=-.5;G.sA=-1}G.ojo=1-.9*es;return{x,y:YS,d,ap:Math.max(.12,Math.abs(1-2*g)),G}}
 if(t<37.95||t<37.3){const p=pI(t),s=paso(HU,p),mv=t<34.88;const q=t=>0;G.py=s.y;G.px=s.x;const pa=s.par?s.ap:s.fl,pb=s.par?s.fl:s.ap;G.pieA=pa;G.pieB=pb;G.aA=s.par?0:s.aF;G.aB=s.par?s.aF:0;G.torso=.07+.16*Math.max(0,s.inc)-.06*tr(t,34.5,35);G.vuelo=mv?-7+5*S(p*Math.PI):0;
  if(!mv){const e=su(tr(t,34.9,35.2));G.pieA=[mez(pa[0],s.x+24,e),YT];G.pieB=[mez(pb[0],s.x-22,e),YT];G.aA=G.aB=0;G.py=mez(s.y,YT-174,e)}
  const c=46*S(p*Math.PI);const bA=[s.x+c+6,G.py-6-Math.abs(c)*.2],bB=[s.x-c-4,G.py-6-Math.abs(c)*.2];const es=1-su(tr(t,28.9,29.6))+su(tr(t,31.1,31.7))*(1-su(tr(t,34.75,35.45)));const e=lim(es);
  G.manoB=bB;G.dB=2;G.manoA=mezP(bA,[s.x+46+8*S(t*2),G.py-130],e);G.dA=e>.5?0:2;if(e>.5)G.gA=-.55;G.sA=e>.4?-1:1;G.ojo=mez(1,.1,e);G.cab=mez(0,.12,e)-.16*su(tr(t,35.2,35.9));if(t>35.5){G.manoA=[s.x+26,G.py-4+0];G.manoA=mezP([s.x+46,G.py-130],[s.x+28,G.py-2],su(tr(t,34.8,35.6)));}
  return{x:0,y:0,abs:1,d:1,ap:t>37.7?Math.max(.12,1-2*tr(t,37.7,37.95)):1,cx:s.x,G}}
 {let p=pB(t);const s=paso(HB.map(([a,b])=>[-a,b]),p),X=s.x;G.px=X;G.py=s.y+5*0;const pa=s.par?s.ap:s.fl,pb=s.par?s.fl:s.ap;G.pieA=pa;G.pieB=pb;G.aA=s.par?0:s.aF;G.aB=s.par?s.aF:0;
  const tz=S(Math.PI*tr(t,42.2,43.3)),tz2=S(Math.PI*2*tr(t,42.2,43.0));G.torso=.08-.05*Math.max(0,-s.inc)+.62*tz;G.py+=26*tz;G.vuelo=-6+5*S(p*Math.PI)+18*tz;const c=44*S(p*Math.PI);const osc=su(tr(t,39.6,40.6)),qu=t>45.25?su(tr(t,45.25,45.6)):0;
  G.manoA=mezP([X+c+4,G.py-6],[X+100+10*S(t*3.1),G.py-84+16*S(t*2.3)],osc);G.manoA=mezP(G.manoA,[X+96,G.py-20+60*S(t*17)],tz);G.manoB=mezP([X-c-4,G.py-6],[X+66+12*S(t*2.7+1),G.py-58+14*S(t*3.3)],osc*.9);G.manoB=mezP(G.manoB,[X-50,G.py-130],tz);G.dA=G.dB=osc>.4?0:2;G.gA=osc>.4?.05+.3*S(t*2.6):undefined;G.gB=osc>.4?-.2+.3*S(t*2.2):undefined;G.sA=1;G.sB=1;G.ojo=mez(1,.12,osc);G.cab=-.08+.10*S(t*2.1)*osc+.2*tz;
  if(qu){G.pieA=[mez(pa[0],X+26,qu),YS];G.pieB=[mez(pb[0],X-24,qu),YS];G.aA=G.aB=0;G.py=mez(G.py,YS-173,qu);const pp=su(tr(t,46.4,47.4));G.torso=mez(G.torso,.16,pp);G.cab=mez(G.cab,.30,pp);G.manoA=mezP(G.manoA,[X+50,G.py-20],pp);G.manoB=mezP(G.manoB,[X+10,G.py-4],pp);if(pp>.6){G.gA=.8;G.gB=1.2}}
  return{x:0,y:0,abs:1,d:-1,ap:t<38.2?Math.max(.12,2*tr(t,37.95,38.2)-0):1,cx:-X,G}}}
const PRE=[[770,1,1],[892,0,2],[1010,1,3]];
function preso(k,t){const f=Math.floor(t*24)/24,[x,barba,id]=PRE[k],w=ran(k+4),gi=su(tr(t,44.55+k*.13,44.9+k*.13)),r=su(tr(t,45.35+k*.12,45.8+k*.1)),J=Math.max(0,S(f*(13.5+k*1.3)+k)),v=r*(.75+.25*S(f*1.7+k*2));
 const G={dA:2,dB:2,sentado:1,py:-24,pieA:[74,0],pieB:[58,0],argolla:1,barba,id,cinta:true,ojo:1,risa:v>.35};G.torso=.13+.02*S(t*1.1+k)-.46*v+.20*v*J;G.cab=.05*S(t*.8+k*2)-.42*v+.16*v*J;G.boca=v*(.5+.5*J);G.py+=-7*v*J;G.manoA=k==1?mezP([72,-66],[30,-58-7*J],v):[72,-66-9*v*J];if(k==2&&v>.3){const m=Math.max(0,S(f*9));G.manoA=mezP([72,-66],[78,-92-26*m],v)}G.manoB=[60,-56-4*v*J];
 const se=0;return{x,G,gi,se,J,v}}
function titere(t){return[[1420,t*2.9,.10*S(t*1.9),14*Math.abs(S(t*3.0)),10*S(t*1.4)],[1512,0,.12*S(t*2.1+1),8*S(t*2.4),8*S(t*1.8)],[1600,0,.10*S(t*1.6+2),16*S(t*2.0),9*S(t*1.3)]]}
const fig=(c,k,t,vu)=>{if(k==0){c.save();c.scale(.92,.92);caballo(c,{cuello:.08*S(t*2.2),pata:.5+.5*S(t*6),cola:S(t*3)});c.restore()}else if(k==1)jarron(c);else pajaro(c,.45*S(t*9))};
// dibuja algo en una capa aparte con canto encendido hacia la luz
function conLuz(c,cam,dib,luces,color='#120a07',caja){for(const[k,q]of[[AU,au],[AU2,a2]]){q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over';q.globalAlpha=1;q.filter='none';q.clearRect(0,0,AN,AL)}
 au.fillStyle=color;au.strokeStyle=color;aplica(au,cam);dib(au);
 for(const[lx,ly,col,an,fu]of luces){if(fu<=.01)continue;a2.setTransform(1,0,0,1,0,0);a2.globalCompositeOperation='source-over';a2.globalAlpha=1;a2.filter='none';a2.clearRect(0,0,AN,AL);a2.drawImage(AU,0,0);a2.globalCompositeOperation='source-in';a2.fillStyle=col;a2.fillRect(0,0,AN,AL);a2.globalCompositeOperation='destination-out';a2.filter=`blur(${an*.45}px)`;a2.drawImage(AU,-lx*an,-ly*an);a2.filter='none';au.setTransform(1,0,0,1,0,0);au.globalCompositeOperation='source-atop';au.globalAlpha=fu;au.drawImage(AU2,0,0);au.globalAlpha=1;au.globalCompositeOperation='source-over'}
 c.setTransform(1,0,0,1,0,0);c.drawImage(AU,0,0)}
const aplica=(c,k,f=1)=>c.setTransform(k.z,0,0,k.z,540-k.x*k.z*f-(1-f)*(k.rx||0)*k.z,960-k.y*k.z*f-(1-f)*(k.ry||0)*k.z);
// ---- decorado vivo ----
let CIE,ARB,HIE;
function prepara(){let c;[CIE,c]=cv(1400,1900);let gr=c.createLinearGradient(0,0,0,1900);[[0,'#3d6675'],[.3,'#7fa6a4'],[.55,'#e6cf9f'],[.75,'#f3bd76'],[1,'#e8a35c']].forEach(([a,b])=>gr.addColorStop(a,b));c.fillStyle=gr;c.fillRect(0,0,1400,1900);
 for(let i=0;i<26;i++){const x=ran(i)*1400,y=250+ran(i+50)*800,w=160+ran(i+9)*320;c.save();c.filter='blur(16px)';c.globalAlpha=.10+.18*ran(i+3);c.fillStyle=y>700?'#ffe9c4':'#ffffff';for(let j=0;j<7;j++){c.beginPath();c.ellipse(x+(j-3)*w/8,y+12*ran(i*7+j),w/5,14+20*ran(i+j),0,0,TAU);c.fill()}c.restore()}
 [ARB,c]=cv(2100,1700);c.translate(1050,1690);c.strokeStyle='#2c1a10';c.lineCap='round';const ho=[];const rama=(x,y,a,l,w,n)=>{const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a-.25)*l*.5,y+Math.sin(a-.25)*l*.5,x2,y2);c.stroke();if(n<3)for(let i=0;i<4;i++)ho.push([x2,y2,n]);if(n<=0)return;const m=n>4?2:3;for(let i=0;i<m;i++)rama(x2,y2,a+(i-(m-1)/2)*(.55+.3*ran(x2+i))+.18*(ran(y2+i)-.5),l*(.70+.14*ran(x2*2+i)),w*.64,n-1)};rama(0,0,-1.62,330,74,6);
 const V=['#27401d','#3c5a24','#577a2c','#7d9a38','#b3b654','#e0cf7a'];for(let k=0;k<6;k++)for(let i=0;i<ho.length;i++){const s=i*13+k*977,[x,y]=ho[i];const px=x+(ran(s)-.5)*150-(k>3?26:0),py=y+(ran(s+1)-.5)*130-k*7;c.fillStyle=V[k];c.globalAlpha=k<2?.95:k<4?.8:.5;if(k>3&&ran(s+2)>.5)continue;c.beginPath();c.ellipse(px,py,13-k*1.1,6.4-k*.5,ran(s+3)*3,0,TAU);c.fill()}
 HIE=[];for(let i=0;i<1500;i++)HIE.push([3290+ran(i)*1950,ran(i+7),ran(i+13),ran(i+19)]);HIE.sort((a,b)=>a[2]-b[2])}
function cielo(c,k,t){c.setTransform(1,0,0,1,0,0);const f=.25,ox=540-(k.x-3700)*k.z*.12,oy=(3560-k.y)*k.z*.28;c.drawImage(CIE,ox-900,oy-160,1800,2300);
 const sx=ox+150,sy=oy+960;let g=c.createRadialGradient(sx,sy,10,sx,sy,620);g.addColorStop(0,'rgba(255,250,225,1)');g.addColorStop(.09,'rgba(255,244,205,.95)');g.addColorStop(.25,'rgba(255,226,160,.45)');g.addColorStop(1,'rgba(255,210,140,0)');c.fillStyle=g;c.fillRect(0,0,AN,AL);
 // montes, uno tras otro en la bruma
 [[.30,'#c9b48c',190,1.1,3],[.42,'#a49a72',140,1.7,11],[.58,'#76804f',96,2.4,23],[.76,'#4b5c30',58,3.6,31]].forEach(([p,co,al,fr,s])=>{const X=540-k.x*k.z*p,Y=960+(YT-k.y)*k.z*mez(.75,1,p)-al*k.z*.55;c.beginPath();c.moveTo(-10,AL+10);for(let x=-10;x<=AN+20;x+=10){const u=(x-X)/k.z/420*fr*.5+s;c.lineTo(x,Y-al*k.z*(.9*S(u)+.5*S(u*2.3+1)+.16*S(u*7.1)+.06*S(u*19)))}c.lineTo(AN+20,AL+10);c.fillStyle=co;c.fill()});
 return[sx,sy]}
function fuego(c,t,x,y,s){c.save();c.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const w=s*(34+ran(i)*30),al=s*(150+130*ran(i+4))*(.78+.3*S(t*(5+ran(i+2)*4)+i*2)),bx=x+(i-4)*s*17,P=[],n=7;for(let j=0;j<=n;j++){const u=j/n;P.push([bx-w*.5*Math.pow(1-u,.7)*(1-.25*u)+s*20*u*S(t*7+i+u*5)+s*14*u*S(t*11.3+i*3+u*8),y-al*u])}for(let j=n-1;j>=0;j--){const u=j/n;P.push([bx+w*.5*Math.pow(1-u,.7)+s*20*u*S(t*7+i+u*5)+s*14*u*S(t*11.3+i*3+u*8),y-al*u])}const g=c.createLinearGradient(0,y,0,y-al);g.addColorStop(0,'rgba(255,214,120,.55)');g.addColorStop(.35,'rgba(255,150,40,.42)');g.addColorStop(1,'rgba(200,40,5,0)');c.fillStyle=g;c.beginPath();curva(c,P,true,1);c.fill()}
 for(let i=0;i<5;i++){const al=s*(80+50*ran(i+30))*(.8+.3*S(t*9+i*2)),bx=x+(i-2)*s*20;const g=c.createLinearGradient(0,y,0,y-al);g.addColorStop(0,'rgba(255,236,170,.6)');g.addColorStop(1,'rgba(255,190,80,0)');c.fillStyle=g;c.beginPath();curva(c,[[bx-s*13,y],[bx-s*9,y-al*.4],[bx+s*9*S(t*8+i),y-al],[bx+s*10,y-al*.4],[bx+s*13,y]],true,1);c.fill()}
 const g=c.createRadialGradient(x,y-s*70,0,x,y-s*70,s*460);g.addColorStop(0,'rgba(255,150,50,.5)');g.addColorStop(.4,'rgba(255,100,20,.16)');g.addColorStop(1,'rgba(255,80,10,0)');c.fillStyle=g;c.fillRect(x-s*480,y-s*540,s*960,s*960);c.restore()}
function camara(t){const h=heroe(t),hx=h.abs?h.cx:h.x,hy=h.abs?h.G.py+174:YS,Q=(x,zo,dy=385)=>[x,YS-dy/zo,zo],q=(a,b,f)=>a.map((v,i)=>mez(v,b[i],f));
 let c=cla([[23,...Q(560,1.12)],[24.6,...Q(1075,2.0)],[25.95,...Q(1140,1.75)],[27.5,...Q(1360,1.42)],[29.1,...Q(1500,1.36)]],t);const y=(zo,d=385)=>hy-d/zo;
 c=q(c,[hx+40,y(1.5),1.5],su(tr(t,29.2,30.6)));c=q(c,[3190,YT-385/1.55,1.55],su(tr(t,33.3,34.7)));c=q(c,[3572,YT-385/1.24,1.24],su(tr(t,35.4,36.7)));
 c=q(c,[hx-40,y(1.5),1.5],su(tr(t,37.9,39.4)));c=q(c,[1065,YS-385/1.42,1.42],su(tr(t,43.9,45.2)));c=q(c,[850,YS-400/2.75,2.75],su(tr(t,46.0,48.6)));
 const tem=pul(t,42.35,.25),g=pul(t,24.94,.12);return{x:c[0]+9*S(t*43)*tem,y:c[1]+16*S(t*50)*tem+6*S(t*60)*g,z:c[2]}}
function dibuja(t){const c=z,k=camara(t);k.rx=0;k.ry=0;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.fillStyle='#050302';c.fillRect(0,0,AN,AL);let sol=[-9,-9];
 const fuera=k.x+540/k.z>3150;if(fuera)sol=cielo(c,k,t);
 const fl=.92+.10*S(t*11)*S(t*3.7)+.07*S(t*23+1),pg=pul(t,44.0,1);
 const im=(i,a=1,op='source-over')=>{c.globalAlpha=a;c.globalCompositeOperation=op;aplica(c,k);c.imageSmoothingQuality='high';c.drawImage(i,0,M.Y0,M.W,M.H);c.globalAlpha=1;c.globalCompositeOperation='source-over'};
 // árbol del campo (detrás del caballo)
 if(fuera){aplica(c,k);const v=S(t*.8)*.006;c.save();c.translate(4330,YT+14);c.transform(1,0,v,1,0,0);c.drawImage(ARB,-1050*.78,-1690*.78,2100*.78,1700*.78);c.restore()}
 return[k,sol,fl,im]}

// Personajes con esqueleto para el teatro de sombras
const TAU=Math.PI*2,rot=(x,y,a)=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)],S=Math.sin,Co=Math.cos;
const ran=i=>{const x=Math.sin(i*127.1+3.3)*43758.5453;return x-Math.floor(x)};
function curva(c,P,cerr=true,t=.5){const n=P.length;c.moveTo(P[0][0],P[0][1]);for(let i=0;i<(cerr?n:n-1);i++){const g=j=>cerr?P[(j+n)%n]:P[lim(j,0,n-1)],a=g(i-1),b=g(i),d=g(i+1),e=g(i+2);c.bezierCurveTo(b[0]+(d[0]-a[0])*t/3,b[1]+(d[1]-a[1])*t/3,d[0]-(e[0]-b[0])*t/3,d[1]-(e[1]-b[1])*t/3,d[0],d[1])}if(cerr)c.closePath()}
function miembro(c,a,b,ra,rb,bu=0){const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,P=(u,r)=>[a[0]+dx*u+nx*r,a[1]+dy*u+ny*r];c.beginPath();curva(c,[P(-.06,0),P(.02,ra),P(.32,mez(ra,rb,.3)+bu),P(.72,mez(ra,rb,.75)+bu*.3),P(1,rb),P(1.04,0),P(1,-rb),P(.7,-mez(ra,rb,.7)),P(.3,-mez(ra,rb,.3)),P(.02,-ra)],true,1);c.fill()}
function ik(a,b,l1,l2,s){let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy),m=(l1+l2)*.998;if(d>m){b=[a[0]+dx/d*m,a[1]+dy/d*m];dx=b[0]-a[0];dy=b[1]-a[1];d=m}const q=Math.acos(lim((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1)),k=Math.atan2(dy,dx)+s*q;return[[a[0]+Math.cos(k)*l1,a[1]+Math.sin(k)*l1],b]}
// cabeza de perfil griego mirando a la derecha; boca 0..1 (se dibuja a 0,64)
function cabeza(c,o){c.save();c.scale(.64,.64);const b=o.boca||0,a=b*.62,B=[-6,-20],q=(x,y)=>{const r=rot(x-B[0],y-B[1],a);return[r[0]+B[0],r[1]+B[1]]};
 c.beginPath();curva(c,[[-17,22],[-19,0],[-33,-22],[-39,-46],[-31,-70],[-9,-84],[14,-83],[28,-72],[32,-58],[33,-50],[37,-42],[45,-31],[42,-28],[35,-27],[37,-22],[30,-18.5],[14,-17],[2,-12],[-1,4],[2,22]],true,.9);c.fill();
 c.beginPath();curva(c,[[-8,-22],q(12,-20),q(30,-20),q(35,-17),q(31,-12),q(34,-5),q(28,2),q(14,-1),q(2,-5),[-12,-8]],true,.9);c.fill();
 if(o.barba){c.beginPath();curva(c,[q(-6,-14),q(10,-9),q(27,-12),q(35,-8),q(39,4),q(37,17),q(30,28),q(22,24),q(10,14),q(-4,4)],true,.9);c.fill()}
 // pelo corto y ondulado, pegado al cráneo
 const H=[[31,-70],[24,-78],[14,-85],[2,-88],[-11,-86],[-22,-80],[-32,-71],[-38,-59],[-41,-46],[-38,-33],[-32,-22],[-25,-12]];for(let i=0;i<H.length;i++){c.beginPath();c.ellipse(H[i][0],H[i][1],8+1.6*ran(i+(o.id||0)*9),5.6,Math.atan2(H[i][1]+48,H[i][0]+4)+1.1,0,TAU);c.fill()}
 c.save();c.globalCompositeOperation='destination-out';c.lineCap='round';if(o.cinta!==false){c.lineWidth=2.6;c.beginPath();c.moveTo(30,-63);c.quadraticCurveTo(-4,-56,-37,-42);c.stroke()}
 if(o.ojo){if(o.risa||o.ojo<.25){c.lineWidth=2.4;c.beginPath();if(o.risa)c.arc(22,-41,5.5,Math.PI*1.12,Math.PI*1.88);else{c.moveTo(17,-45);c.lineTo(28,-43.5)}c.stroke()}else{c.beginPath();c.ellipse(23,-45,5.6,2.5*o.ojo,.08,0,TAU);c.fill()}}c.restore();c.restore()}
function pie(c,p,a){c.save();c.translate(p[0],p[1]);c.rotate(a);c.beginPath();curva(c,[[-10,-6],[-11,2],[-6,5],[14,5],[31,5],[33,1],[24,-4],[9,-12],[0,-16],[-8,-14]],true,1);c.fill();c.restore()}
function mano(c,p,a,dedo){if(dedo===2){c.save();c.translate(p[0],p[1]);c.rotate(a);c.beginPath();curva(c,[[-5,-5],[6,-7],[16,-5],[20,1],[15,6],[4,7],[-5,5]],true,1);c.fill();c.restore();return}c.save();c.translate(p[0],p[1]);c.rotate(a);c.beginPath();if(dedo){curva(c,[[-5,-7],[8,-8],[14,-5],[34,-4],[34,1],[15,3],[12,8],[0,9],[-5,6]],true,1);c.fill()}else{curva(c,[[-5,-6],[7,-8],[15,-6],[18,0],[14,6],[5,8],[-5,6]],true,1);c.fill();for(const[y,l,g]of[[-5,22,-.07],[-2,24.5,-.01],[1.5,24,.05],[4.6,21,.11]]){c.save();c.rotate(g);c.beginPath();c.roundRect(8,y-2.1,l-8,4.2,2.1);c.fill();c.restore()}c.save();c.rotate(-.75);c.beginPath();c.roundRect(3,-3,17,5,2.5);c.fill();c.restore()}c.restore()}
// figura en su propio espacio: pelvis en (0,-cad); mira a la derecha
const L={mu:88,pi:88,br:64,an:58,to:100};
function figura(c,o){const P=[o.px||0,o.py],T=o.torso||0,up=(x,y)=>{const r=rot(x,y,T);return[P[0]+r[0],P[1]+r[1]]},cu=up(5+7*(o.boca||0),-L.to-19),ho=up(1,-L.to+12);
 const pierna=(f,a,s=-1)=>{const h=[P[0]+(s==-1?0:0),P[1]+2],[k,q]=ik(h,[f[0],f[1]-14],L.mu,L.pi,-1);miembro(c,h,k,21,13,3);miembro(c,k,q,13,7.5,-5);pie(c,[q[0],q[1]+9],a||0)};
 const brazo=(m,g,d,s)=>{const[k,q]=ik(ho,m,L.br,L.an,s??1);miembro(c,ho,k,13.5,9,2);miembro(c,k,q,9.5,6,2);mano(c,q,g??Math.atan2(q[1]-k[1],q[0]-k[0]),d)};
 if(o.manoB)brazo(o.manoB,o.gB,o.dB,o.sB);if(o.pieB)pierna(o.pieB,o.aB);
 c.beginPath();curva(c,[up(-21,6),up(-18,-34),up(-28,-72),up(-22,-98),up(-9,-110),up(12,-110),up(23,-96),up(30,-74),up(18,-36),up(20,6),up(0,14)],true,1);c.fill();
 c.beginPath();curva(c,[up(-11,-92),up(-7,-116),up(-4,-132),up(8,-132),up(9,-116),up(13,-92)],true,1);c.fill();
 if(o.pieA)pierna(o.pieA,o.aA);
 // paño a la cintura
 const w=o.vuelo||0;c.beginPath();const fa=[up(-22,-16),up(21,-16),up(25,6)],dn=(x,y)=>[P[0]+x+w*(y/50),P[1]+y];const kx=o.sentado?0:1;if(kx){curva(c,[...fa,dn(29,30),dn(24,58),dn(12,50),dn(2,64),dn(-9,52),dn(-22,60),dn(-29,34),up(-26,4)],true,.7);c.fill()}
 c.save();c.translate(cu[0],cu[1]);{const g=o.gira??1;c.rotate(T*.55+(o.cab||0)*(g<0?-1:1));c.scale(g,1)}cabeza(c,o);if(o.argolla){c.lineWidth=5;c.strokeStyle=c.fillStyle;c.beginPath();c.ellipse(-3,8,13,5,.1,0,TAU);c.stroke()}c.restore();
 if(o.manoA)brazo(o.manoA,o.gA,o.dA,o.sA);return{cu}}
// paso: sigue una lista de huellas; p es la fase (en pasos)
function paso(F,p,dir){p=lim(p,0,F.length-1.001);const i=Math.floor(p),u=p-i,e=su(u),A=F[i],Z=F[Math.max(0,i-1)],N=F[Math.min(F.length-1,i+1)];
 const m0=[(Z[0]+A[0])/2,(Z[1]+A[1])/2],m1=[(A[0]+N[0])/2,(A[1]+N[1])/2],dy=N[1]-Z[1];const x=mez(m0[0],m1[0],u),sube=lim(-dy/140,-1,1);
 const alto=dy>20?Z[1]-16:Math.min(Z[1],N[1])-(26+20*Math.abs(sube));const f=[mez(Z[0],N[0],e),u<.5?mez(Z[1],alto,su(u*2)):mez(alto,N[1],su(u*2-1))];
 const y=mez(Math.max(m0[1],A[1]-6),Math.max(m1[1],A[1]-34*Math.max(0,sube)),su(u))-175-3*S(u*Math.PI)+(sube>0?-8*S(u*Math.PI):8*Math.abs(sube));
 return{x,y,ap:A,fl:f,par:i%2,u,inc:sube,aF:(u<.5?.5*S(u*TAU)*1:-.35*S((u-.5)*TAU))}}
// caballo mirando a la izquierda, casco en y=0
function caballo(c,o={}){const n=o.cuello||0,pv=[-52,-118],q=(x,y,k=1)=>{const r=rot(x-pv[0],y-pv[1],n*k);return[r[0]+pv[0],r[1]+pv[1]]};
 const pata=(a,b,d,r1,r2,r3)=>{miembro(c,a,b,r1,r2,1.5);miembro(c,b,d,r2,r3,0);c.beginPath();c.moveTo(d[0]-6,d[1]-3);c.lineTo(d[0]+6,d[1]-3);c.lineTo(d[0]+8,d[1]+7);c.lineTo(d[0]-9,d[1]+7);c.fill()};
 const lev=o.pata||0;pata([-48,-82],[-46,-42],[-44,-7],13,7,4.6);pata([58,-86],[80,-46],[74,-7],18,8,5);
 const base=c.fillStyle,osc=o.osc||base;const w=o.cola||0;c.fillStyle=osc;c.beginPath();curva(c,[[74,-124],[86,-122],[98+w*6,-104],[104+w*14,-70],[106+w*24,-26],[98+w*24,-36],[92+w*14,-66],[82,-100]],true,1);c.fill();c.fillStyle=base;
 c.beginPath();curva(c,[[-78,-104],[-72,-82],[-50,-64],[-8,-57],[34,-64],[62,-66],[84,-88],[84,-112],[68,-129],[36,-128],[4,-124],[-24,-131],[-46,-138],[-66,-124]],true,1);c.fill();
 const k1=lev?[-84-10*lev,-70-22*lev]:[-64,-42];pata([-60,-84],k1,lev?[k1[0]+14*lev,k1[1]+36]:[-65,-7],14,7,4.6);pata([64,-88],[74,-44],[62,-7],20,8.5,5);
 c.beginPath();curva(c,[[-22,-131],q(-44,-160,.5),q(-66,-186),q(-84,-203),q(-87,-219),q(-93,-206),q(-97,-219),q(-101,-203),q(-111,-190),q(-124,-168),q(-136,-151),q(-137,-141),q(-130,-136),q(-119,-139),q(-108,-152),q(-95,-159),q(-88,-150,.8),[-78,-122],[-74,-98],[-40,-96]],true,1);c.fill();
 c.fillStyle=osc;for(let i=0;i<11;i++){const u=i/10,a=q(mez(-88,-32,u),mez(-206,-140,u)-3*S(u*3),mez(1,.4,u));c.beginPath();c.moveTo(a[0]-5,a[1]-2);c.quadraticCurveTo(a[0]+10,a[1]+4+(o.crin||0)*S(i),a[0]+13+(o.crin||0)*2,a[1]+24+4*ran(i));c.quadraticCurveTo(a[0]+4,a[1]+14,a[0]-4,a[1]+8);c.fill()}c.fillStyle=base;
 if(o.ojo){c.save();c.globalCompositeOperation='destination-out';const e=q(-104,-184);c.beginPath();c.arc(e[0],e[1],2.2,0,TAU);c.fill();c.restore()}}
function jarron(c){c.beginPath();curva(c,[[-26,-150],[26,-150],[24,-140],[13,-130],[13,-118],[36,-96],[40,-66],[28,-34],[14,-14],[22,-4],[22,0],[-22,0],[-22,-4],[-14,-14],[-28,-34],[-40,-66],[-36,-96],[-13,-118],[-13,-130],[-24,-140]],true,.8);c.fill()}
function pajaro(c,a=0){c.beginPath();curva(c,[[-62,-44],[-50,-56],[-36,-54],[-14,-46],[16,-36],[40,-24],[70,-14],[64,0],[36,-4],[4,-12],[-24,-22],[-44,-36]],true,1);c.fill();for(const s of[1,.82]){c.save();c.translate(-6,-40);c.rotate((s==1?-.1:.35)+a*(s==1?1:.7));c.beginPath();curva(c,[[-12,4],[-22,-26],[-20,-66],[-4,-104],[4,-84],[10,-88],[14,-66],[21,-68],[22,-44],[28,-42],[24,-12],[14,6]],true,.9);c.fill();c.restore()}}

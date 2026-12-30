let c, g, W = 400, H = 400, s = 1, ox = 0, oy = 0; const TINTA='#1E1B4B', ROJO='#E5322D', LILA='#34307A', ROSA='#FF9CC2'; const COLG={};
const lim=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), tr=(t,a,b)=>lim((t-a)/(b-a)), mez=(a,b,k)=>a+(b-a)*k, su=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2, sal=k=>1-Math.pow(1-k,3), muelle=k=>k<=0?0:k>=1?1:1-Math.exp(-6*k)*Math.cos(11*k);
const izq=()=>0,der=()=>400,arr=()=>0,aba=()=>600,circ=()=>{},fondo=()=>{};

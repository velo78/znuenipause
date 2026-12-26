/* ================= Autofrei wohnen: Ein Haus darf auch nur am Fussweg stehen. Die Rettung fährt auf dem Weg bis vor die Tür ================= */
const strOk=i=>code[i]==1&&!unterG[i]&&!S.str[strG[i]]?.ab,wegOk=i=>WEGG.has(S.g[i])&&!S.z[i]&&!S.y[i]&&code[i]!=3,wegC=new Map();
const strBei=(a,b)=>{for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)if(Math.abs(i)+Math.abs(j)<4&&cod(a+i,b+j)==1)return true;return false};
/* Von der Haustür dem Fussweg entlang bis zur nächsten Strasse: {f} oder {str,P} mit den Feldern ab der Strasse */
function wegVon(a,b){const k=a+','+b;if(wegC.has(k))return wegC.get(k);const v=new Map(),Q=[],L=[];for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){const x=a+i,z=b+j,d=Math.abs(i)+Math.abs(j);if(d<4&&drin(x,z)&&wegOk(z*B+x))L.push([d,z*B+x])}L.sort((p,q)=>p[0]-q[0]);let r={f:L.length?'Der Fussweg zur Haustür ist noch nicht mit einer Strasse verbunden':'Die Haustür braucht eine Strasse oder einen Fussweg in der Nähe'};
 for(const[,i0]of L){if(!r.f)break;if(v.has(i0))continue;Q.length=0;v.set(i0,-1);Q.push(i0);for(let n=0;n<Q.length;n++){const i=Q[n];if(strOk(i)){const P=[];for(let k=v.get(i);k!=-1;k=v.get(k))P.push([k%B,k/B|0]);r={f:'',str:[i%B,i/B|0],P};break}const x=i%B,z=i/B|0;for(let k=0;k<4;k++){const u=x+DX[k],w=z+DZ[k],j=w*B+u;if(!drin(u,w)||v.has(j)||!(wegOk(j)||code[j]==5||strOk(j)))continue;v.set(j,i);Q.push(j)}}}wegC.set(k,r);return r}
const nurWeg=h=>{const[a,b]=hausTuer(h);if(strBei(a,b))return null;const w=wegVon(a,b);return w.f?null:w};
/* Fahrt auf dem Fussweg */
const pfadLinie=(a,w)=>{const P=[[a.X,a.Z],...w.P.map(([x,z])=>[x+.5,z+.5])],l=[0];for(let i=1;i<P.length;i++)l.push(l[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return{P,l}};
function pfadStart(a,w,art){a.pf={...pfadLinie(a,w),art,G:w.G,park:w.park,ph:w.ph,s:0,w:0,warte:0};if(art=='raus')a.pf.s=a.pf.l.at(-1)}
function pfadTakt(a,dt){const p=a.pf,L=p.l.at(-1),ruck=p.art!='hin'&&p.art!='heim',ort=s=>{s=clamp(s,0,L);let i=1;while(i<p.l.length-1&&p.l[i]<s)i++;const t=(s-p.l[i-1])/((p.l[i]-p.l[i-1])||1),A=p.P[i-1],C=p.P[i];return[A[0]+(C[0]-A[0])*t,A[1]+(C[1]-A[1])*t]};if(vorf?.a==a&&!vorf.da)vorf.z=Math.min(vorf.z,48);
 if(p.warte>0){p.warte-=dt;if(p.warte<=0)p.art='zur'}else{const[vx,vz]=ort(p.s+(ruck?-1.6:1.6));/* für Leute kurz anhalten */const mensch_=leute.concat(passanten).some(o=>o.da&&!o.e&&Math.hypot(o.x-vx,o.z-vz)<.7);if(mensch_&&p.w<1.4)p.w+=dt;else{if(!mensch_)p.w=0;p.s+=(ruck?-1:1)*2.6*dt}}
 if(p.art=='hin'&&p.s>=L-.4&&!p.warte){p.s=L-.4;p.warte=6;if(vorf?.a==a)vorf.da=5}
 if(p.art=='heim'&&p.s>=L){if(p.park)return ppDa(a);if(p.ph)ppPhDa(p.ph);torPark(p.G,a,0);wegF(a);return}
 if(ruck&&p.s<=0){a.pf=null;a.geist=2.5;return}
 const[x,z]=ort(p.s),h=.5,A=ort(p.s-h),C=ort(p.s+h);a.X=x;a.Z=z;if(p.art=='raus'){/* vorwärts hinaus */const w=Math.atan2(-(A[1]-C[1]),A[0]-C[0]);drehA(a,w,dt)}else drehA(a,Math.atan2(-(C[1]-A[1]),C[0]-A[0]),dt);a.m.position.set(x,.17,z);a.m.rotation.y=a.w;a.m.visible=true}
const drehA=(a,w,dt)=>{let d=w-a.w;d=Math.atan2(Math.sin(d),Math.cos(d));a.w+=d*Math.min(1,dt*7)};

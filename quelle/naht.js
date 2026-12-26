/* ================= Nahtstellen: Wege, Parkplätze, Busbahnhof und Trottoir gehen von selbst ineinander über =================
   Rein optisch und automatisch, es braucht kein Werkzeug dafür. */
const ASPH='#787f87',KERB='#cfc8ba',HECK='#5f9a4c',HAUTL=new Set(['parkpl','epark','parkr','parkh','busbhf']);
/* Flache Streifen und Vielecke mit Farbe je Punkt */
class Flach{constructor(){this.p=[];this.n=[];this.c=[]}
 tri(a,b,c,y,f){const q=farbe(f);const s=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);for(const v of s>0?[a,c,b]:[a,b,c]){this.p.push(v[0],y,v[1]);this.n.push(0,1,0);this.c.push(q.r,q.g,q.b)}return this}
 vier(a,b,c,d,y,f){return this.tri(a,b,c,y,f).tri(a,c,d,y,f)}
 re(x0,z0,x1,z1,y,f){return this.vier([x0,z0],[x1,z0],[x1,z1],[x0,z1],y,f)}
 fertig(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));return g}}
const wegG=(x,z)=>{if(!drin(x,z))return'';const i=z*B+x;return WEGG.has(S.g[i])&&!S.z[i]&&code[i]!=1&&code[i]!=2?S.g[i]:''},
 platzH=(x,z)=>{if(!drin(x,z)||code[z*B+x]!=3)return null;const h=KA.haus[hausG[z*B+x]];return h&&HAUTL.has(h.eigen?.t)&&h.st>=0?h:null},
 naBelag=(x,z)=>{if(!drin(x,z))return true;const c=code[z*B+x];return c==1||c==5||!!wegG(x,z)||!!platzH(x,z)},
 naFest=(x,z)=>naBelag(x,z)||[2,3,6,9].includes(code[z*B+x])||!!S.z[z*B+x]||!!S.g[z*B+x]&&S.g[z*B+x]!='blumen',
 naLeer=(x,z,bel)=>drin(x,z)&&[0,4].includes(code[z*B+x])&&!S.z[z*B+x]&&!S.y[z*B+x]&&!S.g[z*B+x]&&!bel.has(z*B+x)&&!(S.gar&&garAn(x,z))&&!neb(x,z);
/* ---------- Wege: runde Ecken, ausgerundete Einmündungen, feiner Rand ---------- */
const ECK=[[0,0,-1,-1],[1,0,1,-1],[1,1,1,1],[0,1,-1,1]],WRAND={platten:'#c9c0ad',veloweg:'#e8e2d4',radfuss:'#e8e2d4',finne:'#e8e2d4',zufahrt:KERB,kies:'#bfae8c'};
const bogenP=(mx,mz,r,w0,w1,n=6)=>Array.from({length:n+1},(_,i)=>{const w=w0+(w1-w0)*i/n;return[mx+Math.cos(w)*r,mz+Math.sin(w)*r]});
function wegForm(L,t,F){/* gibt eine Geometrie wie flaechen(), aber mit weichen Umrissen */const p=[],u=[],n=[],tri=(a,b,c)=>{const s=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);for(const v of s>0?[a,c,b]:[a,b,c]){p.push(v[0],.02,v[1]);u.push(v[0],v[1]);n.push(0,1,0)}},rf=WRAND[t],y=.027;
 for(const[x,z]of L){const N_=[[0,-1],[1,0],[0,1],[-1,0]].map(([a,b])=>naFest(x+a,z+b)),zahl=N_.filter(Boolean).length,Q=[],seit=[[],[],[],[]];
  ECK.forEach(([cx,cz,dx,dz],e)=>{const h=N_[dx<0?3:1],v=N_[dz<0?0:2],R=!h&&!v?(zahl>=2?.62:zahl==1?.34:.44):0;if(!R){Q.push([[x+cx,z+cz]]);return}const mx=x+cx-dx*R,mz=z+cz-dz*R,w=[Math.PI,-Math.PI/2,0,Math.PI/2][e],P=bogenP(mx,mz,R,w,w+Math.PI/2);Q.push(P);if(rf)for(let i=0;i<P.length-1;i++){const k=q=>[mx+(q[0]-mx)*(1-.06/R),mz+(q[1]-mz)*(1-.06/R)];F.vier(P[i],P[i+1],k(P[i+1]),k(P[i]),y,rf)}});
  const A=Q.flat(),m=[x+.5,z+.5];for(let i=0;i<A.length;i++)tri(m,A[i],A[(i+1)%A.length]);
  if(rf){const g=(e)=>[Q[e].at(-1),Q[(e+1)%4][0]];[[0,0,1],[1,-1,0],[2,0,-1],[3,1,0]].forEach(([e,nx,nz])=>{if(N_[e])return;const[a,b]=g(e);F.vier(a,b,[b[0]+nx*.06,b[1]+nz*.06],[a[0]+nx*.06,a[1]+nz*.06],y,rf)})}
  /* Schwelle, wo ein anderer Belag beginnt */for(const[a,b]of[[1,0],[0,1]]){const o=wegG(x+a,z+b);if(o&&o!=t)a?F.re(x+.94,z+.04,x+1.06,z+.96,y,'#b3aa98'):F.re(x+.04,z+.94,x+.96,z+1.06,y,'#b3aa98')}
  for(const[a,b]of[[-1,0],[0,-1]]){const o=wegG(x+a,z+b);if(o&&o!=t&&WRAND[o]==null&&WRAND[t]==null)a?F.re(x-.05,z+.04,x+.05,z+.96,y,'#a89a80'):F.re(x+.04,z-.05,x+.96,z+.05,y,'#a89a80')}}
 /* Ausrundungen auf dem Gras neben Abzweigern und Einmündungen */
 const da=new Set();for(const[x,z]of L)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Z=z+b,i=Z*B+X;if(da.has(i)||!drin(X,Z)||naFest(X,Z))continue;da.add(i);for(const[cx,cz,dx,dz]of ECK){if(!naBelag(X+dx,Z)||!naBelag(X,Z+dz)||!naBelag(X+dx,Z+dz))continue;const w=[wegG(X+dx,Z),wegG(X,Z+dz)].find(Boolean);if(w!=t)continue;const R=.42,kx=X+cx,kz=Z+cz,mx=kx-dx*R,mz=kz-dz*R,P=[];for(let q=0;q<=6;q++){const o=q/6*Math.PI/2;P.push([mx+dx*Math.cos(o)*R,mz+dz*Math.sin(o)*R])}for(let q=0;q<6;q++){tri([kx,kz],P[q],P[q+1]);if(rf){const k=v=>[mx+(v[0]-mx)*(1+.06/R),mz+(v[1]-mz)*(1+.06/R)];F.vier(P[q],P[q+1],k(P[q+1]),k(P[q]),y,rf)}}}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));return g}
/* ---------- Plätze: Ränder, Durchgänge, Einfahrten ---------- */
function nahtBild(add,F){const g=new Geo(),bel=wegBel(),PF='#d9d2c3',yP=.036,PL=KA.haus.filter(h=>HAUTL.has(h.eigen?.t)&&h.st>=0),luck=new Map(),offen=new Set(),kz=(x,z,d)=>x+','+z+','+d;
 const tuer=new Set(PL.map(h=>hausTuer(h).join()));for(const l of ppCache().L)for(const[a,b]of l.feld)tuer.add(a+','+b);
 const streif=(x,z,d,f=PF)=>{/* Gehstreifen quer über die Platzkante, d zeigt nach aussen */const[a,b]=[DX[d],DZ[d]],m=[x+.5,z+.5];for(let i=0;i<4;i++){const s=.44-i*.26,u=m[0]+a*s,v=m[1]+b*s;a?F.re(u-.07,m[1]-.36,u+.07,m[1]+.36,yP,'#f2efe6'):F.re(m[0]-.36,v-.07,m[0]+.36,v+.07,yP,'#f2efe6')}};
 /* Lücken von einem oder zwei Feldern zu einem Nachbarplatz oder Weg finden */
 const SL=ppCache().L.flatMap(l=>l.h&&!l.D.bus?l.S||[]:[]),besetzt=(x,z)=>SL.some(s=>Math.abs(s.x-x-.5)<1.05&&Math.abs(s.z-z-.5)<1.15);const laeufe=[];for(const h of PL){const[hx,hz,w,t]=h;for(let d=0;d<4;d++){const n=DX[d]?t:w;let lauf=null;const ende=()=>{if(lauf){laeufe.push(lauf);lauf=null}};for(let i=0;i<n;i++){const x=DX[d]?(DX[d]>0?hx+w-1:hx):hx+i,z=DX[d]?hz+i:(DZ[d]>0?hz+t-1:hz),a=x+DX[d],b=z+DZ[d];let l=0,o=null;for(;l<3;l++){const u=x+DX[d]*(l+1),v=z+DZ[d]*(l+1);if(tuer.has(u+','+v)){o=null;break}const p=platzH(u,v);if(p){o=p!=h?'P':null;break}if(wegG(u,v)){o='W'+wegG(u,v);break}if(drin(u,v)&&code[v*B+u]==5){o=l?'T':'t';break}if(!naLeer(u,v,bel))break}
   if(l>2)o=null;const s=o&&o!='t'?o+l:null;if(!s){ende();continue}if(lauf&&lauf.s==s)lauf.L.push([x,z]);else{ende();lauf={s,o,l,d,h,L:[[x,z]]}}}ende()}}
 for(const r of laeufe){const{o,l,d,L}=r,mitte_=L.length>>1,fr=L.map((_,i)=>i).filter(i=>!besetzt(...L[i])).sort((a,b)=>Math.abs(a-mitte_)-Math.abs(b-mitte_)),mi=fr[0]??mitte_,[a,b]=[DX[d],DZ[d]];if(o=='P'){/* Platz an Platz: der Zwischenraum wird gemeinsamer Belag */
    for(let i=0;i<L.length;i++){const[x,z]=L[i];offen.add(kz(x,z,d));for(let k=1;k<=l;k++)luck.set((z+b*k)*B+x+a*k,{d,q:i==mi,rand:i==0||i==L.length-1,x:x+a*k,z:z+b*k})}
    const[x,z]=L[mi];if(fr.length)streif(x,z,d)}
  else{/* Weg führt heran: an der passenden Stelle öffnen */const M=L.map(([x,z],i)=>[i,o[0]=='W'&&wegG(x+a*(l+1),z+b*(l+1))&&naBelag(x+a*(l+2),z+b*(l+2))&&!platzH(x+a*(l+2),z+b*(l+2))]).filter(q=>q[1]).map(q=>q[0]),W_=M.length&&M.length<=2?M:o[0]=='W'&&L.length<3?L.map((_,i)=>i):[mi];
    for(const i of W_){const[x,z]=L[i];if(besetzt(x,z)&&fr.length)continue;offen.add(kz(x,z,d));if(fr.length)streif(x,z,d);for(let k=1;k<=l;k++)luck.set((z+b*k)*B+x+a*k,{d,steg:1,x:x+a*k,z:z+b*k})}}}
 for(const[,q]of luck){const{x,z,d}=q,a=!!DX[d];if(q.steg){a?F.re(x,z+.1,x+1,z+.9,.022,PF):F.re(x+.1,z,x+.9,z+1,.022,PF);for(const s of[.1,.84])a?F.re(x,z+s,x+1,z+s+.06,.028,KERB):F.re(x+s,z,x+s+.06,z+1,.028,KERB);continue}
  F.re(x,z,x+1,z+1,.022,PF);/* Fugen */a?F.re(x,z+.48,x+1,z+.5,.026,'#c6bfae'):F.re(x+.48,z,x+.5,z+1,.026,'#c6bfae');
  if(!q.q&&(x+z)%3==0){g.z(x+.5,0,z+.5,.3,.3,.09,'#b9b2a2',12);g.z(x+.5,.09,z+.5,.25,.25,.03,'#6f8f4a',12);g.z(x+.5,.1,z+.5,.05,.04,.62,'#7a5636',6);g.laub(x+.5,.98,z+.5,.36,'#6fa04e',x*3+z)}}
 /* Ränder: niedrige Hecke zum Gras, Bordstein zu Belägen, nichts beim Nachbarplatz */
 for(const h of PL){const[hx,hz,w,t]=h,ph=h.eigen.t=='parkh',bb=h.eigen.t=='busbhf';if(!ph)F.re(hx,hz,hx+w,hz+t,.014,ASPH);for(let d=0;d<4;d++){const n=DX[d]?t:w;for(let i=0;i<n;i++){const x=DX[d]?(DX[d]>0?hx+w-1:hx):hx+i,z=DX[d]?hz+i:(DZ[d]>0?hz+t-1:hz),u=x+DX[d],v=z+DZ[d];if(offen.has(kz(x,z,d))){for(const s of[-1,1]){const k=DX[d]?[x,z+s]:[x+s,z];if(!offen.has(kz(...k,d))&&!platzH(u,v)&&!luck.get(v*B+u)?.rand){const px=x+.5+DX[d]*.42+(DX[d]?0:s*.47),pz=z+.5+DZ[d]*.42+(DX[d]?s*.47:0);g.z(px,0,pz,.045,.04,.42,'#e9ecee',8);g.z(px,.3,pz,.048,.045,.06,'#d5352a',8)}}continue}if(tuer.has(u+','+v)||platzH(u,v))continue;const m=[x+.5+DX[d]*.44,z+.5+DZ[d]*.44],gr=!naBelag(u,v);if(gr&&!ph)g.b(m[0],0,m[1],DX[d]?.12:1.0,.2,DX[d]?1.0:.12,HECK,.03),bb&&(x+z)%3==0&&(g.z(m[0]-DX[d]*.12,0,m[1]-DZ[d]*.12,.05,.04,.6,'#7a5636',6),g.laub(m[0]-DX[d]*.12,.95,m[1]-DZ[d]*.12,.34,'#6fa04e',x+z));else g.b(x+.5+DX[d]*.47,0,z+.5+DZ[d]*.47,DX[d]?.07:1,.06,DX[d]?1:.07,KERB)}}}
 /* Einfahrten: Asphalt läuft über das Trottoir bis auf die Strasse, zur Strasse hin breiter */
 const E_=new Map();for(const l of ppCache().L)for(const[a,b]of l.feld)E_.set(b*B+a,[a,b]);
 for(const[i,[x,z]]of E_){const c=code[i],yy=c==5?.068:.024;if(c==1||wegG(x,z)=='zufahrt')continue;const st=[0,1,2,3].filter(d=>drin(x+DX[d],z+DZ[d])&&code[(z+DZ[d])*B+x+DX[d]]==1);if(c==5&&st.length){const d=st.find(d=>naBelag(x-DX[d],z-DZ[d])&&code[(z-DZ[d])*B+x-DX[d]]!=5)??st[0],a=DX[d],b=DZ[d],cx=x+.5,cz=z+.5,q=(l,s)=>[cx+a*l+(a?0:s),cz+b*l+(a?s:0)];F.vier(q(-.56,-.5),q(-.56,.5),q(.52,.78),q(.52,-.78),yy,ASPH);for(const s of[-1,1])F.vier(q(-.56,s*.5),q(-.56,s*.57),q(.52,s*.86),q(.52,s*.78),yy+.004,'#efe9dc')}
  else F.re(x-.01,z-.01,x+1.01,z+1.01,yy,ASPH)}
 /* Haustüren: Trittplatten bis zum nächsten Weg */
 for(const h of KA.haus){if(HAUTL.has(h.eigen?.t)||!'nswo'.includes(h[4])||h.st<0)continue;const[x,z]=hausTuer(h),d=[0,1,2,3].find(d=>drin(x-DX[d],z-DZ[d])&&code[(z-DZ[d])*B+x-DX[d]]==3&&KA.haus[hausG[(z-DZ[d])*B+x-DX[d]]]==h);if(d==null)continue;let l=0;while(l<4&&naLeer(x+DX[d]*l,z+DZ[d]*l,bel))l++;if(!l||!drin(x+DX[d]*l,z+DZ[d]*l)||!naBelag(x+DX[d]*l,z+DZ[d]*l))continue;for(let k=0;k<l*2;k++){const u=x+.5+DX[d]*(k*.5-.25),v=z+.5+DZ[d]*(k*.5-.25);F.re(u-(DX[d]?.19:.34),v-(DX[d]?.34:.19),u+(DX[d]?.19:.34),v+(DX[d]?.34:.19),.024,k%2?'#d3ccbd':'#dcd5c7')}}
 if(g.p.length)add(netz(g.fertig(),mAus))}
/* Von haus3d() aufgerufen: alle Bodenbeläge und ihre Nähte */
function belagBild(add,G_){const F=new Flach();for(const k in G_){const t=k.slice(1),w=WEGG.has(t);add(netz(w?wegForm(G_[k],t,F):flaechen(G_[k],.02),bodenM(t,GELAENDE),false))}nahtBild(add,F);if(F.p.length)add(netz(F.fertig(),mAus,false))}

/* ================= Wege: neue Beläge, Wegsuche, Wegweiser ================= */
Object.assign(GELAENDE,{
 wander:{n:'Wanderweg',k:12,x:'gelbe Wegweiser, für Spaziergänge und Laufrennen',t:()=>tex(512,2,(x,n)=>{x.fillStyle='#c9ad82';x.fillRect(0,0,n,n);for(let i=0;i<2600;i++){x.fillStyle=['#b89a6d','#d9c19a','#a98c60','#8fae62'][i%4];x.beginPath();x.arc(zf()*n,zf()*n,1+zf()*4,0,7);x.fill()}})},
 trail:{n:'Bike-Trail',k:20,x:'Erde, Wurzeln und Wellen, für Mountainbikes',t:()=>tex(512,2,(x,n)=>{x.fillStyle='#8f6a45';x.fillRect(0,0,n,n);for(let i=0;i<2200;i++){x.fillStyle=['#7a5636','#a57e55','#6b4a2e','#b08a60'][i%4];x.beginPath();x.arc(zf()*n,zf()*n,1+zf()*5,0,7);x.fill()}x.strokeStyle='rgba(60,38,20,.4)';x.lineWidth=5;for(let i=0;i<8;i++){x.beginPath();x.moveTo(zf()*n,0);x.lineTo(zf()*n,n);x.stroke()}})},
 finne:{n:'Laufbahn',k:35,x:'weicher Belag, schont die Gelenke',t:()=>tex(512,2,flaeche('#b5563f',.14,30000))},
 zufahrt:{n:'Zufahrt',k:60,x:'hier dürfen Autos fahren, verbindet Parkplätze mit der Strasse',t:()=>tex(512,2,flaeche('#8b9198',.1,24000))}});
for(const t of['wander','trail','finne','zufahrt'])WEGG.add(t);
const mTap=mAus.clone();mTap.depthTest=false;mTap.transparent=true;mTap.opacity=.88;let tapM=null,tapV=null;
const tapWeg=()=>{if(tapV){sz.remove(tapV);tapV.geometry.dispose();tapV=null;bildNeu=3}};
/* Vorschau: Felder als Band, Punkte als Kugeln */
function tapZeig(Z,P,f='#d5352a'){tapWeg();const g=new Geo();for(const[x,z]of Z)g.b(x+.5,.09,z+.5,.62,.04,.62,f,.02);P.forEach(([x,z],i)=>{g.z(x+.5,.05,z+.5,.05,.05,1.1,'#1d2733',8);g.k(x+.5,1.2,z+.5,.2,i?'#ffffff':'#ffd23e',1,12)});if(!g.p.length)return;tapV=netz(g.fertig(),mTap);tapV.castShadow=tapV.receiveShadow=false;tapV.renderOrder=9;sz.add(tapV);bildNeu=3}
function tapAn(m){waehle(null);if(offenP)zuP();if(wo&&ichAn()&&ichIn)ichRaus2();else if(wo)wohnRaus();dachUm&&!dach&&dachUm(true);tapM=m;m.zeig()}
function tapAus(){if(!tapM)return;tapM=null;tapWeg()}
/* geschlossen mit dem Kreuz? Dann ist auch das Werkzeug weg */
let tapT=0;function tapTakt(dt){if(tapM&&!offenP&&!$('dlg').open&&(tapT+=dt)>.25)tapAus();else if(offenP)tapT=0}
/* Vom Finger zum sinnvollen Feld: Haustür, Einfahrt oder der Boden selbst */
function tapFeld(p){const x=clamp(Math.floor(p.x),0,B-1),z=clamp(Math.floor(p.z),0,T-1),i=z*B+x;if(code[i]==3){const h=KA.haus[hausG[i]];if(h){const l=ppVon(h),t=hausTuer(h);return{c:t,n:h[6],auto:!!l}}}if(S.z[i]){const h=campL.find(h=>h.ca==S.r[S.z[i]]?.ca);if(h?.tuer)return{c:h.tuer,n:h[6]};const t=W.tore?.[0];if(t!=null)return{c:[t%B,t/B|0],n:'deine Schule'}}
 const o=beiF(x,z,0).find(q=>PPD[q.t]);if(o){const l=ppVonD(o);if(l?.ein)return{c:l.ein.map(Math.floor),n:l.n,auto:1};const v=lokal(o,0,DING[o.t].d/2+.5);return{c:[Math.floor(v[0]),Math.floor(v[1])],n:DING[o.t].n,auto:1}}return{c:[x,z],n:code[i]==1?strName(strI(x,z)):''}}
/* ---------- Wegsuche über den Boden ----------
   m: bau (neuer Weg), auto (Zufahrt), velo, mtb, lauf (Rennen auf bestehenden Wegen) */
function wegBel(){const s=new Set();for(const i of S.d)if(!(i.e||0)&&!DING[i.t].frei&&!DING[i.t].schmal&&!ZAUNART.has(i.t))for(const[x,z]of deckung(i))s.add(z*B+x);return s}
function wegK(i,m,bel){if(S.z[i]||bel.has(i)||S.auf&&neb(i%B,i/B|0))return 0;const c=code[i],w=WEGG.has(S.g[i])?S.g[i]:'';if(c==3&&(m=='lauf'||m=='velo'||m=='mtb')){const h=platzH(i%B,i/B|0);return h&&offenP_(h)?2:0}if(c==3||c==9)return 0;if(S.gar&&garAn(i%B,i/B|0)||S.y[i]&&m!='lauf'&&m!='bau')return 0;if(c==6)return w||unterG[i]?2:m=='bau'?14:0;if(c==2)return S.br.includes(i)?2:m=='bau'?12:0;
 if(m=='bau')return c==1?S.str[strG[i]]?.ab?16:7:c==5?1:w?1:S.y[i]?9:c==4?4:3;if(m=='auto')return c==1?S.str[strG[i]]?.ab?0:1:c==5?2:w=='zufahrt'?1:c==4?5:4;
 if(c==1){if(S.str[strG[i]]?.ab)return 0;return m=='velo'?1:m=='mtb'?5:3}if(m=='velo')return w=='veloweg'||w=='radfuss'||w=='zufahrt'?1:w?3:c==5?9:0;if(m=='mtb')return w=='trail'?1:w=='kies'||w=='wander'?2:w?4:c==5?7:c==4?4:5;return w=='finne'||w=='wander'?1:w?2:c==5?2:c==4?6:7}
/* a Startfelder, b Zielfeld oder Prüffunktion; gibt die Felder vom Start zum Ziel */
function wegSuch(A_,b,m){const bel=wegBel(),ziel=typeof b=='function'?b:i=>i==b[1]*B+b[0],D=new Map(),V=new Map(),Q=[];const rein=(i,r,c,v)=>{const k=i*5+r;if((D.get(k)??1e9)<=c)return;D.set(k,c);V.set(k,v);(Q[c]=Q[c]||[]).push(k)};for(const[x,z]of A_)if(drin(x,z))rein(z*B+x,4,0,-1);
 for(let c=0;c<Q.length&&c<4000;c++)for(const k of Q[c]||[]){if(D.get(k)!=c)continue;const i=k/5|0,r=k%5,x=i%B,z=i/B|0;if(ziel(i)&&(V.get(k)!=-1||typeof b!='function')){const P=[];for(let q=k;q!=-1;q=V.get(q))P.push([(q/5|0)%B,(q/5|0)/B|0]);return P.reverse()}
  for(let n=0;n<4;n++){const u=x+DX[n],v=z+DZ[n],j=v*B+u;if(!drin(u,v))continue;let w=wegK(j,m,bel);if(!w&&ziel(j)&&code[j]!=3)w=2;if(!w)continue;/* Parkplätze nur über Einfahrt oder Weg verlassen, nicht durch die Hecke */if((code[i]==3)!=(code[j]==3)){const[a,b]=code[i]==3?[u,v]:[x,z],h=code[i]==3?platzH(x,z):platzH(u,v);if(h&&!naBelag(a,b)&&hausTuer(h).join()!=a+','+b)continue}/* Strassen und Gleise nur gerade queren */if(m=='bau'&&r!=4&&r!=n&&[1,6,2].includes(code[i])&&!WEGG.has(S.g[i]))continue;rein(j,n,c+w+(r!=4&&r!=n?(m=='bau'||m=='auto'?2:0):0),k)}}return null}
/* Felder mit Richtung, wie sie bauePfad() erwartet; b=2 macht den Weg doppelt breit */
function wegFelder(P,b=1){const o=new Map();P.forEach(([x,z],i)=>{const n=P[i+1]||P[i-1]||[x,z],v=P[i-1]||n,r=n[1]!=z&&(i<P.length-1||v[1]!=z)?1:0;o.set(x+','+z,[x,z,r]);if(b>1){const[a,c]=r?[x+1,z]:[x,z+1],j=c*B+a;if(drin(a,c)&&[0,4].includes(code[j])&&!S.z[j]&&!S.y[j]&&!o.has(a+','+c))o.set(a+','+c,[a,c,r])}});return[...o.values()]}
/* ---------- Bild: Wellen auf dem Trail ---------- */
function wegBild(add){const g=new Geo();let n=0;for(let i=0;i<B*T;i++){if(S.g[i]!='trail'||S.z[i])continue;const x=i%B,z=i/B|0;if((x*5+z*3)%4)continue;const h=drin(x+1,z)&&S.g[i+1]=='trail'||drin(x-1,z)&&S.g[i-1]=='trail';g.z(x+.5,.0,z+.5,.17,.17,.86,'#7a5636',10,h?[Math.PI/2,0,0]:[0,0,Math.PI/2]);n++}if(n)add(netz(g.fertig(),mAus))}
/* ---------- Wanderwegweiser: von Hand gesetzt, an Kreuzungen gibt es Vorschläge ---------- */
let wgwM=null,wgwS='',wgwL=[],wgwT=0;
function wgwVor(){const L=[],bel=wegBel(),da=S.d.filter(i=>i.t=='weiser');for(let i=0;i<B*T;i++){if(S.g[i]!='wander'||S.z[i])continue;const x=i%B,z=i/B|0,n=[0,1,2,3].filter(d=>naBelag(x+DX[d],z+DZ[d]));if(n.length<3||da.some(o=>Math.hypot(o.x-x,o.z-z)<2.3)||L.some(o=>Math.hypot(o[0]-x,o[1]-z)<2.3))continue;const o=[[1,1],[-1,1],[1,-1],[-1,-1]].map(([a,b])=>[x+a,z+b]).find(([a,b])=>naLeer(a,b,bel))||[0,1,2,3].map(d=>[x+DX[d],z+DZ[d]]).find(([a,b])=>naLeer(a,b,bel));if(o)L.push(o)}return L}
function wgwTakt(dt){if((wgwT-=dt)>0)return;wgwT=.3;const an=!wo&&(wz?.art=='ding'&&wz.t=='weiser'),s=an?S.d.length+'/'+KANTEN.length+'/'+S.g.reduce((a,t,i)=>t=='wander'?a+i:a,0):'';if(s==wgwS)return;wgwS=s;if(wgwM){sz.remove(wgwM);wgwM.geometry.dispose();wgwM=null;bildNeu=3}wgwL=an?wgwVor():[];if(!wgwL.length)return;const g=new Geo();for(const[x,z]of wgwL){g.z(x+.5,.03,z+.5,.42,.42,.03,'#ffd100',22);g.z(x+.5,.05,z+.5,.03,.03,1.2,'#ffffff',7);g.b(x+.62,1.02,z+.5,.42,.15,.04,'#ffd100',.01)}wgwM=netz(g.fertig(),mTap);wgwM.castShadow=wgwM.receiveShadow=false;wgwM.renderOrder=9;sz.add(wgwM);bildNeu=3;if(wgwL.length)tipp(wgwL.length>1?`${wgwL.length} Kreuzungen als Vorschlag markiert`:'Eine Kreuzung ist als Vorschlag markiert',2400)}
/* Tipp in der Nähe eines Vorschlags trifft ihn genau */
const wgwFang=p=>{const o=wz?.t=='weiser'&&wgwL.find(o=>Math.hypot(o[0]+.5-p.x,o[1]+.5-p.z)<1.5);return o?{...p,x:o[0]+.5,z:o[1]+.5}:p};

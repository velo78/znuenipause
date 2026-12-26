/* ================= Abgetrennte Velowege: rotes Band zwischen Bordstein und Trottoir, auf beiden Strassenseiten ================= */
const VWQ=.29;/* Abstand der Velospur vom Strassenrand */
let vwG=new Map();/* Trottoirfeld -> [Strasse längs?, Lage der Velospur, Lage der Fussgänger] */
function velowegNeu(){vwG=new Map();for(const si of S.vw){const r=KA.str[si];if(!r)continue;const h=liegt(r),u0=h?r[0]:r[1],u1=h?r[2]:r[3];for(const[f,q,a]of h?[[r[1]-1,r[1],-1],[r[3]+1,r[3]+1,1]]:[[r[0]-1,r[0],-1],[r[2]+1,r[2]+1,1]])for(let u=u0;u<=u1;u++){const x=h?u:f,z=h?f:u;if(drin(x,z)&&code[z*B+x]==5)vwG.set(z*B+x,[h,q+a*VWQ,q+a*.76])}}}
/* Platz für den Veloweg: links und rechts muss ein Trottoir sein (oder eine Kreuzung, ein Bach) */
function vwPlatz(i,q){const r=KA.str[i],h=liegt(r),a=Math.max(q?.a??0,h?r[0]:r[1]),b=Math.min(q?.b??999,h?r[2]:r[3]);let n=0,zu_=0;for(let u=a;u<=b;u++)for(const f of h?[r[1]-1,r[3]+1]:[r[0]-1,r[2]+1]){const c=cod(h?u:f,h?f:u);n++;if(![1,2,5,9].includes(c))zu_++}return zu_<=n*.12}
function velowegBau(g,add,s,si,h,P,box,u0,u1,q0,br){const rot='#9c3b34',streif=S.zb.filter(i=>strG[i]==si).map(i=>h?i%B:i/B|0),kreis=KNOTEN.filter(n=>n.typ=='kreisel'),tuer=new Set(KA.haus.map(o=>hausTuer(o).join()));
 for(const a of[-1,1]){const rand_=a<0?q0:q0+br,q=rand_+a*VWQ;for(let u=u0;u<u1;u++){const[x,z]=P(u,a<0?q0-1:q0+br),c=cod(x,z),m=u+.5;if(kreis.some(n=>Math.hypot(n.x-P(m,q)[0],n.z-P(m,q)[1])<3))continue;
   if(c==1){/* Einmündung: rot eingefärbt, Autos queren */if(S.str[strG[z*B+x]]?.ab)continue;box(m,q,.003,1,.42,.012,rot);for(let k=0;k<3;k++)for(const o of[-.23,.23])box(u+.17+k*.33,q+o,.004,.18,.05,.013,'#f4f2ea');continue}
   if(c!=5&&c!=2)continue;const y=c==2?.03:.046;if(c==2)box(m,q,-.06,1,.56,.09,'#b9b2a2');box(m,q,y,1,.42,.013,rot);/* helle Kante zum Trottoir */box(m,rand_+a*.53,y,1,.045,.018,'#f1ede2');
   const offen=streif.some(i=>Math.abs(i-u)<=0)||tuer.has(x+','+z)&&u%2==0;/* Bordstein mit Grünstreifen, offen bei Fussgängerstreifen */const eck=[-1,1].some(k=>{const[v,w]=P(u+k,a<0?q0-1:q0+br);return cod(v,w)==1});if(!offen&&!eck){box(m,rand_+a*.035,0,1,.1,.13,'#d9d5cb');box(m,rand_+a*.035,.13,.92,.06,.05,'#6fae5c');if((u*7+a*3)%9==4){const[X,Z]=P(m,rand_+a*.035);g.laub(X,.24,Z,.1,'#5f9f50',u)}}
   if((u+(a>0?0:4))%8==3&&!offen){const[X,Z]=P(m,q);boden(add,'bvelo',X,Z,.34,.62,bodW(h,(h?a>0:a<0)?1:-1),.066)}}}}

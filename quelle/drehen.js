/* ================= Entwürfe drehen: 0 = Vorderseite nach unten, dann im Uhrzeigersinn ================= */
const SEITQ='swno';
let entS='s';/* Vorderseite des Baus, der gerade entsteht */
const gQ=(k,q=0)=>{const[w,d]=ENTW[k].g;return q%2?[d,w]:[w,d]};
/* Feld im Entwurf -> Feld nach dem Drehen */
const punktQ=(k,q,x,z)=>{const[w,d]=ENTW[k].g;return q==1?[d-1-z,x]:q==2?[w-1-x,d-1-z]:q==3?[z,w-1-x]:[x,z]};
const rechtQ=(k,q,a,b,c,d)=>{const[p,r]=[punktQ(k,q,a,b),punktQ(k,q,c,d)];return[Math.min(p[0],r[0]),Math.min(p[1],r[1]),Math.max(p[0],r[0]),Math.max(p[1],r[1])]};
/* Treppe läuft nach: q0 Norden, q1 Westen, q2 Süden, q3 Osten */
const TRQ=[[0,1,2,3],[3,0,1,2],[2,3,0,1],[1,2,3,0]];
const treppQ=(k,q,x,z,t)=>{const l=t%2,r=rechtQ(k,q,x,z,x+(l?2:1),z+(l?1:2));return[r[0],r[1],TRQ[q][t]]};
/* Wohin soll das Bad schauen? Zur nächsten Strasse oder zum nächsten Weg */
function strQ(k,p){if(ENTW[k].ca=='bhf')for(let q=0;q<4;q++){const[w,d]=gQ(k,q);if(gleisHinten(Math.round(p.x-w/2),Math.round(p.z-d/2),w,d,q))return q}let best=0,m=1e9;for(let q=0;q<4;q++){const[w,d]=gQ(k,q),x=Math.round(p.x-w/2),z=Math.round(p.z-d/2),[dx,dz]=[[0,1],[-1,0],[0,-1],[1,0]][q],u=q%2?(q==1?x-1:x+w):x+(w>>1),v=q%2?z+(d>>1):(q==0?z+d:z-1);let l=9;for(let i=0;i<7;i++){const c=cod(u+dx*i,v+dz*i);if(c==5||c==1||drin(u+dx*i,v+dz*i)&&WEGG.has(S.g[ix(u+dx*i,v+dz*i,0)])){l=i;break}if([2,3,6,9].includes(c)){l=20;break}}if(l+(q?.5:0)<m){m=l+(q?.5:0);best=q}}return best}
/* Grundriss am Boden, damit man vor dem Bauen sieht, wie der Bau liegt */
let planG=null,planK='';
function planWeg(){if(planG){sz.remove(planG);planG.traverse(o=>{o.geometry?.dispose();o.material?.dispose?.()});planG=null}planK='';bildNeu=3}
function planZeig(k,q,x,z){const key=k+q;if(planK!=key){planWeg();planK=key;planG=new THREE.Group();const F_={gang:'#e9e3d6',badh:'#4db8dd',lehrb:'#7fd0ea',spass:'#4db8dd',umkl:'#34a5a0',duschr:'#8fd8dd',badein:'#f2c230',bistro:'#e8a05a',sauna:'#c98b4a',badtech:'#9aa5b0',wc:'#b9d3d8',treppe:'#d9b98c',turn:'#e8a05a',mensa:'#e8a05a'},kl=(a,b,c,d,f,y)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(c-a+1-.14,.1,d-b+1-.14),new THREE.MeshBasicMaterial({color:lin(f)}));m.position.set((a+c+1)/2,y,(b+d+1)/2);planG.add(m)};
  ENTW[k].bau((t,a,b,c,d,e=0)=>{if(!e)kl(...rechtQ(k,q,a,b,c,d),F_[t]||'#cfe0b8',.16)},(e,a,b,t)=>{if(!e){const l=t%2;kl(...rechtQ(k,q,a,b,a+(l?2:1),b+(l?1:2)),F_.treppe,.18)}},0,0);const[w,d]=ENTW[k].g;if(EIN[ENTW[k].ca])for(const u of w%2?[w>>1]:[(w>>1)-1,w>>1]){const v=d-(ENTW[k].vor||0);kl(...rechtQ(k,q,u,v-1,u,v-1),'#d5352a',.24);kl(...rechtQ(k,q,u,v,u,v),'#ffd046',.24)};sz.add(planG)}planG.position.set(x,0,z);planG.visible=true;bildNeu=3}

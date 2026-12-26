function einrichtenA(id){return mitE(0,()=>einA(id))}
function einA(id){const R=AREAL[S.a[id].t],Z=zellenA(id),xs=Z.map(q=>q[0]),zs=Z.map(q=>q[1]),a=Math.min(...xs),b=Math.max(...xs),c=Math.min(...zs),d=Math.max(...zs),w=b-a+1,h=d-c+1;let n=0;const inn=(x,z)=>drin(x,z)&&S.y[ix(x,z,0)]==id;
 const setz=(t,x,z,r,luft=1)=>{const i={id:S.dn,t,x,z,r};if(!deckung(i).every(q=>inn(...q))||!S.frei&&S.geld<DING[t].k||passt(i))return false;if(luft){const[iw,id_]=groesse(i);for(let u=x-1;u<=x+iw;u++)for(let v=z-1;v<=z+id_;v++)if(drin(u,v)&&beiF(u,v,0).some(o=>luft>1||!DING[o.t].frei||DING[t].frei))return false}S.dn++;S.d.push(i);zahle(DING[t].k);merke();n++;return true};
 const da=t=>S.d.filter(i=>i.t==t&&inn(i.x,i.z)).length;
 if(S.a[id].t=='sport'&&!da('tor')){if(w>=h){const m=c+((h-2)>>1);setz('tor',a,m,1,0);setz('tor',b,m,3,0)}else{const m=a+((w-2)>>1);setz('tor',m,c,0,0);setz('tor',m,d,2,0)}}
 const soll={};for(const[t,m]of[...R.braucht,...R.mehr])soll[t]=(soll[t]||0)+m;const L=Object.entries(soll).sort((p,q)=>DING[q[0]].w*DING[q[0]].d-DING[p[0]].w*DING[p[0]].d);
 for(const[t,m]of L){const D=DING[t],rand=S.a[id].t=='sport'||['halt','bank','baum','tanne','stall','laterne','wtafel','tribu','korb','dusche','trog','insekt','haus_b','gewaechs','obst'].includes(t);let k=m-da(t);
  const pos=[];for(let z=c;z<=d;z++)for(let x=a;x<=b;x++)for(const r of D.w==D.d?[0]:[0,1]){const g=groesse({t,r}),mx_=x+g[0]/2-(a+b+1)/2,mz_=z+g[1]/2-(c+d+1)/2,mitt=Math.hypot(mx_/w,mz_/h);pos.push([(rand?-mitt:mitt)*(S.a[id].t=='sport'&&rand&&Math.abs(mz_)/h<Math.abs(mx_)/w?-1:1)+((x*7+z*13)%5)*.012+(t=='halt'?(d-z)*-.2+(r?9:0):0)+(['stall','wtafel'].includes(t)?(z-c)*.3+(r?9:0):0),x,z,r])}
  pos.sort((p,q)=>p[0]-q[0]);for(const luft of[1,0])for(const[,x,z,r]of pos){if(k<1)break;if(setz(t,x,z,r,luft))k--}}
 return n}
/* Automatisch einrichten: ein ordentlicher erster Entwurf für jeden Raumtyp */
/* Wie viele Räume sind zu Fuss erreichbar? Möbel dürfen keinen Gang verstellen */
const erreich=()=>{netzBau();const f=weltFeld();return Object.keys(S.r).filter(id=>{const e=eVon(+id);return zellen(+id).some(([x,z])=>f[ix(x,z,e)]<65535)}).length};
function einrichten(id){const vor=erreich(),alt_=new Set(S.d.map(i=>i.id)),n=mitE(eVon(id),()=>ein(id));if(!n||erreich()>=vor)return n;let m=n;for(const i of S.d.filter(i=>!alt_.has(i.id)&&!DING[i.t].frei).reverse()){S.d=S.d.filter(o=>o!=i);zahle(-DING[i.t].k);merke();m--;if(erreich()>=vor)break}return m}
function ein(id){const R=S.r[id],Z=zellen(id),xs=Z.map(c=>c[0]),zs=Z.map(c=>c[1]),a=Math.min(...xs),b=Math.max(...xs),c=Math.min(...zs),d=Math.max(...zs),w=b-a+1,h=d-c+1;let n=0;
 const setz=(t,x,z,r)=>{const i={id:S.dn,t,x,z,r,e:E};if(raumAn(x,z)!=id||!S.frei&&S.geld<DING[t].k||passt(i))return false;S.dn++;S.d.push(i);zahle(DING[t].k);merke();n++;return true};
 const wand=(t,max=1)=>{const D=DING[t];let m=0;for(const r of[0,1,3,2]){const[iw,id_]=groesse({t,r}),lang=r%2?h:w;for(const o of[...Array(lang).keys()].sort((p,q)=>Math.abs(p-lang/2+.5)-Math.abs(q-lang/2+.5))){if(m>=max)return;const x=r==0||r==2?a+o:r==1?a:b-iw+1,z=r==1||r==3?c+o:r==0?c:d-id_+1;if(wandDreh({t,x,z,r,e:E})==r&&setz(t,x,z,r))m++}}};
 const reihe=(t,x0,z0,x1,z1,sx,sz,r=0)=>{for(let z=z0;z<=z1;z+=sz)for(let x=x0;x<=x1;x+=sx)setz(t,x,z,r)};
 if(R.t=='klasse'){/* Tafelseite: Wand ohne Tür in der Mitte */
  const tuer=r=>{const L=kanten(id).filter(e=>e.s=='nwso'[r]&&S.k[e.k]=='t');return L.length};const r=[0,1,3,2].sort((p,q)=>tuer(p)-tuer(q))[0],U=r%2?h:w,V=r%2?w:h;
  const uv=(u,v,t)=>{const[iw,id_]=groesse({t,r});return r==0?[a+u,c+v]:r==2?[b-u-iw+1,d-v-id_+1]:r==1?[a+v,d-u-id_+1]:[b-v-iw+1,c+u]};
  const m=Math.max(0,(U-2)>>1);setz('tafel',...uv(m,0,'tafel'),r);setz('lpult',...uv(U>5?m+2:Math.min(U-2,m+1),1,'lpult'),(r+0)%4)||setz('lpult',...uv(m,1,'lpult'),r);
  for(let v=V>6?3:2;v<V-(V>5?1:0);v++)for(let u=0;u<U;u++)if(u%3!=2)setz('pult',...uv(u,v,'pult'),r==0?0:r);wand('regal',w*h>30?2:1);wand('bild',2);wand('uhr');wand('pflanze');setz('pflanze',b,d,0)||setz('pflanze',a,d,0)}
 if(R.t=='wc'){wand('lavabo',Math.max(1,w*h/8|0));wand('wc',Math.max(1,w*h/4|0))}
 if(R.t=='gang'&&EIN[S.ca?.[R.ca]?.t]){wand('pflanze',Math.max(1,w*h/16|0));if(w*h>10)wand('bankI')}else if(R.t=='gang'){wand('garder',Math.max(1,w*h/12|0));wand('girl');wand('brett');wand('vitrine',w*h>14?1:0);if(w*h>10)wand('bankI');}
 if(R.t=='lehrer'){wand('kaffee');setz('rund',a+((w-2)>>1),c+((h-1)>>1),0)||setz('rund',a+1,c+1,0)||setz('rund',a,d-1,0);wand('sofa');if(w*h>11)wand('kopier');wand('bild');wand('pflanze',2)}
 if(R.t=='mensa'){wand('theke');reihe('langt',a+(w%3==0?0:1),c+2,b-1,d-1,w>7?3:2,h>7?3:2);wand('pflanze',2)}
 if(R.t=='biblio'){wand('bregal',Math.max(2,(w+h)/4|0));setz('lese',a+((w-2)>>1),c+((h-1)>>1),0);setz('sessel',a+1,d-1,2);setz('sessel',b-1,d-1,2);wand('sessel',2);wand('lampe');wand('pflanze')}
 if(R.t=='kreativ'){reihe('werkb',a+(w>4?1:0),c+1,b-1,d-1,3,2);reihe('werkb',a,c+1,b-1,d,2,2);wand('staffel');wand('klavier');wand('trommel');wand('bild',2);wand('staffel',2);wand('pflanze')}
 if(R.t=='turn'){wand('sprosse',w*h>40?3:1);wand('korb',w*h>40?2:1);setz('bock',a+(w>>1),c+(h>>1),1);setz('matte',a+(w>>1)-1,c+(h>>1)+2,0);setz('matte',a+1,c+2,0);setz('matte',a+1,d-1,0)}
 if(AUTO[R.t])AUTO[R.t]({setz,wand,reihe,a,b,c,d,w,h});
 return n}

const _dachAuto={
 dsport(o){const{a,b,c,d,w,h,setz,wand}=o;if(w>=h){const m=c+((h-2)>>1);for(const v of[0,1,-1])if(setz('tor',a,m+v,1))break;for(const v of[0,1,-1])if(setz('tor',b,m+v,3))break}else{const m=a+((w-2)>>1);for(const v of[0,1,-1])if(setz('tor',m+v,c,0))break;for(const v of[0,1,-1])if(setz('tor',m+v,d,2))break}wand('korb',w*h>40?2:1)},
 dgarten(o){const{a,b,c,d,setz}=o;let n=0;for(let z=c;z<=d;z+=2)for(let x=a;x<b;x+=3)if(n<4&&setz('gemuese',x,z,0))n++;for(const[t,m]of[['insekt',1],['bank',1],['kirsch',2],['beet',2]]){let k=m;for(let z=d;z>=c;z--)for(let x=b;x>=a;x--)if(k&&setz(t,x,z,0))k--}},
 dstern(o){const{a,b,c,d,w,h,setz}=o;setz('tele',a+((w-2)>>1),c+((h-2)>>1),0)||setz('tele',a,c,0)||setz('tele',b-1,c,0);for(const[t,m]of[['planet',1],['bank',1]]){let k=m;for(let z=d;z>=c;z--)for(let x=b;x>=a;x--)if(k&&setz(t,x,z,0))k--}},
 dplatz(o){const{a,b,c,d,w,h}=o,A=_dachAuto;if(dachVor!='mix')return A[dachVor](o);const quer=w>=h,m=Math.ceil((quer?w:h)/2),teil=(u,v)=>{const q={...o};if(quer){q.a=a+u;q.b=a+v}else{q.c=c+u;q.d=c+v}q.w=q.b-q.a+1;q.h=q.d-q.c+1;return q},L=quer?w:h;
  if(w*h>=40)o.setz('tele',b-1,d-1,0);const s=teil(0,m-1),g=teil(m,L-1);quer?o.setz('tor',s.a,s.c+((s.h-2)>>1),1):o.setz('tor',s.a+((s.w-2)>>1),s.c,0);o.wand('korb');o.setz('ping',s.a+(quer?1:0),s.d,0);A.dgarten(g)}};
let dachVor='mix';
Object.assign(AUTO,_dachAuto);
Object.assign(AUTO,{
 kiga(o){o.wand('spielk');o.reihe('kgtisch',o.a+(o.w>4?1:0),o.c+1,o.b-1,o.d-1,3,2)||0;o.reihe('kgtisch',o.a,o.c,o.b-1,o.d-1,2,2);o.setz('klotz',o.b-1,o.d-1,0)||o.setz('klotz',o.a,o.d-1,0)||o.setz('klotz',o.a+1,o.c+1,0);o.wand('regal');o.wand('bild',2);o.wand('girl')},
 kueche(o){o.wand('kuehl');o.setz('herd',o.a+1,o.c+1,0);o.setz('herd',o.a+1,o.c+3,0)||o.setz('herd',o.a+1,o.d-1,0)||o.wand('herd');if(o.w>4)o.setz('langt',o.b-1,o.d-1,0)},
 labor(o){o.wand('schrankc');o.wand('skelett');o.setz('labort',o.a+1,o.c+1,0);o.setz('labort',o.a+1,o.c+3,0)||o.setz('labort',o.a+1,o.d,0)},
 info(o){o.wand('comp',Math.max(4,o.w*o.h/5|0));o.setz('robo',o.a+((o.w-2)>>1),o.c+(o.h>>1),0)||o.setz('robo',o.a+1,o.c+1,0);o.wand('server');o.wand('drei')},
 sozial(o){o.wand('sofa');o.setz('spielt',o.a+((o.w-2)>>1),o.c+(o.h>>1),0)||o.wand('spielt');o.wand('liege');o.wand('pflanze');o.wand('bild')},
 aula(o){o.wand('buehne');o.reihe('reihe',o.a+(o.w>5?1:0),o.c+3,o.b-1,o.d,2,1);o.setz('fluegel',o.b-1,o.c+2,0)||0}});

/* Eine Spielstrasse oder Fussgängerzone gleich neben der Schule zählt als Pausenplatz */
function pauseStr(){W.pauseF=[];W.pauseS=new Set();const L=S.spiel.concat(S.fgz);if(S.sa){for(const i of S.sa)if(code[i]==1&&zuS(strG[i])){W.pauseF.push(i);W.pauseS.add(strG[i])}return}if(!L.length||!Object.values(S.r).some(r=>!r.ca))return;const[a,b,c,d]=KA.ps,ab=(x,z)=>Math.max(a-x,x-c,b-z,z-d,0);for(const si of L){const F_=[];let nah=99;for(let i=0;i<B*T;i++)if(code[i]==1&&strG[i]==si&&!unterG[i]){const l=ab(i%B,i/B|0);nah=Math.min(nah,l);if(l<=7)F_.push(i)}if(nah<=3){W.pauseS.add(si);W.pauseF.push(...F_)}}}

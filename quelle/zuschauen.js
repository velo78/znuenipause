/* ================= Zuschauen: die eigene Figur lebt ihren Tag von selbst =================
   S.ich.auto 1 = handelt selber. Grosse Entscheidungen (Umzug, Kinder, Heirat, Geschäft) und Geschichten bleiben beim Spieler. */
var autoT=2,autoZ=null,autoR=0,autoO=0,autoL='',autoBt=[0,0],autoSu=0,autoOrt=0;
const autoAn=()=>ichAn()&&!!S.ich.auto;
function autoUm(an){const I=S.ich;if(!I)return;I.auto=an?1:0;autoZ=null;autoT=an?.6:0;autoR=0;ichSig='';document.body.classList.toggle('auto',!!an);if(an){if(offenP&&!ichR)zuP();tipp(`${ichP().n} macht jetzt, was ihr oder ihm gerade passt. Du kannst jederzeit übernehmen`.replace('ihr oder ihm',ichP().w?'ihr':'ihm'),4200)}else{if(!ichT&&!ichProg)ichStopp();tipp(`Du steuerst ${ichP().n} wieder selbst`,2000)}}
/* Etwas draussen tun: zuerst zur Tür hinaus */
const autoRaus=f=>{if(ichIn){autoZ=f;ichRaus()}else f();return true};
const autoHeim=()=>{const f=!S.ich.snap&&wohnFam(ichP());if(!f)return false;return autoRaus(()=>ichHaus(f.h))};
const autoDing=(re,o)=>{if(!ichIn)return false;const L=wohnD(woF()).m.filter(i=>(NU[i.t]||DING[i.t]?.sitz)&&re.test(i.t)&&i.t!=o&&!DING[i.t].bett).sort(()=>Math.random()-.5);for(const i of L.slice(0,4))if(nuOk(ichF,i)||!NU[i.t]){ichDing(i);if(ichF.nu||ichF.pfad||ichF.nuK||ichSi){autoL=i.t;return true}}return false};
/* Leute in der Nähe, mit denen man plaudern kann */
const autoLeute=r=>{const f=ichF,I=S.ich,L=(wo?wo.leute:passanten.concat(leute)).filter(q=>q!=f&&q.pid&&q.da!==false&&!q.lieg&&!q.schw&&!q.steig&&!q.weg?.rad&&!q.erg&&(wo||(q.e||0)==f.e)&&Math.hypot(q.x-f.x,q.z-f.z)<r&&!(I.rd?.t==S.tag&&I.rd[q.pid+'rede']>1));return L.sort((a,b)=>ichWert(b.pid)-ichWert(a.pid)||0)[Math.random()<.7?0:Math.random()*L.length|0]};
/* Nur harmlose Gesprächsthemen */
const AUTOW=new Set(['Grüssen','Plaudern','Witz erzählen','Kompliment','Umarmen','Abklatschen','Küssen','Geschichte erzählen','Zusammen spielen','Blumen schenken']);
function autoRede(){const L=[...document.querySelectorAll('#aktion .chips button')].filter(b=>AUTOW.has(b.firstChild?.textContent));if(!L.length||autoR++>2+Math.random()*2){autoR=0;const R=ichR;ichRedeAus();if(offenP)zuP();return}(autoR==1&&L.find(b=>b.firstChild.textContent=='Grüssen')||rnd(L)).click()}
/* Was als Nächstes? */
function autoPlan(){const I=S.ich,q=ichP(),t=ichZeit(),da=ichDaheim(),spaet=naZ||t>21.3||t<5.8,j=ichJob(),ki=q.rolle=='kind',W_=Math.random();
 if(autoZ&&!ichIn){const f=autoZ;autoZ=null;f();return}autoZ=null;
 if(I.snap){if(I.e<30||spaet)return ichFahrt(I.von,0);if(W_<.4){const p=autoLeute(16);if(p)return ichHin(p)}return autoAusflug()}
 /* Schlafen */if(spaet||I.e<14){if(da){if(autoBt[0]!=S.tag)autoBt=[S.tag,0];if(++autoBt[1]<4)return ichHierSchlafen();/* kein freies Bett: aufs Sofa */ichStopp();ichF.pose='sitz';ichSchlaf(1);ichT.frei=1;return}return autoHeim()||ichHierSchlafen()}
 /* Essen */if(I.h<42||t>11.7&&t<13.2&&I.h<70||t>18&&t<20&&I.h<72){if(da){if(!(I.v>0)&&!I.lf&&!zuT('laden')&&I.b>=32){if(lieferBest())I.b-=32;return}if(I.v>0&&autoDing(/w_kueche|^herd$|w_kuehl/))return}else{const a=ichChips().find(c=>c.l=='Essen'||c.l=='Etwas essen'||c.l=='Einkehren');if(a&&!zuT('resti')&&I.b>60)return a.f();if(I.b>90&&!ki&&Math.random()<.4&&autoZiel(z=>/resti|c_rest/.test(z.a)&&!zuT('resti')))return;if(!I.v&&I.b>40&&!zuT('laden')){if(ichChips().some(c=>c.l=='Einkaufen'&&!c.s?.includes('schlossen')))return ichChips().find(c=>c.l=='Einkaufen').f();if(autoZiel(z=>z.a=='laden'))return}if(I.h<30||t>18)return autoHeim()}}
 /* Zmittag nicht vergessen */if(da&&j&&!I.lb&&I.v>0&&t<9&&!wEnd()&&I.zm!=S.tag)return zmPacken();if(I.lb&&!da&&t>11.6&&t<14&&I.h<70)return zmEssen(0);
 /* Arbeit und Schule */const ar=I.at?.[0]==S.tag?I.at[1]:0;if(j&&!(j.schule&&autoSu==S.tag)&&t>7.2&&t<(ki?14.5:15.5)&&ar<(ki?5:7)&&!wEnd()&&I.e>22&&I.h>14&&!(j.h&&zuT(j.h.ct||BART(j.h)))){if(amPlatz(j)||j.heim&&da||j.fort)return ichArbeit(j);if(j.heim)return autoHeim();if(j.schule&&autoSu!=S.tag)return autoRaus(()=>{ichSchule();if(!ichF.weg&&!ichNach&&!amPlatz(j))autoSu=S.tag});if(j.h)return autoRaus(()=>ichHaus(j.h))}
 /* Haushalt */if(da&&I.e>30){const H=hhV();if(H.d&&Math.random()<.5&&alleM(grundF(woF())).some(i=>i.t==H.d)&&!I.hw)return I.b>90?hhHand():hhFlick()[0].f();if(H.g>4&&t>8)return hhPutz(1);if(H.s>62&&t>8&&t<20)return hhPutz(0)}
 /* Waschen */if(I.s<38){if(da&&autoDing(/w_dusche|w_wanne/))return;if(!da&&I.s<22)return autoHeim()}
 /* Was unten gerade angeboten wird: Tier, Fest, Geburtstag */const C=ichChips().filter(c=>/füttern$|hinaus$|Geburtstag feiern|Mitfeiern|Mitlaufen|Zuhören|Mitfahren|Sandsäcke|leuchten/.test(c.l)&&(!/hinaus$/.test(c.l)||W_<.35));if(C[0]&&I.e>25)return C[0].f();
 const fe=!ichIn&&I.e>30&&anHeut().find(a=>a.o&&a.h&&!a.ueb&&ERGM[a.form]&&t>a.h-.2&&t<a.h+a.d-.6&&I.mit?.[a.id]!=S.tag);if(fe&&!raumAn(ichF.x|0,ichF.z|0,ichF.e)){const c=ichFeldNah(fe.o.x+(fe.o.w>>1),fe.o.z+fe.o.d,0,4,ix(ichF.x|0,ichF.z|0,ichF.e));if(c&&Math.hypot(c[0]-ichF.x,c[1]-ichF.z)>2)return ichGeh(c[0]+.5,c[1]+.5,0)}
 if(!ichIn||da)if(garAuto())return;
 /* Leute treffen */if(I.g<70&&W_<.55||W_<.14){const p=autoLeute(wo?30:13);if(p)return ichHin(p)}
 /* Daheim: lesen, Musik, aufs Sofa */if(ichIn&&(da&&Math.random()<.62||!da&&W_<.4)&&autoDing(/./,autoL))return;
 if(ichIn&&!da)return ichRaus();if(t>20.3&&!da)return autoHeim();return autoAusflug()}
/* Wohin in der Freizeit: Hobby, Neues, Beliebtes, oder einfach ein Spaziergang */
function autoZiel(ok){const L=ichZiele().filter(z=>z.d<70&&ok(z)).slice(0,5),z=rnd(L);if(!z)return false;return autoRaus(()=>ichHaus(z.h))}
function autoAusflug(){const I=S.ich,t=ichZeit(),c=!ichIn&&ichCa();if(c&&PROG[c.ct]&&autoOrt!=c.ca&&I.b>PROG[c.ct][1]+25&&!zuT(c.ct)){autoOrt=c.ca;return ichProgAn(c)}
 if(!ichIn&&Math.random()<.4){const f=ichF,L=S.d.filter(i=>(i.e||0)==f.e&&(NU[i.t]||DING[i.t].sitz)&&!raumAn(i.x,i.z,i.e||0)&&Math.hypot(i.x-f.x,i.z-f.z)<22&&!(ICHPR[i.t]>I.b-20)&&(!NU[i.t]||nuOk(f,i))),i=rnd(L);if(i){ichDing(i);if(f.weg||f.nu||f.nuK)return}}
 if(Math.random()<.6&&autoZiel(z=>PROG[z.h.ct]&&!['spital','prax','polizei','feuer','wkhof','gem_','logi'].includes(z.h.ct)&&!zuT(z.h.ct)&&z.h.ca!=autoOrt&&I.b>PROG[z.h.ct][1]+25))return;
 return autoRaus(()=>{const f=ichF;for(let n=0;n<8;n++){const c=ichFeldNah(clamp((f.x+zuf(-18,18))|0,0,B-1),clamp((f.z+zuf(-18,18))|0,0,T-1),0,3,ix(f.x|0,f.z|0,f.e));if(c&&code[c[1]*B+c[0]]!=1&&ichGeh(c[0]+.5,c[1]+.5,0,null,1))return}})}
function autoTakt(dt){if(document.body.classList.contains('auto')!=autoAn())document.body.classList.toggle('auto',autoAn());if(!autoAn()||!tempo||zugF||fer||garQ||$('dlg').open)return;const f=ichF;
 if(ichR){if((autoT-=dt)<0){autoT=zuf(2.2,3.6);autoRede()}return}
 if(offenP){if((autoO+=dt)>3){autoO=0;const L=[...document.querySelectorAll('#aktion .chips button')];L.length?rnd(L.slice(0,2)).click():zuP()}return}autoO=0;
 if(ichT||ichProg||ichZiel||ichNach||f.nu||f.weg||f.steig||f.pfad||f.fort||f.nuK&&(f.nuKz=(f.nuKz||0)+dt)<8)return;f.nuKz=0;if(ichSi&&ichSi.T<9)return;if((autoT-=dt)>0)return;autoT=zuf(1,2.8);try{autoPlan()}catch(e){console.error('auto',e.message)}}
/* ================= Zmittag mitnehmen: zu Hause einpacken, auf der Arbeit aufwärmen =================
   S.ich.lb 1 = Lunchbox ist dabei */
const ZMK=14;
function zmPacken(){const I=S.ich;if(!(I.v>0))return tipp('Der Vorrat ist leer',1600,1);I.v--;I.lb=1;ichSig='';tipp(ichP().rolle=='kind'?'Das Znüniböxli ist gepackt':'Die Lunchbox ist gepackt',2000)}
/* k: 0 eigene Lunchbox, sonst Preis */
function zmEssen(k,still){const I=S.ich,f=ichF;if(k){if(I.b<k)return tipp('Dafür reicht das Geld nicht',1700,1);I.b-=k}else if(I.lb)I.lb=0;else return;const warm=!!ichIn||!!ichRaum()||ichT?.k=='arbeit';I.zm=S.tag;ichPlus({h:warm?56:44,l:6,g:ichT?8:2});ichSig='';const ess=()=>{if(!ichF||ichF!=f||f.weg||f.pfad)return;f.nu={N:{t:'isst den Zmittag',a:'iss',d:'gabel'},T:0,t:4.5,ax:f.x,az:f.z,y0:f.y,dann:null,tut:''};if(!ichSi)f.pose='steh'};if(!f.fort&&!f.weg&&!f.pfad&&!f.steig){if(f.nu)nuEnde(f,1);f.nu={N:{t:warm&&!k?'wärmt den Zmittag auf':'packt den Zmittag aus',a:'greif'},T:0,t:2.2,ax:f.x,az:f.z,y0:f.y,dann:()=>setTimeout(ess),tut:''};if(!ichSi)f.pose='steh'}if(!still)tipp(k?`Zmittag geholt für ${chf(k)}`:warm?'Aufgewärmt schmeckt es fast wie zu Hause':'Kalt, aber gut',2200)}
function zmChips(){const I=S.ich,o=[],t=ichZeit(),da=ichDaheim();if(I.snap&&!I.lb||naZ)return o;if(ichT){if(ichT.k!='arbeit'||I.h>88||t<11||t>14.5||I.zm==S.tag)return o;o.push(I.lb?{l:'Zmittag aufwärmen',f:()=>zmEssen(0)}:{l:'Zmittag holen',s:chf(ZMK),f:()=>zmEssen(ZMK)});return o}if(da){if(!I.lb&&I.v>0&&t<9.5&&ichJob()&&!wEnd())o.push({l:'Zmittag einpacken',f:zmPacken})}else if(I.lb&&I.h<85)o.push({l:ichIn||ichRaum()?'Zmittag aufwärmen':'Zmittag essen',f:()=>zmEssen(0)});return o}
/* In der Mittagspause isst man von selbst, was man dabei hat */
function zmTakt(){const I=S.ich;if(ichT?.k=='arbeit'&&I.lb&&I.zm!=S.tag&&I.h<72&&ichZeit()>12&&ichZeit()<13.8)zmEssen(0)}

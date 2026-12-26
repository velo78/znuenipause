/* ================= Wochentage: Schule und Arbeit unter der Woche, am Wochenende Zeit füreinander ================= */
const WTN=['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'],WTK=['Mo','Di','Mi','Do','Fr','Sa','So'];
const wtag=(t=S.tag)=>((t-1+(S.wto||0))%7+7)%7,wEnd=(t=S.tag)=>wtag(t)>4,mitF=()=>wtag()==2;
/* Wer in Restaurant, Kino, Bad, Spital oder Polizei arbeitet, hat zwei andere Tage frei. Läden sind am Sonntag zu */
function freiHeut(p,j){const t=j.h?.eigen?.t||j.h?.ct,w=wtag();if(p.rolle=='jugend')return w>4;if(['resti','bar','kino','bad','sportz','heim_','film','see_','zoo','spital','polizei','feuer','bhf','hof','hof_','camp','hotel','alp'].includes(t)){const f=wuerfel(p.id+'frei')()*7|0;return w==f||w==(f+1)%7}if(j.h?.typ=='l'||t=='ekz')return w==6||w==5&&wuerfel(p.id+'frei')()<.4;return w>4}
/* Samstag und Sonntag: ausschlafen, Markt, Ausflug, Besuch, Essen mit Freunden */
function wochenPlan(p,h0,P,R,frei,misch,kauf){const kd=p.rolle=='kind',so=wtag()==6,jg=p.rolle=='jugend';
 if(!kd&&R()<(so?.14:.09)&&reiseZiel(p,P,R))return;
 if(!so&&!kd&&R()<.5)kauf(zeitU(9+R()*.8),zeitU(10.4+R()*.8));else if(R()<.45)frei(zeitU(9.8+R()),zeitU(11.5+R()*.3),misch(kd?['spiel','platz_','bad']:['spazier','natur','bib']));
 if(!kd&&R()<.2)frei(zeitU(12),zeitU(13.4),['essen']);
 if(R()<.85)frei(zeitU(13.8+R()*.8),zeitU(16.2+R()*1.4),[...misch(kd?['natur','bad','zoo','seeb','besuch','spiel','platz_']:so?['natur','seeb','zoo','besuch','spazier','bib']:['besuch','bad','platz_','natur','seeb','laden']),kd?'spiel':'spazier']);
 if(!kd&&R()<(so?.25:jg?.7:.55))frei(zeitU(18.9+R()*.5),zeitU(20.7+R()*.9),misch(['essen','essen','kino','besuch']))}
/* Ausflug mit dem Zug, wenn es einen Bahnhof und eine verbundene Stadt gibt */
function reiseZiel(p,P,R){const L=nzAndere();if(!L.length||!bhfH()||!S.bahn?.length)return false;const f=S.fern?.[p.id],e=f&&L.find(e=>e.sid==f.o)||L[R()*L.length|0];P.push({a:zeitU(8.8+R()*1.6),b:zeitU(16.5+R()*2.5),k:'reise',n:e.n});return true}
TT.reise=['ist auf einem Ausflug nach','Ausflug mit dem Zug'];
/* ---------- Menüleiste unten wegklappen ---------- */
let klappZ=0;function klapp(z){z=z?1:0;if(z==klappZ&&$('auf'))return;klappZ=z;document.body.classList.toggle('klapp',!!z);$('zu').setAttribute('aria-expanded',!z);$('auf').setAttribute('aria-expanded',!z);bildNeu=4;try{localStorage.setItem('schulhaus_klapp',z)}catch{}}
{$('zu').onclick=()=>klapp(1);$('auf').onclick=()=>klapp(0);
 /* Wischen: auf den Reitern nach unten zu, auf dem Knopf nach oben auf */
 const wisch=(el,r,f)=>{let y=null,x=0;el.addEventListener('touchstart',e=>{y=e.touches[0].clientY;x=e.touches[0].clientX},{passive:true});el.addEventListener('touchmove',e=>{if(y==null)return;const d=(e.touches[0].clientY-y)*r;if(d>26&&d>Math.abs(e.touches[0].clientX-x)*1.4){y=null;f()}},{passive:true});el.addEventListener('touchend',()=>{y=null},{passive:true})};
 wisch(document.querySelector('footer'),1,()=>klapp(1));wisch($('auf'),-1,()=>klapp(0));
 try{if(localStorage.getItem('schulhaus_klapp')=='1'&&localStorage.getItem('schulhaus_einstieg'))klapp(1)}catch{}}

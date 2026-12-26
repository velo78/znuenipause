/* ================= Einstieg: ein Schritt nach dem andern, jederzeit abbrechbar ================= */
let est=null,estT=0,estM={};
const dN_=()=>S.d.length+'|'+S.hs.length+'|'+S.str.length+'|'+S.z.filter(Boolean).length+'|'+S.g.filter(Boolean).length,offT=t=>offenP&&$('aktion').textContent.includes(t);
const ESTS=[{t:'Schiebe die Karte mit einem Finger und zoome mit zwei Fingern.',ok:()=>Math.abs(K.x-estM.x)+Math.abs(K.z-estM.z)>5||Math.abs(K.d-estM.d)>7},
 {t:'Tippe einen Menschen an. Alle haben eine Familie, Gefühle und einen Tagesablauf.',ok:()=>offT('Tagesablauf')},
 {t:'Tippe ein Wohnhaus an und schau hinein.',ok:()=>!!wo},
 {t:'Gut. Verlasse das Haus wieder über den roten Knopf unten.',ok:()=>!wo},
 {t:'Tippe auf das Schulhaus, um hineinzuschauen.',ok:()=>!dach||!Object.keys(S.r).length},
 {t:'Jetzt baust du: Wähle unten ein Haus aus und tippe auf eine Wiese an einer Strasse oder einem Weg.',e:'leiste',ok:()=>dN_()!=estM.bau},
 {t:'Hier stellst du die Geschwindigkeit ein. Probiere den Doppelpfeil.',e:'tempo',ok:()=>tempo==3},
 {t:'Öffne das Menü und dann «Leute». Dort steht, was die Menschen bewegt.',e:'menu',ok:()=>offT('Leute im Ort')},
 {t:'Das war das Wichtigste. Alles Weitere entdeckst du beim Spielen: Schule, Clubs, Feste. Über die Figur am rechten Rand spielst du selber mit.',w:9}];
function estAn(){est=0;estMerk();estBild()}
function estMerk(){estM={x:K.x,z:K.z,d:K.d,bau:dN_()};estT=0}
function estAus(){est=null;$('schritt')?.remove();document.querySelectorAll('.wink').forEach(e=>e.classList.remove('wink'));try{localStorage.setItem('schulhaus_einstieg',1)}catch{}}
function estBild(){document.querySelectorAll('.wink').forEach(e=>e.classList.remove('wink'));let c=$('schritt');if(!c){c=document.createElement('div');c.id='schritt';$('feld').parentNode.append(c)}const s=ESTS[est];c.textContent='';const p=document.createElement('p'),n=document.createElement('small'),b=document.createElement('div');n.textContent=`Einstieg ${est+1} von ${ESTS.length}`;p.textContent=s.t;const w=document.createElement('button');w.textContent=s.w?'Los gehts':'Weiter';w.onclick=()=>estVor();b.append(w);if(!s.w){const a=document.createElement('button');a.textContent='Beenden';a.className='leise';a.onclick=()=>estAus();b.append(a)}c.append(n,p,b);if(s.e=='leiste')klapp(0);if(s.e)$(s.e)?.classList.add('wink')}
function estVor(){est++;if(est>=ESTS.length)return estAus();estMerk();estBild()}
function estTakt(dt){if(est==null)return;const c=$('schritt');if(c)c.hidden=offenP&&est!=1&&est!=7||$('dlg').open||!!$('kat');estT+=dt;if(estT<.8)return;const s=ESTS[est];if(s.w){if(estT>s.w+6)estAus();return}if(s.ok()){estVor()}}

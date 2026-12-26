/* ================= Menüs: wenige Themen, klar benannt ================= */
/* Gegenstände in neun Gruppen statt zwei Dutzend Reitern */
const GRP={g_draus:['Draussen',['platz','stadt']],g_sitz:['Sitzen',['sitz','tisch']],g_bett:['Betten',['schlaf','stau']],g_koch:['Küche, Bad',['koch','bad']],g_deko:['Deko',['deko','spiel']],g_schul:['Schule, Büro',['schul','buero','fach']],g_laden:['Laden',['laden','werk']],g_sport:['Sport',['sport','schwimm']],g_ort:['Orte',['ferien','gesund','bahn','kultur','hof']]},GRPV={};for(const g in GRP)for(const k of GRP[g][1])GRPV[k]=g;
const grpFolge=K_=>[...new Set(K_.map(k=>GRPV[k]).filter(Boolean))];
/* feine Trennlinie mit Titel zwischen den Karten */
const trenn=(L,t)=>{const s=document.createElement('span');s.className='trenn';s.textContent=t;L.append(s)};
/* Alte Namen von Reitern führen an den neuen Ort */
let rKon='schule';const UMZ={schule:{campus:['quartier','bild'],hoch:['schule','raum','uni'],bad:['schule','raum','bad'],orte:['schule','raum']},quartier:{orte:['quartier','frei'],laden:['quartier','arbeit'],sicher:['quartier','dienst'],werk:['quartier','dienst']},strasse:{kreuz:['strasse','regel'],velo:['strasse','wege'],logi:['quartier','dienst']},natur:{}};
/* Räume je nach Gebäude */
const konR={},konRaum=k=>{if(konR[k])return konR[k];const s=new Set();if(k=='uni'||k=='gym'||k=='beruf')for(const t of[...UNIR,'klasse','biblio','labor','info','aula','mensa','kreativ','kueche'])s.add(t);for(const j in ENTW)if(ENTW[j].ca==k)ENTW[j].bau((t,a,b,c,d)=>s.add(t),()=>{},0,0);for(const t of['gang','wc']){s.delete(t);s.add(t)}s.delete('treppe');return konR[k]=[...s]};
const KONN=()=>[['schule','Schulhaus'],['kiga','Kindergarten'],['uni','Uni und Berufsschule'],['bad','Hallenbad'],...ORTK.map(k=>[ENTW[k].ca,ORTN[k]||CART[ENTW[k].ca][0]])],konName=k=>KONN().find(e=>e[0]==(k=='gym'||k=='beruf'?'uni':k))?.[1]||'Schulhaus',konVon=c=>{const t=c&&S.ca?.[c]?.t;return!t?'schule':t=='gym'||t=='beruf'?'uni':t};
function konKarte(karte){karte({art:'mr',t:'kon'},sv('<path d="M10 50V22l32-14 32 14v28z" fill="#f3ead8" stroke="#1d2733" stroke-width="3"/><path d="M10 34h28v16M38 20v14M54 50V30h20" fill="none" stroke="#1d2733" stroke-width="3"/>'),konName(rKon),'anderes Gebäude',{c:'an',f(){tafel('Räume für welches Gebäude?','',KONN().map(([k,n])=>({l:n,an:k==rKon,f(){konAuf(k);leiste();$('leiste').scrollLeft=0}})))}})}

/* Karte für einen Ort mit mehreren Grössen */
const ORTN={c_spital:'Spital',c_feuer:'Feuerwehr',c_bib:'Bibliothek, Museum',c_film:'Kino, Theater',c_camp:'Camping­platz',c_alp:'Alp­wirtschaft',c_hotel:'Hotel­anlage',c_logi:'Post, Logistik',c_stud:'Radio, Fernsehen',c_prax:'Gesundheits­zentrum'};
function ortKarte(karte,k){karte({art:'mehr',t:k},k=='c_bad'?badBild(k):sv(ORTI[k]),(ORTN[k]||ENTW[k].n).replace(/(zentrum|haus)$/,'\u00ad$1'),`${SATZV[k].length} Grössen`,satzAuf(k))}
/* Hauptmenü */
const einst=()=>zeig('Einstellungen','',[{l:'Schwierigkeit',w:sgr().n,f(){S.sg=((S.sg??1)+1)%3;neu();einst()}},{l:'Geld',w:S.frei?'alles gratis':'Budget',f(){S.frei=S.frei?0:1;neu();leiste();einst()}},{l:'Nacht',w:NAN[NA],f(){NA=(NA+1)%3;try{localStorage.setItem('schulhaus_nacht',NA)}catch{}einst()}},{l:'Schnee im Winter',w:SCHN?'an':'aus',f(){schneeUm();einst()}},{l:'Liebe',w:LQ?'ich entscheide mit':'von selbst',f(){LQ=LQ?0:1;S.herz=[];try{localStorage.setItem('schulhaus_liebe',LQ)}catch{}einst()}},{l:'Ton',w:tonAn?'an':'aus',f(){tonUm();einst()}},{l:'Musik',w:musAn&&tonAn?'an':'aus',f(){musUm();einst()}},{l:'Grafik',w:GW=='auto'?'automatisch':GRAF[GS].n,f:()=>grafikWahl()},{l:'Fertig',h:1}]);

function konAuf(k){rKon=k;if(k!='schule'&&!konRaum(k).includes(mRaum))mRaum=konRaum(k).find(t=>t!='gang'&&t!='wc')||'gang';if(k=='schule'&&(/^[a-z]_/.test(mRaum)||ORTR.includes(mRaum)))mRaum='klasse'}

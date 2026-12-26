/* ================= Quartierkiosk: klein, früh offen, mit Theke, Zeitungen, Gipfeli und auf Wunsch einer Terrasse ================= */
Object.assign(ENTW,{c_kiosk:{n:'Kiosk',x:'Zeitungen, Gipfeli, Kaffee und Glace',ca:'kiosk',satz:'c_kiosk',...freiP([5,4],'z_kiosk_0.0.5.4')},c_kiosk_gr:{n:'Kiosk mit Terrasse',x:'Dazu Tische an der Sonne',ca:'kiosk',satz:'c_kiosk',...freiP([10,5],'z_kiosk_0.0.5.5 r_terr5.0.5.5')}});
SATZ.c_kiosk=1;SATZV.c_kiosk=['c_kiosk','c_kiosk_gr'];EIN.kiosk='z_kiosk_';ORT.add('kiosk');
ORTK.push('c_kiosk');Object.assign(ORTJ,{kiosk:2});Object.assign(CART,{kiosk:['Kiosk','Kundschaft']});Object.assign(ORTX,{kiosk:'Zeitung, Gipfeli und ein kurzer Schwatz. Offen von früh bis spät.'});
Object.assign(ORTI,{c_kiosk:'<path d="M18 24h48v26H18z" fill="#f0c92e"/><path d="M24 26h36v12H24z" fill="#26313d"/><path d="M20 38h44v4H20z" fill="#fff"/><path d="M14 24l6-12h44l6 12z" fill="#d5232b"/><path d="M26 12h8l-2 12h-9zM42 12h8l3 12h-9z" fill="#fff"/><path d="M28 33h5v5h-5zM36 31h4v7h-4zM44 33h6v5h-6z" fill="#7cc4ea"/>'});
Object.assign(GESI,{kiosk:GES_(['#f7d774','#f3b9a0','#bfe0cf'],'#f5cf5a',['#a5503c','#2f6f68'],'walm','#d5352a','mb')});
Object.assign(PERS,{kiosk:[['p','z_kiosk','arbeitet am Kiosk'],['p','z_back','verkauft Gipfeli'],['z_heft','sortiert Zeitungen']]});
GASTN.kiosk=(p,h)=>{const kind=p.alter<14,L=rnd([[['z_kiosk',kind?'kauft Süssigkeiten':'kauft eine Zeitung']],[['z_heft'],['z_kiosk']],[['z_back',kind?'kauft ein Glace':'holt Kaffee und Gipfeli']],[['z_back','kauft ein Sandwich'],['z_kiosk']]]);return Math.random()<.55&&S.d.some(i=>i.t=='r_schirm'&&S.r[raumAn(i.x,i.z,0)]?.ca==h.ca)?[...L,['r_schirm',kind?'isst ein Glace':'trinkt Kaffee',[6,12]]]:L};
Object.assign(ORTKAT,{kiosk:'kiosk'});ORTKAT.laden=[...ORTKAT.laden,'kiosk'];Object.assign(PLATZ_,{kiosk:8});Object.assign(TT,{kiosk:['ist am Kiosk','Kiosk']});
TYP2.push(['kiosk',/Verk[aä]uf|Kaufm|Detailh/,.35]);Object.assign(ORTB,{kiosk:['Kioskverkäuferin','Kioskverkäufer']});Object.assign(ORTBP,{kiosk:/Verk[aä]uf|Kaufm|Detailh/});Object.assign(ORTU,{kiosk:60});Object.assign(OEFF,{kiosk:[6,21,1]});
Object.assign(PROG,{kiosk:['Etwas Kleines kaufen',7,{h:20,l:8,g:3}]});ORTV.kiosk='Kiosk';

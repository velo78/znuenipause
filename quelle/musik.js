/* ================= Hintergrundmusik: leise, langsam, mit langen Pausen. Wird beim Spielen erfunden, kein Stück wiederholt sich =================
   musAn: 0 aus, 1 Klavier, 2 Café, 3 Klänge. Aus heisst aus: auch DJ, Strassenmusik und Alphorn schweigen */
const MUSN=['aus','Klavier','Café','Klänge'],MLAUT=1.15;let musAn=1,mG=null,mH=null,mT=0,mS=0,mL=4,mEnd=0,mTon0=0,mP=null;try{const v=+(localStorage.getItem('schulhaus_musik')??1);musAn=MUSN[v]?v:1}catch{}
/* Akkorde als Halbtöne über dem Grundton: [Bass, Töne] */
const MAK=[[[0,[4,7,11]],[9,[12,16,19]],[5,[9,12,16]],[7,[11,14,17]]],[[0,[4,7,14]],[4,[7,11,14]],[5,[9,12,16]],[5,[8,12,15]]],[[9,[12,16,19]],[5,[9,12,16]],[0,[7,12,16]],[7,[11,14,19]]],[[2,[5,9,12]],[7,[11,14,17]],[0,[4,11,14]],[9,[12,16,19]]]],MPEN=[0,2,4,7,9,12,14,16,19,21];
function musWahl(n){musAn=n;try{localStorage.setItem('schulhaus_musik',n)}catch{}musStopp();if(n&&!tonAn)tonUm();else tonKanal();if(n){tonWecken();mEnd=0;mT=0}}
const musUm=()=>musWahl(tonAn?(musAn+1)%4:musAn||1);
/* Sofort still: ausblenden, dann den ganzen Zweig abhängen, samt schon geplanten Tönen */
function musStopp(){if(!mG)return;const g=mG,h=mH;mG=mH=null;try{const t=AC.currentTime;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(0,t+.12);setTimeout(()=>{try{g.disconnect();h?.disconnect()}catch{}},180)}catch{}}
function musBau(){mG=AC.createGain();mG.gain.value=MLAUT;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=2600;mG.connect(f);f.connect(tM);/* weicher Raum */const n=AC.sampleRate*1.9|0,b=AC.createBuffer(2,n,AC.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);let l=0;for(let i=0;i<n;i++){l+=(Math.random()*2-1-l)*.35;d[i]=l*Math.pow(1-i/n,2.6)}}mH=AC.createConvolver();mH.buffer=b;const w=AC.createGain();w.gain.value=.38;f.connect(mH);mH.connect(w);w.connect(tM)}
/* Anschlag: Grundton mit zwei schnell verklingenden Obertönen */
function mTon(f,t,l,v,an=.012,ob=.28){const g=AC.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+an);g.gain.setTargetAtTime(0,t+an,l/4);g.connect(mG);for(const[m,q]of ob?[[1,1],[2,ob],[3.01,ob*.3]]:[[1,1],[1.004,.6]]){const o=AC.createOscillator(),k=AC.createGain();o.frequency.value=f*m;k.gain.setValueAtTime(q,t);if(m>1.5)k.gain.setTargetAtTime(0,t+an,l/(6*m));o.connect(k);k.connect(g);o.start(t);o.stop(t+l*1.3)}}
function musTakt(){if(!AC||AC.state!='running'||!musAn||!tonAn)return;if(!mG){musBau();mT=AC.currentTime+.5}const t0=AC.currentTime;if(mT<t0-1)mT=t0+.3;
 while(mT<t0+1.1){if(!mP||mS>=mEnd){/* nach jedem Stück eine bis zwei Minuten nur die Geräusche des Orts */const erst=!mEnd;mP=MAK[Math.random()*MAK.length|0];mTon0=[-3,-1,0,2][Math.random()*4|0];mS=0;mEnd=[0,8*14,8*16,4*12][musAn];mL=4;if(!erst){mT+=zuf(60,130);return}}
  const nacht=naZ||zeitV(uhr)>20.5,T=mT,F_=n=>174.6*2**((n+mTon0)/12),q=musAn==3?4:8,s=mS%q,takt=mS/q|0,[ba,A]=mP[takt%4],z=()=>T+Math.random()*.03;let bt;
  const lied=(p,v,l)=>{if(takt%4!=3&&Math.random()<p){mL=clamp(mL+rnd([-2,-1,-1,1,1,2]),0,9);let n=MPEN[mL];if(s==0)n=A.map(a=>a+(n>11?12:0)).sort((a,b)=>Math.abs(a-n)-Math.abs(b-n))[0];mTon(F_(n+12),z(),l,v)}};
  if(musAn==1){bt=nacht?.56:.47;if(s==0){mTon(F_(ba-12)<80?F_(ba):F_(ba-12),T,4.5,.06);mTon(F_(A[0]),T+.05,4,.026)}if(s==3)mTon(F_(A[1]),z(),3.2,.026);if(s==4&&takt%2)mTon(F_(A[2]),z(),3,.024);lied(s%2?.07:nacht?.22:.34,.042,3.4)}
  else if(musAn==2){bt=s%2?.2:.3;if(s==0||s==4)mTon(F_(s?ba+(ba>4?-5:7):ba)/2<62?F_(s?ba+(ba>4?-5:7):ba):F_(s?ba+(ba>4?-5:7):ba)/2,T,1.1,.075,.01,.12);if(s==3||s==6&&takt%2)for(const a of A)mTon(F_(a),z(),.9,.02,.01,.4);lied(s%2?.1:.24,.034,1.5)}
  else{bt=2.1;if(s==0)for(const a of[ba-(F_(ba)>150?12:0),...A])mTon(F_(a),T+Math.random()*.6,11,.024,2.8,0);if(s==2&&Math.random()<.5)mTon(F_(rnd(A)+12),T+Math.random(),6,.016,.9,0)}
  mT+=bt;mS++}}

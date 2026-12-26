/* ---------- 3D-Szene ---------- */
const cv=$('feld'),ren=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});ren.outputEncoding=THREE.sRGBEncoding;ren.debug.checkShaderErrors=false;ren.toneMapping=THREE.ACESFilmicToneMapping;ren.toneMappingExposure=.93;ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;ren.shadowMap.autoUpdate=false;
const sz=new THREE.Scene();sz.background=new THREE.Color('#bfe3f5').convertSRGBToLinear();sz.fog=new THREE.Fog(sz.background,95,185);
const cam=new THREE.PerspectiveCamera(27,1,1,260);
const hemi=new THREE.HemisphereLight(lin('#e6f2ff'),lin('#c7b38f'),.62);sz.add(hemi);const sonne=new THREE.DirectionalLight(lin('#ffe9c2'),2.05);sonne.castShadow=true;sonne.shadow.mapSize.set(2048,2048);sonne.shadow.bias=-.0006;sonne.shadow.normalBias=.03;const sc=sonne.shadow.camera;sc.left=-21;sc.right=21;sc.top=19;sc.bottom=-19;sc.near=1;sc.far=110;sz.add(sonne,sonne.target);
/* Schatten werden nur neu gerechnet, wenn sich am Bau etwas ändert, nicht bei jedem Bild */
const schattenNeu=()=>{ren.shadowMap.needsUpdate=true};function schattenFolge(){}
function schattenRahmen(){const h=Math.max(B,T)*.5+7;sc.left=-h;sc.right=h;sc.top=h*.86;sc.bottom=-h*.86;sc.updateProjectionMatrix();sonne.position.set(B/2-19,34,T/2+16);sonne.target.position.set(B/2,0,T/2);sonne.target.updateMatrixWorld();schattenNeu()}
const matt=new THREE.MeshLambertMaterial({vertexColors:true});matt.onBeforeCompile=s=>nachtM(s,1);matt.customProgramCacheKey=()=>'mattN';
const uS={value:0},uH={value:0};
const natM=(laub,sf=1)=>{const m=new THREE.MeshLambertMaterial({vertexColors:true});m.onBeforeCompile=s=>{s.uniforms.uS=uS;s.uniforms.uH=laub?uH:{value:0};s.vertexShader='varying float vUp;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
#ifdef USE_INSTANCING
vUp=normalize(mat3(instanceMatrix)*normal).y;
#else
vUp=normal.y;
#endif`);s.fragmentShader='varying float vUp;uniform float uS;uniform float uH;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
float gr=smoothstep(.01,.08,diffuseColor.g-max(diffuseColor.r,diffuseColor.b));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(diffuseColor.g*2.,diffuseColor.g*.72,diffuseColor.g*.1),uH*gr);${sf&&sf<1?'diffuseColor.rgb*=mix(vec3(1.),vec3(.66,.61,.55),uS);':''}diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.9,.97),uS*${sf.toFixed(2)}*smoothstep(.15,.6,vUp));`);nachtM(s,0)};m.customProgramCacheKey=()=>'nat'+laub+sf;return m};
const mAus=natM(false),mWeg=natM(false,.12),mGlasI=natM(false,0),mLaub=natM(true),LAUB=new Set(['baum','birke']);let wieseM;
const netz=(g,m,wirft=true,nimmt=true)=>{const n=new THREE.Mesh(g,m);n.castShadow=wirft;n.receiveShadow=nimmt;return n};
const weg=o=>{sz.remove(o);o.geometry&&o.geometry.dispose()};
const SCHNB=new Set(['wiesb','sandb']),texM={},bodenM=(n,G=BODEN)=>texM[n]||(texM[n]=(()=>{const m=new THREE.MeshLambertMaterial({map:G[n].t()});if(G!=GELAENDE&&!['wiesb','sandb','deck'].includes(n)){m.emissive=new THREE.Color(1,.88,.7);m.emissiveMap=m.map;m.emissiveIntensity=dkl*.3;m.innen=1}if(G==GELAENDE||SCHNB.has(n))m.onBeforeCompile=s=>{s.uniforms.uS=uS;s.fragmentShader='uniform float uS;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n'+(n=='platten'||n=='kies'?'diffuseColor.rgb*=mix(vec3(1.),vec3(.66,.61,.55),uS);':'')+'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.85,.93),uS*'+(['veloweg','radfuss','platten','kies','asphalt','betonA','bad','deck','tartan','weg','pausenplatz'].includes(n)?'.10':'.66')+');')};m.customProgramCacheKey=()=>'bod'+(G==GELAENDE||SCHNB.has(n)?n:'');return m})());

const strahl=new THREE.Raycaster(),ebene=new THREE.Plane(new V3(0,1,0),-.05);
const ziegelM=(()=>{const m=natM(false);m.map=tex(256,1,(x,n)=>{x.fillStyle='#fff';x.fillRect(0,0,n,n);for(let i=0;i<4;i++)for(let j=0;j<5;j++){const a=(j+(i%2)*.5)*n/4-n/8,y=i*n/4;const v=232+zf()*23|0;x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(a,y,n/4-3,n/4-3);x.fillStyle='rgba(0,0,0,.16)';x.fillRect(a,y+n/4-9,n/4-3,7);x.fillRect(a+n/4-4,y,4,n/4)}});m.side=THREE.DoubleSide;return m})();

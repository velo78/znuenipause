/* ================= Nacht: gemeinsame Werte für Licht und Zeit (die Abläufe stehen in nacht.js) ================= */
let naZ=0,dkl=0;/* naZ: Fortschritt der Nacht 0 bis 1, dkl: Dunkelheit 0 bis 1 */
const uNa={value:0},uFe={value:0},uIn={value:0};
const FENL=(c=>`vec3(${c.r.toFixed(5)},${c.g.toFixed(5)},${c.b.toFixed(5)})`)(lin('#8fc4de'));
/* Material bekommt Fensterlicht (Fensterfarbe erkannt) oder ein sanftes Innenlicht */
const nachtM=(s,innen)=>{s.uniforms.uNa=uNa;s.uniforms.uFe=uFe;s.uniforms.uIn=uIn;s.vertexShader='varying vec3 vNW;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
{vec4 nw=vec4(transformed,1.);
#ifdef USE_INSTANCING
nw=instanceMatrix*nw;
#endif
vNW=(modelMatrix*nw).xyz;}`);s.fragmentShader='varying vec3 vNW;uniform float uNa;uniform float uFe;uniform float uIn;\n'+s.fragmentShader.replace('#include <alphamap_fragment>',`#include <alphamap_fragment>
if(uNa>.01){vec3 fd=vColor.rgb-${FENL};float fw=1.-smoothstep(.0006,.0026,dot(fd,fd));if(fw>0.){vec3 fc=floor(vec3(vNW.x*.93+.13,vNW.y*.8,vNW.z*.93+.41));float fh=fract(sin(dot(fc,vec3(12.9898,78.233,37.719)))*43758.5453);float an=step(fh,uFe);diffuseColor.rgb*=1.-.55*uNa*fw;totalEmissiveRadiance+=mix(vec3(.0),mix(vec3(.95,.42,.1),vec3(.95,.58,.24),fract(fh*17.)),an)*fw*uNa*.85;}${innen?'totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.86,.66)*uIn;':''}}`)};

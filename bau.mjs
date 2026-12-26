// Baut index.html aus dem Ordner quelle/.  Aufruf: npm install && npm run bau
import {readFileSync as lies, writeFileSync} from 'node:fs';
import {transformSync} from 'esbuild';
const Q = new URL('./quelle/', import.meta.url), t = f => lies(new URL(f, Q), 'utf8');
const code = t('reihenfolge.txt').trim().split(/\s+/).map(t).join('\n');
const js = `if(!window.THREE){document.getElementById("lade").textContent="Die 3D-Bibliothek konnte nicht geladen werden. Bitte lade die Seite neu."}else{(()=>{${code}\n})()}`;
const klein = transformSync(js, {minify: true, charset: 'utf8', target: 'es2020', logLevel: 'error'}).code.replaceAll('</script', '<\\/script');
writeFileSync(new URL('./index.html', import.meta.url), t('kopf.html').replace(/\n\s+/g, '\n') + '<script>\n' + klein + '</script></body></html>\n');
console.log('index.html gebaut');

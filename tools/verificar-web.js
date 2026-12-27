/* Antes de publicar: revisa index.html y todos los .js que carga. */
const fs=require('fs'),path=require('path'),vm=require('vm');
const f=process.argv[2]||'www/index.html',dir=path.dirname(f);
const fail=m=>{console.error('::error::'+m);process.exit(1)};
const h=fs.readFileSync(f,'utf8');
if(!/<\/body>\s*(<\/html>)?\s*$/i.test(h))fail('index.html parece cortado.');
let n=0;
for(const m of h.matchAll(/(?:src|href)="((?:js|css|librerias)\/[^"]+)"/g)){
 const p=path.join(dir,m[1]);if(!fs.existsSync(p))fail('Falta el archivo '+m[1]);
 if(p.endsWith('.js')){try{new vm.Script(fs.readFileSync(p,'utf8'),{filename:m[1]});n++}catch(e){fail(m[1]+': '+e.message)}}
}
if(n<10)fail('Solo '+n+' scripts: ¿se subió todo?');
console.log('OK: '+n+' archivos JavaScript revisados.');

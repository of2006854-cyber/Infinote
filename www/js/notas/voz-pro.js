/* Voz pro para notas: Gemini TTS y Piper, con pausa, reanudar y audio guardado */
window.LZVOZ=(()=>{
const FS=()=>window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.Filesystem,F={path:'voz-pro.json',directory:'DATA',encoding:'utf8'};
let cfg={p:'gem',v:'Kore',r:1,keys:{},pos:{}},leido=null;
const cargar=()=>leido||(leido=(async()=>{try{Object.assign(cfg,JSON.parse((await FS().readFile(F)).data))}catch(e){}
  if(cfg.p!=='piper')cfg.p='gem';delete cfg.keys.chirp;delete cfg.mes;delete cfg.n})());
let q=Promise.resolve();const guardar=()=>{if(FS())q=q.then(()=>FS().writeFile({...F,data:JSON.stringify(cfg)})).catch(()=>{})};
const db=()=>new Promise((ok,no)=>{const r=indexedDB.open('lzvoz',1);r.onupgradeneeded=()=>r.result.createObjectStore('a');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
async function idb(mode,fn){const d=await db();return new Promise((ok,no)=>{const t=d.transaction('a',mode),r=fn(t.objectStore('a'));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)})}
const hash=s=>{let a=5381,b=52711;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=(a*33^c)>>>0;b=(b*31+c)>>>0}return a.toString(36)+b.toString(36)+s.length};
const bytes=b=>{const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u};
function wav(u,hz=24000){if(String.fromCharCode(...u.slice(0,4))==='RIFF')return new Blob([u],{type:'audio/wav'});
 const h=new DataView(new ArrayBuffer(44)),w=(o,s)=>[...s].forEach((c,i)=>h.setUint8(o+i,c.charCodeAt(0)));
 w(0,'RIFF');h.setUint32(4,36+u.length,true);w(8,'WAVEfmt ');h.setUint32(16,16,true);h.setUint16(20,1,true);h.setUint16(22,1,true);h.setUint32(24,hz,true);h.setUint32(28,hz*2,true);h.setUint16(32,2,true);h.setUint16(34,16,true);w(36,'data');h.setUint32(40,u.length,true);
 return new Blob([h,u],{type:'audio/wav'})}
async function post(url,body,head){const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json',...head},body:JSON.stringify(body),signal:AbortSignal.timeout?AbortSignal.timeout(150000):undefined});const j=await r.json().catch(()=>({}));
 if(!r.ok){const e=new Error(r.status===429?'Límite de Google: '+((j.error&&j.error.message)||'').slice(0,220):'Google '+r.status+': '+((j.error&&j.error.message)||''));e.status=r.status;throw e}return j}
const lleno={};
const pedir=texto=>con(texto,cfg.p);
/* Piper: voz dentro del teléfono, gratis y sin cupo; el modelo se descarga una sola vez */
const PIPER={Kore:'es_MX-claude-high',Aoede:'es_MX-claude-high',Charon:'es_MX-ald-medium',Puck:'es_ES-davefx-medium'};
/* trabaja en otro hilo para que la pantalla no se congele; si deja de responder, se reinicia */
const PURL='https://cdn.jsdelivr.net/npm/@diffusionstudio/vits-web@1.0.3/+esm';
let obr=null,lib=null,sinHilo=false,fila=Promise.resolve();
const hilo=()=>new Worker(URL.createObjectURL(new Blob(["let m;onmessage=async e=>{try{m=m||await import('"+PURL+"');const b=await m.predict(e.data,x=>postMessage({x:{loaded:x.loaded,total:x.total}}));postMessage({b})}catch(r){postMessage({err:String(r&&r.message||r)})}}"],{type:'text/javascript'})),{type:'module'});
const avisoBaja=x=>{if(x.total&&x.loaded<x.total)ver('Descargando voz: '+Math.round(x.loaded*100/x.total)+'%')};
const enHilo=d=>new Promise((ok,no)=>{let w,reloj;const romper=m=>{clearTimeout(reloj);if(obr){obr.terminate();obr=null}no(new Error(m))},vigilar=()=>{clearTimeout(reloj);reloj=setTimeout(()=>romper('no respondió, toca ▶ de nuevo'),120000)};
 try{w=obr=obr||hilo()}catch(e){return no(e)}
 w.onmessage=e=>{const r=e.data;if(r.x){vigilar();avisoBaja(r.x)}else if(r.err)romper(r.err);else{clearTimeout(reloj);ok(r.b)}};w.onerror=e=>romper(e.message||'falló el hilo');vigilar();w.postMessage(d)});
function piper(texto){const d={text:texto,voiceId:PIPER[cfg.v]||PIPER.Kore},r=fila.then(async()=>{try{
  if(!sinHilo&&window.Worker)try{return await enHilo(d)}catch(e){if(/respondió/.test(e.message))throw e;sinHilo=true}
  lib=lib||await import(PURL);return await lib.predict(d,avisoBaja)}catch(e){throw new Error('Piper: '+((e&&e.message)||e))}});fila=r.catch(()=>{});return r}
async function con(texto,p){if(p==='piper')return piper(texto);const k=cfg.keys[p];if(!k)throw new Error('Falta la clave. Toca ⚙.');
 let fallo,lim;for(const [mod,voz] of [['gemini-3.8-flash-lite-tts',{voice:cfg.v}],['gemini-3.8-flash-tts',{voice:cfg.v}],['gemini-3.1-flash-tts-preview',{prebuiltVoiceConfig:{voiceName:cfg.v}}],['gemini-2.5-flash-preview-tts',{prebuiltVoiceConfig:{voiceName:cfg.v}}]]){
  if(lleno[mod]>Date.now())continue;
  for(const idioma of [true,false])try{const j=await post('https://generativelanguage.googleapis.com/v1beta/models/'+mod+':generateContent',{contents:[{parts:[{text:texto,...(idioma&&voz.voice&&{speechMetadata:{style:'voz natural y cálida, como un profesor que explica, con pausas y entonación, en español latino'}})}]}],generationConfig:{responseModalities:['AUDIO'],speechConfig:{voiceConfig:voz,...(idioma&&{languageCode:'es-US'})}}},{'x-goog-api-key':k});
   const d=j.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;if(!d){const v=new Error('Google respondió sin audio');v.status=404;throw v}
   return wav(bytes(d))}catch(e){if(e.status===400&&idioma)continue;fallo=e;if(e.status!==404&&e.status!==400&&e.status!==429)throw e;if(e.status!==429&&lim)fallo=lim;else if(e.status===429){lim=e;lleno[mod]=Date.now()+(/per ?day/i.test(e.message)?36e5:6e4)}break}}
 if(!fallo){fallo=new Error('Todos los modelos de Gemini están sin cupo por ahora.');fallo.status=429}
 throw fallo}
const enCurso=new Map();
/* copia permanente: un archivo por parte en la carpeta privada de la app; nunca se borra solo */
const arch=k=>({path:'voz-audio/'+k+'.wav',directory:'DATA'});
const aB64=b=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result.split(',')[1]);r.onerror=()=>no(r.error);r.readAsDataURL(b)});
/* lee el archivo directo (sin pasarlo a texto base64), que es mucho más rápido; si no se puede, usa el modo anterior */
async function leer(k){if(!FS())return null;
 try{const C=window.Capacitor;if(C.convertFileSrc&&FS().getUri){const r=await fetch(C.convertFileSrc((await FS().getUri(arch(k))).uri));
   if(r.ok){const b=await r.blob();if(b.size>44&&await b.slice(0,4).text()==='RIFF')return new Blob([b],{type:'audio/wav'})}}}catch(e){}
 try{return wav(bytes((await FS().readFile(arch(k))).data))}catch(e){}return null}
/* últimas partes en memoria: repetir, retroceder o pasar de parte es inmediato */
const mem=new Map(),recuerda=(k,b)=>{mem.delete(k);mem.set(k,b);while(mem.size>3)mem.delete(mem.keys().next().value);return b};
async function guardado(k){if(mem.has(k))return true;if(FS())try{await FS().stat(arch(k));return true}catch(e){}return !!(await idb('readonly',s=>s.getKey(k)).catch(()=>null))}
async function grabar(k,b){if(FS())try{await FS().writeFile({...arch(k),data:await aB64(b),recursive:true});return true}catch(e){decir('No se pudo guardar en el teléfono: revisa el espacio libre.')}return false}
function audioDe(t){const key=hash(cfg.p+cfg.v+t);if(mem.has(key))return Promise.resolve(recuerda(key,mem.get(key)));if(!enCurso.has(key))enCurso.set(key,(async()=>{let b=await leer(key);if(b)return recuerda(key,b);
 b=await idb('readonly',s=>s.get(key)).catch(()=>null);const nuevo=!b;if(nuevo)b=await pedir(t);
 if(!await grabar(key,b)&&nuevo)await idb('readwrite',s=>s.put(b,key)).catch(()=>{});return recuerda(key,b)})().finally(()=>enCurso.delete(key)));return enCurso.get(key)}
const cola=new Map(),espera=ms=>new Promise(r=>setTimeout(r,ms));let corriendo=false,total=0,aviso='',ver=()=>{};
const decir=m=>{aviso=m;ver(m)};
const contadas=new Set();
function encolar(l){if(!cola.size){total=0;contadas.clear()}for(const x of l)if(!contadas.has(x.t)){contadas.add(x.t);cola.set(x.t,0);total++}correr()}
async function correr(){if(corriendo)return;corriendo=true;let saltados=0,parar=false,pausa=0;const activos=new Set();
 const avance=()=>decir('Cargando: '+(total-cola.size)+' de '+total+' listas');
 async function obrero(){while(cola.size&&!parar){if(pausa>Date.now()){await espera(3000);continue}
   const x=[...cola.keys()].find(k=>!activos.has(k));if(x===undefined){await espera(1000);continue}
   const n=cola.get(x);activos.add(x);avance();
   try{await audioDe(x);cola.delete(x);if(cola.size)avance()}
   catch(e){if(/Falta la clave|API key|401|403/i.test(e.message)){parar=true;cola.clear();decir('Carga detenida: '+e.message)}
    else if(cola.has(x)){if(e.status===429){pausa=Date.now()+65000;decir('Sin cupo por ahora ('+(total-cola.size)+' de '+total+'). Sigo sola.')}
     else if(n>=5){cola.delete(x);saltados++}else{cola.set(x,n+1);await espera(3000)}}}
   activos.delete(x)}}
 await Promise.all(cfg.p==='piper'?[obrero()]:[obrero(),obrero()]);
 if(total&&!parar)decir(saltados?'Terminó, pero '+saltados+' parte(s) fallaron. Toca Guardar audio para reintentar.':'✓ Nota completa: se escucha sin internet');corriendo=false;if(cola.size)correr()}
/* lee TODO el texto visible y recuerda de qué letra de la pantalla sale cada letra del audio */
function bloques(els){const out=[];for(const el of els){const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n,act=null;
  while((n=w.nextNode())){let p=n.parentElement;if(p.closest('script,style,button,select,textarea,[hidden],.lzv')||!p.getClientRects().length)continue;
   while(p!==el&&getComputedStyle(p).display.startsWith('inline'))p=p.parentElement;
   if(!act||act.el!==p)out.push(act={el:p,raw:'',m:[]});for(let i=0;i<n.data.length;i++){act.raw+=n.data[i];act.m.push([n,i])}}}return out}
function trozos(els,max,porFrase){const out=[];let c=null;for(const bq of bloques(els)){
  const quita=new Uint8Array(bq.raw.length);for(const x of bq.raw.matchAll(/[⁰¹²³⁴⁵⁶⁷⁸⁹]|\[\d+(?:[,–-]\s*\d+)*\]|https?:\/\/\S+|www\.\S+/g))quita.fill(1,x.index,x.index+x[0].length);
  let s='',m=[];for(let i=0;i<bq.raw.length;i++){if(quita[i])continue;const ch=bq.raw[i];if(/\s/.test(ch)){if(s&&!s.endsWith(' ')){s+=' ';m.push(bq.m[i])}}else{s+=ch;m.push(bq.m[i])}}
  s=s.trimEnd();m.length=s.length;if(!s||/^(fuente( original)?s?\s*:|disponible en|recuperado de|referencias?\.?$|bibliograf[ií]a\.?$)/i.test(s))continue;
  if(!/[.!?:;,]$/.test(s))s+='.';
  for(const f of s.matchAll(/(?:^\d{1,2}[.)]\s+)?[\s\S]+?(?:[.!?;:]+(?=\s|$)|$)\s*/g))for(let j=0;j<f[0].length;j+=max){let tx=f[0].slice(j,j+max).trimEnd();if(!tx)continue;const ini=f.index+j;
   const titulo=/^H[1-5]$/.test(bq.el.tagName)&&j===0&&ini===0;if(!c||porFrase||c.t.length+tx.length+1>max||(titulo&&c.t.length>max*.6))out.push(c={els:[],t:'',fr:[]});else c.t+=c.ult===bq.el?' ':'\n';
   c.fr.push({a:c.t.length,tx,m:m.slice(ini,ini+tx.length)});c.t+=tx;c.ult=bq.el;if(!c.els.includes(bq.el))c.els.push(bq.el)}}
 return out}
/* ajusta el comienzo de cada frase a las pausas reales de la voz */
async function alinear(parte,blob){const buf=await blob.arrayBuffer(),rate=new DataView(buf).getUint32(28,true)/2,pcm=new Int16Array(buf,44,(buf.byteLength-44)>>1),paso=Math.round(rate*.02),e=[];
 for(let i=0;i+paso<=pcm.length;i+=paso){let s=0;for(let j=i;j<i+paso;j+=4)s+=Math.abs(pcm[j]);e.push(s/(paso/4))}
 const um=e.reduce((x,y)=>x+y,0)/(e.length||1)*.12,pausas=[],huecos=[];let ini=-1,voz0=0,voz1=e.length;
 for(let i=0;i<=e.length;i++){const callado=i<e.length&&e[i]<um;if(callado){if(ini<0)ini=i}else if(ini>=0){if(ini===0)voz0=i*.02;else if(i===e.length)voz1=ini;else{if(i-ini>=6)huecos.push([ini*.02,i*.02]);if(i-ini>=9)pausas.push(i*.02)}ini=-1}}
 const fin=voz1*.02,t=encajar(parte.fr.map(f=>f.tx),huecos,voz0,fin);return{t,huecos,fin:t[t.length-1]}}
/* reparte las frases en las pausas reales, mirando toda la parte a la vez (no acumula retraso) */
function encajar(frases,huecos,ini,fin){const n=frases.length,peso=frases.map(x=>(x.match(/[aeiouáéíóúü]+/gi)||[]).length+(x.match(/\d/g)||[]).length*2.2+2);
 const voz=h=>{let v=h-ini;for(const [a,b] of huecos)v-=Math.max(0,Math.min(b,h)-Math.max(a,ini));return v},total=peso.reduce((a,b)=>a+b,0),ritmo=voz(fin)/total;
 const c=huecos.filter(([a,b])=>b-a>=.14&&b>ini+.2&&b<fin-.2).map(([a,b])=>({t:b,v:voz(b),l:b-a})),m=c.length;
 if(n>1&&m>=n-1){const costo=(k,d,l)=>{const e=peso[k]*ritmo;return(d-e)*(d-e)/(e*.25+.3)-Math.min(l,.9)*4};
  let ant=c.map(x=>costo(0,x.v,x.l));const de=[];
  for(let k=1;k<n-1;k++){const act=new Array(m).fill(Infinity),p=new Array(m).fill(-1);for(let j=k;j<m;j++)for(let i=j-1;i>=k-1;i--){const d=c[j].v-c[i].v;if(d>peso[k]*ritmo*4+6)break;const x=ant[i]+costo(k,d,c[j].l);if(x<act[j]){act[j]=x;p[j]=i}}ant=act;de.push(p)}
  let mejor=-1,v=Infinity;for(let j=n-2;j<m;j++){const x=ant[j]+costo(n-1,voz(fin)-c[j].v,0);if(x<v){v=x;mejor=j}}
  if(mejor>=0){const out=[];for(let k=n-2,j=mejor;k>=0;k--){out[k]=c[j].t;if(k)j=de[k-1][j]}return[ini,...out,fin]}}
 const out=[ini];let ac=0;for(let k=1;k<n;k++){ac+=peso[k-1];out.push(ini+(fin-ini)*ac/total)}out.push(fin);return out}
/* palabra actual: descuenta los silencios y da más tiempo a las palabras largas y a las cifras */
function letraEn(f,ini,fin,s,huecos){const voz=h=>{let v=Math.max(0,h-ini);for(const [a,b] of huecos)v-=Math.max(0,Math.min(b,h)-Math.max(a,ini));return v};
 const frac=Math.min(.999,Math.max(0,voz(s)/(voz(fin)||1))),w=[...f.tx.matchAll(/\S+/g)],peso=w.map(x=>Math.max(1,(x[0].match(/[aeiouáéíóúü]+/gi)||[]).length+(x[0].match(/\d/g)||[]).length*2.2+(/[,;:.]$/.test(x[0])?.6:0)));
 let meta=frac*peso.reduce((a,b)=>a+b,0);for(let i=0;i<w.length;i++){if(meta<peso[i])return w[i];meta-=peso[i]}return w[w.length-1]}
const rango_=(m,i,j)=>{const r=document.createRange();r.setStart(m[i][0],m[i][1]);r.setEnd(m[j][0],m[j][1]+1);return r};
let cerrarAct=null;
const mmss=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
async function abrir(root,id,els){await cargar();if(cerrarAct)cerrarAct();
 const a=new Audio(),bar=document.createElement('div');let lista=[],dur=[],i=0,gen=0,url='',fin=0,vivo=true,acabo=false,listo=false,arrastra=false,quiere=false;
 bar.className='lzv';
 const sel=(k,o)=>'<select data-k="'+k+'">'+o.map(x=>'<option value="'+x[0]+'">'+x[1]+'</option>').join('')+'</select>';
 const bt=(c,n,x)=>'<button data-a="'+c+'" aria-label="'+n+'" title="'+n+'">'+x+'</button>';
 const ic=d=>'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" style="pointer-events:none;vertical-align:middle"><path d="'+d+'"/></svg>';
 const PLAY=ic('M8 5v14l11-7z'),PAUSA=ic('M6 5h4v14H6zM14 5h4v14h-4z');
 bar.innerHTML='<style>::highlight(lzs){background-color:rgba(233,170,0,.28)}::highlight(lzw){background-color:#e9aa00;color:#06141B}.lzv{position:fixed;left:0;right:0;bottom:0;z-index:50;background:#11212D;color:#fff;border-top:1px solid #253745;border-radius:18px 18px 0 0;padding:8px 14px calc(8px + env(safe-area-inset-bottom,0px));max-width:640px;margin:0 auto}'+
 '.lzv .t{display:flex;align-items:center;gap:8px;font-size:11px;font-variant-numeric:tabular-nums}.lzv input{flex:1;min-width:0;margin:0!important;height:22px;accent-color:#CCD0CF}'+
 '.lzv .f{display:flex;align-items:center;justify-content:space-between}.lzv .f button{all:unset!important;box-sizing:border-box!important;cursor:pointer;width:44px!important;height:44px!important;border-radius:22px!important;text-align:center!important;line-height:44px!important;font-size:13px!important;font-weight:600!important}.lzv .f button:active{background:#ffffff22!important}'+
 '.lzv .f [data-a=play]{width:52px!important;height:52px!important;line-height:50px!important;border-radius:26px!important;background:#CCD0CF!important;color:#06141B!important}.lzv small{display:block;font-size:11px;line-height:1.3;text-align:center;opacity:.75}.lzv small:empty{display:none}'+
 '.lzv .m{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:2px 0 8px}.lzv .m[hidden]{display:none}.lzv select,.lzv .m button{all:revert;width:100%!important;min-width:0!important;height:36px!important;margin:0!important;padding:0 8px!important;font-size:13px;background:#253745;color:#fff;border:0;border-radius:10px}</style>'+
 '<div class="m" hidden>'+sel('p',[['gem','Gemini'],['piper','Piper (sin límite)']])+sel('v',[['Kore','Mujer 1'],['Aoede','Mujer 2'],['Charon','Hombre 1'],['Puck','Hombre 2']])+sel('r',[[.75,'0.75×'],[.95,'0.95×'],[1,'1×'],[1.05,'1.05×'],[1.25,'1.25×'],[1.5,'1.5×']])+sel('s',[[0,'Temporizador: no'],[10,'10 min'],[20,'20 min'],[30,'30 min'],[60,'60 min']])+
 sel('o',[[0,'Resaltado: normal'],[.3,'Adelantar 0,3 s'],[.6,'Adelantar 0,6 s'],[1,'Adelantar 1 s'],[-.3,'Atrasar 0,3 s'],[-.6,'Atrasar 0,6 s']])+
 '<button data-a="todo">Guardar audio</button><button data-a="clave">Clave de Gemini</button></div>'+
 '<small></small><small id="car"></small><div class="t"><span id="ya">0:00</span><input type="range" min="0" value="0" step="1" aria-label="Posición"><span id="tot">0:00</span></div>'+
 '<div class="f">'+bt('inicio','Volver al inicio',ic('M6 5h2v14H6zM19 5v14l-10-7z'))+bt('atras','Retroceder 10 segundos','−10')+bt('play','Reproducir o pausar',PLAY)+bt('adel','Adelantar 10 segundos','+10')+bt('mas','Opciones','⚙\uFE0E')+bt('x','Cerrar','✕')+'</div>';
 root.append(bar);const $=s=>bar.querySelector(s),info=m=>$('small').textContent=m,bp=$('[data-a=play]'),rango=$('input');
 const antes=root.style.paddingBottom;root.style.paddingBottom='170px';
 cfg.o=cfg.o||0;['p','v','r','o'].forEach(k=>$('[data-k='+k+']').value=cfg[k]);
 const suma=n=>dur.slice(0,n).reduce((s,x)=>s+x,0);
 const pintar=()=>{const ya=suma(i)+(a.src&&listo?a.currentTime:0),tot=suma(dur.length);rango.max=Math.round(tot);if(!arrastra){rango.value=Math.round(ya);$('#ya').textContent=mmss(ya)}$('#tot').textContent=mmss(tot)};
 /* una sola línea de tiempo: duración real de lo guardado, estimada en lo que falta */
 async function armar(){const l=lista=trozos(els,cfg.p==='gem'?3500:400,cfg.p==='piper');dur=l.map(x=>x.t.length/15);pintar();
  for(let n=0;n<l.length&&FS()&&l===lista;n++)try{const s=await FS().stat(arch(hash(cfg.p+cfg.v+l[n].t)));dur[n]=(s.size-44)/(cfg.p==='piper'?44100:48000)}catch(e){}if(l===lista)pintar()}
 await armar();
 const g=cfg.pos[id];if(g&&g.p===cfg.p+'2'&&lista[g.i]){i=g.i;pintar()}
 /* si la parte que toca ya está guardada, se deja lista antes de tocar ▶ (no gasta cupo) */
 if(lista[i]){const t=lista[i].t;guardado(hash(cfg.p+cfg.v+t)).then(si=>{if(si&&vivo)audioDe(t).catch(()=>{})})}
 const HL=window.CSS&&CSS.highlights&&window.Highlight;let tiempos=null,cual=-1,raf=0;
 const marca=()=>{if(HL){CSS.highlights.delete('lzs');CSS.highlights.delete('lzw')}lista.forEach(x=>x.els.forEach(e=>e.style.background=''));cual=-1};
 const seguir=()=>{const p=lista[i];if(!listo||!tiempos||!p)return;const s=a.currentTime+.08+(+cfg.o||0),T=tiempos.t;let k=0;while(k<p.fr.length-1&&s>=T[k+1])k++;const f=p.fr[k];
  try{if(k!==cual){cual=k;const r=rango_(f.m,0,f.m.length-1);if(HL)CSS.highlights.set('lzs',new Highlight(r));else{p.els.forEach(e=>e.style.background='');f.m[0][0].parentElement.style.background='rgba(233,170,0,.3)'}
    const q=r.getBoundingClientRect();if(q.top<innerHeight*.2||q.bottom>innerHeight*.65)f.m[0][0].parentElement.scrollIntoView({block:'center',behavior:'smooth'})}
   if(HL){const w=letraEn(f,T[k],T[k+1],s,tiempos.huecos);if(w)CSS.highlights.set('lzw',new Highlight(rango_(f.m,w.index,w.index+w[0].length-1)))}}catch(e){}};
 const bucle=()=>{seguir();raf=vivo&&!a.paused?requestAnimationFrame(bucle):0};
 const recordar=()=>{if(listo&&!acabo){cfg.pos[id]={p:cfg.p+'2',i,t:a.currentTime};guardar()}};
 const parar=()=>{gen++;quiere=false;listo=false;a.pause();a.removeAttribute('src');bp.innerHTML=PLAY};
 async function poner(n,t,auto){const m=++gen;listo=false;acabo=false;quiere=auto;a.pause();i=n;pintar();info('Abriendo…');
  try{if(!await guardado(hash(cfg.p+cfg.v+lista[n].t))&&m===gen)info(cfg.p==='gem'?'Creando la voz con Gemini… solo la primera vez':'Creando la voz… solo la primera vez');
   if(m!==gen)return;const b=await audioDe(lista[n].t);if(m!==gen||!vivo)return;if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(b);
   await new Promise((ok,no)=>{a.onloadedmetadata=ok;a.onerror=()=>no(new Error('No se pudo abrir el audio'));a.src=url});if(m!==gen)return;
   if(isFinite(a.duration))dur[n]=a.duration;a.currentTime=Math.max(0,Math.min(t<0?a.duration+t:t,a.duration-.1));a.playbackRate=+cfg.r;marca();tiempos=null;listo=true;info('');pintar();
   /* suena primero; el resaltado se calcula mientras tanto */
   alinear(lista[n],b).then(x=>{if(m===gen){tiempos=x;seguir()}}).catch(()=>{});
   if(quiere)await a.play();if(m!==gen)return;for(const x of lista.slice(n+1,n+(cfg.p==='piper'?4:2)))audioDe(x.t).catch(()=>{})}catch(e){if(m!==gen)return;info(e.message);bp.innerHTML=PLAY;if(e.status===429){info('Sin cupo en Gemini. Reintento en 1 minuto.');setTimeout(()=>{if(m===gen&&vivo)poner(n,t,auto)},65000)}}}
 const irA=(seg,auto)=>{let n=0;while(n<dur.length-1&&seg>=dur[n]){seg-=dur[n];n++}
  if(n===i&&listo){acabo=false;a.currentTime=Math.min(seg,a.duration-.1);if(auto)a.play();pintar()}else poner(n,seg,auto)};
 a.onplay=()=>{bp.innerHTML=PAUSA;if(!raf)bucle()};a.onseeked=seguir;a.onpause=()=>{bp.innerHTML=PLAY;recordar()};
 a.ontimeupdate=()=>{pintar();if(fin&&Date.now()>fin){fin=0;$('[data-k=s]').value=0;quiere=false;a.pause()}};
 a.onended=()=>{if(lista[i+1])poner(i+1,0,true);else{acabo=true;delete cfg.pos[id];guardar();bp.innerHTML=PLAY;info('Fin de la nota')}};
 const cerrar=()=>{if(!vivo)return;recordar();vivo=false;parar();cancelAnimationFrame(raf);marca();lista.forEach(x=>x.els.forEach(e=>e.style.background=''));root.style.paddingBottom=antes;bar.remove();obs.disconnect();if(url)URL.revokeObjectURL(url);cerrarAct=null};
 const obs=new MutationObserver(()=>{if(!bar.isConnected||root.hidden||!lista[0]?.els[0].isConnected)cerrar()});obs.observe(root,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});cerrarAct=cerrar;
 ver=m=>{if(vivo)$('#car').textContent=/^✓/.test(m)?'✓ Audio guardado':m};if(corriendo)ver(aviso);
 rango.oninput=()=>{arrastra=true;$('#ya').textContent=mmss(+rango.value)};
 bar.onchange=e=>{if(e.target===rango){arrastra=false;if(lista.length)irA(+rango.value,quiere&&!acabo);return}const k=e.target.dataset.k,v=e.target.value;if(k==='s'){fin=v>0?Date.now()+v*6e4:0;return}
  if(k==='o'){cfg.o=+v;cual=-1;seguir()}else if(k==='r'){cfg.r=+v;a.playbackRate=+v}else{parar();cola.clear();cfg[k]=v;i=0;armar();marca()}guardar()};
 bar.onclick=e=>{const c=e.target.dataset.a;if(!c)return;
  if(c==='x')return cerrar();
  if(c==='mas'){const m=$('.m');m.hidden=!m.hidden;return}
  if(c==='clave'){if(cfg.p==='piper')return info('Piper no necesita clave');const k=prompt('Pega tu clave de Gemini (AI Studio):',cfg.keys[cfg.p]||'');if(k!==null){cfg.keys[cfg.p]=k.trim();guardar();info('Clave guardada en este equipo')}return}
  if(!lista.length)return info('La nota no tiene texto');
  if(c==='todo')return encolar(lista);
  if(c==='inicio')return irA(0,true);
  if(c==='play'){if(acabo)return irA(0,true);if(listo){quiere=a.paused;return a.paused?a.play():a.pause()}const p=cfg.pos[id];return poner(i,p&&p.i===i&&p.t||0,true)}
  const ya=suma(i)+(listo?a.currentTime:0);irA(Math.max(0,Math.min(ya+(c==='adel'?10:-10),suma(dur.length)-1)),quiere)};
}
return{abrir}})();

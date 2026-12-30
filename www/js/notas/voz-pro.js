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
const bytes=b=>Uint8Array.from(atob(b),c=>c.charCodeAt(0));
function wav(u){if(String.fromCharCode(...u.slice(0,4))==='RIFF')return new Blob([u],{type:'audio/wav'});
 const h=new DataView(new ArrayBuffer(44)),w=(o,s)=>[...s].forEach((c,i)=>h.setUint8(o+i,c.charCodeAt(0)));
 w(0,'RIFF');h.setUint32(4,36+u.length,true);w(8,'WAVEfmt ');h.setUint32(16,16,true);h.setUint16(20,1,true);h.setUint16(22,1,true);h.setUint32(24,24000,true);h.setUint32(28,48000,true);h.setUint16(32,2,true);h.setUint16(34,16,true);w(36,'data');h.setUint32(40,u.length,true);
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
async function leer(k){if(FS())try{return wav(bytes((await FS().readFile(arch(k))).data))}catch(e){}return null}
async function grabar(k,b){if(FS())try{await FS().writeFile({...arch(k),data:await aB64(b),recursive:true});return true}catch(e){decir('No se pudo guardar en el teléfono: revisa el espacio libre.')}return false}
function audioDe(t){const key=hash(cfg.p+cfg.v+t);if(!enCurso.has(key))enCurso.set(key,(async()=>{let b=await leer(key);if(b)return b;
 b=await idb('readonly',s=>s.get(key)).catch(()=>null);const nuevo=!b;if(nuevo)b=await pedir(t);
 if(!await grabar(key,b)&&nuevo)await idb('readwrite',s=>s.put(b,key)).catch(()=>{});return b})().finally(()=>enCurso.delete(key)));return enCurso.get(key)}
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
function trozos(els,max){const hojas=[];els.forEach(e=>{const h=e.querySelectorAll('p,li,h1,h2,h3,h4,h5,tr,pre,blockquote');(h.length?[...h].filter(x=>!x.querySelector('p,li,tr')):[e]).forEach(x=>hojas.push(x))});
 const out=[];let c=null;for(const el of hojas){let t=el.textContent.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]|\[\d+(?:[,–-]\s*\d+)*\]|https?:\/\/\S+|www\.\S+/g,'').replace(/\s+/g,' ').trim();if(!t||/^(fuente( original)?s?\s*:|disponible en|recuperado de|referencias?\.?$|bibliograf[ií]a\.?$)/i.test(t))continue;if(!/[.!?:;,]$/.test(t))t+='.';
  const partes=t.length>max?t.match(new RegExp('[\\s\\S]{1,'+max+'}(\\s|$)|\\S{'+max+'}','g')):[t];
  for(const s of partes){if(!c||c.t.length+s.length>max||(/^H[1-5]$/.test(el.tagName)&&c.t.length>max*.6))out.push(c={els:[el],t:s.trim()});else{c.t+='\n'+s.trim();c.els.push(el)}}}
 return out}
let cerrarAct=null;
async function abrir(root,id,els){await cargar();if(cerrarAct)cerrarAct();
 const a=new Audio(),bar=document.createElement('div');let lista=[],i=0,gen=0,url='',fin=0,vivo=true;
 bar.className='lzv';
 const sel=(k,o)=>'<select data-k="'+k+'">'+o.map(x=>'<option value="'+x[0]+'">'+x[1]+'</option>').join('')+'</select>';
 bar.innerHTML='<style>.lzv{position:sticky;bottom:8px;z-index:5;background:#11212DF2;color:#fff;border:1px solid #253745;border-radius:22px;padding:6px 8px;box-shadow:0 6px 20px #0007}'+
 '.lzv .f{display:flex;align-items:center;justify-content:space-between;gap:6px}.lzv .f button{all:unset!important;box-sizing:border-box!important;display:block!important;cursor:pointer;width:44px!important;height:44px!important;min-width:0!important;line-height:44px!important;border-radius:22px!important;text-align:center!important;font-size:15px!important;flex:none}.lzv .f button:active{background:#ffffff22!important}'+
 '.lzv .f [data-a=play]{width:52px!important;height:52px!important;line-height:52px!important;border-radius:26px!important;background:#CCD0CF!important;color:#06141B!important;font-size:20px!important}.lzv .i{padding:0 6px 4px;text-align:center}.lzv small{display:block;font-size:11px;line-height:1.3}.lzv #car{opacity:.65}'+
 '.lzv .m{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:4px 2px 8px}.lzv .m[hidden]{display:none}.lzv select,.lzv .m button{all:revert;width:100%!important;min-width:0!important;height:36px!important;margin:0!important;padding:0 8px!important;font-size:13px;background:#253745;color:#fff;border:0;border-radius:10px}</style>'+
 '<div class="m" hidden>'+sel('p',[['gem','Gemini'],['piper','Piper (sin límite)']])+sel('v',[['Kore','Mujer 1'],['Aoede','Mujer 2'],['Charon','Hombre 1'],['Puck','Hombre 2']])+sel('r',[[.75,'0.75×'],[.95,'0.95×'],[1,'1×'],[1.05,'1.05×'],[1.25,'1.25×'],[1.5,'1.5×']])+sel('s',[[0,'Temporizador: no'],[10,'10 min'],[20,'20 min'],[30,'30 min'],[60,'60 min']])+
 '<button data-a="todo">Guardar audio</button><button data-a="clave">Clave de Gemini</button></div>'+
 '<div class="i"><small></small><small id="car"></small></div><div class="f"><button data-a="play" aria-label="Reproducir">▶\uFE0E</button><button data-a="atras" aria-label="Retroceder 10 segundos">−10</button><button data-a="adel" aria-label="Adelantar 10 segundos">+10</button><button data-a="mas" aria-label="Opciones">⚙\uFE0E</button><button data-a="x" aria-label="Cerrar">✕</button></div>';
 root.append(bar);const $=s=>bar.querySelector(s),info=m=>$('small').textContent=m,bp=$('[data-a=play]');
 ['p','v','r'].forEach(k=>$('[data-k='+k+']').value=cfg[k]);
 const armar=()=>{lista=trozos(els,cfg.p==='gem'?3500:400)};armar();
 const g=cfg.pos[id];if(g&&g.p===cfg.p+'2'&&lista[g.i]){i=g.i;info('Continúa donde quedaste')}
 const marca=()=>{lista.forEach(x=>x.els.forEach(e=>e.style.background=''));if(a.src&&lista[i])lista[i].els.forEach(e=>e.style.background='rgba(233,170,0,.22)')};
 const recordar=()=>{if(a.src){cfg.pos[id]={p:cfg.p+'2',i,t:a.currentTime};guardar()}};
 async function poner(n,t,auto){const m=++gen;a.pause();i=n;info('Preparando '+(n+1)+' de '+lista.length+'…');
  try{const b=await audioDe(lista[n].t);if(m!==gen||!vivo)return;if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(b);a.src=url;
   await new Promise((ok,no)=>{a.onloadedmetadata=ok;a.onerror=()=>no(new Error('No se pudo abrir el audio'))});if(m!==gen)return;
   a.currentTime=t<0?Math.max(0,a.duration+t):Math.min(t,a.duration);a.playbackRate=+cfg.r;marca();lista[n].els[0].scrollIntoView({block:'center',behavior:'smooth'});info((n+1)+' de '+lista.length);
   if(auto)await a.play();todo()}catch(e){if(m!==gen)return;info(e.message);if(e.status===429){info('Sin cupo en Gemini. Reintento en 1 minuto.');setTimeout(()=>{if(m===gen&&vivo)poner(n,t,auto)},65000)}}}
 const todo=()=>encolar(lista);ver=m=>{if(vivo)$('#car').textContent=m};if(corriendo)ver(aviso);
 a.onplay=()=>bp.textContent='⏸\uFE0E';a.onpause=()=>{bp.textContent='▶\uFE0E';recordar()};
 a.ontimeupdate=()=>{if(fin&&Date.now()>fin){fin=0;$('[data-k=s]').value=0;a.pause()}};
 a.onended=()=>{if(lista[i+1])poner(i+1,0,true);else{delete cfg.pos[id];guardar();info('Fin de la nota')}};
 const cerrar=()=>{if(!vivo)return;a.pause();recordar();vivo=false;gen++;lista.forEach(x=>x.els.forEach(e=>e.style.background=''));bar.remove();obs.disconnect();if(url)URL.revokeObjectURL(url);cerrarAct=null};
 const obs=new MutationObserver(()=>{if(!bar.isConnected||root.hidden)cerrar()});obs.observe(root,{childList:true,attributes:true});cerrarAct=cerrar;
 bar.onchange=e=>{const k=e.target.dataset.k,v=e.target.value;if(k==='s'){fin=v>0?Date.now()+v*6e4:0;return}
  if(k==='r'){cfg.r=+v;a.playbackRate=+v}else{a.pause();gen++;cola.clear();cfg[k]=v;a.removeAttribute('src');bp.textContent='▶\uFE0E';armar();i=Math.min(i,lista.length-1);marca()}guardar()};
 bar.onclick=async e=>{const c=e.target.dataset.a;if(!c)return;
  if(c==='x')return cerrar();
  if(c==='mas'){const m=$('.m');m.hidden=!m.hidden;return}
  if(c==='clave'){if(cfg.p==='piper')return info('Piper no necesita clave');const k=prompt('Pega tu clave de '+'Gemini (AI Studio)'+':',cfg.keys[cfg.p]||'');if(k!==null){cfg.keys[cfg.p]=k.trim();guardar();info('Clave guardada en este equipo')}return}
  if(!lista.length)return info('La nota no tiene texto');
  if(c==='play'){if(!a.src)return poner(i,(cfg.pos[id]&&cfg.pos[id].i===i&&cfg.pos[id].t)||0,true);return a.paused?a.play():a.pause()}
  if(c==='todo')return todo();
  if(!a.src)return;const s=c==='adel'?10:-10,t=a.currentTime+s;
  if(t>a.duration&&lista[i+1])poner(i+1,0,!a.paused);else if(t<0&&i>0)poner(i-1,t,!a.paused);else a.currentTime=Math.max(0,Math.min(t,a.duration))};
}
return{abrir}})();

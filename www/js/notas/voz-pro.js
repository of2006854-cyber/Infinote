/* Voz pro para notas: Google Chirp 3 HD y Gemini TTS, con pausa, reanudar y audio guardado */
window.LZVOZ=(()=>{
const FS=()=>window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.Filesystem,F={path:'voz-pro.json',directory:'DATA',encoding:'utf8'},LIM=900000;
let cfg={p:'chirp',v:'Kore',r:1,keys:{},pos:{},mes:'',n:0},leido=null;
const cargar=()=>leido||(leido=(async()=>{try{Object.assign(cfg,JSON.parse((await FS().readFile(F)).data))}catch(e){}})());
let q=Promise.resolve();const guardar=()=>{if(FS())q=q.then(()=>FS().writeFile({...F,data:JSON.stringify(cfg)})).catch(()=>{})};
const db=()=>new Promise((ok,no)=>{const r=indexedDB.open('lzvoz',1);r.onupgradeneeded=()=>r.result.createObjectStore('a');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
async function idb(mode,fn){const d=await db();return new Promise((ok,no)=>{const t=d.transaction('a',mode),r=fn(t.objectStore('a'));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)})}
const hash=s=>{let a=5381,b=52711;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=(a*33^c)>>>0;b=(b*31+c)>>>0}return a.toString(36)+b.toString(36)+s.length};
const bytes=b=>Uint8Array.from(atob(b),c=>c.charCodeAt(0));
function wav(u){if(String.fromCharCode(...u.slice(0,4))==='RIFF')return new Blob([u],{type:'audio/wav'});
 const h=new DataView(new ArrayBuffer(44)),w=(o,s)=>[...s].forEach((c,i)=>h.setUint8(o+i,c.charCodeAt(0)));
 w(0,'RIFF');h.setUint32(4,36+u.length,true);w(8,'WAVEfmt ');h.setUint32(16,16,true);h.setUint16(20,1,true);h.setUint16(22,1,true);h.setUint32(24,24000,true);h.setUint32(28,48000,true);h.setUint16(32,2,true);h.setUint16(34,16,true);w(36,'data');h.setUint32(40,u.length,true);
 return new Blob([h,u],{type:'audio/wav'})}
async function post(url,body,head){const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json',...head},body:JSON.stringify(body)});const j=await r.json().catch(()=>({}));
 if(!r.ok){const e=new Error(r.status===429?'Límite de Google: '+((j.error&&j.error.message)||'').slice(0,220):'Google '+r.status+': '+((j.error&&j.error.message)||''));e.status=r.status;throw e}return j}
async function pedir(texto){const p=cfg.p,k=cfg.keys[p];if(!k)throw new Error('Falta la clave. Toca 🔑.');
 if(p==='chirp'){const m=new Date().toISOString().slice(0,7);if(cfg.mes!==m){cfg.mes=m;cfg.n=0}
  if(cfg.n+texto.length>LIM)throw new Error('Freno de seguridad: ya generaste 900.000 caracteres este mes en este equipo.');
  const j=await post('https://texttospeech.googleapis.com/v1/text:synthesize',{input:{text:texto},voice:{languageCode:'es-US',name:'es-US-Chirp3-HD-'+cfg.v},audioConfig:{audioEncoding:'MP3'}},{'X-Goog-Api-Key':k});
  cfg.n+=texto.length;guardar();return new Blob([bytes(j.audioContent)],{type:'audio/mpeg'})}
 let fallo,lim;for(const [mod,voz] of [['gemini-3.8-flash-tts',{voice:cfg.v}],['gemini-3.8-flash-lite-tts',{voice:cfg.v}],['gemini-3.1-flash-tts-preview',{prebuiltVoiceConfig:{voiceName:cfg.v}}],['gemini-2.5-flash-preview-tts',{prebuiltVoiceConfig:{voiceName:cfg.v}}]]){
  try{const j=await post('https://generativelanguage.googleapis.com/v1beta/models/'+mod+':generateContent',{contents:[{parts:[{text:texto}]}],generationConfig:{responseModalities:['AUDIO'],speechConfig:{voiceConfig:voz}}},{'x-goog-api-key':k});
   return wav(bytes(j.candidates[0].content.parts[0].inlineData.data))}catch(e){fallo=e;if(e.status!==404&&e.status!==400&&e.status!==429)break;if(e.status!==429&&lim)fallo=lim;else if(e.status===429)lim=e}}
 throw fallo}
const enCurso=new Map();
function audioDe(t){const key=hash(cfg.p+cfg.v+t);if(!enCurso.has(key))enCurso.set(key,(async()=>{let b=await idb('readonly',s=>s.get(key)).catch(()=>null);if(!b){b=await pedir(t);await idb('readwrite',s=>s.put(b,key)).catch(()=>{})}return b})().finally(()=>enCurso.delete(key)));return enCurso.get(key)}
function trozos(els,max){const hojas=[];els.forEach(e=>{const h=e.querySelectorAll('p,li,h1,h2,h3,h4,h5,tr,pre,blockquote');(h.length?[...h].filter(x=>!x.querySelector('p,li,tr')):[e]).forEach(x=>hojas.push(x))});
 const out=[];for(const el of hojas){const t=el.textContent.replace(/\s+/g,' ').trim();if(!t)continue;
  const partes=t.length>max?t.match(new RegExp('[\\s\\S]{1,'+max+'}(\\s|$)|\\S{'+max+'}','g')):[t];partes.forEach(s=>out.push({el,t:s.trim()}))}
 return out}
let cerrarAct=null;
async function abrir(root,id,els){await cargar();if(cerrarAct)cerrarAct();
 const a=new Audio(),bar=document.createElement('div');let lista=[],i=0,gen=0,url='',fin=0,vivo=true;
 bar.style.cssText='position:sticky;bottom:0;background:#11212D;color:#fff;padding:10px;border-radius:14px;display:flex;flex-wrap:wrap;gap:6px;justify-content:center;z-index:5';
 const sel=(k,o)=>'<select data-k="'+k+'">'+o.map(x=>'<option value="'+x[0]+'">'+x[1]+'</option>').join('')+'</select>';
 bar.innerHTML=sel('p',[['chirp','Chirp 3 HD'],['gem','Gemini']])+sel('v',[['Kore','Mujer 1'],['Aoede','Mujer 2'],['Charon','Hombre 1'],['Puck','Hombre 2']])+sel('r',[[.75,'0.75×'],[.95,'0.95×'],[1,'1×'],[1.05,'1.05×'],[1.25,'1.25×'],[1.5,'1.5×']])+sel('s',[[0,'⏲ no'],[10,'10 min'],[20,'20 min'],[30,'30 min'],[60,'60 min']])+
 '<button data-a="atras">−10 s</button><button data-a="play">▶ Reproducir</button><button data-a="adel">+10 s</button><button data-a="todo">⬇ Guardar</button><button data-a="clave">🔑</button><button data-a="x">✕</button><small style="width:100%;text-align:center"></small>';
 root.append(bar);const $=s=>bar.querySelector(s),info=m=>$('small').textContent=m,bp=$('[data-a=play]');
 ['p','v','r'].forEach(k=>$('[data-k='+k+']').value=cfg[k]);
 const armar=()=>{lista=trozos(els,cfg.p==='gem'?3500:900)};armar();
 const g=cfg.pos[id];if(g&&g.p===cfg.p&&lista[g.i]){i=g.i;info('Continúa donde quedaste')}
 const marca=()=>lista.forEach((x,n)=>x.el.style.background=n===i&&a.src?'rgba(233,170,0,.22)':'');
 const recordar=()=>{if(a.src){cfg.pos[id]={p:cfg.p,i,t:a.currentTime};guardar()}};
 async function poner(n,t,auto){const m=++gen;a.pause();i=n;info('Preparando '+(n+1)+' de '+lista.length+'…');
  try{const b=await audioDe(lista[n].t);if(m!==gen||!vivo)return;if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(b);a.src=url;
   await new Promise((ok,no)=>{a.onloadedmetadata=ok;a.onerror=()=>no(new Error('No se pudo abrir el audio'))});if(m!==gen)return;
   a.currentTime=t<0?Math.max(0,a.duration+t):Math.min(t,a.duration);a.playbackRate=+cfg.r;marca();lista[n].el.scrollIntoView({block:'center',behavior:'smooth'});info((n+1)+' de '+lista.length);
   if(auto)await a.play();if(cfg.p!=='gem'&&lista[n+1])audioDe(lista[n+1].t).catch(()=>{})}catch(e){if(m===gen)info(e.message)}}
 a.onplay=()=>bp.textContent='⏸ Pausa';a.onpause=()=>{bp.textContent='▶ Reanudar';recordar()};
 a.ontimeupdate=()=>{if(fin&&Date.now()>fin){fin=0;$('[data-k=s]').value=0;a.pause()}};
 a.onended=()=>{if(lista[i+1])poner(i+1,0,true);else{delete cfg.pos[id];guardar();info('Fin de la nota')}};
 const cerrar=()=>{if(!vivo)return;a.pause();recordar();vivo=false;gen++;lista.forEach(x=>x.el.style.background='');bar.remove();obs.disconnect();if(url)URL.revokeObjectURL(url);cerrarAct=null};
 const obs=new MutationObserver(()=>{if(!bar.isConnected||root.hidden)cerrar()});obs.observe(root,{childList:true,attributes:true});cerrarAct=cerrar;
 bar.onchange=e=>{const k=e.target.dataset.k,v=e.target.value;if(k==='s'){fin=v>0?Date.now()+v*6e4:0;return}
  if(k==='r'){cfg.r=+v;a.playbackRate=+v}else{a.pause();gen++;cfg[k]=v;a.removeAttribute('src');bp.textContent='▶ Reproducir';armar();i=Math.min(i,lista.length-1);marca()}guardar()};
 bar.onclick=async e=>{const c=e.target.dataset.a;if(!c)return;
  if(c==='x')return cerrar();
  if(c==='clave'){const k=prompt('Pega tu clave de '+(cfg.p==='gem'?'Gemini (AI Studio)':'Google Cloud Text-to-Speech')+':',cfg.keys[cfg.p]||'');if(k!==null){cfg.keys[cfg.p]=k.trim();guardar();info('Clave guardada en este equipo')}return}
  if(!lista.length)return info('La nota no tiene texto');
  if(c==='play'){if(!a.src)return poner(i,(cfg.pos[id]&&cfg.pos[id].i===i&&cfg.pos[id].t)||0,true);return a.paused?a.play():a.pause()}
  if(c==='todo'){try{for(let n=0;n<lista.length&&vivo;n++){info('Guardando '+(n+1)+' de '+lista.length);await audioDe(lista[n].t)}info('Nota guardada: se escucha sin internet')}catch(x){info(x.message)}return}
  if(!a.src)return;const s=c==='adel'?10:-10,t=a.currentTime+s;
  if(t>a.duration&&lista[i+1])poner(i+1,0,!a.paused);else if(t<0&&i>0)poner(i-1,t,!a.paused);else a.currentTime=Math.max(0,Math.min(t,a.duration))};
}
return{abrir}})();

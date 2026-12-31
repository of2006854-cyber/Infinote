
/* ===== Sincronización con Google Drive (carpeta oculta de la app: appDataFolder) =====
   Qué sincroniza: notas (con imágenes, audio, HTML y diapositivas), carpetas y papelera,
   tarjetas didácticas (mazos, progreso de repaso, historial, Leitner, metas), exámenes con su avance.
   - Inicio de sesión: OAuth con PKCE en el navegador del sistema (plugins @capacitor/browser y @capacitor/app)
   - Alcance único: drive.appdata (solo ve los archivos que crea esta app; no toca el resto de tu Drive)
   - Tiempo real: sube ~4 s después de cambiar algo (15 s si estás estudiando) y pregunta a Drive cada 15 s
     con la lista de cambios (una petición pequeña). Al volver a la app sincroniza al instante.
   - Si cambias lo mismo en dos aparatos, se fusiona: nunca se pierde una nota, una tarjeta ni un repaso. */
(function(){
'use strict';
const CFG0=window.LIENZO_CONFIG||{};
const CLIENT_ID_DEFAULT=CFG0.clientId||'';
const APP_ID=CFG0.appId||'com.lienzo.app';
const SCOPE='https://www.googleapis.com/auth/drive.appdata';
const API='https://www.googleapis.com/drive/v3',UP='https://www.googleapis.com/upload/drive/v3',TOK='https://oauth2.googleapis.com/token';
const LS='lienzo-drv',LSC='lienzo-drv-cid',LST='lienzo-drv-tok';
const $$=id=>document.getElementById(id);
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d}catch(e){return d}};
const S=Object.assign({on:0,n:{},sh:null,rh:null,kn:[],kf:[],gone:{},last:0,email:'',err:''},jget(LS,{}));
S.st=Object.assign({d:{},x:{},g:{},m:null,lt:null,sl:null},S.st||{});
const DEV=((navigator.userAgent.match(/Android [^;]+; ([^;)]+?)(?: Build|;|\))/)||[])[1]||'Equipo')+' '+(localStorage.getItem('lienzo-dev')||(()=>{const v=Math.random().toString(36).slice(2,5);localStorage.setItem('lienzo-dev',v);return v})());
const persist=()=>{try{const n={};for(const k in S.n||{}){const{b,pb,...r}=S.n[k];n[k]=r}localStorage.setItem(LS,JSON.stringify({...S,n}))}catch(e){}saveDisk()};
/* copia de la conexión en un archivo privado de la app: sigue ahí aunque el almacenamiento web se pierda al cerrar */
const FSP=()=>window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.Filesystem,DISK={path:'drive-sesion.json',directory:'DATA',encoding:'utf8'};
let diskReady=false,diskQ=Promise.resolve();
function saveDisk(){if(!diskReady||!FSP())return;diskQ=diskQ.then(()=>{const n={};for(const k in S.n||{}){const{b,pb,...r}=S.n[k];n[k]=r}return FSP().writeFile(Object.assign({data:JSON.stringify({s:{...S,n},t:tokGet()})},DISK))}).catch(e=>console.warn('drive/disco',e))}
const cid=()=>CLIENT_ID_DEFAULT||localStorage.getItem(LSC)||'';
const redir=()=>CFG0.redirect==='client'?'com.googleusercontent.apps.'+cid().replace('.apps.googleusercontent.com','')+':/oauth2redirect':APP_ID+':/oauth2redirect';
const tell=t=>{try{toast(t)}catch(e){}};
const ST=()=>window.LienzoStudySync;
const cyrb=s=>{let h1=0xdeadbeef,h2=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);h1=Math.imul(h1^c,2654435761);h2=Math.imul(h2^c,1597334677)}
 h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);
 return (4294967296*(2097151&h2)+(h1>>>0)).toString(36)+'.'+s.length.toString(36)};
const b64u=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const rnd=n=>b64u(crypto.getRandomValues(new Uint8Array(n)));
const canon=v=>JSON.stringify(v,(k,x)=>x&&typeof x==='object'&&!Array.isArray(x)?Object.keys(x).sort().reduce((a,q)=>(a[q]=x[q],a),{}):x);

/* ---------- sesión ---------- */
/* la sesión también queda en memoria, por si el almacenamiento del teléfono no deja guardarla */
let tokMem=null,tokFail='';
const tokGet=()=>tokMem||jget(LST,null),tokSet=t=>{tokMem=t;try{t?localStorage.setItem(LST,JSON.stringify(t)):localStorage.removeItem(LST);tokFail=''}catch(e){tokFail=String(e&&e.name||e)}saveDisk()};
class AuthErr extends Error{}
async function tokenReq(p){
 const r=await fetch(TOK,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(Object.assign({client_id:cid()},p))});
 if(!r.ok){const e=await r.text().catch(()=>'');if(r.status===400||r.status===401)throw new AuthErr(e);throw new Error('token '+r.status)}
 return r.json()}
async function token(){
 const T=tokGet();if(!T||!T.rt)throw new AuthErr('sin sesión');
 if(T.at&&T.exp>Date.now()+60000)return T.at;
 const j=await tokenReq({refresh_token:T.rt,grant_type:'refresh_token'});
 tokSet({rt:T.rt,at:j.access_token,exp:Date.now()+(j.expires_in||3600)*1000});return j.access_token}
async function connect(email){
 const P=(window.Capacitor&&Capacitor.Plugins)||{},Br=P.Browser,Ap=P.App;
 if(!Br||!Ap){tell('El inicio de sesión solo funciona en la app instalada (faltan los plugins Browser y App)');return false}
 const ver=rnd(48),state=rnd(16),chal=b64u(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(ver)));
 const q={client_id:cid(),redirect_uri:redir(),response_type:'code',scope:SCOPE,code_challenge:chal,code_challenge_method:'S256',state,access_type:'offline',prompt:'consent'};
 if(email)q.login_hint=email;
 const url='https://accounts.google.com/o/oauth2/v2/auth?'+new URLSearchParams(q);
 return new Promise(async res=>{
  let hA,hB,fin=false,work=false;const end=ok=>{if(fin)return;fin=true;try{hA&&hA.remove()}catch(e){}try{hB&&hB.remove()}catch(e){}res(ok)};
  hA=await Ap.addListener('appUrlOpen',async ev=>{
   if(!ev.url||!ev.url.startsWith(redir().split(':')[0]+':'))return;work=true;try{Br.close()}catch(e){}
   const qq=new URLSearchParams((ev.url.split('?')[1]||'').split('#')[0]);
   if(qq.get('state')!==state||!qq.get('code')){tell('No se pudo iniciar sesión'+(qq.get('error')?' ('+qq.get('error')+')':''));return end(false)}
   try{const j=await tokenReq({code:qq.get('code'),code_verifier:ver,grant_type:'authorization_code',redirect_uri:redir()});
    if(!j.refresh_token)throw new Error('sin refresh');tokSet({rt:j.refresh_token,at:j.access_token,exp:Date.now()+(j.expires_in||3600)*1000});end(true)}
   catch(e){S.err=String(e&&e.message||e).slice(0,160);tell('Error al iniciar sesión con Google');end(false)}});
  hB=await Br.addListener('browserFinished',()=>setTimeout(()=>{if(!work)end(false)},2500));
  Br.open({url})})}

/* ---------- Drive ---------- */
async function gf(url,o,retry){o=o||{};const t=await token();
 const r=await fetch(url,Object.assign({},o,{headers:Object.assign({},o.headers||{},{Authorization:'Bearer '+t})}));
 if(r.status===401&&retry!==false){const T=tokGet();if(T){T.exp=0;tokSet(T)}return gf(url,o,false)}
 if(!r.ok){const e=new Error('drive '+r.status);e.status=r.status;throw e}return r}
const fmeta=f=>{const p=f.appProperties||{};if(p.dv&&p.dv!==DEV&&+p.t>((S.from&&S.from.t)||0))S.from={dv:p.dv,t:+p.t};return{id:f.id,h:p.h||'',t:+(p.t||0),ph:p.ph||''}};
async function listRemote(){const m=new Map();let pt='';
 do{const r=await gf(API+'/files?spaces=appDataFolder&pageSize=1000&fields='+encodeURIComponent('nextPageToken,files(id,name,appProperties)')+(pt?'&pageToken='+pt:''));
  const j=await r.json();for(const f of j.files||[]){if(!m.has(f.name))m.set(f.name,fmeta(f))}pt=j.nextPageToken||''}while(pt);return m}
/* lista de archivos remotos en memoria; después de la primera vez solo se piden los cambios (una petición pequeña) */
let RM=null,CT=null;
let RMP=null;
const remoteMap=()=>RMP||(RMP=remoteMap0().finally(()=>{RMP=null}));
async function remoteMap0(){
 if(RM&&CT){
  try{let pt=CT;const idn=new Map();for(const[k,v]of RM)idn.set(v.id,k);
   while(pt){const r=await gf(API+'/changes?pageToken='+encodeURIComponent(pt)+'&spaces=appDataFolder&pageSize=1000&includeRemoved=true&fields='+encodeURIComponent('nextPageToken,newStartPageToken,changes(fileId,removed,file(id,name,appProperties,trashed))'));
    const j=await r.json();
    CHG+=(j.changes||[]).length;for(const c of j.changes||[]){
     if(c.removed||(c.file&&c.file.trashed)){const nm=idn.get(c.fileId);if(nm&&RM.has(nm)&&RM.get(nm).id===c.fileId)RM.delete(nm);idn.delete(c.fileId)}
     else if(c.file&&c.file.name){RM.set(c.file.name,fmeta(c.file));idn.set(c.file.id,c.file.name)}}
    if(j.nextPageToken)pt=j.nextPageToken;else{CT=j.newStartPageToken||CT;pt=null}}
   return RM}
  catch(e){if(e instanceof AuthErr||(e instanceof TypeError&&/fetch|network|load failed|failed to/i.test(String(e.message)))||(e&&e.status===403)||!navigator.onLine)throw e;RM=null;CT=null}}
 const tk=(await(await gf(API+'/changes/startPageToken?fields=startPageToken')).json()).startPageToken;
 RM=await listRemote();CT=tk;return RM}
async function put(name,blob,props,id){
 const meta=id?{appProperties:props}:{name,parents:['appDataFolder'],appProperties:props},base=id?UP+'/files/'+id:UP+'/files';
 if(blob.size<4e6){const b='lz'+Math.random().toString(36).slice(2);
  const body=new Blob(['--'+b+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n'+JSON.stringify(meta)+'\r\n--'+b+'\r\nContent-Type: application/octet-stream\r\n\r\n',blob,'\r\n--'+b+'--']);
  const r=await gf(base+'?uploadType=multipart&fields=id',{method:id?'PATCH':'POST',headers:{'Content-Type':'multipart/related; boundary='+b},body});return (await r.json()).id}
 const r=await gf(base+'?uploadType=resumable&fields=id',{method:id?'PATCH':'POST',headers:{'Content-Type':'application/json; charset=UTF-8','X-Upload-Content-Type':'application/octet-stream'},body:JSON.stringify(meta)});
 const loc=r.headers.get('Location');if(!loc)throw new Error('sin Location');
 const r2=await fetch(loc,{method:'PUT',body:blob});if(!r2.ok)throw new Error('subida '+r2.status);return (await r2.json()).id}
const dlBuf=async id=>(await gf(API+'/files/'+id+'?alt=media')).arrayBuffer();
const dlTxt=async id=>(await gf(API+'/files/'+id+'?alt=media')).text();
const del=async id=>{try{await gf(API+'/files/'+id,{method:'DELETE'})}catch(e){}};
const hasCS=typeof CompressionStream!=='undefined'&&typeof DecompressionStream!=='undefined';
const gz=async s=>hasCS?new Response(new Blob([s]).stream().pipeThrough(new CompressionStream('gzip'))).blob():new Blob([s]);
async function gunz(buf){const u=new Uint8Array(buf);if(u[0]===0x1f&&u[1]===0x8b)return new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).text();return new TextDecoder().decode(u)}
const toB64=buf=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(String(f.result).split(',')[1]||'');f.readAsDataURL(new Blob([buf]))});
/* sube un JSON comprimido y actualiza la lista remota en memoria */
async function putJson(remote,name,str,h){const ex=remote.get(name),now=Date.now(),fid=await put(name,await gz(str),{h,t:String(now),dv:DEV,ph:(ex&&ex.h)||''},ex&&ex.id);remote.set(name,{id:fid,h,t:now,ph:(ex&&ex.h)||''});return fid}
const getJson=async(remote,name)=>{const f=remote.get(name);if(!f)return null;return JSON.parse(await gunz(await dlBuf(f.id)))};

/* ---------- imágenes, audio y HTML de las notas (archivos que se suben una sola vez) ---------- */
function refsOf(L){const r=new Map();for(const s of L){if(s.img&&s.id)r.set('i_'+s.id,['i',s.id,s]);if(s.aid)r.set('a_'+s.aid,['a',s.aid]);if(s.hid)r.set('h_'+s.hid,['h',s.hid])}return r}
async function blobGet(kind,id,s){
 if(kind==='i'){const v=(s&&s.src)||await idbGet(id);return v?new Blob([v]):null}
 if(kind==='h'){const v=await idbGet('h:'+id);return typeof v==='string'?new Blob([v]):null}
 const v=await idbGet('a:'+id);if(!v||!v.buf)return null;return new Blob([JSON.stringify({ty:v.ty,b64:await toB64(v.buf)})])}
async function blobHas(kind,id){return !!(await idbGet(kind==='i'?id:kind+':'+id))}
async function blobSave(kind,id,t){
 if(kind==='i'){await idbPut(id,t);STORED.add(id)}
 else if(kind==='h'){await idbPut('h:'+id,t);try{HMEM.set(id,t)}catch(e){}}
 else{const o=JSON.parse(t),buf=await(await fetch('data:application/octet-stream;base64,'+o.b64)).arrayBuffer();await idbPut('a:'+id,{ty:o.ty,buf});try{AMEM.set(id,new Blob([buf],{type:o.ty}))}catch(e){}}}

/* ---------- notas ---------- */
const RP=function(k,v){if(k==='src'&&this.img&&this.id)return'';if(k==='as'&&this.aid)return undefined;if(k==='hs'&&this.hid)return undefined;return v};
async function ser(id,d){let sl=null;try{const y=ST();if(y)sl=await y.kv.get('slides:'+id)}catch(e){}
 const str=JSON.stringify({v:1,strokes:d.strokes,sl:sl||null},RP);return{str,h:cyrb(str),dia:!!(sl&&sl.slides&&sl.slides.length)}}
async function pushNote(id,d,sr,remote){
 await pool(refsOf(d.strokes),async([k,[kind,rid,s]])=>{const nm='b_'+k;if(remote.has(nm))return;
  const b=await blobGet(kind,rid,s);if(!b)return;const fid=await put(nm,await gz(b),{});remote.set(nm,{id:fid,h:'',t:0})});
 await putJson(remote,'n_'+id,sr.str,sr.h)}
async function pullNote(srcId,dstId,rf,remote){
 const p=JSON.parse(await gunz(await dlBuf(rf.id)));if(!p||!Array.isArray(p.strokes))throw new Error('nota remota inválida');
 await pool(refsOf(p.strokes),async([k,[kind,rid]])=>{if(await blobHas(kind,rid))return;const bf=remote.get('b_'+k);if(!bf)return;await blobSave(kind,rid,await gunz(await dlBuf(bf.id)))});
 if(p.sl){try{const y=ST();if(y)await y.kv.set('slides:'+dstId,p.sl)}catch(e){}}
 const old=await loadNote(dstId);
 await storeNote(dstId,{v:1,t:Date.now(),strokes:p.strokes,view:old&&old.view,dark:!!(old&&old.dark)});
 if(dstId===lib.cur)await goNote(dstId,false)}
const studyOpen=()=>{try{return !!(ST()&&ST().uiOpen())}catch(e){return false}};
const busyEditing=id=>{const v=busy0(id);if(v)skipped=true;return v};
const busy0=id=>studyOpen()||(id===lib.cur&&((typeof dirty!=='undefined'&&dirty)||(typeof cur!=='undefined'&&cur)));
async function syncNote(n,remote){
 const id=n.id,rec=S.n[id]||(S.n[id]={}),rf=remote.get('n_'+id);
 let d=null,sr=null,lh=rec.lh||null;
 if(!rec.lh||n.t!==rec.lt){d=await loadNote(id);if(d&&Array.isArray(d.strokes)){sr=await ser(id,d);lh=sr.h}else{d=null;lh=null}}
 const empty=!d||(!d.strokes.length&&!sr?.dia); /* una nota solo con diapositivas NO está vacía */
 const lc=lh!==null&&lh!==rec.lh,rc=!!rf&&rf.h!==rec.rh;
 const base=async()=>{const z=await loadNote(id),y=ST(),v=y?await y.kv.get('slides:'+id):null;if(S.n[id]&&z&&Array.isArray(z.strokes)){S.n[id].b=emap(z.strokes);S.n[id].sh=v?h1(v):null;if(y)await y.kv.set('sync:nb:'+id,S.n[id].b)}};
 {const rr=S.n[id],y=ST();if(rr&&rr.b===undefined&&y){const v=await y.kv.get('sync:nb:'+id);if(v)rr.b=v}}
 const finish=async()=>{const d2=await loadNote(id),s2=d2&&Array.isArray(d2.strokes)?await ser(id,d2):null;const m=lib.notes.find(x=>x.id===id);
  S.n[id]={lh:s2?s2.h:null,rh:(remote.get('n_'+id)||{}).h||null,lt:m?m.t:n.t};await base()};
 const doPush=async()=>{if(!sr){d=await loadNote(id);sr=await ser(id,d)}if(rf){await remoteMap();const nw=remote.get('n_'+id);if(nw&&nw.h!==rf.h){again=true;return}}const pb=rec.b;await pushNote(id,d,sr,remote);S.n[id]={lh:sr.h,rh:sr.h,lt:(lib.notes.find(x=>x.id===id)||n).t};await base();S.n[id].pb=pb;S.n[id].at=Date.now()};
 if(!rf){if(lh!==null&&(!empty||rec.lh))await doPush();else if(lh===null&&rec.lh)S.n[id]={};return}
 if(lh===null||(empty&&!rec.rh)){if(busyEditing(id))return;await pullNote(id,id,rf,remote);await finish();return}
 if(!rec.rh){if(rf.h===lh){S.n[id]={lh,rh:rf.h,lt:n.t};await base();return}}
 else if(!lc&&!rc){rec.lt=n.t;return}
 else if(lc&&!rc){await doPush();return}
 else if(!lc&&rc){if(busyEditing(id))return;if(rec.pb&&rf.ph!==rec.rh&&Date.now()-rec.at<20000)rec.b=rec.pb;else{await pullNote(id,id,rf,remote);await finish();return}}
 else if(rf.h===lh){S.n[id]={lh,rh:rf.h,lt:n.t};return}
 /* cambios en los dos equipos: se unen elemento por elemento (como los bloques de Notion) */
 if(busyEditing(id))return;
 const p=JSON.parse(await gunz(await dlBuf(rf.id)));if(!p||!Array.isArray(p.strokes))throw new Error('nota remota inválida');
 for(const[k,[kind,rid]]of refsOf(p.strokes)){if(await blobHas(kind,rid))continue;const bf=remote.get('b_'+k);if(bf)await blobSave(kind,rid,await gunz(await dlBuf(bf.id)))}
 const y=ST(),msl=y?await y.kv.get('slides:'+id):null;
 if(busyEditing(id))return;
 const L=await loadNote(id),out=mergeStrokes(rec.b,L.strokes,p.strokes);
 const sl=p.sl&&(!msl||(rec.sh&&h1(msl)===rec.sh))?p.sl:msl;if(y&&sl&&sl!==msl)await y.kv.set('slides:'+id,sl);
 await storeNote(id,{v:1,t:Date.now(),strokes:out,view:L.view,dark:!!L.dark});if(id===lib.cur)await goNote(id,false);
 d=await loadNote(id);sr=await ser(id,d);await doPush()}
const ekey=x=>x.id?'i'+x.id:x.uid?'u'+x.uid:'h'+cyrb(JSON.stringify(x,RP));
const emap=a=>{const m={};for(const x of a)m[ekey(x)]=cyrb(JSON.stringify(x,RP));return m};
function mergeStrokes(B,L,R){const rm=new Map(R.map(x=>[ekey(x),x])),seen=new Set(),out=[],h=x=>cyrb(JSON.stringify(x,RP));
 for(const x of L){const k=ekey(x),r=rm.get(k),b=B&&B[k];seen.add(k);if(r)out.push(b&&h(x)===b?r:x);else if(!b||h(x)!==b)out.push(x)}
 for(const x of R){const k=ekey(x),b=B&&B[k];if(!seen.has(k)&&(!b||h(x)!==b))out.push(x)}
 return out}

/* ---------- carpetas, nombres y papelera ---------- */
const SIG=new Map(),sig=o=>JSON.stringify([o.name,o.f||o.p||null,!!o.del]);
function stamp(){for(const o of[...lib.notes,...lib.folders]){const g=sig(o),old=SIG.get(o.id);if(old!==undefined&&old!==g)o.u=Date.now();SIG.set(o.id,g)}}
function uids(){if(typeof strokes==='undefined')return;const seen=new Set();for(const x of strokes){if(x.id)continue;if(!x.uid||seen.has(x.uid))x.uid=Math.random().toString(36).slice(2,11);seen.add(x.uid)}}
const newer=(r,l,rc,lc)=>rc&&((r.u||0)>(l.u||0)||(!lc&&(r.u||0)===(l.u||0)));
const byId=(a,b)=>a.id<b.id?-1:a.id>b.id?1:0;
const metaOf=()=>({folders:lib.folders.map(f=>({id:f.id,name:f.name,p:f.p||null,u:f.u||0})).sort(byId),notes:lib.notes.map(n=>({id:n.id,name:n.name,f:n.f||null,del:n.del?1:0,dt:n.dt||0,t:n.t||0,u:n.u||0})).sort(byId)});
const fullH=(m,g)=>cyrb(JSON.stringify({f:m.folders,n:m.notes.map(n=>[n.id,n.name,n.f,n.del]),g:Object.keys(g).sort()}));
async function syncStructure(remote){
 const rf=remote.get('lib.json');let R=null;if(rf&&rf.h!==S.rh){try{R=JSON.parse(await dlTxt(rf.id))}catch(e){R=null}}
 const now=Date.now(),gone=Object.assign({},S.gone);stamp();
 for(const id of S.kn||[])if(!lib.notes.some(n=>n.id===id))gone[id]=gone[id]||now;
 for(const id of S.kf||[])if(!lib.folders.some(f=>f.id===id))gone[id]=gone[id]||now;
 const localChanged=fullH(metaOf(),gone)!==S.sh,remoteChanged=!!R&&rf.h!==S.rh;
 if(R&&R.gone)for(const k in R.gone)gone[k]=Math.max(gone[k]||0,R.gone[k]);
 let changed=false;
 const dead=lib.notes.filter(n=>gone[n.id]).map(n=>n.id);
 if(dead.length){const wasCur=dead.includes(lib.cur);lib.notes=lib.notes.filter(n=>!gone[n.id]);
  for(const id of dead){try{localStorage.removeItem('lienzo-n-'+id)}catch(e){}await dropNote(id);delete S.n[id]}
  if(!lib.notes.length)lib.notes.push({id:newId('n'),name:'Nota 1',f:null,t:Date.now()});
  if(wasCur)await goNote((lib.notes.find(n=>!n.del)||lib.notes[0]).id,false);changed=true}
 const df=lib.folders.filter(f=>gone[f.id]);if(df.length){lib.folders=lib.folders.filter(f=>!gone[f.id]);changed=true}
 let blank=null;if(R&&!S.sh&&lib.notes.length===1&&!lib.folders.length&&!(R.notes||[]).some(x=>x.id===lib.notes[0].id)){const z=await loadNote(lib.notes[0].id);if(!z||!(z.strokes||[]).length)blank=lib.notes[0].id}
 if(R){
  for(const rn of R.notes||[]){if(gone[rn.id])continue;const ln=lib.notes.find(n=>n.id===rn.id);
   if(!ln){const o={id:rn.id,name:rn.name,f:rn.f||null,t:rn.t||0};if(rn.del){o.del=true;o.dt=rn.dt||Date.now()}lib.notes.push(o);changed=true}
   else if(newer(rn,ln,remoteChanged,localChanged)&&(ln.name!==rn.name||(ln.f||null)!==(rn.f||null)||!!ln.del!==!!rn.del)){ln.u=rn.u||0;ln.name=rn.name;ln.f=rn.f||null;if(rn.del){ln.del=true;ln.dt=rn.dt||Date.now()}else{ln.del=false;delete ln.dt}changed=true}}
  for(const fr of R.folders||[]){if(gone[fr.id])continue;const lf=lib.folders.find(f=>f.id===fr.id);
   if(!lf){lib.folders.push({id:fr.id,name:fr.name,p:fr.p||null,open:false});changed=true}
   else if(newer(fr,lf,remoteChanged,localChanged)&&(lf.name!==fr.name||(lf.p||null)!==(fr.p||null))){lf.u=fr.u||0;lf.name=fr.name;lf.p=fr.p||null;changed=true}}}
 if(blank){const nx=lib.notes.find(x=>x.id!==blank&&!x.del);if(nx){lib.notes=lib.notes.filter(x=>x.id!==blank);await dropNote(blank);await goNote(nx.id,false);changed=true}}
 for(const f of lib.folders)if(f.p&&!lib.folders.some(x=>x.id===f.p)){f.p=null;changed=true}
 for(const n of lib.notes)if(n.f&&!lib.folders.some(x=>x.id===n.f)){n.f=null;changed=true}
 for(const o of[...lib.notes,...lib.folders])SIG.set(o.id,sig(o));
 if(changed){saveLib();try{renderTree();setCur()}catch(e){}}
 const m=metaOf(),h=fullH(m,gone);
 if(!rf||rf.h!==h){const fid=await put('lib.json',new Blob([JSON.stringify({folders:m.folders,notes:m.notes,gone})]),{h,t:String(now),dv:DEV},rf&&rf.id);remote.set('lib.json',{id:fid,h,t:now})}
 S.sh=h;S.rh=h;S.gone=gone;S.kn=lib.notes.map(n=>n.id);S.kf=lib.folders.map(f=>f.id);
 for(const[name,f]of remote)if(name.startsWith('n_')&&gone[name.slice(2)]){await del(f.id);remote.delete(name)}}

/* =====================================================================
   ESTUDIO: tarjetas, historial, Leitner, metas y exámenes
   Cada mazo es un archivo d_<id>; el historial va por meses (g_AAAAMM); las imágenes de las tarjetas son
   archivos m_<id> que se suben una sola vez; cada apunte tiene su archivo de exámenes x_<id>.
   Fusión de tres vías (lo que tenías la última vez, lo tuyo y lo de Drive): si cambiaste tarjetas distintas
   en dos aparatos se juntan; si repasaste la misma tarjeta en ambos, se queda el repaso más reciente. */
const pool=async(list,fn,n=3)=>{const q=[...list];let err=null;await Promise.all(Array.from({length:Math.min(n,q.length)},async()=>{while(q.length){try{await fn(q.shift())}catch(e){err=err||e}}}));if(err)throw err};
const DIRTY={all:true,d:new Set(),x:new Set(),log:false,lt:false,sl:false,meta:false};
const isNet=e=>e instanceof TypeError&&/fetch|network|load failed|failed to/i.test(String(e.message));
const takeDirty=()=>{const s={all:DIRTY.all,d:new Set(DIRTY.d),x:new Set(DIRTY.x),log:DIRTY.log,lt:DIRTY.lt,sl:DIRTY.sl,meta:DIRTY.meta};DIRTY.all=false;DIRTY.d.clear();DIRTY.x.clear();DIRTY.log=DIRTY.lt=DIRTY.sl=DIRTY.meta=false;return s};
const putBack=s=>{if(s.all)DIRTY.all=true;for(const i of s.d)DIRTY.d.add(i);for(const i of s.x)DIRTY.x.add(i);DIRTY.log=DIRTY.log||s.log;DIRTY.lt=DIRTY.lt||s.lt;DIRTY.sl=DIRTY.sl||s.sl;DIRTY.meta=DIRTY.meta||s.meta};
function onStudyWrite(k){EDITS++;
 if(k.startsWith('sync:'))return;
 if(k.startsWith('deck:'))DIRTY.d.add(k.slice(5));
 else if(k==='cards')DIRTY.meta=true;
 else if(k.startsWith('clog:'))DIRTY.log=true;
 else if(k.startsWith('exam:'))DIRTY.x.add(k.slice(5));
 else if(k==='leitner')DIRTY.lt=true;
 else if(k==='teach-slots-2')DIRTY.sl=true;
 else if(k.startsWith('slides:')){const r=S.n[k.slice(7)];if(r)r.lt=-1}
 else return;
 if(S.on&&!inSync)kick(studyOpen()?800:400)}

const TKR=/lienzo-img:([0-9a-z.]+)/g;
const tokensOf=js=>{const s=new Set();for(const m of js.matchAll(TKR))s.add(m[1]);return s};
async function pushImgs(js,remote){const y=ST();await pool(tokensOf(js),async id=>{const nm='m_'+id;if(remote.has(nm))return;const v=await y.kv.get('cimg:'+id);if(typeof v!=='string')return;const fid=await put(nm,await gz(v),{});remote.set(nm,{id:fid,h:'',t:0})})}
async function pullImgs(js,remote){const y=ST();await pool(tokensOf(js),async id=>{const k='cimg:'+id;if(await y.kv.get(k)!==undefined)return;const f=remote.get('m_'+id);if(!f)return;await y.kv.set(k,await gunz(await dlBuf(f.id)))})}

/* --- mazos --- */
const cparts=(c,PS)=>{const a={},b={};for(const k in c)(PS.has(k)?b:a)[k]=c[k];return[cyrb(canon(a)),cyrb(canon(b))]};
const dayN8=s=>{const[y,m,q]=String(s).split('-').map(Number);return y*10000+m*100+q};
const dfields=d=>{const r=Object.assign({},d);delete r.cards;delete r.td;return r};
const dparts=d=>{const r=dfields(d);return cyrb(canon(r))};
function baseOf(lite){const PS=new Set(ST().PROG),c={};for(const x of lite.cards||[])c[x.id]=cparts(x,PS);return{dh:dparts(lite),f:JSON.parse(JSON.stringify(dfields(lite))),c}}
function mergeDeck(B,L,R,orph){
 const PS=new Set(ST().PROG),ldh=dparts(L),rdh=dparts(R);
 const fl=Object.assign({},L),fr=Object.assign({},R);delete fl.cards;delete fr.cards;
 const fields=Object.assign({},(B&&ldh===B.dh&&rdh!==B.dh)?fr:fl);
 if(B&&B.f)for(const k of new Set([...Object.keys(fl),...Object.keys(fr)])){if(k==='td'||canon(fl[k])!==canon(B.f[k]))continue;if(fr[k]===undefined)delete fields[k];else fields[k]=fr[k]}
 const a=L.td,z=R.td;if(a&&z)fields.td=a.d===z.d?{d:a.d,n:Math.max(a.n||0,z.n||0),r:Math.max(a.r||0,z.r||0)}:(dayN8(z.d)>dayN8(a.d)?z:a);else if(a||z)fields.td=a||z;
 const lm=new Map((L.cards||[]).map(c=>[c.id,c])),rm=new Map((R.cards||[]).map(c=>[c.id,c])),out=[],used=new Set();
 const one=id=>{const l=lm.get(id),r=rm.get(id),b=B&&B.c[id];
  if(l&&r){const[lc,lp]=cparts(l,PS),[rc,rp]=cparts(r,PS);if(lc===rc&&lp===rp)return l;
   const content=(b&&lc===b[0]&&rc!==b[0])?r:(b&&rc===b[0]&&lc!==b[0])?l:((+r.mt||0)>(+l.mt||0)?r:l);
   let prog;if(lp===rp)prog=l;else if(b&&lp===b[1]&&rp!==b[1])prog=r;else if(b&&rp===b[1]&&lp!==b[1])prog=l;else prog=((+r.lr||0)>(+l.lr||0))?r:l;
   const o={};for(const k in content)if(!PS.has(k))o[k]=content[k];for(const k in prog)if(PS.has(k))o[k]=prog[k];return o}
  /* si sale de este mazo (movida) pero tiene un repaso que el otro lado no vio, se guarda para aplicarlo donde esté */
  const x=l||r;if(x&&b&&orph){const[cc,cp]=cparts(x,PS);if(cc===b[0]&&cp!==b[1]&&x.lr){const p={t:Date.now(),p:{}};for(const k of PS)if(x[k]!==undefined)p.p[k]=x[k];orph[id]=p}}
  if(l)return(!b||cparts(l,PS)[0]!==b[0])?l:null;      /* ya no está en Drive: solo se conserva si la editaste */
  if(r)return(!b||cparts(r,PS)[0]!==b[0])?r:null;      /* la borraste aquí: solo vuelve si la editaron allá */
  return null};
 for(const c of L.cards||[]){used.add(c.id);const m=one(c.id);if(m)out.push(m)}
 for(const c of R.cards||[]){if(used.has(c.id))continue;used.add(c.id);const m=one(c.id);if(m)out.push(m)}
 return Object.assign({},fields,{cards:out})}
async function syncDecks(remote,dirty,can){
 if(!can)skipped=true;
 const y=ST(),C=y.cards,loc=new Map(C.decks.map(d=>[d.id,d])),ids=new Set([...loc.keys(),...Object.keys(S.st.d)]);
 for(const[nm]of remote)if(nm.startsWith('d_'))ids.add(nm.slice(2));
 await y.flush();
 /* lápidas: mazos eliminados a propósito (si Drive se vaciara por otro motivo, tus mazos NO se borran: se vuelven a subir).
    La lápida se sube ANTES de borrar el archivo: así ningún aparato confunde un borrado con un archivo perdido y lo vuelve a subir. */
 const GONE=S.st.gone||(S.st.gone={}),revived=new Set();let goneDirty=false;
 const revive=id=>{if(GONE[id]){delete GONE[id];revived.add(id);goneDirty=true}};
 const readGone=async()=>{const rg=remote.get('s_gone');if(rg&&rg.h!==S.st.goneH){const R=await getJson(remote,'s_gone')||{};for(const k in R)if(!revived.has(k))GONE[k]=Math.max(+GONE[k]||0,+R[k]||0);S.st.goneH=rg.h}};
 const writeGone=async()=>{await remoteMap();await readGone();const js=JSON.stringify(GONE),h=cyrb(js);await putJson(remote,'s_gone',js,h);S.st.goneH=h;goneDirty=false};
 /* ¿hay tarjetas nuevas o con el texto cambiado respecto a la última vez? Solo repasarlas no cuenta: el borrado gana */
 const changed=async(id,deck)=>{const B=await y.kv.get('sync:b:'+id),PS=new Set(y.PROG);return !B||(deck.cards||[]).some(c=>!B.c[c.id]||cparts(c,PS)[0]!==B.c[c.id][0])};
 await readGone();
 for(const id of Object.keys(S.st.d)){          /* mazos que eliminaste en este aparato */
  const rf=remote.get('d_'+id);if(loc.has(id)||!rf||GONE[id])continue;
  if(rf.h!==S.st.d[id].rh){const R=await getJson(remote,'d_'+id);if(R&&await changed(id,R))continue}
  GONE[id]=Date.now();goneDirty=true}
 if(goneDirty)await writeGone();
 await pool(ids,async id=>{
  const rf=remote.get('d_'+id),d=loc.get(id),bs=S.st.d[id];
  const check=dirty.all||dirty.d.has(id)||!bs||(!!rf&&rf.h!==bs.rh);
  let lite=null,js=null,lh=bs&&bs.lh;
  if(d&&check){lite=y.lite(d);js=JSON.stringify(lite);lh=cyrb(js)}
  const lc=d?(!bs||lh!==bs.lh):false,rc=rf?(!bs||rf.h!==bs.rh):false;
  const setBase=async(l,h,rh)=>{S.st.d[id]={lh:h,rh:rh||h};await y.kv.set('sync:b:'+id,baseOf(l))};
  const forget=async()=>{delete S.st.d[id];await y.kv.del('sync:b:'+id)};
  const push=async()=>{if(!js){lite=y.lite(d);js=JSON.stringify(lite);lh=cyrb(js)}await y.flush();const pbase=await y.kv.get('sync:b:'+id);await pushImgs(js,remote);if(rf){await remoteMap();const nw=remote.get('d_'+id);if(!nw||nw.h!==rf.h){DIRTY.d.add(id);again=true;return}}await putJson(remote,'d_'+id,js,lh);await setBase(lite,lh);if(pbase){await y.kv.set('sync:p:'+id,pbase);S.st.d[id].at=Date.now()}revive(id)};
  const pull=async(merge,base)=>{
   const R=await getJson(remote,'d_'+id);if(!R||!Array.isArray(R.cards))throw new Error('mazo remoto inválido');
   await pullImgs(JSON.stringify(R),remote);
   let out=R;if(merge){const B=base||(bs?await y.kv.get('sync:b:'+id):null);out=mergeDeck(B||null,merge,R,S.st.orph||(S.st.orph={}))}
   const full=JSON.parse(JSON.stringify(out));await y.inline(full);const dk=y.applyDeck(full);await y.flush();
   const l2=y.lite(dk),j2=JSON.stringify(l2),h2=cyrb(j2);
   if(merge&&h2!==rf.h){await pushImgs(j2,remote);await putJson(remote,'d_'+id,j2,h2);await setBase(l2,h2)}
   else await setBase(l2,h2,rf.h);
   revive(id)};
  const drop=async()=>{if(!can)return;y.removeDeck(id);await forget()};
  const wipe=async()=>{await del(rf.id);remote.delete('d_'+id);await forget()};
  if(d&&rf){
   /* borrado en otro aparato y el archivo todavía no desaparece */
   if(GONE[id]&&bs&&rf.t<=GONE[id]&&!await changed(id,lite||y.lite(d))){await drop();return}
   if(bs&&!lc&&!rc)return;
   if(rf.h===lh){await setBase(lite||y.lite(d),lh,rf.h);return}
   if(lc&&!rc&&bs)await push();
   else if(!lc&&rc){if(can){if(bs&&bs.at&&rf.ph!==bs.rh&&Date.now()-bs.at<20000)await pull(lite||y.lite(d),await y.kv.get('sync:p:'+id));else await pull(null)}}
   else if(can)await pull(lite||y.lite(d));
  }else if(d&&!rf){
   if(bs&&!GONE[id]){await remoteMap();await readGone();if(remote.get('d_'+id)){again=true;return}} /* desapareció de Drive: ¿lo borraron? */
   if(GONE[id]&&bs&&!await changed(id,lite||y.lite(d)))await drop();   /* lo eliminaste en otro aparato */
   else await push()
  }else if(!d&&rf){
   if(GONE[id]&&(!bs?rf.t<=GONE[id]:(!rc||!await changed(id,await getJson(remote,'d_'+id)||{}))))await wipe()  /* eliminado: se borra el archivo */
   else if(can)await pull(null)
  }else if(bs){if(!GONE[id]){GONE[id]=Date.now();goneDirty=true}await forget()}
 },4);
 /* repasos de tarjetas que cambiaron de mazo */
 const O=S.st.orph||{};let moved=false;
 if(can)for(const id in O){let dk=null,c=null;for(const d of C.decks){c=d.cards.find(x=>x.id===id);if(c){dk=d;break}}
  if(c){if((+O[id].p.lr||0)>(+c.lr||0)){for(const k of y.PROG)delete c[k];Object.assign(c,O[id].p);y.applyDeck(dk);moved=true}delete O[id]}
  else if(Date.now()-O[id].t>30*864e5)delete O[id]}
 if(moved){await y.flush();again=true}
 if(goneDirty)await writeGone()}

/* --- metas, logros y ajustes de tarjetas --- */
const MF=['cfg','goal','ach','best','gmet','nc','spd','undone','bomba'];
function metaLocal(){const C=ST().cards,o={};for(const k of MF)if(C[k]!==undefined)o[k]=C[k];return o}
function mergeMeta(F,R,bs){
 const o=Object.assign({},F),fh=(bs&&bs.fh)||{};
 if(F.cfg&&R.cfg){const B=fh.cfg?JSON.parse(fh.cfg):{},c=Object.assign({},F.cfg);for(const k of new Set([...Object.keys(F.cfg),...Object.keys(R.cfg)])){if(canon(F.cfg[k])!==canon(B[k]))continue;if(R.cfg[k]===undefined)delete c[k];else c[k]=R.cfg[k]}o.cfg=c}else if(R.cfg)o.cfg=R.cfg;
 for(const k of['goal','spd']){if(R[k]===undefined)continue;if(F[k]===undefined){o[k]=R[k];continue}
  if(canon(R[k])!==canon(F[k])&&bs&&canon(F[k])===fh[k])o[k]=R[k]}
 for(const k of['ach','gmet']){const a=Object.assign({},R[k]||{},F[k]||{});for(const q in a){const x=+((R[k]||{})[q]||0),z=+((F[k]||{})[q]||0);a[q]=Math.max(x,z)}if(Object.keys(a).length)o[k]=a}
 if(R.best!==undefined||F.best!==undefined)o.best=Math.max(+R.best||0,+F.best||0);
 const a=F.nc,b=R.nc;if(a&&b){if(a.d===b.d){const m=Object.assign({},b.m||{}),ids={};for(const q in a.m||{})m[q]=Math.max(+m[q]||0,+a.m[q]||0);
   for(const q of new Set([...Object.keys(a.ids||{}),...Object.keys(b.ids||{})])){ids[q]=[...new Set([...((a.ids||{})[q]||[]),...((b.ids||{})[q]||[])])].sort();m[q]=Math.max(+m[q]||0,ids[q].length)}
   /* tarjetas nuevas deshechas (o reiniciadas): no vuelven a gastar cupo */
   const at=Object.assign({},b.at),off=Object.assign({},b.off);for(const q in a.at||{})at[q]=Math.max(+at[q]||0,a.at[q]);for(const q in a.off||{})off[q]=Math.max(+off[q]||0,a.off[q]);
   for(const q in ids){const l=ids[q].filter(c=>!((+off[c]||0)>(+at[c]||0)));if(l.length!==ids[q].length){ids[q]=l;m[q]=l.length}}
   o.nc={d:a.d,m,ids,at,off}}else o.nc=dayN8(b.d)>dayN8(a.d)?b:a}else if(b)o.nc=b;
 if(F.undone||R.undone)o.undone=[...new Set([...(R.undone||[]),...(F.undone||[])])].sort().slice(-1000);
 const p=F.bomba,q=R.bomba;if(p||q)o.bomba=!p||!q?p||q:p.t!==q.t?(p.t>q.t?p:q):{t:p.t,u:p.u,m:Object.assign({},q.m,p.m)};
 return o}
async function syncMeta(remote,dirty,can){
 const y=ST(),F=metaLocal(),lh=cyrb(canon(F)),rf=remote.get('s_meta'),bs=S.st.m;
 const fh=()=>{const o={};for(const k of['cfg','goal','spd'])o[k]=canon(F[k]);return o};
 if(!rf){await putJson(remote,'s_meta',JSON.stringify(F),lh);S.st.m={lh,rh:lh,fh:fh()};return}
 const lc=!bs||lh!==bs.lh,rc=!bs||rf.h!==bs.rh;
 if(bs&&!lc&&!rc)return;
 if(rf.h===lh){S.st.m={lh,rh:lh,fh:fh()};return}
 if(lc&&!rc){await putJson(remote,'s_meta',JSON.stringify(F),lh);S.st.m={lh,rh:lh,fh:fh()};return}
 if(!can)return;
 const R=await getJson(remote,'s_meta');if(!R)return;
 const M=mergeMeta(F,R,bs);y.applyMeta(M);await y.flush();
 const F2=metaLocal(),h2=cyrb(canon(F2));
 if(h2!==rf.h)await putJson(remote,'s_meta',JSON.stringify(F2),h2);
 S.st.m={lh:h2,rh:h2,fh:(()=>{const o={};for(const k of['cfg','goal','spd'])o[k]=canon(F2[k]);return o})()}}

/* --- historial de repasos: unión por meses --- */
const mkey=t=>new Date(+t||0).toISOString().slice(0,7).replace('-','');
const lsort=(a,b)=>a[0]-b[0]||String(a[1]).localeCompare(String(b[1]));
function buckets(){const m=new Map();for(const l of ST().log()){if(!Array.isArray(l))continue;const k=mkey(l[0]);(m.get(k)||m.set(k,[]).get(k)).push(l)}for(const a of m.values())a.sort(lsort);return m}
async function syncLog(remote,dirty,can){
 const y=ST(),keys=new Set(Object.keys(S.st.g));for(const[nm]of remote)if(nm.startsWith('g_'))keys.add(nm.slice(2));
 const undone=y.cards.undone||[],localCheck=dirty.all||dirty.log||(dirty.meta&&undone.length>0);let B=null;const getB=()=>B||(B=buckets());
 if(localCheck)for(const k of getB().keys())keys.add(k);
 for(const k of keys){
  const rf=remote.get('g_'+k),bs=S.st.g[k],rc=rf?(!bs||rf.h!==bs.rh):false;
  if(!localCheck&&!rc&&!(bs&&!rf))continue;      /* si Drive perdió el archivo, se vuelve a subir */
  if(rc){if(!can){skipped=true;if(localCheck)DIRTY.log=true;continue}const R=await getJson(remote,'g_'+k);if(Array.isArray(R)&&y.addLog(R)){await y.flush();B=null}}
  const arr=getB().get(k)||[];
  if(!arr.length){const h0=cyrb('[]');
   if(rf&&bs&&rf.h!==h0&&undone.some(u=>mkey(u.split('|')[0])===k)){await putJson(remote,'g_'+k,'[]',h0);S.st.g[k]={lh:'',rh:h0}}else S.st.g[k]={lh:'',rh:rf?rf.h:''};continue}
  const lh=cyrb(JSON.stringify(arr));
  if(!rf||rf.h!==lh)await putJson(remote,'g_'+k,JSON.stringify(arr),lh);
  S.st.g[k]={lh,rh:lh}}}

/* --- método Leitner --- */
const hLT=o=>{const r=Object.assign({},o);delete r.t;return cyrb(canon(r))};
function mergeLT(F,R){const o=JSON.parse(JSON.stringify(F));o.cards=o.cards||{};
 for(const id in R.cards||{}){const a=o.cards[id],b=R.cards[id];if(!a||(+b.t||0)>(+a.t||0))o.cards[id]=b}
 if((+R.t||0)>(+F.t||0)){o.ses=R.ses||{};o.cfg=R.cfg||o.cfg}
 o.seq=Math.max(+F.seq||0,+R.seq||0);o.t=Math.max(+F.t||0,+R.t||0);
 /* reinicios: lo anterior a un reinicio no vuelve desde Drive ni desde otro aparato */
 o.rst=Math.max(+F.rst||0,+R.rst||0);o.del=Object.assign({},F.del);for(const id in R.del||{})o.del[id]=Math.max(+o.del[id]||0,+R.del[id]||0);
 for(const id in o.cards){const lim=Math.max(o.rst,+o.del[id]||0);if(lim&&(+o.cards[id].t||0)<=lim)delete o.cards[id]}
 if(o.rst){o.ses=Object.assign({},o.ses);for(const id in o.ses)if((+o.ses[id].t0||0)<=o.rst)delete o.ses[id]}
 return o}
async function syncLT(remote,dirty,can){
 const y=ST(),F=await y.ltGet(),lh=hLT(F),rf=remote.get('s_lt'),bs=S.st.lt,empty=!Object.keys(F.cards||{}).length&&!Object.keys(F.ses||{}).length&&!F.rst&&!Object.keys(F.del||{}).length;
 if(!rf){if(!empty||bs){await putJson(remote,'s_lt',JSON.stringify(F),lh);S.st.lt={lh,rh:lh}}return}
 const lc=!bs||lh!==bs.lh,rc=!bs||rf.h!==bs.rh;
 if(bs&&!lc&&!rc)return;
 if(rf.h===lh){S.st.lt={lh,rh:lh};return}
 if(lc&&!rc&&bs&&!empty){await putJson(remote,'s_lt',JSON.stringify(F),lh);S.st.lt={lh,rh:lh};return}
 if(!can)return;
 const R=await getJson(remote,'s_lt');if(!R)return;
 const M=(!bs&&empty)?R:mergeLT(F,R);await y.ltApply(M);
 const F2=await y.ltGet(),h2=hLT(F2);
 if(h2!==rf.h)await putJson(remote,'s_lt',JSON.stringify(F2),h2);
 S.st.lt={lh:h2,rh:h2}}

/* --- exámenes (uno por apunte): se unen por fecha de creación --- */
const h1=x=>cyrb(JSON.stringify(x));
const actOf=x=>Math.max((x.sess&&x.sess.u)||0,(x.last&&x.last.t)||0);
function mergeExams(B,L,R){
 const lm=new Map(L.map(x=>[x.t,x])),rm=new Map(R.map(x=>[x.t,x])),out=[];
 for(const t of new Set([...lm.keys(),...rm.keys()])){const l=lm.get(t),r=rm.get(t),b=B&&B[t];
  if(l&&r){const a=h1(l),c=h1(r);if(a===c)out.push(l);else if(b&&a===b&&c!==b)out.push(r);else if(b&&c===b&&a!==b)out.push(l);else out.push(actOf(r)>actOf(l)?r:l)}
  else if(l){if(!b||h1(l)!==b)out.push(l)}
  else if(r){if(!b||h1(r)!==b)out.push(r)}}
 return out.sort((a,b)=>b.t-a.t)}
const ebase=a=>{const o={};for(const x of a)o[x.t]=h1(x);return o};
async function syncExams(remote,dirty,can){
 const y=ST(),ids=new Set(lib.notes.map(n=>n.id));for(const[nm]of remote)if(nm.startsWith('x_'))ids.add(nm.slice(2));
 const rd=async id=>{const v=await y.kv.get('exam:'+id);return Array.isArray(v)?v:null};
 for(const id of ids){
  const rf=remote.get('x_'+id),bs=S.st.x[id],check=dirty.all||dirty.x.has(id)||!bs||!rf;
  let L=null,lh=bs?bs.lh:null;
  if(check){L=await rd(id);lh=L?h1(L):null}
  const lc=check&&!!L&&(!bs||lh!==bs.lh),rc=rf?(!bs||rf.h!==bs.rh):false;
  if(!rf){if(L&&(L.length||bs)){await putJson(remote,'x_'+id,JSON.stringify(L),lh);S.st.x[id]={lh,rh:lh,e:ebase(L)}}continue}
  if(bs&&!lc&&!rc)continue;
  if(!check){L=await rd(id);lh=L?h1(L):null}
  if(!L){if(can){const R=await getJson(remote,'x_'+id);if(Array.isArray(R)){await y.kv.set('exam:'+id,R);S.st.x[id]={lh:h1(R),rh:rf.h,e:ebase(R)}}}continue}
  if(rf.h===lh){S.st.x[id]={lh,rh:lh,e:ebase(L)};continue}
  if(lc&&!rc&&bs){await putJson(remote,'x_'+id,JSON.stringify(L),lh);S.st.x[id]={lh,rh:lh,e:ebase(L)};continue}
  if(!can)continue;
  const R=await getJson(remote,'x_'+id);if(!Array.isArray(R))continue;
  const M=mergeExams(bs&&bs.e,L,R),hm=h1(M);
  if(hm!==lh)await y.kv.set('exam:'+id,M);
  if(hm!==rf.h)await putJson(remote,'x_'+id,JSON.stringify(M),hm);
  S.st.x[id]={lh:hm,rh:hm,e:ebase(M)}}}

/* --- colores del modo «Enséñalo» (se aplican al abrir la app) --- */
async function syncSlots(remote,dirty,can){
 const y=ST(),v=await y.kv.get('teach-slots-2'),L=Array.isArray(v)?v:null,lh=L?h1(L):null,rf=remote.get('s_slots'),bs=S.st.sl;
 if(!rf){if(L){await putJson(remote,'s_slots',JSON.stringify(L),lh);S.st.sl={lh,rh:lh}}return}
 if(bs&&lh===bs.lh&&rf.h===bs.rh)return;
 if(rf.h===lh){S.st.sl={lh,rh:lh};return}
 const lc=L&&(!bs||lh!==bs.lh),rc=!bs||rf.h!==bs.rh;
 if(lc&&!rc){await putJson(remote,'s_slots',JSON.stringify(L),lh);S.st.sl={lh,rh:lh}}
 else if(lc&&rc){await putJson(remote,'s_slots',JSON.stringify(L),lh);S.st.sl={lh,rh:lh}}
 else if(can){const R=await getJson(remote,'s_slots');if(Array.isArray(R)){await y.kv.set('teach-slots-2',R);S.st.sl={lh:h1(R),rh:rf.h}}}}

async function syncLib(remote){
 const items=await blLoad(),K=S.bl||(S.bl={}),loc=new Map(items.map(x=>[x.id,x])),ids=new Set([...loc.keys(),...Object.keys(K)]);
 for(const nm of remote.keys())if(nm.startsWith('l_'))ids.add(nm.slice(2));
 const borr=new Set(jget('lienzo-bl-del',[]));
 if(!items.length&&Object.keys(K).length>1)for(const k in K)if(!borr.has(k))delete K[k]; /* base vaciada: se descarga, no se borra Drive (salvo lo que tú borraste) */
 await pool(ids,async id=>{const it=loc.get(id),rf=remote.get('l_'+id),b=K[id],h=it?cyrb(it.name):null;
  const push=async()=>{const data=await new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(it.blob)});await putJson(remote,'l_'+id,JSON.stringify({...it,blob:data}),h);K[id]=h};
  const pull=async()=>{const o=await getJson(remote,'l_'+id);o.blob=await(await fetch(o.blob)).blob();if(!await blTx('readwrite',t=>{t.put(o)}))throw new Error('biblioteca');const i=BL.items.findIndex(x=>x.id===id);i<0?BL.items.unshift(o):BL.items[i]=o;K[id]=rf.h};
  if(it&&rf){if(rf.h===h)K[id]=h;else if(b&&h===b)await pull();else await push()}
  else if(it){if(b&&h===b){if(!await blTx('readwrite',t=>{t.delete(id)}))return;const i=BL.items.indexOf(it);if(i>=0)BL.items.splice(i,1);delete K[id]}else await push()}
  else if(rf){if(b&&rf.h===b){await del(rf.id);remote.delete('l_'+id);delete K[id]}else await pull()}
  else delete K[id]},4)}
/* notas de texto (herramienta «Notas»): un archivo por nota; al borrar queda la marca 'del' */
async function syncNotas(remote){
 const N=window.LZNOTAS;if(!N)return;
 const loc=new Map((await N.todas()).map(n=>[String(n.id),n])),K=S.st.nt||(S.st.nt={}),ids=new Set([...loc.keys(),...Object.keys(K)]);
 for(const nm of remote.keys())if(nm.startsWith('apunte_'))ids.add(nm.slice(7));
 if(!loc.size&&Object.values(K).filter(h=>h!=='del').length>1)for(const k in K)delete K[k]; /* base vaciada: se descarga, no se borra Drive */
 let cambio=false;
 for(const id of ids){
  const L=loc.get(id),rf=remote.get('apunte_'+id),b=K[id],lh=L?h1(L):'del';
  const push=async()=>{await putJson(remote,'apunte_'+id,JSON.stringify(L||null),lh);K[id]=lh};
  const pull=async()=>{const R=rf.h==='del'?null:await getJson(remote,'apunte_'+id);if(R){await N.guardar(R);K[id]=h1(R)}else{if(L)await N.quitar(L.id);K[id]='del'}cambio=true};
  if(!rf){if(L)await push();else delete K[id]}
  else if(rf.h===lh)K[id]=lh;
  else if(b&&lh===b)await pull();
  else if(b&&rf.h===b)await push();
  else if(!L)await pull();
  else if(rf.h==='del')await push();
  else{await N.guardar({...L,id:typeof L.id==='number'?Date.now():L.id+'-copia',t:L.t+' (copia)'});await pull()} /* cambiada en los dos aparatos: se conservan ambas */
 }
 if(cambio)N.refrescar()}
async function syncStudy(remote){
 const y=ST();if(!y)return;
 await y.ready;
 if(!y.healthy())return;              /* si algo no se pudo leer en este aparato, no se toca nada de Drive */
 const can=!y.uiOpen()||y.idle(),dirty=takeDirty();let hard=null;
 for(const[nm,fn]of[['mazos',syncDecks],['metas',syncMeta],['historial',syncLog],['leitner',syncLT],['exámenes',syncExams],['biblioteca',syncLib],['notas',syncNotas]]){
  try{await fn(remote,dirty,can)}
  catch(e){if(e instanceof AuthErr||isNet(e)||(e&&e.status)||!navigator.onLine){hard=e;break}DIRTY.all=true;console.warn('drive/'+nm,e);S.err=nm+': '+String(e&&e.message||e).slice(0,100)}}
 if(hard){putBack(dirty);throw hard}
 if(y.uiOpen()&&y.idle()){const sig=cyrb(JSON.stringify([S.st.d,S.st.m&&S.st.m.lh,y.counts()]));if(S.sig&&sig!==S.sig)y.redraw();S.sig=sig}}

/* ---------- ciclo ---------- */
let EDITS=0,CHG=0,seenSig='',fullAt=0,skipped=false,hold=0,busy=false,again=false,inSync=false,timer=0,state='off',label='';
function paint(){const b=$$('lcd');if(!b)return;const sp=b.querySelector('span');
 const T={off:'Conectar Drive',ok:'Drive ✓',sync:label||'Sincronizando…',err:'Drive: error',auth:'Reconectar Drive',net:'Drive: sin conexión'};
 if(sp)sp.textContent=T[S.on?state:'off'];b.dataset.st=S.on?state:'off'}
const setSt=(s,l)=>{state=s;label=l||'';paint()};
function kick(ms){clearTimeout(timer);timer=setTimeout(cycle,ms==null?400:ms)}
let touchAt=0,ranAt=0;
for(const ev of['pointerdown','pointermove','pointerup','wheel','touchmove'])addEventListener(ev,()=>{touchAt=Date.now()},{capture:true,passive:true});
async function cycle(){
 if(!S.on)return;if(busy){again=true;return}
 if(Date.now()-touchAt<900&&Date.now()-ranAt<8000){kick(500);return}
 ranAt=Date.now();
 if(!lib||!ready||(typeof cur!=='undefined'&&cur)||(typeof ptrs!=='undefined'&&ptrs.size)){kick(600);return}
 busy=true;inSync=true;if(state!=='ok')setSt('sync');S.err='';
 try{
  if(typeof dirty!=='undefined'&&dirty)saveNow();
  const remote=await remoteMap();
  const sig=EDITS+'|'+CHG;if(sig===seenSig&&Date.now()-fullAt<6000){setSt('ok');return}
  skipped=false;
  await syncStructure(remote);
  const order=lib.notes.slice().sort((a,b)=>(b.id===lib.cur)-(a.id===lib.cur));
  let bad='';const one=async n=>{if(!lib.notes.some(x=>x.id===n.id))return;try{await syncNote(n,remote)}catch(e){if(e instanceof AuthErr||isNet(e)||(e&&e.status===403)||!navigator.onLine)throw e;bad='nota '+n.name+': '+String(e&&e.message||e).slice(0,80)}};
  if(order.length)await one(order[0]); /* primero la nota que estás viendo */
  await syncStudy(remote);
  for(let i=1;i<order.length;i+=2)await Promise.all(order.slice(i,i+2).map(one));
  S.kn=lib.notes.map(n=>n.id);S.kf=lib.folders.map(f=>f.id);S.last=Date.now();S.err=bad||S.err;persist();
  if(fullH(metaOf(),S.gone)!==S.sh)again=true;
  if(!again&&!skipped){seenSig=sig;fullAt=Date.now()}else seenSig='';
  setSt('ok')}
 catch(e){
  if(e&&(e.status===403||e.status===429||e.status>=500))hold=Date.now()+30000;
  if(e instanceof AuthErr){S.err='sesión: '+String(e.message).replace(/\s+/g,' ').slice(0,160)+(tokFail?' | guardado: '+tokFail:'');tokSet(null);setSt('auth');tell('Drive '+S.err)}
  else if(e&&e.status===403){S.err='Drive: sin permiso o sin espacio';setSt('err');tell('Drive: sin permiso o sin espacio en tu cuenta')}
  else if(isNet(e)||!navigator.onLine)setSt('net');
  else{S.err=String(e&&e.message||e).slice(0,120);setSt('err');console.warn('drive',e)}
  persist()}
 finally{busy=false;inSync=false;if(again){again=false;kick(500)}}}

/* ---------- ganchos: cualquier guardado dispara la subida ---------- */
(function hook(){
 const a=window.saveNow,b=window.saveLib;
 if(typeof a==='function')window.saveNow=function(){EDITS++;uids();const r=a.apply(this,arguments);if(S.on&&!inSync)kick();return r};
 if(typeof b==='function')window.saveLib=function(){if(!inSync)EDITS++;stamp();const r=b.apply(this,arguments);if(S.on&&!inSync)kick();return r};
 const first=setInterval(()=>{if(typeof ready!=='undefined'&&ready&&lib){clearInterval(first);for(const o of[...lib.notes,...lib.folders])SIG.set(o.id,sig(o))}},200);
 const hs=()=>{const y=ST();if(!y)return false;y.onWrite(onStudyWrite);y.onClose(()=>{EDITS++;if(S.on)kick(300)});return true};
 if(!hs()){let n=0;const t=setInterval(()=>{if(hs()||++n>40)clearInterval(t)},500)}
})();
setInterval(()=>{if(S.on&&!document.hidden&&navigator.onLine&&!busy&&Date.now()>hold)kick(0)},1000);
document.addEventListener('visibilitychange',()=>{if(S.on&&!document.hidden)kick(300)});
window.addEventListener('online',()=>{if(S.on)kick(500)});
window.addEventListener('pagehide',()=>{if(S.on&&typeof saveNow==='function'){try{saveNow(true)}catch(e){}}});

/* ---------- asistente de conexión y estado ---------- */
(function css(){const s=document.createElement('style');s.textContent=
 '.dft #lcd{flex:1 1 100%;white-space:nowrap}.dft #lcd[data-st="ok"] svg{color:#5eead4}.dft #lcd[data-st="err"],.dft #lcd[data-st="auth"]{color:#fbbf6a}.dft #lcd[data-st="sync"] svg{animation:lzdsp 1.2s linear infinite}'+
 '@keyframes lzdsp{50%{opacity:.35}}.lzd-p{font-size:14px;line-height:1.5;opacity:.85;margin:4px 6px 12px}.lzd-p b{font-weight:600}.lzd-i{width:100%;box-sizing:border-box;padding:12px 14px;border-radius:12px;border:1px solid var(--line);font-size:16px;color:inherit;background:var(--paper)}'+
 '.lzd-l{list-style:none;margin:2px 6px 12px;padding:0;font-size:14px;line-height:1.6}.lzd-l li::before{content:"✓  ";color:#5eead4}';
 document.head.appendChild(s)})();
const EMAIL=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function dlg(title,paras,o){o=o||{};return mkDlg(title,(b,done)=>{
 const p=document.createElement('div');p.className='lzd-p';p.innerHTML=paras;b.appendChild(p);
 if(o.list){const u=document.createElement('ul');u.className='lzd-l';for(const t of o.list){const li=document.createElement('li');li.textContent=t;u.appendChild(li)}b.appendChild(u)}
 let i=null;if(o.input){i=document.createElement('input');i.className='lzd-i';i.type=o.input.type||'text';i.placeholder=o.input.ph||'';i.value=o.input.val||'';i.autocomplete='off';i.autocapitalize='none';i.spellcheck=false;if(o.input.mode)i.inputMode=o.input.mode;b.appendChild(i)}
 const r=document.createElement('div');r.className='row';
 const ok=mkBtn(o.ok||'Aceptar',()=>{if(i){const v=i.value.trim();if(!o.input.test(v)){i.focus();i.style.borderColor='#e5484d';return}done(v)}else done(true)});
 r.append(ok,mkBtn(o.no||'Cancelar',()=>done(null)));b.appendChild(r);window.__dgCancel=()=>done(null);
 if(i){i.onkeydown=e=>{if(e.key==='Enter')ok.click()};setTimeout(()=>i.focus(),80)}})}
async function whoAmI(){try{const j=await(await gf(API+'/about?fields=user(emailAddress)')).json();return(j.user&&j.user.emailAddress||'').toLowerCase()}catch(e){return''}}
async function wizard(){
 if(!cid()){
  const v=await dlg('Conectar Google Drive','<b>Configuración única.</b> Falta el ID de cliente de Google de tu app. Pégalo aquí (la guía <b>GUIA-DRIVE.md</b> te dice cómo sacarlo en 5 minutos). Si lo escribes en <b>www/lienzo-config.js</b> antes de generar el APK, esta pregunta no vuelve a salir.',
   {input:{ph:'1234567890-abc….apps.googleusercontent.com',test:v=>/^[\w-]+\.apps\.googleusercontent\.com$/.test(v)},ok:'Guardar'});
  if(!v)return false;localStorage.setItem(LSC,v)}
 const email=await dlg('Conectar Google Drive','Escribe el <b>correo de tu cuenta de Google</b>. Se abrirá Google una sola vez para que lo autorices. Después todo se sincroniza solo entre tus dispositivos.',
  {input:{type:'email',ph:'tucorreo@gmail.com',val:S.email,mode:'email',test:v=>EMAIL.test(v)},list:['Notas, carpetas y papelera','Tarjetas didácticas y su progreso','Exámenes y dónde te quedaste','Diapositivas'],ok:'Conectar'});
 if(!email)return false;
 tokSet(null);RM=null;CT=null;
 if(!await connect(email))return false;
 const got=await whoAmI();
 if(got&&got!==email.toLowerCase()){
  const keep=await dlg('Cuenta distinta','Escribiste <b>'+email+'</b> pero entraste con <b>'+got+'</b>. ¿Usar <b>'+got+'</b>?',{ok:'Sí, usar esta',no:'Cancelar'});
  if(!keep){tokSet(null);return false}}
 S.email=got||email;S.on=1;S.st={d:{},x:{},g:{},m:null,lt:null,sl:null};S.n={};S.sh=null;S.rh=null;DIRTY.all=true;persist();return true}
async function manage(){
 const when=S.last?new Date(S.last).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}):'—';
 const v=await askPick('☁ '+(S.email||'Google Drive')+' · última sync '+when+(S.from?' · último cambio de '+S.from.dv+' a las '+new Date(S.from.t).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}):'')+(S.err?' · '+S.err:''),[{label:'🔄 Sincronizar ahora',v:'now'},{label:'👤 Cambiar de cuenta',v:'acct'},{label:'⏏ Desconectar',v:'off'}]);
 if(v==='now'){kick(0);tell('Sincronizando…')}
 else if(v==='acct'){if(await wizard()){setSt('sync');kick(200)}}
 else if(v==='off'&&await askYes('¿Desconectar Drive? Tus notas y tarjetas en este dispositivo no se borran.')){S.on=0;S.n={};S.sh=null;S.rh=null;S.st={d:{},x:{},g:{},m:null,lt:null,sl:null};tokSet(null);RM=null;CT=null;persist();setSt('off')}}
function mount(){
 const ft=document.querySelector('.dft');if(!ft||$$('lcd'))return;
 const b=document.createElement('button');b.id='lcd';b.title='Sincronizar con Google Drive';
 b.innerHTML='<svg class="ic" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 18a4 4 0 0 1-.6-7.96A6 6 0 0 1 18 9.6 4.2 4.2 0 0 1 17.5 18Z"/></svg><span>Conectar Drive</span>';
 b.onclick=async()=>{
  if(!S.on||state==='auth'){if(await wizard()){setSt('sync');kick(200);tell('Drive conectado: notas, tarjetas y exámenes se sincronizan solos')}return}
  manage()};
 ft.appendChild(b);paint()}
mount();document.addEventListener('DOMContentLoaded',mount);
(async()=>{
 try{if(FSP()&&!(S.on&&tokGet())){const d=JSON.parse((await FSP().readFile(DISK)).data);
  if(d&&d.s&&d.s.on&&d.t&&d.t.rt){Object.assign(S,d.s);tokMem=d.t}}}catch(e){/* todavía no hay copia */}
 diskReady=true;if(S.on){saveDisk();setSt('ok');setTimeout(()=>kick(0),300)}})();
window.lienzoDrive={run:cycle,sync:()=>kick(0),status:()=>({on:!!S.on,state,last:S.last,err:S.err}),_S:S,_dirty:DIRTY};
})();

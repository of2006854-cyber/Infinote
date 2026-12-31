
/* ===== ESTUDIO: Tarjetas · Presentación · Enséñalo (módulo independiente) ===== */
(()=>{'use strict';try{
const E=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
const ICO={search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
cards:'<rect x="3" y="7" width="14" height="12" rx="2.2"/><path d="M7 4h11a3 3 0 0 1 3 3v8"/>',
present:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8M10.5 8.2v4.6l4-2.3z"/>',
teach:'<path d="M3 9.5l9-5 9 5-9 5z"/><path d="M7 12v4.5c0 1.4 2.3 2.8 5 2.8s5-1.4 5-2.8V12M21 9.5V15"/>',
plus:'<path d="M12 5v14M5 12h14"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',back:'<path d="M15 5l-7 7 7 7"/>',
trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12h10l1-12M9 7V4h6v3"/>',play:'<path d="M7 5l12 7-12 7z"/>',
left:'<path d="M15 5l-7 7 7 7"/>',right:'<path d="M9 5l7 7-7 7"/>',
down:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',up:'<path d="M12 16V5M7 9l5-5 5 5M5 20h14"/>',
undo:'<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',redo:'<path d="M15 14l5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/>',
eraser:'<path d="M7 21h12"/><path d="M5.2 13.3l8.1-8.1a2 2 0 0 1 2.8 0l2.7 2.7a2 2 0 0 1 0 2.8L11.6 19H8.4l-3.2-3.2a2 2 0 0 1 0-2.5z"/>',
check:'<path d="M5 12.5l4.5 4.5L19 7"/>',dots:'<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>',
copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
edit:'<path d="M4 20l1-4L16 5l3 3L8 19z"/>',img:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-9 9"/>',
frame:'<path d="M6 3v15h15M3 6h15v15"/>',sel:'<rect x="4" y="4" width="16" height="16" rx="2" stroke-dasharray="3 3"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/>',
move:'<path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/>',
grip:'<circle cx="9" cy="6" r="1.3"/><circle cx="15" cy="6" r="1.3"/><circle cx="9" cy="12" r="1.3"/><circle cx="15" cy="12" r="1.3"/><circle cx="9" cy="18" r="1.3"/><circle cx="15" cy="18" r="1.3"/>',
flip:'<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/>',
shuffle:'<path d="M3 7h3c5 0 5 10 10 10h5M3 17h3c1.5 0 2.600-.700 3.600-1.800M21 7h-5c-1.500 0-2.600.700-3.600 1.800M18 4l3 3-3 3M18 14l3 3-3 3"/>',
eye:'<path d="M2 12s3.500-7 10-7 10 7 10 7-3.500 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
board:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M7 20l2-3M17 20l-2-3M7 10c2-2 3 2 5 0s3-1 5 0"/>',
pen:'<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/>',size:'<path d="M4 8h16M4 13h16M4 19h16" stroke-width="2.5"/>',trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5v1a3 3 0 0 0 3 3M16 6h3v1a3 3 0 0 1-3 3M12 13v4M8 20h8M10 17h4"/>'};
const ic=(n,z=20)=>'<svg viewBox="0 0 24 24" width="'+z+'" height="'+z+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(ICO[n]||'')+'</svg>';
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const loadI=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(new Error('img'));i.src=src});
const toBlob=(c,t,q)=>new Promise(r=>c.toBlob(r,t||'image/png',q));
const fileSafe=s=>String(s||'archivo').replace(/[^\w\- áéíóúñÁÉÍÓÚÑ]/g,'').trim().replace(/\s+/g,'-').slice(0,60)||'archivo';
const noteInfo=()=>{const n=(typeof lib!=='undefined'&&lib&&lib.notes)?lib.notes.find(x=>x.id===lib.cur):null;return{id:(lib&&lib.cur)||'n0',name:n?n.name:'Nota'}};
const bgNow=()=>(typeof dark!=='undefined'&&dark)?'#20242B':'#FAFAF7';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

/* gancho de sincronización: avisa qué claves se escriben (lo usa el módulo de Drive) */
const SYH={fn:null,cl:null,w(k){if(this.fn)try{this.fn(String(k))}catch(e){}}};

/* toast propio (el de la app queda detrás del panel) */
let _tt;const toastEl=E('div','es-toast');document.body.appendChild(toastEl);
function T(msg){toastEl.textContent=msg;toastEl.classList.add('on');clearTimeout(_tt);_tt=setTimeout(()=>toastEl.classList.remove('on'),2600)}

/* almacenamiento (IndexedDB con copia en localStorage) */
const idbP=new Promise(r=>{try{const q=indexedDB.open('lienzo-estudio',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onsuccess=()=>r(q.result);q.onerror=()=>r(null);q.onblocked=()=>r(null)}catch(e){r(null)}});
async function kvGet(k){const d=await idbP;if(d){try{const v=await new Promise((ok,no)=>{const t=d.transaction('kv').objectStore('kv').get(k);t.onsuccess=()=>ok(t.result);t.onerror=()=>no()});if(v!==undefined)return v}catch(e){}}try{const s=localStorage.getItem('es:'+k);if(s)return JSON.parse(s)}catch(e){}return undefined}
async function kvSet(k,v){SYH.w(k);const d=await idbP;let ok=false;if(d){try{await new Promise((res,no)=>{const t=d.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=()=>res();t.onerror=()=>no();t.onabort=()=>no()});ok=true}catch(e){}}
 let ls=false;try{const s=JSON.stringify(v);if(s.length<4e5){localStorage.setItem('es:'+k,s);ls=true}else if(ok)localStorage.removeItem('es:'+k)}catch(e){}
 if(!ok&&!ls){T('No se pudo guardar: almacenamiento no disponible o lleno');return false}return true}
async function kvDel(k){SYH.w(k);const d=await idbP;if(d){try{await new Promise((res,no)=>{const t=d.transaction('kv','readwrite');t.objectStore('kv').delete(k);t.oncomplete=()=>res();t.onerror=()=>no();t.onabort=()=>no()})}catch(e){}}try{localStorage.removeItem('es:'+k)}catch(e){}}
async function kvKeys(p){const d=await idbP;if(!d)return[];try{return await new Promise((ok,no)=>{const t=d.transaction('kv').objectStore('kv').getAllKeys(IDBKeyRange.bound(p,p+'￿'));t.onsuccess=()=>ok(t.result.map(String));t.onerror=()=>no()})}catch(e){return[]}}

/* ---------- ventanas modales ---------- */
function modal(title,build,o={}){return new Promise(res=>{
 const sc=E('div','es-md'+(o.sheet?' sheet':'')),bx=E('div','es-mb'+(o.wide?' wide':'')),h=E('div','es-mh'),body=E('div','es-mbd'),ft=E('div','es-mf');
 if(title)h.append(E('div','es-mt',title));else h.style.display='none';
 bx.append(h,body,ft);sc.append(bx);
 const done=v=>{if(!sc.isConnected)return;sc.remove();removeEventListener('keydown',kd,true);res(v)};
 const kd=e=>{if(e.key==='Escape'){const all=document.querySelectorAll('.es-md');if(all[all.length-1]!==sc)return;e.stopImmediatePropagation();e.preventDefault();done(null)}};
 addEventListener('keydown',kd,true);
 sc.addEventListener('pointerdown',e=>{if(e.target===sc&&!o.sticky)done(null)});
 sc.addEventListener('wheel',e=>e.stopPropagation(),{passive:true});
 if(!root.hidden&&root.classList.contains('cx'))sc.classList.add('cx',...['cx2','cx-l'].filter(k=>root.classList.contains(k)));document.body.appendChild(sc);build(body,ft,done)})}
const mbtn=(txt,fn,cls,icon)=>{const b=E('button',cls||'');b.type='button';if(icon)b.innerHTML=ic(icon,18);b.append(document.createTextNode(txt));b.onclick=fn;return b};
const confirmM=(title,msg,ok,danger)=>modal(title,(b,f,done)=>{b.append(E('div',null,msg));f.append(mbtn('Cancelar',()=>done(false)),mbtn(ok||'Aceptar',()=>done(true),danger===false?'pri':'dng'))},{sheet:innerWidth<600});
const promptM=(title,val,o={})=>modal(title,(b,f,done)=>{const i=o.multi?E('textarea'):E('input');if(!o.multi)i.type='text';i.value=val||'';i.placeholder=o.ph||'';if(o.multi)i.rows=o.rows||8;i.style.userSelect='text';b.append(i);
 if(o.hint)b.append(E('div',null,o.hint));
 f.append(mbtn('Cancelar',()=>done(null)),mbtn(o.ok||'Aceptar',()=>done(i.value),'pri'));setTimeout(()=>{i.focus();if(!o.multi)i.select()},80);
 if(!o.multi)i.onkeydown=e=>{if(e.key==='Enter')done(i.value)}},{wide:!!o.multi});
function sheet(title,items){return modal(title,(b,f,done)=>{for(const it of items){const x=E('button','es-opt'+(it.danger?' dng':'')+(it.go?' go':''));x.type='button';x.innerHTML=(it.icon?ic(it.icon,22):'')+'<span class="tt"><span>'+'</span><span class="s"></span></span>';x.querySelector('.tt>span').textContent=it.label;x.querySelector('.s').textContent=it.sub||'';if(!it.sub)x.querySelector('.s').remove();x.onclick=()=>done(it.v);b.append(x)}
 f.append(mbtn('Cancelar',()=>done(null)))},{sheet:innerWidth<600})}
function pickFile(accept){return new Promise(res=>{const i=document.createElement('input');i.type='file';i.accept=accept||'';i.style.cssText='position:fixed;left:-999px;opacity:0';i.onchange=()=>{res(i.files&&i.files[0]||null);setTimeout(()=>i.remove(),500)};i.addEventListener('cancel',()=>{res(null);i.remove()});document.body.appendChild(i);i.click()})}
async function imgFromFile(f,max){const u=URL.createObjectURL(f);try{const im=await loadI(u),sc=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.naturalWidth*sc));c.height=Math.max(1,Math.round(im.naturalHeight*sc));const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.86)}finally{URL.revokeObjectURL(u)}}
async function download(blob,name){try{await saveFile(blob,name)}catch(e){T('No se pudo guardar el archivo')}}

/* ---------- panel principal ---------- */
const root=E('div','es-root');root.hidden=true;root.tabIndex=-1;
const hd=E('div','es-hd'),bd=E('div','es-bd');const scrim=E('div','es-scrim');root.append(hd,bd,scrim);document.body.appendChild(root);
const peek=on=>root.classList.toggle('es-peek',on),fullOff=()=>root.classList.remove('es-full','es-peek');
scrim.onclick=()=>peek(false);hd.addEventListener('click',e=>{if(e.target.closest('button'))peek(false)});
root.addEventListener('wheel',e=>e.stopPropagation(),{passive:true});
let KEYH=null,ONCLOSE=null;
addEventListener('keydown',e=>{if(root.hidden||!KEYH)return;if(document.querySelector('.es-md'))return;const t=e.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'))return;if(KEYH(e)){e.preventDefault();e.stopPropagation()}},true);
function ibtn(icon,fn,title,cls){const b=E('button','ib'+(cls?' '+cls:''));b.type='button';b.innerHTML=ic(icon,21);b.title=title||'';b.setAttribute('aria-label',title||icon);b.onclick=fn;return b}
function tbtn(icon,label,fn,cls){const b=E('button',cls||'');b.type='button';b.innerHTML=(icon?ic(icon,18):'');b.append(document.createTextNode(label));b.onclick=fn;return b}
let fsMine=false;const fsOn=()=>{const h=document.documentElement;if(!document.fullscreenElement&&h.requestFullscreen){fsMine=true;h.requestFullscreen({navigationUI:'hide'}).catch(()=>{fsMine=false})}},fsOff=()=>{if(fsMine){fsMine=false;if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}};
function header(title,o={}){root.classList.remove('sl-scr','tc-scr','tc-full');if(o.sub!=='Estudiando')fsOff();fullOff();hd.classList.remove('ex-hd','ex-gone');root.querySelector('.es-selbar')?.remove();hd.innerHTML='';hd.append(o.back?ibtn('back',o.back,'Atrás'):ibtn('close',closeRoot,'Cerrar'));const t=E('div','es-t');t.textContent=title;if(o.sub){const s=E('small');s.textContent=o.sub;t.append(s)}hd.append(t);const r=E('div','es-ra');for(const a of o.actions||[])r.append(a);hd.append(r)}
function openRoot(){root.classList.remove('cx');fullOff();try{closePop()}catch(e){}root.hidden=false;root.focus({preventScroll:true})}
function closeRoot(){fsOff();flushStudy();root.hidden=true;bd.innerHTML='';bd.className='es-bd';KEYH=null;const f=ONCLOSE;ONCLOSE=null;if(f)try{f()}catch(e){}if(SYH.cl)setTimeout(()=>{try{SYH.cl()}catch(e){}},250)}
function body(flat){bd.innerHTML='';bd.className='es-bd'+(flat?' flat':'');bd.scrollTop=0;return bd}

/* ---------- render de una zona del lienzo (usa el mismo motor que el PNG de la app) ---------- */
let bodyCache=null;
const imOK=s=>{const im=IM.get(s.src);return!!(im&&im.complete&&im.naturalWidth)};
/* El texto y los rellenos son máscaras que se tiñen con su color; si la imagen aún no se cargó, buildHtml devuelve la máscara sin teñir (blanca) y el recuadro sale en blanco.
   Se espera a que carguen antes de renderizar y no se guarda en caché un resultado incompleto. */
async function ensureIM(){const ps=[];for(const s of strokes){if(!(s&&s.img&&s.src))continue;getIm(s.src);if(imOK(s))continue;const im=IM.get(s.src);ps.push(new Promise(r=>{im.addEventListener('load',r,{once:true});im.addEventListener('error',r,{once:true})}))}
 if(ps.length){await Promise.race([Promise.all(ps),new Promise(r=>setTimeout(r,4000))]);bodyCache=null}}
function svgBody(){if(bodyCache!==null)return bodyCache;let h='';try{h=buildHtml()}catch(e){}const mm=/<g id="g">([\s\S]*)<\/g><\/svg><script>/.exec(h);const r=mm?mm[1]:'';if(strokes.every(s=>!(s&&s.img&&s.src)||imOK(s)))bodyCache=r;return r}
let bodyIdx=null;
function bodyItems(){const src=svgBody();if(bodyIdx&&bodyIdx.src===src)return bodyIdx.it;
 const raw=[];for(const ln of src.split('\n')){if(!ln)continue;if(ln.startsWith('</a>')&&raw.length)raw[raw.length-1]+='\n'+ln;else raw.push(ln)}
 const it=raw.map(t=>{let x0=1/0,y0=1/0,x1=-1/0,y1=-1/0,ok=false,safe=true;
  const add=(x,y)=>{if(!isFinite(x)||!isFinite(y)){safe=false;return}ok=true;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y};
  for(const m of t.matchAll(/<(path|image|rect)\b([^>]*)>/g)){const at=m[2],num=k=>{const q=new RegExp('(?:^|\\s)'+k+'="([^"]*)"').exec(at);return q?+q[1]:null};
   if(m[1]==='path'){const d=/(?:^|\s)d="([^"]*)"/.exec(at);if(!d||/[^MLQZ\d\s.e+-]/.test(d[1])){safe=false;continue}
    const v=(d[1].match(/-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/g)||[]).map(Number),pad=(num('stroke-width')||0)*2+2;
    for(let k=0;k+1<v.length;k+=2){add(v[k]-pad,v[k+1]-pad);add(v[k]+pad,v[k+1]+pad)}}
   else{const w=num('width'),h=num('height'),tr=/transform="matrix\(([^)]*)\)"/.exec(at);if(w===null||h===null){safe=false;continue}
    if(tr){const M=tr[1].trim().split(/[\s,]+/).map(Number);if(M.length!==6){safe=false;continue}for(const[px,py]of[[0,0],[w,0],[0,h],[w,h]])add(M[0]*px+M[2]*py+M[4],M[1]*px+M[3]*py+M[5])}
    else if(/transform=/.test(at))safe=false;
    else{const x=num('x')||0,y=num('y')||0;add(x,y);add(x+w,y+h)}}}
  return{t,b:safe&&ok?[x0,y0,x1,y1]:null}});
 bodyIdx={src,it};return it}
function bodyFor(r){const mx=r.w*.02+4,my=r.h*.02+4,o=[];
 for(const e of bodyItems()){const b=e.b;if(!b||(b[2]>=r.x-mx&&b[0]<=r.x+r.w+mx&&b[3]>=r.y-my&&b[1]<=r.y+r.h+my))o.push(e.t)}
 return o.join('\n')}
const noteRect=(m=40)=>{const b=bbox();return{x:b.x0-m,y:b.y0-m,w:Math.max(20,b.x1-b.x0+2*m),h:Math.max(20,b.y1-b.y0+2*m)}};
const hasInk=()=>Array.isArray(strokes)&&strokes.length>0;
const rrImgs=new Map();
function rrLoad(href){let p=rrImgs.get(href);if(!p){if(rrImgs.size>60)rrImgs.clear();p=new Promise(r=>{const im=new Image();im.onload=()=>{(im.decode?im.decode().catch(()=>{}):Promise.resolve()).then(()=>r(im))};im.onerror=()=>r(null);im.src=href});rrImgs.set(href,p)}return p}
/* Las imágenes (texto, fotos, rellenos) se dibujan directo en el canvas: un SVG cargado como <img> a veces se pinta antes de decodificar las imágenes incrustadas y la captura salía en blanco. */
async function renderRegion(rect,pw,ph,bg){
 await ensureIM();
 const sc=Math.min(pw/rect.w,ph/rect.h),rw=Math.max(1,Math.round(rect.w*sc)),rh=Math.max(1,Math.round(rect.h*sc)),ox=Math.round((pw-rw)/2),oy=Math.round((ph-rh)/2),f=n=>Math.round(n*100)/100;
 const IMG=/<image width="([^"]*)" height="([^"]*)" href="([^"]*)" transform="matrix\(([^)]*)\)"\s*\/>/g,imgs=[];
 const vec=bodyFor(rect).replace(IMG,(m,w,h,href,M)=>{imgs.push({w:+w,h:+h,href,M:M.trim().split(/[\s,]+/).map(Number)});return''});
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+rw+'" height="'+rh+'" viewBox="'+f(rect.x)+' '+f(rect.y)+' '+f(rect.w)+' '+f(rect.h)+'"><style>path{fill:none;stroke-linecap:round;stroke-linejoin:round}</style>'+vec+'</svg>';
 const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));
 try{const c=document.createElement('canvas');c.width=pw;c.height=ph;const g=c.getContext('2d');if(bg){g.fillStyle=bg;g.fillRect(0,0,pw,ph)}
  const loaded=await Promise.all(imgs.map(i=>rrLoad(i.href)));
  g.imageSmoothingQuality='high';
  imgs.forEach((i,k)=>{const im=loaded[k];if(!im||i.M.length!==6||i.M.some(v=>!isFinite(v)))return;const[a,b2,c2,d,e,f2]=i.M;
   g.save();g.beginPath();g.rect(ox,oy,rw,rh);g.clip();g.setTransform(sc*a,sc*b2,sc*c2,sc*d,ox+(e-rect.x)*sc,oy+(f2-rect.y)*sc);g.drawImage(im,0,0,i.w,i.h);g.restore()});
  const im=await loadI(url);g.drawImage(im,ox,oy,rw,rh);return c}finally{URL.revokeObjectURL(url)}}

/* ---------- selector de recuadro sobre el lienzo (visor fijo: mueves el lienzo por debajo) ---------- */
function pickRegion(o={}){return new Promise(res=>{
 if(!hasInk()&&!o.allowEmpty){T('Tu lienzo está vacío: escribe o dibuja primero');res(null);return}
 const tbEl=document.querySelector('.tb'),top0=(tbEl?tbEl.getBoundingClientRect().bottom:56)+10;
 const ov=E('div','es-pk'),fr=E('div','es-fr'),lab=E('div','es-frl'),bar=E('div','es-pkb');
 const mv=E('div','es-mv');mv.innerHTML=ic('move',15)+'<span>Mover</span>';fr.append(mv);
 for(const h of['nw','n','ne','e','se','s','sw','w']){const d=E('div','es-h '+h);d.dataset.h=h;fr.append(d)}fr.append(lab);ov.append(fr,bar);
 let ratio=o.ratio===undefined?16/9:o.ratio,added=0,R={l:0,t:0,w:200,h:120},B={l:8,t:top0,r:innerWidth-8,b:innerHeight-190};
 let boxMode=true;const prevTool=tool;try{setTool('view')}catch(e){}
 const hint=E('div','hint',o.hint||'Mueve y haz zoom al lienzo con los dedos; el recuadro se queda fijo.');
 const chips=E('div','rw'),btns=E('div','rw');
 const RT=[['16:9',16/9],['4:3',4/3],['Libre',0]];const chipEls=[];
 if(o.ratios!==false){for(const[n,v]of RT){const b=E('button','sm',n);b.type='button';b.onclick=()=>{ratio=v;fit();paint()};b._v=v;chips.append(b);chipEls.push(b)}}
 const cancel=mbtn('Cancelar',()=>fin(null),'sm'),all=mbtn('Todo',()=>{const r=noteRect();let w=r.w,h=r.h;if(ratio){const a=w/h;if(a<ratio){const nw=h*ratio;r.x-=(nw-w)/2;w=nw}else{const nh=w/ratio;r.y-=(nh-h)/2;h=nh}}r.w=w;r.h=h;take(r)},'sm');
 const ok=mbtn(o.multi?'Añadir':'Capturar',()=>take(world()),'pri sm','check');
 const md=mbtn('Mover: recuadro',()=>{boxMode=!boxMode;md.textContent='Mover: '+(boxMode?'recuadro':'lienzo');paint()},'sm');btns.append(md,cancel);if(o.allBtn!==false&&hasInk())btns.append(all);btns.append(ok);if(o.multi)btns.append(mbtn('Listo',()=>fin(added),'sm'));
 bar.append(hint);if(o.ratios!==false)bar.append(chips);btns.style.flexWrap='wrap';bar.append(btns);
 document.body.appendChild(ov);document.body.classList.add('es-pick');
 B.b=innerHeight-bar.offsetHeight-22-(parseFloat(getComputedStyle(bar).bottom)||0);
 function fit(){R.w=clamp(R.w,60,B.r-B.l);R.h=clamp(R.h,60,B.b-B.t);if(ratio){if(R.w/R.h>ratio)R.w=R.h*ratio;else R.h=R.w/ratio;if(R.h>B.b-B.t){R.h=B.b-B.t;R.w=R.h*ratio}if(R.w>B.r-B.l){R.w=B.r-B.l;R.h=R.w/ratio}}R.l=clamp(R.l,B.l,B.r-R.w);R.t=clamp(R.t,B.t,B.b-R.h)}
 function paint(){fr.style.cssText='left:'+R.l+'px;top:'+R.t+'px;width:'+R.w+'px;height:'+R.h+'px';fr.style.pointerEvents=boxMode?'auto':'none';fr.style.touchAction='none';fr.classList.toggle('lock',!!ratio);chipEls.forEach(b=>b.classList.toggle('on',b._v===ratio));lab.textContent=ratio?'':'Libre'}
 const world=()=>({x:(R.l-view.x)/view.z,y:(R.t-view.y)/view.z,w:R.w/view.z,h:R.h/view.z});
 if(o.rect){R={l:o.rect.x*view.z+view.x,t:o.rect.y*view.z+view.y,w:o.rect.w*view.z,h:o.rect.h*view.z};if(!o.ratio&&o.ratio!==0)ratio=o.rect.w/o.rect.h}
 else{const aw=B.r-B.l,ah=B.b-B.t;R.w=aw*.86;R.h=ratio?R.w/ratio:ah*.6;if(R.h>ah*.9){R.h=ah*.9;if(ratio)R.w=R.h*ratio}R.l=B.l+(aw-R.w)/2;R.t=B.t+(ah-R.h)/2}
 fit();paint();
 let drag=null;
 fr.addEventListener('pointerdown',e=>{const h=e.target.closest('.es-h'),m=e.target.closest('.es-mv')||(boxMode?fr:null);if(!h&&!m)return;e.preventDefault();drag={id:e.pointerId,h:h?h.dataset.h:'mv',x:e.clientX,y:e.clientY,R:{...R}};(h||m).setPointerCapture(e.pointerId)});
 fr.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y,S=drag.R;
  if(drag.h==='mv'){R.l=clamp(S.l+dx,B.l,B.r-S.w);R.t=clamp(S.t+dy,B.t,B.b-S.h);paint();return}
  const h=drag.h,M=60,r=S.l+S.w,b=S.t+S.h;let nl=S.l,nt=S.t,nr=r,nb=b;const px=clamp(e.clientX,B.l,B.r),py=clamp(e.clientY,B.t,B.b);
  if(h.includes('w'))nl=Math.min(px,r-M);if(h.includes('e'))nr=Math.max(px,S.l+M);if(h.includes('n'))nt=Math.min(py,b-M);if(h.includes('s'))nb=Math.max(py,S.t+M);
  if(ratio&&h.length===2){let nw=nr-nl,nh=nb-nt;if(nw/ratio>nh)nh=nw/ratio;else nw=nh*ratio;const aw=h.includes('w')?r-B.l:B.r-S.l,ah=h.includes('n')?b-B.t:B.b-S.t;nw=Math.min(nw,aw,ah*ratio);nh=nw/ratio;nl=h.includes('w')?r-nw:S.l;nr=nl+nw;nt=h.includes('n')?b-nh:S.t;nb=nt+nh}
  R={l:nl,t:nt,w:nr-nl,h:nb-nt};paint()});
 const up=e=>{if(drag&&e.pointerId===drag.id)drag=null};fr.addEventListener('pointerup',up);fr.addEventListener('pointercancel',up);
 function take(r){if(o.multi){o.onAdd&&o.onAdd(r);added++;T('Diapositiva '+(o.count?o.count()+'':added)+' añadida · mueve el lienzo y añade otra');fr.animate([{opacity:.2},{opacity:1}],{duration:260});return}fin(r)}
 function fin(v){ov.remove();document.body.classList.remove('es-pick');try{setTool(prevTool)}catch(e){}bodyCache=null;res(v)}
})}

/* ======================= 1) TARJETAS DIDÁCTICAS ======================= */
let CARDS={v:1,fv:2,decks:[]},REFRESH=null;
const INT=[0,1,2,4,8,16,32],DAY=864e5,HR=36e5,MIN=6e4,MAXIMG=1100;
const LOGCH=500,LOGMAX=20000;
/* campos de progreso de una tarjeta (lo que restaura «Deshacer»; el contenido nunca se revierte) */
const PROGK=['box','due','seen','ok','S','D','lr','lrn','rl','st','lap','leech','ag','nw','bur','iv','hd','ea','fa','hg'];
const pSnap=c=>{const o={};for(const k of PROGK)if(c[k]!==undefined)o[k]=c[k];return o};
const pRestore=(c,o)=>{for(const k of PROGK)delete c[k];Object.assign(c,o)};
/* ===== Estado de guardado (cola ordenada, nunca dos escrituras a la vez) =====
   fv:2 → clave «cards» = manifiesto; «deck:<id>» = mazo con sus tarjetas; «clog:<n>» = bloques del historial.
   El formato anterior (todo en «cards») se lee igual y se respalda en «cards-v1-backup» antes de migrar. */
const SV={dirty:false,busy:false,err:'',q:Promise.resolve(),dd:new Set(),all:false,logFrom:Infinity,del:new Set(),touched:new Set(),logNew:[],legacy:false,okAt:0,loaded:false,logN:0,gc:false,lost:[],readFail:false};
/* Las imágenes y audios de las tarjetas se guardan aparte (cimg:<id>); el mazo solo guarda una referencia */
const IMGRE=/data:(?:image|audio)\/[a-z0-9.+-]+;base64,[A-Za-z0-9+\/=]+/g,IMGSV=new Set(),IMGW=new Map(),TKRE=/lienzo-img:([0-9a-z.]+)/g;
const imgId=x=>hsh(x).toString(36)+'.'+x.length.toString(36)+'.'+hsh(x.slice(x.length>>1)).toString(36);
const TOKC=new Map();
const tokS=x=>{if(typeof x!=='string'||x.indexOf('data:')<0)return x;const h=TOKC.get(x);if(h!==undefined&&h.ids.every(i=>IMGSV.has(i)||IMGW.has(i)))return h.r;
 const ids=[],r=x.replace(IMGRE,m=>{const id=imgId(m);ids.push(id);if(!IMGSV.has(id)&&!IMGW.has(id)){IMGW.set(id,kvSet('cimg:'+id,m).then(ok=>{if(!ok)throw new Error('img');IMGSV.add(id);IMGW.delete(id)},e=>{IMGW.delete(id);throw e}))}return'lienzo-img:'+id});
 if(TOKC.size>4000)TOKC.clear();TOKC.set(x,{r,ids});return r};
const IMGK=['qi','ai','qh','ah','qu','au','cz','ex'];
const liteDeck=d=>({...d,cards:d.cards.map(c=>{const o={...c};for(const k of IMGK)if(o[k])o[k]=tokS(o[k]);return o})});
async function untok(v){const ids=new Set();for(const d of v.decks)for(const c of d.cards||[])for(const k of IMGK)if(typeof c[k]==='string'&&c[k].indexOf('lienzo-img:')>=0)for(const m of c[k].matchAll(TKRE))ids.add(m[1]);
 if(!ids.size)return;const mp=new Map();await Promise.all([...ids].map(async id=>{const u=await kvGet('cimg:'+id);if(typeof u==='string'){mp.set(id,u);IMGSV.add(id)}}));
 for(const d of v.decks)for(const c of d.cards||[])for(const k of IMGK)if(typeof c[k]==='string'&&c[k].indexOf('lienzo-img:')>=0)c[k]=c[k].replace(TKRE,(m,id)=>mp.get(id)||'')}
/* ---- indicador de estado: Guardando / Guardado / Error ---- */
let svEl=null,svT=0;
function svUi(flash){if(flash){clearTimeout(svT);svT=setTimeout(()=>{svUi()},1700)}
 if(!svEl){svEl=E('button','es-sv');svEl.type='button';svEl.onclick=()=>{if(SV.err)persistCards()};document.body.appendChild(svEl)}
 /* solo se avisa si falla */const s=SV.err?'err':'';svEl.dataset.s=s;svEl.textContent=s?'⚠ Error al guardar · toca para reintentar':'';svEl.hidden=!s||(root.hidden&&s!=='err')}
let cdT=0;
const saveCards=dk=>{if(dk==='meta'){}else if(dk&&dk.id)SV.dd.add(dk.id);else SV.all=true;SV.dirty=true;SV.err='';clearTimeout(cdT);cdT=setTimeout(()=>{cdT=0;persistCards()},300);svUi()};
const persistCards=()=>(SV.q=SV.q.then(doPersist,doPersist));
const logDirty=i=>{SV.logFrom=Math.min(SV.logFrom,Math.max(0,Math.floor(i/LOGCH)))};
/* se recorta de a un bloque entero: así el historial completo se reescribe 1 vez cada LOGCH respuestas, no en cada una */
const trimLog=lg=>{if(lg.length>=LOGMAX+LOGCH){lg.splice(0,lg.length-LOGMAX);SV.logFrom=0}};
async function doPersist(){
 if(!SV.loaded)return true;
 const all=SV.all,ids=new Set(SV.dd),lf=SV.logFrom,dels=[...SV.del];
 if(!SV.dirty&&!all&&!ids.size&&lf===Infinity&&!dels.length)return true;
 const nT=SV.logNew.length,tch=new Set(SV.touched);
 SV.dirty=false;SV.all=false;SV.dd=new Set();SV.logFrom=Infinity;SV.del=new Set();SV.busy=true;svUi();
 try{
  if(SV.legacy){const old=await kvGet('cards');if(old&&Array.isArray(old.decks)&&!(await kvGet('cards-v1-backup'))){if(!await kvSet('cards-v1-backup',old))throw new Error('backup')}SV.legacy=false}
  const want=all?CARDS.decks:CARDS.decks.filter(d=>ids.has(d.id)),lites=want.map(liteDeck);
  const ip=[...IMGW.values()];await Promise.all(ip);                 /* primero los archivos multimedia */
  for(const L of lites)if(!await kvSet('deck:'+L.id,L))throw new Error('deck');
  const lg=CARDS.log||[],n=Math.ceil(lg.length/LOGCH);
  if(all||lf!==Infinity)for(let i=all?0:Math.min(lf,n);i<n;i++)if(!await kvSet('clog:'+i,lg.slice(i*LOGCH,(i+1)*LOGCH)))throw new Error('log');
  const man={fv:2,v:1,t:Date.now(),ids:[...CARDS.decks.map(d=>d.id),...SV.lost.filter(id=>!CARDS.decks.some(d=>d.id===id))],logN:n,cfg:CARDS.cfg,goal:CARDS.goal,ach:CARDS.ach,best:CARDS.best,gmet:CARDS.gmet,nc:CARDS.nc,undone:CARDS.undone,bomba:CARDS.bomba};
  if(!await kvSet('cards',man))throw new Error('manifest');      /* el manifiesto se escribe al final: define lo guardado */
  for(let i=n;i<SV.logN;i++)await kvDel('clog:'+i);SV.logN=n;
  for(const id of dels)await kvDel('deck:'+id);
  SV.busy=false;SV.err='';SV.okAt=Date.now();for(const id of tch)SV.touched.delete(id);SV.logNew.splice(0,nT);
  if(!SV.touched.size&&!SV.logNew.length){try{localStorage.removeItem('es:cards-pending')}catch(e){}}
  svUi(!SV.dirty);if(SV.gc){SV.gc=false;gcTask()}return true
 }catch(e){
  SV.busy=false;SV.dirty=true;if(all)SV.all=true;for(const i of ids)SV.dd.add(i);SV.logFrom=Math.min(SV.logFrom,lf);for(const i of dels)SV.del.add(i);
  SV.err='No se pudo guardar';svUi();T('No se pudo guardar: revisa el espacio del dispositivo o los permisos de almacenamiento');return false}}
/* limpieza de imágenes que ya ninguna tarjeta usa (las del respaldo v1 se conservan) */
async function gcTask(){SV.q=SV.q.then(async()=>{try{if(SV.busy||SV.dirty||IMGW.size||SV.err||SV.lost.length||SV.readFail)return;const keys=await kvKeys('cimg:');if(!keys.length)return;
  const used=new Set(),add=s=>{if(typeof s==='string'&&s.indexOf('lienzo-img:')>=0)for(const m of s.matchAll(TKRE))used.add(m[1])};
  for(const d of CARDS.decks)for(const c of d.cards)for(const k of IMGK)if(c[k])add(tokS(c[k]));
  if(IMGW.size)return;const bk=await kvGet('cards-v1-backup');if(bk&&Array.isArray(bk.decks))for(const d of bk.decks)for(const c of d.cards||[])for(const k of IMGK)add(c[k]);
  if(SV.busy||SV.dirty||IMGW.size)return;
  for(const k of keys){const id=k.slice(5);if(!used.has(id)){await kvDel(k);IMGSV.delete(id)}}}catch(e){}})}
/* copia de emergencia síncrona (solo el progreso no guardado) para cuando el navegador cierra la página */
function emergency(){if(!SV.loaded||!(SV.dirty||SV.busy||cdT||SV.touched.size||SV.logNew.length))return;
 try{const prog={},td={};for(const d of CARDS.decks){if(d.td)td[d.id]=d.td;for(const c of d.cards)if(SV.touched.has(c.id))prog[c.id]=pSnap(c)}
  localStorage.setItem('es:cards-pending',JSON.stringify({t:Date.now(),prog,log:SV.logNew,td}))}catch(e){}}
addEventListener('beforeunload',e=>{emergency();if(SV.dirty||SV.busy||cdT){e.preventDefault();e.returnValue=''}});
addEventListener('pagehide',()=>{emergency();flushStudy()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){emergency();flushStudy()}});
/* ---- migración controlada y comprobaciones al cargar ---- */
function migrate(v){let fix=0;const seen=new Set();if(!Array.isArray(v.log))v.log=[];
 for(const d of v.decks){if(!d.id){d.id=uid('d');fix++}if(!Array.isArray(d.cards))d.cards=[];delete d.exam;delete d.pre;
  for(const c of d.cards){if(!c.id||seen.has(c.id)){c.id=uid('c');fix++}seen.add(c.id)}}
 const ids=new Set(v.decks.map(d=>d.id));for(const d of v.decks)if(d.parent===d.id)delete d.parent;
 v.fv=2;return fix}
async function loadCards(){
 let m=await kvGet('cards'),loaded=null,from='';
 if(m&&m.fv===2&&Array.isArray(m.ids)){
  const ds=await Promise.all(m.ids.map(id=>kvGet('deck:'+id)));
  const lg=[];SV.logN=m.logN||0;for(let i=0;i<SV.logN;i++){const ch=await kvGet('clog:'+i);if(Array.isArray(ch))lg.push(...ch)}
  const okD=x=>x&&Array.isArray(x.cards),decks=[];let bk=null,healed=0;
  if(!ds.every(okD)){bk=await kvGet('cards-v1-backup');bk=bk&&Array.isArray(bk.decks)?bk.decks:[]}
  /* solo el mazo que falla se busca en la copia antigua; los demás y el historial quedan como están */
  ds.forEach((x,i)=>{if(okD(x)){decks.push(x);return}const b=bk.find(y=>y&&y.id===m.ids[i]&&okD(y));if(b){decks.push(b);healed++}else SV.lost.push(m.ids[i])});
  if(bk)T(SV.lost.length?'Algunos mazos no se pudieron leer; se cargó el resto':'Un mazo no se pudo leer: se recuperó de la copia anterior');
  const {ids:_i,logN:_n,...rest}=m;loaded={...rest,decks,log:lg};from=healed?'healed':'v2'}
 else if(m&&Array.isArray(m.decks)){loaded=m;from='v1';SV.legacy=true}
 if(!loaded)return;
 await untok(loaded);const fx=migrate(loaded);CARDS=loaded;
 if(from==='v1'){SV.legacy=true;SV.all=true;SV.logFrom=0}else if(fx||from==='healed'){SV.all=true}
 if(CARDS.cfg&&+CARDS.cfg.ret>=.7&&+CARDS.cfg.ret<=.99)CFG.ret=+CARDS.cfg.ret}
const cardsReady=(async()=>{try{await loadCards()}catch(e){console.error('Tarjetas: lectura',e);SV.readFail=true;SV.err='No se pudieron leer los datos guardados'}
 /* recuperación de un cierre brusco: aplica solo lo que quedó sin guardar */
 try{const raw=localStorage.getItem('es:cards-pending');if(raw){const p=JSON.parse(raw);let n=0;const by=new Map();for(const d of CARDS.decks)for(const c of d.cards)by.set(c.id,c);
  for(const id in p.prog||{}){const c=by.get(id);if(c){pRestore(c,p.prog[id]);n++}}
  const have=new Set((CARDS.log||[]).map(l=>l[0]+'|'+l[1]));for(const l of p.log||[])if(!have.has(l[0]+'|'+l[1])){CARDS.log.push(l);SV.logFrom=Math.min(SV.logFrom,Math.floor((CARDS.log.length-1)/LOGCH))}
  for(const id in p.td||{}){const d=CARDS.decks.find(x=>x.id===id);if(d)d.td=p.td[id]}
  SV.all=true;SV.dirty=true;if(n||(p.log||[]).length)setTimeout(()=>T('Se recuperó el progreso que no alcanzó a guardarse'),800)}}catch(e){}
 SV.loaded=true;if(SV.dirty||SV.all||SV.legacy)persistCards();else SV.gc=true;setTimeout(()=>{SV.gc=true;SV.dirty||gcTask()},4000)})();

/* teclado en móvil: altura visible real para que los diálogos y el botón de respuesta no queden tapados */
(function(){const vv=window.visualViewport;if(!vv)return;const set=()=>{try{document.documentElement.style.setProperty('--vvh',Math.round(vv.height)+'px')}catch(e){}};set();vv.addEventListener('resize',set);vv.addEventListener('scroll',set);
 document.addEventListener('focusin',e=>{const t=e.target;if(t&&/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t&&t.isContentEditable)setTimeout(()=>{try{t.scrollIntoView({block:'center',behavior:'smooth'})}catch(e){}},320)})})();
const COLL=new Intl.Collator('es',{numeric:true,sensitivity:'base'}),byName=(a,b)=>COLL.compare(String(a.name).trim(),String(b.name).trim());
const kids=d=>CARDS.decks.filter(x=>x.parent===d.id).sort(byName);
const subtree=d=>{const o=[d],seen=new Set([d.id]);for(let i=0;i<o.length;i++)for(const k of kids(o[i]))if(!seen.has(k.id)){seen.add(k.id);o.push(k)}return o};
const allC=d=>subtree(d).flatMap(x=>x.cards);
/* ===== Una sola configuración para todo el año (FSRS-6) =====
   90 % de retención · tarjetas nuevas y repasos sin límite diario · intervalo máximo 6 meses · pasos cortos de 1 a 30 min.
   Repasos por fecha de vencimiento y luego al azar, mezclados con las nuevas (en orden). Difícil (8 olvidos): solo se marca ⚠.
   Orden: Otra vez < Difícil < Bien < Fácil (solo pueden igualarse al llegar al tope de 6 meses). */
const CFG={ret:.9,maxIv:183},LEECH=8;
/* Tope, en días, del PRIMER intervalo de una tarjeta: [Bien, Fácil]. Para hacerlo más corto o más largo, cambia estos dos números. */
const FIRST_IV=[1,3];
/* un único día local (medianoche a medianoche) para cola, rachas, estadísticas y registros */
const dayKey=t=>{const d=new Date(t);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const todayK=()=>dayKey(Date.now());
const tdOf=d=>{const k=todayK();if(!d.td||d.td.d!==k)d.td={d:k,n:0,r:0};return d.td};
const FW=[0.2172,1.1771,3.2602,4,7.0114,0.57,2.0966,0.0069,1.5261,0.112,1.0178,1.849,0.1133,0.3127,2.2934,0.2191,3.0004,0.7536,0.3332,0.1437,0.2],FDEC=FW[20],FFAC=Math.pow(.9,-1/FDEC)-1;/* FFAC es la definición de FSRS (R(S,S)=90 %): no depende de la retención elegida; esa solo entra en ivFor(s,CFG.ret) */
const retr=(t,s)=>Math.pow(1+FFAC*Math.max(0,t)/s,-FDEC);
const ivFor=(s,r)=>s/FFAC*(Math.pow(r,-1/FDEC)-1);
const cl10=x=>Math.min(10,Math.max(1,x));
const d0=g=>cl10(FW[4]-Math.exp(FW[5]*(g-1))+1),s0=g=>Math.max(.1,FW[g-1]);
const nD=(d,g)=>cl10(FW[7]*d0(4)+(1-FW[7])*(d+(-FW[6]*(g-3))*(10-d)/9));
const sod=t=>new Date(t).setHours(0,0,0,0);
const hsh=s=>{let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return Math.abs(h)};
function fsMig(c){if(c.seen&&c.S==null){const b=c.box||0;c.S=Math.max(.5,(INT[b]||0)*2.17);c.D=5.5;c.lrn=b<=0?1:0;c.lr=Math.min(Date.now(),(c.due||Date.now())-ivFor(c.S,CFG.ret)*DAY)}}
const rOf=(c,n)=>{if(!c.seen)return 0;fsMig(c);return retr((n-(c.lr||n))/DAY,c.S)};

/* Sueño 00:00–06:00: ningún repaso (de 1 h o más) se programa en ese tramo */
const dayN=(t,n)=>Math.round((sod(t)-sod(n))/DAY);
/* fecha del repaso: mismo reloj, k días de calendario después; nunca entre las 00:00 y las 06:00 */
function dueOn(n,k){const x=new Date(n);x.setDate(x.getDate()+k);if(x.getHours()<6)x.setHours(6,0,0,0);return x.getTime()}
/* Reparto de carga: desde 3 días, elige dentro de ±5 % (mínimo ±1) el día con menos repasos; si empatan, el más cercano al ideal */
function dayLoad(n,id){const m=new Map();for(const d of CARDS.decks)for(const c of d.cards){if(c.id===id||!c.seen||c.lrn||c.sus||!c.due)continue;const k=dayN(c.due,n);if(k>0)m.set(k,(m.get(k)||0)+1)}return m}
function balance(iv,min,load,max=CFG.maxIv){if(iv<3)return Math.max(iv,min);const f=Math.max(1,Math.round(iv*.05)),lo=Math.max(2,min,iv-f),hi=Math.max(lo,Math.min(iv+f,max));let best=lo;
 for(let k=lo+1;k<=hi;k++){const a=load.get(k)||0,b=load.get(best)||0;if(a<b||(a===b&&Math.abs(k-iv)<Math.abs(best-iv)))best=k}return best}
/* Bien primero y Fácil siempre después de Bien */
function revDays(c0,r,n){const raw=ivDays(c0,n),load=dayLoad(n,c0.id),gd=balance(raw[2],1,load,raw[4]);return Math.min(CFG.maxIv,r===2?gd:balance(raw[3],gd+1,load,raw[5]))}
/* Cola del día: aprendizaje → repasos por fecha (al azar dentro del día) mezclados con las nuevas */
/* mezcla que sale IGUAL en celular y tablet: depende de la tarjeta y del día, no del aparato */
function azarDia(c,dia){const s=(c.id||c.q||'')+'|'+dia;let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}h^=h>>>16;h=Math.imul(h,2246822507);h^=h>>>13;return(h>>>0)/4294967296}
function queue(d){const n=Date.now(),o={nw:[],lrn:[],rev:[]},k0=todayK(),sub=subtree(d),seen=new Set(),sid=new Set(),pool=[],rnd=orderRand();
 for(const x of sub){
  for(const c of x.cards){if(seen.has(c)||(c.id&&sid.has(c.id)))continue;seen.add(c);if(c.id)sid.add(c.id);if(c.sus||c.bur===k0)continue;if(!c.seen)pool.push(c);else{fsMig(c);if(c.lrn){if((c.due||0)<=n)o.lrn.push(c)}else if(sod(c.due||0)<=sod(n))o.rev.push(c)}}}
 o.lrn.sort((a,b)=>(a.due||0)-(b.due||0)||String(a.id).localeCompare(String(b.id)));
 /* nuevas: hasta el cupo diario de este mazo. Aleatorio = sorteo entre TODAS las del mazo y de todos sus submazos (cualquier nivel). Secuencial = en el orden del mazo (propias, luego cada submazo). */
 {const L=Math.min(newLeft(d.id),pool.length);if(rnd){const h=new Map(pool.map(c=>[c,azarDia(c,k0)]));pool.sort((a,b)=>h.get(a)-h.get(b))}o.nw=pool.slice(0,L)}
 if(rnd){const rk=new Map(o.rev.map(c=>[c,sod(c.due||0)+azarDia(c,k0)*DAY*.99]));o.rev.sort((a,b)=>rk.get(a)-rk.get(b))}else o.rev.sort((a,b)=>(a.due||0)-(b.due||0));
 return o}
const qList=d=>{const q=queue(d),rv=q.rev,nw=q.nw,tot=rv.length+nw.length,out=[...q.lrn];let ni=0,ri=0;const step=nw.length?tot/nw.length:0;
 for(let i=0;i<tot;i++){if(ni<nw.length&&(ri>=rv.length||i>=Math.floor((ni+.5)*step)))out.push(nw[ni++]);else out.push(rv[ri++])}out._noShuf=true;return out};
const dueN=d=>{const q=queue(d);return q.nw.length+q.lrn.length+q.rev.length};
const masterN=d=>allC(d).filter(c=>{if(!c.seen)return false;fsMig(c);return !c.lrn&&(c.box||0)>=4}).length;
/* Actualización de memoria FSRS-6 (estabilidad S y dificultad D) */
function memUpd(c,g,n){fsMig(c);const first=!c.seen||c.S==null,el=c.lr?Math.max(0,Math.round((sod(n)-sod(c.lr))/DAY)):0;c.seen=(c.seen||0)+1;
 if(first){c.S=s0(g);c.D=d0(g)}
 else if(el<1){const s2=c.S*Math.exp(FW[17]*(g-3+FW[18]))*Math.pow(c.S,-FW[19]);c.S=Math.max(.001,g>=3?Math.max(c.S,s2):s2);c.D=nD(c.D,g)}
 else{const R=retr(el,c.S),S=c.S,D=c.D;c.S=Math.max(.001,g===1?Math.min(S/Math.exp(FW[17]*FW[18]),FW[11]*Math.pow(D,-FW[12])*(Math.pow(S+1,FW[13])-1)*Math.exp(FW[14]*(1-R))):S*(1+Math.exp(FW[8])*(11-D)*Math.pow(S,-FW[9])*(Math.exp(FW[10]*(1-R))-1)*(g===2?FW[15]:1)*(g===4?FW[16]:1)));c.D=nD(D,g)}
 c.lr=n;c.S=Math.min(c.S,36500)}
/* Intervalo anterior en días (0 = aún sin graduar). Las tarjetas antiguas sin «iv» lo deducen de sus fechas. */
const prevIv=c=>c.iv>0?c.iv:(c.seen&&!c.lrn&&c.lr&&c.due>c.lr?Math.max(1,dayN(c.due,c.lr)):0);
/* Topes de [Bien, Fácil] respecto al intervalo anterior. No tocan S ni D.
   Repaso: Difícil ×1,2 · Bien hasta ×2,5 · Fácil hasta ×3,5 (FSRS puede dar menos).
   Tras un fallo: el intervalo ya reducido a la mitad (y un día más con Fácil). */
const hardIv=p=>Math.min(CFG.maxIv,Math.max(p+1,Math.floor(p*1.2)));
function caps(c){const p=prevIv(c),M=CFG.maxIv;if(!p)return[Math.min(FIRST_IV[0],M),Math.min(FIRST_IV[1],M)];
 if(c.lrn&&(c.ea||c.rl))return[Math.min(p,M),Math.min(p+1,M)];
 const g=Math.min(M,Math.max(p+2,Math.floor(p*2.5)));return[g,Math.min(M,Math.max(g+1,Math.floor(p*3.5)))]}
/* Intervalo (días enteros) al graduar: FSRS-6 con 90 % de retención; Fácil siempre mayor que Bien */
function ivDays(c0,n){const raw=[0,0];for(let g=3;g<=4;g++){const k={...c0};memUpd(k,g,n);raw[g-1]=Math.max(1,Math.round(Math.min(ivFor(k.S,CFG.ret),CFG.maxIv)))}
 const nw0=!c0.seen||c0.S==null;let gd=Math.min(raw[2],CFG.maxIv),e=Math.min(Math.max(raw[3],gd+1),CFG.maxIv);if(nw0){e=Math.min(raw[3],CFG.maxIv);gd=Math.max(1,Math.min(gd,e-1))}
 const[mg,me]=caps(c0);const pv=prevIv(c0);if(pv&&!c0.lrn)gd=Math.max(gd,Math.min(CFG.maxIv,hardIv(pv)+1));gd=Math.min(gd,mg);e=Math.min(Math.max(e,nw0?e:gd+1),me);return[0,0,gd,e,mg,me]}
function applyRate(c,r,P,nowT){const n=nowT||Date.now(),g=r+1;fsMig(c);
 /* una tarjeta nueva no puede heredar restos de otra (copia o reinicio anterior) */
 if(!c.seen||c.S==null)for(const k of['iv','rl','st','lap','leech','ag','hg','fa','ea','hd'])delete c[k];
 const c0={...c},isNew=!c.seen||c.S==null,inL=isNew||!!c.lrn;
 /* repaso adelantado (aún no le tocaba): «Difícil», «Bien» y «Fácil» son solo práctica y conservan su fecha */
 const early=!inL&&c.due&&sod(c.due)>sod(n);
 if(early&&r>=1){c.seen++;if(r>=2)c.ok=(c.ok||0)+1;return}
 if(r===0)delete c.ea;
 memUpd(c,g,n);let grad=false;if(isNew)c.nw=1;
 const p=prevIv(c0);
 if(r===0&&p&&!c0.rl){c.iv=Math.max(1,Math.floor(p/2));c.rl=1;c.nw=0;delete c.hd}/* se reduce una sola vez por olvido */
 else if(r===1&&p)c.iv=p;
 /* pasos cortos (nuevas): Otra vez 1→5→10 min · Difícil 10→20 min · Bien 20→30 min.
    Repaso olvidado: Otra vez 10 min · Difícil 20 min · Bien la devuelve a días. Difícil en un repaso: pasa directo a días. */
 if(r===0){c.ag=(c.ag||0)+1;if(!inL){c.rl=1;c.nw=0}c.lrn=1;c.st=0;c.fa=1;c.hg=0;c.due=n+(c.rl?10:[1,5,10][Math.min(c.ag,3)-1])*MIN}
 else if(r===1&&!inL){c.ag=0;grad=true}
 else if(r===1){const d=(c.rl||c.hg>0||c.ag>=2)?20:10;c.ag=0;c.lrn=1;c.hg=(c.hg||0)+1;c.due=n+d*MIN}
 else if(r===2&&c.rl){c.ag=0;grad=true}
 else if(r===2){const lenta=c.hg>0||c.ag>=2;c.ag=0;c.hg=0;if(inL&&!(c.st>0)){c.lrn=1;c.st=lenta?2:1;c.due=n+(lenta?30:20)*MIN}else if(inL&&c.st===1&&c.fa){c.st=2;c.due=n+30*MIN}else grad=true}
 else{c.ag=0;grad=true}
 if(grad){c.lrn=0;c.rl=0;c.nw=0;c.st=0;c.ag=0;const k=r===1?(c.ea?Math.min(prevIv(c0)||1,CFG.maxIv):hardIv(prevIv(c0)||1)):revDays(c0,r,n);c.due=dueOn(n,k);c.iv=k;delete c.hd;delete c.ea;delete c.fa;delete c.hg}
 const S=c.S;c.box=c.lrn?0:S<3?1:S<8?2:S<21?3:S<60?4:S<150?5:6;if(r>=2)c.ok=(c.ok||0)+1}
const fmtDur=ms=>{const m=Math.max(1,Math.round(ms/MIN));if(m<60)return m+' min';if(m<1440){const H=Math.floor(m/60),M=m%60;return H+' h'+(M&&H<6?' '+M+' min':'')}const h=Math.round(ms/HR),D=Math.floor(h/24),H=h%24;if(D<31)return D+(D===1?' día':' días')+(D<3&&H?' '+H+' h':'');const mo=Math.round(D/30.4);return D<365?mo+(mo===1?' mes':' meses'):(D/365).toFixed(1).replace('.0','')+' años'};
function rateLbl(c,r,P){const k={...c};applyRate(k,r,P);const n=Date.now();return fmtDur(k.lrn?k.due-n:dayN(k.due,n)*DAY)}
const findDeck=id=>CARDS.decks.find(d=>d.id===id);

async function openCards(){await cardsReady;await bombaReady;openRoot();root.classList.add('cx');const P=async k=>{let v;try{v=await kvGet('pref:'+k)}catch(e){}if(v==null)try{v=localStorage.getItem(k)}catch(e){}return v};let t=await P('cx-tema');root.classList.toggle('cx2',t!=='1');const th=document.documentElement.dataset.theme;root.classList.toggle('cx-l',th?th==='light':!matchMedia('(prefers-color-scheme: dark)').matches);CURB=null;screenDecks()}

/* actividad real = repasos confirmados del historial (los deshechos ya no están en él) */
const keyDate=k=>{const p=k.split('-');return new Date(+p[0],+p[1]-1,+p[2])};
function dayCounts(){const m=new Map();for(const l of CARDS.log||[]){const k=dayKey(l[0]);m.set(k,(m.get(k)||0)+1)}return m}
function streaks(days){const ks=[...days.keys()].map(k=>keyDate(k).getTime()).sort((a,b)=>a-b);let best=0,run=0,prev=null;for(const t of ks){if(prev!==null){const nx=new Date(prev);nx.setDate(nx.getDate()+1);run=nx.getTime()===t?run+1:1}else run=1;if(run>best)best=run;prev=t}return best}
function gameInfo(){const days=dayCounts(),today=days.get(todayK())||0;const d=new Date();if(!today)d.setDate(d.getDate()-1);let streak=0;while(days.has(dayKey(d))){streak++;d.setDate(d.getDate()-1)}
 return{today,streak,best:Math.max(CARDS.best||0,streaks(days),streak),goal:CARDS.goal||20}}
function confetti(n=60){const C=root.classList.contains('cx2')?['#F72585','#F97316']:['#84CC16','#059669','#ffffff'];for(let i=0;i<n;i++){const p=E('i','cx-conf');p.style.background=C[i%C.length];document.body.appendChild(p);const x=(Math.random()-.5)*innerWidth,y=-Math.random()*innerHeight*.6;
 p.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:'translate('+x*.7+'px,'+y+'px) rotate(360deg)',opacity:1,offset:.4},{transform:'translate('+x+'px,'+innerHeight*.3+'px) rotate(900deg)',opacity:0}],{duration:1100+Math.random()*700,easing:'cubic-bezier(.2,.7,.4,1)'}).onfinish=()=>p.remove()}}
/* elegir la voz de lectura: tocar una la prueba y la deja guardada */
async function cxVoz(P){
 try{await P.start();let L=[];for(let i=0;i<20&&!L.length;i++){await new Promise(r=>setTimeout(r,250));L=(await P.voices()).voces||[]}
  if(!L.length){T('No hay voces en español instaladas');return}
  for(;;){let act='';try{act=localStorage.getItem('lienzo-voz')||''}catch(e){}
   const v=await sheet('Voz de lectura',L.map((n,i)=>({label:(n===act?'✅ ':'')+'Voz '+(i+1),sub:/network/.test(n)?'Usa internet':'Sin internet',v:n})));
   if(!v||!L.includes(v))break;try{localStorage.setItem('lienzo-voz',v)}catch(e){}
   await P.speak({text:'Hola, esta es la voz '+(L.indexOf(v)+1)+'.',voz:v})}
 }catch(e){T('No se pudo abrir la voz')}finally{try{P.stop()}catch(e){}}}
async function cxMore(has){
 const l=root.classList.contains('cx-l'),two=root.classList.contains('cx2'),it=[];
 if(has)it.push({icon:'trophy',label:'Logros',sub:'Racha, metas e insignias',v:'ach'});
 it.push({icon:'up',label:'Importar tarjetas',sub:'ZIP, CSV, TXT, JSON o Anki',v:'imp'});if(has)it.push({icon:'down',label:'Exportar todos los mazos',sub:'Todo en un solo archivo comprimido',v:'expall'});it.push({label:'🎨 Cambiar colores',sub:two?'Ahora: fucsia y naranja':'Ahora: pistacho, jade y grafito',v:'theme'});
 const vozP=window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()&&Capacitor.Plugins.LienzoAudio;
 if(vozP)it.push({label:'🗣 Voz de lectura',sub:'Probar y elegir la voz del repaso',v:'voz'});
 it.push({label:'🔔 Sonidos y vibración',sub:'Encender, probar y ajustar',v:'son'});
 const v=await sheet('Más opciones',it);
 if(v==='son')LZSND.panel();
 else if(v==='voz')cxVoz(vozP);
 else if(v==='ach')screenAch();
 else if(v==='imp')importFlow(null);
 else if(v==='expall')exportFlow(CARDS.decks.slice());
 else if(v==='mode'){const x=root.classList.toggle('cx-l');kvSet('pref:cx-modo',x?'claro':'oscuro');try{localStorage.setItem('cx-modo',x?'claro':'oscuro')}catch(e){}T(x?'Modo claro':'Modo oscuro')}
 else if(v==='theme'){const t=root.classList.toggle('cx2');kvSet('pref:cx-tema',t?'2':'1');try{localStorage.setItem('cx-tema',t?'2':'1')}catch(e){}T(t?'Fucsia y naranja':'Pistacho, jade y grafito')}}
function boom(at,shake){try{navigator.vibrate&&navigator.vibrate([120,60,250])}catch(_){}
 const r=at.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,put=(t,css)=>{const p=E('i','cx-boom',t);p.style.cssText=css+';left:'+x+'px;top:'+y+'px';document.body.appendChild(p);return p};
 const big=put('💥','font-size:70px');big.animate([{transform:'translate(-50%,-50%) scale(.2)',opacity:1},{transform:'translate(-90%,40%) scale(2.6)',opacity:1,offset:.5},{transform:'translate(-90%,40%) scale(3)',opacity:0}],{duration:800,easing:'ease-out'}).onfinish=()=>big.remove();
 const C=['#F72585','#F97316','#FFD43B'];for(let i=0;i<28;i++){const p=put('','width:10px;height:10px;border-radius:50%;background:'+C[i%3]),a=i/28*Math.PI*2,d=90+Math.random()*170;p.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:'translate('+Math.cos(a)*d+'px,'+Math.sin(a)*d+'px) scale(.2)',opacity:0}],{duration:600+Math.random()*400,easing:'cubic-bezier(.1,.8,.3,1)'}).onfinish=()=>p.remove()}
 shake.animate([0,-12,11,-9,7,-4,0].map(v=>({transform:'translateX('+v+'px)'})),{duration:450})}
const ROPE_D='M92 54L582 54';
/* dibuja las hebras siguiendo la curva de la cuerda */
function twist(rope,len,hb,hf){let a='',b='';const at=x=>rope.getPointAtLength(Math.max(0,Math.min(len,x)));
 for(let x=0,i=0;x<=len;x+=4.4,i++){const p=at(x),m=at(x-3),n=at(x+3),dx=n.x-m.x,dy=n.y-m.y,h=Math.hypot(dx,dy)||1,tx=dx/h,ty=dy/h,
  q=(u,v)=>(p.x+tx*u*.55-ty*v*.5).toFixed(1)+' '+(p.y+ty*u*.55+tx*v*.5).toFixed(1),j=(i*7)%5-2;
  a+='M'+q(-5,5.6)+'C'+q(-.5,4.5)+' '+q(.5,-4.5)+' '+q(5,-5.6);
  b+='M'+q(-3+j*.3,5)+'Q'+q(.6,.4*j)+' '+q(4+j*.4,-5)+'M'+q(-1,3)+'L'+q(2.5,-3.5);
  if(i%4===1)b+='M'+q(0,j>0?-7:7)+'l'+(tx*2.4).toFixed(1)+' '+(j>0?-1.6:1.6)}
 for(const e of hb)e.setAttribute('d',a);for(const e of hf)e.setAttribute('d',b)}
function bombEl(){const d=E('div','cx-bm'),P=ROPE_D;
 const L=(c,w,y,x)=>'<path class="w" d="'+P+'" stroke="'+c+'" stroke-width="'+w+'" transform="translate(0 '+y+')"'+(x||'')+'/>';
 const H=(k,c,w,y,x)=>'<path class="'+k+'" stroke="'+c+'" stroke-width="'+w+'" transform="translate(0 '+y+')" stroke-linecap="round"'+(x||'')+'/>';
 d.innerHTML='<svg viewBox="0 0 600 96" aria-label="Temporizador bomba"><mask id="cxm" maskUnits="userSpaceOnUse" x="0" y="-12" width="600" height="120"><path class="burn w" d="'+P+'" pathLength="100" fill="none" stroke="#fff" stroke-width="34"/></mask>'
 +'<g mask="url(#cxm)" fill="none">'+L('#000',6,6,' opacity=".32"')+L('#4a2f14',7.4,0)
 /* hebras trenzadas: surco, cuerpo, luz y fibras */
 +H('hb','#8a5f2c',4,0)+H('hb','#c79552',3,-.3)+H('hb','#e3bb7c',1.5,-.8)+H('hf','#f7deae',.55,-1.1,' opacity=".9"')+H('hf','#6d481f',.5,.7,' opacity=".8"')
 +L('#2a1703',2.2,2.4,' opacity=".34"')+L('#fff4da',1,-2,' opacity=".3"')
 +'<path class="rope w" d="'+P+'" stroke="none"/></g>'
 +'<defs><radialGradient id="cxg1" cx=".34" cy=".28" r=".8"><stop class="b0" offset="0" stop-color="#9aa0aa"/><stop class="b1" offset=".28" stop-color="#4a4e56"/><stop class="b2" offset=".75" stop-color="#1d1f23"/><stop class="b3" offset="1" stop-color="#050506"/></radialGradient>'
 +'<radialGradient id="cxg3" cx=".34" cy=".28" r=".8"><stop offset="0" stop-color="#ffb3c7"/><stop offset=".3" stop-color="#e11d5c"/><stop offset=".8" stop-color="#7a0c30"/><stop offset="1" stop-color="#2b0311"/></radialGradient>'
 +'<linearGradient id="cxg2"><stop offset="0" stop-color="#1c1e22"/><stop offset=".35" stop-color="#8b929d"/><stop offset="1" stop-color="#111215"/></linearGradient></defs>'
 +'<ellipse cx="46" cy="93" rx="32" ry="4" fill="#000" opacity=".28"/>'
 +'<linearGradient id="cxg4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2d33"/><stop offset=".3" stop-color="#9aa1ac"/><stop offset=".65" stop-color="#3b3f46"/><stop offset="1" stop-color="#0d0e10"/></linearGradient>'
 +'<g class="bomb"><rect x="76" y="45" width="17" height="18" rx="2" fill="url(#cxg4)"/><rect x="89" y="43" width="6" height="22" rx="2" fill="url(#cxg4)"/><ellipse cx="94" cy="54" rx="2.6" ry="7.5" fill="#0b0b0d"/><path d="M93.5 54H99" stroke="#4a2f14" stroke-width="7.4"/><path d="M93.5 53.6H99" stroke="#c79552" stroke-width="4"/>'
 +'<circle cx="44" cy="54" r="38" fill="url(#cxg1)"/><ellipse cx="28" cy="33" rx="13" ry="7" transform="rotate(-38 28 33)" fill="#fff" opacity=".45"/><circle cx="23" cy="36" r="3" fill="#fff" opacity=".9"/><path d="M50 89a36 36 0 0 0 29-25" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".22"/>'
 +'<rect x="13" y="44" width="62" height="26" rx="6" fill="#3a3d44"/><rect x="15" y="46" width="58" height="22" rx="4" fill="#0b0b0d"/><text class="num" x="44" y="63" text-anchor="middle" font-family="monospace" font-size="18" font-weight="700" fill="#ff6a1f">00:30</text><path d="M16 49h56" stroke="#fff" opacity=".12" stroke-width="3"/></g>'
 +'<g class="spark" transform="translate(582 54)"><g class="fire"><path d="M0-13L3-4L12-7L6 1L13 8L3 5L0 13L-3 5L-12 8L-6 0L-12-8L-3-4Z" fill="#F97316"/><circle r="5" fill="#FFD43B"/><circle r="2" fill="#fff"/></g><circle class="s1" r="2" fill="#FFD43B"/><circle class="s2" r="1.6" fill="#F97316"/><circle class="s3" r="1.6" fill="#fff"/></g></svg>';for(const x of d.querySelectorAll('.bomb,.fire,.s1,.s2,.s3'))x.classList.add('cx-anim');return d}
function burn(face,quiet){face.classList.add('cx-burnt');
 const ash=E('div','cx-ash'),hole=d=>'<path class="hole" d="'+d+'" vector-effect="non-scaling-stroke"/>';
 ash.innerHTML='<svg viewBox="0 0 100 150" preserveAspectRatio="none"><g fill="#000" opacity=".38"><ellipse cx="12" cy="128" rx="24" ry="17"/><ellipse cx="90" cy="24" rx="22" ry="19"/><ellipse cx="86" cy="132" rx="19" ry="21"/><ellipse cx="5" cy="55" rx="11" ry="20"/></g>'
 +hole('M100 0H69L75 4L73 9L82 10L80 17L89 16L91 25L96 23L95 33L100 36Z')+hole('M0 150V111L6 115L4 121L13 123L11 130L21 129L20 137L30 138L27 143L39 144L43 150Z')
 +hole('M100 150H63L67 144L74 146L75 139L83 141L84 132L91 134L92 124L100 119Z')+hole('M0 0H15L11 4L13 7L6 8L7 13L0 17Z')+hole('M100 66L93 70L96 73L90 79L95 81L92 87L100 92Z')+hole('M0 62L5 66L3 70L8 73L2 78L0 80Z')
 +'<path fill="#6b645e" d="M0 150V143C9 138 17 146 27 141S44 133 55 140 77 136 86 143 95 139 100 141V150Z"/><path fill="#3b3531" d="M0 150V147C14 143 24 149 38 145S66 141 74 147 92 144 100 147V150Z"/>'
 +'<path class="crack" d="M73 9L66 22L69 29L61 40M21 129L29 118L27 111L34 101M84 132L76 120L79 113M8 73L17 76L20 84" vector-effect="non-scaling-stroke"/></svg>';
 const W=face.offsetWidth||320,H=face.offsetHeight||460,k=Math.max(1,Math.min(2.4,Math.sqrt(W*H)/360)),R=Math.random;
 for(let i=0;i<46;i++){const p=E('i'),z=(3+R()*7)*k;p.style.cssText='left:'+R()*100+'%;width:'+z+'px;height:'+z*.7+'px;--fy:'+(H+40)+'px;background:'+(i%5?(i%2?'#b7b0a9':'#7d766f'):'#F97316')+';animation-duration:'+(2.5+R()*3)+'s;animation-delay:'+(-R()*5)+'s';ash.append(p)}
 face.prepend(ash);
 const fire=E('div','cx-fire');for(let i=0;i<36;i++){const p=E('i'),z=(30+R()*60)*k;p.style.cssText='left:'+(i%12*9+R()*5-4)+'%;width:'+z+'px;height:'+z+'px;background:'+['#c2410c','#F97316','#FFD43B'][Math.floor(i/12)]+';animation-delay:'+(R()*.7)+'s;--h:-'+Math.min(H*.85,(90+R()*(i<12?260:150))*k)+'px';fire.append(p)}
 face.prepend(fire);setTimeout(()=>fire.remove(),2800);
 for(const x of[face,...face.querySelectorAll('.tx,.cx-ash,.cx-ash i,.hole,.cx-fire i')])x.classList.add('cx-anim');
 if(!quiet)ashBurst(face,k)}
/* la tarjeta revienta: trozos de ceniza salen disparados y después caen flotando */
function ashBurst(face,k){const q=face.getBoundingClientRect(),R=Math.random,cx=q.left+q.width/2,cy=q.top+q.height/2,C=['#1c1613','#2e2521','#57504a','#8d867f','#b7b0a9','#F97316','#FFD43B'];
 for(let i=0;i<130;i++){const p=E('i','cx-boom'),z=(5+R()*(i<24?24:11))*k,pt=()=>(R()*35|0)+'% '+(R()*35|0)+'%';
  p.style.cssText='left:'+(cx+(R()-.5)*q.width*.55)+'px;top:'+(cy+(R()-.5)*q.height*.55)+'px;width:'+z+'px;height:'+z+'px;background:'+C[i%C.length]+';clip-path:polygon('+pt()+',100% '+(R()*40|0)+'%,'+(60+R()*40|0)+'% 100%,0 '+(55+R()*45|0)+'%)';
  document.body.appendChild(p);
  const a=R()*Math.PI*2,d=(.25+R()*.55)*Math.max(q.width,q.height),x=Math.cos(a)*d,y=Math.sin(a)*d*.8-40*k,sw=(R()-.5)*90,r=(R()-.5)*900;
  p.animate([{transform:'translate(0,0) rotate(0deg) scale(.3)',opacity:1},{transform:'translate('+x+'px,'+y+'px) rotate('+r*.45+'deg) scale(1)',opacity:1,offset:.25},{transform:'translate('+(x*1.1+sw)+'px,'+(y+90*k+R()*60)+'px) rotate('+r*.7+'deg) scale(.9)',opacity:.95,offset:.6},{transform:'translate('+(x*1.15-sw*.4)+'px,'+(y+230*k+R()*160)+'px) rotate('+r+'deg) scale(.6)',opacity:0}],{duration:2200+R()*1400,delay:R()*180,easing:'cubic-bezier(.15,.6,.45,1)',fill:'backwards'}).onfinish=()=>p.remove()}}
/* lupa discreta sobre cada imagen: tocar la imagen voltea la tarjeta, la lupa la amplía */
function zoomBtns(root){for(const im of root.querySelectorAll('img:not(.oc-im)')){if(im.closest('button,.cx-zw'))continue;const w=E('span','cx-zw'),b=E('button','cx-zb');b.type='button';b.setAttribute('aria-label','Ampliar imagen');b.innerHTML='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5.5 5.5M10.5 8v5M8 10.5h5"/></svg>';b.onclick=e=>{e.stopPropagation();zoomImg(im.currentSrc||im.src)};im.replaceWith(w);w.append(im,b)}}
function zoomImg(src){const v=E('div','es-md cx-zoom'),im=E('img'),x=E('button','cx-x','✕'),h=E('span',null,'Pellizca o toca dos veces para acercar');im.src=src;im.draggable=false;x.type='button';x.setAttribute('aria-label','Cerrar imagen');v.append(im,x,h);document.body.appendChild(v);
 let k=1,tx=0,ty=0,tap=0,moved=false;const P=new Map(),set=()=>{k=clamp(k,1,6);const mx=Math.max(0,(im.offsetWidth*k-innerWidth)/2),my=Math.max(0,(im.offsetHeight*k-innerHeight)/2);tx=clamp(tx,-mx,mx);ty=clamp(ty,-my,my);im.style.transform='translate('+tx+'px,'+ty+'px) scale('+k+')'};
 const close=()=>{v.remove();removeEventListener('keydown',kd,true)},kd=e=>{if(e.key==='Escape'){e.stopImmediatePropagation();close()}};addEventListener('keydown',kd,true);x.onclick=close;
 v.onpointerdown=e=>{if(e.target===x)return;if(!P.size)moved=false;P.set(e.pointerId,[e.clientX,e.clientY]);try{v.setPointerCapture(e.pointerId)}catch(_){}};
 v.onpointermove=e=>{const o=P.get(e.pointerId);if(!o)return;const n=[e.clientX,e.clientY],q=[...P].find(([id])=>id!==e.pointerId);if(Math.hypot(n[0]-o[0],n[1]-o[1])>2)moved=true;
  if(q){const b=q[1],d0=Math.hypot(o[0]-b[0],o[1]-b[1]),d1=Math.hypot(n[0]-b[0],n[1]-b[1]);if(d0){const r=clamp(k*d1/d0,1,6)/k,cx=(n[0]+b[0])/2-innerWidth/2,cy=(n[1]+b[1])/2-innerHeight/2;tx=cx-(cx-tx)*r;ty=cy-(cy-ty)*r;k*=r;moved=true}}else{tx+=n[0]-o[0];ty+=n[1]-o[1]}P.set(e.pointerId,n);set()};
 v.onpointerup=v.onpointercancel=e=>{if(!P.delete(e.pointerId)||moved||P.size)return;const n=Date.now();if(n-tap<300){if(k>1){k=1;tx=ty=0}else{k=2.8;tx=(innerWidth/2-e.clientX)*1.8;ty=(innerHeight/2-e.clientY)*1.8}set();tap=0}else tap=n}}
/* ===== mazos como cajas de fichas (foto de portada y color) ===== */
const BXC=['#0f766e','#1d4ed8','#6d28d9','#be185d','#b4232a','#c2410c','#a16207','#15803d','#1e293b',
 '#2e1065','#4338ca','#9333ea','#c026d3','#db2777','#e11d48','#dc2626','#7f1d1d','#ea580c','#ca8a04','#4d7c0f','#047857','#0891b2','#0284c7','#0c4a6e','#172554','#78350f','#57534e','#64748b','#0a0a0a'];
const okCover=x=>typeof x==='string'&&/^data:image\/(png|jpe?g|webp);base64,[A-Za-z0-9+\/=]+$/.test(x);
function deckColor(d){for(let x=d,g=0;x&&g<30;g++){if(BXC.includes(x.color))return x.color;x=x.parent&&findDeck(x.parent)}
 let r=d,g=0;while(r.parent&&findDeck(r.parent)&&g++<30)r=findDeck(r.parent);let h=0;for(const ch of String(r.id))h=(h*31+ch.charCodeAt(0))>>>0;return BXC[h%9]}
const CUT=new Map();
function cutBg(src){let p=CUT.get(src);if(!p){p=(async()=>{const im=await loadI(src),big=Math.max(im.naturalWidth,im.naturalHeight),sc=720/big,w=Math.max(1,Math.round(im.naturalWidth*sc)),h=Math.max(1,Math.round(im.naturalHeight*sc)),N=w*h,c=document.createElement('canvas');c.width=w;c.height=h;
 const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(im,0,0,w,h);const id=g.getImageData(0,0,w,h),a=id.data;
 const edge=[];for(let x=0;x<w;x++)edge.push(x,N-w+x);for(let y=1;y<h-1;y++)edge.push(y*w,y*w+w-1);
 const wh=new Uint8Array(N);for(let i=0,j=0;i<N;i++,j+=4){const lo=Math.min(a[j],a[j+1],a[j+2]),hi=Math.max(a[j],a[j+1],a[j+2]);wh[i]=a[j+3]<20||(lo>=230&&hi-lo<=14)?1:0}
 if(edge.filter(i=>wh[i]).length<edge.length*.5)return src;
 const each=(i,fn)=>{const x=i%w;if(x>0)fn(i-1);if(x<w-1)fn(i+1);if(i>=w)fn(i-w);if(i<N-w)fn(i+w)};
 const grow=(m,n,ok)=>{let front=[];for(let i=0;i<N;i++)if(m[i])front.push(i);for(let k=0;k<n;k++){const nx=[];for(const i of front)each(i,q=>{if(!m[q]&&ok(q)){m[q]=1;nx.push(q)}});front=nx}return m};
 /* el dibujo se engorda antes de rellenar para que el fondo no se cuele por rendijas finas (guantes, brillos) */
 const R=4,wall=grow(Uint8Array.from(wh,v=>1-v),R,()=>true),bg=new Uint8Array(N),st=[],add=i=>{if(!bg[i]&&!wall[i]){bg[i]=1;st.push(i)}};
 edge.forEach(add);while(st.length)each(st.pop(),add);
 if(!st.length)for(const i of edge)if(wh[i])bg[i]=1;
 grow(bg,R+1,i=>wh[i]);
 /* huecos de fondo entre partes del dibujo: blanco puro y liso que sí conecta con el borde */
 const pl=new Uint8Array(N),add2=i=>{if(!pl[i]&&wh[i]){pl[i]=1;st.push(i)}};edge.forEach(add2);while(st.length)each(st.pop(),add2);
 const vis=new Uint8Array(N),pure=i=>pl[i]&&!bg[i]&&Math.min(a[i*4],a[i*4+1],a[i*4+2])>=252,gap=[];for(let s=0;s<N;s++){if(vis[s]||!pure(s))continue;const comp=[s];vis[s]=1;for(let k=0;k<comp.length;k++)each(comp[k],q=>{if(!vis[q]&&pure(q)){vis[q]=1;comp.push(q)}});if(comp.length>N*.004)for(const i of comp)gap.push(i)}
 if(gap.length){const hole=new Uint8Array(N);for(const i of gap)hole[i]=1;grow(hole,14,i=>wh[i]&&Math.min(a[i*4],a[i*4+1],a[i*4+2])>=248);for(let i=0;i<N;i++)if(hole[i])bg[i]=1}
 /* comerse el cerco claro que deja la compresión de la imagen */
 grow(bg,4,i=>{const j=i*4,lo=Math.min(a[j],a[j+1],a[j+2]);return lo>=190&&Math.max(a[j],a[j+1],a[j+2])-lo<=45});
 /* quitar motas sueltas */
 const seen=new Uint8Array(N),min=N*.0004;for(let s=0;s<N;s++){if(bg[s]||seen[s])continue;const comp=[s];seen[s]=1;for(let k=0;k<comp.length;k++)each(comp[k],q=>{if(!bg[q]&&!seen[q]){seen[q]=1;comp.push(q)}});if(comp.length<min)for(const i of comp)bg[i]=1}
 /* borde suave: se difumina la silueta (no la imagen) y se recorta el halo blanco */
 let m=Float32Array.from(bg,v=>1-v);const t=new Float32Array(N),r=2;
 for(let pass=0;pass<2;pass++){for(let y=0;y<h;y++)for(let x=0;x<w;x++){let s=0;for(let k=-r;k<=r;k++)s+=m[y*w+Math.min(w-1,Math.max(0,x+k))];t[y*w+x]=s/(2*r+1)}
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){let s=0;for(let k=-r;k<=r;k++)s+=t[Math.min(h-1,Math.max(0,y+k))*w+x];m[y*w+x]=s/(2*r+1)}}
 for(let i=0;i<N;i++){const v=Math.max(0,Math.min(1,(m[i]-.55)/.35));a[i*4+3]=Math.round(a[i*4+3]*v*v*(3-2*v))}
 g.putImageData(id,0,0);return c.toDataURL('image/png')})().catch(()=>src);CUT.set(src,p)}return p}
function cutImg(src){const im=E('img');im.alt='';im.style.visibility='hidden';cutBg(src).then(u=>{im.src=u;im.style.visibility=''});return im}
function countsRow(d,names){const q=queue(d),r=E('div','bx-n');[q.nw.length,q.lrn.length,q.rev.length].forEach((v,i)=>{const x=E('span','k'+i);x.append(E('b',null,String(v)),E('i',null,names[i]));r.append(x)});return r}
function deckBox(d){const all=allC(d),n=all.length,ns=kids(d).length,w=E('div','fx'+(String(d.name).length>22?' largo':''));w.style.setProperty('--bx',deckColor(d));
 /* canto del taco de fichas */
 w.append(E('div','fx-taco'),E('div','fx-banda'));
 /* tres fichas de pie, como separadores */
 const qs=[];for(const c of all){const t=dkPlain(c.q);if(t){qs.push(t.slice(0,60));if(qs.length===3)break}}
 for(let i=0;i<3;i++){const c=E('div','fx-c c'+i),h=E('div','fx-h'),txt=qs[2-i]||(i<2?'':n?'Ficha ilustrada':'Sin fichas aún');
  h.append(E('span',null,txt),E('b',null,i===2?String(n):''));c.append(h);
  if(i===2){const im=all.find(x=>x.qi&&okCover(x.qi));if(im){const t=E('img');t.src=im.qi;t.alt='';c.append(t)}else c.append(E('p',null,txt))}
  w.append(c)}
 /* costado con el lomo */
 const side=E('div','fx-side');side.append(E('span',null,d.name));
 /* frente */
 const fr=E('div','fx-front'),hd=E('div','fx-hd'),sm=E('small');sm.append(E('b',null,'FLASHCARDS'),' DE');hd.append(sm,E('strong',null,d.name));if(ns)hd.append(E('em',null,ns+(ns===1?' submazo':' submazos')));
 const art=E('div','fx-art');if(okCover(d.cover))art.append(cutImg(d.cover));else art.append(E('div','fx-mono',(Array.from(String(d.name).trim())[0]||'M').toUpperCase()));
 fr.append(hd,art,countsRow(d,['Nuevas','Aprend.','Repaso']));
 w.append(side,fr);return w}
/* árbol de submazos: miniatura, nombre y flecha para desplegar en cualquier nivel */
function subTree(parent,into,lv,opt){for(const k of kids(parent)){
 const ks=kids(k),row=E('div','st-row');row.style.paddingLeft=(Math.min(lv,6)*16)+'px';
 const cv=E('button','st-cv');cv.type='button';cv.innerHTML=ic('right',18);
 const mini=E('span','st-mini');mini.style.setProperty('--bx',deckColor(k));
 if(okCover(k.cover))mini.append(cutImg(k.cover));else mini.textContent=(Array.from(String(k.name).trim())[0]||'M').toUpperCase();
 const n=allC(k).length;mini.append(E('i','st-c c1'),E('i','st-c c2'),E('b','st-n',String(n)));const
  hit=E('div','st-hit'),tx=E('div','st-tx');hit.tabIndex=0;hit.setAttribute('role','button');
 tx.append(E('b',null,k.name),E('span',null,n+(n===1?' tarjeta':' tarjetas')+(ks.length?' · '+ks.length+(ks.length===1?' submazo':' submazos'):'')),countsRow(k,['nue.','apr.','rep.']));hit.append(mini,tx);
 opt.bind(hit,k);hit.onkeydown=e=>{if(e.key==='Enter')hit.click()};row.append(cv,hit);if(opt.extra)opt.extra(row,k);into.append(row);
 if(!ks.length){cv.disabled=true;continue}
 const box=E('div','st-box');into.append(box);
 const set=on=>{box.hidden=!on;cv.classList.toggle('op',on);cv.setAttribute('aria-expanded',String(on));cv.setAttribute('aria-label',(on?'Plegar ':'Desplegar ')+k.name);if(on&&!box.firstChild)subTree(k,box,lv+1,opt)};
 cv.onclick=()=>{k.open=!k.open;saveCards(k);set(!!k.open)};set(!!k.open)}}
async function coverEditor(d,inside){
 await modal('Portada del mazo',(b,f,done)=>{
  const pv=E('div','bx-pv'),row=E('div','es-row'),sw=E('div','bx-sw');
  const draw=()=>{pv.replaceChildren(deckBox(d));row.replaceChildren(tbtn('img',d.cover?'Cambiar foto':'Elegir foto',pick,'pri'));
   if(d.cover)row.append(tbtn('trash','Quitar foto',()=>{delete d.cover;saveCards(d);draw()}));
   for(const x of sw.children)x.setAttribute('aria-pressed',String(x.dataset.c===deckColor(d)))};
  const pick=async()=>{const file=await pickFile('image/*');if(!file)return;try{d.cover=await imgFromFile(file,640);saveCards(d);draw()}catch(e){T('No se pudo abrir esa imagen')}};
  for(const c of BXC){const x=E('button');x.type='button';x.dataset.c=c;x.style.background=c;x.setAttribute('aria-label','Color '+(BXC.indexOf(c)+1));x.onclick=()=>{d.color=c;saveCards(d);draw()};sw.append(x)}
  b.append(pv,row,E('div','es-lbl','Color de la caja'),sw);draw();
  f.append(mbtn('Listo',()=>done(true),'pri'))},{sheet:innerWidth<600});
 inside?screenEdit(d):screenDecks()}

function screenRoot(){try{ltHint()}catch(e){}
 header('Tarjetas',{actions:CARDS.decks.length?[tbtn('plus','Nuevo mazo',()=>newDeck(),'pri cx-new'),ibtn('sel',()=>{DSEL=new Set();screenDecks()},'Seleccionar mazos'),ibtn('dots',()=>cxMore(true),'Más opciones')]:[ibtn('dots',()=>cxMore(false),'Más opciones')]});
 const b=body();ONCLOSE=null;KEYH=null;REFRESH=null;b.classList.add('cx-dk');
 if(!CARDS.decks.length){const e=E('div','es-empty');e.innerHTML='<div class="ico">'+ic('cards',36)+'</div><h3>Crea tu primer mazo</h3><div>Escribe tarjetas de pregunta y respuesta, importa un archivo (CSV, TXT, JSON, Anki) o captura un esquema de tu lienzo como imagen.</div>';
  const r=E('div','es-row');r.style.justifyContent='center';r.append(tbtn('plus','Crear mazo',newDeck,'pri'),tbtn('up','Importar',()=>importFlow(null)));e.append(r);b.append(e);return}
 for(const d of CARDS.decks)if(d.parent===d.id)delete d.parent;
 const roots=CARDS.decks.filter(d=>!d.parent||!findDeck(d.parent)).sort(byName);evalAch();
 const tree=E('div','tr bx-grid');for(const d of roots)tree.append(deckTile(d));b.append(tree);if(DSEL)selHead(roots)}
/* ===== v148: navegación por niveles. Tocar un mazo entra a sus submazos; tocar un submazo entra a los suyos, y así. Mantener presionado abre el menú. ===== */
let CURB=null;
let DSEL=null,CURE=null;
const dsub=d=>[d,...kids(d).flatMap(dsub)];
function selHead(list){header(DSEL.size+' seleccionados',{back:()=>{DSEL=null;screenDecks()},actions:[tbtn('sel','Todos',()=>{const all=list.every(d=>DSEL.has(d.id));for(const d of list)all?DSEL.delete(d.id):DSEL.add(d.id);screenDecks()}),tbtn('x','Eliminar',async()=>{
 const gone=new Set(CARDS.decks.filter(d=>DSEL.has(d.id)).flatMap(dsub).map(d=>d.id));if(!gone.size)return;
 if(!await confirmM('Eliminar mazos','Se eliminarán '+gone.size+' mazos (con sus submazos y tarjetas). No se puede deshacer.','Eliminar'))return;
 CARDS.decks=CARDS.decks.filter(d=>!gone.has(d.id));for(const i of gone)SV.del.add(i);SV.gc=true;saveCards();DSEL=null;screenDecks();T('Mazos eliminados')},'pri')]})}
function screenDecks(){let d=CURB&&findDeck(CURB);while(d&&!kids(d).length)d=d.parent?findDeck(d.parent):null;if(d)screenBrowse(d);else{CURB=null;screenRoot()}}
const tapDeck=d=>{if(DSEL){DSEL.has(d.id)?DSEL.delete(d.id):DSEL.add(d.id);screenDecks()}else if(kids(d).length){CURB=d.id;screenBrowse(d)}else if(d.parent)screenEdit(d);else deckMenu(d)};
function studyDeck(d){const L=qList(d);if(L.length)runStudy(d,L);else{if(allC(d).some(c=>c.seen&&c.lrn&&(c.due||0)>Date.now()))runStudy(d,[]);else T('¡Felicidades! «'+d.name+'» está al día')}}
function pressBind(el,d,tap){let tm=0,x0=0,y0=0,long=false;
 el.addEventListener('pointerdown',e=>{long=false;x0=e.clientX;y0=e.clientY;el.classList.add('pr');clearTimeout(tm);tm=setTimeout(()=>{if(DSEL)return;long=true;el.classList.remove('pr');try{navigator.vibrate&&navigator.vibrate(25)}catch(_){}deckMenu(d)},500)});
 const stop=()=>{clearTimeout(tm);el.classList.remove('pr')};
 el.addEventListener('pointermove',e=>{if(Math.abs(e.clientX-x0)>10||Math.abs(e.clientY-y0)>10)stop()});
 el.addEventListener('pointerup',stop);el.addEventListener('pointercancel',stop);el.addEventListener('pointerleave',stop);
 el.addEventListener('contextmenu',e=>e.preventDefault());
 el.addEventListener('click',e=>{if(long){e.preventDefault();e.stopPropagation();long=false;return}tap()})}
function deckTile(d){const ks=kids(d),r=E('div','bx-it'),hit=E('div','bx-hit');hit.tabIndex=0;hit.setAttribute('role','button');hit.setAttribute('aria-label',(d.parent?'Submazo ':'Mazo ')+d.name+(ks.length?', '+ks.length+' submazos':''));hit.append(deckBox(d));pressBind(hit,d,()=>tapDeck(d));if(DSEL&&DSEL.has(d.id))r.classList.add('dsel');hit.onkeydown=e=>{if(e.key==='Enter')tapDeck(d)};
 const q=queue(d),nd=q.nw.length+q.lrn.length+q.rev.length,ft=E('div','bx-ft'),wt=nd?Infinity:Math.min(Infinity,...allC(d).filter(x=>x.seen&&x.lrn&&!x.sus&&x.bur!==todayK()&&x.due>Date.now()&&x.due-Date.now()<=30*MIN).map(x=>x.due)),c=E('button','bx-due'+(nd?'':' z'),nd?'▶ Estudiar':wt<Infinity?'⏳ En '+Math.max(1,Math.ceil((wt-Date.now())/MIN))+' min':'Al día');c.type='button';if(nd||wt<Infinity)c.onclick=()=>studyDeck(d);c.title=q.nw.length+' nuevas · '+q.lrn.length+' en aprendizaje · '+q.rev.length+' para repasar';
 ft.append(c);{const ex=ibtn('exam',()=>ltOpen(d),'Modo examen');ex.classList.add('lt-exbtn');ft.append(ex)}r.append(hit,ft);
 return r}
function screenBrowse(d){CURB=d.id;const par=d.parent&&findDeck(d.parent),ks=kids(d),all=allC(d);
 header(d.name,{sub:all.length+(all.length===1?' tarjeta':' tarjetas')+' · '+ks.length+(ks.length===1?' submazo':' submazos'),back:()=>{CURB=par?par.id:null;screenDecks()},actions:[tbtn('plus','Submazo',()=>newDeck(d),'pri cx-new'),ibtn('sel',()=>{DSEL=new Set();screenDecks()},'Seleccionar mazos')]});
 const b=body();ONCLOSE=null;KEYH=null;REFRESH=null;b.classList.add('cx-dk');
 const bc=E('div','bk-bc'),r0=E('button',null,'Mazos');r0.type='button';r0.onclick=()=>{CURB=null;screenDecks()};bc.append(r0);
 const path=[];for(let y=d,g=0;y&&g<60;y=y.parent?findDeck(y.parent):null,g++)path.unshift(y);
 path.forEach((x,i)=>{bc.append(E('span','bk-sep','›'));const last=i===path.length-1,bt=E('button',last?'on':null,x.name);bt.type='button';if(!last)bt.onclick=()=>{CURB=x.id;screenDecks()};bc.append(bt)});
 b.append(bc);
 const g=E('div','tr bx-grid');for(const k of ks)g.append(deckTile(k));b.append(g);if(DSEL)selHead(ks)}
async function newDeck(parent){if(!parent||!parent.id)parent=null;const n=await promptM(parent?'Nuevo submazo en «'+parent.name+'»':'Nuevo mazo','',{ph:'Ej.: Farmacología — antibióticos',ok:'Crear'});if(n==null)return;const nm=n.trim()||(parent?'Submazo '+(kids(parent).length+1):'Mazo '+(CARDS.decks.length+1));const d={id:uid('d'),name:nm.slice(0,80),cards:[],t:Date.now()};if(parent&&parent.id)d.parent=parent.id;CARDS.decks.push(d);saveCards();screenEdit(d);T(parent?'Submazo creado en «'+parent.name+'»':'Mazo creado')}
/* ventana del mazo o submazo: lista compacta, una opción por fila */
async function deckMenu(d,inside,pick){const st=subtree(d),nc=st.reduce((a,x)=>a+x.cards.length,0);
 const v=pick||await modal(d.name,(b,f,done)=>{
  for(const[icon,label,k]of[['plus','Añadir tarjeta','add'],['up','Importar tarjetas al mazo','imp'],['search','Buscar tarjeta','edit'],['folder','Crear submazo','sub'],['edit','Renombrar mazo','ren'],['img','Portada: foto y color','cov'],['gear','Ajustes del mazo','set'],['play','Estudio personalizado','cus'],['exam','Modo examen','exam'],['folder','Mover mazo','mv'],['down','Exportar mazo','exp'],['trash','Eliminar mazo','del']]){
   const x=E('button','dm-r'+(k==='del'?' dng':''));x.type='button';x.innerHTML=ic(icon,20)+'<span></span>';x.lastChild.textContent=label;x.onclick=()=>done(k);b.append(x)}
  f.append(mbtn('Cerrar',()=>done(null)))});
 if(v==null)return;
 if(v==='mv'||v==='rst'){deckSettings(d,v,inside);return}
 if(v==='imp'){importFlow(d);return}
 if(v==='cov'){coverEditor(d,inside);return}
 if(v==='add'){REFRESH=screenDecks;editCard(d,null)}
 else if(v==='edit'){screenEdit(d,false,true)}
 else if(v==='sub')newDeck(d);
 else if(v==='set')deckSettings(d,null,inside);
 else if(v==='stats')screenStats(d);
 else if(v==='dup')dedupeDeck(d);
 else if(v==='cus')studySetup(d);else if(v==='exam')ltOpen(d);
 else if(v==='ren'){const n=await promptM('Renombrar mazo',d.name);if(n&&n.trim()){d.name=n.trim().slice(0,80);saveCards();inside?screenEdit(d):screenDecks()}}
 else if(v==='exp')exportFlow(st);
 else if(v==='del'){if(await confirmM('Eliminar mazo','Se eliminará «'+d.name+'»'+(st.length>1?' con '+(st.length-1)+' submazos':'')+' y '+nc+' tarjetas. No se puede deshacer.','Eliminar')){const ids=new Set(st.map(x=>x.id));CARDS.decks=CARDS.decks.filter(x=>!ids.has(x.id));for(const i of ids)SV.del.add(i);SV.gc=true;saveCards();screenDecks();T('Mazo eliminado')}}}
async function deckSettings(d,act,inside){const st=subtree(d);
  const v=act||await modal('Ajustes',(b,f,done)=>{const sec=(t,h,box=b)=>{box.append(E('div','aj-q',t));if(h)box.append(E('div','cd-meta',h))};
   const pick=(opts,val,fn,box=b)=>{const r=E('div','aj-op');for(const[k,l,h]of opts){const x=E('button','aj-b'+(k===val?' on':''));x.type='button';x.dataset.k=k;x.setAttribute('aria-pressed',k===val);x.append(E('b',null,l));if(h)x.append(E('span',null,h));x.onclick=()=>{fn(k);mark(r,k)};r.append(x)}box.append(r);return r};
   const mark=(r,k)=>{for(const x of r.children){const on=String(x.dataset.k)===String(k);x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)}};
   sec('¿Cuántas tarjetas nuevas quieres por día?','Si recién empiezas, deja 30. Los repasos aparecen aparte.');
   const ni=E('input','es-in');ni.type='number';ni.min='1';ni.max='9999';ni.inputMode='numeric';ni.value=String(newPerDay());ni.setAttribute('aria-label','Otra cantidad');
   const save=n=>{if(setNewPerDay(n))T('Guardado: '+newPerDay()+' nuevas por día');else T('Escribe un número entre 1 y 9999');ni.value=String(newPerDay())};
   const num=pick([[10,'10'],[20,'20'],[30,'30'],[50,'50']],newPerDay(),n=>save(n));num.classList.add('num');
   const o=E('label','aj-otra');o.append(E('span',null,'Otra cantidad:'),ni);b.append(o);ni.onchange=()=>{save(ni.value);mark(num,newPerDay())};
   sec('¿En qué orden quieres verlas?');
   pick([['rand','Mezcladas','Salen en desorden (recomendado)'],['seq','En orden','Como las guardaste']],orderRand()?'rand':'seq',k=>{setOrder(k);T('Guardado')});
   const ns=st.reduce((a,x)=>a+x.cards.filter(c=>c.sus).length,0);
   if(ns){sec('Tarjetas pausadas',ns+(ns===1?' tarjeta no aparece':' tarjetas no aparecen')+' al estudiar.');b.append(tbtn('play','Volver a mostrarlas',()=>done('unsus'),'sm'))}
   const adv=E('div','aj-adv');adv.hidden=true;const t=tbtn('down','Opciones avanzadas',()=>{adv.hidden=!adv.hidden;t.setAttribute('aria-expanded',!adv.hidden);if(!adv.hidden)adv.scrollIntoView({block:'nearest'})},'sm');t.setAttribute('aria-expanded','false');b.append(t,adv);
   sec('¿Cada cuánto repasar?','Se aplica a todos los mazos. Cambia solo los próximos repasos. Si no estás seguro, deja «Normal».',adv);
   pick([[.85,'Poco','Menos repasos'],[.9,'Normal','Recomendado'],[.95,'Mucho','Más repasos']],CFG.ret,k=>{CFG.ret=k;CARDS.cfg=CARDS.cfg||{};CARDS.cfg.ret=k;saveCards('meta');T('Guardado')},adv);
   sec('Más sobre este mazo');const mas=E('div','dm-mas');for(const[icon,label,k]of[['edit','Renombrar','ren'],['trophy','Mi progreso','stats'],['copy','Buscar repetidas','dup'],['flip','Empezar de cero','rst']])mas.append(tbtn(icon,label,()=>done(k),'sm'+(k==='rst'?' dng':'')));b.append(mas);
   f.append(mbtn('Listo',()=>done(null),'pri'))},{wide:true,sticky:true});
 if(!v){if(!inside)screenDecks();return}
 if(v==='ren'||v==='stats'||v==='dup'){deckMenu(d,inside,v);return}
 if(v==='unsus'){for(const x of st)for(const c of x.cards){delete c.sus;delete c.bur;delete c.lap}saveCards();REFRESH?REFRESH():screenDecks();T('Tarjetas reactivadas');return}
 if(v==='mv'){const bad=new Set(st.map(x=>x.id)),path=x=>{const p=[];for(let y=x,g=0;y&&g<60;y=y.parent?findDeck(y.parent):null,g++)p.unshift(y.name);return p.join(' › ')};
  const to=await sheet('Mover «'+d.name+'» a…',[{icon:'folder',label:'Nivel superior',v:'__root'}].concat(CARDS.decks.filter(x=>!bad.has(x.id)).map(x=>({icon:'folder',label:path(x),v:x.id})).sort((a,b)=>COLL.compare(a.label,b.label))));if(!to)return;if(to==='__root')delete d.parent;else d.parent=to;saveCards();screenDecks();T('Mazo movido');return}
 if(v==='rst'){if(await confirmM('Reiniciar progreso','Se borrará el avance de estudio de «'+d.name+'»'+(st.length>1?' y sus submazos':'')+'.','Reiniciar')){for(const x of st){delete x.td;for(const c of x.cards){for(const k of PROGK)delete c[k];c.box=0;c.due=0;c.seen=0;c.ok=0}}{const m=CARDS.nc&&CARDS.nc.m;if(m){for(const x of st){delete m[x.id];if(CARDS.nc.ids)delete CARDS.nc.ids[x.id];const off=CARDS.nc.off||(CARDS.nc.off={});for(const c of x.cards)off[c.id]=Date.now()}for(let a=d.parent?findDeck(d.parent):null;a;a=a.parent?findDeck(a.parent):null){delete m[a.id];if(CARDS.nc.ids)delete CARDS.nc.ids[a.id]}}}saveCards();saveCards('meta');REFRESH?REFRESH():screenDecks();T('Progreso reiniciado')}return}
}

/* --- editor de mazo --- */
let DKK=null;
/* texto plano de una tarjeta (por si trae formato) */
function dkPlain(s){s=String(s||'');if(s.indexOf('<')<0&&s.indexOf('&')<0)return s.trim();try{return new DOMParser().parseFromString(s.replace(/<br\s*\/?>/gi,' ').replace(/<\/(div|p|li)>/gi,' '),'text/html').body.textContent.replace(/\s+/g,' ').trim()}catch(e){return s}}
const dkNorm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function screenEdit(d,autoNew,openSearch){CURE=d.id;
 const par=d.parent&&findDeck(d.parent),all=subtree(d),nAll=all.reduce((a,x)=>a+x.cards.length,0),nk=kids(d).length;
 const hdr=()=>header(d.name,{sub:nAll+(nAll===1?' tarjeta':' tarjetas')+(nk?' · '+nk+(nk===1?' submazo':' submazos'):''),back:()=>{CURB=nk?d.id:(par?par.id:null);screenDecks()},actions:[ibtn('dots',()=>deckMenu(d,true),'Opciones del mazo')]});
 hdr();
 const b=body();KEYH=null;REFRESH=null;
 const keep=DKK&&DKK.id===d.id?DKK:null;DKK=null;let q=keep?keep.q:'',shown=keep?keep.n:0;const PG=60;
 /* barra: mazo actual ▾ · + · lupa */
 const bar=E('div','dk-bar'),tt=E('button','dk-t');tt.type='button';
 tt.innerHTML='<span class="r1"><b></b><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M7 10l5 6 5-6z" fill="currentColor"/></svg></span><small></small>';
 tt.querySelector('b').textContent=d.name;const cnt=tt.querySelector('small');tt.setAttribute('aria-label','Cambiar de mazo');
 tt.onclick=async()=>{const dep=x=>{let n=0,p=x,g=0;while(p.parent&&(p=findDeck(p.parent))&&g++<30)n++;return n};const items=[],seen=new Set();
  const walk=x=>{if(seen.has(x.id))return;seen.add(x.id);const c=allC(x).length;items.push({icon:'folder',label:'· '.repeat(dep(x))+x.name,sub:c+(c===1?' tarjeta':' tarjetas')+(x.id===d.id?' · estás aquí':''),v:x.id,go:x.id===d.id});kids(x).forEach(walk)};
  CARDS.decks.filter(x=>!x.parent||!findDeck(x.parent)).sort(byName).forEach(walk);
  const v=await sheet('Ir a otro mazo',items);if(v&&v!==d.id){const t=findDeck(v);if(t)screenEdit(t)}};
 const sw=E('div','dk-sw'),s=E('input');s.type='search';s.placeholder='Buscar en todas las tarjetas…';s.value=q;s.style.userSelect='text';sw.append(s);sw.hidden=!(q||openSearch||keep&&keep.open);const verSub=()=>{sh.hidden=fl.hidden=!sw.hidden||!!SEL};
 const bs=ibtn('search',()=>{if(sw.hidden){sw.hidden=false;bd.scrollTop=0;s.focus()}else if(s.value){s.value='';s.oninput()}else sw.hidden=true;verSub()},'Buscar tarjetas');
 const addB=ibtn('plus',()=>editCard(d,null),'Añadir tarjeta'),selB=ibtn('sel',()=>setSel(true),'Seleccionar tarjetas');
 bar.append(tt,addB,selB,bs);
 /* submazos (igual que antes) */
 const sh=E('div','cd-sh');sh.innerHTML='<span>Submazos</span>';const fl=E('div','st-panel');fl.style.setProperty('--bx',deckColor(d));
 subTree(d,fl,0,{bind:(el,k)=>{el.onclick=()=>screenEdit(k)}});
 /* TODAS las tarjetas del mazo y de todos sus submazos, pregunta | respuesta */
 const pairs=all.flatMap(x=>x.cards.map(c=>[c,x])),IDX=new Map();
 const idx=c=>{let t=IDX.get(c);if(t===undefined){t=dkNorm(dkPlain(c.q)+' '+dkPlain(c.a));IDX.set(c,t)}return t};
 const hd2=E('div','dk-hd');hd2.append(E('span',null,'Pregunta'),E('span',null,'Respuesta'));
 const list=E('div','cd-list');b.append(bar,sw);if(nk)b.append(sh,fl);if(nAll)b.append(hd2);b.append(list);
 const more=E('div','dk-more','Cargando más tarjetas…');let cur=[],drawn=0,io=null;
 const row=([c,x])=>{const r=E('div','dk-row');r.setAttribute('role','button');r.tabIndex=0;
  for(const[t,im,k]of[[c.q,c.qi,'dk-q'],[c.a,c.ai,'dk-a']]){const cell=E('div','dk-c '+k),tx=E('div','dk-x'),p=dkPlain(t);tx.textContent=p||(im?'':'—');if(p||!im)cell.append(tx);if(im){const i=E('img');i.src=im;i.loading='lazy';cell.append(i)}r.append(cell)}
  const tap=()=>{if(SEL)toggle(c,r);else editCard(x,c)};
  if(SEL&&SEL.has(c))r.classList.add('sel');
  r.onclick=tap;r.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tap()}};
  longPress(r,()=>{if(SEL)toggle(c,r);else cardMenu(c,x)});return r};
 /* --- toque largo y selección múltiple --- */
 let SEL=null;
 const nTxt=n=>n+(n===1?' tarjeta':' tarjetas');
 const reload=()=>{const y=bd.scrollTop;DKK={id:d.id,q,n:Math.max(shown,PG),open:!sw.hidden};screenEdit(d);bd.scrollTop=y};
 function longPress(r,fn){let t=0,x0=0,y0=0,down=false,fired=false;
  const stop=()=>{clearTimeout(t);t=0};
  /* al soltar después de un toque largo, ese «clic» no debe abrir nada ni pulsar un botón de la ventana */
  const fire=()=>{stop();if(fired)return;fired=true;try{navigator.vibrate&&navigator.vibrate(30)}catch(e){}
   if(down){const eat=e=>{e.stopPropagation();e.preventDefault()};addEventListener('click',eat,true);
    const end=()=>{removeEventListener('pointerup',end,true);removeEventListener('pointercancel',end,true);setTimeout(()=>removeEventListener('click',eat,true),350)};
    addEventListener('pointerup',end,true);addEventListener('pointercancel',end,true)}
   fn()};
  r.addEventListener('pointerdown',e=>{stop();fired=false;if(e.button)return;down=true;x0=e.clientX;y0=e.clientY;t=setTimeout(fire,500)});
  r.addEventListener('pointermove',e=>{if(t&&Math.hypot(e.clientX-x0,e.clientY-y0)>10)stop()});
  for(const ev of['pointerup','pointercancel','pointerleave'])r.addEventListener(ev,()=>{stop();down=false});
  r.addEventListener('contextmenu',e=>{e.preventDefault();if(!down)fired=false;fire()})}
 const selHeader=()=>{const n=SEL.size,full=cur.length>0&&cur.every(([c])=>SEL.has(c));
  header(n?n+(n===1?' seleccionada':' seleccionadas'):'Seleccionar tarjetas',{back:()=>setSel(false),actions:[tbtn('check',full?'Ninguna':'Todas',()=>{for(const[c]of cur)full?SEL.delete(c):SEL.add(c);[...list.querySelectorAll('.dk-row')].forEach((r,i)=>r.classList.toggle('sel',SEL.has(cur[i][0])));selHeader()},'sm')]});
  const sb=E('div','es-selbar'),sel=pairs.filter(([c])=>SEL.has(c)),allSus=n>0&&sel.every(([c])=>c.sus);
  for(const[icon,label,fn,cls]of[['folder','Mover',()=>moveCards(sel)],[allSus?'play':'eye',allSus?'Reactivar':'Suspender',()=>susCards(sel,!allSus)],['trash','Eliminar',()=>delCards(sel),'dng']]){const x=tbtn(icon,label,fn,cls);x.disabled=!n;sb.append(x)}
  root.insertBefore(sb,scrim)};
 function toggle(c,r){SEL.has(c)?SEL.delete(c):SEL.add(c);r.classList.toggle('sel',SEL.has(c));selHeader()}
 function setSel(on,first){SEL=on?new Set(first?[first]:[]):null;b.classList.toggle('dk-selmode',on);
  for(const el of[addB,selB])el.hidden=on;verSub();
  if(on){KEYH=e=>{if(e.key==='Escape'){setSel(false);return true}return false};selHeader()}else{KEYH=null;hdr()}
  [...list.querySelectorAll('.dk-row')].forEach((r,i)=>r.classList.toggle('sel',!!SEL&&SEL.has(cur[i][0])))}
 async function cardMenu(c,x){const v=await sheet('Opciones de la tarjeta',[{icon:'edit',label:'Editar',v:'ed'},{icon:'sel',label:'Seleccionar varias',v:'sel'},{icon:'folder',label:'Mover a otro mazo',v:'mv'},{icon:c.sus?'play':'eye',label:c.sus?'Reactivar':'Suspender',sub:c.sus?'Volverá a salir en el estudio':'No saldrá en el estudio',v:'sus'},{icon:'trash',label:'Eliminar',v:'del',danger:true}]);
  if(v==='ed')editCard(x,c);else if(v==='sel')setSel(true,c);else if(v==='mv')moveCards([[c,x]]);else if(v==='sus')susCards([[c,x]],!c.sus);else if(v==='del')delCards([[c,x]])}
 async function moveCards(sel){const from=new Set(sel.map(p=>p[1])),items=[{icon:'plus',label:'Nuevo mazo',v:'+'}],seen=new Set();
  const walk=(m,dp)=>{if(seen.has(m.id))return;seen.add(m.id);if(!(from.size===1&&from.has(m)))items.push({icon:'folder',label:'· '.repeat(dp)+m.name,sub:nTxt(allC(m).length),v:m.id});kids(m).forEach(k=>walk(k,dp+1))};
  CARDS.decks.filter(m=>!m.parent||!findDeck(m.parent)).sort(byName).forEach(m=>walk(m,0));
  const v=await sheet('Mover '+nTxt(sel.length)+' a…',items);if(!v)return;
  let to;if(v==='+'){const n=await promptM('Nuevo mazo','',{ph:'Ej.: Farmacología',ok:'Crear y mover'});if(n==null)return;to={id:uid('d'),name:(n.trim()||'Mazo '+(CARDS.decks.length+1)).slice(0,80),cards:[],t:Date.now()};CARDS.decks.push(to)}else to=findDeck(v);
  if(!to)return;let moved=0;
  for(const src of from){if(src===to)continue;const ids=new Set(sel.filter(p=>p[1]===src).map(p=>p[0].id));
   /* las tapas de una misma imagen viajan juntas, para que no se dupliquen al editarlas */
   const grp=new Set(src.cards.filter(c=>ids.has(c.id)&&c.t==='occ'&&c.grp).map(c=>c.grp)),go=c=>ids.has(c.id)||(c.t==='occ'&&grp.has(c.grp));
   const out=src.cards.filter(go);src.cards=src.cards.filter(c=>!go(c));to.cards.push(...out);moved+=out.length;saveCards(src)}
  saveCards(to);reload();T(moved?nTxt(moved)+(moved===1?' movida a «':' movidas a «')+to.name+'»':'Ya estaban en «'+to.name+'»')}
 function susCards(sel,on){for(const[c,x]of sel){if(on)c.sus=1;else{delete c.sus;delete c.lap}delete c.bur;saveCards(x)}
  reload();T(nTxt(sel.length)+(on?(sel.length===1?' suspendida':' suspendidas'):(sel.length===1?' reactivada':' reactivadas')))}
 async function delCards(sel){const n=sel.length;if(!await confirmM('Eliminar '+nTxt(n),(n===1?'Se eliminará esta tarjeta.':'Se eliminarán '+n+' tarjetas.')+' No se puede deshacer.','Eliminar'))return;
  const ids=new Set(sel.map(p=>p[0].id));for(const src of new Set(sel.map(p=>p[1]))){src.cards=src.cards.filter(c=>!ids.has(c.id));saveCards(src)}
  SV.gc=true;reload();T(nTxt(n)+(n===1?' eliminada':' eliminadas'))}
 const draw=()=>{more.remove();if(io)io.unobserve(more);const end=Math.min(shown,cur.length),fr=document.createDocumentFragment();for(;drawn<end;drawn++)fr.append(row(cur[drawn]));list.append(fr);if(drawn<cur.length){list.append(more);if(io)io.observe(more)}};
 if('IntersectionObserver' in window){io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){shown+=PG;draw()}},{root:bd,rootMargin:'600px'})}else{more.textContent='Mostrar más';more.onclick=()=>{shown+=PG;draw()}}
 const render=()=>{const nq=dkNorm(q);cur=nq?pairs.filter(([c])=>idx(c).includes(nq)):pairs;drawn=0;list.innerHTML='';
  cnt.textContent=cur.length+(cur.length===1?' tarjeta mostrada':' tarjetas mostradas');
  if(SEL)selHeader();
  if(!cur.length){list.append(E('div','es-empty',nAll?'Sin resultados':'Aún no hay tarjetas. Añade la primera con el + de arriba, o impórtalas desde el menú ⋯.'));return}
  hd2.hidden=false;if(shown<PG)shown=PG;draw()};
 s.oninput=()=>{q=s.value.trim().toLowerCase();shown=PG;render();bd.scrollTop=0};
 sh.hidden=fl.hidden=!sw.hidden;render();if(openSearch&&!(keep&&!sw.hidden))setTimeout(()=>s.focus(),100);
 REFRESH=()=>{const y=bd.scrollTop;DKK={id:d.id,q,n:Math.max(shown,PG),open:!sw.hidden};screenEdit(d);bd.scrollTop=y};
 if(autoNew)setTimeout(()=>editCard(d,null),120)}

/* --- texto enriquecido --- */
const OKT=new Set('B STRONG I EM U S STRIKE DEL INS MARK SPAN FONT BR DIV P UL OL LI IMG SUB SUP H1 H2 H3 H4 H5 H6 BLOCKQUOTE CODE PRE TABLE THEAD TBODY TR TD TH HR SMALL BIG'.split(' '));
const BLK=new Set('SECTION ARTICLE HEADER FOOTER CENTER MAIN ASIDE NAV FIGURE FIGCAPTION DL DT DD ADDRESS DETAILS SUMMARY'.split(' '));
const OKS=/^(color|background-color|background|font-weight|font-style|text-decoration|text-decoration-line|text-decoration-color|font-size|text-align|list-style-type|margin-left|padding-left|vertical-align)$/;
function cleanHtml(h,media){if(!h)return'';h=String(h).replace(/\[sound:[^\]]*\]/g,'');const doc=new DOMParser().parseFromString('<div>'+h+'</div>','text/html'),root=doc.body.firstChild;if(!root)return'';
 const walk=n=>{for(const ch of[...n.childNodes]){if(ch.nodeType===3)continue;if(ch.nodeType!==1){ch.remove();continue}const t=ch.tagName;
  if(/^(SCRIPT|STYLE|AUDIO|VIDEO|IFRAME|OBJECT|EMBED|HEAD|META|LINK|TITLE|SVG|MATH|INPUT|BUTTON|SELECT|TEXTAREA|NOSCRIPT|TEMPLATE)$/.test(t)){ch.remove();continue}
  walk(ch);
  if(!OKT.has(t)){if(BLK.has(t)){const dv=doc.createElement('div');dv.append(...ch.childNodes);ch.replaceWith(dv)}else ch.replaceWith(...ch.childNodes);continue}
  const keep={};if(t==='IMG'){let src=ch.getAttribute('src')||'';if(!/^data:image\//i.test(src)){let k=src;try{k=decodeURIComponent(src)}catch(e){}src=media&&(media.get(k)||media.get(src))||''}if(!src){ch.remove();continue}keep.src=src}
  if(t==='FONT'){const c=ch.getAttribute('color');if(c&&/^#?[\w(),.% ]+$/.test(c))keep.color=c;const z=ch.getAttribute('size');if(z&&/^[1-7+-]{1,2}$/.test(z))keep.size=z}
  if(t==='OL'){const ty=ch.getAttribute('type'),stt=ch.getAttribute('start');if(ty&&/^[1aAiI]$/.test(ty))keep.type=ty;if(stt&&/^\d+$/.test(stt))keep.start=stt}
  if(t==='TD'||t==='TH')for(const a of['colspan','rowspan']){const x=ch.getAttribute(a);if(x&&/^\d+$/.test(x))keep[a]=x}
  const st=[];for(const p of ch.style){if(OKS.test(p)){const val=ch.style.getPropertyValue(p);if(val&&!/url\(|expression|javascript/i.test(val))st.push(p+':'+val)}}
  for(const a of[...ch.attributes])ch.removeAttribute(a.name);for(const k in keep)ch.setAttribute(k,keep[k]);if(st.length)ch.setAttribute('style',st.join(';'))}};
 walk(root);return root.innerHTML.replace(/^(\s|<br\s*\/?>)+|(\s|<br\s*\/?>)+$/g,'')}
const htmlTxt=h=>stripHtml(String(h||'').replace(/<img[^>]*>/gi,' ')).replace(/[ \t]+/g,' ').trim();
const escH=x=>String(x||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\r?\n/g,'<br>');
const TXC=['#ffffff','#adb5bd','#000000','#ff6b6b','#ff922b','#ffd43b','#69db7c','#38d9a9','#4dabf7','#748ffc','#b197fc','#f783ac'];
function richEd(html,ph,onCh){const w=E('div','rt-w'),tb=E('div','rt-tb'),ed=E('div','rt-ed rich');ed.contentEditable='true';ed.spellcheck=true;ed.innerHTML=html||'';ed.dataset.ph=ph;
 let saved=null;const keepSel=()=>{const sl=getSelection();if(sl.rangeCount&&ed.contains(sl.anchorNode))saved=sl.getRangeAt(0).cloneRange()};
 const back=()=>{ed.focus();if(saved){const sl=getSelection();sl.removeAllRanges();sl.addRange(saved)}};
 const ch=()=>{onCh(ed.innerHTML);keepSel();try{refresh()}catch(e){}};
 const ex=(c,v,css)=>{back();try{document.execCommand('styleWithCSS',false,!!css)}catch(e){}document.execCommand(c,false,v);ch()};
 const B=(lbl,title,fn)=>{const b=E('button','rt-b');b.type='button';b.innerHTML=lbl;b.title=title;b.setAttribute('aria-label',title);b.onpointerdown=e=>e.preventDefault();b.onmousedown=e=>e.preventDefault();b.onclick=e=>{e.stopPropagation();fn(b)};tb.append(b);return b};
 const sep=()=>tb.append(E('div','rt-sep'));let pal=null;const closePal=()=>{if(pal){pal.remove();pal=null}};
 const palette=(cols,fn)=>{if(pal){closePal();return}pal=E('div','rt-pal');for(const c of cols){const i=E('i');i.style.background=c==='transparent'?'repeating-linear-gradient(45deg,#555 0 4px,transparent 4px 8px)':c;i.title=c==='transparent'?'Sin color':c;i.onpointerdown=e=>e.preventDefault();i.onmousedown=e=>e.preventDefault();i.onclick=e=>{e.stopPropagation();fn(c);closePal()};pal.append(i)}(tb.classList.contains('rt-dock')?tb.parentNode:w).append(pal);if(tb.classList.contains('rt-dock'))pal.classList.add('rt-pdock')};
 const curList=()=>{const sl=getSelection();let n=sl.rangeCount?sl.anchorNode:null;while(n&&n!==ed){if(n.nodeName==='UL'||n.nodeName==='OL')return n;n=n.parentNode}return null};
 const list=(ord,type)=>{back();let L=curList();const tag=ord?'OL':'UL';
  if(L&&L.nodeName===tag&&(L.style.listStyleType||'')===type){document.execCommand(ord?'insertOrderedList':'insertUnorderedList');ch();return}
  if(!L||L.nodeName!==tag){document.execCommand(ord?'insertOrderedList':'insertUnorderedList');L=curList()}
  if(L)L.style.listStyleType=type;ch()};
 const sv=p=>'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+p+'"/></svg>';
 const st=[];const S=(b,f)=>{st.push([b,f]);return b};
 const size=n=>{back();const v=+document.queryCommandValue('fontSize')||3;ex('fontSize',String(Math.min(7,Math.max(1,v+n))))};
 B('<span style="font-size:13px">A−</span>','Disminuir letra',()=>size(-1));B('<span style="font-size:19px">A+</span>','Agrandar letra',()=>size(1));sep();
 /* la barra es el último bloque de la pantalla (no flota): solo se reserva el hueco que de verdad tape el teclado */
 const vv=window.visualViewport,place=()=>{const m=tb.closest('.es-md');if(!m||!tb.classList.contains('rt-dock'))return;const gap=Math.max(0,Math.round(m.getBoundingClientRect().bottom-(vv?vv.offsetTop+vv.height:innerHeight)));m.style.paddingBottom=gap+'px';m.style.setProperty('--kb',gap+'px')};
 const fit=()=>{place();if(document.activeElement===ed)ed.scrollIntoView({block:'nearest'})};
 const watch=on=>{const f=on?'addEventListener':'removeEventListener';window[f]('resize',fit);if(vv){vv[f]('resize',fit);vv[f]('scroll',place)}};
 const undock=()=>{const m=tb.closest('.es-md');if(!tb.classList.contains('rt-dock'))return;closePal();tb.classList.remove('rt-dock');w.prepend(tb);watch(false);if(m&&!m.querySelector('.rt-dock'))m.style.paddingBottom=''};
 ed.addEventListener('focus',()=>{const m=ed.closest('.es-md');if(!m||tb.classList.contains('rt-dock'))return;tb.classList.add('rt-dock');m.append(tb);watch(true);place();for(const t of[250,600])setTimeout(fit,t)});
 ed.addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement!==ed)undock()},150));
 S(B('<b style="font-size:17px">B</b>','Negrita',()=>ex('bold')),()=>document.queryCommandState('bold'));
 S(B('<i style="font-family:serif;font-size:18px;font-weight:600">I</i>','Cursiva',()=>ex('italic')),()=>document.queryCommandState('italic'));
 const cb=B('<span style="font-weight:700;font-size:17px;border-bottom:4px solid #ff6b6b;line-height:1.1">A</span>','Color de texto',()=>palette(TXC,c=>{cb.firstChild.style.borderBottomColor=c;ex('foreColor',c,1)}));sep();
 const LB=(lbl,t,o,ty)=>S(B(lbl,t,()=>list(o,ty)),()=>{const L=curList();return!!L&&L.nodeName===(o?'OL':'UL')&&(L.style.listStyleType||(o?'decimal':'disc'))===ty});
 LB('<span style="font-size:18px">●</span>','Viñeta redonda',0,'disc');LB('<span style="font-size:18px">○</span>','Viñeta círculo',0,'circle');LB('<span style="font-size:15px">■</span>','Viñeta cuadrada',0,'square');
 LB('1.','Lista numerada',1,'decimal');LB('a.','Lista con letras',1,'lower-alpha');LB('i.','Lista romana',1,'lower-roman');sep();
 B(sv('M11 6h9M11 10h9M11 14h9M11 18h9M3 9l3 3-3 3'),'Subir nivel (Tab)',()=>ex('indent'));B(sv('M11 6h9M11 10h9M11 14h9M11 18h9M7 9l-3 3 3 3'),'Bajar nivel (Mayús+Tab)',()=>ex('outdent'));sep();
 S(B(sv('M4 6h16M4 10h10M4 14h16M4 18h10'),'Alinear a la izquierda',()=>ex('justifyLeft',null,1)),()=>document.queryCommandState('justifyLeft'));
 S(B(sv('M4 6h16M7 10h10M4 14h16M7 18h10'),'Centrar',()=>ex('justifyCenter',null,1)),()=>document.queryCommandState('justifyCenter'));
 S(B(sv('M4 6h16M4 10h16M4 14h16M4 18h16'),'Justificar',()=>ex('justifyFull',null,1)),()=>document.queryCommandState('justifyFull'));
 const all=[...tb.children],cut=all.findIndex(x=>x.title==='Viñeta círculo');all.slice(cut).forEach(x=>x.classList.add('rt-x'));
 const more=B('⋯','Más formato',b=>{b.classList.toggle('on',tb.classList.toggle('rt-all'))});more.classList.add('rt-more');tb.insertBefore(more,all[cut]);
 const refresh=()=>{const sl=getSelection();if(!sl.rangeCount||!ed.contains(sl.anchorNode))return;for(const[b,f]of st){let on=false;try{on=f()}catch(e){}b.classList.toggle('on',on)}};
 document.addEventListener('selectionchange',refresh);const _d=()=>document.removeEventListener('selectionchange',refresh);
 ed.addEventListener('input',ch);ed.addEventListener('keyup',keepSel);ed.addEventListener('mouseup',keepSel);ed.addEventListener('touchend',keepSel);ed.addEventListener('focus',closePal);
 ed.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Tab'){e.preventDefault();ex(e.shiftKey?'outdent':'indent')}});
 ed.addEventListener('paste',e=>{const dt=e.clipboardData;if(!dt)return;e.preventDefault();const h=dt.getData('text/html'),t=dt.getData('text/plain');document.execCommand('insertHTML',false,h?cleanHtml(h):escH(t));ch()});
 document.addEventListener('selectionchange',keepSel);w.addEventListener('click',e=>{if(pal&&!pal.contains(e.target))closePal()});
 /* tocar una imagen del texto muestra el botón para quitarla (la barra va fuera del editor: no se guarda) */
 const ib=E('div','es-pickimg');ib.hidden=true;const closeImg=()=>{ib.hidden=true;ib.innerHTML=''};
 ed.addEventListener('click',e=>{const im=e.target;if(!im||im.tagName!=='IMG'){closeImg();return}e.preventDefault();ed.blur();ib.innerHTML='';const pv=E('img');pv.src=im.src;
  ib.append(pv,tbtn('trash','Quitar imagen',ev=>{ev.stopPropagation();im.remove();closeImg();onCh(ed.innerHTML);T('Imagen quitada. Toca Guardar')},'sm dng'),tbtn('close','Cancelar',ev=>{ev.stopPropagation();closeImg()},'sm'));ib.hidden=false;ib.scrollIntoView({block:'nearest'})});
 ed.addEventListener('input',closeImg);
 w.append(tb,ed,ib);
 let raf=0;const marks=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{w.querySelectorAll(':scope>.rt-del').forEach(x=>x.remove());if(!w.closest('.es-md.ed'))return;const W=w.getBoundingClientRect(),V=ed.getBoundingClientRect();
  for(const im of ed.querySelectorAll('img')){const r=im.getBoundingClientRect();if(r.width<60||r.top<V.top-4||r.top+34>V.bottom)continue;const x=E('button','rt-del','✕');x.type='button';x.setAttribute('aria-label','Quitar imagen');x.style.top=(r.top-W.top+6)+'px';x.style.left=(r.right-W.left-40)+'px';
   x.onclick=e=>{e.stopPropagation();im.remove();closeImg();onCh(ed.innerHTML);marks();T('Imagen quitada. Toca Guardar')};w.append(x)}})};
 const ro=window.ResizeObserver?new ResizeObserver(marks):null;ro&&ro.observe(ed);ed.addEventListener('load',marks,true);ed.addEventListener('scroll',marks);ed.addEventListener('input',marks);marks();
 w._dispose=()=>{ro&&ro.disconnect();watch(false);document.removeEventListener('selectionchange',keepSel);_d()};return w}

/* --- crear / editar una tarjeta (11 tipos) --- */
const dataUrl=b=>new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(String(fr.result).replace(/;codecs=[^;,]+/,''));fr.onerror=()=>r('');fr.readAsDataURL(b)});
function imgRow(c,ik,withPt){const row=E('div','es-pickimg ed-img'),pv=E('img');
 const upd=()=>{row.innerHTML='';if(c[ik]){if(withPt){const w=E('div','ty-imged'),im=E('img');im.src=c[ik];w.append(im);const place=e=>{const r=im.getBoundingClientRect();c.pt={x:clamp((e.clientX-r.left)/r.width,0,1),y:clamp((e.clientY-r.top)/r.height,0,1)};dot()};const dot=()=>{w.querySelector('.ty-dot')?.remove();if(c.pt){const d=E('i','ty-dot');d.style.left=(c.pt.x*100)+'%';d.style.top=(c.pt.y*100)+'%';w.append(d)}};im.onclick=place;dot();row.append(w);row.append(E('div','ty-hint','Toca la imagen para marcar la parte que se preguntará.'))}else{pv.src=c[ik];row.append(pv)}}
  row.append(tbtn('img','Galería',async()=>{const fl=await pickFile('image/*');if(!fl)return;try{c[ik]=await imgFromFile(fl,MAXIMG);if(withPt)c.pt=null;upd()}catch(e){T('No se pudo leer la imagen')}},'sm'),
   tbtn('frame','Del lienzo',async()=>{const r=await pickRegion({ratio:0,hint:'Encuadra la parte del lienzo que quieres usar como imagen.'});if(!r)return;try{const sc=MAXIMG/Math.max(r.w,r.h),cv2=await renderRegion(r,Math.max(8,Math.round(r.w*sc)),Math.max(8,Math.round(r.h*sc)),bgNow());c[ik]=cv2.toDataURL('image/jpeg',.9);if(withPt)c.pt=null;upd()}catch(e){T('No se pudo capturar')}},'sm'));
  if(c[ik])row.append(tbtn('trash','Quitar imagen',()=>{c[ik]='';if(withPt)c.pt=null;upd()},'sm dng'))};upd();return row}
function audRow(c,k){const row=E('div','es-pickimg');let rec=null,chunks=[];
 const upd=()=>{row.innerHTML='';if(c[k]){const a=E('audio');a.controls=true;a.src=c[k];a.style.maxWidth='100%';row.append(a)}
  row.append(tbtn('up','Elegir audio',async()=>{const fl=await pickFile('audio/*');if(!fl)return;if(fl.size>6e6){T('El audio es muy grande (máximo 6 MB)');return}const u=await dataUrl(fl);if(!/^data:audio\//.test(u)){T('No se pudo leer el audio');return}c[k]=u;upd()},'sm'));
  const rb=tbtn('play',rec?'Detener':'Grabar',async()=>{if(rec){rec.stop();return}try{const st=await navigator.mediaDevices.getUserMedia({audio:true});chunks=[];rec=new MediaRecorder(st);rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};rec.onstop=async()=>{st.getTracks().forEach(t=>t.stop());const bl=new Blob(chunks,{type:rec.mimeType||'audio/webm'});rec=null;if(bl.size>6e6){T('La grabación es muy larga (máximo 6 MB)');upd();return}const u=await dataUrl(bl);if(/^data:audio\//.test(u))c[k]=u;else T('No se pudo guardar la grabación');upd()};rec.start();upd()}catch(e){T('No se pudo acceder al micrófono')}},'sm');if(rec)rb.classList.add('dng');row.append(rb);
  if(c[k])row.append(tbtn('trash','',()=>{c[k]='';upd()},'sm dng'))};upd();return row}
const mnBlock=t=>{const e=E('div','ty-mn');e.append(E('b',null,'Mnemotecnia'),E('span',null,t));return e};
const lbl=t=>{const l=E('div','es-lbl',t);l.style.margin='6px 0 0';return l};
const tarea=(c,k,ph,rows)=>{const x=E('textarea');x.value=c[k]||'';x.placeholder=ph||'';x.rows=rows||3;x.oninput=()=>{c[k]=x.value};return x};
const tline=(c,k,ph)=>{const x=E('input');x.type='text';x.value=c[k]||'';x.placeholder=ph||'';x.oninput=()=>{c[k]=x.value};return x};
const exField=c=>[lbl('Explicación (opcional, se muestra tras responder)'),tarea(c,'ex','Por qué es la respuesta correcta…',2)];
/* marca la selección de un textarea con un envoltorio, p. ej. [[palabra]] */
function wrapSel(x,a,b){const s=x.selectionStart,e=x.selectionEnd;if(s==null||s===e){T('Selecciona primero la palabra que quieres ocultar');return}x.setRangeText(a+x.value.slice(s,e)+b,s,e,'end');x.dispatchEvent(new Event('input'));x.focus()}
function listEd(c,k,min,max,ph,pairs,mcq){const box=E('div'),arr=c[k]=(Array.isArray(c[k])?c[k]:[]).slice();while(arr.length<min)arr.push(pairs?['','']:'');
 const paint=()=>{box.innerHTML='';arr.forEach((v,i)=>{const r=E('div','row');
  if(mcq){const rd=E('input','ok');rd.type='radio';rd.name='ci';rd.checked=c.ci===i;rd.title='Respuesta correcta';rd.onchange=()=>{c.ci=i};r.append(rd)}
  if(pairs){const a=E('input'),b2=E('input');a.type=b2.type='text';a.value=v[0];b2.value=v[1];a.placeholder='Concepto';b2.placeholder='Pareja';a.oninput=()=>{v[0]=a.value};b2.oninput=()=>{v[1]=b2.value};r.append(a,b2)}
  else{const x=E('input');x.type='text';x.value=v;x.placeholder=(ph||'Elemento')+' '+(i+1);x.oninput=()=>{arr[i]=x.value};r.append(x)}
  if(k==='items'){const up=ibtn('left','' ,'Subir');up.onclick=()=>{if(i>0){[arr[i-1],arr[i]]=[arr[i],arr[i-1]];paint()}};up.style.transform='rotate(90deg)';const dn=ibtn('right','','Bajar');dn.onclick=()=>{if(i<arr.length-1){[arr[i+1],arr[i]]=[arr[i],arr[i+1]];paint()}};dn.style.transform='rotate(90deg)';r.append(up,dn)}
  if(arr.length>min){const rm=ibtn('trash','','Quitar','dng');rm.onclick=()=>{arr.splice(i,1);if(mcq&&c.ci>=arr.length)c.ci=arr.length-1;paint()};r.append(rm)}box.append(r)});
  if(arr.length<max)box.append(tbtn('plus','Añadir',()=>{arr.push(pairs?['','']:'');paint()},'sm'))};paint();return box}
/* un editor por tipo: construye los campos dentro de «h» y enlaza todo con «c» */
const EDT={
 basic:(h,c,eds)=>{for(const[label,k,ik]of[['Pregunta (anverso)','q','qi'],['Respuesta (reverso)','a','ai']]){const w=E('div');w.style.cssText='display:flex;flex-direction:column;gap:6px';const l=E('div','es-lbl',label);l.style.margin='4px 0 0';
   const re=richEd(c[k+'h'],k==='q'?'Escribe la pregunta o el concepto…':'Escribe la respuesta…',x=>{c[k+'h']=x});eds.push(re);re.querySelector('.rt-ed').classList.add(k==='q'?'al-c':'al-j');const bx=E('div','ed-box');bx.append(re,imgRow(c,ik));w.append(l,bx);h.append(w)}},
 mcq:(h,c)=>{if(!Array.isArray(c.opts)||!c.opts.length){c.opts=['',''];c.ci=0}if(c.ci==null)c.ci=0;h.append(lbl('Pregunta'),tarea(c,'q','Escribe la pregunta…'),imgRow(c,'qi'),lbl('Opciones (marca la correcta)'),listEd(c,'opts',2,6,'Opción',false,true),...exField(c))},
 tf:(h,c)=>{if(c.tv==null)c.tv=true;h.append(lbl('Afirmación'),tarea(c,'q','Escribe una afirmación que sea verdadera o falsa…'),imgRow(c,'qi'),lbl('¿Es verdadera?'));const r=E('div','row');for(const[v,l]of[[true,'Verdadera'],[false,'Falsa']]){const b=E('button','ty-o');b.type='button';b.textContent=l;b.style.flex='1';b.setAttribute('aria-pressed',String(!!c.tv===v));b.onclick=()=>{c.tv=v;[...r.children].forEach(x=>x.setAttribute('aria-pressed',String(x===b)))};r.append(b)}h.append(r,...exField(c))},
 fill:(h,c)=>{const x=tarea(c,'fl','Ej.: La [[mitocondria]] produce [[ATP|energía]].',4);const b=tbtn('edit','Ocultar la selección',()=>wrapSel(x,'[[',']]'),'sm');b.onpointerdown=e=>e.preventDefault();h.append(lbl('Texto con huecos'),x,b,E('div','ty-hint','Selecciona una palabra y pulsa «Ocultar la selección», o escribe [[palabra]]. Alternativas válidas: [[gato|felino]].'),imgRow(c,'qi'),...exField(c))},
 cloze:(h,c,eds,ctx)=>{const re=richEd(c.cz||'','Escribe el texto: {{c1::palabra oculta}}',x=>{c.cz=x});eds.push(re);const ed=re.querySelector('.rt-ed');
   const b=tbtn('edit','Ocultar la selección',()=>{const sl=getSelection();const t=sl.toString();if(!t||!ed.contains(sl.anchorNode)){T('Selecciona primero la palabra que quieres ocultar');return}const n=Math.max(0,...cIdx(htmlTxt(ed.innerHTML)))+1;document.execCommand('insertText',false,'{{c'+n+'::'+t+'}}');c.cz=ed.innerHTML},'sm');b.onpointerdown=e=>e.preventDefault();
   h.append(lbl('Texto con huecos {{c1::…}}'),re,b,E('div','ty-hint','Cada hueco {{c1::…}}, {{c2::…}} puede ocultarse por separado.'));
   if(ctx.isNew){const w=E('label');w.style.cssText='display:flex;gap:8px;align-items:center;font-size:14px';const ck=E('input');ck.type='checkbox';ck.checked=c._multi!==false;ck.onchange=()=>{c._multi=ck.checked};c._multi=ck.checked;w.append(ck,document.createTextNode('Crear una tarjeta por cada hueco'));h.append(w)}h.append(...exField(c))},
 img:(h,c)=>{h.append(lbl('Imagen y parte señalada'),imgRow(c,'qi',true),lbl('Pregunta'),tline(c,'q','¿Qué parte es la señalada?'),lbl('Respuesta correcta (alternativas con | )'),tline(c,'a','Ej.: ventrículo izquierdo|VI'),...exField(c))},
 aud:(h,c)=>{h.append(lbl('Audio'),audRow(c,'qu'),lbl('Pregunta'),tline(c,'q','¿Qué se escucha?'),lbl('Respuesta correcta (alternativas con | )'),tline(c,'a','Ej.: soplo sistólico'),...exField(c))},
 type:(h,c)=>{h.append(lbl('Pregunta'),tarea(c,'q','Escribe la pregunta…'),imgRow(c,'qi'),lbl('Respuesta que se escribirá (alternativas con | )'),tline(c,'a','Ej.: mitocondria'),...exField(c))},
 match:(h,c)=>{h.append(lbl('Instrucción (opcional)'),tline(c,'q','Une cada concepto con su definición'),lbl('Pares (2 a 8)'),listEd(c,'pairs',2,8,'',true),...exField(c))},
 occ:(h,c)=>{h.append(lbl('Imagen'),occEd(c),lbl('Pregunta (opcional)'),tline(c,'q','¿Qué hay tapado?'),...exField(c))},
  order:(h,c)=>{h.append(lbl('Instrucción'),tline(c,'q','Ordena los pasos'),lbl('Elementos en el orden CORRECTO (2 a 8)'),listEd(c,'items',2,8,'Elemento'),...exField(c))}};
EDT.rev=(h,c,eds)=>{h.append(E('div','ty-hint','Invertida: se estudia al revés (primero la respuesta, luego la pregunta).'));EDT.basic(h,c,eds)};
/* validación y normalización al guardar; devuelve un mensaje de error o '' */
const SAVT={
 basic:c=>{c.qh=cleanHtml(c.qh);c.ah=cleanHtml(c.ah);c.q=htmlTxt(c.qh);c.a=htmlTxt(c.ah);const qi=/<img/i.test(c.qh),ai=/<img/i.test(c.ah);if(!c.q&&!c.qi&&!qi)return'Escribe la pregunta o añade una imagen';if(!c.a&&!c.ai&&!ai)return'Escribe la respuesta o añade una imagen';return''},
 mcq:c=>{c.q=(c.q||'').trim();if(!c.q&&!c.qi)return'Escribe la pregunta';const o=(c.opts||[]).map((t,i)=>({t:String(t).trim(),i})),ok=o.find(x=>x.i===c.ci);const f=o.filter(x=>x.t);if(f.length<2)return'Escribe al menos dos opciones';if(!ok||!ok.t)return'Marca una opción correcta que no esté vacía';c.ci=f.findIndex(x=>x.i===c.ci);c.opts=f.map(x=>x.t);if(new Set(c.opts.map(nrm)).size<c.opts.length)return'Hay opciones repetidas';return''},
 tf:c=>{c.q=(c.q||'').trim();if(!c.q&&!c.qi)return'Escribe la afirmación';c.tv=!!c.tv;return''},
 fill:c=>{c.fl=(c.fl||'').trim();if(!c.fl)return'Escribe el texto';if(!/\[\[[^\]]+\]\]/.test(c.fl))return'Marca al menos un hueco con [[palabra]]';return''},
 cloze:c=>{c.cz=cleanHtml(c.cz);if(!c.cz)return'Escribe el texto';if(!cIdx(c.cz).length)return'Marca al menos un hueco con {{c1::palabra}}';return''},
 img:c=>{if(!c.qi)return'Añade una imagen';if(!c.pt)return'Toca la imagen para marcar la parte que se preguntará';c.q=(c.q||'').trim()||'¿Qué es lo señalado?';if(!String(c.a||'').trim())return'Escribe la respuesta';return''},
 aud:c=>{if(!c.qu)return'Añade o graba un audio';c.q=(c.q||'').trim()||'¿Qué se escucha?';if(!String(c.a||'').trim())return'Escribe la respuesta';return''},
 type:c=>{c.q=(c.q||'').trim();if(!c.q&&!c.qi)return'Escribe la pregunta';if(!String(c.a||'').trim())return'Escribe la respuesta';return''},
 match:c=>{const p=(c.pairs||[]).map(x=>[String(x[0]).trim(),String(x[1]).trim()]).filter(x=>x[0]||x[1]);if(p.some(x=>!x[0]||!x[1]))return'Completa los dos lados de cada par';if(p.length<2)return'Añade al menos dos pares';if(new Set(p.map(x=>nrm(x[1]))).size<p.length)return'Hay parejas repetidas';c.pairs=p;c.q=(c.q||'').trim();return''},
 occ:c=>{if(!c.qi)return'Añade una imagen';if(!(c.occ||[]).length)return'Arrastra sobre la imagen para crear al menos una tapa';c.q=(c.q||'').trim();return''},
  order:c=>{const it=(c.items||[]).map(x=>String(x).trim()).filter(Boolean);if(it.length<2)return'Añade al menos dos elementos';c.items=it;c.q=(c.q||'').trim();return''}};
SAVT.rev=SAVT.basic;
function editCard(d,c0,keep){const isNew=!c0,c=c0?{...c0}:{id:uid('c'),q:'',a:'',box:0,due:0,seen:0,ok:0};const eds=[];
 for(const k of['opts','items'])if(Array.isArray(c[k]))c[k]=c[k].slice();if(Array.isArray(c.pairs))c.pairs=c.pairs.map(p=>p.slice());if(c.pt)c.pt={...c.pt};if(c.occ)c.occ=c.occ.map(r=>({...r}));
 c.t=c.t&&TYPES[c.t]?c.t:'basic';if(c.qh==null)c.qh=escH(c.q);if(c.ah==null)c.ah=escH(c.a);
 return modal(isNew?'Nueva tarjeta':'Editar tarjeta',(b,f,done)=>{
  const bar=E('div','ty-sel'),host=E('div','ty-ed');
  const render=()=>{eds.splice(0).forEach(x=>x._dispose());host.innerHTML='';EDT[c.t](host,c,eds,{isNew});
   const mn=tarea(c,'mn','Truco para recordarla…',2);mn.classList.add('ed-mn');const ml=lbl('Mnemotecnia (opcional)');host.append(ml,mn)};
  for(const[t,l]of TL.filter(([t])=>NEWT.includes(t)||(!isNew&&t===(c0.t||'basic')))){const x=E('button',null,l);x.type='button';x.dataset.t=t;x.setAttribute('aria-pressed',String(t===c.t));x.onclick=()=>{c.t=t;[...bar.children].forEach(y=>y.setAttribute('aria-pressed',String(y.dataset.t===t)));render()};bar.append(x)}
  const box=b.parentNode,hh=box.firstChild;box.parentNode.classList.add('ed');
  b.append(host);
  const save=()=>{const err=SAVT[c.t](c);if(err){T(err);return false}
   c.mn=String(c.mn||'').trim();if(!c.mn)delete c.mn;c.mt=Date.now();
   if(c.t!=='basic'&&c.t!=='rev'){deriveQA(c);delete c.qh;delete c.ah}else if(c.t==='basic')delete c.t;
   const t=c.t||'basic';let extra=[];
   if(t==='cloze'){const ix=cIdx(c.cz);if(isNew&&c._multi!==false&&ix.length>1){const g=uid('g');c.grp=g;c.cn=ix[0];deriveQA(c);for(const n of ix.slice(1)){const k={...c,id:uid('c'),cn:n};deriveQA(k);extra.push(k)}}else if(isNew)delete c.cn;else{
     /* al editar: hueco nuevo = tarjeta nueva; hueco quitado = su tarjeta se va; las hermanas reciben el texto corregido */
     const old=c0.t==='cloze'?cIdx(c0.cz):[];
     if(c.cn==null&&old.length===1&&ix.length>1&&c._multi!==false)c.cn=old[0];
     if(c.cn!=null){const g=c.grp||uid('g'),sib=c.grp?d.cards.filter(x=>x.grp===c.grp&&x.id!==c.id&&x.t==='cloze'):[],used=new Set(sib.map(x=>+x.cn));let drop=false;
      if(!ix.includes(+c.cn)){const free=ix.find(n=>!used.has(n));if(free!=null)c.cn=free;else drop=true}
      const gone=new Set(sib.filter(x=>!ix.includes(+x.cn)));
      const added=c._multi===false?[]:ix.filter(n=>!old.includes(n)&&!used.has(n)&&n!==+c.cn);
      if(sib.length||added.length)c.grp=g;
      for(const n of added){const k={...c,id:uid('c'),cn:n};for(const x of[...PROGK,'sus','_multi'])delete k[x];Object.assign(k,{box:0,due:0,seen:0,ok:0});deriveQA(k);extra.push(k)}
      for(const x of sib)if(!gone.has(x)){x.cz=c.cz;x.ex=c.ex;x.mt=c.mt;deriveQA(x)}
      if(gone.size||drop){d.cards=d.cards.filter(x=>!gone.has(x)&&!(drop&&x.id===c.id));SV.gc=true}
      if(drop){d.cards.push(...extra);saveCards(d);return true}}
     deriveQA(c)}}
   if(t==='occ'){const ids=c.occ.map(r=>r.id),g=c.grp||uid('g');c.grp=g;
     const sib=isNew?[]:d.cards.filter(x=>x.grp===g&&x.id!==c.id&&x.t==='occ'),used=new Set(sib.map(x=>x.oi));
     if(!ids.includes(c.oi))c.oi=ids.find(i=>!used.has(i));
     const gone=new Set(sib.filter(x=>!ids.includes(x.oi)));d.cards=d.cards.filter(x=>!gone.has(x));
     for(const x of sib)if(!gone.has(x)){Object.assign(x,{qi:c.qi,occ:c.occ,q:c.q,ex:c.ex});deriveQA(x)}
     for(const i of ids)if(i!==c.oi&&!used.has(i)){const k={id:uid('c'),box:0,due:0,seen:0,ok:0,t,grp:g,oi:i,qi:c.qi,occ:c.occ,q:c.q,ex:c.ex};deriveQA(k);extra.push(k)}
     if(!c.oi){d.cards=d.cards.filter(x=>x.id!==c.id);d.cards.push(...extra);saveCards(d);return true}deriveQA(c)}
    delete c._multi;if(isNew){d.cards.push(c,...extra)}else{for(const k of TYK.concat(['qu','au','qi','ai','qh','ah']))if(!(k in c))delete c0[k];Object.assign(c0,c);d.cards.push(...extra)}saveCards(d);return true};
  /* cabecera: ✕ · título · vista previa · ⋮ · Guardar, y debajo los tipos */
  const del=async()=>{if(await confirmM('Eliminar tarjeta','Se eliminará esta tarjeta.','Eliminar')){d.cards=d.cards.filter(x=>x.id!==c0.id);SV.gc=true;saveCards(d);done('del')}};
  const susp=()=>{const was=c0.sus;if(!save())return;if(was){delete c0.sus;delete c0.lap}else c0.sus=1;delete c0.bur;saveCards(d);done('ok')};
  const dup=()=>{if(!save())return;const k={...c0,id:uid('c'),mt:Date.now()};for(const x of[...PROGK,'sus','grp'])delete k[x];Object.assign(k,{box:0,due:0,seen:0,ok:0});d.cards.splice(d.cards.indexOf(c0)+1,0,k);saveCards(d);done('ok');T('Tarjeta duplicada')};
  const more=async()=>{const it=[];if((c0.t||'basic')!=='occ')it.push({label:'Duplicar tarjeta',v:'dup'});it.push({label:c0.sus?'Reactivar tarjeta':'Suspender tarjeta',v:'sus'},{label:'Eliminar tarjeta',v:'del',danger:true});
   const v=await sheet('Más opciones',it);if(v==='dup')dup();else if(v==='sus')susp();else if(v==='del')del()};
  const preview=()=>{const k=structuredClone(c),err=SAVT[k.t](k);if(err){T(err);return}
   if(k.t==='cloze'&&k.cn==null)k.cn=cIdx(k.cz)[0];if(k.t==='occ'&&!k.oi)k.oi=k.occ[0].id;if(k.t!=='basic'&&k.t!=='rev')deriveQA(k);
   const TY=TYPES[k.t];modal('Vista previa',(pb,pf,close)=>{pb.parentNode.parentNode.classList.add('ed-pv');
    const Q={t:k.q,h:k.qh,i:k.qi},A={t:k.a,h:k.ah,i:k.ai},fz=TY&&TY.faces?TY.faces(k,false):k.t==='rev'?{q:A,a:Q}:{q:Q,a:A};
    for(const[tag,face,back]of[['Pregunta',fz.q,false],['Respuesta',fz.a,true]]){const x=E('div','ed-face');x.append(E('div','es-lbl',tag));
     if(TY&&TY.view)x.append(TY.view(k,back));else{if(face.i){const im=E('img');im.src=face.i;x.append(im)}const tx=E('div','rich');tx.innerHTML=face.h?cleanHtml(face.h):escH(face.t||'');x.append(tx)}
     if(back&&k.mn&&k.mn.trim())x.append(mnBlock(k.mn.trim()));pb.append(x)}
    pf.append(mbtn('Cerrar',()=>close(null),'pri'))},{wide:true})};
  const hbtn=(label,html,fn,cls)=>{const x=E('button',cls||'ed-ib');x.type='button';x.innerHTML=html;x.setAttribute('aria-label',label);x.onclick=fn;return x};
  const row=E('div','ed-top');row.append(hbtn('Cancelar','✕',()=>done(null)),hh.querySelector('.es-mt'),
   hbtn('Vista previa','<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',preview));
  if(!isNew)row.append(hbtn('Más opciones','⋮',more));
  row.append(hbtn('Guardar','Guardar',()=>{if(save())done('ok')},'pri'));hh.append(row,bar);render();
  if(isNew)f.append(mbtn('Guardar y otra',()=>{if(save()){done('more');T('Tarjeta guardada')}}))},{wide:true,sticky:true}).then(v=>{eds.forEach(x=>x._dispose());if(v==='more')return editCard(d,null,true);if(v||keep)(REFRESH?REFRESH():screenEdit(d))})}

/* --- estudio --- */
const STUDY={get shuffle(){return orderRand()},set shuffle(v){setOrder(v?'rand':'seq')},reverse:false};
function studySetup(d){
 header(d.name,{sub:'Estudiar',back:screenDecks});const b=body();KEYH=null;
 const AC=allC(d),due=dueN(d),nw=AC.filter(c=>!c.seen).length,hard=AC.filter(c=>!c.sus&&c.seen&&(c.box||0)<=1).length;
 const st=E('div','cd-stats');for(const[n,l]of[[AC.length,'Total'],[due,'Pendientes'],[nw,'Nuevas'],[masterN(d),'Dominadas']]){const s=E('div','cd-stat');s.innerHTML='<b>'+n+'</b><span>'+l+'</span>';st.append(s)}b.append(st);
 
 const sw=(txt,k)=>{const x=E('button','cd-sw'+(STUDY[k]?' on':''));x.type='button';x.innerHTML='<span>'+txt+'</span><i></i>';x.onclick=()=>{STUDY[k]=!STUDY[k];x.classList.toggle('on',STUDY[k])};return x};
 const sec=E('div','es-lbl','Opciones');b.append(sec);const col=E('div','cd-list');col.append(sw('Mezclar el orden','shuffle'),sw('Invertir (ver la respuesta primero)','reverse'));b.append(col);
 b.append(E('div','es-lbl','Empezar'));const go=E('div','cd-list');
 const mk=(label,sub,list,pri)=>{const x=E('button','es-opt'+(pri?' pri':''));x.type='button';x.innerHTML=ic('play',20)+'<span class="tt"><span></span><span class="s"></span></span>';x.querySelector('.tt>span').textContent=label;x.querySelector('.s').textContent=sub;if(pri)x.querySelector('.s').style.color='#2a3a5a';x.onclick=()=>{if(!list.length){T('No hay tarjetas para esta selección');return}runStudy(d,list)};go.append(x)};
 mk('Repasar pendientes',due+' tarjetas',qList(d),due>0);const AA=AC.filter(c=>!c.sus);mk('Todas las tarjetas',AA.length+' tarjetas',AA,due===0);if(hard)mk('Solo las difíciles',hard+' tarjetas',AC.filter(c=>!c.sus&&c.seen&&(c.box||0)<=1));b.append(go)}
/* =====================================================================
   MODO EXAMEN · PREPARACIÓN INTENSIVA – LEITNER
   Totalmente independiente del repaso espaciado: guarda sus datos en su
   propia clave («leitner»), nunca toca c.box/c.due/c.S/c.D ni CARDS.log,
   y no llama a saveCards().  Sin fechas ni intervalos.
   ===================================================================== */
/*LT-LOGIC-START*/
const LT_NAMES=['Sin clasificar','Caja 1 – Mal','Caja 2 – Más o menos','Caja 3 – Bien'];
const LT_TITLE=['Nuevas','Mal','Más o menos','Bien'];
const LT_SHORT=['Sin clasificar','Caja 1','Caja 2','Caja 3'];
const LT_NB=[5,10,20,40,0];
/* Aplica una respuesta (0 Mal · 1 Más o menos · 2 Bien) a la ficha Leitner e: {b,w,m,g,s,t,q} */
function ltApply(e,r){
 const from=e.b|0;
 if(r===0){e.b=1;e.w=(e.w|0)+1;e.s=0}
 else if(r===1){e.b=2;e.m=(e.m|0)+1;e.s=0}
 else{
  e.g=(e.g|0)+1;e.s=Math.min(999,(e.s|0)+1);
  if(from===3)e.b=3;                       /* Caja 3 + Bien → Caja 3 */
  else if(from===2)e.b=e.s>=2?3:2;         /* Caja 2 + Bien → Caja 3 solo con 2 aciertos seguidos */
  else e.b=2;                              /* Sin clasificar / Caja 1 + Bien → Caja 2 */
 }
 return e}
/* Construye una ronda: Caja 1 → Caja 2 → nuevas (por lotes) → comprobación de Caja 3. Sin duplicados. */
function ltBuild(scope,cards,o){
 o=o||{};const rnd=o.rnd||Math.random,bx=c=>{const e=cards[c.id];return e?e.b|0:0};
 const sh=a=>{a=a.slice();if(o.shuf)for(let i=a.length-1;i>0;i--){const j=rnd()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
 const g=[[],[],[],[]],seen=new Set();
 for(const c of scope){if(!c||seen.has(c.id))continue;seen.add(c.id);g[bx(c)].push(c)}
 const pend=g[1].length+g[2].length+g[0].length;
 const nb=o.nb>0?o.nb:1e9;
 /* Caja 3: se comprueban primero las que hace más tiempo que no se responden (orden por contador, no por fecha) */
 let c3=g[3].slice().sort((a,b)=>((cards[a.id].q|0)-(cards[b.id].q|0)));
 const k=pend?Math.min(c3.length,Math.max(3,Math.min(15,Math.ceil(c3.length/4)))):c3.length;
 c3=sh(c3.slice(0,k));
 const q=[...sh(g[1]),...sh(g[2]),...sh(g[0]).slice(0,nb),...c3];
 /* evita abrir la ronda con la misma tarjeta que cerró la anterior (solo intercambiando con otra de su misma caja) */
 if(q.length>1&&o.last&&q[0].id===o.last){const b0=bx(q[0]),j=q.findIndex((c,i)=>i>0&&bx(c)===b0);if(j>0){const t=q[0];q[0]=q[j];q[j]=t}}
 return q.map(c=>c.id)}
/*LT-LOGIC-END*/

/* ---------- estado y persistencia (clave propia, cola de escritura ordenada) ---------- */
const LT={v:1,t:0,seq:0,rst:0,del:{},cards:{},ses:{},cfg:{nb:10,shuf:true,rev:false}};
let LT_OK=false,LT_DIRTY=false,LT_TM=0,LT_Q=Promise.resolve();
async function ltPack(){await ltReady;return LT}
async function ltMerge(v){await ltReady;const n=ltNorm(v);let k=0;for(const id of Object.keys(n.cards))if(!LT.cards[id]){LT.cards[id]=n.cards[id];if(LT.rst||LT.del[id])LT.cards[id].t=Date.now();k++}
 if(n.seq>LT.seq)LT.seq=n.seq;if(k){ltSave();await ltFlush()}return k}
function ltInt(x,mx){x=+x;return x>0?Math.min(mx||1e9,x|0):0}
function ltNorm(v){
 const o={v:1,t:0,seq:0,rst:0,del:{},cards:{},ses:{},cfg:{nb:10,shuf:true,rev:false}};
 if(!v||typeof v!=='object')return o;
 o.t=+v.t||0;o.seq=ltInt(v.seq);o.rst=+v.rst||0;if(v.del&&typeof v.del==='object')for(const id in v.del)if(+v.del[id]>0)o.del[id]=+v.del[id];
 if(v.cards&&typeof v.cards==='object')for(const id of Object.keys(v.cards)){const e=v.cards[id];if(!e||typeof e!=='object')continue;
  const b=+e.b;o.cards[id]={b:b>=0&&b<=3?b|0:0,w:ltInt(e.w),m:ltInt(e.m),g:ltInt(e.g),s:ltInt(e.s,999),t:+e.t||0,q:ltInt(e.q)};if(o.cards[id].q>o.seq)o.seq=o.cards[id].q}
 if(v.cfg&&typeof v.cfg==='object'){const nb=+v.cfg.nb;o.cfg={nb:LT_NB.includes(nb)?nb:10,shuf:v.cfg.shuf!==false,rev:!!v.cfg.rev,h:!!v.cfg.h}}
 if(v.ses&&typeof v.ses==='object')for(const id of Object.keys(v.ses)){const s=v.ses[id];if(!s||typeof s!=='object'||!Array.isArray(s.queue))continue;
  const q=[...new Set(s.queue.filter(x=>typeof x==='string'))],t=s.tot||{},r=s.rs||{};
  o.ses[id]={id:String(s.id||id),deck:id,round:ltInt(s.round),queue:q,pos:Math.min(q.length,ltInt(s.pos)),
   rs:{m:ltInt(r.m),o:ltInt(r.o),b:ltInt(r.b)},tot:{m:ltInt(t.m),o:ltInt(t.o),b:ltInt(t.b)},n:ltInt(s.n),
   da:Array.isArray(s.da)?[...new Set(s.da.filter(x=>typeof x==='string'))]:[],sec:ltInt(s.sec),t0:+s.t0||0,last:typeof s.last==='string'?s.last:null,
   nb:LT_NB.includes(+s.nb)?+s.nb:10,paused:!!s.paused}}
 return o}
function ltSave(){LT.t=Date.now();try{localStorage.setItem('es:leitner-pending',JSON.stringify(LT))}catch(e){}LT_DIRTY=true;clearTimeout(LT_TM);LT_TM=setTimeout(ltFlush,350)}
function ltFlush(){
 clearTimeout(LT_TM);LT_TM=0;if(!LT_OK||!LT_DIRTY)return LT_Q;
 LT_DIRTY=false;
 LT_Q=LT_Q.then(async()=>{const ok=await kvSet('leitner',LT);if(!ok)LT_DIRTY=true;else if(!LT_DIRTY){try{localStorage.removeItem('es:leitner-pending')}catch(e){}}}).catch(()=>{LT_DIRTY=true});
 return LT_Q}
const ltReady=(async()=>{
 try{
  let v=await kvGet('leitner'),p=null;
  try{const r=localStorage.getItem('es:leitner-pending');if(r)p=JSON.parse(r)}catch(e){}
  const usePend=!!(p&&typeof p==='object'&&p.cards&&(!v||(+p.t||0)>=(+v.t||0)));
  if(usePend)v=p;
  if(v){Object.assign(LT,ltNorm(v));if(!usePend)kvSet('leitner-bak',v)}
  LT_OK=true;
  if(usePend){LT_DIRTY=true;ltFlush()}
 }catch(e){console.error('Leitner: lectura',e);LT_OK=true}
})();
addEventListener('pagehide',()=>{ltFlush()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)ltFlush()});
ICO.pause='<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>';
ICO.chartbar='<path d="M5 20V10M12 20V4M19 20v-7"/>';

/* ---------- utilidades ---------- */
const ltBox=c=>{const e=LT.cards[c.id];return e?e.b|0:0};
const ltScope=d=>{const m=new Map();for(const c of allC(d))if(c&&!c.sus&&!m.has(c.id))m.set(c.id,c);return[...m.values()]};
const ltCounts=sc=>{const n=[0,0,0,0];for(const c of sc)n[ltBox(c)]++;n.t=sc.length;return n};
const ltTxt=c=>{const s=String(c.q||c.fl||c.a||'').replace(/\s+/g,' ').trim();return s?(s.length>90?s.slice(0,88)+'…':s):(c.qi||c.t==='occ'?'(tarjeta con imagen)':'(sin texto)')};
const ltAnc=d=>{const o=[],s=new Set();for(let x=d;x&&!s.has(x.id);x=x.parent&&findDeck(x.parent)){s.add(x.id);o.push(x)}return o};
function ltSnapSes(s){return{round:s.round,queue:s.queue.slice(),pos:s.pos,rs:{...s.rs},tot:{...s.tot},n:s.n,last:s.last,sec:s.sec}}
function ltNewSes(d){return{id:uid('ls'),deck:d.id,round:0,queue:[],pos:0,rs:{m:0,o:0,b:0},tot:{m:0,o:0,b:0},n:0,da:[],sec:0,t0:Date.now(),last:null,nb:LT.cfg.nb,paused:false}}
/* reinicios: 'cls' solo cajas y rachas · 'all' también contadores. ids = tarjetas afectadas */
function ltReset(ids,mode,decks){
 for(const id of ids){if(mode==='all'){LT.del[id]=Date.now();delete LT.cards[id];continue}const e=LT.cards[id];if(!e)continue;{e.b=0;e.s=0;e.t=Date.now()}}
 if(decks===true)LT.ses={};else for(const x of decks||[])delete LT.ses[x.id];
 ltSave()}

/* ---------- entrada desde «Estudio personalizado» ---------- */
function ltHint(){ltReady.then(()=>{if(LT.cfg.h)return;LT.cfg.h=true;ltSave();setTimeout(()=>T('Nuevo: el botón con icono de examen junto a «Estudiar» abre el Modo examen'),700)})}
async function ltOpen(d){await ltReady;ltHome(d)}

/* ---------- pantalla principal del modo ---------- */
function ltBarEl(n){const t=n.t||1,w=document.createElement('div');w.className='lt-bar';
 for(const[k,c]of[[3,'k3'],[2,'k2'],[1,'k1'],[0,'k0']]){const i=document.createElement('i');i.className=c;i.style.width=(n[k]/t*100)+'%';w.append(i)}return w}
function ltFlowTiles(n,onTap){
 const w=E('div','lt-boxes');
 for(const[k,l,t]of[[0,'Sin clasificar','Nuevas'],[1,'Caja 1','Mal'],[2,'Caja 2','Más o menos'],[3,'Caja 3','Bien']]){
  const x=E('div','lt-bx k'+k+(onTap?' tap':''));x.append(E('span','lt-bl',l),E('span','lt-bn',String(n[k])),E('span','lt-bs',t));
  if(onTap){x.tabIndex=0;x.setAttribute('role','button');x.onclick=()=>onTap(k);x.onkeydown=e=>{if(e.key==='Enter')onTap(k)}}
  w.append(x)}
 return w}
async function ltSettings(){
 await modal('Ajustes de la sesión',(b,f,done)=>{
  const col=E('div','cd-list');
  const sw=(txt,k)=>{const x=E('button','cd-sw'+(LT.cfg[k]?' on':''));x.type='button';x.innerHTML='<span>'+txt+'</span><i></i>';x.onclick=()=>{LT.cfg[k]=!LT.cfg[k];x.classList.toggle('on',LT.cfg[k]);ltSave()};return x};
  col.append(sw('Mezclar el orden','shuf'),sw('Invertir (ver la respuesta primero)','rev'));b.append(col);
  b.append(E('div','es-lbl','Tarjetas nuevas por ronda'));
  const seg=E('div','lt-seg');
  const draw=()=>{seg.innerHTML='';for(const v of LT_NB){const x=E('button',null,v?String(v):'Todas');x.type='button';x.setAttribute('aria-pressed',String(LT.cfg.nb===v));x.onclick=()=>{LT.cfg.nb=v;ltSave();draw()};seg.append(x)}};draw();
  b.append(seg,E('div','cd-meta','Las demás esperan a la siguiente ronda, así repasas antes lo que fallas.'));
  f.append(mbtn('Listo',()=>done(null)))},{sheet:true})}
async function ltInfo(){
 await modal('¿Cómo funciona?',(b,f,done)=>{
  const h=E('div','lt-how');
  for(const t of['1. Mira la tarjeta, revela la respuesta y elige Mal, Más o menos o Bien.','2. Cada tarjeta va a la caja de tu respuesta: Caja 1 (Mal), Caja 2 (Más o menos) o Caja 3 (Bien).','3. Se estudia por rondas: primero Mal, luego Más o menos, después tarjetas nuevas y al final un repaso de las que ya dominas.','4. Para llegar a «Bien» necesitas 2 respuestas «Bien» seguidas. Si fallas, la racha vuelve a empezar.','5. No usa fechas: estudia cuando quieras. No cambia tu repaso espaciado de Anki.'])h.append(E('div',null,t));
  b.append(h);f.append(mbtn('Entendido',()=>done(null)))},{sheet:true})}
function ltHome(d){
 header('Modo examen',{sub:'Leitner · '+d.name,back:()=>screenDecks()});const b=body();KEYH=e=>{if(e.key==='Escape'){screenDecks();return true}return false};
 const sc=ltScope(d),n=ltCounts(sc),ses=LT.ses[d.id],pc=n.t?Math.round(n[3]/n.t*100):0;
 /* resumen */
 const hero=E('div','lt-hero'),ring=E('div','lt-ring'),ht=E('div','lt-ht');
 ring.style.setProperty('--lp',pc);ring.append(E('span','lt-ri',pc+'%'));
 const msg=!n.t?'Este mazo no tiene tarjetas':n[0]===n.t?'Aún no has empezado':n[3]===n.t?'¡Todo dominado!':n[1]+' en Mal · '+n[2]+' en Más o menos · '+n[0]+' nuevas';
 ht.append(E('div','lt-h1',n[3]+' de '+n.t+' dominadas'),E('div','lt-h2',msg));hero.append(ring,ht);b.append(hero);
 /* empezar */
 const go=E('div','cd-list');
 const mk=(label,sub,fn,pri,icon)=>{const x=E('button','es-opt'+(pri?' pri':''));x.type='button';x.innerHTML=ic(icon||'play',20)+'<span class="tt"><span></span><span class="s"></span></span>';x.querySelector('.tt>span').textContent=label;x.querySelector('.s').textContent=sub;if(pri)x.querySelector('.s').style.color='#2a3a5a';x.onclick=fn;go.append(x)};
 const start=async()=>{
  if(!sc.length){T('No hay tarjetas en este mazo');return}
  if(ses&&!await confirmM('Nueva sesión','Ya tienes una sesión en curso. Si empiezas otra se descarta su posición, pero las cajas de las tarjetas se conservan.','Empezar nueva',false))return;
  const s=ltNewSes(d);LT.ses[d.id]=s;ltSave();ltRun(d,s)};
 if(ses)mk('Continuar sesión',ses.pos>=ses.queue.length&&ses.queue.length?'Ronda '+ses.round+' completada · lista la siguiente':'Ronda '+ses.round+' · tarjeta '+Math.min(ses.pos+1,ses.queue.length)+' de '+ses.queue.length+(ses.paused?' · en pausa':''),()=>{if(!sc.length){T('No hay tarjetas en este mazo');return}ses.paused=false;ltRun(d,ses)},true,'play');
 mk(ses?'Empezar una sesión nueva':'Empezar a estudiar',ses?'Las cajas se conservan':(n[0]===n.t?'Primera ronda: '+Math.min(LT.cfg.nb||n[0],n[0])+' tarjetas nuevas':'Primero lo que tienes en Mal y Más o menos'),start,!ses,ses?'flip':'play');
 b.append(go);
 /* cajas (tocar una abre su lista) */
 b.append(E('div','es-lbl','Tus cajas'));b.append(ltFlowTiles(n,k=>ltStats(d,()=>ltHome(d),k)));
 /* acciones */
 const act=E('div','lt-act');
 const ab=(icon,label,fn)=>{const x=E('button','lt-ab');x.type='button';x.innerHTML=ic(icon,22);x.append(E('span',null,label));x.onclick=fn;act.append(x)};
 ab('trophy','Estadísticas',()=>ltStats(d,()=>ltHome(d)));ab('gear','Ajustes',()=>ltSettings());ab('eye','Cómo funciona',()=>ltInfo());
 b.append(act);
 const rs=E('button','lt-rs','Reiniciar progreso del modo');rs.type='button';rs.onclick=()=>ltResetFlow(d);b.append(rs)}

async function ltResetFlow(d){
 const v=await sheet('Reiniciar Leitner',[
  {icon:'undo',label:'Reiniciar clasificación',sub:'Las tarjetas de este mazo vuelven a «Sin clasificar». Se conservan los contadores.',v:'cls'},
  {icon:'trash',label:'Reiniciar todo el progreso Leitner',sub:'Borra cajas, contadores y sesión de este mazo.',v:'all',danger:true},
  {icon:'trash',label:'Reiniciar Leitner de todos los mazos',sub:'Borra todo el progreso Leitner de la aplicación.',v:'every',danger:true}]);
 if(!v)return;
 const msg=v==='cls'?'Todas las tarjetas de «'+d.name+'» volverán a «Sin clasificar» y se cerrará la sesión en curso.':v==='all'?'Se borrará el progreso Leitner de «'+d.name+'»: cajas, contadores y sesión.':'Se borrará TODO el progreso Leitner de todos los mazos.';
 if(!await confirmM('Reiniciar Leitner',msg+' Tus tarjetas y el repaso espaciado de Anki no se modifican.','Reiniciar'))return;
 if(v==='every'){LT.cards={};LT.ses={};LT.del={};LT.rst=Date.now();ltSave()}
 else{const ids=allC(d).map(c=>c.id),ds=[...new Set([...subtree(d),...ltAnc(d)])];ltReset(ids,v,ds)}
 await ltFlush();T('Leitner reiniciado');ltHome(d)}

/* ---------- estadísticas ---------- */
function ltStats(d,back,flt0){
 header('Estadísticas Leitner',{sub:d.name,back:back||(()=>ltHome(d))});const b=body();KEYH=e=>{if(e.key==='Escape'){(back||(()=>ltHome(d)))();return true}return false};
 const sc=ltScope(d),n=ltCounts(sc);
 let W=0,M=0,G=0,played=0;for(const c of sc){const e=LT.cards[c.id];if(e){W+=e.w|0;M+=e.m|0;G+=e.g|0;if((e.w|0)+(e.m|0)+(e.g|0))played++}}
 const tot=W+M+G,acc=tot?Math.round(G/tot*100):0,pc=n.t?Math.round(n[3]/n.t*100):0;
 b.append(ltFlowTiles(n));
 const pg=E('div','lt-prog');pg.append(E('div','cd-meta','Dominio: '+pc+' % de las tarjetas están en Caja 3 ('+n[3]+' de '+n.t+')'),ltBarEl(n));b.append(pg);
 b.append(E('div','es-lbl','Respuestas acumuladas'));
 const g=E('div','ss-grid');g.innerHTML='<div><b>'+tot+'</b><span>respuestas</span></div><div><b>'+played+'</b><span>tarjetas practicadas</span></div><div><b>'+W+'</b><span>Mal</span></div><div><b>'+M+'</b><span>Más o menos</span></div><div><b>'+G+'</b><span>Bien</span></div><div><b>'+acc+' %</b><span>de aciertos</span></div>';b.append(g);
 const ds=subtree(d);
 if(ds.length>1){b.append(E('div','es-lbl','Dominio por mazo'));const l=E('div','cd-list');
  for(const x of ds){const cs=x.cards.filter(c=>!c.sus);if(!cs.length)continue;const k=ltCounts(cs),r=E('div','lt-row col');
   const h=E('div','lt-rh');h.append(E('span','tx',x.name),E('span','n',k[3]+' / '+k.t+' · '+Math.round(k[3]/k.t*100)+' %'));r.append(h,ltBarEl(k));l.append(r)}
  b.append(l)}
 const hard=sc.filter(c=>LT.cards[c.id]&&(LT.cards[c.id].w|0)>0).sort((a,b2)=>(LT.cards[b2.id].w-LT.cards[a.id].w)||(LT.cards[b2.id].m-LT.cards[a.id].m)).slice(0,10);
 if(hard.length){b.append(E('div','es-lbl','Tarjetas más falladas'));const l=E('div','cd-list');for(const c of hard)l.append(ltRow(c));b.append(l)}
 b.append(E('div','es-lbl','Todas las tarjetas'));
 const tabs=E('div','lt-tabs'),list=E('div','cd-list'),more=E('button','es-opt');more.type='button';more.style.justifyContent='center';
 let flt=flt0===undefined?-1:flt0,lim=40;
 const draw=()=>{list.innerHTML='';const arr=sc.filter(c=>flt<0||ltBox(c)===flt);for(const c of arr.slice(0,lim))list.append(ltRow(c));
  if(!arr.length)list.append(E('div','cd-meta','No hay tarjetas en esta caja.'));
  more.hidden=arr.length<=lim;more.textContent='Mostrar más ('+(arr.length-lim)+')'};
 more.onclick=()=>{lim+=60;draw()};
 for(const[f,l]of[[-1,'Todas'],[1,'Mal'],[2,'Más o menos'],[3,'Bien'],[0,'Nuevas']]){const x=E('button',null,l);x.type='button';x.setAttribute('aria-pressed',String(f===flt));x.onclick=()=>{flt=f;lim=40;[...tabs.children].forEach(y=>y.setAttribute('aria-pressed','false'));x.setAttribute('aria-pressed','true');draw()};tabs.append(x)}
 b.append(tabs,list,more);draw();if(flt0!==undefined)setTimeout(()=>{if(tabs.scrollIntoView)tabs.scrollIntoView({block:'start'})},60)}
function ltRow(c){
 const e=LT.cards[c.id],bx=e?e.b|0:0,r=E('div','lt-row');
 const dot=E('i','lt-dot k'+bx);dot.title=LT_NAMES[bx];
 const t=E('div','lt-rt');t.append(E('div','tx',ltTxt(c)),E('div','n',LT_SHORT[bx]+(e?' · '+(e.w|0)+' mal · '+(e.m|0)+' más o menos · '+(e.g|0)+' bien'+(bx<3&&(e.s|0)?' · racha '+e.s:''):' · sin respuestas')));
 r.append(dot,t);return r}

/* ---------- sesión de estudio ---------- */
function ltRun(d,ses,start){
 const XD=new Map();for(const x of CARDS.decks)for(const c of x.cards)XD.set(c,x);
 let scope=ltScope(d),by=new Map(scope.map(c=>[c.id,c]));
 const GONE=new Set(),valid=c=>!!c&&!GONE.has(c)&&!c.sus;
 let cur=null,fl=false,busy=false,prevW=0,tc=0;const hist=[];
 const reload=()=>{scope=ltScope(d);by=new Map(scope.map(c=>[c.id,c]))};
 const nextRound=()=>{reload();ses.round=(ses.round|0)+1;ses.queue=ltBuild(scope,LT.cards,{nb:ses.nb,shuf:LT.cfg.shuf,last:ses.last});ses.pos=0;ses.rs={m:0,o:0,b:0};ltSave()};
 const pick=()=>{while(ses.pos<ses.queue.length){const c=by.get(ses.queue[ses.pos]);if(c&&valid(c))return c;ses.pos++}return null};
 const leave=()=>{ltFlush();ltHome(d)};
 const ub=ibtn('undo',()=>undo(),'Deshacer respuesta (Z)');ub.disabled=true;
 const eb=ibtn('edit',()=>{if(!cur)return;const dk=XD.get(cur),cc=cur;REFRESH=()=>{};editCard(dk||d,cc).then(()=>{REFRESH=null;if(dk&&!dk.cards.includes(cc))GONE.add(cc);fl=false;show()})},'Editar tarjeta');
 const pb=ibtn('pause',()=>pause(),'Pausar sesión');
 const mb=ibtn('dots',async()=>{const v=await sheet('Modo examen',[{icon:'pause',label:'Pausar sesión',v:'p'},{icon:'trophy',label:'Estadísticas',v:'s'},{icon:'close',label:'Finalizar sesión',v:'f'}]);
  if(v==='p')pause();else if(v==='s'){ltFlush();ltStats(d,()=>{ltRun(d,ses)})}else if(v==='f')finish()},'Más opciones');
 header('Modo examen',{sub:'Estudiando',back:leave,actions:[ub,eb,pb,mb]});fsOn();
 const b=body();
 const upU=()=>{ub.disabled=!hist.length};
 const addSec=()=>{if(tc){ses.sec+=Math.min(120,Math.max(0,(Date.now()-tc)/1000));tc=0}};

 function chips(n,cu){const w=E('div','lt-chips'+(cu===undefined?' wrap':''));for(let k=0;k<4;k++){const c=E('div','lt-c k'+k+(cu===k?' cur':''));c.append(E('i','lt-d'));if(cu===undefined||cu===k)c.append(E('span','lt-cl',LT_TITLE[k]));c.append(E('span','lt-cn',String(n[k])));w.append(c)}return w}

 function between(){
  addSec();fullOff();peek(false);root.classList.remove('es-full');KEYH=e=>{if(e.key==='Escape'){leave();return true}if(e.key==='Enter'||e.key===' '){go2();return true}return false};
  reload();const n=ltCounts(scope),done=n.t>0&&n[1]+n[2]+n[0]===0,rs=ses.rs;b.innerHTML='';
  const e=E('div','es-empty ss-sum');
  const bien=rs.m+rs.o+rs.b?Math.round(rs.b/(rs.m+rs.o+rs.b)*100):0;
  e.innerHTML='<div class="cx-ring" style="--p:'+bien+'"><b>'+bien+'%</b></div><h3>'+(done?'¡Todas las tarjetas dominadas!':'Ronda '+ses.round+' completada')+'</h3>'
   +'<div class="ss-grid"><div><b>'+rs.m+'</b><span>Mal</span></div><div><b>'+rs.o+'</b><span>Más o menos</span></div><div><b>'+rs.b+'</b><span>Bien</span></div></div>'
   +'<div class="cd-meta">'+(done?'Todas están en Caja 3. Sigue comprobándolas para que no se olviden, o termina la sesión.':'Siguiente ronda: primero Caja 1, luego Caja 2, después tarjetas nuevas y una comprobación de Caja 3.')+'</div>';
  e.append(chips(n),ltBarEl(n));
  const r=E('div','es-row');r.style.cssText='justify-content:center;flex-wrap:wrap;gap:8px';
  r.append(tbtn('play',done?'Comprobar Caja 3 otra vez':'Empezar ronda '+(ses.round+1),go2,'pri'),tbtn('pause','Pausar',()=>pause()),tbtn('close','Finalizar sesión',()=>finish()));e.append(r);b.append(e);
  function go2(){nextRound();show()}}

 function empty(){addSec();fullOff();KEYH=null;b.innerHTML='';const e=E('div','es-empty');e.append(E('h3',null,'No hay tarjetas para estudiar'),E('div','cd-meta','Este mazo no tiene tarjetas activas (las suspendidas no se incluyen).'));const r=E('div','es-row');r.append(tbtn('back','Volver',()=>{ltFlush();ltHome(d)}));e.append(r);b.append(e)}

 function pause(){
  addSec();ses.paused=true;ltSave();ltFlush();fullOff();peek(false);root.classList.remove('es-full');b.innerHTML='';
  KEYH=e=>{if(e.key==='Escape'){leave();return true}if(e.key==='Enter'||e.key===' '){resume();return true}return false};
  reload();const n=ltCounts(scope);
  const e=E('div','es-empty ss-sum');
  e.innerHTML='<div class="ico">'+ic('pause',34)+'</div><h3>Sesión en pausa</h3><div class="cd-meta">Ronda '+ses.round+' · tarjeta '+Math.min(ses.pos+1,ses.queue.length)+' de '+ses.queue.length+' · '+ses.n+' respuestas · '+fmtSecs(ses.sec)+'</div>';
  e.append(chips(n),ltBarEl(n));
  const r=E('div','es-row');r.style.cssText='justify-content:center;flex-wrap:wrap;gap:8px';
  r.append(tbtn('play','Continuar',resume,'pri'),tbtn('trophy','Estadísticas',()=>ltStats(d,()=>ltRun(d,ses,'pause'))),tbtn('close','Finalizar sesión',()=>finish()),tbtn('back','Salir (se guarda)',leave));e.append(r);b.append(e);
  function resume(){ses.paused=false;ltSave();show()}}

 async function finish(){
  if(!await confirmM('Finalizar sesión','Se cerrará la sesión y verás el resumen. Las cajas y contadores de tus tarjetas se conservan.','Finalizar',false))return;
  addSec();const s=ses;delete LT.ses[d.id];ltSave();ltFlush();summary(s);window.LZSND&&LZSND.play('fin')}

 function summary(s){
  fullOff();KEYH=null;reload();const n=ltCounts(scope);
  header('Modo examen',{sub:'Resumen',back:()=>ltHome(d)});const bb=body();
  const t=s.tot,N=t.m+t.o+t.b,pc=N?Math.round(t.b/N*100):0;
  const e=E('div','es-empty ss-sum');
  e.innerHTML='<div class="cx-ring" style="--p:'+pc+'"><b>'+pc+'%</b></div><h3>'+(!N?'Sesión sin respuestas':pc>=80?'¡Muy buen trabajo!':pc>=50?'¡Buen avance!':'Cada ronda cuenta')+'</h3>'
   +'<div class="ss-grid"><div><b>'+N+'</b><span>respuestas</span></div><div><b>'+s.da.length+'</b><span>tarjetas distintas</span></div><div><b>'+t.b+'</b><span>Bien</span></div><div><b>'+t.o+'</b><span>Más o menos</span></div><div><b>'+t.m+'</b><span>Mal</span></div><div><b>'+fmtSecs(s.sec)+'</b><span>tiempo de estudio</span></div></div>'
   +'<div class="cd-meta">Rondas: '+s.round+' · Dominio actual: '+(n.t?Math.round(n[3]/n.t*100):0)+' % en Caja 3</div>';
  e.append(chips(n),ltBarEl(n));
  const r=E('div','es-row');r.style.cssText='justify-content:center;flex-wrap:wrap;gap:8px';
  r.append(tbtn('play','Nueva sesión',()=>{const ns=ltNewSes(d);LT.ses[d.id]=ns;ltSave();ltRun(d,ns)},'pri'),tbtn('trophy','Estadísticas',()=>ltStats(d,()=>summary(s))),tbtn('folder','Menú de mazos',()=>screenDecks()));e.append(r);bb.append(e)}

 const undo=()=>{
  const h=hist.pop();if(!h){T('Nada que deshacer');return}
  if(h.prev)LT.cards[h.id]=h.prev;else delete LT.cards[h.id];
  Object.assign(ses,h.snap);if(h.added){const i=ses.da.lastIndexOf(h.id);if(i>=0)ses.da.splice(i,1)}
  ses.paused=false;fl=false;combo=0;ltSave();upU();show();T('Respuesta deshecha')};
 let combo=0;

 function show(){
  b.innerHTML='';fl=false;busy=false;
  let c=pick();cur=c;
  if(!c){
   if(!ses.queue.length){nextRound();c=pick();cur=c;if(!c){empty();return}}
   else{root.classList.remove('es-full');between();return}}
  const n=ltCounts(scope),e0=LT.cards[c.id],bx=e0?e0.b|0:0;
  root.classList.add('es-full');peek(false);tc=Date.now();
  const wrap=E('div','st-wrap'),top=E('div','st-top'),bar=E('div','cd-bar'),bi=E('i');
  {const w=ses.queue.length?ses.pos/ses.queue.length*100:0;bi.style.width=prevW+'%';requestAnimationFrame(()=>requestAnimationFrame(()=>bi.style.width=w+'%'));prevW=w}
  bar.append(bi);const pk=E('button','es-peekbtn');pk.type='button';pk.title='Mostrar menú';pk.setAttribute('aria-label','Mostrar menú');
  pk.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';pk.onclick=()=>peek(true);
  const pcl=E('span','lt-pct','Dominio '+(n.t?Math.round(n[3]/n.t*100):0)+'%');pcl.title='Progreso general: tarjetas en Caja 3';
  top.append(bar,pcl,pk);
  const ch=chips(n,bx);
    const ty=c.t&&TYPES[c.t]?c.t:'basic',TY=TYPES[ty],spec=TY&&TY.study?TY.study(c,{submit:()=>chk(),rev:LT.cfg.rev}):null;
  const fc=E('div','st-fc'+(spec?' ty-'+ty:'')),inn=E('div','st-in');
  const face=(cls,tag,txt,img,html,au)=>{const f=E('div','st-f '+cls);f.append(E('div','tg',tag));if(img){const im=E('img');im.src=img;im.loading='lazy';f.append(im)}if(au){const a=E('audio');a.controls=true;a.preload='metadata';a.src=au;f.append(a)}if(html&&html!==escH(txt)){const t=E('div','tx rich');t.innerHTML=html;const L=(txt||'').length;t.style.fontSize=(L>260?15:L>140?17:L>60?20:24)+'px';f.append(t)}else if(txt){const t=E('div','tx');t.textContent=txt;const L=txt.length;t.style.fontSize=(L>260?15:L>140?18:L>60?22:28)+'px';f.append(t)}for(const t of f.querySelectorAll('.tx')){t.lang='es';if((txt||'').length<=120)t.classList.add('cx-short')}return f};
  if(TY&&TY.view){const fF=E('div','st-f'),fB=E('div','st-f bk');fF.append(E('div','tg','Oclusión'),TY.view(c,false));fB.append(E('div','tg','Respuesta'),TY.view(c,true));inn.append(fF,fB)}
  else if(spec){const fF=E('div','st-f'),fB=E('div','st-f bk');fF.append(E('div','tg',TY.tag||'Pregunta'),spec.front);fB.append(E('div','tg','Respuesta'));inn.append(fF,fB)}
  else{const fz=TY&&TY.faces?TY.faces(c,LT.cfg.rev):null;const Fq={t:c.q,i:c.qi,h:c.qh,u:c.qu},Fa={t:c.a,i:c.ai,h:c.ah,u:c.au};const fq=fz?fz.q:LT.cfg.rev?Fa:Fq,fa=fz?fz.a:LT.cfg.rev?Fq:Fa;
   inn.append(face('','Pregunta',fq.t,fq.i,fq.h,fq.u),face('bk','Respuesta',fa.t,fa.i,fa.h,fa.u))}
  /* ficha impresa (igual que el estudio normal) */
  {const dk=XD.get(c)||d;let top0=dk;for(let g=0;top0.parent&&g<60;g++){const p=findDeck(top0.parent);if(!p)break;top0=p}
   const col=deckColor(top0);
   for(const f of inn.children){f.classList.add('nf');f.style.setProperty('--nf',col);
    const h=E('div','nf-hd'),tt=E('div','nf-tt'),cn=E('div','nf-cn','Ronda '+ses.round+' · '+(ses.pos+1)+' / '+ses.queue.length);tt.append(E('b',null,top0.name));h.append(tt,cn);
    f.prepend(h,E('div','nf-ft',top0!==dk?dk.name:''))}}
  if(c.mn)inn.lastChild.append(mnBlock(c.mn));
  fc.append(inn);zoomBtns(inn);
  {const col=inn.firstChild.style.getPropertyValue('--nf');fc.style.setProperty('--nf',col);wrap.style.setProperty('--nf',col);wrap.classList.add('nf-wrap')}
  const act=E('div');act.style.minHeight='64px';
  const flip=fast=>{fl=!fl;const D=fast===true?1100:680;fc.classList.toggle('nf-slow',fast===true);fc.animate(fast===true?[{translate:'0 0',scale:1},{translate:'0 -14px',scale:1.045,offset:.5},{translate:'0 0',scale:1}]:[{translate:'0 0',scale:1},{translate:'0 -22px',scale:1.07,offset:.42},{translate:'0 0',scale:1}],{duration:D,easing:fast===true?'cubic-bezier(.65,0,.35,1)':'cubic-bezier(.45,.05,.25,1)'});for(const ff of inn.children)ff.animate([{filter:'brightness(1)'},{filter:'brightness(.8)',offset:.5},{filter:'brightness(1)'}],{duration:D,easing:'ease-in-out'});try{window.LZSND&&LZSND.play('flip')}catch(_){}fc.classList.toggle('fl',fl);draw()};
  function chk(){if(!spec||fl||busy)return;const r=spec.check();if(!r){T(spec.need||'Responde primero');return}
   const bk=inn.lastChild,ban=E('div','ty-ban '+(r.ok?'ok':r.near?'near':'no'),r.ok?'✓ '+(r.msg||'¡Correcto!'):r.near?'≈ '+(r.msg||'Casi'):'✗ '+(r.msg||'Incorrecto'));bk.append(ban,spec.back(r));flip()}
  const LBL=['Mal','Más o menos','Bien'];
  const draw=()=>{act.innerHTML='';
   if(spec&&!fl){const x=E('button','st-chk','Comprobar');x.type='button';x.onclick=chk;act.append(x)}
   else if(fl){const g=E('div','st-rt lt-rt3');
    LBL.forEach((nm,r)=>{const x=E('button','r'+r);x.type='button';x.textContent=nm;x.onclick=()=>goR(r);g.append(x)});act.append(g)}else act.append(E('div','lt-hint2','Toca la tarjeta para ver la respuesta'))};
  const goR=r=>{if(busy)return;busy=true;combo=r===2?combo+1:0;try{window.LZSND&&LZSND.play('r'+r)}catch(_){}
   if(combo&&combo%5===0){confetti(35);T('🔥 ¡'+combo+' seguidas!')}
   const x=[-110,0,110][r];fc.classList.add('nf-go');fc.append(E('div','nf-stamp s'+r,['MAL','MÁS O MENOS','¡BIEN!'][r]));
   fc.animate([{transform:fc.style.transform||'none',opacity:1},{transform:'translateX('+x+'%) rotate('+x/8+'deg)'+(r===1?' translateY(-30%)':''),opacity:0}],{duration:240,delay:260,easing:'cubic-bezier(.5,-.2,.8,.6)',fill:'forwards'}).onfinish=()=>{busy=false;if(fc.isConnected&&cur===c)rate(r)}};
  let sx=null,dx=0,drag=false;
  fc.onpointerdown=e=>{drag=false;dx=0;sx=fl&&!e.target.closest('audio,input,textarea,button,select')?e.clientX:null};
  fc.onpointermove=e=>{if(sx===null||busy)return;dx=e.clientX-sx;if(Math.abs(dx)<12&&!drag)return;if(!drag){drag=true;try{fc.setPointerCapture(e.pointerId)}catch(_){}}fc.style.transform='perspective(1100px) translateX('+dx+'px) rotateY('+dx/14+'deg) rotate('+dx/28+'deg)';fc.dataset.sw=dx>70?'ok':dx<-70?'no':''};
  fc.onpointerup=fc.onpointercancel=e=>{if(sx===null)return;sx=null;fc.dataset.sw='';const r=dx>0?2:0;if(drag&&e.type==='pointerup'&&Math.abs(dx)>70){goR(r);return}fc.style.transform=''};
  const tilt=e=>{if(fl||busy||spec)return;const q=fc.getBoundingClientRect(),x=(e.clientX-q.left)/q.width-.5,y=(e.clientY-q.top)/q.height-.5;fc.style.transform='perspective(1100px) rotateX('+(-y*12).toFixed(1)+'deg) rotateY('+(x*14).toFixed(1)+'deg)'},flat=()=>{if(!busy&&!fl)fc.style.transform=''};
  fc.addEventListener('pointerdown',tilt);fc.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='touch')tilt(e)});for(const nn of['pointerup','pointercancel','pointerleave'])fc.addEventListener(nn,flat);

  /* registra la respuesta: solo toca la ficha Leitner de esta tarjeta y la sesión */
  const rate=r=>{
   const prev=e0?{...e0}:null,snap=ltSnapSes(ses),added=!ses.da.includes(c.id);
   const e=LT.cards[c.id]||(LT.cards[c.id]={b:0,w:0,m:0,g:0,s:0,t:0,q:0});
   ltApply(e,r);e.t=Date.now();e.q=(LT.seq=(LT.seq|0)+1);
   addSec();ses.n++;if(r===0){ses.tot.m++;ses.rs.m++}else if(r===1){ses.tot.o++;ses.rs.o++}else{ses.tot.b++;ses.rs.b++}
   ses.pos++;ses.last=c.id;if(added)ses.da.push(c.id);ses.paused=false;
   hist.push({id:c.id,prev,snap,added});if(hist.length>40)hist.shift();upU();ltSave();show()};
  fc.onclick=e=>{if(e.target.closest('audio,input,textarea,button,select,.ty-w'))return;if(drag){drag=false;return}if(spec)return;if(fl&&e.target.closest('.rich')&&getSelection().toString())return;flip()};
  draw();wrap.append(top,ch,fc,act);b.append(wrap);
  KEYH=e=>{if((e.key==='z'||e.key==='Z')&&hist.length&&!e.ctrlKey&&!e.metaKey){undo();return true}
   if(e.key===' '||e.key==='Enter'){if(spec){if(!fl)chk();return true}if(!fl)flip();return true}
   if(fl&&/^[1-3]$/.test(e.key)){goR(+e.key-1);return true}
   if(e.key==='p'||e.key==='P'){pause();return true}
   if(e.key==='Escape'){leave();return true}return false}}
 if(start==='pause')pause();else{ses.paused=false;ltSave();show()}}

/* tiempo de la bomba elegido por mazo; se guarda en IndexedDB para que no se pierda */
const BOMBA_T=[15,30,45,60];let bombaCfg={m:{},u:15};
try{const v=+localStorage.getItem('lienzo-bomba');if(BOMBA_T.includes(v))bombaCfg.u=v}catch(e){}
const bombaReady=kvGet('pref:bomba').then(v=>{if(v&&v.m)bombaCfg={m:{...v.m,...bombaCfg.m},u:v.u||bombaCfg.u}}).catch(()=>{});
/* el tiempo de la bomba viaja con la sincronización */
function bombaUse(){const b=CARDS.bomba;if(b&&b.m){bombaCfg={m:{...b.m},u:b.u||15};kvSet('pref:bomba',bombaCfg)}}
Promise.all([cardsReady,bombaReady]).then(()=>{if(CARDS.bomba)bombaUse();else if(SV.loaded&&(Object.keys(bombaCfg.m).length||bombaCfg.u!==15)){CARDS.bomba={t:1,u:bombaCfg.u,m:{...bombaCfg.m}};saveCards('meta')}});
function bombaDe(d){for(let x=d.multi&&d.multi[0]||d,g=0;x&&g<60;g++){const v=bombaCfg.m[x.id];if(BOMBA_T.includes(v))return v;x=x.parent?findDeck(x.parent):null}return bombaCfg.u}
function bombaPon(d,v){bombaCfg.u=v;
 /* los submazos con un tiempo anterior pasan a usar el nuevo */
 const limpiar=(x,g)=>{for(const k of CARDS.decks)if(k.parent===x.id&&g<60){delete bombaCfg.m[k.id];limpiar(k,g+1)}};
 if(!d.multi){bombaCfg.m[d.id]=v;limpiar(d,0)}else for(const x of d.multi){bombaCfg.m[x.id]=v;limpiar(x,0)}
 kvSet('pref:bomba',bombaCfg);CARDS.bomba={t:Date.now(),u:bombaCfg.u,m:{...bombaCfg.m}};saveCards('meta');try{localStorage.setItem('lienzo-bomba',v)}catch(e){}}
function runStudy(d,cards){
 const XD=new Map();for(const x of CARDS.decks)for(const c of x.cards)XD.set(c,x);
 let Q=[...new Set(cards)];if(STUDY.shuffle&&!cards._noShuf)for(let i=Q.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[Q[i],Q[j]]=[Q[j],Q[i]]}
 const SES={id:uid('ss'),t0:Date.now(),ops:[],deck:d.id};
 /* sesión combinada: las tarjetas nuevas gastan el cupo diario de SU mazo raíz */
 const ncOf=c=>{if(!d.multi)return SES.deck;let x=XD.get(c);for(let g=0;x&&x.parent&&g<60;g++){const p=findDeck(x.parent);if(!p)break;x=p}return x?x.id:SES.deck};
 let combo=0,busy=false,prevW=0,idx=0,fl=false,total=Q.length,tick=0,tS=0,allow=[1,1,1,1];const S={again:0,hard:0,good:0,easy:0};
 const GONE=new Set();
 /* una tarjeta solo se muestra si sigue existiendo, no está suspendida ni enterrada */
 const valid=c=>!GONE.has(c)&&!c.sus&&c.bur!==todayK();
 const inQ=new Set(Q),pend=(d.multi?d.multi.flatMap(allC):allC(d)).filter(c=>valid(c)&&c.seen&&c.lrn&&(c.due||0)>Date.now()&&(c.due||0)-Date.now()<=30*MIN&&!inQ.has(c));
 const stopT=()=>{if(tick){clearInterval(tick);tick=0}};
 const leave=()=>{stopT();saveCards();evalAch(SES);screenDecks()};
 const front=[],hist=[];let cur=null;
 const pick=()=>{for(;;){let c=null;if(front.length)c=front.pop();else{const n=Date.now();let k=-1;for(let j=0;j<pend.length;j++)if((pend[j].due||0)<=n&&valid(pend[j])&&(k<0||pend[j].due<pend[k].due))k=j;if(k>=0)c=pend.splice(k,1)[0];else if(idx<Q.length)c=Q[idx++]}
  if(!c)return null;if(valid(c))return c}};
 const ub=ibtn('undo',()=>undo(),'Deshacer respuesta (Z)');ub.disabled=true;
 const eb=ibtn('edit',()=>{if(!cur)return;stopT();const dk=XD.get(cur),cc=cur;REFRESH=()=>{};editCard(dk,cc).then(()=>{REFRESH=null;if(!dk||!dk.cards.includes(cc))GONE.add(cc);if(valid(cc))front.push(cc);for(let i=pend.length-1;i>=0;i--)if(!valid(pend[i]))pend.splice(i,1);fl=false;show()})},'Editar tarjeta');
 const mb=ibtn('dots',async()=>{if(!cur)return;stopT();const cc=cur,v=await sheet('Esta tarjeta',[{icon:'eye',label:'Enterrar hasta mañana',v:'bur'},{icon:'close',label:'Suspender (no volver a mostrar)',v:'sus'}]);if(v==='bur'){cc.bur=todayK();saveCards(XD.get(cc));T('Enterrada hasta mañana');fl=false;show()}else if(v==='sus'){cc.sus=1;saveCards(XD.get(cc));T('Tarjeta suspendida');fl=false;show()}else{front.push(cc);fl=false;show()}},'Más opciones');
 header(d.name,{sub:'Estudiando',back:leave,actions:[ub,eb,mb]});fsOn();
 const b=body();
 const wait=()=>{stopT();fullOff();b.innerHTML='';KEYH=e=>{if(e.key==='Escape'){leave();return true}return false};
   const e=E('div','es-empty'),h=E('h3',null,'Siguiente tarjeta en…'),cd=E('div'),sb=E('div','cd-meta'),r=E('div','es-row');cd.style.cssText='font-size:44px;font-weight:700;margin:6px 0 14px;font-variant-numeric:tabular-nums';e.append(h,cd,sb);b.append(e);
   const upd=()=>{if(root.hidden){stopT();return}const n=Date.now();for(let i=pend.length-1;i>=0;i--)if(!valid(pend[i]))pend.splice(i,1);if(!pend.length){stopT();show();return}const nx=Math.min(...pend.map(c=>c.due||0));if(nx<=n){stopT();show();return}const s=Math.ceil((nx-n)/1000);cd.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');sb.textContent=pend.length+(pend.length===1?' tarjeta en espera':' tarjetas en espera')};
   tick=setInterval(upd,250);upd()};
  const show=()=>{stopT();b.innerHTML='';const c=pick();cur=c;allow=[1,1,1,1];root.classList.toggle('es-full',!!c);peek(false);if(!c){if(pend.length)wait();else summary();return}
  const wrap=E('div','st-wrap'),top=E('div','st-top'),bar=E('div','cd-bar'),bi=E('i');{const w=total?Math.min(idx,total)/total*100:0;bi.style.width=prevW+'%';requestAnimationFrame(()=>requestAnimationFrame(()=>bi.style.width=w+'%'));prevW=w}bar.append(bi);const pk=E('button','es-peekbtn');pk.type='button';pk.title='Mostrar menú';pk.setAttribute('aria-label','Mostrar menú');pk.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';pk.onclick=()=>peek(true);top.append(E('span',null,c.leech?'⚠':''),bar,pk);
   const bm=bombEl(),rope=bm.querySelector('.rope'),spark=bm.querySelector('.spark'),num=bm.querySelector('.num');let len=0,last=-1;const burns=bm.querySelectorAll('.burn');
   let BS=bombaDe(d);window.LZBOMBA=BS;
   const fmt=v=>String(Math.floor(v/60)).padStart(2,'0')+':'+String(v%60).padStart(2,'0');
   let t0=Date.now();tS=t0;num.textContent=fmt(BS);bm.style.cursor='pointer';
   bm.onclick=e=>{e.stopPropagation();if(!tick)return;BS=BOMBA_T[(BOMBA_T.indexOf(BS)+1)%BOMBA_T.length];window.LZBOMBA=BS;bombaPon(d,BS);t0=Date.now();num.textContent=fmt(BS);T('Bomba: '+BS+' s en todas las tarjetas de este mazo');dispatchEvent(new Event('lzbomba'))};tick=setInterval(()=>{if(root.hidden){stopT();return}const left=Math.max(0,BS-(Date.now()-t0)/1000),n=Math.ceil(left),f=left/BS;
    num.textContent=fmt(n);for(const p of burns)p.style.strokeDasharray=(f*100)+' 200';
    if(!len){len=rope.getTotalLength();if(len)twist(rope,len,bm.querySelectorAll('.hb'),bm.querySelectorAll('.hf'))}if(len){const pt=rope.getPointAtLength(len*f);spark.setAttribute('transform','translate('+pt.x+' '+pt.y+')')}
    bm.classList.toggle('warn',n<=10&&n>0);bm.classList.toggle('hot',n<=5&&n>0);
    if(n!==last){last=n;if(n<=5&&n>0)try{navigator.vibrate&&navigator.vibrate(30)}catch(_){}}
    if(!left){stopT();boom(bm.querySelector('.bomb'),wrap);bm.classList.remove('warn','hot');bm.classList.add('dead');burn(inn.firstChild);burn(inn.lastChild,1);
    const tm=E('div','nf-time');tm.innerHTML='<i>💥</i><b>¡Tiempo!</b>';fc.append(tm);tm.animate([{opacity:0,scale:.3},{opacity:1,scale:1.14,offset:.12},{opacity:1,scale:1,offset:.5},{opacity:0,scale:1.3}],{duration:1300,easing:'ease-out'}).onfinish=()=>tm.remove();
    if(!spec)setTimeout(()=>{if(cur!==c||fl||busy||!fc.isConnected)return;flip(true)},2000)}},33);
  const ty=c.t&&TYPES[c.t]?c.t:'basic',TY=TYPES[ty],spec=TY&&TY.study?TY.study(c,{submit:()=>chk(),rev:STUDY.reverse}):null;
  const fc=E('div','st-fc'+(fl?' fl':'')+(spec?' ty-'+ty:'')),inn=E('div','st-in');
  const face=(cls,tag,txt,img,html,au)=>{const f=E('div','st-f '+cls);f.append(E('div','tg',tag));if(img){const im=E('img');im.src=img;im.loading='lazy';f.append(im)}if(au){const a=E('audio');a.controls=true;a.preload='metadata';a.src=au;f.append(a)}if(html&&html!==escH(txt)){const t=E('div','tx rich');t.innerHTML=html;const L=(txt||'').length;t.style.fontSize=(L>260?15:L>140?17:L>60?20:24)+'px';f.append(t)}else if(txt){const t=E('div','tx');t.textContent=txt;const L=txt.length;t.style.fontSize=(L>260?15:L>140?18:L>60?22:28)+'px';f.append(t)}for(const t of f.querySelectorAll('.tx')){t.lang='es';if((txt||'').length<=120)t.classList.add('cx-short')}return f};
  if(TY&&TY.view){const fF=E('div','st-f'),fB=E('div','st-f bk');fF.append(E('div','tg','Oclusión'),TY.view(c,false));fB.append(E('div','tg','Respuesta'),TY.view(c,true));inn.append(fF,fB)}
   else if(spec){const fF=E('div','st-f'),fB=E('div','st-f bk');fF.append(E('div','tg',TY.tag||'Pregunta'),spec.front);fB.append(E('div','tg','Respuesta'));inn.append(fF,fB)}
  else{const fz=TY&&TY.faces?TY.faces(c,STUDY.reverse):null;const Fq={t:c.q,i:c.qi,h:c.qh,u:c.qu},Fa={t:c.a,i:c.ai,h:c.ah,u:c.au};const fq=fz?fz.q:STUDY.reverse?Fa:Fq,fa=fz?fz.a:STUDY.reverse?Fq:Fa;
   inn.append(face('','Pregunta',fq.t,fq.i,fq.h,fq.u),face('bk','Respuesta',fa.t,fa.i,fa.h,fa.u))}

  /* ficha impresa: banda con perforación, número, materia y tema */
  {const dk=XD.get(c)||d;let top0=dk;for(let g=0;top0.parent&&g<60;g++){const p=findDeck(top0.parent);if(!p)break;top0=p}
   const col=deckColor(top0);
   for(const f of inn.children){f.classList.add('nf');f.style.setProperty('--nf',col);
    const h=E('div','nf-hd'),tt=E('div','nf-tt'),cn=E('div','nf-cn',total?Math.min(idx,total)+' / '+total:'Repaso');tt.append(E('b',null,top0.name));h.append(tt,cn);
    f.prepend(h,E('div','nf-ft',top0!==dk?dk.name:''))}}
  if(c.mn)inn.lastChild.append(mnBlock(c.mn));
  fc.append(inn);zoomBtns(inn);
  {const col=inn.firstChild.style.getPropertyValue('--nf');fc.style.setProperty('--nf',col);wrap.style.setProperty('--nf',col);wrap.classList.add('nf-wrap');
   if(combo>=2)top.insertBefore(E('div','nf-combo','🔥 x'+combo),pk)}
  const act=E('div');act.style.minHeight='64px';
  const flip=(fast)=>{fl=!fl;const D=fast===true?1100:680;fc.classList.toggle('nf-slow',fast===true);fc.animate(fast===true?[{translate:'0 0',scale:1},{translate:'0 -14px',scale:1.045,offset:.5},{translate:'0 0',scale:1}]:[{translate:'0 0',scale:1},{translate:'0 -22px',scale:1.07,offset:.42},{translate:'0 0',scale:1}],{duration:D,easing:fast===true?'cubic-bezier(.65,0,.35,1)':'cubic-bezier(.45,.05,.25,1)'});for(const ff of inn.children)ff.animate([{filter:'brightness(1)'},{filter:'brightness(.8)',offset:.5},{filter:'brightness(1)'}],{duration:D,easing:'ease-in-out'});try{window.LZSND&&LZSND.play('flip')}catch(_){}if(fl){stopT();bm.classList.add('off');for(const x of fc.querySelectorAll('.cx-fire'))x.remove()}fc.classList.toggle('fl',fl);draw()};
  /* tipos con evaluación: primero se comprueba la respuesta; el resultado limita las calificaciones posibles */
  function chk(){if(!spec||fl||busy)return;const r=spec.check();if(!r){T(spec.need||'Responde primero');return}
   const bk=inn.lastChild,ban=E('div','ty-ban '+(r.ok?'ok':r.near?'near':'no'),r.ok?'✓ '+(r.msg||'¡Correcto!'):r.near?'≈ '+(r.msg||'Casi'):'✗ '+(r.msg||'Incorrecto'));bk.append(ban,spec.back(r));
   allow=r.ok?[0,1,1,1]:r.near?[1,1,0,0]:[1,0,0,0];flip()}
  const draw=()=>{act.innerHTML='';if(spec&&!fl){const x=E('button','st-chk','Comprobar');x.type='button';x.onclick=chk;act.append(x)}else if(fl){const g=E('div','st-rt');['Otra vez','Difícil','Bien','Fácil'].forEach((n,r)=>{if(!allow[r])return;const x=E('button','r'+r);x.type='button';x.innerHTML='<span>'+(spec&&r===0&&!allow[1]?'Continuar':n)+'</span><small>'+rateLbl(c,r)+'</small>';x.onclick=()=>go(r);g.append(x)});if(spec&&allow.filter(Boolean).length<4)g.style.gridTemplateColumns='repeat('+allow.filter(Boolean).length+',1fr)';act.append(g)}window.LZPZ&&LZPZ.ver({fc,act,fl,dibuja:!spec,voltear:()=>{if(!busy)flip()},salir:leave,deshacer:undo,hayDeshacer:()=>hist.length>0,editar:()=>{if(cur===c&&!busy)eb.click()},suspender:()=>{if(cur!==c||busy)return;stopT();c.sus=1;saveCards(XD.get(c));T('Tarjeta suspendida');fl=false;show()},eliminar:async()=>{if(cur!==c||busy)return;stopT();if(!await confirmM('Eliminar tarjeta','Se eliminará esta tarjeta.','Eliminar'))return;const dk=XD.get(c);if(!dk){T('No se pudo eliminar');return}dk.cards=dk.cards.filter(x=>x.id!==c.id);GONE.add(c);for(let i=pend.length-1;i>=0;i--)if(!valid(pend[i]))pend.splice(i,1);SV.gc=true;saveCards(dk);T('Tarjeta eliminada');fl=false;show()}});window.LZAU&&LZAU.ver({fc,inn,fl,flip,go,busy:()=>busy})};
  const go=r=>{if(busy||!allow[r])return;busy=true;stopT();combo=r>=2?combo+1:0;try{window.LZSND&&LZSND.play('r'+r)}catch(_){}
   if(combo&&combo%5===0){confetti(35);T('🔥 ¡'+combo+' seguidas!')}
   const x=[-110,-60,60,110][r];fc.classList.add('nf-go');fc.append(E('div','nf-stamp s'+r,['OTRA VEZ','CASI','¡BIEN!','¡DOMINADA!'][r]));if(r===3&&combo%5!==0)confetti(28);fc.animate([{transform:fc.style.transform||'none',opacity:1},{transform:'translateX('+x+'%) rotate('+x/8+'deg)',opacity:0}],{duration:240,delay:260,easing:'cubic-bezier(.5,-.2,.8,.6)',fill:'forwards'}).onfinish=()=>{busy=false;if(fc.isConnected&&cur===c)rate(r)}};
  let sx=null,dx=0,drag=false;
  fc.onpointerdown=e=>{drag=false;dx=0;sx=fl&&!e.target.closest('audio,input,textarea,button,select')?e.clientX:null};
  fc.onpointermove=e=>{if(sx===null||busy)return;dx=e.clientX-sx;if(Math.abs(dx)<12&&!drag)return;if(!drag){drag=true;try{fc.setPointerCapture(e.pointerId)}catch(_){}}fc.style.transform='perspective(1100px) translateX('+dx+'px) rotateY('+dx/14+'deg) rotate('+dx/28+'deg)';fc.dataset.sw=dx>70?'ok':dx<-70?'no':''};
  fc.onpointerup=fc.onpointercancel=e=>{if(sx===null)return;sx=null;fc.dataset.sw='';const r=dx>0?2:0;if(drag&&e.type==='pointerup'&&Math.abs(dx)>70&&allow[r]){go(r);return}fc.style.transform=''};
  const tilt=e=>{if(fl||busy||spec)return;const q=fc.getBoundingClientRect(),x=(e.clientX-q.left)/q.width-.5,y=(e.clientY-q.top)/q.height-.5;fc.style.transform='perspective(1100px) rotateX('+(-y*12).toFixed(1)+'deg) rotateY('+(x*14).toFixed(1)+'deg)'},flat=()=>{if(!busy&&!fl)fc.style.transform=''};
  fc.addEventListener('pointerdown',tilt);fc.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='touch')tilt(e)});for(const n of['pointerup','pointercancel','pointerleave'])fc.addEventListener(n,flat);
  const stOf=x=>!x.seen?'n':x.lrn?'l':'r',r4=x=>x==null?null:Math.round(x*1e4)/1e4,r3=x=>Math.round(x*1e3)/1e3;
  const rate=r=>{stopT();const now=Date.now(),dtv=Math.min(120,Math.max(0,(now-tS)/1000)),dk=XD.get(c),lapse=r===0&&c.seen&&!c.lrn;
   const snap=pSnap(c),pre={S:c.S,D:c.D,due:c.due,lr:c.lr,seen:c.seen,lrn:c.lrn,st:stOf(c)};
   const h={c,snap,dk,td:dk?{...tdOf(dk)}:null,S:{...S},ent:null,logLen:(CARDS.log||[]).length};
   const wN=!c.seen,wR=c.seen&&(c.box||0)>=2;
   try{applyRate(c,r,CFG,now)}catch(err){console.error(err);pRestore(c,snap);T('No se pudo registrar la respuesta');fl=false;show();return}
   const lg=CARDS.log||(CARDS.log=[]),op=wN?'n':lapse?'f':pre.lrn?'a':'r',iv0=pre.seen&&pre.lr&&pre.due>pre.lr?(pre.due-pre.lr)/DAY:0;
   const ent=[now,c.id,r,Math.round((c.due-now)/MIN),dk?dk.id:'',SES.id,op,r4(pre.S),r4(pre.D),r4(c.S),r4(c.D),r3(iv0),r3((c.due-now)/DAY),pre.st,stOf(c),Math.round(dtv),ty];
   const lastE=lg[lg.length-1];
   if(!(lastE&&lastE[0]===ent[0]&&lastE[1]===ent[1]&&lastE[5]===ent[5])){lg.push(ent);h.ent=ent;if(op==='n')ncAdd(ncOf(c),1,c.id);SES.ops.push(ent);SV.logNew.push(ent);logDirty(lg.length-1);trimLog(lg)}
   hist.push(h);if(hist.length>40)hist.shift();upU();
   if(lapse){c.lap=(c.lap||0)+1;if(c.lap>=LEECH&&!c.leech){c.leech=1;T('Tarjeta difícil: la has olvidado '+LEECH+' veces. Quedó marcada ⚠')}}
   if(dk){const t=tdOf(dk);if(wN)t.n++;else if(wR)t.r++}
   SV.touched.add(c.id);saveCards(dk);
   if(r===0)S.again++;else if(r===1)S.hard++;else if(r===2)S.good++;else S.easy++;if(c.lrn&&!c.sus&&(c.due||0)-Date.now()<=30*MIN&&!pend.includes(c))pend.push(c);fl=false;show()};
  fc.onclick=e=>{if(e.target.closest('audio,input,textarea,button,select,.ty-w'))return;if(drag){drag=false;return}if(spec)return;if(fl&&e.target.closest('.rich')&&getSelection().toString())return;flip()};draw();wrap.append(top,bm,fc,act);b.append(wrap);
  KEYH=e=>{if((e.key==='z'||e.key==='Z')&&hist.length&&!e.ctrlKey&&!e.metaKey){undo();return true}if(e.key===' '||e.key==='Enter'){if(spec){if(!fl)chk();else go(allow[2]?2:allow[1]?1:0);return true}if(!fl)flip();else go(2);return true}if(fl&&/^[1-4]$/.test(e.key)){go(+e.key-1);return true}if(e.key==='Escape'){leave();return true}return false}};
 const summary=()=>{stopT();fullOff();KEYH=null;b.innerHTML='';evalAch(SES);
  const ops=SES.ops,n=ops.length,cards2=new Set(ops.map(o=>o[1])).size,ok=ops.filter(o=>o[2]>=2).length,bad=n-ok,pc=n?Math.round(ok/n*100):0,secs=ops.reduce((a,o)=>a+(o[15]||0),0),rest=d.multi?d.multi.flatMap(x=>qList(x)):qList(d),pn=rest.length+pend.filter(valid).length;
  const dist=[0,0,0,0];for(const o of ops)dist[o[2]]++;const e=E('div','es-empty ss-sum');
  e.innerHTML='<div class="cx-ring" style="--p:'+pc+'"><b>'+pc+'%</b></div><h3>'+(!n?'Sesión sin repasos':pc>=80?'¡Brillante!':pc>=50?'¡Buen avance!':'Cada repaso cuenta')+'</h3>'
   +'<div class="ss-grid"><div><b>'+n+'</b><span>respuestas</span></div><div><b>'+cards2+'</b><span>tarjetas distintas</span></div><div><b>'+ok+'</b><span>correctas</span></div><div><b>'+bad+'</b><span>incorrectas</span></div><div><b>'+fmtSecs(secs)+'</b><span>tiempo de estudio</span></div><div><b>'+pn+'</b><span>pendientes</span></div></div>'
   +'<div class="cd-meta">Precisión observada: '+pc+' % (correcta = «Bien» o «Fácil»; incorrecta = «Otra vez» o «Difícil»).</div>'
   +'<div class="ss-dist">'+['Otra vez','Difícil','Bien','Fácil'].map((l,i)=>'<div class="r'+i+'"><span>'+l+'</span><i style="--w:'+(n?dist[i]/n*100:0)+'%"></i><b>'+dist[i]+'</b></div>').join('')+'</div>'
   +'<div>🔥 Racha: '+gameInfo().streak+' · Hoy: '+gameInfo().today+' repasos</div>';if(n){confetti(60);window.LZSND&&LZSND.play('fin')}
  const r=E('div','es-row');r.style.cssText='justify-content:center;flex-wrap:wrap;gap:8px';if(rest.length)r.append(tbtn('play','Repasar '+rest.length+' pendientes',()=>runStudy(d,rest),'pri'));if(!d.multi)r.append(tbtn('flip','Volver a estudiar',()=>studySetup(d)));r.append(tbtn('folder','Menú de mazos',()=>{saveCards();screenDecks()}));if(!d.multi)r.append(tbtn('search','Estadísticas',()=>screenStats(d)));e.append(r);;b.append(e)};
 const upU=()=>{ub.disabled=!hist.length};
 /* deshacer: restaura el progreso de la tarjeta, el historial, el contador del día y los totales de la sesión */
 const undo=()=>{const h=hist.pop();if(!h){T('Nada que deshacer');return}stopT();const c=h.c;pRestore(c,h.snap);const lg=CARDS.log||[];
  if(h.ent&&h.ent[6]==='n')ncAdd(ncOf(c),-1,c.id);if(h.ent){const i=lg.lastIndexOf(h.ent);if(i>=0){lg.splice(i,1);logDirty(i)}const j=SES.ops.lastIndexOf(h.ent);if(j>=0)SES.ops.splice(j,1);const k=SV.logNew.lastIndexOf(h.ent);if(k>=0)SV.logNew.splice(k,1);const u=CARDS.undone||(CARDS.undone=[]);u.push(h.ent[0]+'|'+h.ent[1]);if(u.length>1000)u.splice(0,u.length-1000);saveCards('meta')}
  if(h.dk&&h.td)h.dk.td=h.td;for(const k of Object.keys(S))S[k]=h.S[k];const i=pend.indexOf(c);if(i>=0)pend.splice(i,1);
  if(cur&&cur!==c&&!front.includes(cur))front.push(cur);if(valid(c))front.push(c);fl=false;combo=0;SV.touched.add(c.id);saveCards(h.dk);upU();show();T('Respuesta deshecha')};
 show()}

const stripHtml=s=>/<[a-z!\/][^>]*>/i.test(s)?s.replace(/<br\s*\/?>/gi,'\n').replace(/<\/(div|p|li)>/gi,'\n').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&amp;/g,'&').replace(/\n{3,}/g,'\n\n').trim():s;
/* --- importar --- */
function parseDelim(s,d,lit){lit=lit||new Set();const rows=[];let row=[],f='',q=false,qs=-1;for(let i=0;i<s.length;i++){const c=s[i];if(q){if(c==='"'){if(s[i+1]==='"'){f+='"';i++}else q=false}else f+=c}else if(c==='"'&&f.trim()===''&&!lit.has(i)){q=true;qs=i;f=''}else if(d.length===1?c===d:s.startsWith(d,i)){row.push(f);f='';i+=d.length-1}else if(c==='\n'||c==='\r'){if(c==='\r'&&s[i+1]==='\n')i++;row.push(f);f='';if(row.some(x=>x.trim()!==''))rows.push(row);row=[]}else f+=c}if(q){lit.add(qs);return parseDelim(s,d,lit)}row.push(f);if(row.some(x=>x.trim()!==''))rows.push(row);return rows}
const S_=v=>v==null?'':String(v);
const dataImg=u=>typeof u==='string'&&/^data:image\/[a-z0-9.+-]+;base64,/i.test(u),dataAud=u=>typeof u==='string'&&/^data:audio\/[a-z0-9.+-]+;base64,/i.test(u);
/* ---------- JSON: validación completa antes de tocar la colección ---------- */
const EXTRA=['sus','st','nw','ag','rl','lap','leech','iv','hd','ea','fa','hg'],extra=c=>Object.fromEntries(EXTRA.filter(k=>+c[k]>0).map(k=>[k,+c[k]]));
let _KN=null;const known=k=>{if(!_KN)_KN=new Set(['q','a','qh','ah','qi','ai','qu','au','box','due','seen','ok','S','D','lr','lrn','id','bur','front','back','pregunta','respuesta','question','answer','anverso','reverso','term','definition','frente','dorso',...EXTRA,...TYK]);return _KN.has(k)};
const fnv=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(16)};
function integrityOf(decks){let n=0,img=0,aud=0,s='';for(const d of decks)for(const c of d.cards||[]){n++;s+=(c.id||'')+'|'+(c.q||'')+'|'+(c.a||'')+'\n';for(const k of IMGK)if(typeof c[k]==='string'){img+=(c[k].match(/data:image\//g)||[]).length;aud+=(c[k].match(/data:audio\//g)||[]).length}}return{decks:decks.length,cards:n,images:img,audio:aud,hash:fnv(s)}}
function validateJSON(j,fname){const rep={kind:'json',errors:[],warn:[],unknown:{},decks:0,cards:0,bad:0,withProg:0,media:0,ver:null,format:null,logN:0,converted:0},ids=new Set();let D=[],log=[];
 if(j===null||typeof j!=='object')throw new Error('El JSON no contiene mazos ni tarjetas');
 rep.format=j.format||null;rep.ver=j.v!=null?j.v:null;if(j.prog===false)rep.noProg=true;if(rep.ver>2)rep.warn.push('El archivo es de una versión más reciente del formato ('+rep.ver+'): se importa solo lo compatible.');
 const mkCard=(o,where,i)=>{const lab=where+' · tarjeta '+(i+1),err=m=>{rep.bad++;if(rep.errors.length<40)rep.errors.push(lab+': '+m);return null};
  if(!o||typeof o!=='object'||Array.isArray(o))return err('no es un objeto');
  for(const k in o)if(!known(k)){rep.unknown[k]=(rep.unknown[k]||0)+1}
  const c={q:stripHtml(S_(o.q??o.front??o.pregunta??o.question??o.anverso??o.term??o.frente)).trim(),a:stripHtml(S_(o.a??o.back??o.respuesta??o.answer??o.reverso??o.definition??o.dorso)).trim()};
  let t=o.t==null?'basic':String(o.t);if(!TYPES[t]){rep.warn.push(lab+': tipo «'+t+'» desconocido, se importó como básica');rep.converted++;t='basic'}if(t!=='basic')c.t=t;
  for(const k of['qi','ai']){if(o[k]){if(dataImg(o[k])){c[k]=o[k];rep.media++}else rep.warn.push(lab+': imagen «'+k+'» inválida, se omitió')}}
  for(const k of['qu','au']){if(o[k]){if(dataAud(o[k])){c[k]=o[k];rep.media++}else rep.warn.push(lab+': audio inválido, se omitió')}}
  for(const k of['qh','ah','cz']){if(typeof o[k]==='string'){c[k]=cleanHtml(o[k]);if(/lienzo-img:/.test(o[k]))rep.warn.push(lab+': referencia de imagen sin archivo (se omite)')}}
  for(const k of['opts','items','pairs','tv','ci','ex','fl','cn','grp','pt','czh','occ','oi','mn'])if(o[k]!==undefined)c[k]=o[k];
  if(c.mn!==undefined)c.mn=S_(c.mn);
  if(c.ex!==undefined)c.ex=S_(c.ex);if(c.fl!==undefined)c.fl=S_(c.fl);
  /* validación por tipo */
  if(t==='mcq'){if(!Array.isArray(c.opts)||c.opts.length<2||c.opts.length>8||!Number.isInteger(c.ci)||c.ci<0||c.ci>=c.opts.length)return err('opción múltiple inválida (opts/ci)');c.opts=c.opts.map(S_)}
  else if(t==='tf'){if(typeof c.tv!=='boolean')return err('verdadero/falso sin valor «tv» booleano')}
  else if(t==='fill'){if(!/\[\[[^\]]+\]\]/.test(c.fl||''))return err('completar espacios sin huecos [[ ]]')}
  else if(t==='cloze'){if(!cIdx(c.cz).length)return err('cloze sin huecos {{c1::…}}');if(c.cn!=null&&!Number.isInteger(c.cn))delete c.cn}
  else if(t==='match'){if(!Array.isArray(c.pairs)||c.pairs.length<2||c.pairs.some(p=>!Array.isArray(p)||p.length!==2))return err('relacionar: pares inválidos');c.pairs=c.pairs.map(p=>[S_(p[0]),S_(p[1])])}
  else if(t==='order'){if(!Array.isArray(c.items)||c.items.length<2)return err('ordenar: menos de 2 elementos');c.items=c.items.map(S_)}
  else if(t==='img'){if(!c.qi)return err('imagen sin imagen');if(!c.pt||!(c.pt.x>=0&&c.pt.x<=1&&c.pt.y>=0&&c.pt.y<=1))return err('imagen sin marcador válido');if(!c.a)return err('imagen sin respuesta')}
  else if(t==='occ'){if(!c.qi||!Array.isArray(c.occ)||!c.occ.some(r=>r&&r.id===c.oi))return err('oclusión sin imagen o sin tapas');c.occ=c.occ.map(r=>({id:S_(r.id),x:+r.x||0,y:+r.y||0,w:+r.w||0,h:+r.h||0,t:S_(r.t)}))}
   else if(t==='aud'){if(!c.qu)return err('audio sin archivo de audio');if(!c.a)return err('audio sin respuesta')}
  if(t==='basic'||t==='rev'){if(!(c.q||c.qi||/<img/i.test(c.qh||'')))return err('falta la pregunta');if(!(c.a||c.ai||/<img/i.test(c.ah||'')))return err('falta la respuesta')}
  else if(t==='mcq'||t==='tf'||t==='type'){if(!c.q&&!c.qi)return err('falta la pregunta');if(t==='type'&&!c.a)return err('falta la respuesta')}
  deriveQA(c);if(t!=='basic'&&t!=='rev'){delete c.qh;delete c.ah}
  /* progreso FSRS */
  let prog=false;for(const k of['box','due','seen','ok','lr','lrn','S','D'])if(o[k]!==undefined&&o[k]!==null){const v=+o[k];if(!isFinite(v)||v<0){rep.warn.push(lab+': «'+k+'» inválido, se ignoró');continue}c[k]=v;prog=true}
  if(c.S!==undefined&&(c.S<=0||c.S>36500)){rep.warn.push(lab+': estabilidad fuera de rango, se ignoró el progreso FSRS');delete c.S;delete c.D;delete c.lr}
  if(c.D!==undefined&&(c.D<1||c.D>10)){c.D=Math.min(10,Math.max(1,c.D));rep.warn.push(lab+': dificultad ajustada al rango 1–10')}
  if(c.lrn!==undefined&&c.lrn!==0&&c.lrn!==1)c.lrn=c.lrn?1:0;if(c.box!==undefined)c.box=Math.min(6,Math.round(c.box));
  if(prog&&+c.seen>0)rep.withProg++;
  for(const k of EXTRA)if(+o[k]>0)c[k]=+o[k];
  if(typeof o.id==='string'&&o.id&&o.id.length<=80){if(ids.has(o.id))rep.warn.push(lab+': identificador repetido en el archivo, se generó uno nuevo');else{ids.add(o.id);c.id=o.id}}
  return c};
 const deck=(name,arr,o,idx)=>{const nm=S_(name).trim()||fname,cs=[];if(!Array.isArray(arr))rep.errors.push('Mazo «'+nm+'»: «cards» no es una lista');else arr.forEach((x,i)=>{const c=mkCard(x,'«'+nm+'»',i);if(c)cs.push(c)});
  return{name:nm.slice(0,80),oid:o&&o.id?S_(o.id):undefined,parent:o&&o.parent?S_(o.parent):undefined,path:o&&Array.isArray(o.path)&&o.path.length?o.path.map(S_):undefined,cover:o&&okCover(o.cover)?o.cover:undefined,color:o&&BXC.includes(o.color)?o.color:undefined,open:o&&o.open?1:undefined,cards:cs}};
 if(Array.isArray(j))D=[deck(fname,j)];else if(Array.isArray(j.decks))D=j.decks.map((d,i)=>deck(d&&d.name,d&&d.cards,d,i));else if(Array.isArray(j.cards))D=[deck(j.name||fname,j.cards)];
 else{const en=Object.entries(j).filter(([k,v])=>typeof v!=='object'&&!['format','v','exported','app','fsrs','cfg','integrity','log'].includes(k));if(!en.length)throw new Error('El JSON no contiene mazos ni tarjetas reconocibles');D=[deck(fname,en.map(([k,v])=>({q:k,a:v})))]}
 D=D.filter(d=>d.cards.length||d.path);rep.decks=D.length;rep.cards=D.reduce((a,d)=>a+d.cards.length,0);
 if(Array.isArray(j.decks)&&j.decks.length&&D.some(d=>d.oid)){const byId=new Map(D.map(d=>[d.oid,d]));for(const d of D){if(d.path)continue;const p=[d.name];let y=d,g=0;while(y&&y.parent&&byId.has(y.parent)&&g++<60){y=byId.get(y.parent);p.unshift(y.name)}d.path=p}}
 if(j.integrity&&typeof j.integrity==='object'&&Array.isArray(j.decks)){const raw=j.decks.map(d=>({cards:(d&&d.cards)||[]}));const cur=integrityOf(raw);rep.integrity=(cur.cards===j.integrity.cards&&cur.hash===j.integrity.hash)?'ok':'bad';if(rep.integrity==='bad')rep.warn.push('La comprobación de integridad no coincide: el archivo pudo modificarse o dañarse. Revisa el resumen antes de importar.')}
 if(Array.isArray(j.log)){log=j.log.filter(l=>Array.isArray(l)&&l.length>=3&&isFinite(l[0])&&typeof l[1]==='string'&&l[2]>=0&&l[2]<=3);rep.logN=log.length}
 const unk=Object.keys(rep.unknown);if(unk.length)rep.warn.push('Campos desconocidos (se ignoran): '+unk.map(k=>k+' ×'+rep.unknown[k]).join(', '));
 return{D,rep,log}}
/* ---------- texto tabular: asistente con separador, encabezados y columnas ---------- */
async function tableWizard(text,fname){
 text=text.replace(/^﻿/,'');const lines=text.split(/\r?\n/).filter(l=>!/^#(separator|html|columns|deck column|tags column|notetype|guid|deck|file version)/i.test(l)).join('\n');
 if(!lines.trim())return{err:'El archivo está vacío.'};
 const SEPS=[['auto','Detectar automáticamente'],['\t','Tabulador'],[';','Punto y coma ( ; )'],[',','Coma ( , )'],['|','Barra ( | )'],['::','Dos puntos dobles ( :: )']];
 const score=r=>r.filter(x=>x.length>=2&&x[0].trim()&&x[1].trim()).length;
 const parse=sep=>{if(sep!=='auto')return{rows:parseDelim(lines,sep),sep};let best=null,bs=0,bsep='\t';for(const d of['\t',';',',','|','::']){const rows=parseDelim(lines,d),sc=score(rows);if(sc>bs){bs=sc;best=rows;bsep=d}}
  if(best&&bs)return{rows:best,sep:bsep};const rows=[];for(const l of lines.split('\n')){const m=/^(.+?)\s*(?:=>|\s-\s|\s=\s|:)\s*(.+)$/.exec(l.trim());if(m)rows.push([m[1],m[2]])}return{rows,sep:'regla'}};
 let st={sep:'auto',hdr:null,q:0,a:1,x:-1};
 return await modal('Importar texto',(b,f,done)=>{
  const sSel=E('select'),hdr=E('input'),qS=E('select'),aS=E('select'),xS=E('select'),pv=E('div','im-tbl'),info=E('div','im-rep');hdr.type='checkbox';
  for(const[v,l]of SEPS){const o=E('option',null,l);o.value=v;sSel.append(o)}
  let P=parse('auto');if(st.hdr===null)st.hdr=P.rows.length>1&&/^(pregunta|frente|anverso|front|question|term|termino|término|concepto)$/i.test(P.rows[0][0].trim());hdr.checked=st.hdr;
  let out=null;const nCols=()=>Math.max(1,...P.rows.slice(0,200).map(r=>r.length));
  const fillSel=()=>{const n=nCols(),first=P.rows[0]||[],body=P.rows[st.hdr?1:0]||[];for(const[s,none]of[[qS,0],[aS,0],[xS,1]]){const cur=s===qS?st.q:s===aS?st.a:st.x;s.innerHTML='';if(none){const o=E('option',null,'— ninguno —');o.value='-1';s.append(o)}for(let i=0;i<n;i++){const o=E('option',null,(st.hdr&&first[i]?String(first[i]).trim():'Columna '+(i+1))+(body[i]?' — '+stripHtml(String(body[i])).slice(0,24):''));o.value=String(i);s.append(o)}s.value=String(cur>=n?(none?-1:0):cur)}st.q=+qS.value;st.a=+aS.value;st.x=+xS.value};
  const build=()=>{const rows=P.rows.slice(st.hdr?1:0),cards=[],errs=[];rows.forEach((r,i)=>{const ln=i+1+(st.hdr?1:0),q=stripHtml(S_(r[st.q])).trim();let a=stripHtml(S_(r[st.a])).trim();if(st.x>=0&&r[st.x]&&stripHtml(r[st.x]).trim())a+=(a?'\n':'')+stripHtml(r[st.x]).trim();
    if(r.length<2&&!(st.q===0&&st.a===0)){errs.push('Fila '+ln+': tiene una sola columna');return}if(!q){errs.push('Fila '+ln+': falta la pregunta');return}if(!a){errs.push('Fila '+ln+': falta la respuesta');return}cards.push({q,a})});return{cards,errs,rows:rows.length}};
  const paint=()=>{const R=build();out=R;pv.innerHTML='';const t=E('table');for(const c of R.cards.slice(0,5)){const tr=E('tr');const a=E('td',null,c.q),z=E('td',null,c.a);a.title=c.q;z.title=c.a;tr.append(a,z);t.append(tr)}pv.append(t);
   info.innerHTML='';const l1=E('div');l1.innerHTML='<b>'+R.cards.length+'</b> tarjetas válidas de '+R.rows+' filas · separador: <b>'+(P.sep==='\t'?'tabulador':P.sep==='regla'?'«-», «=» o «:»':P.sep)+'</b>';info.append(l1);
   if(R.errs.length){const e=E('div');e.style.color='#f59e0b';e.textContent=R.errs.length+' filas con problemas (no se importarán): '+R.errs.slice(0,6).join(' · ')+(R.errs.length>6?' …':'');info.append(e)}
   go.disabled=!R.cards.length;if(!R.cards.length)info.append(E('div',null,'No hay tarjetas válidas: cambia el separador o las columnas.'))};
  const lab=(t,el)=>{const l=E('label',null,t);l.append(el);return l};
  const mp=E('div','im-map');mp.append(lab('Separador',sSel),lab('Pregunta',qS),lab('Respuesta',aS),lab('Campo extra (se añade a la respuesta)',xS));
  const hl=E('label');hl.style.cssText='display:flex;gap:8px;align-items:center;font-size:14px';hl.append(hdr,document.createTextNode('La primera fila es un encabezado'));
  const go=mbtn('Continuar',()=>done(out),'pri');
  sSel.onchange=()=>{P=parse(sSel.value);st.q=0;st.a=Math.min(1,nCols()-1);st.x=-1;fillSel();paint()};hdr.onchange=()=>{st.hdr=hdr.checked;fillSel();paint()};qS.onchange=aS.onchange=xS.onchange=()=>{st.q=+qS.value;st.a=+aS.value;st.x=+xS.value;paint()};
  b.append(mp,hl,E('div','es-lbl','Vista previa'),pv,info);fillSel();paint();f.append(mbtn('Cancelar',()=>done(null)),go)},{wide:true}).then(r=>r?{D:[{name:fname,cards:r.cards}],rep:{kind:'text',errors:r.errs,warn:[],bad:r.errs.length,decks:1,cards:r.cards.length}}:null)}

/* --- Anki .apkg / .colpkg (anki2, anki21 y anki21b con zstd) --- */
const ldS=(u,g)=>window[g]?Promise.resolve(window[g]):new Promise((res,rej)=>{const s=document.createElement('script');s.src=u;s.async=true;s.onload=()=>window[g]?res(window[g]):rej(new Error(g));s.onerror=()=>{s.remove();rej(new Error('net'))};document.head.append(s)});
let SQLP=null;const SQLV='https://cdn.jsdelivr.net/npm/sql.js@1.10.2/dist/';
/* Librerías de Anki incluidas en el archivo (sin internet); si faltan, se usa la red como respaldo */
async function emb(id){const el=document.getElementById(id);if(!el||typeof DecompressionStream==='undefined')return null;const bin=Uint8Array.from(atob(el.textContent.trim()),c=>c.charCodeAt(0));return new Uint8Array(await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())}
async function ldE(id,g){if(window[g])return window[g];const u=await emb(id);if(!u)return null;const url=URL.createObjectURL(new Blob([u],{type:'text/javascript'}));try{return await ldS(url,g)}catch(e){return null}finally{URL.revokeObjectURL(url)}}
async function ankiLibs(){const JZ=(await ldE('lib-jszip','JSZip'))||await ldS('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js','JSZip');
 let wb=null;if(!SQLP){if(await ldE('lib-sql','initSqlJs')){try{wb=await emb('lib-wasm')}catch(e){}}else await ldS(SQLV+'sql-wasm.js','initSqlJs');SQLP=initSqlJs(wb?{wasmBinary:wb.buffer}:{locateFile:f=>SQLV+f}).catch(e=>{SQLP=null;throw e})}return[JZ,await SQLP]}
function pbMedia(u){const out=[],td=new TextDecoder();let p=0,idx=0;const vr=()=>{let r=0,m=1,b;do{b=u[p++];r+=(b&127)*m;m*=128}while(b&128&&p<u.length);return r};
 while(p<u.length){const tg=vr();if(tg>>>3===1&&(tg&7)===2){const L=vr(),end=p+L;let name='',lz=null;while(p<end){const t=vr(),f=t>>>3,w=t&7;if(w===2){const l=vr();if(f===1)name=td.decode(u.subarray(p,p+l));p+=l}else if(w===0){const v=vr();if(f===255)lz=v}else if(w===5)p+=4;else if(w===1)p+=8;else{p=end}}p=end;out.push([String(lz!=null?lz:idx),name]);idx++}else break}return out}
async function parseApkg(file,prog,rep){rep=rep||{};Object.assign(rep,{kind:'anki',errors:rep.errors||[],warn:rep.warn||[],bad:0,cloze:0,reversed:0,images:0,imgMissing:new Set(),audio:0,audioMissing:new Set(),audioBig:0,empty:0,tags:0,format:'',decks:0,cards:0});
 const[JZ,SQL]=await ankiLibs();const z=await JZ.loadAsync(file);
 const isZ=u=>u&&u.length>3&&u[0]===0x28&&u[1]===0xB5&&u[2]===0x2F&&u[3]===0xFD;let FZ=null;const unz=async u=>{if(!isZ(u))return u;if(!FZ)FZ=(await ldE('lib-fzstd','fzstd'))||await ldS('https://cdn.jsdelivr.net/npm/fzstd@0.1.1/umd/index.js','fzstd');return FZ.decompress(u)};
 const cf=z.file('collection.anki21b')||z.file('collection.anki21')||z.file('collection.anki2');if(!cf)throw new Error('nocol');rep.format=cf.name;
 const db=new SQL.Database(await unz(await cf.async('uint8array')));const q=sql=>{try{const r=db.exec(sql);return r[0]?r[0].values:[]}catch(e){return[]}};
 try{
 /* un paquete «compatible» antiguo solo trae una nota de aviso: la colección real está en anki21b */
 if(cf.name==='collection.anki2'&&q('select flds from notes limit 5').some(r=>/Please update to the latest Anki/i.test(String(r[0]))))throw new Error('anki-legacy');
 const dn=new Map(),tn=new Map();const dt=q('select id,name from decks');
 if(dt.length){for(const[id,n]of dt)dn.set(String(id),String(n).split('\x1f'));for(const[id,c]of q('select ntid,count(*) from templates group by ntid'))tn.set(String(id),c)}
 else{const r=q('select decks,models from col');if(r[0]){try{const o=JSON.parse(r[0][0]);for(const k in o)dn.set(String(k),String(o[k].name).split('::'))}catch(e){}try{const o=JSON.parse(r[0][1]);for(const k in o)tn.set(String(k),o[k].type===1?-1:(o[k].tmpls||[]).length)}catch(e){}}}
 const mm=new Map(),mf=z.file('media');if(mf){const u=await unz(await mf.async('uint8array'));let L=null;try{const t=new TextDecoder().decode(u).trim();if(t[0]==='{')L=Object.entries(JSON.parse(t))}catch(e){}if(!L)L=pbMedia(u);for(const[k,n]of L)mm.set(n,k)}
 const MC=new Map(),AC=new Map(),rdU=bl=>new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.onerror=()=>r('');fr.readAsDataURL(bl)});
 const getM=async name=>{if(MC.has(name))return MC.get(name);let url='';const k=mm.get(name),f=k!=null&&z.file(k);if(f){try{const u=await unz(await f.async('uint8array')),ext=(name.split('.').pop()||'').toLowerCase(),mt={jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',gif:'image/gif',webp:'image/webp',svg:'image/svg+xml',bmp:'image/bmp',avif:'image/avif'}[ext];
   if(mt){const bl=new Blob([u],{type:mt});url=/jpeg|png|webp|bmp/.test(mt)?await imgFromFile(bl,MAXIMG).catch(()=>''):'';if(!url)url=await rdU(bl)}}catch(e){}}MC.set(name,url);return url};
 const getA=async name=>{if(AC.has(name))return AC.get(name);let url='';const k=mm.get(name),f=k!=null&&z.file(k);if(!f){rep.audioMissing.add(name);AC.set(name,'');return''}try{const u=await unz(await f.async('uint8array')),ext=(name.split('.').pop()||'').toLowerCase(),mt={mp3:'audio/mpeg',ogg:'audio/ogg',oga:'audio/ogg',wav:'audio/wav',m4a:'audio/mp4',aac:'audio/aac',flac:'audio/flac',opus:'audio/ogg',webm:'audio/webm'}[ext];
   if(!mt){rep.audioMissing.add(name+' (formato no compatible)')}else if(u.length>6e6){rep.audioBig++}else{url=await rdU(new Blob([u],{type:mt}));if(!/^data:audio\//.test(url))url=''}}catch(e){}AC.set(name,url);return url};
 const fix=async h=>{const M=new Map();for(const m of String(h).matchAll(/<img[^>]*?src\s*=\s*["']?([^"'>]+)/gi)){let n=m[1];try{n=decodeURIComponent(n)}catch(e){}if(!/^data:/i.test(n)){const u=await getM(n);if(u){M.set(n,u);M.set(m[1],u);rep.images++}else rep.imgMissing.add(n)}}return cleanHtml(h,M)};
 const sounds=async h=>{const names=[];const t=String(h).replace(/\[sound:([^\]]+)\]/g,(m,n)=>{names.push(n.trim());return''});let u='';for(const n of names){const x=await getA(n);if(x&&!u){u=x;rep.audio++}}return{h:t,u,n:names.length}};
 const notes=new Map();for(const[id,mid,fl,tg]of q('select id,mid,flds,tags from notes'))notes.set(String(id),{mid:String(mid),f:String(fl).split('\x1f'),tags:String(tg||'').trim()});
 for(const n of notes.values())if(n.tags)rep.tags++;
 const cards=q('select nid,did,ord,odid from cards order by did,type=0,due,ord'),out=new Map();let i=0;
 for(const[nid,did0,ord,odid]of cards){if(++i%150===0){prog&&prog(i,cards.length);await new Promise(r=>setTimeout(r))}
  const n=notes.get(String(nid));if(!n)continue;const did=String(odid&&+odid?odid:did0),path=(dn.get(did)||['Anki']).map(x=>x.trim()||'Sin nombre'),f=n.f;let qh,ah,cl=null,qu='',au='';
  const ci=f.findIndex(x=>/\{\{c\d+::/.test(x));
  if(ci>=0&&(tn.get(n.mid)===-1||!tn.has(n.mid)||dt.length>0)){const t=f[ci];if(!new RegExp('\\{\\{c'+(ord+1)+'::').test(t)){rep.empty++;continue}
   const xt=f.filter((x,j)=>j!==ci&&x.trim()).join('<br>');const sd=await sounds(t);qu=sd.u;cl={cz:await fix(sd.h),cn:ord+1,ex:htmlTxt(xt)}}
  else if(ord>0&&f.length>1){qh=f[1];ah=f[0]+(f.length>2?f.slice(2).filter(x=>x.trim()).map(x=>'<hr>'+x).join(''):'');rep.reversed++}
  else{qh=f[0]||'';ah=f.slice(1).filter(x=>x.trim()).join('<hr>')}
  const key=path.join('\x1f');if(!out.has(key))out.set(key,{name:path[path.length-1],path,cards:[]});
  if(cl){const c={t:'cloze',cz:cl.cz,cn:cl.cn,czh:1,ex:cl.ex};if(qu)c.qu=qu;deriveQA(c);if(!c.q){rep.empty++;continue}rep.cloze++;out.get(key).cards.push(c);continue}
  const s1=await sounds(qh),s2=await sounds(ah);qh=await fix(s1.h);ah=await fix(s2.h);const qt=htmlTxt(qh),at=htmlTxt(ah);if(!(qt||/<img/i.test(qh)||s1.u)||!(at||/<img/i.test(ah)||s2.u)){rep.empty++;continue}
  const c={q:qt,a:at,qh,ah};if(s1.u)c.qu=s1.u;if(s2.u)c.au=s2.u;out.get(key).cards.push(c)}
 const D=[...out.values()].filter(d=>d.cards.length);rep.decks=D.length;rep.cards=D.reduce((a,d)=>a+d.cards.length,0);return D}finally{db.close()}}

/* ---------- duplicados ---------- */
const dupTxt=c=>{let q=c.q||htmlTxt(c.qh||''),a=c.a||htmlTxt(c.ah||'');return[nrm(q),nrm(a)]};
const dupImg=c=>(c.qi?hsh(c.qi):'')+'/'+(c.ai?hsh(c.ai):'')+'/'+(c.qu?hsh(c.qu):'')+(c.t==='occ'?'/'+c.oi:'');
const tokS_=s=>new Set(s.split(' ').filter(w=>w.length>2));
const jac=(a,b)=>{if(!a.size&&!b.size)return 1;let i=0;for(const x of a)if(b.has(x))i++;return i/(a.size+b.size-i)};
function dupIndex(cards){const ex=new Map(),inv=new Map(),meta=new Map();const add=c=>{const[q,a]=dupTxt(c),k=q+'\u0001'+a+'\u0001'+dupImg(c),m={q,a,tq:tokS_(q),ta:tokS_(a),k};meta.set(c,m);if(!ex.has(k))ex.set(k,c);for(const w of m.tq){let l=inv.get(w);if(!l)inv.set(w,l=[]);if(l.length<60)l.push(c)}};for(const c of cards)add(c);
 /* devuelve {kind,card} | null; kind: exact | similar | sameq */
 const find=c=>{const[q,a]=dupTxt(c),k=q+'\u0001'+a+'\u0001'+dupImg(c),e=ex.get(k);if(e&&e!==c)return{kind:'exact',card:e};if(!q&&!a)return null;const tq=tokS_(q),ta=tokS_(a),cand=new Map();for(const w of tq)for(const x of inv.get(w)||[])if(x!==c)cand.set(x,(cand.get(x)||0)+1);
  let best=null,bs=0;for(const[x,n]of cand){const m=meta.get(x);if(n<1||(c.t==='occ'&&x.t==='occ'&&c.oi!==x.oi))continue;const jq=jac(tq,m.tq),ja=jac(ta,m.ta);if(m.q===q&&q){const sc=2;if(sc>bs){bs=sc;best={kind:'sameq',card:x}}}else if(jq>=.8&&ja>=.6){const sc=jq+ja;if(sc>bs){bs=sc;best={kind:'similar',card:x}}}}return best};
 return{add,find}}
const DUPL={exact:'Idéntica',similar:'Muy parecida',sameq:'Misma pregunta, otra respuesta'};
const cardView=c=>{const x=E('div');const q=E('b');q.textContent=(c.q||'(imagen)').slice(0,140);const a=E('span');a.textContent=(c.a||'(imagen)').slice(0,140);x.append(E('small',null,'Pregunta'),q,E('small',null,'Respuesta'),a);return x};
/* items: [{a,b,kind,choices:[[v,label]],def}] → devuelve lista de elecciones o null si se cancela */
function dupReview(items,title,lead){return modal(title,(b,f,done)=>{b.append(E('div','cd-meta',lead));const ch=items.map(i=>i.def);const list=E('div');
  items.forEach((it,n)=>{const r=E('div','dp-it'),bd=E('span','bd'+(it.kind==='exact'?' ex':''),DUPL[it.kind]);const cmp=E('div','cmp');const A=cardView(it.a),B=cardView(it.b);A.prepend(E('small',null,it.la));B.prepend(E('small',null,it.lb));cmp.append(A,B);const cs=E('div','ch');
   for(const[v,l]of it.choices){const x=E('button',null,l);x.type='button';x.setAttribute('aria-pressed',String(ch[n]===v));x.onclick=()=>{ch[n]=v;[...cs.children].forEach(y=>y.setAttribute('aria-pressed',String(y===x)))};cs.append(x)}r.append(bd,cmp,cs);list.append(r)});b.append(list);
  const bulk=E('div','es-row');bulk.style.cssText='gap:6px;flex-wrap:wrap;margin-bottom:8px';
  bulk.append(tbtn('check',it0(items,'exact'),()=>{items.forEach((it,n)=>{if(it.kind==='exact'){ch[n]=it.exactChoice;}});refresh()},'sm'));
  const refresh=()=>{[...list.children].forEach((r,n)=>[...r.querySelector('.ch').children].forEach((x,k)=>x.setAttribute('aria-pressed',String(items[n].choices[k][0]===ch[n]))))};
  b.prepend(bulk);f.append(mbtn('Cancelar importación',()=>done(null)),mbtn('Continuar',()=>done(ch),'pri'))},{wide:true})}
const it0=(items,k)=>'Aplicar a las idénticas ('+items.filter(i=>i.kind===k).length+')';
/* ---------- importación ---------- */
const repText=rep=>{if(!rep)return'';const L=[];const ln=(t,x)=>{if(x)L.push(t+x)};
 if(rep.kind==='anki'){L.push('Formato: '+rep.format);L.push('Se conservará: '+rep.cards+' tarjetas en '+rep.decks+' mazos (con la jerarquía de submazos), '+rep.images+' imágenes'+(rep.audio?', '+rep.audio+' audios':''));
  ln('Se convertirá: ',[rep.cloze&&rep.cloze+' cloze → tipo Cloze',rep.reversed&&rep.reversed+' tarjetas inversas → una tarjeta por cada dirección'].filter(Boolean).join(' · '));
  const no=[];no.push('el progreso de repaso de Anki (todas entran como nuevas)');if(rep.tags)no.push('las etiquetas de '+rep.tags+' notas');if(rep.empty)no.push(rep.empty+' tarjetas vacías u omitidas');if(rep.imgMissing&&rep.imgMissing.size)no.push(rep.imgMissing.size+' imágenes que faltan en el paquete ('+[...rep.imgMissing].slice(0,3).join(', ')+(rep.imgMissing.size>3?'…':'')+')');if(rep.audioMissing&&rep.audioMissing.size)no.push(rep.audioMissing.size+' audios no disponibles ('+[...rep.audioMissing].slice(0,3).join(', ')+(rep.audioMissing.size>3?'…':'')+')');if(rep.audioBig)no.push(rep.audioBig+' audios de más de 6 MB');L.push('No se importará: '+no.join('; '))}
 else{L.push('Se conservará: '+rep.cards+' tarjetas en '+rep.decks+(rep.decks===1?' mazo':' mazos')+(rep.withProg?' · '+rep.withProg+' con progreso de estudio':'')+(rep.media?' · '+rep.media+' archivos multimedia':''));if(rep.converted)L.push('Se convertirá: '+rep.converted+' tarjetas de tipo desconocido → básica');
  if(rep.bad)L.push('No se importará: '+rep.bad+' tarjetas/filas con errores');if(rep.logN)L.push('Historial incluido: '+rep.logN+' repasos');if(rep.noProg)L.push('Este archivo se exportó sin avance: todas las tarjetas entran como nuevas')}
 if(rep.errors&&rep.errors.length)L.push('Errores: '+rep.errors.slice(0,8).join(' · ')+(rep.errors.length>8?' …(+'+(rep.errors.length-8)+')':''));if(rep.warn&&rep.warn.length)L.push('Avisos: '+rep.warn.slice(0,6).join(' · ')+(rep.warn.length>6?' …(+'+(rep.warn.length-6)+')':''));return L.join('\n')};
const normIn=c=>{const o={id:c.id||uid('c'),q:c.q||'',a:c.a||'',qi:c.qi||'',ai:c.ai||'',box:+c.box||0,due:+c.due||0,seen:+c.seen||0,ok:+c.ok||0,S:c.S,D:c.D,lr:c.lr,lrn:+c.lrn||0,...extra(c)};if(c.qh)o.qh=c.qh;if(c.ah)o.ah=c.ah;for(const k of TYK.concat(['qu','au']))if(c[k]!==undefined&&c[k]!==null&&c[k]!=='')o[k]=c[k];if(o.t&&o.t!=='basic'&&o.t!=='rev'){delete o.qh;delete o.ah}return o};
const modalErr=(t,m)=>modal(t,(b,f,done)=>{const e=E('div','im-rep');e.textContent=m;b.append(e);f.append(mbtn('Entendido',()=>done(1),'pri'))});
async function importFlow(target){
 const v=await sheet(target?'Importar en «'+target.name+'»':'Importar tarjetas',[{icon:'up',label:'Elegir archivo',sub:'ZIP o comprimido (se abre solo), Anki (.apkg / .colpkg con submazos), CSV, TSV, TXT, JSON, Quizlet',v:'file'},{icon:'edit',label:'Pegar texto',sub:'Una tarjeta por línea: pregunta ; respuesta',v:'paste'}]);if(!v)return;
 let text='',fname='Importado',D=null,rep=null,jlog=[];
 if(v==='file'){let fl=await pickFile('.zip,.gz,.apkg,.colpkg,.csv,.tsv,.txt,.json,text/*,application/json,application/zip,application/gzip,application/octet-stream');if(!fl)return;
  let un=null;try{T('Abriendo archivo…');un=await unpackAny(fl)}catch(e){console.error(e);await modalErr('No se pudo descomprimir',String(e&&e.message)==='nodec'?'Este dispositivo no puede abrir archivos comprimidos. Actualiza el navegador o importa el .json sin comprimir.':String(e&&e.message)==='empty'?'El archivo comprimido no contiene mazos ni tarjetas que se puedan importar (se buscaron .json, .csv, .tsv, .txt y .apkg).':'El archivo comprimido está dañado o no se puede leer. No se modificó nada en tus mazos.');return}
  if(un.file)fl=un.file;fname=(un.name||fl.name).replace(/\.[^.]+$/,'')||fname;
  let isPk=/\.(apkg|colpkg)$/i.test(fl.name);if(!isPk){try{const h4=new Uint8Array(await fl.slice(0,4).arrayBuffer());isPk=h4[0]===0x50&&h4[1]===0x4B&&h4[2]===3&&h4[3]===4}catch(e){}}
  if(un.text!=null){text=un.text}
  else if(isPk){T('Leyendo paquete de Anki…');rep={};try{D=await parseApkg(fl,(a,b)=>T('Procesando '+a+' / '+b+' tarjetas…'),rep)}catch(e){const m=String(e&&e.message);await modalErr('No se pudo importar el paquete',m==='anki-legacy'?'Este paquete se exportó con la opción «compatible con versiones antiguas» y solo contiene una nota de aviso. Vuelve a exportarlo desde Anki sin esa opción (formato .apkg/.colpkg actual).':(m==='net'||/initSqlJs|JSZip|fzstd|wasm|fetch/i.test(m))?'No se pudo cargar el lector de paquetes (las librerías incluidas no están disponibles y no hay conexión). Conéctate e inténtalo de nuevo.':'El archivo no parece un paquete de Anki válido o está dañado.');return}}
  else{try{text=await fl.text();if(text.slice(0,4000).indexOf('\u0000')>=0)text=''}catch(e){T('No se pudo leer el archivo');return}}}
 else{const t=await promptM('Pegar tarjetas','',{multi:true,rows:9,ph:'¿Qué es la mitocondria? ; Orgánulo que produce ATP\nTérmino 2 ; Definición 2',hint:'Separa pregunta y respuesta con ; coma, tabulador o «::».',ok:'Continuar'});if(t==null)return;text=t}
 if(!D){const t=text.replace(/^﻿/,'').trim();
  if(/^[\[{]/.test(t)){let j=null;try{j=JSON.parse(t)}catch(e){await modalErr('JSON no válido','El archivo no es un JSON válido ('+e.message+'). No se modificó nada en tus mazos.');return}
   try{const r=validateJSON(j,fname);D=r.D;rep=r.rep;jlog=r.log}catch(e){await modalErr('JSON no reconocido',e.message+'. No se modificó nada en tus mazos.');return}}
  else{const w=await tableWizard(text,fname);if(!w)return;if(w.err){await modalErr('No se encontraron tarjetas',w.err);return}D=w.D;rep=w.rep}}
 D=D.filter(d=>d.cards.length||d.path);const hasPath=D.some(d=>d.path);
 if(!D.length){await modalErr('No se encontraron tarjetas',(rep&&rep.errors&&rep.errors.length?'Errores:\n'+rep.errors.slice(0,10).join('\n')+'\n\n':'')+'Usa dos columnas (pregunta y respuesta) separadas por coma, punto y coma o tabulador, o un JSON exportado desde InfiNote.');return}
 const n=D.reduce((a,d)=>a+d.cards.length,0);
 /* resumen previo: qué se conserva, qué se convierte y qué no se importa */
 const go=await modal('Importar '+n+' tarjetas',(b,f,done)=>{const rp=E('div','im-rep');rp.textContent=repText(rep);b.append(rp);const pv=E('div','cd-list');for(const c of D[0].cards.slice(0,3)){const it=E('div','cd-item');it.innerHTML='<div class="tx"><b></b><span></span></div>';it.querySelector('b').textContent=(c.t&&c.t!=='basic'?'['+(TYPES[c.t]?TYPES[c.t].label:c.t)+'] ':'')+(c.q||'(imagen)');it.querySelector('span').textContent=c.a||'(imagen)';pv.append(it)}b.append(E('div','es-lbl','Vista previa'),pv);if(n>3)b.append(E('div',null,'… y '+(n-3)+' más'));
  if(hasPath){const tr=E('div','cd-meta');tr.style.cssText='white-space:pre-wrap;margin-top:8px;max-height:24vh;overflow:auto';tr.textContent=D.map(d=>'  '.repeat(Math.max(0,d.path.length-1))+'▸ '+d.path[d.path.length-1]+' ('+d.cards.length+')').join('\n');b.append(E('div','es-lbl',D.length+(D.length===1?' mazo':' mazos/submazos')+(target?' · se crearán dentro de «'+target.name+'»':'')),tr)}
  let nameI=null;if(!target&&!hasPath){nameI=E('input');nameI.type='text';nameI.value=D.length===1?D[0].name:'';nameI.placeholder='Nombre del mazo';if(D.length===1){b.append(E('div','es-lbl','Nombre del mazo'));b.append(nameI)}else b.append(E('div',null,D.length+' mazos: '+D.map(d=>d.name).join(', ')))}
  b.append(E('div','cd-meta','No se sobrescribe nada: las tarjetas se añaden a mazos nuevos o a los existentes con el mismo nombre.'));
  f.append(mbtn('Cancelar',()=>done(null)),mbtn('Importar',()=>done({name:nameI?nameI.value:''}),'pri'))},{wide:true});
 if(!go)return;
 /* destinos y detección de duplicados (contra el mazo destino y dentro del propio archivo) */
 const findNode=parts=>{let p=target?target.id:undefined,node=target||null;for(const nm0 of parts){const nm=String(nm0).slice(0,80);node=CARDS.decks.find(x=>(x.parent||undefined)===p&&x.name===nm);if(!node)return null;p=node.id}return node};
 const plan=D.map(d=>{const parts=hasPath||target?(d.path||[d.name]):null;let node=null;if(target&&!hasPath)node=target;else if(parts)node=findNode(parts);return{d,parts,node}});
 const items=[];const batchIdx=new Map();
 for(const pl of plan){const idx=dupIndex(pl.node?allC(pl.node):[]);pl.map=new Map();pl.cards=[];for(const c of pl.d.cards){const hit=idx.find(c);let h=hit,inBatch=false;if(!h){const b=batchIdx.get(pl)||(batchIdx.set(pl,dupIndex([])),batchIdx.get(pl));h=b.find(c);if(h)inBatch=true}
   const nc=normIn(c);pl.cards.push(nc);if(h){const exact=h.kind==='exact';items.push({a:inBatch?h.card:h.card,b:nc,kind:h.kind,la:inBatch?'Ya en este archivo':'Ya en tu mazo',lb:'Nueva',pl,nc,ex:h.card,inBatch,def:exact?'skip':'keep',exactChoice:'skip',choices:[['keep','Conservar ambas'],['skip','Descartar la nueva'],...(inBatch?[]:[['merge','Fusionar (la existente adopta el texto nuevo y conserva su progreso)']])]})}
   (batchIdx.get(pl)||(batchIdx.set(pl,dupIndex([])),batchIdx.get(pl))).add(nc)}}
 let ch=null;if(items.length){ch=await dupReview(items,items.length+' posibles duplicados','Revisa cada caso. Nada se elimina sin tu decisión. Por defecto se descartan las idénticas y se conservan las parecidas.');if(!ch)return}
 const dropped=new Set(),merged=new Map();items.forEach((it,i)=>{const c=ch?ch[i]:it.def;if(c==='skip')dropped.add(it.nc);else if(c==='merge'){if(it.inBatch)dropped.add(it.nc);else{merged.set(it.ex,it.nc);dropped.add(it.nc)}}});
 /* escritura con marcha atrás si algo falla */
 const snapD=CARDS.decks.slice(),snapL=new Map(CARDS.decks.map(d=>[d,d.cards.length])),snapLog=(CARDS.log||[]).length;
 try{
  const ensure=parts=>{let p=target?target.id:undefined,node=target||null;for(const nm0 of parts){const nm=String(nm0).slice(0,80);node=CARDS.decks.find(x=>(x.parent||undefined)===p&&x.name===nm);if(!node){node={id:uid('d'),name:nm,cards:[],t:Date.now()};if(p)node.parent=p;CARDS.decks.push(node)}p=node.id}return node};
  const have=new Set(CARDS.decks.flatMap(d=>d.cards.map(c=>c.id)));let add=0,skip=0,mg=0,last=null;
  for(const[ex,nc]of merged){
   /* lo que la tarjeta nueva no trae (imágenes, audio) se conserva de la existente */
   for(const[h,t]of[['qh','q'],['ah','a']]){const im=String(ex[h]||'').match(/<img[^>]*>/gi);if(im&&!/<img/i.test(nc[h]||''))nc[h]=(nc[h]||escH(nc[t]))+'<br>'+im.join('')}
   for(const k of['q','a','qh','ah','qi','ai','qu','au'].concat(TYK)){if(['qi','ai','qu','au'].includes(k)&&!nc[k])continue;if(nc[k]!==undefined)ex[k]=nc[k];else delete ex[k]}mg++}
  for(const pl of plan){let node;if(hasPath||target&&hasPath)node=ensure(pl.parts);else if(target)node=target;else{const nm=((D.length===1&&go.name.trim())||pl.d.name||'Mazo').slice(0,80);node={id:uid('d'),name:nm,cards:[],t:Date.now()};CARDS.decks.push(node)}last=node;
   if(node!==target){if(pl.d.cover&&!node.cover)node.cover=pl.d.cover;if(pl.d.color&&!node.color)node.color=pl.d.color;if(pl.d.open&&node.open===undefined)node.open=1}
   for(const nc of pl.cards){if(dropped.has(nc)){skip++;continue}if(have.has(nc.id))nc.id=uid('c');have.add(nc.id);node.cards.push(nc);add++}}
  if(jlog.length){const byId=new Set(CARDS.decks.flatMap(d=>d.cards.map(c=>c.id))),seen=new Set((CARDS.log||[]).map(l=>l[0]+'|'+l[1]));CARDS.log=CARDS.log||[];let k=0;for(const l of jlog)if(byId.has(l[1])&&!seen.has(l[0]+'|'+l[1])){CARDS.log.push(l);k++}if(k){CARDS.log.sort((a,b)=>a[0]-b[0]);SV.logFrom=0}}
  saveCards();T(add+' tarjetas importadas'+(mg?' · '+mg+' fusionadas':'')+(skip?' · '+skip+' descartadas':''));
  if(target)screenEdit(target);else if(!hasPath&&D.length===1&&last)screenEdit(last);else screenDecks()
 }catch(e){console.error(e);CARDS.decks=snapD;for(const[d,l]of snapL)d.cards.length=l;if(CARDS.log)CARDS.log.length=snapLog;T('La importación falló y se revirtió: tus mazos no cambiaron')}}
/* buscar duplicados dentro de un mazo (con decisión del usuario) */
async function dedupeDeck(d){const cs=allC(d),idx=dupIndex([]),items=[],seenPair=new Set(),owner=new Map();for(const x of subtree(d))for(const c of x.cards)owner.set(c,x);
 for(const c of cs){const h=idx.find(c);if(h){const k=[c.id,h.card.id].sort().join();if(!seenPair.has(k)){seenPair.add(k);items.push({a:h.card,b:c,kind:h.kind,la:'Primera',lb:'Segunda',def:'keep',exactChoice:'delB',choices:[['keep','Conservar ambas'],['merge','Fusionar (queda la de más progreso)'],['delB','Eliminar la segunda']]})}}idx.add(c)}
 if(!items.length){T('No se encontraron duplicados en «'+d.name+'»');return}
 const ch=await dupReview(items,items.length+' posibles duplicados en «'+d.name+'»','Elige qué hacer con cada pareja. No se elimina nada sin tu decisión.');if(!ch)return;let del=0;const rm=new Set();
 items.forEach((it,i)=>{if(ch[i]==='delB')rm.add(it.b);else if(ch[i]==='merge'){const pa=(it.a.seen||0)+(it.a.ok||0),pb=(it.b.seen||0)+(it.b.ok||0);rm.add(pb>pa?it.a:it.b)}});
 for(const x of subtree(d)){const n=x.cards.length;x.cards=x.cards.filter(c=>!rm.has(c));del+=n-x.cards.length}
 if(del){SV.gc=true;saveCards();T(del+' duplicadas eliminadas')}else T('No se eliminó ninguna tarjeta');screenEdit(d)}
/* --- exportar --- */
const csvCell=s=>'"'+String(s||'').replace(/"/g,'""')+'"';
const FMT_V=2;
const pathOf=(d,ids)=>{const p=[];for(let y=d,g=0;y&&g<60;g++){p.unshift(y.name);y=y.parent&&ids.has(y.parent)?findDeck(y.parent):null}return p};
/* copia completa y verificable: tarjetas, mazos, ajustes, FSRS, progreso, historial, multimedia y comprobación de integridad */
function buildJSON(decks,withProg=true){const ids=new Set(decks.map(x=>x.id)),probs=[];let img=0,aud=0,lost=0;
 const dk=decks.map(d=>({id:d.id,parent:d.parent&&ids.has(d.parent)?d.parent:undefined,name:d.name,path:pathOf(d,ids),cover:d.cover,color:d.color,open:d.open?1:undefined,cards:d.cards.map(c=>{const o={...c};if(!withProg)for(const k of PROGK)delete o[k];for(const k of IMGK)if(typeof o[k]==='string'){img+=(o[k].match(/data:image\//g)||[]).length;aud+=(o[k].match(/data:audio\//g)||[]).length;if(o[k].indexOf('lienzo-img:')>=0){lost++;o[k]=o[k].replace(/lienzo-img:[0-9a-z.]+/g,'')}}
  return o})}));
 if(lost)probs.push(lost+' campos con archivos multimedia que no se pudieron leer del almacenamiento (se exportaron sin ellos)');
 const cs=new Set(dk.flatMap(d=>d.cards.map(c=>c.id))),log=withProg?(CARDS.log||[]).filter(l=>cs.has(l[1])):[];
 const o={format:'lienzo-cards',v:FMT_V,exported:new Date().toISOString(),app:'Lienzo APK',fsrs:{w:FW.slice(),ret:CFG.ret,maxIv:CFG.maxIv,decay:FDEC},cfg:{goal:CARDS.goal||20,ret:CFG.ret},decks:dk,log,prog:!!withProg,integrity:integrityOf(dk)};
 return{o,probs,stats:{decks:dk.length,cards:cs.size,img,aud,log:log.length,covers:dk.filter(d=>d.cover).length}}}
/* ---- APKG: colección de Anki (esquema 11) + media, validada releyéndola ---- */
function sha1hex(str){const b=new TextEncoder().encode(str),l=b.length,n=((l+8)>>6)+1,w=new Uint32Array(n*16);for(let i=0;i<l;i++)w[i>>2]|=b[i]<<(24-(i&3)*8);w[l>>2]|=0x80<<(24-(l&3)*8);w[n*16-1]=l*8;let a=0x67452301,bb=0xEFCDAB89,c=0x98BADCFE,d=0x10325476,e=0xC3D2E1F0;const rl=(x,s)=>(x<<s)|(x>>>(32-s));
 for(let i=0;i<n*16;i+=16){const x=new Uint32Array(80);for(let j=0;j<16;j++)x[j]=w[i+j];for(let j=16;j<80;j++)x[j]=rl(x[j-3]^x[j-8]^x[j-14]^x[j-16],1);let A=a,B=bb,C=c,D=d,E_=e;for(let j=0;j<80;j++){const f=j<20?(B&C)|(~B&D):j<40?B^C^D:j<60?(B&C)|(B&D)|(C&D):B^C^D,k=j<20?0x5A827999:j<40?0x6ED9EBA1:j<60?0x8F1BBCDC:0xCA62C1D6,t=(rl(A,5)+f+E_+k+x[j])|0;E_=D;D=C;C=rl(B,30);B=A;A=t}a=(a+A)|0;bb=(bb+B)|0;c=(c+C)|0;d=(d+D)|0;e=(e+E_)|0}
 return[a,bb,c,d,e].map(v=>(v>>>0).toString(16).padStart(8,'0')).join('')}
const ankiGuid=()=>{const ch='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!#$%&()*+,-./:;<=>?@[]^_`{|}~';let n=BigInt('0x'+[...crypto.getRandomValues(new Uint8Array(8))].map(b=>b.toString(16).padStart(2,'0')).join('')),s='';do{s=ch[Number(n%91n)]+s;n/=91n}while(n>0n);return s};
const stripTags=h=>String(h||'').replace(/<[^>]*>/g,'').replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
async function buildApkg(decks){const[JZ,SQL]=await ankiLibs(),rep={cards:0,notes:0,decks:0,media:0,converted:{},lost:[],problems:[]};
 const now=Math.floor(Date.now()/1000),base=Date.now(),mid={basic:1700000000001,rev:1700000000002,cloze:1700000000003,type:1700000000004},did0=base;
 const CSS='.card{font-family:arial;font-size:20px;text-align:center;color:black;background-color:white;}.cloze{font-weight:bold;color:blue;}';
 const fld=(n,o)=>({name:n,media:[],sticky:false,rtl:false,ord:o,font:'Arial',size:20});
 const mod=(id,name,type,flds,tm,req)=>({id,name,type,mod:now,usn:-1,sortf:0,did:1,tags:[],vers:[],css:CSS,latexPre:'\\documentclass[12pt]{article}\n\\special{papersize=3in,5in}\n\\usepackage[utf8]{inputenc}\n\\usepackage{amssymb,amsmath}\n\\pagestyle{empty}\n\\setlength{\\parindent}{0in}\n\\begin{document}\n',latexPost:'\\end{document}',req,flds:flds.map(fld),tmpls:tm.map((t,i)=>({name:t[0],qfmt:t[1],afmt:t[2],bqfmt:'',bafmt:'',ord:i,did:null}))});
 const models={[mid.basic]:mod(mid.basic,'Basic (Lienzo)',0,['Front','Back'],[['Card 1','{{Front}}','{{FrontSide}}\n\n<hr id=answer>\n\n{{Back}}']],[[0,'any',[0]]]),
  [mid.rev]:mod(mid.rev,'Basic (and reversed card) (Lienzo)',0,['Front','Back'],[['Card 1','{{Front}}','{{FrontSide}}\n\n<hr id=answer>\n\n{{Back}}'],['Card 2','{{Back}}','{{FrontSide}}\n\n<hr id=answer>\n\n{{Front}}']],[[0,'any',[0]],[1,'any',[1]]]),
  [mid.cloze]:mod(mid.cloze,'Cloze (Lienzo)',1,['Text','Back Extra'],[['Cloze','{{cloze:Text}}','{{cloze:Text}}<br>\n{{Back Extra}}']],[[0,'any',[0]]]),
  [mid.type]:mod(mid.type,'Basic (type in the answer) (Lienzo)',0,['Front','Back'],[['Card 1','{{Front}}\n\n{{type:Back}}','{{Front}}\n\n<hr id=answer>\n\n{{type:Back}}']],[[0,'any',[0]]])};
 /* mazos con jerarquía «A::B» */
 const ids=new Set(decks.map(x=>x.id)),dMap={},dIds=new Map();let dn=0;const ensureD=name=>{if(dIds.has(name))return dIds.get(name);const parts=name.split('::');for(let i=1;i<parts.length;i++)ensureD(parts.slice(0,i).join('::'));const id=did0+(++dn);dIds.set(name,id);dMap[id]={id,name,mod:now,usn:-1,desc:'',dyn:0,conf:1,collapsed:false,lrnToday:[0,0],newToday:[0,0],revToday:[0,0],timeToday:[0,0],extendNew:10,extendRev:50};return id};
 dMap[1]={id:1,name:'Default',mod:now,usn:-1,desc:'',dyn:0,conf:1,collapsed:false,lrnToday:[0,0],newToday:[0,0],revToday:[0,0],timeToday:[0,0],extendNew:10,extendRev:50};
 /* multimedia: data: → archivos numerados */
 const media=new Map();const mt2e={'image/jpeg':'jpg','image/png':'png','image/gif':'gif','image/webp':'webp','image/svg+xml':'svg','image/bmp':'bmp','audio/mpeg':'mp3','audio/ogg':'ogg','audio/wav':'wav','audio/mp4':'m4a','audio/aac':'aac','audio/flac':'flac','audio/webm':'webm'};
 const addMedia=u=>{if(media.has(u))return media.get(u).name;const m=/^data:([a-z0-9.+\/-]+);base64,(.+)$/i.exec(u);if(!m)return null;const ext=mt2e[m[1].toLowerCase()]||'bin',name='lienzo-'+sha1hex(u).slice(0,12)+'.'+ext;media.set(u,{name,mime:m[1],b64:m[2]});return name};
 const html=c=>{const rep_=h=>String(h).replace(/(<img[^>]*?src\s*=\s*["'])(data:[^"']+)(["'])/gi,(m,a,u,z)=>{const n=addMedia(u);return n?a+n+z:m});return rep_};
 const hx=html();const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>');
 const imgTag=u=>{const n=u&&addMedia(u);return n?'<img src="'+n+'">':''};const sndTag=u=>{const n=u&&addMedia(u);return n?'[sound:'+n+']':''};
 const note=(model,fields,deckId,ords)=>({model,fields,deckId,ords});const notes=[],grp=new Map();
 const conv=(t,why)=>{rep.converted[t]=(rep.converted[t]||0)+1;if(why&&!rep.lost.includes(why))rep.lost.push(why)};
 const toCloze=(h,n)=>String(h||'').replace(/\{\{c(\d+)::/g,(m)=>'{{c'+(n||1)+'::');
 for(const d of decks){const name=pathOf(d,ids).join('::').replace(/[\x1f]/g,'');const did=ensureD(name);
  for(const c of d.cards){const t=c.t||'basic',mn=c.mn?'<br><br>'+esc(c.mn):'',ex=(c.ex?'<br><br>'+esc(c.ex):'')+mn;let n=null;
   const F=c.qh||esc(c.q),B=(c.ah||esc(c.a))+mn;
   if(t==='basic')n=note('basic',[hx(F)+imgTag(c.qi)+sndTag(c.qu),hx(B)+imgTag(c.ai)+sndTag(c.au)],did,[0]);
   else if(t==='rev')n=note('rev',[hx(F)+imgTag(c.qi),hx(B)+imgTag(c.ai)],did,[0,1]);
   else if(t==='type'){n=note('type',[esc(c.q)+imgTag(c.qi),esc(String(c.a).split('|')[0])],did,[0]);if(String(c.a).includes('|'))conv('type','respuestas alternativas (|) de «Escritura»')}
   else if(t==='cloze'){const key=c.grp||c.id;if(c.grp&&grp.has(key)){const g=grp.get(key);g.ords.push((c.cn||1)-1);continue}const txt=c.cn==null?toCloze(c.cz,1):c.cz;n=note('cloze',[hx(txt),esc(c.ex||'')+mn],did,[c.cn==null?0:c.cn-1]);if(c.grp)grp.set(key,n)}
   else if(t==='fill'){const txt=esc(c.fl).replace(/\[\[([^\]]+)\]\]/g,(m,x)=>'{{c1::'+x.split('|')[0]+'}}');n=note('cloze',[txt,esc(c.ex||'')],did,[0]);conv('fill','alternativas [[a|b]] y escritura del hueco (en Anki se muestra/oculta)')}
   else if(t==='mcq'){const L=c.opts.map((o,i)=>'<br>'+String.fromCharCode(65+i)+') '+esc(o)).join('');n=note('basic',[esc(c.q)+imgTag(c.qi)+'<br>'+L,'<b>'+String.fromCharCode(65+c.ci)+') '+esc(c.opts[c.ci])+'</b>'+ex],did,[0]);conv('mcq','las opciones de «Opción múltiple» se muestran como lista (sin interacción)')}
   else if(t==='tf'){n=note('basic',[esc(c.q)+imgTag(c.qi)+'<br><i>(Verdadero o falso)</i>','<b>'+(c.tv?'Verdadero':'Falso')+'</b>'+ex],did,[0]);conv('tf','«Verdadero o falso» se convierte en pregunta con respuesta')}
   else if(t==='img'){n=note('basic',[esc(c.q)+'<br>'+imgTag(c.qi),esc(String(c.a).split('|')[0])+ex],did,[0]);conv('img','el marcador de «Imagen» no se exporta')}
   else if(t==='occ'){const im=await loadI(c.qi),cv=document.createElement('canvas');cv.width=im.naturalWidth;cv.height=im.naturalHeight;const g=cv.getContext('2d');g.drawImage(im,0,0);for(const r of c.occ){g.fillStyle=r.id===c.oi?'#f97316':'#475569';g.fillRect(r.x*cv.width,r.y*cv.height,r.w*cv.width,r.h*cv.height)}n=note('basic',[esc(c.q)+'<br>'+imgTag(cv.toDataURL('image/jpeg',.9)),esc(c.a)+'<br>'+imgTag(c.qi)+ex],did,[0]);conv('occ','«Oclusión de imagen» pasa a tarjeta básica (imagen tapada delante, completa detrás)')}
    else if(t==='aud'){n=note('basic',[esc(c.q)+'<br>'+sndTag(c.qu),esc(String(c.a).split('|')[0])+ex],did,[0]);conv('aud','«Audio» pasa a tarjeta básica con [sound:]')}
   else if(t==='match'){n=note('basic',[esc(c.q||'Relaciona')+'<br>'+shuf(c.pairs.map(p=>p[0])).map(x=>'• '+esc(x)).join('<br>')+'<br><br>'+shuf(c.pairs.map(p=>p[1])).map(x=>'○ '+esc(x)).join('<br>'),c.pairs.map(p=>esc(p[0])+' → '+esc(p[1])).join('<br>')+ex],did,[0]);conv('match','«Relacionar» pasa a lista con sus pares en el reverso')}
   else if(t==='order'){n=note('basic',[esc(c.q||'Ordena')+'<br>'+shuf(c.items).map(x=>'• '+esc(x)).join('<br>'),c.items.map((x,i)=>(i+1)+'. '+esc(x)).join('<br>')+ex],did,[0]);conv('order','«Ordenar» pasa a lista en el orden correcto en el reverso')}
   else{n=note('basic',[esc(c.q),esc(c.a)],did,[0])}
   if(n)notes.push(n)}}
 /* base de datos */
 const db=new SQL.Database();
 db.run('CREATE TABLE col (id integer primary key, crt integer not null, mod integer not null, scm integer not null, ver integer not null, dty integer not null, usn integer not null, ls integer not null, conf text not null, models text not null, decks text not null, dconf text not null, tags text not null);CREATE TABLE notes (id integer primary key, guid text not null, mid integer not null, mod integer not null, usn integer not null, tags text not null, flds text not null, sfld integer not null, csum integer not null, flags integer not null, data text not null);CREATE TABLE cards (id integer primary key, nid integer not null, did integer not null, ord integer not null, mod integer not null, usn integer not null, type integer not null, queue integer not null, due integer not null, ivl integer not null, factor integer not null, reps integer not null, lapses integer not null, left integer not null, odue integer not null, odid integer not null, flags integer not null, data text not null);CREATE TABLE revlog (id integer primary key, cid integer not null, usn integer not null, ease integer not null, ivl integer not null, lastIvl integer not null, factor integer not null, time integer not null, type integer not null);CREATE TABLE graves (usn integer not null, oid integer not null, type integer not null);CREATE INDEX ix_notes_usn on notes (usn);CREATE INDEX ix_cards_usn on cards (usn);CREATE INDEX ix_revlog_usn on revlog (usn);CREATE INDEX ix_cards_nid on cards (nid);CREATE INDEX ix_cards_sched on cards (did, queue, due);CREATE INDEX ix_revlog_cid on revlog (cid);CREATE INDEX ix_notes_csum on notes (csum);');
 const dconf={1:{id:1,mod:0,name:'Default',usn:0,maxTaken:60,autoplay:true,timer:0,replayq:true,new:{bury:true,delays:[1,10],initialFactor:2500,ints:[1,4,7],order:1,perDay:20},rev:{bury:true,ease4:1.3,ivlFct:1,maxIvl:36500,perDay:200,hardFactor:1.2},lapse:{delays:[10],leechAction:0,leechFails:8,minInt:1,mult:0}}};
 const conf={nextPos:1,estTimes:true,activeDecks:[1],sortType:'noteFld',timeLim:0,sortBackwards:false,addToCur:true,curDeck:1,newBury:true,newSpread:0,dueCounts:true,curModel:String(mid.basic),collapseTime:1200};
 db.run('INSERT INTO col VALUES (1,?,?,?,11,0,0,0,?,?,?,?,?)',[now-86400,base,base,JSON.stringify(conf),JSON.stringify(models),JSON.stringify(dMap),JSON.stringify(dconf),'{}']);
 let nid=base,cid=base*10,pos=0;const ins=db.prepare('INSERT INTO notes VALUES (?,?,?,?,?,?,?,?,?,?,?)'),insC=db.prepare('INSERT INTO cards VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)');
 for(const n of notes){nid++;const sf=stripTags(n.fields[0]),cs=parseInt(sha1hex(sf).slice(0,8),16);ins.run([nid,ankiGuid(),mid[n.model],now,-1,'',n.fields.join('\x1f'),sf,cs,0,'']);rep.notes++;
  for(const o of [...new Set(n.ords)].sort((a,b)=>a-b)){cid++;insC.run([cid,nid,n.deckId,o,now,-1,0,0,++pos,0,0,0,0,0,0,0,0,'']);rep.cards++}}
 ins.free();insC.free();
 const chk=db.exec('PRAGMA integrity_check')[0].values[0][0];if(chk!=='ok')rep.problems.push('La base de datos no pasó la comprobación de integridad: '+chk);
 const bytes=db.export();db.close();
 const z=new JZ();z.file('collection.anki2',bytes);const mj={};let i=0;for(const m of media.values()){z.file(String(i),Uint8Array.from(atob(m.b64),c=>c.charCodeAt(0)));mj[i]=m.name;i++}z.file('media',JSON.stringify(mj));rep.media=media.size;rep.decks=Object.keys(dMap).length-1;
 const blob=await z.generateAsync({type:'blob',compression:'DEFLATE'});
 /* validación: se vuelve a abrir el archivo generado y se comparan los totales */
 try{const z2=await JZ.loadAsync(blob),b2=await z2.file('collection.anki2').async('uint8array'),d2=new SQL.Database(b2);const nN=d2.exec('select count(*) from notes')[0].values[0][0],nC=d2.exec('select count(*) from cards')[0].values[0][0],ok=d2.exec('PRAGMA integrity_check')[0].values[0][0];d2.close();
  const mf=JSON.parse(await z2.file('media').async('string'));for(const k in mf)if(!z2.file(k))rep.problems.push('Falta el archivo multimedia '+mf[k]);
  if(nN!==rep.notes||nC!==rep.cards||ok!=='ok')rep.problems.push('La validación no coincide (notas '+nN+'/'+rep.notes+', tarjetas '+nC+'/'+rep.cards+')')}catch(e){rep.problems.push('No se pudo releer el archivo generado: '+e.message)}
 return{blob,rep}}

/* ===== v147: mazo completo comprimido (.zip) y apertura automática de cualquier archivo comprimido ===== */
const MIMEEXT={'image/jpeg':'jpg','image/jpg':'jpg','image/png':'png','image/webp':'webp','image/gif':'gif','image/svg+xml':'svg','audio/mpeg':'mp3','audio/mp3':'mp3','audio/ogg':'ogg','audio/wav':'wav','audio/webm':'webm','audio/mp4':'m4a','audio/aac':'aac'},EXTMIME={jpg:'image/jpeg',png:'image/png',webp:'image/webp',gif:'image/gif',svg:'image/svg+xml',mp3:'audio/mpeg',ogg:'audio/ogg',wav:'audio/wav',webm:'audio/webm',m4a:'audio/mp4',aac:'audio/aac'};
const PKMEDIA=/data:(?:image|audio)\/[a-z0-9.+-]+;base64,[A-Za-z0-9+\/=]+/g,PKTOK=/lienzo-zip:(media\/\d+\.[a-z0-9]+)/g;
const pkURL=b=>new Promise((r,j)=>{const f=new FileReader();f.onload=()=>r(f.result);f.onerror=()=>j(f.error);f.readAsDataURL(b)});
const b64u8=b=>{const t=atob(b),a=new Uint8Array(t.length);for(let i=0;i<t.length;i++)a[i]=t.charCodeAt(i);return a};
async function deflateRaw(u8){if(typeof CompressionStream==='undefined')return null;try{return new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer())}catch(e){return null}}
async function zipMakeD(files){const enc=new TextEncoder(),parts=[],cen=[];let off=0;
 for(const f of files){const nm=enc.encode(f.name),raw=f.data,crc=crc32(raw);let met=0,data=raw;
  if(!f.store){const z=await deflateRaw(raw);if(z&&z.length<raw.length*.95){met=8;data=z}}
  const h=new DataView(new ArrayBuffer(30)),c=new DataView(new ArrayBuffer(46));
  h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x800,true);h.setUint16(8,met,true);h.setUint16(12,33,true);h.setUint32(14,crc,true);h.setUint32(18,data.length,true);h.setUint32(22,raw.length,true);h.setUint16(26,nm.length,true);
  c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x800,true);c.setUint16(10,met,true);c.setUint16(14,33,true);c.setUint32(16,crc,true);c.setUint32(20,data.length,true);c.setUint32(24,raw.length,true);c.setUint16(28,nm.length,true);c.setUint32(42,off,true);
  parts.push(h.buffer,nm,data);cen.push(c.buffer,nm);off+=30+nm.length+data.length}
 const size=cen.reduce((a,b)=>a+b.byteLength,0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,size,true);e.setUint32(16,off,true);
 return new Blob([...parts,...cen,e.buffer],{type:'application/zip'})}
/* lee mazo.json de un zip y devuelve su texto con las imágenes/audios ya puestos en su sitio */
async function packText(z){const j=z.get('mazo.json');if(!j)return null;let s=await j.text(),mm={};
 try{const o=JSON.parse(s);if(o&&o.pack&&o.pack.media)mm=o.pack.media}catch(e){throw new Error('bad')}
 const ids=new Set();for(const m of s.matchAll(PKTOK))ids.add(m[1]);const mp=new Map();
 for(const id of ids){const b=z.get(id);if(!b)continue;const ext=id.split('.').pop(),mime=mm[id]||EXTMIME[ext]||'application/octet-stream';mp.set(id,await pkURL(new Blob([b],{type:mime})))}
 return s.replace(PKTOK,(m,id)=>mp.get(id)||'')}
async function buildPack(decks,withProg){const problems=[],{o,probs,stats}=buildJSON(decks,withProg),media={},files=[],seen=new Map();let nM=0;
 const d0=JSON.stringify(o.decks);
 const dt=d0.replace(PKMEDIA,m=>{let r=seen.get(m);if(!r){const h=m.indexOf(';base64,'),mime=m.slice(5,h),nmf='media/'+(nM++)+'.'+(MIMEEXT[mime]||'bin');r=nmf;seen.set(m,r);media[nmf]=mime;files.push({name:nmf,data:b64u8(m.slice(h+8)),store:true})}return'lienzo-zip:'+r});
 o.pack={v:1,prog:!!withProg,media};const head=JSON.stringify({...o,decks:null}),raw=d0.length+head.length;
 const man=head.replace('"decks":null',()=>'"decks":'+dt);
 files.unshift({name:'mazo.json',data:new TextEncoder().encode(man)});
 const blob=await zipMakeD(files);
 /* verificación: se abre de nuevo el archivo generado y se comprueba que coincida */
 try{const z=await zipRead(blob),t=await packText(z);if(!t)throw 0;const back=JSON.parse(t),chk=integrityOf(back.decks);
  if(chk.cards!==o.integrity.cards||chk.hash!==o.integrity.hash||chk.images!==o.integrity.images||chk.audio!==o.integrity.audio)problems.push('La verificación de integridad no coincide');
  if(back.decks.length!==o.decks.length)problems.push('La cantidad de mazos no coincide');
  if(back.decks.filter(d=>d.cover).length!==stats.covers)problems.push('No coinciden las portadas');
  if(back.decks.some((d,i)=>(d.parent||'')!==(o.decks[i].parent||'')||d.name!==o.decks[i].name))problems.push('La estructura de submazos no coincide')}catch(e){problems.push('No se pudo volver a abrir el archivo generado')}
 return{blob,problems,probs,stats,raw}}
/* abre cualquier archivo comprimido (zip o gzip) y devuelve lo que hay dentro: {text} o {file} */
async function unpackAny(fl){let h=new Uint8Array(await fl.slice(0,4).arrayBuffer());
 if(h[0]===0x1f&&h[1]===0x8b){if(typeof DecompressionStream==='undefined')throw new Error('nodec');
  const b=await new Response(fl.stream().pipeThrough(new DecompressionStream('gzip'))).blob(),nm=fl.name.replace(/\.gz$/i,'')||'archivo';return unpackAny(new File([b],nm))}
 const isZip=h[0]===0x50&&h[1]===0x4b&&h[2]===3&&h[3]===4;
 if(!isZip||/\.(apkg|colpkg)$/i.test(fl.name))return{file:fl,name:fl.name};
 if(typeof DecompressionStream==='undefined')throw new Error('nodec');
 const names=[];await zipRead(fl,n=>{names.push(n);return false});
 if(names.includes('mazo.json')){const z=await zipRead(fl,n=>n==='mazo.json'||n.startsWith('media/'));const t=await packText(z);if(t==null)throw new Error('bad');return{text:t,name:fl.name}}
 if(names.some(n=>/^collection\.anki2(1b?)?$/.test(n)))return{file:fl,name:fl.name};
 const ok=n=>!n.startsWith('media/')&&!/(^|\/)\./.test(n),pick=names.find(n=>ok(n)&&/\.json$/i.test(n))||names.find(n=>ok(n)&&/\.(csv|tsv|txt)$/i.test(n))||names.find(n=>ok(n)&&/\.(apkg|colpkg)$/i.test(n));
 if(!pick)throw new Error('empty');
 const z=await zipRead(fl,n=>n===pick),b=z.get(pick);if(!b)throw new Error('bad');
 const base=pick.split('/').pop();if(names.filter(n=>ok(n)&&/\.(json|csv|tsv|txt|apkg|colpkg)$/i.test(n)).length>1)T('El archivo traía varios; se importó «'+base+'»');
 return{file:new File([b],base,{type:b.type}),name:base}}
async function exportFlow(decks){
 const nm=decks.length===1?decks[0].name:'Mis-tarjetas',n=decks.reduce((a,d)=>a+d.cards.length,0);if(!n){T('No hay tarjetas para exportar');return}
 const v=await sheet('Exportar '+n+' tarjetas',[{icon:'down',label:'Mazo completo comprimido (.zip)',sub:'Mazo, submazos, tarjetas, portadas y colores. Pesa poco. Se vuelve a importar tal cual.',v:'zip'},{icon:'down',label:'JSON de InfiNote (sin comprimir)',sub:'La misma copia completa en un solo archivo de texto.',v:'json'},{icon:'down',label:'Anki (.apkg)',sub:'Paquete con mazos, imágenes y audio. Los tipos sin equivalente se convierten.',v:'apkg'},{icon:'down',label:'CSV (Excel / Google Sheets)',sub:'Dos columnas: Pregunta y Respuesta (solo texto)',v:'csv'},{icon:'down',label:'Anki / Quizlet (TSV)',sub:'Texto separado por tabuladores listo para importar',v:'tsv'}]);if(!v)return;
 let prog=true;
 if(v==='zip'||v==='json'){const nP=decks.reduce((a,d)=>a+d.cards.filter(c=>+c.seen>0).length,0),a=await sheet('¿Exportar también tu avance?',[{icon:'play',label:'Sí, con mi avance',sub:(nP?nP+' tarjetas ya estudiadas: ':'')+'repasos, fechas de próximo repaso, memoria FSRS e historial.',v:'p1'},{icon:'flip',label:'No, solo el contenido',sub:'Mazos y tarjetas como nuevos, sin ningún avance.',v:'p0'}]);if(!a)return;prog=a==='p1'}
 try{if(v==='zip'){T('Comprimiendo…');const r=await buildPack(decks,prog);
   if(r.problems.length){await modalErr('No se pudo generar un archivo fiable','La verificación del archivo falló, así que no se ofrece:\n• '+r.problems.join('\n• '));return}
   await download(r.blob,fileSafe(nm)+(prog?'':'-sin-avance')+'.zip');
   await modalErr(r.probs.length?'Exportado con avisos':'Exportación completa','Se exportaron '+r.stats.cards+' tarjetas en '+r.stats.decks+(r.stats.decks===1?' mazo':' mazos/submazos')+', '+r.stats.covers+' portadas, '+r.stats.img+' imágenes y '+r.stats.aud+' audios'+(prog?' y '+r.stats.log+' repasos del historial.':'. Sin avance: al importarlo las tarjetas entran como nuevas.')+'\nPeso: '+(r.blob.size/1048576).toFixed(1)+' MB comprimido (sin comprimir: '+(r.raw/1048576).toFixed(1)+' MB).'+(r.probs.length?'\n\nAvisos:\n• '+r.probs.join('\n• '):'\n\nVerificado: el archivo se abrió de nuevo y coincide.'))}
  else if(v==='json'){const{o,probs,stats}=buildJSON(decks,prog),s=JSON.stringify(o);
   /* se comprueba que el archivo se pueda volver a leer antes de ofrecerlo */
   const back=JSON.parse(s),chk=integrityOf(back.decks);if(chk.cards!==o.integrity.cards||chk.hash!==o.integrity.hash)probs.push('La verificación de integridad del archivo generado falló');
   await download(new Blob([s],{type:'application/json'}),fileSafe(nm)+'.json');
   await modalErr(probs.length?'Exportado con avisos':'Exportación completa','Se exportaron '+stats.cards+' tarjetas en '+stats.decks+' mazos, '+stats.img+' imágenes, '+stats.aud+' audios y '+stats.log+' repasos del historial.\nFormato v'+FMT_V+' con comprobación de integridad.'+(probs.length?'\n\nProblemas:\n• '+probs.join('\n• '):'\n\nVerificado: el archivo se releyó y coincide.'))}
  else if(v==='apkg'){T('Generando paquete de Anki…');const{blob,rep}=await buildApkg(decks);if(rep.problems.length){await modalErr('No se pudo generar un .apkg fiable','La validación del archivo falló, así que no se ofrece:\n• '+rep.problems.join('\n• '));return}
   await download(blob,fileSafe(nm)+'.apkg');const cv=Object.entries(rep.converted).map(([k,x])=>x+' × '+(TYPES[k]?TYPES[k].label:k)).join(', ');
   await modalErr('Paquete de Anki generado','Se incluyeron '+rep.cards+' tarjetas ('+rep.notes+' notas) en '+rep.decks+' mazos y '+rep.media+' archivos multimedia.\nEl archivo se validó releyéndolo (base de datos íntegra y totales coincidentes).\n\nNo se exporta: el progreso de repaso (las tarjetas entran como nuevas).'+(cv?'\nConvertidas a tarjeta básica o cloze: '+cv+'.':'')+(rep.lost.length?'\nSe pierde: '+rep.lost.join('; ')+'.':'')+'\n\nNota: la compatibilidad se comprobó leyendo el archivo con el lector de InfiNote; ábrelo/impórtalo en Anki para confirmarlo en tu versión.')}
  else if(v==='csv'){let s='\uFEFFPregunta,Respuesta\r\n';for(const d of decks)for(const c of d.cards)s+=csvCell(c.q)+','+csvCell(c.a)+'\r\n';await download(new Blob([s],{type:'text/csv;charset=utf-8'}),fileSafe(nm)+'.csv')}
  else{let s='#separator:tab\n#html:true\n';const h=x=>String(x||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\t/g,' ').replace(/\r?\n/g,'<br>');for(const d of decks)for(const c of d.cards)s+=((c.t&&c.t!=='basic'&&c.t!=='rev'?h(c.q):c.qh)||h(c.q)).replace(/[\t\r\n]/g,' ')+'\t'+((c.t&&c.t!=='basic'&&c.t!=='rev'?h(c.a):c.ah)||h(c.a)).replace(/[\t\r\n]/g,' ')+'\n';await download(new Blob([s],{type:'text/plain;charset=utf-8'}),fileSafe(nm)+'.txt')}
  if((v==='csv'||v==='tsv')&&decks.some(d=>d.cards.some(c=>c.qi||c.ai||c.qu||(c.t&&c.t!=='basic'&&c.t!=='rev'))))T('CSV/TSV: solo texto; los tipos especiales se exportan como pregunta/respuesta y no incluyen imágenes ni audio')}catch(e){console.error(e);T('No se pudo exportar: '+(e&&e.message||'error'))}}


/* ======================= Tipos de tarjeta (11) =======================
   t: basic | rev | mcq | tf | fill | cloze | img | aud | type | match | order   (sin «t» = básica: compatibilidad total)
   Los tipos con evaluación (mcq, tf, fill, img, aud, type, match, order) comprueban la respuesta y limitan las calificaciones:
   incorrecta → solo «Otra vez»; casi correcta → «Otra vez» o «Difícil»; correcta → «Difícil», «Bien» o «Fácil». FSRS no cambia. */
const TL=[['basic','Básica'],['cloze','Cloze'],['rev','Inversa'],['occ','Oclusión de imagen'],['mcq','Opción múltiple'],['tf','Verdadero o falso'],['fill','Completar espacios'],['img','Imagen'],['aud','Audio'],['type','Escritura'],['match','Relacionar'],['order','Ordenar']];
const NEWT=['basic','cloze','rev','occ'];
const TYK=['t','opts','ci','tv','ex','fl','cz','cn','grp','pairs','items','pt','czh','occ','oi','mn'];       /* campos propios de los tipos (se exportan/importan) */
const nrm=s=>String(s==null?'':s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^\p{L}\p{N}\s]/gu,' ').replace(/\s+/g,' ').trim();
const lev=(a,b)=>{const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=Array.from({length:n+1},(_,j)=>j);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]};
/* 'ok' | 'near' | 'no' (null si está vacío). Alternativas válidas separadas con «|» */
const judge=(ans,exp)=>{const A=nrm(ans);if(!A)return null;const al=String(exp).split('|').map(nrm).filter(Boolean);if(al.includes(A))return'ok';let m=9;for(const x of al)m=Math.min(m,lev(A,x));return m===1&&A.length>=5?'near':'no'};
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const cIdx=h=>[...new Set([...String(h||'').matchAll(/\{\{c(\d+)::/g)].map(m=>+m[1]))].sort((a,b)=>a-b);
const clozeR=(h,n,show)=>String(h||'').replace(/\{\{c(\d+)::([\s\S]*?)(?:::([^}]*?))?\}\}/g,(m,k,x,hn)=>(n==null||+k===n)?'<b style="color:#4dabf7">'+(show?x:'['+(hn||'…')+']')+'</b>':x);
const FLRE=/\[\[([^\]]+)\]\]/g;
function deriveQA(c){const t=c.t||'basic';
 if(t==='mcq'){c.a=(c.opts||[])[c.ci]||''}
 else if(t==='tf'){c.a=c.tv?'Verdadero':'Falso'}
 else if(t==='fill'){c.q=String(c.fl||'').replace(FLRE,'____');c.a=[...String(c.fl||'').matchAll(FLRE)].map(m=>m[1].split('|')[0]).join(', ')}
 else if(t==='cloze'){c.q=htmlTxt(clozeR(c.cz,c.cn,false));c.a=htmlTxt(clozeR(c.cz,c.cn,true))}
 else if(t==='occ'){const i=(c.occ||[]).findIndex(r=>r.id===c.oi);c.q=c.q||'¿Qué hay tapado?';c.a=(c.occ&&c.occ[i]&&c.occ[i].t)||'Zona '+(i+1)}
  else if(t==='match'){c.q=(c.q||'Relaciona los conceptos')+' ('+(c.pairs||[]).length+' pares)';c.a=(c.pairs||[]).map(p=>p[0]+' → '+p[1]).join('; ')}
 else if(t==='order'){c.q=c.q||'Ordena los elementos';c.a=(c.items||[]).join(' → ')}}
const occBox=r=>'left:'+r.x*100+'%;top:'+r.y*100+'%;width:'+r.w*100+'%;height:'+r.h*100+'%';
function occImg(src){const w=E('div'),im=E('img','oc-im');w.style.cssText='position:relative;width:fit-content;max-width:100%;margin:0 auto;flex:none';im.src=src||'';im.draggable=false;im.style.cssText='display:block;max-width:100%;max-height:44vh;width:auto;height:auto;margin:0;border-radius:0';w.append(im);return w}
function occView(c,back){const box=E('div');box.style.cssText='display:flex;flex-direction:column;gap:10px;width:100%;text-align:center';const q=E('div','ty-q');q.textContent=c.q||'¿Qué hay tapado?';const w=occImg(c.qi);
  for(const r of c.occ||[]){const asked=r.id===c.oi,m=E('div');m.style.cssText='position:absolute;box-sizing:border-box;'+occBox(r)+';'+(asked&&back?'border:3px solid #22c55e':asked?'background:#f97316;border:2px solid #7c2d12':'background:#475569;border:1px solid #1e293b');w.append(m)}
  box.append(q,w);if(back){const r=(c.occ||[]).find(x=>x.id===c.oi);if(r&&r.t){const a=E('div','ty-q');a.textContent=r.t;box.append(a)}const e=exBlock(c);if(e)box.append(e)}return box}
/* editor: se arrastra sobre la imagen para crear cada tapa; una tarjeta por tapa */
function occEd(c){const box=E('div');box.style.cssText='display:flex;flex-direction:column;gap:8px';if(!Array.isArray(c.occ))c.occ=[];
  const setImg=u=>{c.qi=u;c.occ=[];paint()};
  const paint=()=>{box.innerHTML='';const bar=E('div','row');bar.append(tbtn('img','Galería',async()=>{const f=await pickFile('image/*');if(!f)return;try{setImg(await imgFromFile(f,MAXIMG))}catch(e){T('No se pudo leer la imagen')}},'sm'),
      tbtn('frame','Del lienzo',async()=>{const r=await pickRegion({ratio:0,hint:'Encuadra la parte del lienzo que quieres usar.'});if(!r)return;try{const k=MAXIMG/Math.max(r.w,r.h),cv=await renderRegion(r,Math.max(8,Math.round(r.w*k)),Math.max(8,Math.round(r.h*k)),bgNow());setImg(cv.toDataURL('image/jpeg',.9))}catch(e){T('No se pudo capturar')}},'sm'));box.append(bar);
    if(!c.qi){box.append(E('div','ty-hint','Elige una imagen y arrastra el dedo sobre cada parte que quieras tapar.'));return}
    const w=occImg(c.qi);w.style.touchAction='none';w.style.userSelect='none';
    const mask=(r,n)=>{const m=E('div',null,n);m.style.cssText='position:absolute;box-sizing:border-box;display:grid;place-items:center;background:#f97316d9;border:2px solid #7c2d12;color:#111;font-weight:700;font-size:13px;overflow:hidden;pointer-events:none;'+occBox(r);return m};
    c.occ.forEach((r,i)=>w.append(mask(r,String(i+1))));let st=null,cur=null,el=null;
    const pos=e=>{const b=w.getBoundingClientRect();return[clamp((e.clientX-b.left)/b.width,0,1),clamp((e.clientY-b.top)/b.height,0,1)]};
    w.onpointerdown=e=>{e.preventDefault();st=pos(e);try{w.setPointerCapture(e.pointerId)}catch(_){}};
    w.onpointermove=e=>{if(!st)return;const p=pos(e);cur={x:Math.min(st[0],p[0]),y:Math.min(st[1],p[1]),w:Math.abs(p[0]-st[0]),h:Math.abs(p[1]-st[1])};if(el)el.remove();el=mask(cur,'');w.append(el)};
    w.onpointerup=()=>{st=null;if(cur&&cur.w>.02&&cur.h>.02){c.occ.push({id:uid('z'),...cur,t:''});paint()}else if(el)el.remove();cur=el=null};
    w.onpointercancel=()=>{st=cur=null;if(el)el.remove();el=null};
    box.append(w,E('div','ty-hint','Arrastra sobre la imagen para tapar. Cada tapa será una tarjeta.'));
    c.occ.forEach((r,i)=>{const row=E('div','row'),x=E('input');x.type='text';x.value=r.t||'';x.placeholder='Qué hay en la tapa '+(i+1)+' (opcional)';x.oninput=()=>{r.t=x.value};const d=ibtn('trash',()=>{c.occ.splice(i,1);paint()},'Quitar tapa '+(i+1),'dng');row.append(x,d);box.append(row)})};
  paint();return box}
const qBlock=c=>{const w=E('div');w.style.cssText='display:flex;flex-direction:column;gap:10px';if(c.q){const q=E('div','ty-q');q.textContent=c.q;w.append(q)}if(c.qi){const im=E('img');im.src=c.qi;im.loading='lazy';im.style.cssText='max-width:100%;max-height:34vh;object-fit:contain;border-radius:12px;align-self:center;background:#fff';w.append(im)}return w};
const exBlock=c=>{if(!c.ex)return null;const e=E('div','ty-ex');e.textContent='💡 '+c.ex;return e};
const optBtn=(txt,fn)=>{const b=E('button','ty-o');b.type='button';b.textContent=txt;b.setAttribute('aria-pressed','false');b.onclick=fn;return b};
const TYPES={
 basic:{label:'Básica'},
 occ:{label:'Oclusión de imagen',view:(c,back)=>occView(c,back)},
  rev:{label:'Inversa',faces:(c,rev)=>{const N={t:c.q,i:c.qi,h:c.qh,u:c.qu},A={t:c.a,i:c.ai,h:c.ah,u:c.au};return rev?{q:N,a:A}:{q:A,a:N}}},
 cloze:{label:'Cloze',faces:(c)=>{const h=c.cz||'',n=c.cn==null?null:+c.cn,q=clozeR(h,n,false),a=clozeR(h,n,true);return{q:{t:htmlTxt(q),h:q},a:{t:htmlTxt(a),h:a+(c.ex?'<hr>'+escH(c.ex):'')}}}},
 mcq:{label:'Opción múltiple',study:(c)=>{const ord=shuf((c.opts||[]).map((t,i)=>({t,i})));let sel=-1;const f=E('div','ty-w'),ol=E('div','ty-opts');f.style.cssText='display:flex;flex-direction:column;gap:12px';f.append(qBlock(c));
   const bs=ord.map(o=>{const b=optBtn(o.t,()=>{sel=o.i;bs.forEach(x=>x.setAttribute('aria-pressed',String(x===b)))});ol.append(b);return b});f.append(ol);
   return{front:f,need:'Elige una opción',check:()=>sel<0?null:{ok:sel===c.ci,msg:sel===c.ci?'¡Correcto!':'Incorrecto',sel},
    back:r=>{const w=E('div','ty-opts');for(const o of(c.opts||[]).map((t,i)=>({t,i}))){const b=E('div','ty-o'+(o.i===c.ci?' good':o.i===r.sel?' bad':''));b.textContent=(o.i===c.ci?'✓ ':o.i===r.sel?'✗ ':'')+o.t;w.append(b)}const e=exBlock(c);if(e)w.append(e);return w}}}},
 tf:{label:'Verdadero o falso',tag:'Afirmación',study:(c)=>{let sel=null;const f=E('div','ty-w');f.style.cssText='display:flex;flex-direction:column;gap:12px';f.append(qBlock(c));const ol=E('div','ty-opts'),bt=[[true,'Verdadero'],[false,'Falso']].map(([v,l])=>{const b=optBtn(l,()=>{sel=v;bt.forEach(x=>x.setAttribute('aria-pressed',String(x===b)))});ol.append(b);return b});f.append(ol);
   return{front:f,need:'Elige verdadero o falso',check:()=>sel===null?null:{ok:sel===!!c.tv,msg:sel===!!c.tv?'¡Correcto!':'Incorrecto',sel},
    back:r=>{const w=E('div');w.style.cssText='display:flex;flex-direction:column;gap:8px;text-align:center';const a=E('div','ty-q');a.textContent='La afirmación es '+(c.tv?'VERDADERA':'FALSA');w.append(a);const e=exBlock(c);if(e)w.append(e);return w}}}},
 fill:{label:'Completar espacios',tag:'Completa',study:(c,ctx)=>{const src=String(c.fl||''),parts=[],ans=[];let last=0;for(const m of src.matchAll(FLRE)){parts.push(src.slice(last,m.index));ans.push(m[1]);last=m.index+m[0].length}parts.push(src.slice(last));
   const f=E('div','ty-w'),tx=E('div','ty-fl'),ins=[];for(let i=0;i<parts.length;i++){tx.append(document.createTextNode(parts[i]));if(i<ans.length){const x=E('input','ty-in ty-bl');x.type='text';x.autocomplete='off';x.autocapitalize='off';x.spellcheck=false;x.setAttribute('enterkeyhint','done');x.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();ctx.submit()}};ins.push(x);tx.append(x)}}
   f.append(tx);if(c.qi){const im=E('img');im.src=c.qi;im.style.cssText='max-width:100%;max-height:30vh;border-radius:12px;display:block;margin:8px auto';f.prepend(im)}setTimeout(()=>ins[0]&&ins[0].focus({preventScroll:true}),350);
   return{front:f,need:'Completa todos los espacios',check:()=>{const rs=ins.map((x,i)=>judge(x.value,ans[i]));if(rs.some(r=>r===null))return null;const no=rs.filter(r=>r==='no').length,nr=rs.filter(r=>r==='near').length;return{ok:!no&&!nr,near:!no&&nr>0,msg:no?rs.filter(r=>r==='ok').length+' de '+rs.length+' correctos':nr?'Casi: revisa la ortografía':'¡Correcto!',rs,vals:ins.map(x=>x.value)}},
    back:r=>{const w=E('div'),tx=E('div','ty-fl');for(let i=0;i<parts.length;i++){tx.append(document.createTextNode(parts[i]));if(i<ans.length){const s=E('b');s.style.color=r.rs[i]==='ok'?'#22c55e':r.rs[i]==='near'?'#f59e0b':'#ef4444';s.textContent=r.rs[i]==='ok'?r.vals[i]:ans[i].split('|')[0]+(r.rs[i]==='ok'?'':'  (tú: '+r.vals[i]+')');tx.append(s)}}w.append(tx);const e=exBlock(c);if(e)w.append(e);return w}}}},
 type:{label:'Escritura',tag:'Escribe la respuesta',study:(c,ctx)=>{const f=E('div','ty-w');f.style.cssText='display:flex;flex-direction:column;gap:12px';f.append(qBlock(c));const x=E('input','ty-in');x.type='text';x.autocomplete='off';x.autocapitalize='off';x.spellcheck=false;x.placeholder='Tu respuesta…';x.setAttribute('enterkeyhint','done');x.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();ctx.submit()}};f.append(x);
   return{front:f,need:'Escribe tu respuesta',check:()=>{const j=judge(x.value,c.a);if(j===null)return null;return{ok:j==='ok',near:j==='near',msg:j==='ok'?'¡Correcto!':j==='near'?'Casi: revisa la ortografía':'Incorrecto',val:x.value}},
    back:r=>{const w=E('div');w.style.cssText='display:flex;flex-direction:column;gap:8px;text-align:center';const a=E('div','ty-q');a.textContent=String(c.a).split('|')[0];const y=E('div','cd-meta');y.textContent='Tu respuesta: '+r.val;w.append(a,y);const e=exBlock(c);if(e)w.append(e);return w}}}},
 img:{label:'Imagen',tag:'Identifica',study:(c,ctx)=>{const f=E('div','ty-w');f.style.cssText='display:flex;flex-direction:column;gap:10px';const w=E('div','ty-imgw'),im=E('img');im.src=c.qi||'';w.append(im);if(c.pt){const d=E('i','ty-dot');d.style.left=(c.pt.x*100)+'%';d.style.top=(c.pt.y*100)+'%';w.append(d)}
   const q=E('div','ty-q');q.textContent=c.q||'¿Qué es lo señalado?';const x=E('input','ty-in');x.type='text';x.autocomplete='off';x.autocapitalize='off';x.spellcheck=false;x.placeholder='Tu respuesta…';x.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();ctx.submit()}};f.append(w,q,x);
   return{front:f,need:'Escribe tu respuesta',check:()=>{const j=judge(x.value,c.a);if(j===null)return null;return{ok:j==='ok',near:j==='near',msg:j==='ok'?'¡Correcto!':j==='near'?'Casi: revisa la ortografía':'Incorrecto',val:x.value}},
    back:r=>{const w2=E('div');w2.style.cssText='display:flex;flex-direction:column;gap:8px;text-align:center';const a=E('div','ty-q');a.textContent=String(c.a).split('|')[0];const y=E('div','cd-meta');y.textContent='Tu respuesta: '+r.val;w2.append(a,y);const e=exBlock(c);if(e)w2.append(e);return w2}}}},
 aud:{label:'Audio',tag:'Escucha',study:(c,ctx)=>{const f=E('div','ty-w');f.style.cssText='display:flex;flex-direction:column;gap:12px;align-items:stretch';const a=E('audio');a.controls=true;a.preload='auto';a.src=c.qu||'';a.style.width='100%';const q=E('div','ty-q');q.textContent=c.q||'¿Qué se escucha?';const x=E('input','ty-in');x.type='text';x.autocomplete='off';x.autocapitalize='off';x.spellcheck=false;x.placeholder='Escribe lo que escuchas…';x.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();ctx.submit()}};f.append(a,q,x);
   return{front:f,need:'Escribe lo que escuchas',check:()=>{const j=judge(x.value,c.a);if(j===null)return null;return{ok:j==='ok',near:j==='near',msg:j==='ok'?'¡Correcto!':j==='near'?'Casi: revisa la ortografía':'Incorrecto',val:x.value}},
    back:r=>{const w=E('div');w.style.cssText='display:flex;flex-direction:column;gap:8px;text-align:center';const a2=E('div','ty-q');a2.textContent=String(c.a).split('|')[0];const y=E('div','cd-meta');y.textContent='Tu respuesta: '+r.val;const p=E('audio');p.controls=true;p.src=c.qu||'';p.style.width='100%';w.append(a2,y,p);const e=exBlock(c);if(e)w.append(e);return w}}}},
 match:{label:'Relacionar',tag:'Relaciona',study:(c)=>{const P=c.pairs||[],R=shuf(P.map((p,i)=>({t:p[1],i}))),link=P.map(()=>-1);let selL=-1;const f=E('div','ty-w');f.style.cssText='display:flex;flex-direction:column;gap:10px';if(c.q){const q=E('div','ty-q');q.textContent=c.q;f.append(q)}
   const cols=E('div','ty-cols'),lc=E('div','ty-opts'),rc=E('div','ty-opts'),lb=P.map((p,i)=>{const b=optBtn(p[0],()=>{if(selL===i)selL=-1;else selL=i;paint()});lc.append(b);return b}),rb=R.map((o,j)=>{const b=optBtn(o.t,()=>{const cur=link.indexOf(j);if(selL>=0){if(cur>=0)link[cur]=-1;link[selL]=j;selL=-1}else if(cur>=0)link[cur]=-1;paint()});rc.append(b);return b});
   const paint=()=>{lb.forEach((b,i)=>{b.className='ty-o'+(link[i]>=0?' pair'+(i%8):'');b.setAttribute('aria-pressed',String(selL===i))});rb.forEach((b,j)=>{const k=link.indexOf(j);b.className='ty-o'+(k>=0?' pair'+(k%8):'');b.setAttribute('aria-pressed','false')})};paint();cols.append(lc,rc);f.append(cols);
   const h=E('div','ty-hint');h.textContent='Toca un concepto y luego su pareja. Toca de nuevo para deshacer.';f.append(h);
   return{front:f,need:'Une todos los conceptos',check:()=>{if(link.some(x=>x<0))return null;const good=link.filter((x,i)=>R[x].i===i).length,n=P.length;return{ok:good===n,near:good<n&&n>=4&&good/n>=.75,msg:good===n?'¡Todas correctas!':good+' de '+n+' correctas',link:link.map(x=>R[x].i)}},
    back:r=>{const w=E('div','ty-opts');P.forEach((p,i)=>{const b=E('div','ty-o'+(r.link[i]===i?' good':' bad'));b.textContent=(r.link[i]===i?'✓ ':'✗ ')+p[0]+' → '+p[1]+(r.link[i]===i?'':'  (tú: '+P[r.link[i]][1]+')');w.append(b)});const e=exBlock(c);if(e)w.append(e);return w}}}},
 order:{label:'Ordenar',tag:'Ordena',study:(c)=>{const I=c.items||[],sh=shuf(I.map((t,i)=>({t,i})));let seq=[];const f=E('div','ty-w');f.style.cssText='display:flex;flex-direction:column;gap:10px';const q=E('div','ty-q');q.textContent=c.q||'Ordena los elementos';f.append(q);const ol=E('div','ty-ord');
   const bs=sh.map(o=>{const b=E('button','ty-o');b.type='button';b.onclick=()=>{const k=seq.indexOf(o.i);if(k>=0)seq.splice(k,1);else seq.push(o.i);paint()};ol.append(b);return b});
   const paint=()=>bs.forEach((b,j)=>{const k=seq.indexOf(sh[j].i);b.innerHTML='';b.append(E('span','n',k>=0?String(k+1):'·'),document.createTextNode(sh[j].t));b.setAttribute('aria-pressed',String(k>=0))});paint();f.append(ol);const h=E('div','ty-hint');h.textContent='Toca los elementos en el orden correcto. Toca de nuevo para quitar.';f.append(h);
   return{front:f,need:'Ordena todos los elementos',check:()=>{if(seq.length<I.length)return null;const bad=seq.filter((x,i)=>x!==i).length;return{ok:!bad,near:bad>0&&I.length>=4&&bad<=2,msg:bad?(I.length-bad)+' de '+I.length+' en su lugar':'¡Orden correcto!',seq:seq.slice()}},
    back:r=>{const w=E('div','ty-ord');I.forEach((t,i)=>{const b=E('div','ty-o'+(r.seq[i]===i?' good':' bad'));b.append(E('span','n',String(i+1)),document.createTextNode(t+(r.seq[i]===i?'':'  (tú: '+I[r.seq[i]]+')')));w.append(b)});const e=exBlock(c);if(e)w.append(e);return w}}}}
};

/* ===== Estadísticas: salen SOLO del historial (CARDS.log) y de la memoria FSRS de cada tarjeta ===== */
const fmtSecs=s=>{s=Math.round(s);return s<60?s+' s':s<3600?Math.floor(s/60)+' min '+String(s%60).padStart(2,'0')+' s':Math.floor(s/3600)+' h '+String(Math.floor(s%3600/60)).padStart(2,'0')+' min'};
/* Precisión observada: de las respuestas reales del historial, cuántas fueron «Bien» o «Fácil» */
function obsAcc(cards,days){const ids=new Set(cards.map(c=>c.id)),t0=days===1?sod(Date.now()):days?Date.now()-days*DAY:0;let n=0,ok=0,secs=0;const dist=[0,0,0,0];
 for(const l of CARDS.log||[])if(l[0]>=t0&&ids.has(l[1])){n++;if(l[2]>=2)ok++;dist[l[2]]++;secs+=l[15]||0}return{n,ok,acc:n?ok/n:null,dist,secs}}
/* Retención estimada: probabilidad media de recordar HOY cada tarjeta ya aprendida, calculada por FSRS (no sale de las respuestas) */
function estRet(cards){const now=Date.now();let s=0,n=0;for(const c of cards){if(!c.seen||c.sus)continue;fsMig(c);if(c.lrn)continue;s+=rOf(c,now);n++}return{n,r:n?s/n:null}}
const pct=x=>x==null?'—':Math.round(x*100)+' %';
/* Gráficos de la pantalla de progreso: anillo de avance y torta (dona) tocable */
function sxRing(p,col,big,small,z){z=z||92;const c=E('div','sx-rg');c.style.cssText='width:'+z+'px;height:'+z+'px';const v=Math.max(0,Math.min(1,p||0))*100;
 c.innerHTML='<svg viewBox="0 0 42 42"><circle class="sx-tk" cx="21" cy="21" r="15.915"/>'+(v>0?'<circle class="sx-ar" cx="21" cy="21" r="15.915" style="stroke:'+col+'" stroke-dasharray="'+v.toFixed(1)+' 100" transform="rotate(-90 21 21)"/>':'')+'</svg>';
 const m=E('div','sx-cn');m.append(E('b',null,big));if(small)m.append(E('span',null,small));c.append(m);return c}
function sxDonut(segs,def){
 const rs=segs.filter(s=>s.ring!==false&&s.n>0),rt=rs.reduce((a,s)=>a+s.n,0),all=segs.reduce((a,s)=>a+s.n,0);
 const w=E('div','sx-dn'),dw=E('div','sx-dw');let h='<svg viewBox="0 0 42 42"><circle class="sx-tk" cx="21" cy="21" r="15.915"/>';
 const gap=rs.length>1?1:0,raw=rs.map(s=>Math.max(s.n/rt*100,3)),k=(100-gap*rs.length)/(raw.reduce((a,x)=>a+x,0)||1);let off=0;
 rs.forEach((s,i)=>{const len=raw[i]*k;h+='<circle class="sx-sg" data-i="'+segs.indexOf(s)+'" cx="21" cy="21" r="15.915" style="stroke:'+s.c+'" stroke-dasharray="'+len.toFixed(2)+' '+(100-len).toFixed(2)+'" stroke-dashoffset="'+(-off).toFixed(2)+'" transform="rotate(-90 21 21)"/>';off+=len+gap});
 dw.innerHTML=h+'</svg>';const cn=E('div','sx-cn'),cb=E('b'),cs=E('span');cn.append(cb,cs);dw.append(cn);
 const lg=E('div','sx-lg'),rows=[];let cur=-1;
 const set=i=>{cur=cur===i?-1:i;if(cur<0){cb.textContent=def[0];cs.textContent=def[1]}else{const s=segs[cur];cb.textContent=String(s.n);cs.textContent=s.l+(all?' · '+Math.round(s.n/all*100)+' %':'')}
  dw.classList.toggle('act',cur>=0);dw.querySelectorAll('.sx-sg').forEach(c=>c.classList.toggle('on',+c.dataset.i===cur));rows.forEach((r,j)=>r.classList.toggle('on',j===cur))};
 segs.forEach((s,i)=>{const r=E('div','sx-lr');r.tabIndex=0;r.setAttribute('role','button');r.innerHTML='<i></i><span class="t"><b></b><small></small></span><span class="n"></span><span class="p"></span>';
  r.querySelector('i').style.background=s.c;r.querySelector('b').textContent=s.l;const sm=r.querySelector('small');if(s.h)sm.textContent=s.h;else sm.remove();
  r.querySelector('.n').textContent=String(s.n);r.querySelector('.p').textContent=all?Math.round(s.n/all*100)+' %':'';
  r.onclick=()=>set(i);r.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();set(i)}};rows.push(r);lg.append(r)});
 dw.querySelectorAll('.sx-sg').forEach(c=>c.onclick=()=>set(+c.dataset.i));
 cb.textContent=def[0];cs.textContent=def[1];w.append(dw,lg);return w}
function screenStats(d){
 header('Mi progreso',{sub:d.name,back:()=>(allC(d).length&&d.parent?screenEdit(d):screenDecks())});const b=body();KEYH=null;REFRESH=null;
 const cs=allC(d),o30=obsAcc(cs,30),o7=obsAcc(cs,7),tod=obsAcc(cs,1),er=estRet(cs);
 const q=queue(d),hoy=q.nw.length+q.lrn.length+q.rev.length,goal=CARDS.goal||20;
 const card=(ttl,...kids)=>{const x=E('div','sx-card');if(ttl)x.append(E('div','sx-ct',ttl));x.append(...kids);return x};
 /* 1) Hoy: lo que falta y meta diaria */
 const hero=E('div','sx-card sx-hero'),ht=E('div','sx-hl2');
 ht.append(E('div','sx-ct','Te toca hoy'),E('div','sx-hv',String(hoy)),E('div','sx-hs',hoy?(hoy===1?'tarjeta pendiente':'tarjetas pendientes'):'Ya estás al día 🎉'));
 const hr=E('div','sx-hr');hr.append(sxRing(tod.n/goal,'var(--a)',String(tod.n),'de '+goal,96),E('div','sx-hc',tod.n>=goal?'¡Meta cumplida!':'Meta de hoy'));hero.append(ht,hr);b.append(hero);
 /* 2) Tus tarjetas (torta) */
 let nw=0,lrn=0,yg=0,mt=0,sus=0;for(const c of cs){if(c.sus){sus++;continue}if(!c.seen){nw++;continue}fsMig(c);if(c.lrn)lrn++;else if(c.S<21)yg++;else mt++}
 const vistas=lrn+yg+mt,ringN=vistas+sus,tot=cs.length;
 const cardsSegs=[{l:'Aprendiendo',n:lrn,c:'#f59e0b',h:'Las estás viendo por primera vez'},{l:'Aprendidas',n:yg,c:'#38bdf8',h:'Ya las sabes; te las repito pronto'},{l:'Bien memorizadas',n:mt,c:'#22c55e',h:'Las recuerdas por semanas'},{l:'Pausadas',n:sus,c:'#a78bfa',h:'No te las muestro'},{l:'Sin estudiar',n:nw,c:'#6b7280',h:'Todavía no las has visto',ring:false}];
 const pg=E('div','sx-pg');pg.innerHTML='<i style="width:'+(tot?Math.max(vistas/tot*100,vistas?1.5:0):0).toFixed(1)+'%"></i>';
 b.append(card('Tus tarjetas',sxDonut(cardsSegs,[String(ringN),'en estudio']),pg,E('div','sx-nt',tot?'Ya empezaste '+vistas+' de '+tot+' tarjetas ('+(vistas/tot*100<1&&vistas?'<1':Math.round(vistas/tot*100))+' %). Toca un color para ver el detalle.':'Todavía no hay tarjetas.')));
 /* 3) Cómo respondiste (torta) */
 const ans=[{l:'Otra vez',c:'#e5484d',h:'No la sabías'},{l:'Difícil',c:'#f59e0b',h:'La recordaste con esfuerzo'},{l:'Bien',c:'#38bdf8',h:'La sabías'},{l:'Fácil',c:'#22c55e',h:'Muy fácil'}].map((x,i)=>({...x,n:o30.dist[i]}));
 b.append(card('Cómo respondiste · 30 días',sxDonut(ans,[o30.n?pct(o30.acc):'—',o30.n?'de aciertos':'sin respuestas']),E('div','sx-nt',o30.n?'Acierto = «Bien» o «Fácil» ('+o30.ok+' de '+o30.n+'). Si deshaces una respuesta, no se cuenta.':'Aún no has respondido.')));
 /* 4) Memoria de hoy */
 const mem=E('div','sx-card sx-mem'),mx=E('div');mx.append(E('div','sx-ct','Memoria de hoy'),E('div','sx-hs',er.n?'en '+er.n+(er.n===1?' tarjeta aprendida':' tarjetas aprendidas'):'Aún no hay tarjetas aprendidas'),E('div','sx-nt','Cálculo de cuánto recuerdas ahora. Justo después de estudiar sale muy alto.'));
 mem.append(sxRing(er.n?er.r:0,'#22c55e',er.n?pct(er.r):'—','',92),mx);b.append(mem);
 /* 5) Cuánto has estudiado */
 const g=E('div','cd-stats');for(const[n,l]of[[tod.n,'Respuestas hoy'],[o7.n,'En 7 días'],[o30.n,'En 30 días'],[fmtSecs(o30.secs),'Tiempo en 30 días']]){const s=E('div','cd-stat');s.append(E('b',null,String(n)),E('span',null,l));g.append(s)}
 b.append(card('Cuánto has estudiado',g));
 /* 6) Últimos 14 días */
 const days=new Map();const ids=new Set(cs.map(c=>c.id));for(const l of CARDS.log||[])if(ids.has(l[1])){const k=dayKey(l[0]);days.set(k,(days.get(k)||0)+1)}
 const bars=E('div','sx-bars');let mxv=1;const arr=[];for(let i=13;i>=0;i--){const t=new Date();t.setDate(t.getDate()-i);const v=days.get(dayKey(t))||0;arr.push([t,v]);mxv=Math.max(mxv,v)}
 arr.forEach(([t,v],i)=>{const c=E('div','sx-b'+(i===13?' td':''));const bi=E('i');bi.style.height=(v/mxv*100)+'%';bi.title=v+' repasos';const sp=E('span',null,i===13?'hoy':String(t.getDate()));c.append(E('em',null,v?String(v):''),bi,sp);bars.append(c)});
 b.append(card('Últimos 14 días',bars,E('div','sx-nt','Respuestas por día. El número de abajo es el día del mes.')))}

/* ===== Objetivos, rachas y logros (solo actividad real del historial; sin premiar repasos deshechos) ===== */
const ACH=[
 {id:'first',e:'🌱',n:'Primer estudio',d:'Completa tu primer repaso',t:1,v:s=>s.total},
 {id:'goal1',e:'🎯',n:'Primera meta diaria',d:'Alcanza tu meta diaria',t:1,v:s=>s.goalDays},
 {id:'s3',e:'✨',n:'Tres días seguidos',d:'Estudia 3 días consecutivos',t:3,v:s=>s.best},
 {id:'s7',e:'🔥',n:'Siete días seguidos',d:'Estudia 7 días consecutivos',t:7,v:s=>s.best},
 {id:'s30',e:'🏆',n:'Treinta días seguidos',d:'Estudia 30 días consecutivos',t:30,v:s=>s.best},
 {id:'c100',e:'📚',n:'Cien tarjetas',d:'Estudia 100 tarjetas distintas',t:100,v:s=>s.distinct},
 {id:'c1000',e:'🎓',n:'Mil tarjetas',d:'Estudia 1000 tarjetas distintas',t:1000,v:s=>s.distinct},
 {id:'r500',e:'⚡',n:'500 repasos',d:'Acumula 500 repasos',t:500,v:s=>s.total},
 {id:'m10',e:'🧠',n:'Diez dominadas',d:'Domina 10 tarjetas (estabilidad ≥ 21 días)',t:10,v:s=>s.mastered},
 {id:'perf',e:'💎',n:'Sesión perfecta',d:'10 respuestas correctas o más, sin ningún fallo, en una sesión',t:1,v:s=>s.perf?1:0}];
function achStats(ses){const lg=CARDS.log||[],days=dayCounts(),all=allActiveCards();let mastered=0;for(const c of all)if(c.seen&&!c.sus){fsMig(c);if(!c.lrn&&c.S>=21)mastered++}
 const ops=ses&&ses.ops||[];return{total:lg.length,distinct:new Set(lg.map(l=>l[1])).size,best:Math.max(CARDS.best||0,streaks(days)),goalDays:Object.keys(CARDS.gmet||{}).length,mastered,
  perf:ops.length>=10&&ops.every(o=>o[2]>=2),days}}
const allActiveCards=()=>CARDS.decks.flatMap(d=>d.cards);
/* se llama al terminar o salir de una sesión y al abrir la pantalla de mazos: nunca durante la sesión, así un repaso deshecho no premia */
function evalAch(ses){if(!SV.loaded)return[];const s=achStats(ses),g=CARDS.goal||20;let ch=false;
 const nw=[];if(!CARDS.ach)CARDS.ach={};if(!CARDS.gmet)CARDS.gmet={};
 const tk=todayK();if((s.days.get(tk)||0)>=g&&!CARDS.gmet[tk]){CARDS.gmet[tk]=g;s.goalDays++;ch=true}
 if(s.best>(CARDS.best||0)){CARDS.best=s.best;ch=true}
 for(const a of ACH)if(!CARDS.ach[a.id]&&a.v(s)>=a.t){CARDS.ach[a.id]=Date.now();nw.push(a);ch=true}
 if(ch)saveCards('meta');if(nw.length)setTimeout(()=>{confetti(40);T('🏅 Logro desbloqueado: '+nw.map(a=>a.n).join(', '))},300);return nw}
async function setGoal(){const v=await promptM('Meta diaria (tarjetas)',String(CARDS.goal||20),{ph:'Ej.: 20',ok:'Guardar'});if(v==null)return;const n=Math.round(+String(v).replace(',','.'));if(!(n>=1&&n<=2000)){T('Escribe un número entre 1 y 2000');return}CARDS.goal=n;saveCards('meta');T('Meta diaria: '+n+' tarjetas');screenDecks()}
function screenAch(){
 header('Logros',{sub:'Racha, metas e insignias',back:screenDecks});const b=body();KEYH=null;REFRESH=null;evalAch();
 const g=gameInfo(),s=achStats(),done=ACH.filter(a=>CARDS.ach&&CARDS.ach[a.id]);
 const top=E('div','cd-stats');for(const[n,l]of[['🔥 '+g.streak,'racha actual'],['🏆 '+g.best,'mejor racha'],[g.today+' / '+g.goal,'hoy · meta'],[done.length+' / '+ACH.length,'logros']]){const x=E('div','cd-stat');x.append(E('b',null,n),E('span',null,l));top.append(x)}b.append(top);
 const gb=tbtn('edit','Cambiar meta diaria ('+g.goal+')',setGoal,'sm');gb.style.margin='4px 0 10px';b.append(gb);
 const nx=ACH.filter(a=>!(CARDS.ach&&CARDS.ach[a.id])&&a.t>1).map(a=>({a,p:Math.min(1,a.v(s)/a.t)})).sort((x,y)=>y.p-x.p)[0];
 if(nx){const c=E('div','ac-next');c.append(E('div','es-lbl','Siguiente logro'),E('div','ac-nt',nx.a.e+' '+nx.a.n+' — '+Math.min(nx.a.t,nx.a.v(s))+' / '+nx.a.t));const br=E('div','cd-bar'),bi=E('i');bi.style.width=(nx.p*100)+'%';br.append(bi);c.append(br);b.append(c)}
 b.append(E('div','es-lbl','Insignias'));const gr=E('div','ac-grid');
 for(const a of ACH){const u=CARDS.ach&&CARDS.ach[a.id],x=E('div','ac-it'+(u?' on':''));const v=Math.min(a.t,a.v(s));x.append(E('div','ac-e',u?a.e:'🔒'),E('b',null,a.n),E('span',null,a.d));
  if(u)x.append(E('small',null,'Desbloqueado el '+new Date(u).toLocaleDateString('es',{day:'numeric',month:'short',year:'numeric'})));else if(a.t>1){const br=E('div','cd-bar'),bi=E('i');bi.style.width=(v/a.t*100)+'%';br.append(bi);x.append(br,E('small',null,v+' / '+a.t))}gr.append(x)}b.append(gr);
 b.append(E('div','es-lbl','Historial de logros'));const hl=E('div','cd-list');
 const hs=done.map(a=>[a,CARDS.ach[a.id]]).sort((x,y)=>y[1]-x[1]);if(!hs.length)hl.append(E('div','es-empty','Aún no has desbloqueado logros. Se obtienen con repasos reales.'));
 for(const[a,t]of hs){const it=E('div','cd-item');it.innerHTML='<div class="tx"><b></b><span></span></div>';it.querySelector('b').textContent=a.e+' '+a.n;it.querySelector('span').textContent=new Date(t).toLocaleString('es',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});hl.append(it)}b.append(hl)}

/* ===== Tarjetas nuevas por día: 30 POR MAZO / SUBMAZO + botón «Estudiar 10 más» ===== */
const NEW_DAY=30;
/* Cada mazo (grande, submazo, sub-submazo…) lleva SU PROPIO contador diario: las tarjetas nuevas que empezaste
   al estudiar DESDE ese mazo. Estudiar desde otro nivel no gasta el cupo de este. */
function ncDay(){const k=todayK();if(!CARDS.nc||CARDS.nc.d!==k)CARDS.nc={d:k,m:{}};if(!CARDS.nc.m)CARDS.nc.m={};return CARDS.nc.m}
function ncAdd(id,n,cid){if(!id)return;const m=ncDay();m[id]=Math.max(0,(+m[id]||0)+n);
 if(cid){const x=CARDS.nc.ids||(CARDS.nc.ids={}),l=(x[id]||[]).filter(v=>v!==cid);if(n>0)l.push(cid);x[id]=l;const t=CARDS.nc[n>0?'at':'off']||(CARDS.nc[n>0?'at':'off']={});t[cid]=Date.now()}saveCards('meta')}
const newToday=id=>{const x=CARDS.nc;return x&&x.d===todayK()&&x.m?(+x.m[id]||0):0};
/* Ajuste manual (por defecto 30): tarjetas nuevas por día, para cada mazo/submazo según desde dónde estudias */
function newPerDay(){const v=Math.floor(+(CARDS.cfg&&CARDS.cfg.npd));return v>=1&&v<=9999?v:NEW_DAY}
function setNewPerDay(v){const x=Math.floor(+v);if(!(x>=1&&x<=9999))return false;if(!CARDS.cfg)CARDS.cfg={};CARDS.cfg.npd=x;saveCards('meta');return true}
const newLeft=id=>Math.max(0,newPerDay()-newToday(id));

/* ===== Orden de las tarjetas (ajuste guardado): 'rand' aleatorio | 'seq' secuencial ===== */
const orderRand=()=>!(CARDS.cfg&&CARDS.cfg.order==='seq');
function setOrder(v){if(!CARDS.cfg)CARDS.cfg={};CARDS.cfg.order=v==='seq'?'seq':'rand';saveCards('meta')}

/* ======================= 2) PRESENTACIÓN ======================= */
let SL={ratio:0,slides:[]},SLid=null,TH=new Map(),thQ=Promise.resolve(),selMode=false,SELS=new Set();
let slT=0,slP=null;const saveSl=()=>{if(!SLid)return;slP={id:SLid,d:SL};clearTimeout(slT);slT=setTimeout(()=>{slT=0;const p=slP;slP=null;if(p)kvSet('slides:'+p.id,p.d)},300)};
const flushStudy=()=>{try{ltFlush()}catch(e){}if(cdT){clearTimeout(cdT);cdT=0;persistCards()}if(slP){clearTimeout(slT);slT=0;const p=slP;slP=null;kvSet('slides:'+p.id,p.d)}};

const asp=()=>SL.ratio||16/9;const sasp=s=>SL.ratio||Math.max(.25,Math.min(4,(s.w/s.h)||16/9));
const FMT=[['Laptop','16:9',16/9,'Pantalla ancha, proyector'],['Tablet','4:3',4/3,'Horizontal clásico'],['Celular','9:16',9/16,'Vertical, a pantalla completa'],['Libre','Libre',0,'Cada diapositiva con su propio recuadro']];
const fmtOf=()=>FMT.find(f=>Math.abs(f[2]-(SL.ratio===0?0:SL.ratio))<.01)||FMT[0];
async function openSlides(){
 const ni=noteInfo();SLid=ni.id;const v=await kvGet('slides:'+SLid);SL=(v&&Array.isArray(v.slides))?v:{ratio:0,slides:[]};if(SL.ratio===undefined||SL.ratio===null)SL.ratio=0;if(!SL.lib){SL.lib=1;if(SL.ratio){SL.ratio=0;if(SL.slides.length)reframeAll('orig');delete SL.fit;saveSl()}}SELS=new Set();selMode=false;bodyCache=null;for(const u of TH.values())URL.revokeObjectURL(u);TH.clear();
 openRoot();screenSlides()}
function reframeAll(mode){
 for(const s of SL.slides){if(!s.b)s.b={x:s.x,y:s.y,w:s.w,h:s.h};const b=s.b;let w=b.w,h=b.h;const a=SL.ratio;
  if(a&&mode!=='orig'){const wider=b.w/b.h>a;if((mode==='grow')===wider)h=b.w/a;else w=b.h*a}
  s.x=b.x+(b.w-w)/2;s.y=b.y+(b.h-h)/2;s.w=w;s.h=h;s.rev=(s.rev||0)+1}
 SL.fit=mode;saveSl()}
async function askReframe(){if(!SL.slides.length){T('Añade al menos una diapositiva');return}
 if(!SL.ratio){reframeAll('orig');screenSlides();T('En formato Libre cada diapositiva usa su encuadre original');return}
 const v=await sheet('Reencuadrar todas · '+fmtOf()[1],[{icon:'frame',label:'Ampliar',sub:'Se ve todo lo encuadrado y se completa con lienzo alrededor',v:'grow'},{icon:'frame',label:'Rellenar',sub:'Llena el formato recortando un poco los bordes',v:'fill'},{icon:'frame',label:'Original',sub:'Tu encuadre tal cual, con márgenes si hace falta',v:'orig'}]);
 if(!v)return;reframeAll(v);screenSlides();T('Diapositivas y anotaciones reencuadradas')}
function thumb(s,img,box){const key=s.id+'|'+(s.rev||0)+'|'+(s.iv||0)+'|'+sasp(s)+'|'+bgNow();if(TH.has(key)){img.src=TH.get(key);return}
 thQ=thQ.then(async()=>{if(!img.isConnected)return;try{const w=460,h=Math.round(w/sasp(s)),c=await renderRegion(s,w,h,bgNow());if(s.ink)inkDraw(c.getContext('2d'),s.ink,inkMap(s,w,h));const bl=await toBlob(c,'image/jpeg',.9),u=URL.createObjectURL(bl);TH.set(key,u);img.src=u}catch(e){}})}
async function pickFormat(){
 const v=await sheet('Formato de las diapositivas',FMT.map(f=>({icon:f===fmtOf()?'check':'frame',label:f[0]+(f[2]?' · '+f[1]:''),sub:f[3],v:f[2]===0?'free':f[2]})));if(v===undefined||v===null)return;
 SL.ratio=v==='free'?0:v;if(SL.slides.length){reframeAll(SL.ratio?(SL.fit||'grow'):'orig');if(!SL.ratio)delete SL.fit}saveSl();screenSlides();if(SL.slides.length)T('Diapositivas y anotaciones adaptadas al nuevo formato')}
const MORE='<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="12" cy="5" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="12" cy="19" r="1.9"/></svg>';
function screenSlides(){
 KEYH=null;const ni=noteInfo(),n=SL.slides.length,keep=bd.querySelector('.sl-grid')?bd.scrollTop:0;
 header('Presentación',{sub:ni.name+(n?' · '+n+' diapositiva'+(n>1?'s':''):''),actions:n&&!selMode?[ibtn('down',exportSlides,'Exportar')]:[]});root.classList.add('sl-scr');
 const b=body();
 const grid=E('div','sl-grid sl2'+(selMode?' selmode':''));if(!selMode)grid.style.touchAction='pan-y';
 const dock=E('div','es-selbar sl-dock');root.insertBefore(dock,bd.nextSibling);
 const db=(icon,label,fn,cls)=>{const x=E('button',cls||'');x.type='button';x.innerHTML=ic(icon,21);x.append(E('span',null,label));x.setAttribute('aria-label',label);x.onclick=fn;return x};
 if(!n){dock.remove();const e=E('div','sl-empty');e.innerHTML='<div class="ico">'+ic('present',40)+'</div><h3>Crea tu presentación</h3><ol><li><b>1</b><span>Encuadra una parte de tu lienzo</span></li><li><b>2</b><span>Toca «Añadir» por cada diapositiva</span></li><li><b>3</b><span>Toca «Presentar»</span></li></ol>';e.append(tbtn('plus','Añadir diapositivas',addSlides,'pri'));b.append(e);return}
 let syncSel;
 if(selMode){
  const top=E('div','sl-selhd'),cnt=E('b'),all=tbtn('','Todas',()=>{SELS=new Set(SL.slides.map(s=>s.id));syncSel()},'sm'),non=tbtn('','Ninguna',()=>{SELS=new Set();syncSel()},'sm'),ok=tbtn('check','Listo',()=>{selMode=false;SELS=new Set();screenSlides()},'sm pri');
  top.append(cnt,all,non,ok);b.append(top);
  const act=[db('left','Antes',()=>moveSel(-1)),db('right','Después',()=>moveSel(1)),db('copy','Duplicar',dupSel),db('trash','Eliminar',delSel,'dng')];dock.append(...act);
  syncSel=()=>{grid.querySelectorAll('.sl-it').forEach(e=>e.classList.toggle('sel',SELS.has(e.dataset.id)));cnt.textContent=SELS.size?SELS.size+' elegida'+(SELS.size===1?'':'s'):'Elige';for(const x of act)x.disabled=!SELS.size};syncSel()
 }else{
  const tools=E('div','sl-opts');tools.append(db('frame',fmtOf()[0]+(fmtOf()[2]?' · '+fmtOf()[1]:''),pickFormat),db('move','Reencuadrar',askReframe),db('sel','Seleccionar',()=>{selMode=true;SELS=new Set();screenSlides()}));
  b.append(tools,E('div','sl-hint','Toca para presentar · Mantén presionada para ordenar'));
  dock.classList.add('main');dock.append(db('plus','Añadir',addSlides),db('play','Presentar',()=>present(0),'pri'))}
 b.append(grid);
 SL.slides.forEach((s,i)=>{const it=E('div','sl-it'+(SELS.has(s.id)?' sel':''));it.dataset.id=s.id;
  const im=E('div','im');im.style.paddingTop=(100/sasp(s))+'%';const img=E('img');img.alt='Diapositiva '+(i+1);im.append(img,E('i','no',String(i+1)));
  const ck=E('div','ck');ck.innerHTML=ic('check',14);const nm=E('div','nm'),tt=E('span');tt.textContent=s.title||'Diapositiva '+(i+1);nm.append(tt);
  if(!selMode){const m=E('button','more');m.type='button';m.innerHTML=MORE;m.setAttribute('aria-label','Opciones de la diapositiva '+(i+1));
   m.addEventListener('pointerdown',e=>e.stopPropagation());m.onclick=e=>{e.stopPropagation();slideMenu(s,i)};nm.append(m);lpDrag(it,grid)}
  it.append(im,ck,nm);grid.append(it);thumb(s,img);
  it.onclick=e=>{if(it._dg){it._dg=false;return}if(selMode){if(SELS.has(s.id))SELS.delete(s.id);else SELS.add(s.id);syncSel()}else present(SL.slides.indexOf(s))}});
 if(selMode)marquee(grid,()=>syncSel());
 bd.scrollTop=keep}
/* selección con recuadro sobre la cuadrícula de diapositivas */
function marquee(grid,onChange){let st=null,box=null;
 grid.addEventListener('pointerdown',e=>{if(e.target!==grid&&!(e.target.classList&&e.target.classList.contains('sl-grid')))return;const r=grid.getBoundingClientRect();st={x:e.clientX-r.left,y:e.clientY-r.top,id:e.pointerId,base:new Set(SELS)};box=E('div','sl-marq');grid.append(box);grid.setPointerCapture(e.pointerId);e.preventDefault()});
 grid.addEventListener('pointermove',e=>{if(!st||e.pointerId!==st.id)return;const r=grid.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,l=Math.min(st.x,x),t=Math.min(st.y,y),w=Math.abs(x-st.x),h=Math.abs(y-st.y);box.style.cssText='left:'+l+'px;top:'+t+'px;width:'+w+'px;height:'+h+'px';
  const sel=new Set(st.base);grid.querySelectorAll('.sl-it').forEach(it=>{const q=it.getBoundingClientRect(),ql=q.left-r.left,qt=q.top-r.top;if(ql<l+w&&ql+q.width>l&&qt<t+h&&qt+q.height>t)sel.add(it.dataset.id)});SELS=sel;onChange();
  const br=bd.getBoundingClientRect();if(e.clientY>br.bottom-36)bd.scrollTop+=14;else if(e.clientY<br.top+36)bd.scrollTop-=14});
 const end=e=>{if(st&&e.pointerId===st.id){st=null;if(box){box.remove();box=null}}};grid.addEventListener('pointerup',end);grid.addEventListener('pointercancel',end)}
/* reordenar: mantener presionada la diapositiva (~0,4 s); la tarjeta flota bajo el dedo, las demás se acomodan y la lista se desplaza sola cerca de los bordes */
function lpDrag(it,grid){let tm=0,id=null,x0=0,y0=0,on=false,fl=null,ox=0,oy=0,px=0,py=0,raf=0;
 const stopScroll=e=>{if(on&&e.cancelable)e.preventDefault()};
 const place=()=>{if(fl)fl.style.transform='translate('+(px-x0)+'px,'+(py-y0)+'px) scale(1.04)'};
 let lastSw=0;const reorder=()=>{if(performance.now()-lastSw<280)return;const items=[...grid.querySelectorAll('.sl-it')];let hit=null;
  for(const o of items){if(o===it)continue;const r=o.getBoundingClientRect(),mx=r.width*.18,my=r.height*.18;if(px>=r.left+mx&&px<=r.right-mx&&py>=r.top+my&&py<=r.bottom-my){hit=o;break}}
  if(!hit)return;const before=items.indexOf(it)>items.indexOf(hit),pos=new Map(items.map(q=>[q,q.getBoundingClientRect()]));
  grid.insertBefore(it,before?hit:hit.nextSibling);lastSw=performance.now();
  for(const q of grid.querySelectorAll('.sl-it')){if(q===it)continue;const a=pos.get(q),b=q.getBoundingClientRect();if(a.left!==b.left||a.top!==b.top)q.animate([{transform:'translate('+(a.left-b.left)+'px,'+(a.top-b.top)+'px)'},{transform:'none'}],{duration:220,easing:'cubic-bezier(.2,.8,.3,1)'})}};
 const loop=()=>{if(!on)return;const br=bd.getBoundingClientRect(),z=Math.min(110,br.height*.22);let v=0;
  if(py>br.bottom-z)v=Math.min(1,(py-(br.bottom-z))/z)*22;else if(py<br.top+z)v=-Math.min(1,((br.top+z)-py)/z)*22;
  if(v){bd.scrollTop+=v}reorder();raf=requestAnimationFrame(loop)};
 const rm=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',fin);removeEventListener('pointercancel',fin);removeEventListener('touchmove',stopScroll,{passive:false})};
 const fin=ev=>{if(ev&&ev.pointerId!==id)return;clearTimeout(tm);cancelAnimationFrame(raf);
  if(on){on=false;it._dg=true;setTimeout(()=>{it._dg=false},350);if(fl){fl.remove();fl=null}it.classList.remove('drag');
   const order=[...grid.querySelectorAll('.sl-it')].map(x=>x.dataset.id);SL.slides.sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id));saveSl();rm();screenSlides();return}
  id=null};
 const mv=ev=>{if(!it.isConnected){rm();return}if(ev.pointerId!==id)return;
  if(!on){if(Math.hypot(ev.clientX-x0,ev.clientY-y0)>9){clearTimeout(tm);id=null}return}
  px=ev.clientX;py=ev.clientY;place()};
 it.addEventListener('contextmenu',e=>{e.preventDefault()});
 it.addEventListener('pointerdown',e=>{if(e.button>0||id!==null)return;id=e.pointerId;x0=px=e.clientX;y0=py=e.clientY;
  tm=setTimeout(()=>{on=true;const r=it.getBoundingClientRect();ox=x0-r.left;oy=y0-r.top;fl=it.cloneNode(true);fl.classList.add('flt');fl.style.cssText='position:fixed;left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px;margin:0;z-index:200;pointer-events:none;';document.body.appendChild(fl);place();it.classList.add('drag');
   try{navigator.vibrate&&navigator.vibrate(18)}catch(_){}raf=requestAnimationFrame(loop)},380);
  addEventListener('pointermove',mv);addEventListener('pointerup',fin);addEventListener('pointercancel',fin);addEventListener('touchmove',stopScroll,{passive:false})})}
/* reordenar arrastrando */
async function addSlides(){
 if(!hasInk()){T('Tu lienzo está vacío: escribe o dibuja primero');return}
 const before=SL.slides.length;root.hidden=false;
 await pickRegion({ratio:SL.ratio,ratios:false,multi:true,hint:'Encuadra cada parte y pulsa «Añadir». Mueve el lienzo para la siguiente. Al terminar pulsa «Listo».',count:()=>SL.slides.length,onAdd:r=>{SL.slides.push({id:uid('s'),x:r.x,y:r.y,w:r.w,h:r.h,title:'',rev:0});saveSl()}});
 openRoot();if(SL.slides.length>before)T((SL.slides.length-before)+' diapositiva'+(SL.slides.length-before>1?'s':'')+' añadida'+(SL.slides.length-before>1?'s':''));screenSlides()}
async function slideMenu(s,i){
 const v=await sheet('Diapositiva '+(i+1)+(s.title?' · '+s.title:''),[{icon:'play',label:'Presentar desde aquí',v:'play'},{icon:'frame',label:'Volver a encuadrar',sub:'Cambia la zona del lienzo de esta diapositiva',v:'frame'},{icon:'edit',label:'Poner título',v:'title'},{icon:'copy',label:'Duplicar',v:'dup'},{icon:'left',label:'Mover antes',v:'l'},{icon:'right',label:'Mover después',v:'r'},{icon:'trash',label:'Eliminar',v:'del',danger:true}]);
 if(v==='play')present(i);
 else if(v==='frame'){root.hidden=false;const r=await pickRegion({ratio:SL.ratio,ratios:false,rect:s,hint:'Ajusta el recuadro de esta diapositiva y pulsa «Capturar».'});openRoot();if(r){s.x=r.x;s.y=r.y;s.w=r.w;s.h=r.h;delete s.b;s.rev=(s.rev||0)+1;saveSl()}screenSlides()}
 else if(v==='title'){const t=await promptM('Título de la diapositiva',s.title||'',{ph:'Opcional'});if(t!=null){s.title=t.trim().slice(0,80);saveSl();screenSlides()}}
 else if(v==='dup'){SL.slides.splice(i+1,0,{...s,id:uid('s')});saveSl();screenSlides()}
 else if(v==='l'||v==='r'){const j=i+(v==='l'?-1:1);if(j>=0&&j<SL.slides.length){[SL.slides[i],SL.slides[j]]=[SL.slides[j],SL.slides[i]];saveSl();screenSlides()}}
 else if(v==='del'){if(!await confirmM('Eliminar diapositiva','Se eliminará la diapositiva '+(i+1)+(s.title?' «'+s.title+'»':'')+'.','Eliminar'))return;const k=SL.slides.indexOf(s);if(k>=0)SL.slides.splice(k,1);saveSl();screenSlides();T('Diapositiva eliminada')}}
function moveSel(d){const L=SL.slides,ids=SELS;if(!ids.size)return;if(d<0){for(let i=1;i<L.length;i++)if(ids.has(L[i].id)&&!ids.has(L[i-1].id))[L[i-1],L[i]]=[L[i],L[i-1]]}else{for(let i=L.length-2;i>=0;i--)if(ids.has(L[i].id)&&!ids.has(L[i+1].id))[L[i+1],L[i]]=[L[i],L[i+1]]}saveSl();screenSlides()}
function dupSel(){const out=[];for(const s of SL.slides){out.push(s);if(SELS.has(s.id))out.push({...s,id:uid('s')})}SL.slides=out;saveSl();screenSlides();T('Duplicadas')}
async function delSel(){if(!SELS.size)return;if(!await confirmM('Eliminar diapositivas','Se eliminarán '+SELS.size+' diapositiva'+(SELS.size>1?'s':'')+'.','Eliminar'))return;SL.slides=SL.slides.filter(s=>!SELS.has(s.id));SELS=new Set();saveSl();screenSlides();T('Eliminadas')}

/* --- presentar en pantalla completa --- */
/* Anotaciones: se guardan en cada diapositiva (s.ink) en coordenadas del lienzo, así sobreviven a salir,
   cerrar la app y reencuadrar. Los arreglos s.ink nunca se mutan: cada cambio crea uno nuevo. */
function inkMap(s,cw,ch){const sc=Math.min(cw/s.w,ch/s.h);return{sc,x:(cw-s.w*sc)/2-s.x*sc,y:(ch-s.h*sc)/2-s.y*sc}}
function inkDraw(g,list,M){if(!list||!list.length)return;
 const dk=bgNow()==='#20242B';
 for(const st of list){const p=st.p,n=p.length;if(!n)continue;g.save();g.lineJoin='round';g.lineCap=st.t==='hl'&&n>1?'butt':'round';
  if(st.t==='hl'){g.globalAlpha=.42;g.strokeStyle=st.c}else g.strokeStyle=st.c==='#111111'&&dk?'#f5f5f5':st.c;
  g.lineWidth=st.w*M.sc;const X=q=>M.x+p[q][0]*M.sc,Y=q=>M.y+p[q][1]*M.sc;g.beginPath();g.moveTo(X(0),Y(0));
  if(n<3)g.lineTo(X(n-1)+.01,Y(n-1));else{for(let q=1;q<n-1;q++)g.quadraticCurveTo(X(q),Y(q),(X(q)+X(q+1))/2,(Y(q)+Y(q+1))/2);g.lineTo(X(n-1),Y(n-1))}
  g.stroke();g.restore()}}
let PV=null,pvBack=null,pvEsc=null;
/* botón Atrás de Android: true si la presentación se encargó */
window.lzPresBack=()=>{if(PV&&pvEsc){pvEsc();return true}
 if(root.hidden||!bd.querySelector('.sl-grid'))return false;
 if(document.body.classList.contains('es-pick')){const c=[...document.querySelectorAll('.es-pk button')].find(x=>x.textContent.trim()==='Cancelar');if(!c)return false;c.click();return true}
 const m=[...document.querySelectorAll('.es-md')].pop();if(m){dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));if(m.isConnected)m.remove();return true}
 if(selMode){selMode=false;SELS=new Set();screenSlides();return true}
 closeRoot();return true};
async function present(start){
 if(PV)return;bodyCache=null;const n=SL.slides.length;if(!n)return;
 const pv=E('div','es-pv hud');PV=pv;
 const stg=E('div','stg'),cam=E('div','cam'),base=E('canvas','base'),det=E('canvas','det'),ov=E('canvas','ov'),fx=E('canvas','fx'),lz=E('canvas','lz');
 cam.append(base,det);stg.append(cam);det.hidden=true;fx.hidden=true;pv.append(stg,ov,fx,lz);
 document.body.appendChild(pv);
 try{if(pv.requestFullscreen)pv.requestFullscreen({navigationUI:'hide'}).catch(()=>{})}catch(e){}
 let alive=true;const off=[],on=(t,ev,fn,o)=>{t.addEventListener(ev,fn,o);off.push(()=>t.removeEventListener(ev,fn,o))};

 /* ===== pantalla siempre encendida ===== */
 let wl=null,wlBusy=false,natAwake=null;
 const wake=async()=>{if(!alive||wlBusy||wl||!navigator.wakeLock||document.visibilityState!=='visible')return;wlBusy=true;
  try{const l=await navigator.wakeLock.request('screen');if(!alive)l.release().catch(()=>{});else{wl=l;l.addEventListener('release',()=>{if(wl===l)wl=null})}}catch(e){}wlBusy=false};
 try{const C=window.Capacitor,P=C&&C.Plugins&&C.Plugins.KeepAwake;if(P&&(!C.isPluginAvailable||C.isPluginAvailable('KeepAwake'))){natAwake=P;Promise.resolve(P.keepAwake()).catch(()=>{})}}catch(e){}
 wake();
 on(document,'visibilitychange',()=>{if(document.visibilityState==='visible')wake();else{cancelInput();flushStudy()}});
 on(window,'pagehide',()=>flushStudy());

 let tool='nav',trayOpen=false,ovwOpen=false,palOpen=false,palT=0,barT=0,hudT=0,penC=1,hlC=4;
 let i=clamp(start|0,0,n-1),tok=0,W=0,H=0,dp=1,F=null,C={z:1,x:0,y:0},anim=null,shown=-1;
 const S=()=>SL.slides[i],dk=()=>bgNow()==='#20242B';
 const frameOf=j=>{const a=sasp(SL.slides[j]),cw=Math.min(W,H*a),ch=cw/a,k=Math.min(1,3840/(Math.max(cw,ch)*dp));
  return{cw,ch,ox:(W-cw)/2,oy:(H-ch)/2,pw:Math.max(1,Math.round(cw*dp*k)),ph:Math.max(1,Math.round(ch*dp*k)),m:inkMap(SL.slides[j],cw,ch)}};
 const measure=()=>{W=pv.clientWidth||innerWidth;H=pv.clientHeight||innerHeight;dp=Math.min(devicePixelRatio||1,3);
  for(const c of[ov,lz,fx]){c.width=Math.round(W*dp);c.height=Math.round(H*dp);c.style.width=W+'px';c.style.height=H+'px'}F=frameOf(i)};

 /* ===== caché de render (LRU) + precarga ===== */
 const cache=new Map();
 const render=j=>{const f=frameOf(j),s=SL.slides[j],key=s.id+'|'+(s.rev||0)+'|'+f.pw+'x'+f.ph;let p=cache.get(key);
  if(p){cache.delete(key);cache.set(key,p);return p}
  p=renderRegion(s,f.pw,f.ph,bgNow());cache.set(key,p);p.catch(()=>cache.delete(key));
  while(cache.size>7)cache.delete(cache.keys().next().value);return p};
 let preT=0;const preload=()=>{clearTimeout(preT);const me=i,wait=async()=>{while(alive&&i===me&&(anim||act||pinch))await new Promise(r=>preT=setTimeout(r,120));return alive&&i===me};
  preT=setTimeout(async()=>{for(const j of[me+1,me-1,me+2]){if(!await wait())return;if(j>=0&&j<n)try{await render(j)}catch(e){}}
   if(trMode==='cam'||trMode==='auto')for(const j of[me+1,me-1]){if(!await wait())return;if(j>=0&&j<n)try{await flightMap(me,j).p}catch(e){}}},60)};

 /* ===== tinta ===== */
 let cur_=null,inkRaf=0;
 const clipFrame=(g,f,c)=>{g.beginPath();g.rect(c.x+c.z*f.ox,c.y+c.z*f.oy,c.z*f.cw,c.z*f.ch);g.clip()};
 const screenMap=(f,c)=>({sc:f.m.sc*c.z,x:c.x+c.z*(f.ox+f.m.x),y:c.y+c.z*(f.oy+f.m.y)});
 const ic_=document.createElement('canvas');let icK={};
 function drawInk(){cancelAnimationFrame(inkRaf);inkRaf=0;const g=ov.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,ov.width,ov.height);
  if(!F||shown!==i)return;const M=screenMap(F,C),L=S().ink;
  if(L&&L.length){if(icK.L!==L||icK.F!==F||icK.z!==C.z||icK.x!==C.x||icK.y!==C.y||icK.w!==ov.width||icK.h!==ov.height){
    if(ic_.width!==ov.width||ic_.height!==ov.height){ic_.width=ov.width;ic_.height=ov.height}
    const q=ic_.getContext('2d');q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,ic_.width,ic_.height);q.save();q.setTransform(dp,0,0,dp,0,0);clipFrame(q,F,C);inkDraw(q,L,M);q.restore();
    icK={L,F,z:C.z,x:C.x,y:C.y,w:ov.width,h:ov.height}}
   g.drawImage(ic_,0,0)}
  if(cur_){g.save();g.setTransform(dp,0,0,dp,0,0);clipFrame(g,F,C);inkDraw(g,[cur_],M);g.restore()}}
 const reqInk=()=>{if(!inkRaf)inkRaf=requestAnimationFrame(drawInk)};

 /* ===== historial: deshacer / rehacer por diapositiva ===== */
 const HIST=new Map(),hist=(s=S())=>{let h=HIST.get(s.id);if(!h){h={u:[],r:[]};HIST.set(s.id,h)}return h};
 const setInk=(s,L)=>{if(L&&L.length)s.ink=L;else delete s.ink;s.iv=(s.iv||0)+1;saveSl()};
 function commit(s,before,after){const h=hist(s);h.u.push(before);if(h.u.length>150)h.u.shift();h.r=[];setInk(s,after);syncHist()}
 function undo(){if(shown!==i)return;cancelInput();const h=hist();if(!h.u.length)return;h.r.push(S().ink||[]);setInk(S(),h.u.pop());drawInk();syncHist()}
 function redo(){if(shown!==i)return;cancelInput();const h=hist();if(!h.r.length)return;h.u.push(S().ink||[]);setInk(S(),h.r.pop());drawInk();syncHist()}
 function clr(){if(shown!==i)return;cancelInput();const L=S().ink;if(L&&L.length){commit(S(),L,[]);drawInk();T('Anotaciones borradas · puedes deshacer')}}

 /* ===== cámara: zoom y desplazamiento ===== */
 const ZMAX=6;
 function clampCam(){C.z=clamp(C.z,1,ZMAX);
  const ax=(o,len,V,v)=>{const s=len*C.z;return s<=V?(V-s)/2-o*C.z:clamp(v,V-(o+len)*C.z,-o*C.z)};
  if(C.z<=1.001){C={z:1,x:0,y:0};return}C.x=ax(F.ox,F.cw,W,C.x);C.y=ax(F.oy,F.ch,H,C.y)}
 function applyCam(){cam.style.transform=C.z===1?'none':'translate('+C.x+'px,'+C.y+'px) scale('+C.z+')';zb.hidden=C.z<1.02;zb.textContent=(Math.round(C.z*10)/10)+'× · Ajustar';reqInk();sharpen()}
 function resetCam(){C={z:1,x:0,y:0};det.hidden=true;applyCam()}
 let shT=0,shTok=0;
 function sharpen(){clearTimeout(shT);shTok++;if(C.z<1.15){det.hidden=true;return}
  shT=setTimeout(async()=>{const my=shTok,f=F,s=S();
   const x0=Math.max(f.ox,-C.x/C.z),y0=Math.max(f.oy,-C.y/C.z),x1=Math.min(f.ox+f.cw,(W-C.x)/C.z),y1=Math.min(f.oy+f.ch,(H-C.y)/C.z);if(x1-x0<2||y1-y0<2)return;
   const r={x:(x0-f.ox-f.m.x)/f.m.sc,y:(y0-f.oy-f.m.y)/f.m.sc,w:(x1-x0)/f.m.sc,h:(y1-y0)/f.m.sc};
   /* solo lo que pertenece a la diapositiva (sin asomar contenido vecino en las bandas) */
   const a0=Math.max(r.x,s.x),b0=Math.max(r.y,s.y),a1=Math.min(r.x+r.w,s.x+s.w),b1=Math.min(r.y+r.h,s.y+s.h);if(a1<=a0||b1<=b0)return;
   const q={x:a0,y:b0,w:a1-a0,h:b1-b0},cw=q.w*f.m.sc,ch=q.h*f.m.sc,k=Math.min(C.z*dp,3840/Math.max(cw,ch));
   try{const c=await renderRegion(q,Math.max(1,Math.round(cw*k)),Math.max(1,Math.round(ch*k)),bgNow());
    if(my!==shTok||!alive||f!==F||s!==S())return;
    det.width=c.width;det.height=c.height;det.getContext('2d').drawImage(c,0,0);
    det.style.cssText='left:'+(f.ox+f.m.x+q.x*f.m.sc)+'px;top:'+(f.oy+f.m.y+q.y*f.m.sc)+'px;width:'+cw+'px;height:'+ch+'px';det.hidden=false}catch(e){}},220)}

 /* ===== transiciones ===== */
 const TRK='lienzo-pres-trans',TRN={none:'Sin transición',soft:'Desvanecer',push:'Empujar',cover:'Cubrir',wipe:'Barrido',rise:'Deslizar vertical',zin:'Acercar',zout:'Alejar',cam:'Cámara sobre el lienzo',auto:'Automáticas aleatorias'};
 let trMode='soft',lastFx='';try{const v=localStorage.getItem(TRK);if(TRN[v])trMode=v}catch(e){}
 const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
 function snapshot(src,f,c,ink){const k=document.createElement('canvas');k.width=ov.width;k.height=ov.height;const g=k.getContext('2d');g.setTransform(dp,0,0,dp,0,0);g.fillStyle='#000';g.fillRect(0,0,W,H);
  g.save();g.translate(c.x,c.y);g.scale(c.z,c.z);g.drawImage(src,f.ox,f.oy,f.cw,f.ch);g.restore();
  g.save();clipFrame(g,f,c);inkDraw(g,ink,screenMap(f,c));g.restore();return k}
 function stopAnim(){if(!anim)return;const a=anim;anim=null;cancelAnimationFrame(a.raf);clearTimeout(a.to);fx.hidden=true}
 function run(dur,draw){stopAnim();const a=anim={raf:0,to:0,t0:0},g=fx.getContext('2d');
  const frame=t=>{g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#000';g.fillRect(0,0,fx.width,fx.height);g.save();draw(g,t,fx.width,fx.height);g.restore()};
  frame(0);fx.hidden=false;
  const step=now=>{if(anim!==a)return;if(!a.t0)a.t0=now;const t=Math.min(1,(now-a.t0)/dur);frame(t);if(t<1)a.raf=requestAnimationFrame(step);else stopAnim()};
  a.raf=requestAnimationFrame(step);a.to=setTimeout(()=>{if(anim===a)stopAnim()},dur+600)}
 const FX={
  soft:(A,B)=>[160,(g,t,w,h)=>{const e=ease(t);g.drawImage(A,0,0);g.globalAlpha=e;g.drawImage(B,0,0)}],
  push:(A,B,d)=>[240,(g,t,w,h)=>{const e=ease(t);g.drawImage(A,-d*e*w,0);g.drawImage(B,d*(1-e)*w,0)}],
  rise:(A,B,d)=>[240,(g,t,w,h)=>{const e=ease(t);g.drawImage(A,0,-d*e*h);g.drawImage(B,0,d*(1-e)*h)}],
  zin:(A,B)=>[240,(g,t,w,h)=>{const e=ease(t),a=1+.35*e,b=.72+.28*e;g.drawImage(A,w*(1-a)/2,h*(1-a)/2,w*a,h*a);g.globalAlpha=e;g.drawImage(B,w*(1-b)/2,h*(1-b)/2,w*b,h*b)}],
  cover:(A,B,d)=>[240,(g,t,w,h)=>{const e=ease(t);g.drawImage(A,0,0);g.drawImage(B,d*(1-e)*w,0)}],
  wipe:(A,B,d)=>[260,(g,t,w,h)=>{const e=ease(t);g.drawImage(A,0,0);g.beginPath();g.rect(d>0?0:(1-e)*w,0,e*w,h);g.clip();g.drawImage(B,0,0)}],
  zout:(A,B)=>[240,(g,t,w,h)=>{const e=ease(t),b=1.35-.35*e;g.drawImage(A,0,0);g.globalAlpha=e;g.drawImage(B,w*(1-b)/2,h*(1-b)/2,w*b,h*b)}]};
 /* vuelo de cámara: se aleja por el lienzo real y se acerca a la siguiente diapositiva */
 const FM=new Map();
 const viewOf=f=>({x:-(f.ox+f.m.x)/f.m.sc,y:-(f.oy+f.m.y)/f.m.sc,w:W/f.m.sc});
 function flightMap(a,b){if(a>b)[a,b]=[b,a];const sa=SL.slides[a],sb=SL.slides[b],key=sa.id+'|'+(sa.rev||0)+'|'+sb.id+'|'+(sb.rev||0)+'|'+W+'x'+H;let o=FM.get(key);if(o)return o;
  const va=viewOf(frameOf(a)),vb=viewOf(frameOf(b)),R=H/W;
  const x0=Math.min(va.x,vb.x),y0=Math.min(va.y,vb.y),x1=Math.max(va.x+va.w,vb.x+vb.w),y1=Math.max(va.y+va.w*R,vb.y+vb.w*R);
  let U={x:x0,y:y0,w:x1-x0,h:y1-y0};const small=Math.min(va.w,vb.w);
  if(U.w/small>9||U.h/(small*R)>9)o={U:null,p:Promise.resolve(null)};
  else{U={x:U.x-U.w*.12,y:U.y-U.h*.12,w:U.w*1.24,h:U.h*1.24};const k=1600/Math.max(U.w,U.h);
   o={U,p:renderRegion(U,Math.max(1,Math.round(U.w*k)),Math.max(1,Math.round(U.h*k)),bgNow()).catch(()=>{FM.delete(key);return null})}}
  FM.set(key,o);while(FM.size>4)FM.delete(FM.keys().next().value);return o}
 async function flight(ja,jb,fa,fb,A,B){
  const va=viewOf(fa),vb=viewOf(fb);
  const R=H/W,ca={x:va.x+va.w/2,y:va.y+va.w*R/2},cb={x:vb.x+vb.w/2,y:vb.y+vb.w*R/2};
  const o=flightMap(ja,jb),U=o.U;if(!U)return null;
  const M=await Promise.race([o.p,new Promise(r=>setTimeout(()=>r(null),90))]);
  if(!M)return null;
  const dist=Math.hypot(cb.x-ca.x,cb.y-ca.y),peak=Math.max(va.w,vb.w,Math.min(U.w,dist*1.15+Math.max(va.w,vb.w)*.35)),la=Math.log(va.w),lb=Math.log(vb.w),bump=Math.max(0,Math.log(peak)-(la+lb)/2);
  return[620,(g,t,w,h)=>{const e=ease(t),vw=Math.exp(la+(lb-la)*e+bump*Math.sin(Math.PI*e)),cx=ca.x+(cb.x-ca.x)*e,cy=ca.y+(cb.y-ca.y)*e,s=w/vw,lx=cx-vw/2,ly=cy-vw*R/2;
   g.fillStyle=bgNow();g.fillRect(0,0,w,h);g.imageSmoothingQuality='high';g.drawImage(M,(U.x-lx)*s,(U.y-ly)*s,U.w*s,U.h*s);
   const fa_=Math.max(0,1-t/.16),fb_=Math.max(0,(t-.84)/.16);
   if(fa_){g.globalAlpha=fa_;g.drawImage(A,0,0)}if(fb_){g.globalAlpha=fb_;g.drawImage(B,0,0)}}]}
 function pickFx(){if(trMode==='cam'||FX[trMode])return trMode;
  const pool=['cam','cam','push','cover','wipe','rise','zin','zout','soft'].filter(x=>x!==lastFx);return lastFx=pool[Math.floor(Math.random()*pool.length)]}

 /* ===== mostrar / navegar ===== */
 let loadT=0,hiT=0,prev=null;
 function paintBase(c,f){base.width=c.width;base.height=c.height;base.getContext('2d').drawImage(c,0,0);base.style.cssText='left:'+f.ox+'px;top:'+f.oy+'px;width:'+f.cw+'px;height:'+f.ch+'px'}
 async function show(dir){const my=++tok;stopAnim();cancelInput();closeBar();menu.hidden=true;
  if(shown>=0&&!prev&&base.width>1)prev={s:SL.slides[shown],A:dir?snapshot(base,F,C,SL.slides[shown].ink):null,f:F};
  if(prev&&prev.A){const g=fx.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(prev.A,0,0);fx.hidden=false}
  shown=-1;perr.hidden=true;F=frameOf(i);resetCam();drawInk();syncUI();
  clearTimeout(loadT);loadT=setTimeout(()=>{if(my===tok)pv.classList.add('loading')},250);
  try{const c=await render(i);if(my!==tok||!alive)return;
   let fxp=null;const f=F,p=prev;
   if(dir&&p&&p.A&&trMode!=='none'){const B=snapshot(c,f,C,S().ink);let kind=pickFx();
    if(kind==='cam'){fxp=await flight(SL.slides.indexOf(p.s),i,p.f,f,p.A,B);if(my!==tok||!alive)return;if(!fxp)kind=trMode==='cam'?'soft':'zout'}
    if(!fxp)fxp=FX[kind](p.A,B,dir)}
   clearTimeout(loadT);pv.classList.remove('loading');prev=null;
   if(fxp)run(fxp[0],fxp[1]);else fx.hidden=true;
   paintBase(c,f);base.hidden=false;shown=i;drawInk();preload();
  }catch(e){if(my===tok){clearTimeout(loadT);pv.classList.remove('loading');prev=null;fx.hidden=true;base.hidden=true;perr.hidden=false;console.error(e)}}}
 const go=d=>{if(d>0&&i===n-1){end();T('Fin de la presentación');return}const j=clamp(i+d,0,n-1);if(j===i){hud();return}cancelInput();i=j;hud();show(d)};
 const jump=j=>{j=clamp(j,0,n-1);if(j===i){hud();return}const d=j>i?1:-1;cancelInput();i=j;hud();show(d)};

 /* ===== interfaz ===== */
 const SV=(d,w=20)=>'<svg viewBox="0 0 24 24" width="'+w+'" height="'+w+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>';
 const IC={nav:SV('<path d="M9 11V5.5a1.5 1.5 0 013 0V10m0-1.5a1.5 1.5 0 013 0V11m0-1a1.5 1.5 0 013 0v5a6 6 0 01-6 6h-1.5a6 6 0 01-4.7-2.3L4 15.5a1.6 1.6 0 012.5-2L9 16"/>'),laser:SV('<circle cx="12" cy="12" r="3.2" fill="currentColor"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"/>'),pen:SV('<path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 013 3L8 19z"/><path d="M14.5 6.5l3 3"/>'),hl:SV('<path d="M9 14l7-7 3.5 3.5-7 7H9z"/><path d="M9 14l-3.5 3.5V20h4.5l2.5-2"/><path d="M3 21h6" stroke-width="2.6"/>'),
  er:SV('<path d="M7 21h11M5.2 13.3l7.6-7.6a2 2 0 012.8 0l2.7 2.7a2 2 0 010 2.8L11.7 19H8.6l-3.4-3.4a2 2 0 010-2.3z"/><path d="M9.5 9l6 6"/>'),
  undo:SV('<path d="M9 7L4 12l5 5"/><path d="M4 12h10a6 6 0 016 6"/>'),redo:SV('<path d="M15 7l5 5-5 5"/><path d="M20 12H10a6 6 0 00-6 6"/>'),
  trash:SV('<path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13"/>'),close:SV('<path d="M6 6l12 12M18 6L6 18"/>'),
  grid:SV('<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>'),
  fx:SV('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>')};
 const mkB=(cls,label,ico,fn)=>{const b=E('button',cls);b.type='button';b.innerHTML=ico;b.title=label;b.setAttribute('aria-label',label);b.onclick=e=>{e.stopPropagation();fn()};return b};
 const top=E('div','ptop'),num=E('span','num');
 const xb=mkB('','Salir de la presentación',IC.close,()=>end()),ub=mkB('','Deshacer',IC.undo,()=>{undo();hud()}),rb=mkB('','Rehacer',IC.redo,()=>{redo();hud()}),gb=mkB('','Vista de diapositivas',IC.grid,()=>openOvw()),fb=mkB('','Transiciones',IC.fx,()=>toggleMenu());
 ub.dataset.a='undo';rb.dataset.a='redo';gb.dataset.a='grid';fb.dataset.a='fx';
 const tl=E('div','grp'),tr=E('div','grp');tl.append(xb,num);tr.append(ub,rb,gb,fb);top.append(tl,tr);
 const zb=mkB('zreset','Quitar zoom','',()=>{resetCam();hud()});zb.hidden=true;
 const load=E('div','pload');
 const perr=mkB('perr','Reintentar','',()=>show(0));perr.textContent='No se pudo cargar esta diapositiva · Reintentar';perr.hidden=true;
 const menu=E('div','pmenu');menu.hidden=true;
 let mView='';
 const ppb=E('div','ppb');
 const pb=mkB('','Lápiz y herramientas','',()=>openMenu('pen')),sb=mkB('','Ver todas las diapositivas',SV('<rect x="3" y="4" width="7" height="6"/><rect x="14" y="4" width="7" height="6"/><rect x="3" y="14" width="7" height="6"/><rect x="14" y="14" width="7" height="6"/>',22),()=>openOvw()),mb=mkB('','Más opciones',SV('<circle cx="5" cy="12" r="2.2"/><circle cx="12" cy="12" r="2.2"/><circle cx="19" cy="12" r="2.2"/>',26),()=>openMenu('more'));
 pb.dataset.a='pen';sb.dataset.a='grid';mb.dataset.a='more';
 const av=mkB('','Diapositiva anterior',SV('<path d="M15 5l-7 7 7 7"/>',22),()=>{menu.hidden=true;go(-1);hud()}),sg=mkB('','Diapositiva siguiente',SV('<path d="M9 5l7 7-7 7"/>',22),()=>{menu.hidden=true;go(1);hud()});
 av.dataset.a='prev';sg.dataset.a='next';ppb.append(av,pb,sb,mb,sg);
 const hideMenu=()=>{menu.hidden=true;hud()};
 function item(ico,label,fn,o={}){const b=mkB(o.on?'on':'',label,ico,fn);b.removeAttribute('title');const t=E('span',null,label);b.append(t);if(o.sub)b.append(E('small',null,o.sub));b.disabled=!!o.off;menu.append(b)}
 function renderMenu(){menu.innerHTML='';const ln=()=>menu.append(E('i','ln')),v=mView;
  if(v==='pen'){const pick=k=>()=>{setTool(tool===k?'nav':k);hideMenu()};
   const tg=E('div','tools');
   for(const[k,lb]of[['laser','Láser'],['pen','Pluma'],['hl','Resaltador'],['er','Borrador']]){const b=mkB(tool===k?'on':'',lb,IC[k],pick(k));b.append(E('span',null,lb));tg.append(b)}
   menu.append(tg);   const cs=E('div','cols'),isH=tool==='hl';
   COLS.forEach(([nm,c],q)=>{const b=mkB(q===(isH?hlC:penC)?'on':'',nm,'',()=>{if(isH)hlC=q;else{penC=q}setTool(isH?'hl':'pen');hideMenu()});b.style.setProperty('--c',dispC(c));cs.append(b)});
   menu.append(cs);ln();
   item(IC.trash,'Borrar todo en esta diapositiva',()=>{clr();hideMenu()},{off:!(S().ink||[]).length})}
  else if(v==='more'){const h=hist();
   item('','Siguiente',()=>{hideMenu();go(1)},{sub:(i+1)+' / '+n});
   item('','Anterior',()=>{hideMenu();go(-1)},{off:i===0});
   ln();
   item(IC.undo,'Deshacer',()=>{undo();renderMenu()},{off:!h.u.length});
   item(IC.redo,'Rehacer',()=>{redo();renderMenu()},{off:!h.r.length});
   ln();
   item(IC.fx,'Transiciones',()=>{mView='fx';renderMenu()},{sub:TRN[trMode]+'  ›'});
   item(IC.grid,'Ver todas las diapositivas',()=>openOvw());
   if(C.z>1.01)item('','Quitar zoom',()=>{resetCam();hideMenu()});
   if(tool!=='nav')item(IC.nav,'Dejar de dibujar',()=>{setTool('nav');hideMenu()});
   ln();
   item(IC.close,'Finalizar presentación',()=>end())}
  else{item('','‹  Transiciones',()=>{mView='more';renderMenu()});ln();
   for(const k in TRN)item('',TRN[k],()=>{trMode=k;lastFx='';try{localStorage.setItem(TRK,k)}catch(e){}hideMenu();T('Transición: '+TRN[k])},{on:k===trMode})}
  menu.scrollTop=0}
 function openMenu(v){cancelInput();if(!menu.hidden&&(mView===v||(v==='more'&&mView==='fx'))){hideMenu();return}mView=v;renderMenu();menu.hidden=false;hud()}
 for(const t of['pointerdown','pointermove','pointerup','wheel'])menu.addEventListener(t,e=>e.stopPropagation(),{passive:true});
 new MutationObserver(()=>{pv.classList.toggle('pmo',!menu.hidden);pb.classList.toggle('on',!menu.hidden&&mView==='pen');mb.classList.toggle('on',!menu.hidden&&mView!=='pen')}).observe(menu,{attributes:true,attributeFilter:['hidden']});
 const ovw=E('div','povw'),ovh=E('div','h'),ovt=E('b',null,'Diapositivas'),ovx=mkB('','Ocultar diapositivas',IC.close,()=>closeOvw()),ovg=E('div','g');
 ovh.append(ovt,ovx);ovw.append(ovh,ovg);ovw.hidden=true;
 function openOvw(){cancelInput();stopAnim();menu.hidden=true;closeBar();ovwOpen=true;ovg.innerHTML='';
  SL.slides.forEach((s,j)=>{const it=E('button','it'+(j===i?' on':''));it.type='button';it.setAttribute('aria-label','Ir a la diapositiva '+(j+1));
   const im=E('div','im');im.style.aspectRatio=String(sasp(s));const img=E('img');img.alt='';im.append(img);
   const lb=E('span',null,(j+1)+(s.title?' · '+s.title:''));it.append(im,lb);it.onclick=e=>{e.stopPropagation();closeOvw();jump(j)};ovg.append(it);thumb(s,img)});
  ovw.hidden=false;requestAnimationFrame(()=>ovg.children[i]?.scrollIntoView({block:'center'}))}
 function closeOvw(){ovwOpen=false;ovw.hidden=true;ovg.innerHTML='';hud()}
 for(const t of['pointerdown','pointermove','pointerup','wheel'])ovw.addEventListener(t,e=>e.stopPropagation(),{passive:true});

 const COLS=[['Negro','#111111'],['Rojo oscuro','#c00000'],['Rojo','#ff0000'],['Naranja','#ffc000'],['Amarillo','#ffee00'],['Verde','#00b050'],['Turquesa','#009999'],['Celeste','#00b0f0'],['Azul','#0070c0'],['Azul marino','#002060'],['Morado','#7030a0']],PEN=COLS,HL=COLS;
 const tray=E('div','bar2'),row2=E('div','pal'),tb=E('button','fab');tb.type='button';tb.title='Herramientas (L láser · P lápiz · H resaltador · E borrador)';tb.setAttribute('aria-label','Herramientas');
 const TOOLS=[['nav','Mover',IC.nav],['laser','Láser',IC.laser],['pen','Lápiz',IC.pen],['hl','Resaltador',IC.hl],['er','Borrador',IC.er]],tbs={};
 for(const[k,lb,ico]of TOOLS){const b=mkB('tl',lb,ico,()=>{setTool(k);palOpen=(k==='pen'||k==='hl');clearTimeout(palT);if(palOpen)palT=setTimeout(()=>{palOpen=false;paintRow2()},5000);closeBar()});b.dataset.t=k;tbs[k]=b;tray.append(b)}
 const cb=mkB('tl','Borrar anotaciones',IC.trash,()=>{clr();closeBar()});cb.dataset.t='clear';
 tray.append(E('i','sep'),cb);
 pv.append(load,perr,top,zb,menu,tray,row2,tb,ppb,ovw);
 const curC=()=>tool==='hl'?HL[hlC][1]:PEN[penC][1];
 const dispC=c=>c==='#111111'&&dk()?'#f5f5f5':c;
 function paintRow2(){row2.innerHTML='';row2.style.display=(palOpen&&(tool==='pen'||tool==='hl'))?'flex':'none';if(row2.style.display==='none')return;(tool==='pen'?PEN:HL).forEach(([nm,c],q)=>{const b=mkB('swb',nm,'',()=>{if(tool==='pen')penC=q;else hlC=q;palOpen=false;paintRow2();fabIco()});b.style.setProperty('--c',dispC(c));b.classList.toggle('on',q===(tool==='pen'?penC:hlC));row2.append(b)})}
 function fabIco(){const m={nav:IC.pen,laser:IC.laser,pen:IC.pen,hl:IC.hl,er:IC.er};pb.innerHTML=m[tool]+((tool==='pen'||tool==='hl')?'<i class="dot" style="background:'+dispC(curC())+'"></i>':'')}
 function setTool(k){cancelInput();tool=k;for(const q in tbs)tbs[q].classList.toggle('on',q===k);paintRow2();pv.classList.toggle('drawing',k!=='nav');tb.classList.toggle('on',k!=='nav');if(k!=='laser'){lzPts.length=0;lzOn=false;lzGo()}fabIco();hud()}
 function closeBar(){trayOpen=false;pv.classList.remove('tops');clearTimeout(barT);tray.classList.remove('on');tb.classList.remove('open');paintRow2()}
 const armBar=()=>{clearTimeout(barT);if(trayOpen)barT=setTimeout(()=>{if(trayOpen)closeBar()},4500)};tray.addEventListener('pointerdown',armBar);top.addEventListener('pointerdown',armBar);
 tb.onclick=e=>{e.stopPropagation();palOpen=false;menu.hidden=true;trayOpen=!trayOpen;tray.classList.toggle('on',trayOpen);pv.classList.toggle('tops',trayOpen);tb.classList.toggle('open',trayOpen);paintRow2();armBar();hud()};
 function hud(){pv.classList.add('hud');clearTimeout(hudT);hudT=setTimeout(()=>{if(tool==='nav'&&!trayOpen&&menu.hidden)pv.classList.remove('hud')},2600)}
 function syncHist(){const h=hist();ub.disabled=!h.u.length;rb.disabled=!h.r.length}
 function syncUI(){av.disabled=i===0;num.textContent=(i+1)+' / '+n;syncHist()}

 /* ===== láser ===== */
 const lzPts=[];let lzRaf=0,lzOn=false,lzX=0,lzY=0,lzTouch=false,erOn=false,erX=0,erY=0;
 const erR=()=>Math.max(11,F.ch*.028),LZ_LIFE=240;
 function lzLoop(){const g=lz.getContext('2d'),now=performance.now();g.setTransform(dp,0,0,dp,0,0);g.clearRect(0,0,W,H);g.save();clipFrame(g,F,C);
  while(lzPts.length&&now-lzPts[0].t>LZ_LIFE)lzPts.shift();
  const R=Math.max(5.5,Math.min(12,F.ch*.009));
  if(lzOn){const x=lzX,y=lzY;
   const gl=g.createRadialGradient(x,y,R*.6,x,y,R*2);gl.addColorStop(0,'rgba(255,40,40,.32)');gl.addColorStop(1,'rgba(255,0,0,0)');g.fillStyle=gl;g.beginPath();g.arc(x,y,R*2,0,7);g.fill();
   const cr=g.createRadialGradient(x-R*.28,y-R*.3,R*.05,x,y,R);cr.addColorStop(0,'#ff8a80');cr.addColorStop(.35,'#ff2a1f');cr.addColorStop(1,'#d90f0f');g.fillStyle=cr;g.beginPath();g.arc(x,y,R,0,7);g.fill();
   g.lineWidth=1;g.strokeStyle='rgba(255,255,255,.6)';g.beginPath();g.arc(x,y,R,0,7);g.stroke()}
  if(erOn){g.lineWidth=2;g.strokeStyle='rgba(20,20,20,.75)';g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.arc(erX,erY,erR(),0,7);g.fill();g.stroke()}
  g.restore();
  lzRaf=(alive&&(lzOn||lzPts.length||erOn))?requestAnimationFrame(lzLoop):0}
 function lzGo(){if(!lzRaf&&alive&&F)lzRaf=requestAnimationFrame(lzLoop)}

 /* ===== entrada: lápiz escribe, dedos navegan / hacen zoom, rechazo de palma ===== */
 let penSeen=!!window._lzPen,penUpAt=-1e9,act=null,nav=null,pinch=null,lp=0;const touches=new Map();
 const XY=e=>{const r=pv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 const toWorld=(x,y)=>{const M=screenMap(F,C);return[Math.round((x-M.x)/M.sc*1000)/1000,Math.round((y-M.y)/M.sc*1000)/1000]};
 const inFrame=(x,y)=>{const u=(x-C.x)/C.z-F.ox,v=(y-C.y)/C.z-F.oy;return u>=0&&v>=0&&u<=F.cw&&v<=F.ch};
 function eraseAt(x,y){const L=act.L;if(!L.length)return;const M=screenMap(F,C),R=erR();
  const keep=L.filter(st=>{const P=st.p,rr=R+st.w*M.sc/2;for(let q=0;q<P.length;q++){const a=P[q],b=P[q+1]||a,ax=M.x+a[0]*M.sc,ay=M.y+a[1]*M.sc,dx=(b[0]-a[0])*M.sc,dy=(b[1]-a[1])*M.sc,l2=dx*dx+dy*dy,t=l2?clamp(((x-ax)*dx+(y-ay)*dy)/l2,0,1):0;if(Math.hypot(x-(ax+t*dx),y-(ay+t*dy))<=rr)return false}return true});
  if(keep.length!==L.length){act.L=keep;S().ink=keep;reqInk()}}
 function beginAct(e,k){const[x,y]=XY(e);if(shown!==i||!inFrame(x,y))return false;stopAnim();
  act={id:e.pointerId,k,type:e.pointerType,before:S().ink||[],L:S().ink||[],s:S()};pv.classList.add('busy');menu.hidden=true;if(trayOpen)closeBar();if(palOpen){palOpen=false;paintRow2()}
  if(k==='er'){erOn=true;erX=x;erY=y;eraseAt(x,y);lzGo()}
  else if(k==='laser'){lzTouch=e.pointerType!=='mouse';lzOn=true;lzX=x;lzY=y;lzPts.push({x,y,t:performance.now()});lzGo()}
  else{const px=k==='hl'?Math.max(14,F.ch*.045):Math.max(2.6,F.ch*.0065);cur_={t:k,c:k==='hl'?HL[hlC][1]:PEN[penC][1],w:px/(F.m.sc*C.z),p:[toWorld(x,y)]};reqInk()}
  return true}
 function moveAct(e){const r=pv.getBoundingClientRect();let L=act.k==='er'||act.k==='laser'?[e]:(e.getCoalescedEvents&&e.getCoalescedEvents())||[];if(!L.length)L=[e];
  for(const c of L){const x=c.clientX-r.left,y=c.clientY-r.top;
   if(act.k==='er'){erX=x;erY=y;eraseAt(x,y);lzGo()}
   else if(act.k==='laser'){lzX=x;lzY=y;lzOn=inFrame(x,y);if(lzOn)lzPts.push({x,y,t:performance.now()});lzGo()}
   else if(cur_){const q=toWorld(x,y),l=cur_.p[cur_.p.length-1];if(Math.hypot(q[0]-l[0],q[1]-l[1])*F.m.sc*C.z<1.2)continue;cur_.p.push(q);reqInk()}}}
 function endAct(keep){const a=act;if(!a)return;act=null;pv.classList.remove('busy');erOn=false;
  if(a.k==='laser'){if(a.type!=='mouse'||!keep)lzOn=false}
  else if(a.k==='er'){if(a.L!==a.before){a.s.ink=a.before;commit(a.s,a.before,a.L)}}
  else if(cur_){const st=cur_;cur_=null;if(keep)commit(a.s,a.before,a.before.concat([st]))}
  lzGo();reqInk()}
 function cancelInput(){clearTimeout(lp);if(act)endAct(act.k==='er'||act.type==='pen');nav=null;pinch=null;touches.clear()}
 function startPinch(){const P=[...touches.values()];pinch={d:Math.hypot(P[0].x-P[1].x,P[0].y-P[1].y)||1,x:(P[0].x+P[1].x)/2,y:(P[0].y+P[1].y)/2,C:{...C}}}
 function startNav(e){const[x,y]=XY(e);nav={id:e.pointerId,x,y,type:e.pointerType,t0:performance.now(),C:{...C},moved:false};clearTimeout(lp);
  if(tool==='nav'&&!(e.pointerType==='touch'&&penSeen))lp=setTimeout(()=>{if(nav&&!nav.moved&&!pinch){nav=null;try{navigator.vibrate&&navigator.vibrate(25)}catch(_){}end()}},800)}
 const UI='button,.bar2,.pal,.fab,.ptop,.ppb,.pmenu,.povw';
 on(pv,'pointerdown',e=>{if(ovwOpen||e.target.closest(UI))return;e.preventDefault();
  if(!menu.hidden){menu.hidden=true;return}
  try{pv.setPointerCapture(e.pointerId)}catch(_){}
  if(e.pointerType==='pen'){
   if(!penSeen){penSeen=window._lzPen=true;T('Lápiz detectado: escribe con el lápiz y navega con los dedos')}
   if(act&&act.type==='pen')return;
   if(act)endAct(false);clearTimeout(lp);nav=null;pinch=null;touches.clear();
   beginAct(e,(e.buttons&32)?'er':(tool==='nav'?'pen':tool));return}
  if(e.pointerType==='touch'){
   if((act&&act.type==='pen')||performance.now()-penUpAt<1200)return;
   const[x,y]=XY(e);touches.set(e.pointerId,{x,y});
   if(touches.size===2){clearTimeout(lp);if(act)endAct(act.k==='er');nav=null;stopAnim();startPinch();return}
   if(touches.size>2||pinch)return;
   /* con stylus, un dedo no dibuja: solo desliza para cambiar de diapositiva (el gesto exige recorrido rápido y horizontal) */
  }else if(e.button===1){startNav(e);clearTimeout(lp);return}else if(e.button!==0)return;
  if(act||nav)return;
  if(tool!=='nav'&&!(e.pointerType==='touch'&&penSeen&&tool!=='laser')){if(beginAct(e,tool))return}
  startNav(e)});
 on(pv,'pointermove',e=>{
  if(e.pointerType==='pen')penUpAt=performance.now();
  if(e.pointerType==='mouse'&&!ovwOpen){hud();if(tool==='laser'&&!act&&!nav){const[x,y]=XY(e);lzTouch=false;lzOn=!e.target.closest(UI)&&inFrame(x,y);lzX=x;lzY=y;if(lzOn)lzPts.push({x,y,t:performance.now()});lzGo()}}
  if(act&&e.pointerId===act.id){moveAct(e);return}
  const t=touches.get(e.pointerId);if(t){[t.x,t.y]=XY(e)}
  if(pinch){if(t&&touches.size>=2){const P=[...touches.values()],d=Math.hypot(P[0].x-P[1].x,P[0].y-P[1].y),mx=(P[0].x+P[1].x)/2,my=(P[0].y+P[1].y)/2,z=clamp(pinch.C.z*d/pinch.d,1,ZMAX),k=z/pinch.C.z;
    C={z,x:mx-(pinch.x-pinch.C.x)*k,y:my-(pinch.y-pinch.C.y)*k};clampCam();applyCam()}return}
  if(nav&&e.pointerId===nav.id){const[x,y]=XY(e),dx=x-nav.x,dy=y-nav.y;if(Math.hypot(dx,dy)>12){nav.moved=true;clearTimeout(lp)}
   if(nav.moved&&nav.C.z>1.01){C={z:nav.C.z,x:nav.C.x+dx,y:nav.C.y+dy};clampCam();applyCam()}}});
 const up=e=>{const cancelled=e.type==='pointercancel';
  if(e.pointerType==='pen')penUpAt=performance.now();
  if(act&&e.pointerId===act.id){touches.delete(e.pointerId);if(!cancelled&&act.k!=='laser'&&act.k!=='er')moveAct(e);endAct(!cancelled||act.type==='pen');return}
  const had=touches.delete(e.pointerId);
  if(pinch){if(touches.size===0){pinch=null;if(C.z<1.06)resetCam()}else if(had&&touches.size>=2)startPinch();return}
  if(!nav||e.pointerId!==nav.id)return;
  const g=nav;nav=null;clearTimeout(lp);if(cancelled)return;
  if(g.C.z>1.01){if(!g.moved)hud();return}
  const[x,y]=XY(e),dx=x-g.x,dy=y-g.y;
  if(tool!=='nav'&&!(g.type==='touch'&&penSeen))return;
  if(g.type==='touch'&&penSeen){if(Math.abs(dx)>90&&Math.abs(dx)>Math.abs(dy)*2&&performance.now()-g.t0<600)go(dx<0?1:-1);return}
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.3){go(dx<0?1:-1);return}
  if(Math.abs(dy)>60&&Math.abs(dy)>Math.abs(dx)){go(dy<0?1:-1);return}
  if(!g.moved){if(g.type==='touch'&&penSeen&&performance.now()-g.t0>600)return;if(y>H*.8){if(pv.classList.contains('hud')){clearTimeout(hudT);pv.classList.remove('hud')}else hud()}else if(x<W*.33)go(-1);else go(1)}};
 on(pv,'pointerup',up);on(pv,'pointercancel',up);
 on(pv,'pointerleave',e=>{if(tool==='laser'&&e.pointerType==='mouse'){lzOn=false;lzGo()}});
 on(pv,'contextmenu',e=>e.preventDefault());
 let whAt=0;
 on(pv,'wheel',e=>{if(ovwOpen)return;e.stopPropagation();e.preventDefault();if(act)return;
  if(e.ctrlKey){const[x,y]=XY(e),z=clamp(C.z*Math.exp(-e.deltaY*.01),1,ZMAX),k=z/C.z;C={z,x:x-(x-C.x)*k,y:y-(y-C.y)*k};clampCam();applyCam();return}
  if(C.z>1.01){C.x-=e.deltaX;C.y-=e.deltaY;clampCam();applyCam();return}
  const now=performance.now();if(Math.abs(e.deltaY)>20&&now-whAt>450){whAt=now;go(e.deltaY>0?1:-1)}},{passive:false});

 /* ===== teclado ===== */
 on(window,'keydown',e=>{if(document.querySelector('.es-md'))return;const k=e.key,l=k.toLowerCase(),mod=e.ctrlKey||e.metaKey;let h=true;
  if(k==='Escape'){if(ovwOpen)closeOvw();else if(!menu.hidden)menu.hidden=true;else if(C.z>1.01)resetCam();else if(tool!=='nav'||trayOpen){closeBar();setTool('nav')}else end()}
  else if(ovwOpen){if(l==='g')closeOvw();else h=false}
  else if(mod&&l==='z'){e.shiftKey?redo():undo()}
  else if(mod&&l==='y')redo();
  else if(mod)h=false;
  else if(k==='ArrowRight'||k==='ArrowDown'||k===' '||k==='PageDown'||k==='Enter'||l==='n')go(1);
  else if(k==='ArrowLeft'||k==='ArrowUp'||k==='PageUp'||k==='Backspace')go(-1);
  else if(k==='Home')jump(0);else if(k==='End')jump(n-1);
  else if(l==='l')setTool(tool==='laser'?'nav':'laser');else if(l==='p')setTool(tool==='pen'?'nav':'pen');else if(l==='h')setTool(tool==='hl'?'nav':'hl');else if(l==='e')setTool(tool==='er'?'nav':'er');
  else if(l==='c')clr();else if(l==='g')openOvw();else if(l==='q')end();else h=false;
  e.stopPropagation();if(h)e.preventDefault()},true);
 let popped=false,pushed=false;const push=()=>{if(!alive)return;try{history.pushState({pv:1},'');pushed=true;on(window,'popstate',()=>{popped=true;end()})}catch(e){}};
 if(pvBack)pvBack.then(push);else push();
 pvEsc=()=>{if(ovwOpen)closeOvw();else if(!menu.hidden)menu.hidden=true;else end()};
 let rz=0;on(window,'resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(!alive)return;cancelInput();measure();cache.clear();prev=null;shown=-1;base.width=1;show(0)},200)});
 on(document,'fullscreenchange',()=>{if(!document.fullscreenElement&&PV===pv&&pv._fs)end();if(document.fullscreenElement)pv._fs=true});
 function end(){if(PV!==pv)return;cancelInput();alive=false;PV=null;tok++;shTok++;stopAnim();flushStudy();
  for(const t of[hudT,barT,palT,preT,shT,rz,loadT])clearTimeout(t);cancelAnimationFrame(lzRaf);cancelAnimationFrame(inkRaf);
  for(const f of off.splice(0))f();
  pvEsc=null;try{if(pushed&&!popped&&history.state&&history.state.pv){pvBack=new Promise(r=>{const f=()=>{removeEventListener('popstate',f);pvBack=null;r()};addEventListener('popstate',f);setTimeout(f,800)});history.back()}}catch(e){}
  try{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}catch(e){}
  if(wl){wl.release().catch(()=>{});wl=null}
  if(natAwake)try{Promise.resolve(natAwake.allowSleep()).catch(()=>{})}catch(e){}
  pv.remove();cache.clear();
  if(!root.hidden){if(bd.querySelector('.sl-grid'))screenSlides();root.focus({preventScroll:true})}}
 measure();setTool('nav');syncUI();show(0)}

/* --- exportar a PowerPoint (.pptx) sin librerías externas --- */
const XH='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
const NSP='xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"';
const GRP='<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>';
const xe=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const RELS='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const fillLn='<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>';
const THEME=XH+'<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Lienzo"><a:themeElements><a:clrScheme name="Lienzo"><a:dk1><a:srgbClr val="222222"/></a:dk1><a:lt1><a:srgbClr val="FFFFFF"/></a:lt1><a:dk2><a:srgbClr val="1564C0"/></a:dk2><a:lt2><a:srgbClr val="FAFAF7"/></a:lt2><a:accent1><a:srgbClr val="1564C0"/></a:accent1><a:accent2><a:srgbClr val="D32F2E"/></a:accent2><a:accent3><a:srgbClr val="18854B"/></a:accent3><a:accent4><a:srgbClr val="7A1FA2"/></a:accent4><a:accent5><a:srgbClr val="E87616"/></a:accent5><a:accent6><a:srgbClr val="222222"/></a:accent6><a:hlink><a:srgbClr val="1564C0"/></a:hlink><a:folHlink><a:srgbClr val="7A1FA2"/></a:folHlink></a:clrScheme><a:fontScheme name="Lienzo"><a:majorFont><a:latin typeface="Calibri"/><a:ea typeface=""/><a:cs typeface=""/></a:majorFont><a:minorFont><a:latin typeface="Calibri"/><a:ea typeface=""/><a:cs typeface=""/></a:minorFont></a:fontScheme><a:fmtScheme name="Lienzo"><a:fillStyleLst>'+fillLn+fillLn+fillLn+'</a:fillStyleLst><a:lnStyleLst><a:ln w="6350">'+fillLn+'</a:ln><a:ln w="12700">'+fillLn+'</a:ln><a:ln w="19050">'+fillLn+'</a:ln></a:lnStyleLst><a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle></a:effectStyleLst><a:bgFillStyleLst>'+fillLn+fillLn+fillLn+'</a:bgFillStyleLst></a:fmtScheme></a:themeElements></a:theme>';
function pptxFiles(items,cx,cy,title){ /* items:[{png:Uint8Array,title}] */
 const enc=new TextEncoder(),F=[],add=(name,data)=>F.push({name,data:typeof data==='string'?enc.encode(data):data}),n=items.length;
 add('[Content_Types].xml',XH+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/><Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/><Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/><Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>'+items.map((_,i)=>'<Override PartName="/ppt/slides/slide'+(i+1)+'.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>').join('')+'<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/><Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/></Types>');
 add('_rels/.rels',XH+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="'+RELS+'/officeDocument" Target="ppt/presentation.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/><Relationship Id="rId3" Type="'+RELS+'/extended-properties" Target="docProps/app.xml"/></Relationships>');
 const now=new Date().toISOString().replace(/\.\d+Z$/,'Z');
 add('docProps/core.xml',XH+'<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>'+xe(title)+'</dc:title><dc:creator>InfiNote</dc:creator><dcterms:created xsi:type="dcterms:W3CDTF">'+now+'</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">'+now+'</dcterms:modified></cp:coreProperties>');
 add('docProps/app.xml',XH+'<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties"><Application>InfiNote</Application><Slides>'+n+'</Slides></Properties>');
 add('ppt/presentation.xml',XH+'<p:presentation '+NSP+' saveSubsetFonts="1"><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst><p:sldIdLst>'+items.map((_,i)=>'<p:sldId id="'+(256+i)+'" r:id="rId'+(i+2)+'"/>').join('')+'</p:sldIdLst><p:sldSz cx="'+cx+'" cy="'+cy+'"/><p:notesSz cx="6858000" cy="9144000"/></p:presentation>');
 add('ppt/_rels/presentation.xml.rels',XH+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="'+RELS+'/slideMaster" Target="slideMasters/slideMaster1.xml"/>'+items.map((_,i)=>'<Relationship Id="rId'+(i+2)+'" Type="'+RELS+'/slide" Target="slides/slide'+(i+1)+'.xml"/>').join('')+'<Relationship Id="rId'+(n+2)+'" Type="'+RELS+'/theme" Target="theme/theme1.xml"/></Relationships>');
 add('ppt/theme/theme1.xml',THEME);
 add('ppt/slideMasters/slideMaster1.xml',XH+'<p:sldMaster '+NSP+'><p:cSld><p:bg><p:bgRef idx="1001"><a:schemeClr val="bg1"/></p:bgRef></p:bg><p:spTree>'+GRP+'</p:spTree></p:cSld><p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/><p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst><p:txStyles><p:titleStyle/><p:bodyStyle/><p:otherStyle/></p:txStyles></p:sldMaster>');
 add('ppt/slideMasters/_rels/slideMaster1.xml.rels',XH+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="'+RELS+'/slideLayout" Target="../slideLayouts/slideLayout1.xml"/><Relationship Id="rId2" Type="'+RELS+'/theme" Target="../theme/theme1.xml"/></Relationships>');
 add('ppt/slideLayouts/slideLayout1.xml',XH+'<p:sldLayout '+NSP+' type="blank" preserve="1"><p:cSld name="En blanco"><p:spTree>'+GRP+'</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>');
 add('ppt/slideLayouts/_rels/slideLayout1.xml.rels',XH+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="'+RELS+'/slideMaster" Target="../slideMasters/slideMaster1.xml"/></Relationships>');
 items.forEach((it,i)=>{const k=i+1,nm=it.title||('Diapositiva '+k);
  add('ppt/slides/slide'+k+'.xml',XH+'<p:sld '+NSP+'><p:cSld name="'+xe(nm)+'"><p:bg><p:bgPr><a:solidFill><a:srgbClr val="'+it.bg+'"/></a:solidFill><a:effectLst/></p:bgPr></p:bg><p:spTree>'+GRP+'<p:pic><p:nvPicPr><p:cNvPr id="2" name="Lienzo '+k+'" descr="'+xe(nm)+'"/><p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="rId2"/><a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="'+cx+'" cy="'+cy+'"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr></p:pic></p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sld>');
  add('ppt/slides/_rels/slide'+k+'.xml.rels',XH+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="'+RELS+'/slideLayout" Target="../slideLayouts/slideLayout1.xml"/><Relationship Id="rId2" Type="'+RELS+'/image" Target="../media/image'+k+'.png"/></Relationships>');
  add('ppt/media/image'+k+'.png',it.png)});
 return F}
let expBusy=false;
/* ---------- Exportar: un solo diálogo (formato, calidad e interruptor de anotaciones) ---------- */
{const st=document.createElement('style');st.textContent=`
.es-md .xp-row{margin:0 0 4px}
.es-md .xp-l{font-size:11.5px;font-weight:650;letter-spacing:.06em;text-transform:uppercase;color:var(--m);margin:0 2px 8px}
.es-md .xp-seg{display:flex;gap:4px;padding:4px;background:var(--p2);border:1px solid var(--l);border-radius:14px}
.es-md .xp-seg button{flex:1;min-height:40px;padding:0 8px;border:0;background:transparent;border-radius:10px;font-weight:600;color:var(--m);transition:background .18s,color .18s}
.es-md .xp-seg button[aria-pressed=true]{background:var(--a);color:#0b1020}
.es-md .xp-h{font-size:12px;color:var(--m);margin:8px 2px 0;min-height:16px}
.es-md .xp-pv{position:relative;border-radius:14px;overflow:hidden;border:1px solid var(--l);background:var(--p2);display:grid;place-items:center}
.es-md .xp-pv canvas{display:block;width:100%;height:auto;max-height:190px;object-fit:contain}
.es-md .xp-pv .xp-tag{position:absolute;left:8px;top:8px;padding:3px 9px;border-radius:99px;background:rgba(0,0,0,.62);color:#fff;font-size:11.5px;font-weight:600;transition:background .2s}
.es-md .xp-pv.on .xp-tag{background:#1fa44a}
.es-md .xp-swr{width:100%;display:flex;align-items:center;gap:14px;text-align:left;min-height:70px;padding:12px 14px;border-radius:16px;background:var(--p2);justify-content:flex-start}
.es-md .xp-swr .tt{flex:1;min-width:0}.es-md .xp-swr .tt b{display:block;font-weight:650;color:var(--t)}
.es-md .xp-swr .tt small{display:block;color:var(--m);font-size:12px;font-weight:400;margin-top:2px;line-height:1.3}
.es-md .xp-tg{flex:none;position:relative;width:54px;height:32px;border-radius:16px;background:#5d626c;transition:background .22s}
.es-md .xp-tg::after{content:"";position:absolute;top:2px;left:2px;width:28px;height:28px;border-radius:50%;background:#fff;box-shadow:0 2px 5px rgba(0,0,0,.4);transition:transform .24s cubic-bezier(.3,.7,.3,1)}
.es-md .xp-swr[aria-checked=true] .xp-tg{background:#34c759}.es-md .xp-swr[aria-checked=true] .xp-tg::after{transform:translateX(22px)}
.es-md .xp-swr:disabled{opacity:.55}`;document.head.appendChild(st)}
const XP_Q={pdf:[1600,2400,3840],pptx:[1920,2560,3840]},XP_N=['Estándar','Alta','Máxima'];
const xpLoad=()=>{try{return JSON.parse(localStorage.getItem('lienzo-xp')||'{}')||{}}catch(e){return{}}};
async function exportSlides(){
 if(expBusy){T('Espera: se está generando el archivo');return}
 if(!SL.slides.length){T('Añade al menos una diapositiva');return}
 const inked=SL.slides.filter(x=>x.ink&&x.ink.length),nInk=inked.length,pf=xpLoad();
 let fmt=pf.f==='pptx'?'pptx':'pdf',q=[0,1,2].includes(pf.q)?pf.q:1,ink=nInk?pf.i!==false:false;
 const r=await modal('Exportar presentación',(b,ft,done)=>{
  const row=(lab)=>{const d=E('div','xp-row');d.append(E('div','xp-l',lab));b.append(d);return d};
  /* vista previa en vivo: primera diapositiva con anotaciones (o la primera) */
  const pvs=inked[0]||SL.slides[0],pv=E('div','xp-pv'),dc=E('canvas'),tag=E('div','xp-tag');pv.append(dc,tag);b.append(pv);
  let base=null;
  const paintPv=()=>{pv.classList.toggle('on',ink);tag.textContent=ink?'Con anotaciones':'Solo diapositivas';if(!base)return;dc.width=base.width;dc.height=base.height;const g=dc.getContext('2d');g.drawImage(base,0,0);if(ink&&pvs.ink)inkDraw(g,pvs.ink,inkMap(pvs,base.width,base.height))};
  paintPv();
  (async()=>{try{const w=640,h=Math.round(w/sasp(pvs));base=await renderRegion(pvs,w,h,bgNow());if(pv.isConnected)paintPv()}catch(e){}})();
  const seg=(lab,names,get,set)=>{const d=row(lab),g=E('div','xp-seg');g.setAttribute('role','group');const bs=names.map((n,i)=>{const x=E('button',null,n);x.type='button';x.onclick=()=>{set(i);up()};g.append(x);return x});d.append(g);const up=()=>bs.forEach((x,i)=>x.setAttribute('aria-pressed',get()===i?'true':'false'));up();return up};
  const hint=E('div','xp-h');
  const upHint=()=>{const L=XP_Q[fmt][q],A=asp();hint.textContent=(fmt==='pdf'?'PDF · una página por diapositiva · ':'PowerPoint (.pptx) · ')+L+' × '+Math.round(L/A)+' px'};
  const upF=seg('Formato',['PDF','PowerPoint'],()=>fmt==='pdf'?0:1,i=>{fmt=i?'pptx':'pdf';upHint()});
  seg('Calidad',XP_N,()=>q,i=>{q=i;upHint()});b.append(hint);upHint();
  const sw=E('button','xp-swr');sw.type='button';sw.setAttribute('role','switch');
  sw.innerHTML='<span class="tt"><b>Incluir anotaciones</b><small></small></span><span class="xp-tg"></span>';
  const sm=sw.querySelector('small');
  const upS=()=>{sw.setAttribute('aria-checked',ink?'true':'false');sm.textContent=nInk?(ink?'Lápiz, resaltador y todo lo dibujado sobre las diapositivas':'Solo las diapositivas, sin dibujos')+' · '+nInk+' de '+SL.slides.length+' con anotaciones':'Aún no hay dibujos sobre tus diapositivas';sw.disabled=!nInk;paintPv()};
  sw.onclick=()=>{if(!nInk)return;ink=!ink;upS()};upS();b.append(sw);
  ft.append(mbtn('Cancelar',()=>done(null)),mbtn('Exportar',()=>done(1),'pri','down'))},{sheet:innerWidth<600});
 if(!r)return;
 try{localStorage.setItem('lienzo-xp',JSON.stringify({f:fmt,q,i:ink}))}catch(e){}
 if(fmt==='pptx')exportFlowPptx(XP_Q.pptx[q],ink);else exportFlowPdf(XP_Q.pdf[q],ink)}
async function exportFlowPdf(v,withInk){
 if(!v)return;
 const an=withInk?'all':'none';
 const enc=new TextEncoder(),ni=noteInfo(),pages=[];bodyCache=null;
 if(expBusy)return;expBusy=true;try{for(let i=0;i<SL.slides.length;i++){T('Generando página '+(i+1)+' de '+SL.slides.length+'…');await sleep(30);const sl=SL.slides[i],a=sasp(sl),L=Math.max(1,v),pw=a>=1?L:Math.round(L*a),ph=a>=1?Math.round(L/a):L,c=await renderRegion(sl,pw,ph,bgNow());if(an!=='none'&&sl.ink)inkDraw(c.getContext('2d'),sl.ink.filter(k=>an==='all'||k.t===an),inkMap(sl,pw,ph));const bl=await toBlob(c,'image/jpeg',.92);if(!bl)throw new Error('jpg');pages.push({w:pw,h:ph,jpg:new Uint8Array(await bl.arrayBuffer())});c.width=c.height=1}
  const chunks=[],offs=[];let len=0;const put=x=>{const b=typeof x==='string'?enc.encode(x):x;chunks.push(b);len+=b.length};
  const obj=(id,body)=>{offs[id]=len;put(id+' 0 obj\n');put(body);put('\nendobj\n')};
  put('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');const n=pages.length;
  offs[1]=len;put('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  offs[2]=len;put('2 0 obj\n<< /Type /Pages /Count '+n+' /Kids ['+pages.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] >>\nendobj\n');
  pages.forEach((p,i)=>{const pid=3+i*3,cid=pid+1,iid=pid+2,W=+(p.w*.5).toFixed(2),H=+(p.h*.5).toFixed(2),st='q '+W+' 0 0 '+H+' 0 0 cm /Im0 Do Q';
   obj(pid,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+W+' '+H+'] /Resources << /XObject << /Im0 '+iid+' 0 R >> >> /Contents '+cid+' 0 R >>');
   obj(cid,'<< /Length '+st.length+' >>\nstream\n'+st+'\nendstream');
   offs[iid]=len;put(iid+' 0 obj\n<< /Type /XObject /Subtype /Image /Width '+p.w+' /Height '+p.h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+p.jpg.length+' >>\nstream\n');put(p.jpg);put('\nendstream\nendobj\n')});
  const tot=3+n*3,xr=len;put('xref\n0 '+tot+'\n0000000000 65535 f \n');for(let k=1;k<tot;k++)put(String(offs[k]).padStart(10,'0')+' 00000 n \n');
  put('trailer\n<< /Size '+tot+' /Root 1 0 R >>\nstartxref\n'+xr+'\n%%EOF');
  await download(new Blob(chunks,{type:'application/pdf'}),fileSafe(ni.name)+'.pdf');T('PDF exportado')}catch(e){console.error(e);T('No se pudo crear el PDF')}finally{expBusy=false}}
async function exportFlowPptx(v,withInk){
 if(!SL.slides.length){T('Añade al menos una diapositiva');return}
 if(!v)return;
 const ni=noteInfo(),pw=v,ph=Math.round(v/asp()),items=[];bodyCache=null;
 if(expBusy)return;expBusy=true;try{for(let i=0;i<SL.slides.length;i++){T('Generando diapositiva '+(i+1)+' de '+SL.slides.length+'…');await sleep(30);const sl=SL.slides[i],sa=sasp(sl),fw=SL.ratio?pw:Math.max(1,Math.round(Math.min(pw,ph*sa))),fh=SL.ratio?ph:Math.max(1,Math.round(fw/sa));let c=await renderRegion(sl,fw,fh,bgNow());if(withInk&&sl.ink)inkDraw(c.getContext('2d'),sl.ink,inkMap(sl,fw,fh));if(fw!==pw||fh!==ph){const c2=document.createElement('canvas');c2.width=pw;c2.height=ph;const g2=c2.getContext('2d');g2.fillStyle=bgNow();g2.fillRect(0,0,pw,ph);g2.drawImage(c,Math.round((pw-fw)/2),Math.round((ph-fh)/2));c.width=c.height=1;c=c2}const bl=await toBlob(c,'image/png');if(!bl)throw new Error('png');items.push({png:new Uint8Array(await bl.arrayBuffer()),title:SL.slides[i].title,bg:bgNow().slice(1)});c.width=c.height=1}
  const A=asp(),cx=A>=1?12192000:Math.round(12192000*A),cy=A>=1?Math.round(12192000/A):12192000,zip=zipMake(pptxFiles(items,cx,cy,ni.name));
  await download(new Blob([zip],{type:'application/vnd.openxmlformats-officedocument.presentationml.presentation'}),fileSafe(ni.name)+'.pptx');T('PowerPoint exportado')}catch(e){console.error(e);T('No se pudo crear el PowerPoint')}finally{expBusy=false}}

/* ======================= 3) ENSÉÑALO (técnica Feynman) ======================= */
const PAL={rojo:{n:'Rojo',u:'Alertas',h:'#D32F2E'},negro:{n:'Negro',u:'Texto y contornos',h:'#222222'},azul:{n:'Azul',u:'Texto principal',h:'#1564C0'},verde:{n:'Verde',u:'Normalidad',h:'#18854B'},naranja:{n:'Naranja',u:'Relaciones',h:'#E87616'},morado:{n:'Morado',u:'Mecanismos',h:'#7A1FA2'},amarillo:{n:'Amarillo',u:'Destacar',h:'#F2B900'},celeste:{n:'Celeste',u:'Detalles',h:'#12A5E0'},rosado:{n:'Rosado',u:'Ejemplos',h:'#E0408A'},cafe:{n:'Café',u:'Estructuras',h:'#8A5433'},turquesa:{n:'Turquesa',u:'Procesos',h:'#0C9C97'},gris:{n:'Gris',u:'Notas',h:'#7D848C'}};
let SLOTS=['rojo','negro','azul','verde'];
const slotsReady=kvGet('teach-slots-2').then(v=>{if(Array.isArray(v)&&v.length===4&&v.every(k=>PAL[k]))SLOTS=v}).catch(()=>{});
let tbDark=null;const tcDark=()=>tbDark!==null?tbDark:(typeof dark!=='undefined'&&dark);
const inkCol=k=>(k==='negro'&&tcDark())?'#F2F2F2':(PAL[k]||PAL.negro).h;
const PENW=[2,3,4,6,12],ERSW=[[30,30],[55,150],[150,55]];
const PENN=['Marcador extrafino · 2 mm','Marcador fino · 3 mm','Marcador medio · 4 mm','Marcador grueso · 6 mm','Marcador jumbo · 12 mm'],ERSN=['Dedo · 3 cm','Borrador vertical · 5,5 × 15 cm','Borrador horizontal · 15 × 5,5 cm'];
function stampE(g,w,h,x0,y0,x1,y1){const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)/(Math.min(w,h)/4)));g.fillStyle='#000';g.beginPath();for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n-w/2,y=y0+(y1-y0)*i/n-h/2;g.roundRect?g.roundRect(x,y,w,h,Math.min(w,h)*.18):g.rect(x,y,w,h)}g.fill()}
function drawStrokes(g,list){for(const s of list){if(s.t==='clr'){g.save();g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,g.canvas.width,g.canvas.height);g.restore();continue}
 if(s.r){g.globalCompositeOperation='destination-out';const q=s.p;for(let i=0;i<q.length;i+=2)stampE(g,s.r[0],s.r[1],q[Math.max(0,i-2)],q[Math.max(1,i-1)],q[i],q[i+1]);continue}
 g.globalCompositeOperation=s.t==='e'?'destination-out':'source-over';g.strokeStyle=s.t==='e'?'#000':inkCol(s.c);g.lineWidth=s.w;g.lineCap='round';g.lineJoin='round';const p=s.p;g.beginPath();g.moveTo(p[0],p[1]);
 if(p.length<4)g.lineTo(p[0]+.01,p[1]);else{for(let i=2;i<p.length-2;i+=2)g.quadraticCurveTo(p[i],p[i+1],(p[i]+p[i+2])/2,(p[i+1]+p[i+3])/2);g.lineTo(p[p.length-2],p[p.length-1])}g.stroke()}g.globalCompositeOperation='source-over'}

async function openTeach(){
 await slotsReady;bodyCache=null;
 /* v206: solo pizarra, 2,40 m × 1,20 m */
 teachBoard({x:0,y:0,w:2400,h:1200},false)}

function teachBoard(rect,hasRef){
 const bw=rect.w,bh=rect.h;let mode='draw',ghost=.4,tool_='pen',col=0,pw=1,box=null,ew=1,strokes_=[],redo_=[],cur_=null,V={x:0,y:0,z:1},z0=1,zmin=.1,zmax=40;
 const ptrs=new Map();let penSeen=false,gest=null,refImg=null,ghostImg=null,SW=0,SH=0,dpr=Math.min(devicePixelRatio||1,2);
 openRoot();KEYH=null;
 tbDark=typeof dark!=='undefined'&&!!dark;try{const v=localStorage.getItem('lienzo-pizarra');if(v==='oscuro')tbDark=true;else if(v==='blanco')tbDark=false}catch(e){}
 const bgB=()=>tbDark?'#20242B':'#FAFAF7';
 const thB=ibtn('close',()=>{tbDark=!tbDark;try{localStorage.setItem('lienzo-pizarra',tbDark?'oscuro':'blanco')}catch(e){}theme();paintAll();sync()},'');
 function theme(){const d='viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"';
  thB.innerHTML=tbDark?'<svg '+d+'><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8"/></svg>':'<svg '+d+'><path d="M20 14.5A8.5 8.5 0 019.5 4a8.5 8.5 0 1010.5 10.5z"/></svg>';
  const l=tbDark?'Pizarra blanca':'Pizarra oscura';thB.title=l;thB.setAttribute('aria-label',l);stage.style.background=tbDark?'radial-gradient(120% 100% at 50% 30%,#181a1f,#0a0b0d)':'radial-gradient(120% 100% at 50% 30%,#eef0f2,#d6d9de)'}
 /* v208: pantalla completa */
 let ownFs=false;
 const sv=d=>'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
 function setFull(on){root.classList.toggle('tc-full',on);
  try{if(on){if(!document.fullscreenElement&&document.documentElement.requestFullscreen){ownFs=true;document.documentElement.requestFullscreen({navigationUI:'hide'}).catch(()=>{ownFs=false})}}
   else if(ownFs){ownFs=false;if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}}catch(e){}}
 const onFs=()=>{if(!document.fullscreenElement&&ownFs){ownFs=false;root.classList.remove('tc-full')}};
 document.addEventListener('fullscreenchange',onFs);
 const fsB=ibtn('close',()=>setFull(true),'Pantalla completa');fsB.innerHTML=sv('M8 3.5H3.5V8M16 3.5h4.5V8M8 20.5H3.5V16M16 20.5h4.5V16');
 const exB=ibtn('close',()=>setFull(false),'Salir de pantalla completa','tc-exit');exB.innerHTML=sv('M3.5 8.5h5v-5M20.5 8.5h-5v-5M3.5 15.5h5v5M20.5 15.5h-5v5');
 const undoB=ibtn('undo',()=>undo(),'Deshacer'),redoB=ibtn('redo',()=>redoF(),'Rehacer'),expB=ibtn('down',exportBoard,'Guardar PNG'),clrB=ibtn('trash',clearAll,'Borrar todo','dng');
 header('Enséñalo',{sub:'Explícalo con tus palabras, sin mirar',actions:[fsB,thB,undoB,redoB,expB,clrB]});root.classList.add('tc-scr');
 const b=body(true);
 const strip=E('div','tc-strip'),seg=E('div','tc-seg'),mk=(id,ico,txt)=>{const x=E('button');x.type='button';x.innerHTML=ic(ico,17)+'<span>'+txt+'</span>';x.onclick=()=>setMode(id);x.dataset.m=id;return x};
 seg.append(mk('draw','pen','Pizarra'));if(hasRef)seg.append(mk('over','eye','Comparar'),mk('ref','board','Apunte'));strip.append(seg);
 const gh=E('div','tc-gh');gh.hidden=true;const gs=E('input');gs.type='range';gs.min=10;gs.max=90;gs.value=ghost*100;gs.oninput=()=>{ghost=gs.value/100;paintRef()};gh.append(E('span',null,'Transparencia del apunte'),gs);strip.append(gh);
 const stage=E('div','tc-stage'),refC=E('canvas'),inkC=E('canvas');stage.append(refC,inkC);
 const bar=E('div','tc-bar'),cols=[];
 for(let i=0;i<4;i++){const x=E('button','tc-col');x.type='button';x.onclick=()=>{if(tool_==='pen'&&col===i)swapColor(i);else{tool_='pen';col=i;sync()}};cols.push(x);bar.append(x)}
 bar.append(E('div','tc-sep'));
 const er=E('button');er.type='button';er.className='ib';er.innerHTML=ic('eraser',22);er.title='Borrador';er.onclick=()=>{tool_='e';sync()};
 const sz=E('button');sz.type='button';sz.className='ib';sz.title='Grosor';sz.onclick=()=>{if(tool_==='e')ew=(ew+1)%3;else pw=(pw+1)%PENW.length;sync();T(tool_==='e'?ERSN[ew]:PENN[pw])};bar.append(er,sz);
 b.append(stage,bar);theme();
 const ig=inkC.getContext('2d'),rg=refC.getContext('2d');
 const erC=E('div');erC.hidden=true;erC.style.cssText='position:absolute;pointer-events:none;z-index:3;box-sizing:border-box;border:2px solid #4b5563;border-radius:18%;background:rgba(75,85,99,.22)';
 let saved=null;const chip=E('button');chip.type='button';chip.className='tc-mini';
 const chipT=()=>{const l=saved?'Volver a escribir':'Ver como alumno';chip.innerHTML=ic(saved?'pen':'eye',15);chip.title=l;chip.setAttribute('aria-label',l);chip.classList.toggle('on',!!saved)};chipT();
 chip.onclick=()=>{if(saved){V=saved;saved=null;clampV()}else{saved={...V};fitView()}chipT();paintAll()};stage.append(erC);const top=E('div','tc-top');top.append(exB,chip);bar.prepend(top);
 function showEr(e){if(!cur_||!cur_.r)return;const r=stage.getBoundingClientRect(),w=cur_.r[0]*V.z,h=cur_.r[1]*V.z;erC.hidden=false;Object.assign(erC.style,{width:w+'px',height:h+'px',left:(e.clientX-r.left-w/2)+'px',top:(e.clientY-r.top-h/2)+'px'})}
 function sync(){cols.forEach((x,i)=>{x.style.background=inkCol(SLOTS[i]);x.classList.toggle('on',tool_==='pen'&&col===i);x.title=PAL[SLOTS[i]].n+' · '+PAL[SLOTS[i]].u});er.classList.toggle('on',tool_==='e');const d=[3,5,7,10,14][pw],ed=[[10,10],[9,22],[22,9]][ew];sz.innerHTML='<span class="tc-dot" style="'+(tool_==='e'?'width:'+ed[0]+'px;height:'+ed[1]+'px;border-radius:3px;background:transparent;border:2px solid currentColor':'width:'+d+'px;height:'+d+'px')+'"></span>';
  undoB.disabled=!strokes_.length;redoB.disabled=!redo_.length;clrB.disabled=!strokes_.length;if(SW)paintRef()}
 function setMode(m){mode=m;seg.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x.dataset.m===m));gh.hidden=m!=='over';inkC.style.visibility=m==='ref'?'hidden':'visible';paintRef()}
 async function swapColor(i){const v=await modal('Cambiar color '+(i+1),(bd2,f,done)=>{const g=E('div','sw-grid');for(const k of Object.keys(PAL)){const x=E('button');x.type='button';x.innerHTML='<i style="background:'+inkCol(k)+'"></i><span><span>'+PAL[k].n+'</span><span class="u">'+PAL[k].u+'</span></span>';if(SLOTS[i]===k)x.classList.add('on');x.onclick=()=>done(k);g.append(x)}bd2.append(g);f.append(mbtn('Cancelar',()=>done(null)))},{sheet:innerWidth<600});
  if(v){const j=SLOTS.indexOf(v);if(j>=0&&j!==i)SLOTS[j]=SLOTS[i];SLOTS[i]=v;kvSet('teach-slots-2',SLOTS);sync()}}
 /* --- vista --- */
 function size(){SW=stage.clientWidth;SH=stage.clientHeight;if(!SW||!SH)return;for(const c of[refC,inkC]){c.width=Math.round(SW*dpr);c.height=Math.round(SH*dpr)}}
 /* el zoom mínimo llena la pantalla con pizarra y la vista nunca sale de sus bordes */
 const FR=30,TR=26,OX=-FR,OY=-FR,OW=bw+2*FR,OH=bh+2*FR+TR;
 function clampV(){V.z=clamp(V.z,zmin,zmax);const ax=(v,S,o,l)=>l*V.z<=S?(S-l*V.z)/2-o*V.z:clamp(v,S-(o+l)*V.z,-o*V.z);V.x=ax(V.x,SW,OX,OW);V.y=ax(V.y,SH,OY,OH)}
 function fitView(){const fu=root.classList.contains('tc-full'),wd=innerWidth/innerHeight>=2;z0=Math.min((SW-(fu&&wd?108:16))/OW,(SH-(fu&&!wd?124:16))/OH);if(!(z0>0))z0=1;zmin=z0;zmax=z0*14;V={z:z0,x:0,y:0};clampV()}
 const setT=g=>g.setTransform(dpr*V.z,0,0,dpr*V.z,dpr*V.x,dpr*V.y);
 function paintRef(){rg.setTransform(1,0,0,1,0,0);rg.clearRect(0,0,refC.width,refC.height);setT(rg);const g=rg,D=tbDark,h=bh+2*FR;
   const rr=(x,y,w,H,r)=>{g.beginPath();g.roundRect?g.roundRect(x,y,w,H,r):g.rect(x,y,w,H)};
   g.save();if(!gest)g.shadowColor=D?'rgba(0,0,0,.65)':'rgba(40,45,55,.28)';g.shadowBlur=40*V.z*dpr;g.shadowOffsetY=12*V.z*dpr;rr(OX,OY,OW,h,8);g.fillStyle=D?'#4a4f57':'#c3c7cc';g.fill();g.restore();
   const al=g.createLinearGradient(OX,OY,OX+OW*.25,OY+h);(D?['#6b717a','#40454d','#5d636c','#383c43']:['#dfe2e6','#aeb3b9','#d3d7dc','#a3a8af']).forEach((c,k)=>al.addColorStop(k/3,c));
   rr(OX,OY,OW,h,8);g.fillStyle=al;g.fill();g.lineWidth=2;g.strokeStyle=D?'#2b2e34':'#8f949b';g.stroke();
   rr(OX+7,OY+7,OW-14,h-14,4);g.strokeStyle=D?'rgba(255,255,255,.12)':'rgba(255,255,255,.75)';g.stroke();
   g.strokeStyle=D?'rgba(0,0,0,.4)':'rgba(90,95,105,.35)';g.beginPath();for(const[a,b,c,d]of[[OX,OY,0,0],[bw+FR,OY,bw,0],[OX,bh+FR,0,bh],[bw+FR,bh+FR,bw,bh]]){g.moveTo(a,b);g.lineTo(c,d)}g.stroke();
   g.fillStyle=bgB();g.fillRect(0,0,bw,bh);g.lineWidth=3;g.strokeStyle=D?'rgba(0,0,0,.55)':'rgba(110,116,125,.45)';g.strokeRect(-1.5,-1.5,bw+3,bh+3);
   /* bandeja y marcador del color elegido (o el borrador) */
   const tx=bw*.14,tw=330,ty=bh+FR-4;
   const tg=g.createLinearGradient(0,ty,0,ty+TR);tg.addColorStop(0,D?'#777d86':'#e6e8eb');tg.addColorStop(1,D?'#3b3f46':'#9da2a9');
   rr(tx,ty+14,tw,TR-8,7);g.fillStyle=tg;g.fill();
   if(tool_==='e'){rr(tx+90,ty-16,150,38,10);g.fillStyle=D?'#aab0b9':'#4b5563';g.fill();g.fillStyle=D?'#5b616b':'#2b313b';g.fillRect(tx+90,ty+8,150,10)}
   else{const c=inkCol(SLOTS[col]);rr(tx+90,ty-4,140,22,11);g.fillStyle='#fdfdfd';g.fill();g.lineWidth=2;g.strokeStyle='rgba(0,0,0,.22)';g.stroke();
    rr(tx+90,ty-4,52,22,9);g.fillStyle=c;g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.28)';rr(tx+98,ty,124,4,2);g.fill()}}
  function paintInk(){ig.setTransform(1,0,0,1,0,0);ig.clearRect(0,0,inkC.width,inkC.height);setT(ig);ig.save();ig.beginPath();ig.rect(0,0,bw,bh);ig.clip();drawStrokes(ig,cur_?[...strokes_,cur_]:strokes_);ig.restore()}
 const paintAll=()=>{paintRef();paintInk()};let raf=0;const req=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;paintAll()})};
 /* --- dibujar --- */
 const toB=e=>{const r=box||inkC.getBoundingClientRect();return[(e.clientX-r.left-V.x)/V.z,(e.clientY-r.top-V.y)/V.z]};
 const wOf=()=>tool_==='e'?ERSW[ew][0]:PENW[pw];
 function liveSeg(s){const p=s.p,n=p.length/2-1;if(s.r){ig.save();setT(ig);ig.beginPath();ig.rect(0,0,bw,bh);ig.clip();ig.globalCompositeOperation='destination-out';const i=2*n,j=Math.max(0,i-2);stampE(ig,s.r[0],s.r[1],p[j],p[j+1],p[i],p[i+1]);ig.restore();return}if(n<1)return;ig.save();setT(ig);ig.beginPath();ig.rect(0,0,bw,bh);ig.clip();ig.globalCompositeOperation=s.t==='e'?'destination-out':'source-over';ig.strokeStyle=s.t==='e'?'#000':inkCol(s.c);ig.lineWidth=s.w;ig.lineCap=ig.lineJoin='round';ig.beginPath();
  const sx=n===1?p[0]:(p[2*n-4]+p[2*n-2])/2,sy=n===1?p[1]:(p[2*n-3]+p[2*n-1])/2;ig.moveTo(sx,sy);if(n===1)ig.lineTo(p[2],p[3]);else ig.quadraticCurveTo(p[2*n-2],p[2*n-1],(p[2*n-2]+p[2*n])/2,(p[2*n-1]+p[2*n+1])/2);ig.stroke();ig.restore()}
 const canDraw=e=>mode!=='ref'&&!(e.pointerType==='touch'&&penSeen);
 inkC.addEventListener('pointerdown',e=>{e.preventDefault();box=inkC.getBoundingClientRect();if(e.pointerType==='pen')penSeen=true;try{inkC.setPointerCapture(e.pointerId)}catch(_){}ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY,t:e.pointerType});
  if(ptrs.size>=2||(e.pointerType==='touch'&&penSeen)||mode==='ref'||(e.pointerType==='mouse'&&e.button===1)){if(cur_){cur_=null;erC.hidden=true;paintInk()}startGest();return}
  if(!canDraw(e))return;const[x,y]=toB(e);if(x<0||y<0||x>bw||y>bh)return;cur_={t:tool_==='e'?'e':'p',c:SLOTS[col],w:wOf(),p:[x,y]};if(tool_==='e')cur_.r=ERSW[ew];redo_=[];liveSeg(cur_);showEr(e);ig.save();setT(ig);ig.fillStyle=cur_.t==='e'?'#000':inkCol(cur_.c);ig.restore()});
 inkC.addEventListener('pointermove',e=>{const q=ptrs.get(e.pointerId);if(!q)return;if(gest){q.x=e.clientX;q.y=e.clientY;moveGest();return}
  if(!cur_)return;const L=e.getCoalescedEvents?e.getCoalescedEvents():[e];const p=cur_.p;for(const c of(L.length?L:[e])){const[x,y]=toB(c),n=p.length;if(Math.hypot(x-p[n-2],y-p[n-1])*V.z<.6)continue;p.push(x,y);liveSeg(cur_)}q.x=e.clientX;q.y=e.clientY;showEr(e)});
 const up=e=>{erC.hidden=true;const had=ptrs.delete(e.pointerId);if(!had)return;if(gest){if(ptrs.size<2)gest=ptrs.size?(startGest(),gest):null;if(!gest)req();return}
  if(cur_){const s=cur_;cur_=null;if(s.r){}else if(s.p.length>=4){const n=s.p.length;ig.save();setT(ig);ig.beginPath();ig.rect(0,0,bw,bh);ig.clip();ig.globalCompositeOperation=s.t==='e'?'destination-out':'source-over';ig.strokeStyle=s.t==='e'?'#000':inkCol(s.c);ig.lineWidth=s.w;ig.lineCap=ig.lineJoin='round';ig.beginPath();ig.moveTo((s.p[n-4]+s.p[n-2])/2,(s.p[n-3]+s.p[n-1])/2);ig.lineTo(s.p[n-2],s.p[n-1]);ig.stroke();ig.restore()}
   else{ig.save();setT(ig);ig.beginPath();ig.rect(0,0,bw,bh);ig.clip();ig.globalCompositeOperation=s.t==='e'?'destination-out':'source-over';ig.fillStyle=s.t==='e'?'#000':inkCol(s.c);ig.beginPath();ig.arc(s.p[0],s.p[1],s.w/2,0,7);ig.fill();ig.restore()}
   strokes_.push(s);sync()}};
 inkC.addEventListener('pointerup',up);inkC.addEventListener('pointercancel',up);
 /* --- gestos de pellizco / mover --- */
 function startGest(){const P=[...ptrs.values()];if(!P.length){gest=null;return}const m=mid(P);gest={x:m.x,y:m.y,d:m.d,V:{...V}}}
 const mid=P=>{if(P.length>=2){const a=P[0],c=P[1];return{x:(a.x+c.x)/2,y:(a.y+c.y)/2,d:Math.hypot(a.x-c.x,a.y-c.y)||1}}return{x:P[0].x,y:P[0].y,d:0}};
 function moveGest(){const P=[...ptrs.values()];if(!P.length||!gest)return;const m=mid(P),r=inkC.getBoundingClientRect();let k=gest.d&&m.d?m.d/gest.d:1;const nz=clamp(gest.V.z*k,zmin,zmax);k=nz/gest.V.z;const ax=gest.x-r.left,ay=gest.y-r.top;
  V={z:nz,x:(m.x-r.left)-(ax-gest.V.x)*k,y:(m.y-r.top)-(ay-gest.V.y)*k};clampV();req()}
 inkC.addEventListener('wheel',e=>{e.preventDefault();e.stopPropagation();const r=inkC.getBoundingClientRect(),k=Math.exp(-e.deltaY*(e.ctrlKey?.01:.0018)),nz=clamp(V.z*k,zmin,zmax),f=nz/V.z,mx=e.clientX-r.left,my=e.clientY-r.top;V={z:nz,x:mx-(mx-V.x)*f,y:my-(my-V.y)*f};clampV();req()},{passive:false});
 inkC.addEventListener('dblclick',e=>{e.preventDefault();fitView();paintAll()});
 /* --- acciones --- */
 function undo(){if(!strokes_.length)return;redo_.push(strokes_.pop());paintInk();sync()}
 function redoF(){if(!redo_.length)return;strokes_.push(redo_.pop());paintInk();sync()}
 async function clearAll(){if(!strokes_.length)return;if(!await confirmM('Borrar la pizarra','Se borrará todo lo que escribiste. Podrás deshacerlo.','Borrar'))return;redo_=[];strokes_.push({t:'clr',p:[0,0],c:'negro',w:1});paintInk();sync()}
 async function exportBoard(){try{const sc=Math.min(3,3000/Math.max(bw,bh)),W2=Math.max(2,Math.round(bw*sc)),H2=Math.max(2,Math.round(bh*sc)),c=document.createElement('canvas');c.width=W2;c.height=H2;const g=c.getContext('2d');g.fillStyle=bgB();g.fillRect(0,0,W2,H2);const t=document.createElement('canvas');t.width=W2;t.height=H2;const tg=t.getContext('2d');tg.setTransform(sc,0,0,sc,0,0);drawStrokes(tg,strokes_);g.drawImage(t,0,0);const bl=await toBlob(c,'image/png');await download(bl,'Ensenalo-'+fileSafe(noteInfo().name)+'.png');T('Pizarra guardada como PNG')}catch(e){T('No se pudo guardar la imagen')}}
 /* --- referencia (el apunte original) --- */
 async function buildRef(){if(!hasRef)return;try{const k=Math.min(2.5,4096/Math.max(bw,bh))*Math.max(1,Math.min(z0,1))||1;const sc=Math.min(4096/Math.max(bw,bh),Math.max(1.5,z0*2.2)),w=Math.max(8,Math.round(bw*sc)),h=Math.max(8,Math.round(bh*sc));refImg=await renderRegion(rect,w,h,null);
  const g=document.createElement('canvas');g.width=w;g.height=h;const x=g.getContext('2d');x.drawImage(refImg,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#E87616';x.fillRect(0,0,w,h);ghostImg=g;paintRef()}catch(e){console.error(e);T('No se pudo preparar el apunte para comparar')}}
 /* --- arranque --- */
 const ro=new ResizeObserver(()=>{const ow=SW,oh=SH,o={...V},oz=z0;size();if(!SW)return;if(!ow)fitView();else{const cx=(ow/2-o.x)/o.z,cy=(oh/2-o.y)/o.z,cz=o.z/oz;fitView();V.z=z0*cz;V.x=SW/2-cx*V.z;V.y=SH/2-cy*V.z;clampV()}paintAll()});ro.observe(stage);
 ONCLOSE=()=>{ro.disconnect();ptrs.clear();tbDark=null;document.removeEventListener('fullscreenchange',onFs);setFull(false);root.classList.remove('tc-scr')};
 setMode('draw');sync();size();fitView();paintAll();buildRef();
 KEYH=e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.shiftKey?redoF():undo();return true}if(e.key==='Escape'){if(root.classList.contains('tc-full'))setFull(false);else closeRoot();return true}return false};
 T('Escribe con un dedo · mueve y haz zoom con dos')}

/* ======================= 4) EXAMEN: importar y jugar ======================= */
ICO.exam='<path d="M9 4h6v3H9z"/><path d="M9 5.5H6V21h12V5.5h-3"/><path d="m9 14 2 2 4-4"/>';
const exMix=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const exNorm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').replace(/^[\s"'“”«»(\[]+|[\s"'“”«».,;:!?)\]]+$/g,'').toLowerCase();
function exCSV(s){s=s.replace(/^sep=.\r?\n/i,'').replace(/\r\n?/g,'\n');
 const L=s.split('\n').filter(l=>l.trim()).slice(0,12),cn=(l,d)=>{let n=0,q=false;for(const c of l){if(c==='"')q=!q;else if(c===d&&!q)n++}return n};
 let d='\t',bs=-1;for(const c of['\t',';',',','|']){const m=L.length?Math.min(...L.map(l=>cn(l,c))):0,sc=m*1e4+L.reduce((a,l)=>a+cn(l,c),0);if(sc>bs){bs=sc;d=c}}
 const R=[];let r=[],f='',q=false;for(let i=0;i<s.length;i++){const c=s[i];if(q){if(c==='"'){if(s[i+1]==='"'){f+=c;i++}else q=false}else f+=c}else if(c==='"'&&!f)q=true;else if(c===d){r.push(f);f=''}else if(c==='\n'){r.push(f);R.push(r);r=[];f=''}else if(c!=='\r')f+=c}r.push(f);R.push(r);return R}
/* ¿cuál opción es la correcta? texto exacto, letra (B, b), c)), número, «Opción B», «B) texto» */
function exAns(a,o,loose){a=String(a??'').trim();if(!a)return -1;const N=o.map(exNorm),na=exNorm(a);let k=na?N.indexOf(na):-1;if(k>=0)return k;
 const m=a.match(/^\(?([a-f1-6])(?:[).:\-–]\s*([\s\S]*))?$/i)||a.match(/^(?:la\s+)?(?:opci[oó]n|respuesta|alternativa|inciso|option|answer|choice)\s*(?:correcta|correct)?\s*[:\-]?\s*\(?([a-f1-6])\)?(?:[.:\-–]\s*([\s\S]*))?$/i);
 if(m){const t=m[1],i=/\d/.test(t)?+t-1:t.toUpperCase().charCodeAt(0)-65,rs=exNorm(m[2]);if(rs){const j=N.indexOf(rs);if(j>=0)return j}return i>=0&&i<o.length?i:-1}
 if(!loose)return -1;const cs=N.map((x,i)=>x.length>=4&&na.length>=4&&(x.includes(na)||na.includes(x))?i:-1).filter(i=>i>=0);return cs.length===1?cs[0]:-1}
const exLead=/^\s*(?:[*✓✔☑✅]+|\[\s*[xX✓✔]\s*\])\s*/,exTail=/\s*(?:[*✓✔☑✅]+|\((?:correcta|correct|ok)\)|\[(?:correcta|correct)\])\s*$/i;
/* detecta solo qué columna es la pregunta, las opciones, la correcta y la explicación */
function exLay(R){const nc=Math.max(0,...R.map(r=>r.length)),cell=(r,j)=>String(r[j]??'').trim(),H=Array.from({length:nc},(_,j)=>cell(R[0]||[],j)),
 KW=/^(n[º°o]?\.?$|#|id$|tema|pregunta|question|enunciado|opci|option|respuesta|answer|correct|clave|soluci|explica|justifica|feedback|retro|incorrect|wrong|distract|alternativa|inciso|choice|resp)/i,
 hh=H.filter(c=>c&&c.length<45&&KW.test(c)).length>=2||(/^(pregunta|question|enunciado)/i.test(H[0]||'')&&H[0].length<45),y={hh,q:-1,ans:-1,exp:-1,opts:[],wr:[]};
 if(hh){const oL=/^(?:(?:opci[oó]n|option|respuesta|answer|alternativa|inciso|choice|resp\.?)\s*)?[\(\[]?([a-f]|[1-6])[\)\]]?[.:]?$/i,idl=/^(n[º°o]?\.?$|#|id$|tema|categor|materia|unidad|nivel|punt|dificultad|tipo|fecha|autor)/i,ot=[];
  H.forEach((h,j)=>{if(!h)return;
   if(y.q<0&&/^(pregunta|question|enunciado|planteamiento|reactivo)/i.test(h))y.q=j;
   else if(/incorrect|wrong|distract|falsa/i.test(h))y.wr.push(j);
   else if(y.exp<0&&/explica|justifica|feedback|retro|comentario|raz[oó]n|fundamento/i.test(h))y.exp=j;
   else if(y.ans<0&&/correct|clave|soluci|^respuestas?$|^answer$|^resp\.?$|^key$/i.test(h))y.ans=j;
   else if(oL.test(h)||/^(opci[oó]n|option|alternativa|choice)/i.test(h))y.opts.push(j);
   else if(!idl.test(h))ot.push(j)});
  if(y.q<0)y.q=ot.length?ot.shift():0;else{const i=ot.indexOf(y.q);if(i>=0)ot.splice(i,1)}
  if(!y.opts.length&&!y.wr.length)y.opts=ot.filter(j=>j!==y.q&&j!==y.ans&&j!==y.exp)}
 else{let s=0;const rows=R.filter(r=>r.some(x=>String(x??'').trim())).slice(0,80);
  if(nc>=4&&rows.every(r=>{const v=cell(r,0);return!v||/^\d{1,4}[.)]?$/.test(v)}))s=1;y.q=s;
  const ops=(r,a,b)=>{const op=[];for(let j=a;j<b;j++)op.push(cell(r,j));while(op.length>2&&!op[op.length-1])op.pop();return op},
   rate=c=>{let ok=0;for(const r of rows){const op=ops(r,s+1,c);if(op.every(Boolean)&&exAns(cell(r,c),op)>=0)ok++}return ok/(rows.length||1)};
  let bc=-1,br=0;for(let c=Math.min(nc-1,s+6);c>=s+3;c--){const x=rate(c);if(x>br+1e-9){br=x;bc=c}}
  let mr=0;for(const r of rows){const op=ops(r,s+1,Math.min(nc,s+6));if(op.length>1&&op.filter(x=>exLead.test(x)||exTail.test(x)).length===1)mr++}mr/=(rows.length||1);
  if(mr>=.6&&mr>br){for(let j=s+1;j<Math.min(nc,s+6);j++)y.opts.push(j);if(nc>s+6)y.exp=s+6}
  else{if(bc<0)bc=s+6;y.ans=bc;for(let j=s+1;j<bc;j++)y.opts.push(j);if(bc+1<nc)y.exp=bc+1}}
 return y}
function exTable(R,out){R=R.filter(r=>r.some(x=>String(x??'').trim()));if(!R.length)return;const y=exLay(R),c=(r,j)=>j>=0?String(r[j]??'').trim():'';
 R.forEach((r,i)=>{if(i===0&&y.hh)return;out.skip++;const q=c(r,y.q);let o,k=-1;
  if(y.wr.length&&!y.opts.length&&y.ans>=0){o=[c(r,y.ans),...y.wr.map(j=>c(r,j))];while(o.length>2&&!o[o.length-1])o.pop();if(o.length<2||o.some(x=>!x))return;const t=exMix(o.map((x,n)=>[x,!n]));o=t.map(z=>z[0]);k=t.findIndex(z=>z[1])}
  else{o=y.opts.map(j=>c(r,j));while(o.length>2&&!o[o.length-1])o.pop();if(o.length<2||o.some(x=>!x))return;
   const mk=o.map(x=>exLead.test(x)||exTail.test(x));
   if(mk.filter(Boolean).length===1){k=mk.indexOf(true);o=o.map(x=>x.replace(exLead,'').replace(exTail,'').trim())}else if(y.ans>=0)k=exAns(c(r,y.ans),o,1)}
  if(!q||k<0||k>=5||o.some(x=>!x)||out.seen.has(q.toLowerCase()))return;
  out.seen.add(q.toLowerCase());out.skip--;out.push({q,o:o.slice(0,5),k,x:c(r,y.exp)})})}
function exRows(T){const out=[];out.skip=0;out.seen=new Set();for(const R of T)exTable(R,out);delete out.seen;return out}
async function exFile(f){const b=await f.arrayBuffer(),u=new Uint8Array(b);
 if(u[0]===0xD0&&u[1]===0xCF)throw new Error('xls');
 if(!(u[0]===0x50&&u[1]===0x4B)){let t;if(u[0]===0xFF&&u[1]===0xFE)t=new TextDecoder('utf-16le').decode(b);else if(u[0]===0xFE&&u[1]===0xFF)t=new TextDecoder('utf-16be').decode(b);else{try{t=new TextDecoder('utf-8',{fatal:true}).decode(b)}catch(e){t=new TextDecoder('windows-1252').decode(b)}}return[exCSV(t.replace(/^\uFEFF/,''))]}
 const JZ=(await ldE('lib-jszip','JSZip'))||window.JSZip,z=await JZ.loadAsync(f),xml=async p=>{const x=z.file(p);return x?new DOMParser().parseFromString(await x.async('string'),'application/xml'):null},tags=(d,t)=>[...d.getElementsByTagNameNS('*',t)];
 const ss=await xml('xl/sharedStrings.xml'),S=ss?tags(ss,'si').map(s=>tags(s,'t').filter(t=>t.parentNode.localName!=='rPh').map(t=>t.textContent).join('')):[];
 const names=Object.keys(z.files).filter(p=>/^xl\/worksheets\/[^/]+\.xml$/.test(p)).sort((a,b)=>(+a.match(/\d+/)||0)-(+b.match(/\d+/)||0));if(!names.length)throw new Error('zip');
 const T=[];for(const p of names){const sh=await xml(p);T.push(tags(sh,'row').map(row=>{const r=[];let n=0;for(const c of tags(row,'c')){const ref=(c.getAttribute('r')||'').match(/^[A-Z]+/),col=ref?[...ref[0]].reduce((a,ch)=>a*26+ch.charCodeAt(0)-64,0)-1:n;n=col+1;const t=c.getAttribute('t'),v=tags(c,'v')[0]?.textContent??'';r[col]=t==='s'?S[+v]:t==='inlineStr'?tags(c,'t').map(x=>x.textContent).join(''):v}return r}))}return T}
let exAC=null;
const exMuted=()=>{try{return localStorage.getItem('lienzo-exam-mute')==='1'}catch(e){return false}};
let exMute=exMuted();
function exSound(ok){try{navigator.vibrate&&navigator.vibrate(ok?30:[70,50,70])}catch(e){}if(exMute)return;try{if(!exAC){exAC=new (window.AudioContext||window.webkitAudioContext)();exAC.out=exAC.createDynamicsCompressor();exAC.out.connect(exAC.destination)}exAC.resume();(ok?[523,659,784,1047]:[330,262,196]).forEach((hz,i)=>{const t=exAC.currentTime+i*(ok?.09:.14);[[1,'triangle',.9],[2,'square',.16]].forEach(([m,type,vol])=>{const o=exAC.createOscillator(),g=exAC.createGain();o.type=type;o.frequency.value=hz*m;g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(vol,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+.32);o.connect(g);g.connect(exAC.out);o.start(t);o.stop(t+.33)})})}catch(e){}}
const exDark=()=>document.documentElement.getAttribute('data-theme')!=='light';
const XM_MOON='<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',XM_SUN='<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>';
ICO.xmplay='<circle cx="12" cy="12" r="9"/><path d="M10.5 8.5 16 12l-5.5 3.5z" fill="currentColor"/>';ICO.xmmoon=XM_MOON;ICO.xmsun=XM_SUN;ICO.xmup='<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 17v-6M9.5 13.5 12 11l2.5 2.5"/>';ICO.xmredo='<path d="M3 12a9 9 0 1 0 2.64-6.36L3 8.3"/><path d="M3 3v5.3h5.3"/>';ICO.xmdots='<circle cx="12" cy="5" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="19" r="1.6"/>';
function xmBtn(icon,fn,label,cls){const b=E('button','xm-ib'+(cls?' '+cls:''));b.type='button';b.innerHTML=ic(icon,22);b.setAttribute('aria-label',label);b.onclick=fn;return b}
function exTheme(){const b=document.createElement('span');b.hidden=true;return b}
/* pantalla base: cabecera propia + zona con scroll + pie fijo */
function exFull(on){try{const C=window.Capacitor,P=C&&C.Plugins&&C.Plugins.StatusBar;if(P&&(!C.isPluginAvailable||C.isPluginAvailable('StatusBar')))Promise.resolve(on?P.hide():P.show()).catch(()=>{})}catch(e){}if(on)fsOn();else fsOff();root.classList.toggle('xq-full',on)}
function exShow(kind,o){if(kind!=='xq'&&root.classList.contains('xq-full'))exFull(false);root.classList.toggle('xm-light',!exDark());hd.innerHTML='';hd.className='es-hd ex-gone';const b=body(false);b.classList.add('xm-bd');const w=E('div','xm-w '+kind),h=E('div','xm-hd'),t=E('div','xm-ht');
 h.append(o.lead);if(o.center){t.classList.add('c');t.append(E('b',null,o.title));}else{t.append(E('b',null,o.title),E('small',null,o.sub||''))}
 h.append(t);if(kind!=='xm-home')h.append(exTheme());const sc=E('div','xm-sc'),ft=E('div','xm-ft');w.append(h,sc,ft);b.append(w);return{w,h,sc,ft}}
async function openExam(){await cardsReady;openRoot();KEYH=null;EXON=true;ONCLOSE=()=>{EXON=false;EXLEAVE=null;root.classList.remove('xm-light');exFull(false)};exHome()}
const exFmt=t=>{const d=new Date(t);return String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear()};
async function exHome(){EXLEAVE=null;const note=noteInfo(),store='exam:'+note.id;let saved=[],bad=false;try{saved=await kvGet(store)||[]}catch(e){bad=true;T('No se pudieron leer tus exámenes')}
 KEYH=e=>{if(e.key==='Escape'){closeRoot();return true}return false};
 const S=exShow('xm-home',{lead:xmBtn('close',closeRoot,'Cerrar'),title:'Mis exámenes',sub:'Biblioteca de evaluaciones'}),f=E('input');f.type='file';f.accept='.csv,.xlsx,.tsv,.txt,text/plain,text/tab-separated-values,text/csv,text/comma-separated-values,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';f.hidden=true;
 f.onchange=async()=>{const file=f.files[0];f.value='';if(!file)return;if(bad)return T('Vuelve a abrir Mis exámenes antes de importar');try{const L=exRows(await exFile(file));if(!L.length)return T('No encontré preguntas con su respuesta correcta. Revisa que cada fila tenga pregunta, 2 o más opciones e indique la correcta');
   await kvSet(store,[{t:Date.now(),name:file.name.replace(/\.(csv|xlsx)$/i,''),L,best:0},...saved]);T(L.length+' preguntas guardadas'+(L.skip?' · '+L.skip+' filas omitidas':''));exHome()}catch(e){console.error(e);T(e&&e.message==='xls'?'Es un Excel antiguo (.xls): guárdalo como .xlsx e inténtalo de nuevo':'No se pudo importar el archivo')}};
 const row=E('div','xm-row');row.append(E('h2',null,'Exámenes guardados'),E('span','xm-badge b',saved.length+(saved.length===1?' examen':' exámenes')));S.sc.append(row);
 if(!saved.length){const em=E('div','xm-empty');em.innerHTML=ic('exam',40);em.append(E('b',null,'Aún no tienes exámenes'),E('p',null,'Importa un .csv o .xlsx: detecta solo las preguntas, las opciones y la correcta.'));S.sc.append(em)}
 saved.forEach((x,n)=>{const c=E('div','xm-card');c.style.setProperty('--i',n);const top=E('div','xm-ctop'),nm=x.name||'Examen '+exFmt(x.t);
  const more=xmBtn('xmdots',async()=>{const v=await sheet(nm,[{icon:'edit',label:'Renombrar',v:'r'},{icon:'play',label:'Reiniciar progreso',sub:'Borra el avance y el resultado',v:'z'},{icon:'trash',label:'Eliminar',danger:true,v:'d'}]);
    if(v==='r'){const s=await promptM('Renombrar examen',nm);if(s&&s.trim()){x.name=s.trim();await kvSet(store,saved);exHome()}}
    else if(v==='z'){delete x.last;delete x.sess;x.best=0;await kvSet(store,saved);exHome()}else if(v==='d')del.click()},'Más opciones','sm');
  top.append(E('span','xm-badge g',x.L.length+' preguntas'),more);
  const del=xmBtn('trash',async()=>{if(!await confirmM('Eliminar examen','Se borrará de este apunte.','Eliminar'))return;saved.splice(saved.indexOf(x),1);await kvSet(store,saved);exHome()},'Eliminar','outline');
  const T0=x.L.length,ses=exSess(x),dn=ses?Object.keys(ses.res).length:0;
  const st=ses?'En curso · '+dn+' de '+T0+' respondidas':x.last?'Resuelto · '+x.last.pct+'% · 🏆 '+(x.best||0)+' pts':'Sin resolver';
  const sv=()=>kvSet(store,saved),act=E('div','xm-act'+(ses?' ses':''));
  const icon=(b,n)=>{b.prepend(Object.assign(E('span','xm-pi'),{innerHTML:ic(n,22)}));return b};
  if(ses){
   act.append(icon(mbtn('Continuar · pregunta '+Math.min(ses.pos+1,T0),()=>exPlay(x,sv,false),'xm-go',null),'xmplay'),
    icon(mbtn('Reiniciar',async()=>{if(!await confirmM('Reiniciar examen','Se borrará tu avance ('+dn+' de '+T0+' respondidas) y empezarás desde la pregunta 1.','Reiniciar'))return;exPlay(x,sv,true)},'xm-rs',null),'xmredo'),del)}
  else act.append(icon(mbtn(x.last?'Comenzar de nuevo':'Comenzar',()=>exPlay(x,sv,true),'xm-go',null),'xmplay'),del);
  c.append(top,E('h3',null,nm),E('p','xm-meta',exFmt(x.t)+' · '+st));
  if(ses){const bar=E('div','xm-pbar'),fl=E('i');fl.style.width=Math.round(dn/T0*100)+'%';bar.append(fl);c.append(bar)}
  c.append(act);S.sc.append(c)});
 const imp=mbtn('Importar examen',()=>f.click(),'xm-imp');imp.prepend(Object.assign(E('span','xm-pi'),{innerHTML:ic('xmup',22)}));S.sc.append(imp,f)}
function exBoom(n){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const box=E('div','ex-conf');for(let i=0;i<n;i++){const p=E('i');p.style.cssText='left:'+Math.random()*100+'%;background:'+['#14b8a6','#f5b301','#3b82f6','#22c55e'][i%4]+';animation-delay:'+Math.random()*.3+'s;--dx:'+(Math.random()*120-60)+'px';box.append(p)}root.append(box);setTimeout(()=>box.remove(),2300)}
/* Sesión guardada: x.sess = {ord:[índices], pos, pts, streak, shield, used, res:{índice:{pick,ok}}, cur:{q,ans,dbl,off}} */
const exSess=x=>{const s=x&&x.sess,n=x&&x.L?x.L.length:0;
 if(!s||!Array.isArray(s.ord)||s.ord.length!==n||!Number.isInteger(s.pos)||s.pos<0||s.pos>n||!s.res||typeof s.res!=='object')return null;
 const seen=new Set();for(const i of s.ord){if(!Number.isInteger(i)||i<0||i>=n||seen.has(i))return null;seen.add(i)}return s};
let EXON=false,EXLEAVE=null;
window.exBack=()=>{if(root.hidden||!EXON)return false;
 if(document.querySelector('.es-md')){window.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}));return true}
 if(EXLEAVE){EXLEAVE();return true}closeRoot();return true};
function exPlay(x,save,fresh){const total=x.L.length;let ss=fresh?null:exSess(x);
 if(!ss){ss=x.sess={ord:exMix(x.L.map((_,i)=>i)),pos:0,pts:0,streak:0,shield:false,used:{half:false,mask:false,rocket:false,shield:false},res:{},cur:null,t:Date.now()}}
 ss.used=Object.assign({half:false,mask:false,rocket:false,shield:false},ss.used);
 let paused=false;const persist=()=>{ss.u=Date.now();return Promise.resolve().then(save).catch(()=>{})};persist();
 const leave=async()=>{if(paused)return;paused=true;const y=await confirmM('Salir del examen','Tu avance se guarda automáticamente. Podrás continuar desde la pregunta '+Math.min(ss.pos+1,total)+' de '+total+'.','Salir',false);paused=false;if(y){EXLEAVE=null;await persist();exHome()}};
 const next=()=>{if(ss.pos>=total)return end();const qi=ss.ord[ss.pos],q=x.L[qi];
  if(!q){ss.pos++;return next()}
  if(!ss.cur||ss.cur.q!==qi)ss.cur={q:qi,ans:null,dbl:false,off:[]};const cur=ss.cur;let answered=false;
  const S=exShow('xq',{lead:xmBtn('close',leave,'Salir'),title:''});S.h.remove();S.ft.remove();EXLEAVE=leave;
  const top=E('div','xq-top'),menu=E('button','xq-menu','☰'),fire=E('span','xq-fire'),prog=E('div','xq-prog'),fill=E('i');
  menu.type='button';menu.setAttribute('aria-label','Menú');menu.onclick=leave;
  const hud=()=>{fire.textContent=(ss.shield?'🛡 ':'')+'🔥 '+ss.streak;fire.classList.toggle('on',ss.streak>0)};hud();
  fill.style.width=Object.keys(ss.res).length/total*100+'%';prog.append(fill);
  const snd=E('button','xq-menu');snd.type='button';const paint=()=>{snd.textContent=exMute?'🔇':'🔊';snd.setAttribute('aria-label',exMute?'Activar sonido':'Desactivar sonido')};paint();
  snd.onclick=()=>{exMute=!exMute;try{localStorage.setItem('lienzo-exam-mute',exMute?'1':'0')}catch(e){}paint();if(!exMute)exSound(true)};
  top.append(menu,E('span','xq-name',x.name||'Examen'),snd,fire);
  const mid=E('div','xq-mid'),card=E('div','xq-card'),txt=E('p',q.q.length>160?'long':'',q.q);
  card.append(E('span','xq-num',Math.min(ss.pos+1,total)+' / '+total),txt);mid.append(card);
  const list=E('div','xq-opts'),tools=E('div','xq-tools');
  const answer=(i,restore)=>{if(answered||paused)return;answered=true;const ok=i===q.k;
   if(!restore){exSound(ok);ss.res[qi]={pick:i,ok};cur.ans=i;
    if(ok){ss.streak++;ss.pts+=(10+Math.min(ss.streak-1,5)*2)*(cur.dbl?2:1)}else if(ss.shield)ss.shield=false;else ss.streak=0;persist()}
   btn.forEach((b,k)=>{b.disabled=true;if(k===q.k)b.classList.add('ok');else if(k===i)b.classList.add('no');else b.classList.add('dim');if(k===i)b.classList.add('pick')});list.classList.add('done');requestAnimationFrame(()=>{if(S.w.isConnected&&S.sc.classList.contains('over'))btn[q.k].scrollIntoView({block:'nearest'})});
   hud();[...tools.children].forEach(b=>b.style.visibility='hidden');
   tools.append(E('div','xq-res '+(ok?'ok':'no'),ok?'✓   Correcto':'✕   Incorrecto'));
   let gone=false;const go=()=>{if(gone||paused||!S.w.isConnected)return;gone=true;ss.pos++;ss.cur=null;persist();next()};
   const tap=()=>{if(!gone){S.w.onclick=e=>{if(!e.target.closest('.xq-top'))go()};tools.append(E('small','xq-skip','Toca para continuar'))}};
   if(restore)tap();else{
    setTimeout(function t(){if(gone||!S.w.isConnected)return;if(paused)return setTimeout(t,300);go()},ok?2200:3400);
    setTimeout(tap,600)}};
  const btn=q.o.map((o,i)=>{const b=E('button','xq-op');b.type='button';b.style.setProperty('--o',['#8f8a00','#8b3bdc','#e8580c','#0e9c93','#2563c9'][i]);b.style.setProperty('--i',i);b.append(E('span',null,o));b.onclick=()=>answer(i);return b});
  list.append(...btn);
  const wrong=()=>exMix(btn.map((b,k)=>k).filter(k=>k!==q.k&&!btn[k].classList.contains('off')));
  const drop=ks=>[...ks].forEach(k=>{if(!btn[k])return;btn[k].classList.add('off');btn[k].disabled=true;if(!cur.off.includes(k))cur.off.push(k)});
  const tool=(key,icon,label,cls,fn)=>{const b=E('button','xq-tool '+cls);b.type='button';b.innerHTML='<i>'+icon+'</i><small>'+label+'</small>';b.disabled=!!ss.used[key];b.setAttribute('aria-label',label);
   b.onclick=()=>{if(answered||ss.used[key])return;ss.used[key]=true;b.disabled=true;fn();hud();persist()};tools.append(b)};
  tool('half','50<br>50','50/50','t1',()=>{const w=wrong();drop(w.slice(0,Math.max(0,w.length-1)))});
  if(q.o.length<3)tools.firstChild.disabled=true;
  tool('mask','🎭','Revelar','t2',()=>drop(wrong()));
  tool('rocket','🚀','Puntos x2','t3',()=>{cur.dbl=true;T('Esta pregunta vale doble')});
  tool('shield','🛡️','Escudo','t3',()=>{ss.shield=true;T('Tu racha está protegida de un error')});
  drop(cur.off);
  S.sc.append(top,mid,list,tools);S.w.append(prog);
  const fit=()=>{if(!S.w.isConnected)return ro.disconnect();S.w.style.height=(window.visualViewport?visualViewport.height:innerHeight)+'px';let f=Math.min(innerWidth,innerHeight)>=600?1.3:1;S.w.style.setProperty('--f',f);while(f>.36&&S.sc.scrollHeight>S.sc.clientHeight+1){f-=.03;S.w.style.setProperty('--f',f)}S.sc.classList.toggle('over',S.sc.scrollHeight>S.sc.clientHeight+1);S.sc.scrollTop=0};
  const ro=new ResizeObserver(fit);ro.observe(S.sc);fit();requestAnimationFrame(fit);setTimeout(fit,350);
  const onR=()=>{if(!S.w.isConnected)return removeEventListener('resize',onR);fit()};addEventListener('resize',onR);
  if(cur.ans!=null&&cur.ans>=0&&cur.ans<btn.length)answer(cur.ans,true);
  KEYH=e=>{const k='abcde'.indexOf(e.key.toLowerCase());if(k>=0&&k<btn.length&&e.key.length===1){btn[k].click();return true}if(e.key==='Escape'){leave();return true}return false}};
 const end=()=>{EXLEAVE=null;const pts=ss.pts,bad=x.L.filter((q,i)=>!(ss.res[i]&&ss.res[i].ok)).length,pct=Math.round((total-bad)/total*100),stars=pct>=90?3:pct>=70?2:pct>=40?1:0,rec=pts>(x.best||0);if(rec)x.best=pts;
  x.last={pct,pts,t:Date.now(),log:x.L.map((q,i)=>{const r=ss.res[i]||{};return{pick:r.pick,ok:!!r.ok}})};delete x.sess;save().catch(()=>{});
  KEYH=e=>{if(e.key==='Escape'){exHome();return true}return false};
  const S=exShow('xm-end',{lead:xmBtn('back',exHome,'Mis exámenes'),title:'Resultado',sub:x.name||'Examen'});const st=E('div','xm-stars');for(let i=0;i<3;i++){const e=E('span',i<stars?'on':'','★');e.style.setProperty('--i',i);st.append(e)}
  const num=E('p','xm-n','0 puntos');let t0;const count=t=>{t0=t0||t;const k=Math.min(1,(t-t0)/900);num.textContent=Math.round(pts*k)+' puntos';if(k<1&&num.isConnected)requestAnimationFrame(count)};requestAnimationFrame(count);if(stars){exSound(true);exBoom(30+stars*30)}
  const rv=mbtn('Revisar respuestas',()=>exReview(x,()=>exPlay(x,save,true)),'xm-ghost');
  S.sc.append(st,num,E('p','xm-c',pct+'% acertadas al primer intento'+(rec?' · ¡Nuevo récord! 🏆':'')),E('div','xm-grid',null),rv);
  const g=S.sc.querySelector('.xm-grid');g.append(Object.assign(E('div'),{innerHTML:'<b>'+(total-bad)+'</b><span>Correctas</span>'}),Object.assign(E('div'),{innerHTML:'<b>'+bad+'</b><span>Con error</span>'}),Object.assign(E('div'),{innerHTML:'<b>'+total+'</b><span>Preguntas</span>'}));
  S.ft.append(mbtn('Jugar otra vez',()=>exPlay(x,save,true),'xm-go'),mbtn('Mis exámenes',exHome,'xm-ghost'))};
 exFull(true);next()}
function exReview(x,again){const S=exShow('xm-rev',{lead:xmBtn('back',exHome,'Mis exámenes'),title:'Revisar respuestas',sub:x.name||'Examen'});KEYH=e=>{if(e.key==='Escape'){exHome();return true}return false};const log=(x.last&&x.last.log)||[];
 x.L.forEach((q,i)=>{const r=log[i]||{},c=E('div','xm-card rv '+(r.ok?'ok':'no'));c.append(E('span','xm-badge '+(r.ok?'g':'r'),(r.ok?'✓ Correcta':'✗ Incorrecta')+' · '+(i+1)),E('h3',null,q.q));
  q.o.forEach((o,k)=>{const l=E('div','xm-ro'+(k===q.k?' ok':'')+(k===r.pick&&!r.ok?' no':''));l.append(E('em',null,'ABCDE'[k]),E('span',null,o));c.append(l)});if(q.x)c.append(E('small',null,'Explicación'),E('p','xm-ex',q.x));S.sc.append(c)});
 S.ft.append(mbtn('Jugar otra vez',again,'xm-go'))}

/* ======================= Menú ⋮ → sección «Estudio» ======================= */
function addMenu(){
 let pn=null;try{pn=PN&&PN.more}catch(e){}
 const defs=[['cards','Tarjetas',openCards,'#5eead4'],['present','Presentación',openSlides,'#fbbf6a'],['teach','Enséñalo',openTeach,'#a5b4fc'],['exam','Examen',openExam,'#f9a8d4'],['notas','Notas',()=>window.LZNOTAS.abrir(),'#fdba74']];
 const g=E('div','mg');
 for(const[ico,lb,fn,clr]of defs){const c=E('div','mc'),b=E('button');b.style.color=clr;b.type='button';b.innerHTML=ic(ico,21);b.title=lb;b.setAttribute('aria-label',lb);const l=E('span','lb',lb);b.onclick=()=>{try{closePop()}catch(e){}Promise.resolve().then(fn).catch(err=>{console.error(err);T('Ocurrió un error al abrir esta función')})};l.onclick=()=>b.click();c.append(b,l);g.append(c)}
 const h=E('div','ph2','Estudio');
 if(pn){const heads=[...pn.children].filter(x=>x.classList.contains('ph2'));const ex=heads.find(x=>x.textContent==='Vista')||heads.find(x=>x.textContent==='Exportar');if(ex)pn.insertBefore(h,ex),pn.insertBefore(g,ex);else pn.append(h,g)}
 else{const f=E('div');f.style.cssText='position:fixed;right:10px;bottom:10px;z-index:7;display:flex;gap:6px';for(const c of g.children)f.append(c.firstChild);document.body.appendChild(f)}}
addMenu();
window.LienzoStudyIO={
 async pack(ids){await cardsReady;flushStudy();const slides={};for(const id of ids){try{const v=await kvGet('slides:'+id);if(v&&Array.isArray(v.slides)&&v.slides.length)slides[id]=v}catch(_){}}
const exams={};for(const k of await kvKeys('exam:')){const v=await kvGet(k);if(Array.isArray(v)&&v.length)exams[String(k).slice(5)]=v}
const prefs={};for(const k of ['cx-modo','cx-tema','lienzo-audio','lienzo-bg','lienzo-bomba','lienzo-coltab','lienzo-dots','lienzo-exam-mute','lienzo-fillpref','lienzo-hlcolor','lienzo-mini','lienzo-penbtn2','lienzo-pizarra','lienzo-pres-trans','lienzo-seg','lienzo-sonido','lienzo-tema','lienzo-txfont','lienzo-txhl','lienzo-txrel','lienzo-ui','lienzo-voz','lienzo-xp']){try{const v=localStorage.getItem(k);if(v!=null)prefs[k]=v}catch(_){}}
 return{v:1,cards:CARDS,slides,exams,prefs,leitner:await ltPack()}},
 async unpack(st,idMap){await cardsReady;let nd=0,nc=0,ns=0;if(!st)return{nd,nc,ns};
  const src=st.cards;if(src&&Array.isArray(src.decks)){const have=new Set(CARDS.decks.map(x=>x.id)),added=[];for(const x of src.decks)if(x&&x.id&&!have.has(x.id)){CARDS.decks.push(x);have.add(x.id);added.push(x);nd++;nc+=(x.cards||[]).length}
   const ids=new Set(CARDS.decks.map(x=>x.id));for(const x of added)if(x.parent&&!ids.has(x.parent))x.parent=null;
   if(!CARDS.spd&&src.spd)CARDS.spd=src.spd;
   const todas=new Set(CARDS.decks.flatMap(d=>(d.cards||[]).map(c=>c.id))),vuelven=[];
   for(const x of src.decks){const d=x&&CARDS.decks.find(q=>q.id===x.id);if(!d||d===x)continue;if(!Array.isArray(d.cards))d.cards=[];for(const c of x.cards||[])if(c&&c.id&&!todas.has(c.id)){d.cards.push(c);todas.add(c.id);vuelven.push(c);nc++}}
   if(nd||vuelven.length){for(const x of added)if(!Array.isArray(x.cards))x.cards=[];migrate(CARDS);
    const mine=new Set([...added.flatMap(x=>x.cards),...vuelven].map(c=>c.id)),lg=CARDS.log,seen=new Set(lg.map(l=>l[0]+'|'+l[1]));
    for(const l of Array.isArray(src.log)?src.log:[])if(Array.isArray(l)&&mine.has(l[1])&&!seen.has(l[0]+'|'+l[1])){seen.add(l[0]+'|'+l[1]);lg.push(l)}
    lg.sort((a,b)=>a[0]-b[0]);trimLog(lg);SV.all=true;SV.dirty=true;SV.logFrom=0;await persistCards()}}
  const sl=st.slides||{};for(const k of Object.keys(sl)){const nid=idMap&&idMap[k];if(!nid)continue;try{await kvSet('slides:'+nid,sl[k]);ns+=(sl[k].slides||[]).length}catch(_){}}
  try{if(st.leitner)await ltMerge(st.leitner)}catch(_){}
  let ne=0,fallo=0;for(const[k,v]of Object.entries(st.exams||{})){try{if(!Array.isArray(v))continue;const key='exam:'+((idMap&&idMap[k])||k),ya=await kvGet(key)||[],ts=new Set(ya.map(e=>e.t)),nuevos=v.filter(e=>e&&!ts.has(e.t));if(nuevos.length){await kvSet(key,[...ya,...nuevos]);ne+=nuevos.length}}catch(_){fallo++}}
  try{if(src){CARDS.ach={...(src.ach||{}),...(CARDS.ach||{})};CARDS.gmet={...(src.gmet||{}),...(CARDS.gmet||{})};CARDS.best=Math.max(CARDS.best||0,src.best||0);if(src.goal)CARDS.goal=src.goal;if(src.cfg)CARDS.cfg=src.cfg;if(CARDS.nc==null&&src.nc!=null)CARDS.nc=src.nc;saveCards('meta')}}catch(_){fallo++}
  for(const[k,v]of Object.entries(st.prefs||{})){try{if(/^(lienzo-(?!drv|dev|lib|n-)|cx-)/.test(k)&&typeof v==='string')localStorage.setItem(k,v)}catch(_){fallo++}}
  return{nd,nc,ns,ne,fallo}}};
/* ===== API para la sincronización con Google Drive (módulo drive-sync-js) ===== */
window.lzEstBack=()=>{const nt=document.getElementById('nt');if(nt&&!nt.hidden){nt.hidden=true;return true}
 const m=[...document.querySelectorAll('.es-md')].pop();
 if(m){dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));if(m.isConnected)m.remove();return true}
 if(root.hidden)return false;const b=hd.querySelector('button');b?b.click():closeRoot();return true};
window.LienzoStudySync={
 ready:cardsReady,
 kv:{get:kvGet,set:kvSet,del:kvDel,keys:kvKeys},
 onWrite:fn=>{SYH.fn=fn},onClose:fn=>{SYH.cl=fn},
 uiOpen:()=>!root.hidden,
 idle:()=>(bd.classList.contains('cx-dk')||!!bd.querySelector('.dk-hd'))&&!root.querySelector('.es-selbar')&&!document.querySelector('.es-md'),
 counts:()=>CARDS.decks.map(d=>{const q=queue(d);return[d.id,q.nw.length,q.lrn.length,q.rev.length]}),
 redraw:()=>{const d=bd.querySelector('.dk-hd')&&findDeck(CURE);d?screenEdit(d):screenDecks()},
 healthy:()=>!!(SV.loaded&&!SV.readFail&&!SV.lost.length&&!SV.err),
 get cards(){return CARDS},
 PROG:PROGK,
 lite:d=>liteDeck(d),
 async flush(){if(cdT){clearTimeout(cdT);cdT=0}await persistCards();await SV.q;await Promise.all([...IMGW.values()]).catch(()=>{});try{await ltFlush()}catch(e){}},
 async inline(lite){await untok({decks:[lite]});return lite},
 /* crea o reemplaza un mazo EN SITIO (las referencias existentes siguen valiendo) */
 applyDeck(m){let d=CARDS.decks.find(x=>x.id===m.id);if(!d){d=m;CARDS.decks.push(d)}else if(d!==m){for(const k of Object.keys(d))delete d[k];Object.assign(d,m)}
  if(!Array.isArray(d.cards))d.cards=[];saveCards(d);return d},
 removeDeck(id){const i=CARDS.decks.findIndex(x=>x.id===id);if(i<0)return;const d=CARDS.decks[i];CARDS.decks.splice(i,1);SV.del.add(id);saveCards('meta')},
 log:()=>CARDS.log||(CARDS.log=[]),
 addLog(list){const lg=CARDS.log||(CARDS.log=[]),seen=new Set([...lg.map(l=>l[0]+'|'+l[1]),...(CARDS.undone||[])]);let n=0;for(const l of list)if(Array.isArray(l)&&!seen.has(l[0]+'|'+l[1])){seen.add(l[0]+'|'+l[1]);lg.push(l);n++}
  if(n){lg.sort((a,b)=>a[0]-b[0]);trimLog(lg);SV.logFrom=0;saveCards('meta')}return n},
 applyMeta(f){for(const k of['cfg','goal','ach','best','gmet','nc','spd','undone','bomba'])if(f[k]!==undefined)CARDS[k]=f[k];bombaUse();
  if(CARDS.undone&&CARDS.log){const u=new Set(CARDS.undone),lg=CARDS.log.filter(l=>!u.has(l[0]+'|'+l[1]));if(lg.length!==CARDS.log.length){CARDS.log=lg;SV.logFrom=0}}if(CARDS.cfg&&+CARDS.cfg.ret>=.7&&+CARDS.cfg.ret<=.99)CFG.ret=+CARDS.cfg.ret;saveCards('meta')},
 async ltGet(){await ltReady;return LT},
 async ltApply(v){await ltReady;const n=ltNorm(v);LT.cards=n.cards;LT.ses=n.ses;LT.cfg=n.cfg;LT.del=n.del;LT.rst=n.rst;LT.seq=Math.max(LT.seq,n.seq);LT.t=n.t;LT_DIRTY=true;try{localStorage.setItem('es:leitner-pending',JSON.stringify(LT))}catch(e){}await ltFlush()}
};
window.LienzoEstudio={tarjetas:openCards,presentacion:openSlides,ensenalo:openTeach};
}catch(err){console.error('Estudio:',err)}})();


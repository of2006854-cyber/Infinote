
/* ===== Nitidez lejos del centro del lienzo =====
 El canvas guarda coordenadas con unas 7 cifras (float32). Lejos del origen los puntos se redondeaban y el trazo salia en escalones.
 Cuando la transformacion es muy grande, se resta un origen local con la doble precision de JS antes de entregar las coordenadas al canvas. */
{const P=CanvasRenderingContext2D.prototype,N={};
 for(const m of['setTransform','getTransform','transform','translate','save','restore','moveTo','lineTo','quadraticCurveTo','bezierCurveTo','arc','arcTo','ellipse','rect','roundRect','fillRect','strokeRect','clearRect','fillText','strokeText','createLinearGradient','drawImage'])N[m]=P[m];
 P.setTransform=function(a,b,c,d,e,f){this._o=null;if(typeof a==='number'&&!b&&!c&&a&&d&&(Math.abs(e)>5e4||Math.abs(f)>5e4)){const x=(this.canvas.width/2-e)/a,y=(this.canvas.height/2-f)/d;this._o=[x,y];return N.setTransform.call(this,a,0,0,d,e+a*x,f+d*y)}return N.setTransform.apply(this,arguments)};
 P.getTransform=function(){const T=N.getTransform.call(this),o=this._o;if(o){T.e-=T.a*o[0];T.f-=T.d*o[1]}return T};
 P.save=function(){(this._os||(this._os=[])).push(this._o||null);N.save.call(this)};
 P.restore=function(){if(this._os&&this._os.length)this._o=this._os.pop();N.restore.call(this)};
 P.transform=function(a,b,c,d,e,f){const o=this._o;if(!o)return N.transform.call(this,a,b,c,d,e,f);this._o=null;N.transform.call(this,a,b,c,d,e-o[0],f-o[1])};
 P.translate=function(x,y){const o=this._o;if(!o)return N.translate.call(this,x,y);this._o=null;N.translate.call(this,x-o[0],y-o[1])};
 /* indices de los argumentos que son posiciones [x,y,x,y...] */
 const pos={moveTo:[0],lineTo:[0],quadraticCurveTo:[0,2],bezierCurveTo:[0,2,4],arc:[0],arcTo:[0,2],ellipse:[0],rect:[0],roundRect:[0],fillRect:[0],strokeRect:[0],clearRect:[0],fillText:[1],strokeText:[1],createLinearGradient:[0,2]};
 for(const m in pos){const I=pos[m],F=N[m];if(F)P[m]=function(...a){const o=this._o;if(o)for(const i of I){a[i]-=o[0];a[i+1]-=o[1]}return F.apply(this,a)}}
 P.drawImage=function(...a){const o=this._o;if(o){const i=a.length>5?5:1;a[i]-=o[0];a[i+1]-=o[1]}return N.drawImage.apply(this,a)}}
let cv=document.getElementById('c'),ctx=cv.getContext('2d',{alpha:false}),lv=document.getElementById('live'),lctx=lv.getContext('2d'),zl=document.getElementById('zl'),ALLEL=new Map([...document.querySelectorAll('[id]')].map(e=>[e.id,e])),$=id=>document.getElementById(id)||ALLEL.get(id)||null;
const COLORS=['#000000','#FFFFFF','#B52D32','#2852B5','#00866D','#E9AA00'];
const PCP=new Map();
let dpr=1,W=0,H=0,view={x:0,y:0,z:1},strokes=[],undo=[],redo=[],tool='pen',color=COLORS[0],size=1,cur=null,space=false,dark=false,shape='',penSeen=false,sel=[],selG=null,partial=true,penMode=false,penDown=false,penUp=0,lastE=null,lock=false,lvq=0,incOn=false,incI=2;
function safeView(v){const x=Number(v&&v.x),y=Number(v&&v.y),z=Number(v&&v.z);return{x:Number.isFinite(x)?Math.max(-1e12,Math.min(1e12,x)):0,y:Number.isFinite(y)?Math.max(-1e12,Math.min(1e12,y)):0,z:Number.isFinite(z)&&z>0?Math.max(.0005,Math.min(70,z)):1}}
const ptrs=new Map();let gest=null,erasing=false,snap=false,panning=false,lastP=null,clearT=0;
const idb=new Promise(r=>{try{const q=indexedDB.open('lienzo-img',1);q.onupgradeneeded=()=>q.result.createObjectStore('i');q.onsuccess=()=>r(q.result);q.onerror=()=>r(null);q.onblocked=()=>r(null);setTimeout(()=>r(null),4000)}catch(e){r(null)}});
async function idbPut(k,v){const d=await idb;if(!d)return false;return new Promise(r=>{try{const t=d.transaction('i','readwrite');t.objectStore('i').put(v,k);t.oncomplete=()=>r(true);t.onerror=()=>r(false);t.onabort=()=>r(false)}catch(e){r(false)}})}
async function idbGet(k){const d=await idb;if(!d)return null;return new Promise(r=>{try{const q=d.transaction('i').objectStore('i').get(k);q.onsuccess=()=>r(q.result||null);q.onerror=()=>r(null)}catch(e){r(null)}})}
try{const d=JSON.parse(localStorage.getItem('lienzo-v1')||'null');if(d&&Array.isArray(d.strokes)){strokes=d.strokes;view=safeView(d.view||view);dark=!!d.dark}else view=null}catch(e){view=null}
/* Ajustes de aspecto: se guardan en memoria, localStorage e IndexedDB. Si el teléfono no deja escribir en localStorage, mandan las otras dos copias. */
const PREF={};
function prefGet(k){if(PREF[k]!=null)return PREF[k];try{return localStorage.getItem(k)}catch(e){return null}}
function prefSet(k,v){PREF[k]=v;try{localStorage.setItem(k,v)}catch(e){}idbPut('p:'+k,v)}
dark=temaG(dark);
function temaG(f){const t=prefGet('lienzo-tema');return t?t==='d':f}
for(const s of strokes)if(s.img&&!s.src&&s.id)idbGet(s.id).then(v=>{if(v){s.src=v;draw()}});
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
idb.then(d=>{let ok=true;try{localStorage.setItem('lienzo-t','1');localStorage.removeItem('lienzo-t')}catch(e){ok=false}if(!d&&!ok)$('warn').hidden=false});
const flushSave=()=>{if(save.p){save.p=0;clearTimeout(save.t);saveNow()}};addEventListener('pagehide',flushSave);document.addEventListener('visibilitychange',()=>{if(document.hidden)flushSave()});
function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)}
let kbHold=0,kbTimer=0;const kbEd=()=>{try{return!!TE}catch(e){return false}};
function resize(){
 /* Teclado virtual: la ventana se encoge/estira varias veces (cambio de teclas, sugerencias, mayúsculas). Reasignar el tamaño del canvas en cada paso lo borra y deja la pantalla negra.
    Mientras se edita texto (o justo después) y solo cambia la altura, se conserva el canvas y se normaliza una vez cuando el teclado se estabiliza. */
 if(view&&W&&Math.abs(innerWidth-W)<2&&innerHeight!==H&&(kbEd()||Date.now()<kbHold)){clearTimeout(kbTimer);kbTimer=setTimeout(()=>{kbHold=0;if(kbEd()){kbTimer=setTimeout(resize,400);return}resize()},Math.max(120,kbHold-Date.now()+60));return}
 dpr=Math.min(3,Math.max(1.5,window.devicePixelRatio||1));dpr=Math.min(dpr,Math.sqrt(8e6/(innerWidth*innerHeight)));W=innerWidth;H=innerHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);cv.style.width=W+'px';cv.style.height=H+'px';lv.width=Math.round(W*dpr);lv.height=Math.round(H*dpr);lv.style.width=W+'px';lv.style.height=H+'px';lzc.width=Math.round(W*dpr);lzc.height=Math.round(H*dpr);lzc.style.width=W+'px';lzc.style.height=H+'px';if(!view)view={x:W/2,y:H/2,z:1};draw()}
function tw(x,y){return[(x-view.x)/view.z,(y-view.y)/view.z]}
const DK={'#1b2330':'#eef0f4','#2563eb':'#6b9bff','#dc2626':'#ff7272','#16a34a':'#4ade80','#d97706':'#fbbf24','#7c3aed':'#b197fc','#1e3a8a':'#7b9cff','#166534':'#4cc77a','#78350f':'#c68b59','#6b7280':'#9ca3af','#ea580c':'#fb923c','#eab308':'#facc15','#0d9488':'#2dd4bf','#0ea5e9':'#38bdf8','#db2777':'#f472b6'};
const CC=new Map();
function colD(c){const k=String(c).toLowerCase();if(k==='#000000')return'#ffffff';if(k==='#ffffff')return'#000000';if(k==='#b52d32')return c;if(DK[k])return DK[k];const m=/^#([0-9a-f]{6})$/i.exec(k);if(!m)return c;const n=parseInt(m[1],16),r=n>>16,g=(n>>8)&255,b=n&255,l=(.2126*r+.7152*g+.0722*b)/255;if(l<.3){return '#'+[r,g,b].map(v=>Math.round(v+(255-v)*.55).toString(16).padStart(2,'0')).join('')}return c}
function col(c){if(!dark)return c;let r=CC.get(c);if(r===undefined){r=colD(c);CC.set(c,r)}return r}
function refreshSw(){document.querySelectorAll('.sw').forEach(b=>b.style.background=col(b.dataset.c))}
let dq=0;
let dRect=null;let OVL=false,scnOK=false;const scn=document.createElement('canvas'),scx=scn.getContext('2d');
function dSched(){if(dq)return;dq=requestAnimationFrame(()=>{dq=0;const r=dRect;dRect=null;r&&r!=='F'?drawNow(r):drawNow()})}
function draw(){dRect='F';OVL=false;scnOK=false;dSched()}
function drawO(){OVL=true;dSched()}
function drawPart(x0,y0,x1,y1){scnOK=false;if(dRect!=='F'){dRect=dRect?[Math.min(dRect[0],x0),Math.min(dRect[1],y0),Math.max(dRect[2],x1),Math.max(dRect[3],y1)]:[x0,y0,x1,y1]}dSched()}
function drawLive(){if(lvq)return;lvq=requestAnimationFrame(()=>{lvq=0;lctx.setTransform(1,0,0,1,0,0);lctx.clearRect(0,0,lv.width,lv.height);if(!cur)return;lctx.setTransform(dpr*view.z,0,0,dpr*view.z,dpr*view.x,dpr*view.y);lctx.lineCap='round';lctx.lineJoin='round';const m=ctx;ctx=lctx;path(cur.hl?{...cur,hl:0}:cur);ctx.globalAlpha=1;ctx=m})}
let themeK=null,qR=0;let bgMode='dots',showDots=true;try{const _b=localStorage.getItem('lienzo-bg');if(_b==='dots'||_b==='grid'||_b==='none')bgMode=_b;else if(localStorage.getItem('lienzo-dots')==='0')bgMode='none'}catch(e){}showDots=bgMode!=='none';
/* tema de la interfaz (lienzo-ui), independiente del color de la hoja (lienzo-tema) */
let uiDef=null;
function uiD(){const v=prefGet('lienzo-ui');if(v)return v==='d';if(uiDef===null)uiDef=dark;return uiDef}
idbGet('p:lienzo-ui').then(v=>{if(v&&PREF['lienzo-ui']==null){PREF['lienzo-ui']=v;try{localStorage.setItem('lienzo-ui',v)}catch(e){}applyTheme()}});
function applyTheme(){document.documentElement.style.setProperty('--hoja',dark?'#20242B':'#FAFAF7');document.documentElement.setAttribute('data-theme',uiD()?'dark':'light');refreshSw();try{pressSw()}catch(e){}try{updFillInd()}catch(e){}}
const BBM=new WeakMap();
function bb(s){const p=s.p;let e=BBM.get(p);if(e&&e.n===p.length&&e.w===s.w)return e;let x0=1e12,y0=1e12,x1=-1e12,y1=-1e12;const h=(s.w||0)*(s.pr?1.85:1)/2;for(let i=0;i<p.length;i+=2){const x=p[i],y=p[i+1];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}e={n:p.length,w:s.w,x0:x0-h,y0:y0-h,x1:x1+h,y1:y1+h};BBM.set(p,e);return e}
let JOB=0,jobOn=false,fullMs=0;const bk=document.createElement('canvas');
function drawNow(R){const _t0=performance.now();
 const tok=++JOB;if(jobOn){jobOn=false;R=null}
 const _ov=OVL;OVL=false;
 if(_ov&&scnOK&&!R&&!cur){ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(scn,0,0);try{ovl()}catch(e){}return}
 scnOK=false;
 if(themeK!==dark){themeK=dark;applyTheme()}
 if(qR){cancelAnimationFrame(qR);qR=0}
 const big=!R&&!cur&&!selG&&(strokes.length>2500||fullMs>45),main=ctx;
 const shown=()=>{lctx.setTransform(1,0,0,1,0,0);lctx.clearRect(0,0,lv.width,lv.height);lv.style.opacity=cur&&cur.hl?'.35':'';rv={x:view.x,y:view.y,z:view.z};cv.style.transition='none';cv.style.transform=''};
 if(big){if(bk.width!==cv.width||bk.height!==cv.height){bk.width=cv.width;bk.height=cv.height}ctx=bk.getContext('2d',{alpha:false})}else shown();
 ctx.setTransform(dpr,0,0,dpr,0,0);if(R){ctx.save();ctx.beginPath();ctx.rect(R[0],R[1],R[2]-R[0],R[3]-R[1]);ctx.clip()}ctx.fillStyle=dark?'#20242B':'#FAFAF7';ctx.fillRect(0,0,W,H);
 let g=32,vz=Number.isFinite(view.z)&&view.z>0?Math.max(.0005,Math.min(70,view.z)):1;view.z=vz;let guard=0;while(g*vz<22&&guard++<200)g*=2;while(g*vz>=44&&guard++<400)g/=2;
 if(showDots){const P=g*vz,ox=((view.x%P)+P)%P,oy=((view.y%P)+P)%P,t=Math.max(0,Math.min(1,(P-22)/22)),rx0=R?R[0]:0,ry0=R?R[1]:0,rx1=R?R[2]:W,ry1=R?R[3]:H;
  ctx.setTransform(1,0,0,1,0,0);
  const ix0=Math.floor((rx0-ox)/P)-1,ix1=Math.ceil((rx1-ox)/P),iy0=Math.floor((ry0-oy)/P)-1,iy1=Math.ceil((ry1-oy)/P);
  if(bgMode==='grid'){ctx.fillStyle=dark?'#2e333b':'#e4e4dd';const lw=Math.max(1,Math.round(dpr)),h=lw>>1,V=x=>ctx.fillRect(Math.round(x*dpr)-h,0,lw,cv.height),Hh=y=>ctx.fillRect(0,Math.round(y*dpr)-h,cv.width,lw);
   ctx.globalAlpha=1;for(let i=ix0;i<=ix1;i++)V(ox+i*P);for(let j=iy0;j<=iy1;j++)Hh(oy+j*P);
   if(t>.02){ctx.globalAlpha=t;for(let i=ix0;i<=ix1;i++)V(ox+(i+.5)*P);for(let j=iy0;j<=iy1;j++)Hh(oy+(j+.5)*P)}}
  else{ctx.fillStyle=dark?'#383e48':'#cdcdc5';const d=Math.max(2,Math.round(2*dpr)),D=(x,y)=>ctx.fillRect(Math.round(x*dpr-d/2),Math.round(y*dpr-d/2),d,d);
   ctx.globalAlpha=1;for(let i=ix0;i<=ix1;i++)for(let j=iy0;j<=iy1;j++)D(ox+i*P,oy+j*P);
   if(t>.02){ctx.globalAlpha=t;for(let i=ix0;i<=ix1;i++)for(let j=iy0;j<=iy1;j++){const x=ox+i*P,y=oy+j*P;D(x+P/2,y);D(x,y+P/2);D(x+P/2,y+P/2)}}}
  ctx.globalAlpha=1}
 ctx.setTransform(dpr*view.z,0,0,dpr*view.z,dpr*view.x,dpr*view.y);
 ctx.lineCap='round';ctx.lineJoin='round';ctx.imageSmoothingQuality='high';
 const zi=1/view.z,vx0=((R?R[0]:0)-view.x)*zi,vy0=((R?R[1]:0)-view.y)*zi,vx1=((R?R[2]:W)-view.x)*zi,vy1=((R?R[3]:H)-view.y)*zi,mg=2*zi,A=[],B=[],C=[],D=[];
 for(const s of strokes){const b=bb(s);if(b.x1<vx0-mg||b.x0>vx1+mg||b.y1<vy0-mg||b.y0>vy1+mg)continue;if(!s.img&&(b.x1-b.x0)*view.z<.5&&(b.y1-b.y0)*view.z<.5)continue;const lv=s.zb!==undefined?s.zb:s.img?(s.fill?1:0):s.hl?2:3;(lv===0?A:lv===1?B:lv===2?C:D).push(s)}
 const one=s=>{try{if(s.img)drawImg(s);else if(s.hl||(s.er&&s.er.length)||s.t==='ab'||s.t==='pc')hlDraw(s);else path(s)}catch(e){ctx.setLineDash([]);ctx.globalAlpha=1}};
 if(big){const Q=A.concat(B,C,D),back=ctx,V={x:view.x,y:view.y,z:view.z};let q=0,work=0;ctx=main;jobOn=true;
  const step=()=>{if(tok!==JOB)return;const prev=ctx;ctx=back;const t=performance.now();while(q<Q.length){const o=Q[q++];one(o);if((o.img||(q&31)===0)&&performance.now()-t>12)break}ctx.globalAlpha=1;ctx=prev;work+=performance.now()-t;
   if(q<Q.length){requestAnimationFrame(step);return}
   if(cur){requestAnimationFrame(step);return}jobOn=false;fullMs=work;if(view.x!==V.x||view.y!==V.y||view.z!==V.z){draw();return}
   shown();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(bk,0,0);ctx.setTransform(dpr*view.z,0,0,dpr*view.z,dpr*view.x,dpr*view.y);try{ovl()}catch(e){}
   const zt=Math.round(view.z*100)+'%';if(zl.textContent!==zt){zl.textContent=zt;zoomInd()}lastDrawT=performance.now()};
  step();lastDur=performance.now()-_t0;return}
 for(const L of[A,B,C,D])for(const s of L)one(s);
 if(!R&&!cur)fullMs=performance.now()-_t0;
 ctx.globalAlpha=1;
 if(cur){if(incOn&&!cur.hl){path(cur);ctx.globalAlpha=1}else drawLive()}
 if(!R&&!cur&&selG&&(selG.m==='lasso'||selG.m==='marq')){try{if(scn.width!==cv.width||scn.height!==cv.height){scn.width=cv.width;scn.height=cv.height}scx.setTransform(1,0,0,1,0,0);scx.drawImage(cv,0,0);scnOK=true}catch(e){scnOK=false}}
 try{ovl()}catch(e){}
 if(R)ctx.restore();
 const zt=Math.round(view.z*100)+'%';if(zl.textContent!==zt){zl.textContent=zt;zoomInd()}
 lastDur=performance.now()-_t0;lastDrawT=performance.now();
}
let HO=null,HOg=null;
/* Caché de resaltador borrado: el trazo (ya con huecos) se guarda en un bitmap y cada paso de goma solo perfora los huecos nuevos,
   así borrar resaltador cuesta lo mismo que borrar lápiz. Sin caché (bitmap enorme) se usa el método anterior. */
const HC=new Map();let hcBytes=0;const HC_MAX=64e6,HC_PX=9e6;
function hcDrop(s){const c=HC.get(s);if(c){hcBytes-=c.b;HC.delete(s)}}
function hcPunch(c,e,from){const g=c.g;g.save();g.setTransform(c.k,0,0,c.k,-c.x0*c.k,-c.y0*c.k);g.globalCompositeOperation='destination-out';g.globalAlpha=1;g.fillStyle='#000';g.beginPath();
 for(let i=from*3;i<e.length;i+=3){g.moveTo(e[i]+e[i+2],e[i+1]);g.arc(e[i],e[i+1],e[i+2],0,7)}g.fill();g.restore();c.n=e.length/3}
function hcMove(s,o){const c=HC.get(s);if(!c)return;try{const cv2=document.createElement('canvas');cv2.width=c.cv.width;cv2.height=c.cv.height;const g=cv2.getContext('2d');g.drawImage(c.cv,0,0);
 const n={...c,cv:cv2,g,er:o.er,p:o.p};HC.set(o,n);hcBytes+=n.b;hcTrim()}catch(e){}}
function hcTrim(){for(const[k,c]of HC){if(hcBytes<=HC_MAX)break;hcBytes-=c.b;HC.delete(k)}}
function hcGet(s){const SE=s.er||[];const k=dpr*view.z,cl=col(s.c);let c=HC.get(s);
 if(c&&(c.k!==k||c.p!==s.p||c.er!==s.er||c.w!==s.w||c.cl!==cl||c.o!==s.o||c.cap!==s.cap||c.n>SE.length/3)){hcDrop(s);c=null}
 if(c){HC.delete(s);HC.set(s,c);if(c.n<SE.length/3)hcPunch(c,SE,c.n);return c}
 const b=bb(s),mg=s.w*.25+2,x0=b.x0-mg,y0=b.y0-mg,w=Math.ceil((b.x1+mg-x0)*k)+1,h=Math.ceil((b.y1+mg-y0)*k)+1;
 if(!(w>0&&h>0)||w*h>HC_PX)return null;
 const cv2=document.createElement('canvas');cv2.width=w;cv2.height=h;const g=cv2.getContext('2d');
 g.setTransform(k,0,0,k,-x0*k,-y0*k);g.lineCap='round';g.lineJoin='round';
 const mc=ctx;ctx=g;try{path(s.hl?{...s,hl:0}:s)}finally{ctx=mc}
 c={cv:cv2,g,k,x0,y0,p:s.p,er:s.er,w:s.w,cl,o:s.o,cap:s.cap,n:0,b:w*h*4};c.bw=w;c.bh=h;hcPunch(c,SE,0);
 if(c.b>HC_MAX)return null;HC.set(s,c);hcBytes+=c.b;hcTrim();return c}
function hlDraw(s){if((!s.er||!s.er.length)&&s.t!=='ab'&&s.t!=='pc'){path(s);return}
 let hc=null;try{hc=hcGet(s)}catch(e){hc=null}
 if(hc){const dx=Math.round((hc.x0*view.z+view.x)*dpr),dy=Math.round((hc.y0*view.z+view.y)*dpr);
  if(dx>=cv.width||dy>=cv.height||dx+hc.bw<=0||dy+hc.bh<=0)return;
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=s.hl?.35:1;ctx.drawImage(hc.cv,dx,dy);ctx.restore();return}
 if(!HO)HO=document.createElement('canvas');if(HO.width!==cv.width||HO.height!==cv.height){HO.width=cv.width;HO.height=cv.height;HOg=HO.getContext('2d')}
 const g=HOg,b=bb(s),m=2,k=dpr*view.z;let sx=Math.floor((b.x0*view.z+view.x)*dpr)-m,sy=Math.floor((b.y0*view.z+view.y)*dpr)-m,ex=Math.ceil((b.x1*view.z+view.x)*dpr)+m,ey=Math.ceil((b.y1*view.z+view.y)*dpr)+m;
 sx=Math.max(0,sx);sy=Math.max(0,sy);ex=Math.min(HO.width,ex);ey=Math.min(HO.height,ey);const sw=ex-sx,sh=ey-sy;if(sw<=0||sh<=0)return;
 g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(sx,sy,sw,sh);
 g.save();g.beginPath();g.rect(sx,sy,sw,sh);g.clip();g.setTransform(k,0,0,k,dpr*view.x,dpr*view.y);g.lineCap='round';g.lineJoin='round';
 const mc=ctx;ctx=g;try{path(s.hl?{...s,hl:0}:s)}finally{ctx=mc}
 g.globalCompositeOperation='destination-out';g.globalAlpha=1;g.fillStyle='#000';g.setLineDash([]);g.setTransform(1,0,0,1,0,0);g.beginPath();const e=s.er||[];for(let i=0;i<e.length;i+=3){const cx=(e[i]*view.z+view.x)*dpr,cy=(e[i+1]*view.z+view.y)*dpr,rr=e[i+2]*k;if(cx+rr<sx||cx-rr>ex||cy+rr<sy||cy-rr>ey)continue;g.moveTo(cx+rr,cy);g.arc(cx,cy,rr,0,7)}g.fill();g.restore();g.globalCompositeOperation='source-over';
 ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=s.hl?.35:1;ctx.drawImage(HO,sx,sy,sw,sh,sx,sy,sw,sh);ctx.restore()}
var zIT=0,zLz=null;
function zoomInd(){const z=Math.round(view.z*100);if(zLz===null){zLz=z;return}if(z===zLz)return;zLz=z;if(tool==='view')return;const e=document.getElementById('zind');if(!e)return;e.textContent=z+'%';e.classList.add('on');clearTimeout(zIT);zIT=setTimeout(()=>e.classList.remove('on'),900)}
function zoomAt(px,py,k){const nz=Math.min(70,Math.max(.0005,view.z*k));k=nz/view.z;view.x=px-(px-view.x)*k;view.y=py-(py-view.y)*k;view.z=nz}
function bbox(L=strokes){let x0=1e12,y0=1e12,x1=-1e12,y1=-1e12;for(const s of L){const b=bb(s);if(b.x0<x0)x0=b.x0;if(b.x1>x1)x1=b.x1;if(b.y0<y0)y0=b.y0;if(b.y1>y1)y1=b.y1}return{x0,y0,x1,y1}}
function fit(){if(window.vtMap){window.vtMap.open();return}fitOld()}
function fitOld(){if(!strokes.length){view={x:W/2,y:H/2,z:1};draw();return}
 const b=bbox(),bw=Math.max(b.x1-b.x0,40),bh=Math.max(b.y1-b.y0,40),z=Math.min(2,(W-40)/bw,(H-150)/bh);
 view={z,x:(W-bw*z)/2-b.x0*z+(bw-(b.x1-b.x0))*z/2,y:(H+70-bh*z)/2-b.y0*z+(bh-(b.y1-b.y0))*z/2};draw();save()}
function pushU(){undo.push(strokes.slice());if(undo.length>100)undo.shift();redo=[]}
function doUndo(){if(!undo.length)return;redo.push(strokes);strokes=undo.pop();sel=[];draw();save()}
function doRedo(){if(!redo.length)return;undo.push(strokes);strokes=redo.pop();sel=[];draw();save()}
function segD(px,py,ax,ay,bx,by){const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy;let t=l?((px-ax)*dx+(py-ay)*dy)/l:0;t=Math.max(0,Math.min(1,t));return Math.hypot(px-ax-t*dx,py-ay-t*dy)}
function hit(s,x,y,r){const p=s.p;if(s.img)return pip(x,y,p);if(s.f&&pip(x,y,p))return true;if(p.length<4)return Math.hypot(x-p[0],y-p[1])<r;for(let i=0;i<p.length-2;i+=2)if(segD(x,y,p[i],p[i+1],p[i+2],p[i+3])<r)return true;return false}
let ersPos=null,eT=0;
function erase(e){const r=ersR/view.z,evs=(e.type!=='pointerdown'&&e.getCoalescedEvents)?e.getCoalescedEvents():null,L=evs&&evs.length?evs:[e],pts=[];
 if(!lastE)eT=0;
 for(const ev of L){if(ev.timeStamp&&ev.timeStamp<=eT)continue;eT=ev.timeStamp||eT;const[x,y]=tw(ev.clientX,ev.clientY);if(!lastE)lastE=[x,y];const d=Math.hypot(x-lastE[0],y-lastE[1]),n=Math.max(1,Math.ceil(d/(r*.5)));
  for(let i=1;i<=n;i++)pts.push(lastE[0]+(x-lastE[0])*i/n,lastE[1]+(y-lastE[1])*i/n);lastE=[x,y]}
 if(!pts.length)return;ersPos={x:e.clientX,y:e.clientY};eraseBatch(pts,r)}
let ersRect=null;
function eraseBatch(pts,r){let x0=1e12,y0=1e12,x1=-1e12,y1=-1e12;
 for(let i=0;i<pts.length;i+=2){if(pts[i]<x0)x0=pts[i];if(pts[i]>x1)x1=pts[i];if(pts[i+1]<y0)y0=pts[i+1];if(pts[i+1]>y1)y1=pts[i+1]}
 x0-=r;y0-=r;x1+=r;y1+=r;let ch=false;const out=[],rem=[];
 for(const s of strokes){if(s.img){out.push(s);continue}const bq=bb(s);if(x1<bq.x0||x0>bq.x1||y1<bq.y0||y0>bq.y1){out.push(s);continue}
  const R=r+s.w/2,soft=partial&&!s.f;let cs=s,gone=false;
  for(let i=0;i<pts.length;i+=2){const x=pts[i],y=pts[i+1];if(x<bq.x0-r||x>bq.x1+r||y<bq.y0-r||y>bq.y1+r||!hit(s,x,y,R))continue;
   if(soft){const nh=holeS(cs,x,y,r);if(nh!==cs){cs=nh;ch=true}}else{gone=true;ch=true;rem.push(bq);break}}
  if(!gone)out.push(cs)}
 if(ch){if(!snap){pushU();snap=true}strokes=out}
 const Z=view.z,m=4;let a=x0*Z+view.x-m,b=y0*Z+view.y-m,c=x1*Z+view.x+m,d=y1*Z+view.y+m;
 for(const q of rem){a=Math.min(a,q.x0*Z+view.x-m);b=Math.min(b,q.y0*Z+view.y-m);c=Math.max(c,q.x1*Z+view.x+m);d=Math.max(d,q.y1*Z+view.y+m)}
 const cur2=[a,b,c,d];if(ersRect){a=Math.min(a,ersRect[0]);b=Math.min(b,ersRect[1]);c=Math.max(c,ersRect[2]);d=Math.max(d,ersRect[3])}
 ersRect=cur2;drawPart(a,b,c,d)}
let ersOwn=new WeakSet();
function holeS(s,x,y,r){let o=ersOwn.has(s)?s:null;const e=s.er||[],n=e.length;if(n>=3&&Math.hypot(e[n-3]-x,e[n-2]-y)<r*.2&&Math.abs(e[n-1]-r)<r*.05)return s;if(!o){o={...s,er:e.slice()};ersOwn.add(o);hcMove(s,o)}o.er.push(Math.round(x*1e6)/1e6,Math.round(y*1e6)/1e6,Math.round(r*1e6)/1e6);return o}

/* ===== Flechas/líneas editables: arrastra los 3 puntos azules (inicio, medio = curva, fin) ===== */
const CNED=/^(line|arc|arch|swoop|sine|bell)\|/;

/* ===== tamaño relativo, imán de ángulo y etiqueta de grados ===== */
const SNAPD=6*Math.PI/180;
function snapA(a){const st=Math.PI/4,n=Math.round(a/st);return Math.abs(a-n*st)<SNAPD?{a:n*st,s:true}:{a,s:false}}
function angDeg(dx,dy){const a=Math.abs(Math.atan2(dy,dx))*180/Math.PI;return Math.round(a>90?180-a:a)}
function absDeg(r){let d=(((r||0)*180/Math.PI)%180+180)%180;if(d>90)d=180-d;return Math.round(d)}
function cnW0(){return Math.max(penW(false),wsc(.8))}
function cnH0(){return wsc(9)}
let TIP=null,tipSn=false;
function tip(txt,cx,cy,sn){if(!TIP){TIP=document.createElement('div');TIP.style.cssText='position:fixed;z-index:40;pointer-events:none;font:600 12px system-ui,sans-serif;padding:3px 8px;border-radius:6px;border:1px solid;transform:translate(-50%,0);white-space:nowrap';document.body.appendChild(TIP)}
 TIP.textContent=txt+(sn?'  ✓':'');TIP.style.background=sn?'#1a56db':(dark?'#2b3038':'#f3f3f3');TIP.style.color=sn?'#fff':(dark?'#eee':'#333');TIP.style.borderColor=sn?'#1a56db':(dark?'#555':'#ccc');
 TIP.style.left=Math.max(50,Math.min(W-50,cx))+'px';TIP.style.top=(cy<150?cy+40:cy-56)+'px';TIP.style.display='block';
 if(sn&&!tipSn){try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}}tipSn=sn}
function hideTip(){if(TIP)TIP.style.display='none';tipSn=false}
function tipShape(e){const i=shapePts.info;if(!i)return;if(i.l!==undefined)tip(Math.round(i.l)+' · '+angDeg(i.dx,i.dy)+'°',e.clientX,e.clientY,i.s);else tip(Math.round(i.w)+' × '+Math.round(i.h),e.clientX,e.clientY,false)}
cv.addEventListener('pointerup',hideTip);cv.addEventListener('pointercancel',hideTip);
function cnEd(s){return !!(s.cn&&CNED.test(s.cn.v))}
function cnRegen(s){const n=s.cn;n.w=relW?Math.max(s.w,.8/view.z):s.w;const p=CN.make(n.v,n.a,n.b,n.w,n.hm,n.c);s.br=p.br;s.p=p}
function cnMove(c,dx,dy){const m=q=>q?[q[0]+dx,q[1]+dy]:null;return{...c,a:m(c.a),b:m(c.b),c:m(c.c)}}
function cnMidW(c){return c.c?[.25*c.a[0]+.5*c.c[0]+.25*c.b[0],.25*c.a[1]+.5*c.c[1]+.25*c.b[1]]:CN.mid(c.v,c.a,c.b,null)}
function cnW(s,k){const c=s.cn;return k==='a'?c.a:k==='b'?c.b:cnMidW(c)}
function cnHandles(s){const X=q=>[q[0]*view.z+view.x,q[1]*view.z+view.y];const m=X(cnMidW(s.cn));if(s.lb){const r=lbRect(s);if(!r.side)m[1]=r.y1*view.z+view.y+11}return{a:X(s.cn.a),b:X(s.cn.b),m}}
function cnDrag(g,x,y){const s=sel[0],c=s.cn,px=x+g.ox,py=y+g.oy;let a=c.a,b=c.b,k=c.c;
 g.snap=false;
 if(g.k==='a'||g.k==='b'){const pv=g.k==='a'?b:a,dx=px-pv[0],dy=py-pv[1],l=Math.hypot(dx,dy),r=l>0?snapA(Math.atan2(dy,dx)):{s:false};let qx=px,qy=py;if(r.s){qx=pv[0]+l*Math.cos(r.a);qy=pv[1]+l*Math.sin(r.a)}g.snap=r.s;if(g.k==='a')a=[qx,qy];else b=[qx,qy]}
 else{const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;k=[2*px-mx,2*py-my];const ch=Math.hypot(b[0]-a[0],b[1]-a[1])||1,off=Math.abs((px-mx)*(b[1]-a[1])-(py-my)*(b[0]-a[0]))/ch;if(off<8/view.z){k=[mx,my];g.snap=true}}
 if(g.snap&&!g.sn0){try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}}g.sn0=g.snap;
 const n={...c,a,b,c:k};s.cn=n;const p=CN.make(n.v,a,b,n.w,n.hm,k);s.br=p.br;s.p=p}
function cnOvl(s){const h=cnHandles(s),g=selG&&selG.m==='cn'?selG:null;ctx.save();ctx.setLineDash([]);
 if(s.sk){for(const k of['a','b','m']){const q=h[k];ctx.beginPath();ctx.arc(q[0],q[1],k==='m'?5.5:6.5,0,7);ctx.fillStyle=k==='m'?'#a5a2f0':(dark?'#20242B':'#fff');ctx.strokeStyle=k==='m'?'#a5a2f0':SKC;ctx.lineWidth=1.5;ctx.fill();ctx.stroke()}ctx.restore();return}
 for(const k of['a','b','m']){const q=h[k];ctx.beginPath();ctx.arc(q[0],q[1],k==='m'?7:8,0,7);ctx.fillStyle=k==='m'?'#fff':'#1a56db';ctx.strokeStyle='#1a56db';ctx.lineWidth=k==='m'?2.5:2;ctx.fill();ctx.stroke()}
 {const c=s.cn,L=Math.hypot(c.b[0]-c.a[0],c.b[1]-c.a[1]),an=angDeg(c.b[0]-c.a[0],c.b[1]-c.a[1]),q=h[g?g.k:'m'],t=Math.round(L)+' · '+an+'°'+(g&&g.snap?'  ✓':'');
  ctx.font='600 12px system-ui,sans-serif';const w=ctx.measureText(t).width+16;let bx=Math.max(6,Math.min(W-w-6,q[0]-w/2)),by=q[1]+22;if(by>H-60)by=q[1]-44;
  ctx.fillStyle=g&&g.snap?'#1a56db':(dark?'#2b3038':'#f3f3f3');ctx.strokeStyle=dark?'#555':'#ccc';ctx.lineWidth=1;ctx.beginPath();ctx.roundRect?ctx.roundRect(bx,by,w,22,5):ctx.rect(bx,by,w,22);ctx.fill();ctx.stroke();
  ctx.fillStyle=g&&g.snap?'#fff':(dark?'#eee':'#333');ctx.textBaseline='middle';ctx.fillText(t,bx+8,by+11)}
 ctx.restore()}
function handles(){const b=bbox(sel),X=x=>x*view.z+view.x,Y=y=>y*view.z+view.y;
 return{nw:[X(b.x0),Y(b.y0)],ne:[X(b.x1),Y(b.y0)],se:[X(b.x1),Y(b.y1)],sw:[X(b.x0),Y(b.y1)],rot:[(X(b.x0)+X(b.x1))/2,Y(b.y0)-30],...((b.x1-b.x0)*view.z>70?{n:[(X(b.x0)+X(b.x1))/2,Y(b.y0)],s:[(X(b.x0)+X(b.x1))/2,Y(b.y1)]}:{}),...((b.y1-b.y0)*view.z>70?{w:[X(b.x0),(Y(b.y0)+Y(b.y1))/2],e:[X(b.x1),(Y(b.y0)+Y(b.y1))/2]}:{})}}
function ovl(){try{updSbar()}catch(e){}ctx.setTransform(dpr,0,0,dpr,0,0);ctx.lineWidth=1.5;ctx.strokeStyle=dark?'#8e8e8e':'#6e6e6e';ctx.fillStyle=dark?'#f2f2f2':'#fff';
 if(erasing&&ersPos){ctx.save();ctx.setLineDash([]);ctx.lineWidth=1.2;ctx.strokeStyle=dark?'#ffffffaa':'#00000088';ctx.beginPath();ctx.arc(ersPos.x,ersPos.y,ersR,0,7);ctx.stroke();ctx.restore()}
 if(selG&&selG.m==='lasso'){const P=selG.pts;ctx.setLineDash([5,4]);ctx.beginPath();for(let i=0;i<P.length;i+=2){const X=P[i]*view.z+view.x,Y=P[i+1]*view.z+view.y;i?ctx.lineTo(X,Y):ctx.moveTo(X,Y)}ctx.closePath();ctx.stroke();ctx.setLineDash([])}
 if(selG&&selG.m==='marq'){const g=selG,X=x=>x*view.z+view.x,Y=y=>y*view.z+view.y;ctx.setLineDash([5,4]);ctx.strokeRect(X(g.x0),Y(g.y0),(g.x1-g.x0)*view.z,(g.y1-g.y0)*view.z);ctx.setLineDash([])}
 if((tool==='select'||tool==='lasso')&&sel.length===1&&cnEd(sel[0])){cnOvl(sel[0])}else if((tool==='select'||tool==='lasso')&&sel.length===1&&isSk(sel[0])){skOvl(sel[0])}else if((tool==='select'||tool==='lasso')&&sel.length){const h=handles();ctx.setLineDash([5,4]);ctx.strokeRect(h.nw[0],h.nw[1],h.se[0]-h.nw[0],h.se[1]-h.nw[1]);ctx.setLineDash([]);
  ctx.beginPath();ctx.moveTo((h.nw[0]+h.ne[0])/2,h.nw[1]);ctx.lineTo(h.rot[0],h.rot[1]);ctx.stroke();
  for(const k in h){ctx.beginPath();ctx.arc(h[k][0],h[k][1],k==='rot'?7:6,0,7);ctx.fill();ctx.stroke()}}}
function prep(){pushU();const set=new Set(sel),mp=new Map();strokes=strokes.map(s=>{if(!set.has(s))return s;const c={...s,p:s.p.slice()};mp.set(s,c);return c});sel=sel.map(s=>mp.get(s))}
function beginT(m,k,x,y){const b=bbox(sel),cx=(b.x0+b.x1)/2,cy=(b.y0+b.y1)/2;
 selG={m,k,x,y,i:0,cx,cy,a0:Math.atan2(y-cy,x-cx),a0abs:sel.length===1?(sel[0].img?Math.atan2(sel[0].p[3]-sel[0].p[1],sel[0].p[2]-sel[0].p[0]):(sel[0].ro||0)*Math.PI/180):0,bro:sel.map(q=>q.ro||0),blb:sel.map(q=>q.lb),base:sel.map(s=>s.p.slice()),bcn:sel.map(s=>s.cn?JSON.parse(JSON.stringify(s.cn)):null),bw:sel.map(s=>s.w),ber:sel.map(s=>s.er?s.er.slice():null),
  A:({nw:[b.x1,b.y1],ne:[b.x0,b.y1],se:[b.x0,b.y0],sw:[b.x1,b.y0],n:[b.x0,b.y1],s:[b.x0,b.y0],e:[b.x0,b.y0],w:[b.x1,b.y0]})[k]||[0,0],C:({nw:[b.x0,b.y0],ne:[b.x1,b.y0],se:[b.x1,b.y1],sw:[b.x0,b.y1],n:[b.x0,b.y0],s:[b.x0,b.y1],e:[b.x1,b.y0],w:[b.x0,b.y0]})[k]||[0,0]}}
function selDown(e){const sx=e.clientX,sy=e.clientY,[x,y]=tw(sx,sy);
 if(sel.length===1&&cnEd(sel[0])){const hp=cnHandles(sel[0]);for(const k of['m','a','b'])if(Math.hypot(sx-hp[k][0],sy-hp[k][1])<24){const w=cnW(sel[0],k);selG={m:'cn',k,x,y,i:0,L:null,ox:w[0]-x,oy:w[1]-y};draw();return}}
 if(sel.length){const h=handles();if(!(sel.length===1&&cnEd(sel[0])))for(const k in h)if(Math.hypot(sx-h[k][0],sy-h[k][1])<18){beginT(k==='rot'?'rot':'scale',k,x,y);return}
  const b=bbox(sel),r0=10/view.z,onInk=(!sel.some(s=>!s.img&&hit(s,x,y,r0+s.w/2))&&strokes.some(s=>!s.img&&!sel.includes(s)&&hit(s,x,y,r0+s.w/2)))||(!sel.some(s=>!s.img&&!SOFT(s)&&hit(s,x,y,r0+s.w/2))&&strokes.some(s=>!s.img&&!SOFT(s)&&!sel.includes(s)&&hit(s,x,y,r0+s.w/2)));if(!onInk&&x>=b.x0&&x<=b.x1&&y>=b.y0&&y<=b.y1&&!e.shiftKey){beginT('move','',x,y);return}}
 let t=null;const r=10/view.z;for(const pass of[0,1,2]){for(let i=strokes.length-1;i>=0&&!t;i--){const s=strokes[i];if((s.img?2:SOFT(s)?1:0)===pass&&hit(s,x,y,r+s.w/2))t=s}}
 if(t&&(t.img&&!t.nt||SOFT(t))&&!e.shiftKey){sel=[];selG=tool==='lasso'?{m:'lasso',pts:[x,y],img:t}:{m:'marq',x0:x,y0:y,x1:x,y1:y,img:t};draw();return}
 if(t){if(e.shiftKey)sel=sel.includes(t)?sel.filter(s=>s!==t):[...sel,t];else{sel=[t];beginT('move','',x,y)}draw();return}
 sel=[];selG=tool==='lasso'?{m:'lasso',pts:[x,y]}:{m:'marq',x0:x,y0:y,x1:x,y1:y};draw()}
function selMove(e){const[x,y]=tw(e.clientX,e.clientY),g=selG;
 if(g.m==='lasso'){g.pts.push(x,y);drawO();return}
 if(g.m==='marq'){g.x1=x;g.y1=y;drawO();return}
 if(!g.i){if(Math.hypot(x-g.x,y-g.y)*view.z<3)return;g.i=1;prep()}
 if(g.m==='cn'){cnDrag(g,x,y);draw();return}
 const f=(fn,rk=1)=>sel.forEach((s,i)=>{const b=g.base[i],p=s.p=new Array(b.length);for(let j=0;j<b.length;j+=2){const q=fn(b[j],b[j+1]);p[j]=q[0];p[j+1]=q[1]}const bc=g.bcn&&g.bcn[i];if(bc&&g.m==='rot'&&!CNED.test(bc.v))delete s.cn;else if(bc){const t=q=>fn(q[0],q[1]);s.cn={...bc,a:t(bc.a),b:t(bc.b),c:bc.c?t(bc.c):null,w:bc.w*rk,hm:bc.hm*rk}}const bl=g.blb&&g.blb[i];if(bl){let at=bl.at;if(!at&&bc&&!s.cn){const r=lbRect({cn:bc,lb:bl,p:b});at=[r.cx,r.cy]}s.lb={...bl,s:bl.s*rk};if(at&&!s.cn)s.lb.at=fn(at[0],at[1])}const be=g.ber&&g.ber[i];if(be){const e=s.er=new Array(be.length);for(let j=0;j<be.length;j+=3){const q=fn(be[j],be[j+1]);e[j]=q[0];e[j+1]=q[1];e[j+2]=be[j+2]*rk}}});
 if(g.m==='move'){const dx=x-g.x,dy=y-g.y;f((a,b)=>[a+dx,b+dy])}
 else if(g.m==='rot'){let an=Math.atan2(y-g.cy,x-g.cx)-g.a0;{const A=g.a0abs||0;let t=A+an;if(e.shiftKey)t=Math.round(t/(Math.PI/12))*Math.PI/12;else{const r=snapA(t);if(r.s)t=r.a;if(r.s&&!g.sn0){try{navigator.vibrate&&navigator.vibrate(8)}catch(_){}}g.sn0=r.s;g.snap=r.s}an=t-A;g.abs=t}tip('↻ '+absDeg(g.abs)+'°',e.clientX,e.clientY,!!g.snap||e.shiftKey);const co=Math.cos(an),si=Math.sin(an);f((a,b)=>[g.cx+(a-g.cx)*co-(b-g.cy)*si,g.cy+(a-g.cx)*si+(b-g.cy)*co]);sel.forEach((q,i)=>{if(!q.img)q.ro=g.bro[i]+an*180/Math.PI})}
 else{const[ax,ay]=g.A,[qx,qy]=g.C;let fx,fy;
  const side=g.k.length===1;if(g.k==='n'||g.k==='s'){fx=1;fy=(y-ay)/(qy-ay||1)}else if(g.k==='e'||g.k==='w'){fy=1;fx=(x-ax)/(qx-ax||1)}else if(e.shiftKey){fx=(x-ax)/(qx-ax||1);fy=(y-ay)/(qy-ay||1)}else{const d=(qx-ax)**2+(qy-ay)**2||1;fx=fy=((x-ax)*(qx-ax)+(y-ay)*(qy-ay))/d}
  fx=Math.max(.05,fx);fy=Math.max(.05,fy);const fw=side?1:Math.sqrt(fx*fy);f((a,b)=>[ax+(a-ax)*fx,ay+(b-ay)*fy],fw);sel.forEach((s,i)=>{if(typeof g.bw[i]==='number')s.w=g.bw[i]*fw});const tu=g.k==='n'||g.k==='s'?fy:g.k==='e'||g.k==='w'?fx:fw;sel.forEach((s,i)=>{if(!s.txt)return;const b=g.base[i];if(sel.length===1){s.p=b.map((v,j)=>j%2?ay+(v-ay)*tu:ax+(v-ax)*tu)}else{const cx=(b[0]+b[4])/2,cy=(b[1]+b[5])/2,nx=ax+(cx-ax)*fx,ny=ay+(cy-ay)*fy;s.p=b.map((v,j)=>j%2?ny+(v-cy)*tu:nx+(v-cx)*tu)}})}
 draw()}
function pip(x,y,P){let c=false;for(let i=0,j=P.length-2;i<P.length;j=i,i+=2){const xi=P[i],yi=P[i+1],xj=P[j],yj=P[j+1];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c}
function hlRefine(inf){if(sel.some(s=>!s.img&&!SOFT(s)))sel=sel.filter(s=>{if(s.img||!SOFT(s))return true;const p=s.p;for(let i=0;i<p.length;i+=2)if(!inf(p[i],p[i+1]))return false;return true})}
function selFrac(s,inf){const p=s.p;if(p.length<4)return inf(p[0],p[1])&&!erCov(s,p[0],p[1])?1:0;let tot=0,inn=0;
 for(let i=0;i+3<p.length;i+=2){const mx=(p[i]+p[i+2])/2,my=(p[i+1]+p[i+3])/2;if(erCov(s,mx,my))continue;const d=Math.hypot(p[i+2]-p[i],p[i+3]-p[i+1]);tot+=d;if(inf(mx,my))inn+=d}
 return tot>0?inn/tot:(inf(p[0],p[1])?1:0)}
function selPick(inf,x0,y0,x1,y1,imgIn){const out=[],loose=[];
 for(const s of strokes){const p=s.p;if(s.img){if(imgIn(p))out.push(s);continue}
  const b=bb(s);if(b.x1<x0||b.x0>x1||b.y1<y0||b.y0>y1)continue;
  const f=selFrac(s,inf);if(f>=.5)out.push(s);else if(f>0)loose.push(s)}
 return out.some(s=>!s.img)?out:out.concat(loose)}
function selEnd(){const g=selG;selG=null;
 if(g.m==='lasso'){const P=g.pts;if(g.img&&!P.some((v,i)=>Math.abs(v-P[i%2])*view.z>4)){sel=[g.img];draw();return}if(P.length>=6){let a=1e12,b=1e12,c=-1e12,d=-1e12;for(let i=0;i<P.length;i+=2){a=Math.min(a,P[i]);c=Math.max(c,P[i]);b=Math.min(b,P[i+1]);d=Math.max(d,P[i+1])}sel=selPick((x,y)=>pip(x,y,P),a,b,c,d,p=>{for(let i=0;i<8;i+=2)if(!pip(p[i],p[i+1],P))return false;return true})}hlRefine((x,y)=>pip(x,y,P));draw();return}
 if(g.m==='marq'){const x0=Math.min(g.x0,g.x1),x1=Math.max(g.x0,g.x1),y0=Math.min(g.y0,g.y1),y1=Math.max(g.y0,g.y1);
  if((x1-x0)*view.z>4||(y1-y0)*view.z>4){sel=selPick((x,y)=>x>=x0&&x<=x1&&y>=y0&&y<=y1,x0,y0,x1,y1,q=>{for(let i=0;i<8;i+=2)if(!(q[i]>=x0&&q[i]<=x1&&q[i+1]>=y0&&q[i+1]<=y1))return false;return true});hlRefine((x,y)=>x>=x0&&x<=x1&&y>=y0&&y<=y1)}else if(g.img)sel=[g.img]}
 else if(g.i)sel.forEach(s=>s.p=s.p.map(v=>Math.round(v*1e4)/1e4));
 draw()}
function delSel(){if(!sel.length)return;pushU();const s=new Set(sel);strokes=strokes.filter(x=>!s.has(x));sel=[];draw();save()}
const IM=new Map();
function loadIm(src){return new Promise(r=>{const im=new Image();im.onload=()=>r(im);im.onerror=()=>r(null);im.src=src})}
function expS(){const o=[];for(const s of skExp(strokes)){if(s.img||!s.er||!s.er.length){o.push(s);continue}const e=s.er,p=s.p,w2=s.w/2,step=Math.max(s.w*.25,.5);let c=[];const inH=(x,y)=>{for(let i=0;i<e.length;i+=3)if(Math.hypot(x-e[i],y-e[i+1])<e[i+2]+w2)return true;return false};
  const add=(x,y)=>{if(inH(x,y)){if(c.length>=4)o.push({...s,p:c,er:undefined});c=[]}else c.push(x,y)};
  if(p.length<4)add(p[0],p[1]);else for(let i=0;i<p.length-2;i+=2){const ax=p[i],ay=p[i+1],bx=p[i+2],by=p[i+3],n=Math.max(1,Math.ceil(Math.hypot(bx-ax,by-ay)/step));for(let j=i?1:0;j<=n;j++)add(ax+(bx-ax)*j/n,ay+(by-ay)*j/n)}
  if(c.length>=4)o.push({...s,p:c,er:undefined})}return expA(o)}
const PV=new Map(),STORED=new Set();
function getIm(src){let im=IM.get(src);if(!im){im=new Image();im.onload=()=>draw();im.src=src;IM.set(src,im)}return im.complete&&im.naturalWidth?im:null}
/* Texto con estilos: s.rs = tramos [largo, color|null, resaltado|null, negrita 0/1]; color null = s.c */
function rsToArr(rs,n){const a=[];for(const r of rs||[])for(let i=0;i<r[0]&&a.length<n;i++)a.push({c:r[1]||null,h:r[2]||null,b:r[3]?1:0});while(a.length<n)a.push({c:null,h:null,b:0});return a}
function arrToRs(a){const rs=[];for(const q of a){const l=rs[rs.length-1];if(l&&l[1]===q.c&&l[2]===q.h&&l[3]===q.b)l[0]++;else rs.push([1,q.c,q.h,q.b])}return rs.some(r=>r[1]||r[2]||r[3])?rs:null}
function paintC(s,c){s.c=c;if(s.rs){const rs=arrToRs(rsToArr(s.rs,String(s.tx).length).map(q=>({...q,c:null})));if(rs)s.rs=rs;else delete s.rs}}
/* pick(tipo,color) da el color con que pintar ('h' resaltado, 't' texto) o null para saltarlo; la fuente ya va puesta en g */
/* banda del resaltado: lo que ocupan las letras (de la más alta a la que baja), no todo el renglón. g: fuente a 64px y base 'middle' */
function hlBand(g,line){const x=g.measureText('x'),base=41+x.actualBoundingBoxDescent,H=base-41+g.measureText('Hbdhkl').actualBoundingBoxAscent,m=H*.17,
 low=/[gjpqyçQ,;()\[\]{}_|]/.test(line||'')?41+g.measureText(line).actualBoundingBoxDescent+1:0;return{T:Math.max(-9,base-H-m),B:Math.min(90,Math.max(base+m,low))}}
/* como en Word: un tono claro se pinta sólido; uno oscuro (o en hoja oscura) va transparente para que la letra se lea */
function hlA(c){const h=String(c);if(dark||!/^#[0-9a-f]{6}$/i.test(h))return .35;const v=i=>parseInt(h.slice(i,i+2),16)/255;return .2126*v(1)+.7152*v(3)+.0722*v(5)>.45?1:.35}
function txtPaint(g,s,pick){const t=String(s.tx).replace(/\s+$/,''),a=rsToArr(s.rs,t.length),al=g.globalAlpha;g.textBaseline='middle';g.textAlign='left';g.lineJoin='round';
 for(const pass of['h','t']){let at=0;t.split('\n').forEach((l,i)=>{const y=13+82*i,band=hlBand(g,l),dx=s.al==='c'?((s.cw||s.iw/2)-26-g.measureText(l).width)/2:0;for(let j=0;j<l.length;){const q=a[at+j];let k=j+1;while(k<l.length&&a[at+k].c===q.c&&a[at+k].h===q.h&&a[at+k].b===q.b)k++;
    const x=13+dx+g.measureText(l.slice(0,j)).width,part=l.slice(j,k);
    if(pass==='h'){const c=q.h&&pick('h',q.h);if(c){g.globalAlpha=al*(c.a??hlA(c.c||c));g.fillStyle=c.c||c;g.fillRect(x,y+band.T,g.measureText(l.slice(0,k)).width+13+dx-x,band.B-band.T);g.globalAlpha=al}}
    else{const c=pick('t',q.c||s.c);if(c){g.fillStyle=String(c);g.fillText(part,x,y+41);if(q.b){g.strokeStyle=String(c);g.lineWidth=2.9;g.strokeText(part,x,y+41)}}}
    j=k}at+=l.length+1})}}
function txtCanvas(s,pick){const F=TFONTS[s.ff||'arial'],c=document.createElement('canvas');c.width=s.iw;c.height=s.ih;const g=c.getContext('2d');g.scale(s.iw/s.cw,s.ih/s.ch);g.font='400 64px '+F.s;txtPaint(g,s,pick);return c}
function drawTxt(s){const F=TFONTS[s.ff||'arial'];if(!F)return false;const f='400 64px '+F.s,t=String(s.tx).replace(/\s+$/,'');
 try{if(document.fonts&&!document.fonts.check(f,t)){document.fonts.load(f,t).then(l=>{if(l.length)draw()});return false}}catch(e){}
 const cw=s.cw||s.iw/2,ch=s.ch||s.ih/2,P=s.p;if(!(cw>0&&ch>0))return false;
 ctx.save();ctx.transform((P[2]-P[0])/cw,(P[3]-P[1])/cw,(P[6]-P[0])/ch,(P[7]-P[1])/ch,P[0],P[1]);ctx.font=f;
 if(s.rs)txtPaint(ctx,s,(k,c)=>col(c));else{ctx.fillStyle=col(s.c);ctx.textBaseline='middle';ctx.textAlign='left';t.split('\n').forEach((l,i)=>ctx.fillText(l,s.al==='c'?13+(cw-26-ctx.measureText(l).width)/2:13,13+82*i+41))}ctx.restore();return true}
/* copias reducidas de las imágenes: se conservan las usadas hace poco (tope por memoria, no por cantidad).
   Si falta el tamaño justo pero hay otro, se usa ese y el correcto se prepara después, sin trabar el zoom. */
const MIP=new Map(),MIPQ=new Map(),MIP_MAX=128e6;let mipBytes=0,mipT=0;
function mipMake(key,src,im,w,h,kk){const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*kk));c.height=Math.max(1,Math.round(h*kk));const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(im,0,0,c.width,c.height);
 let o=MIP.get(src);if(!o){o={};MIP.set(src,o)}o[key]=c;mipBytes+=c.width*c.height*4;
 for(const[k,v]of MIP){if(mipBytes<=MIP_MAX||k===src)break;for(const q in v)mipBytes-=v[q].width*v[q].height*4;MIP.delete(k)}return c}
function mipRun(){mipT=0;const t=performance.now();for(const[id,j]of MIPQ){MIPQ.delete(id);const o=MIP.get(j[1]);if(!o||!o[j[0]])mipMake(...j);if(performance.now()-t>8)break}
 if(MIPQ.size)mipT=setTimeout(mipRun,16);else draw()}
function mip(src,im,w,h,kk){const key=String(kk),o=MIP.get(src);if(o){MIP.delete(src);MIP.set(src,o);if(o[key])return o[key];
  const other=Object.keys(o).sort((a,b)=>b-a)[0];if(other){MIPQ.set(key+src,[key,src,im,w,h,kk]);if(!mipT)mipT=setTimeout(mipRun,120);return o[other]}}
 return mipMake(key,src,im,w,h,kk)}
function drawImg(s){try{if(s.txt&&s.tx!=null&&drawTxt(s))return;const im=getIm(s.src);if(!im)return;const p=s.p,w=s.iw||im.naturalWidth,h=s.ih||im.naturalHeight;let src=im;const sw=Math.hypot(p[2]-p[0],p[3]-p[1])*view.z*dpr;
 if(s.fill){src=tintC(s,im)}else{const M=Math.max(w,h),sc=sw/w;let L=0;while(L<4&&1/(2<<L)>=sc*1.25)L++;
  const kk=L>0&&M>=768?1/(1<<L):(M>2048&&sw<1800?2048/M:0);
  if(kk)src=mip(s.src,im,w,h,kk)}
 ctx.save();if(s.nt&&dark)ctx.globalAlpha*=.32;ctx.transform((p[2]-p[0])/w,(p[3]-p[1])/w,(p[6]-p[0])/h,(p[7]-p[1])/h,p[0],p[1]);ctx.drawImage(src,0,0,w,h);ctx.restore()}catch(e){}}
function addImageFile(f){if(!f)return;toast('Cargando imagen…');
 const rd=new FileReader();rd.onerror=()=>toast('No se pudo leer el archivo');
 rd.onload=()=>{try{let src=String(rd.result);if(!/^data:image\//.test(src))src=src.replace(/^data:[^,]*,/,'data:'+(f.type&&f.type.startsWith('image/')?f.type:'image/jpeg')+';base64,');
  const im=new Image();im.onerror=()=>toast('Formato no compatible. Usa JPG, PNG o WEBP');
  im.onload=()=>{try{let iw=im.naturalWidth,ih=im.naturalHeight;if(!iw||!ih){toast('No se pudo leer la imagen');return}
   if(Math.max(iw,ih)>4096||src.length>20e6){const k=Math.min(1,4096/Math.max(iw,ih)),c=document.createElement('canvas');c.width=Math.round(iw*k);c.height=Math.round(ih*k);const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(im,0,0,c.width,c.height);iw=c.width;ih=c.height;src=c.toDataURL(/png|webp|gif/.test(f.type||'')?'image/webp':'image/jpeg',.95)}
   const ww=Math.min((W-40)*.6,iw)/view.z,hh=ww*ih/iw,[cx,cy]=tw(W/2,H/2+40),x0=cx-ww/2,y0=cy-hh/2;
   const o={img:1,id:'i'+Date.now().toString(36)+Math.random().toString(36).slice(2,7),src,iw,ih,c:'#000000',w:0,p:[x0,y0,x0+ww,y0,x0+ww,y0+hh,x0,y0+hh]};
   pushU();strokes.push(o);sel=[o];setTool('select');draw();save();toast('Imagen agregada')}catch(e){toast('Error al agregar: '+(e&&e.message||e))}};
  im.src=src}catch(e){toast('Error al leer: '+(e&&e.message||e))}};
 rd.readAsDataURL(f)}
let penDash=false;
let rv={x:0,y:0,z:1},qT=0,lastDur=0,lastDrawT=0;
function quick(){zoomInd();if(!qR)qR=requestAnimationFrame(()=>{qR=0;const k=view.z/rv.z;cv.style.transformOrigin='0 0';cv.style.transform='translate('+(view.x-rv.x*k)+'px,'+(view.y-rv.y*k)+'px) scale('+k+')'});clearTimeout(qT);qT=setTimeout(draw,70);
 if(performance.now()-lastDrawT>Math.max(120,lastDur*3)){lastDrawT=performance.now();draw()}}
function zoomBtn(k){cv.style.transition='transform .14s ease-out';zoomAt(W/2,H/2,k);quick();lastDrawT=performance.now();clearTimeout(qT);qT=setTimeout(draw,170);save()}
function addInc(s){ctx.setTransform(dpr*view.z,0,0,dpr*view.z,dpr*view.x,dpr*view.y);ctx.lineCap='round';ctx.lineJoin='round';path(s);ctx.globalAlpha=1;lctx.setTransform(1,0,0,1,0,0);lctx.clearRect(0,0,lv.width,lv.height)}
function incSet(c){ctx.setTransform(dpr*view.z,0,0,dpr*view.z,dpr*view.x,dpr*view.y);ctx.lineCap='round';ctx.lineJoin='round';ctx.globalAlpha=1;ctx.strokeStyle=col(c.c);ctx.lineWidth=Math.max(c.w,.5/view.z);if(c.cap==='sq'){ctx.lineCap='square';ctx.lineJoin='bevel'}}
function incL(f,s){if(s&&s.hl){const m=ctx;ctx=lctx;try{f()}finally{ctx=m}}else f()}
function incDot(){if(cur&&cur.hl){incL(incDot0,cur);return}incDot0()}
function incDot0(){incSet(cur);const p=cur.p;ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(p[0]+.01,p[1]);ctx.stroke()}
function incDraw(s){s=s||cur;if(!s)return;if(s.hl&&ctx!==lctx){incL(()=>incDraw(s),s);return}incSet(s);const p=s.p,n=p.length,PR=s.pr&&s.pr.length*2===n?s.pr:null;
 for(;incI+3<n;incI+=2){const i=incI;if(PR)ctx.lineWidth=Math.max(s.w*PR[i>>1],.5/view.z);ctx.beginPath();ctx.moveTo(i===2?p[0]:(p[i-2]+p[i])/2,i===2?p[1]:(p[i-1]+p[i+1])/2);ctx.quadraticCurveTo(p[i],p[i+1],(p[i]+p[i+2])/2,(p[i+1]+p[i+3])/2);ctx.stroke()}}
function incFinish(s){if(s.hl&&ctx!==lctx){incL(()=>incFinish(s),s);return}incDraw(s);const p=s.p,n=p.length;if(n<4)return;if(s.pr&&s.pr.length*2===n)ctx.lineWidth=Math.max(s.w*s.pr[(n>>1)-1],.5/view.z);const i=incI;ctx.beginPath();ctx.moveTo(i===2?p[0]:(p[i-2]+p[i])/2,i===2?p[1]:(p[i-1]+p[i+1])/2);ctx.lineTo(p[n-2],p[n-1]);ctx.stroke()}
let lastBk=Date.now(),autoBk=false,lastAuto=Date.now(),dirty=false,bkNeed=false;
function mkState(){return{v:1,t:Date.now(),strokes:strokes.map(s=>s.img&&s.id&&STORED.has(s.id)?{...s,src:''}:s),view,dark}}
function save(){if(lib)SEQ.set(lib.cur,(SEQ.get(lib.cur)||0)+1);dirty=true;bkNeed=true;clearTimeout(save.t);save.t=setTimeout(()=>{if(ptrs.size||cur||lz){save();return}window.requestIdleCallback?requestIdleCallback(()=>saveNow(),{timeout:2000}):saveNow()},1500)}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&(dirty||PENDING.size))saveNow(true)});addEventListener('pagehide',()=>{if(dirty||PENDING.size)saveNow(true)});
function projBlob(){return new Blob([JSON.stringify({v:1,t:Date.now(),strokes,view,dark})],{type:'application/json'})}
$('sv').onclick=async()=>{if(!strokes.length){toast('No hay nada que guardar');return}await saveFile(projBlob(),'lienzo-'+new Date().toISOString().slice(0,10)+'.json');lastBk=Date.now();bkNeed=false;$('sv').classList.remove('dirty')};
$('op').onclick=()=>$('pj').click();
$('pj').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const rd=new FileReader();rd.onload=()=>{try{const d=JSON.parse(rd.result);if(!d||!Array.isArray(d.strokes))throw 0;pushU();strokes=d.strokes;if(d.view)view=safeView(d.view);relZ=view.z;dark=temaG(dark);sel=[];$('dk').setAttribute('aria-pressed',dark);refreshSw();draw();save();toast('Proyecto abierto')}catch(err){toast('Ese archivo no es un proyecto del lienzo')}};rd.readAsText(f)};
$('ab').onclick=()=>{if(window.claude){toast('Aquí usa 💾 para guardar copias');return}autoBk=!autoBk;lastAuto=Date.now();$('ab').setAttribute('aria-pressed',autoBk);toast(autoBk?'Copia automática cada 5 min (Descargas)':'Copia automática desactivada')};
setInterval(()=>{if(autoBk&&bkNeed&&strokes.length&&Date.now()-lastAuto>3e5){lastAuto=Date.now();bkNeed=false;saveFile(projBlob(),'lienzo-auto.json',true)}},20000);
const TN=new Map();
function tintC(s,im){const cc=col(s.c),k=s.id+cc+(s.rs?JSON.stringify(s.rs):'');let c=TN.get(k);if(!c&&s.rs&&TFONTS[s.ff||'arial']){c=txtCanvas(s,(q,v)=>col(v));TN.set(k,c)}if(!c){c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const g=c.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='source-in';g.fillStyle=cc;g.fillRect(0,0,c.width,c.height);TN.set(k,c)}return c}
function tintURL(s){const im=IM.get(s.src);return im&&im.complete&&im.naturalWidth?tintC(s,im).toDataURL('image/png'):s.src}
function dil(A,w,h,r){const T=new Uint8Array(A.length),O=new Uint8Array(A.length),S=new Int32Array(Math.max(w,h)+1);
 for(let y=0;y<h;y++){const o=y*w;S[0]=0;for(let x=0;x<w;x++)S[x+1]=S[x]+A[o+x];for(let x=0;x<w;x++)T[o+x]=S[Math.min(x+r,w-1)+1]-S[Math.max(x-r,0)]>0?1:0}
 for(let x=0;x<w;x++){S[0]=0;for(let y=0;y<h;y++)S[y+1]=S[y]+T[y*w+x];for(let y=0;y<h;y++)O[y*w+x]=S[Math.min(y+r,h-1)+1]-S[Math.max(y-r,0)]>0?1:0}
 return O}
function flood(Bd,w,h,s0){const N=w*h,F=new Uint8Array(N),stk=new Int32Array(N);let sp=0;stk[sp++]=s0;F[s0]=1;
 while(sp){const p=stk[--sp],x=p%w,y=(p-x)/w;if(x===0||y===0||x===w-1||y===h-1)return null;let q;
  if(!F[q=p-1]&&!Bd[q]){F[q]=1;stk[sp++]=q}if(!F[q=p+1]&&!Bd[q]){F[q]=1;stk[sp++]=q}if(!F[q=p-w]&&!Bd[q]){F[q]=1;stk[sp++]=q}if(!F[q=p+w]&&!Bd[q]){F[q]=1;stk[sp++]=q}}
 return F}
function bucket(sx,sy){toast('Rellenando…');setTimeout(()=>{try{bucketRun(sx,sy)}catch(e){toast('No se pudo rellenar: '+(e&&e.message||e))}},30)}
function bucketRun(sx,sy){
 const Wp=Math.round(W*dpr),Hp=Math.round(H*dpr),N=Wp*Hp,oc=document.createElement('canvas');oc.width=Wp;oc.height=Hp;
 const g=oc.getContext('2d',{willReadFrequently:true});
 g.setTransform(dpr*view.z,0,0,dpr*view.z,dpr*view.x,dpr*view.y);g.lineCap='round';g.lineJoin='round';
 const mc=ctx;ctx=g;try{for(const s of strokes)if(!s.img&&!s.hl)path(s)}finally{ctx=mc}
 const data=g.getImageData(0,0,Wp,Hp).data,B=new Uint8Array(N);for(let i=0;i<N;i++)B[i]=data[i*4+3]>20?1:0;
 const px=Math.min(Wp-1,Math.max(0,Math.round(sx*dpr))),py=Math.min(Hp-1,Math.max(0,Math.round(sy*dpr))),s0=py*Wp+px;
 let F=null,tt=0;
 for(const t of[2,5,10]){const Bd=dil(B,Wp,Hp,t);if(Bd[s0]){if(t===2){toast('Toca dentro de la figura, no sobre la línea');return}break}const r=flood(Bd,Wp,Hp,s0);if(r){F=r;tt=t;break}}
 if(!F){toast('No se pudo rellenar: la figura no está cerrada o no se ve completa en pantalla');return}
 const Fd=dil(F,Wp,Hp,tt+1);
 const box=(M,w,h)=>{let x0=w,y0=h,x1=-1,y1=-1;for(let y=0;y<h;y++){const o=y*w;for(let x=0;x<w;x++)if(M[o+x]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}return[x0,y0,x1-x0+1,y1-y0+1]};
 let M=Fd,mw=Wp,[x0,y0,bw,bh]=box(Fd,Wp,Hp),k=1,ox=0,oy=0;
 /* segunda pasada ampliada solo sobre la figura */
 const K=Math.min(4,2048/Math.max(bw+8,bh+8));
 if(K>1.3){const ax=x0-4,ay=y0-4,w2=Math.ceil((bw+8)*K),h2=Math.ceil((bh+8)*K),c2=document.createElement('canvas');c2.width=w2;c2.height=h2;const g2=c2.getContext('2d',{willReadFrequently:true});
  g2.setTransform(K*dpr*view.z,0,0,K*dpr*view.z,K*(dpr*view.x-ax),K*(dpr*view.y-ay));g2.lineCap='round';g2.lineJoin='round';const m0=ctx;ctx=g2;try{for(const s of strokes)if(!s.img&&!s.hl)path(s)}finally{ctx=m0}
  const d2=g2.getImageData(0,0,w2,h2).data,B2=new Uint8Array(w2*h2);for(let i=0;i<B2.length;i++)B2[i]=d2[i*4+3]>100?1:0;
  const t2=Math.ceil(tt*K),Bd=dil(B2,w2,h2,t2),seed=Math.round((py-ay)*K)*w2+Math.round((px-ax)*K),r=Bd[seed]?null:flood(Bd,w2,h2,seed);
  if(r){M=dil(r,w2,h2,t2+Math.ceil(K));mw=w2;k=K;ox=ax;oy=ay;[x0,y0,bw,bh]=box(M,w2,h2)}}
 const m2=document.createElement('canvas');m2.width=bw;m2.height=bh;const mg=m2.getContext('2d'),im2=mg.createImageData(bw,bh),dd=im2.data;
 for(let y=0;y<bh;y++)for(let x=0;x<bw;x++)if(M[(y+y0)*mw+x+x0]){const j=(y*bw+x)*4;dd[j]=dd[j+1]=dd[j+2]=255;dd[j+3]=255}
 mg.putImageData(im2,0,0);
 const wx=v=>((v/k+ox)/dpr-view.x)/view.z,wy=v=>((v/k+oy)/dpr-view.y)/view.z,X0=wx(x0),Y0=wy(y0),X1=wx(x0+bw),Y1=wy(y0+bh);
 const o={img:1,fill:1,id:'f'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),src:m2.toDataURL('image/png'),iw:bw,ih:bh,c:fillColor,w:0,p:[X0,Y0,X1,Y0,X1,Y1,X0,Y1]};
 pushU();strokes.push(o);draw();save()}
const whole=L=>{const S=new Set(expandG(withInside(expandG(L))));return strokes.filter(q=>S.has(q))};
function shiftS(q,dx,dy){const c=cloneS(q);c.p=c.p.map((v,i)=>v+(i%2?dy:dx));if(c.cn)c.cn=cnMove(c.cn,dx,dy);if(c.lb&&c.lb.at)c.lb={...c.lb,at:[c.lb.at[0]+dx,c.lb.at[1]+dy]};if(c.er)c.er=c.er.map((v,i)=>i%3===2?v:v+(i%3===1?dy:dx));return c}
function dupSel(){if(!sel.length){toast('Primero selecciona algo');return}const L=whole(sel);if(L.some(q=>q.img&&!q.src)){toast('La imagen aún se está cargando');return}pushU();const off=36/view.z,nw=L.map(q=>shiftS(q,off,off));fixBind(nw);strokes=strokes.concat(nw);sel=nw;if(tool!=='lasso')setTool('select');draw();save()}
$('dup').onclick=dupSel;
function lvOf(s){return s.zb!==undefined?s.zb:s.img?(s.fill?1:0):s.hl?2:3}
function zMove(mode){
 if(!sel.length){toast('Primero selecciona algo');return}
 const S=new Set(sel),ix=new Map(strokes.map((s,i)=>[s,i])),all=strokes.slice().sort((a,b)=>lvOf(a)-lvOf(b)||ix.get(a)-ix.get(b)),g=all.filter(s=>S.has(s)),rest=all.filter(s=>!S.has(s));
 let x0=1e12,y0=1e12,x1=-1e12,y1=-1e12;for(const s of g){const b=bb(s);x0=Math.min(x0,b.x0);y0=Math.min(y0,b.y0);x1=Math.max(x1,b.x1);y1=Math.max(y1,b.y1)}
 const ov=s=>{const b=bb(s);return b.x1>=x0&&b.x0<=x1&&b.y1>=y0&&b.y0<=y1};
 let out,L,msg;
 if(mode==='front'){if(!rest.length||all[all.length-1]&&S.has(all[all.length-1])){toast('Ya está al frente');return}out=rest.concat(g);L=lvOf(rest[rest.length-1]);msg='Al frente'}
 else if(mode==='back'){if(!rest.length||S.has(all[0])){toast('Ya está al fondo');return}out=g.concat(rest);L=lvOf(rest[0]);msg='Al fondo'}
 else if(mode==='fwd'){const last=all.indexOf(g[g.length-1]);let t=null;for(let i=last+1;i<all.length;i++)if(!S.has(all[i])&&ov(all[i])){t=all[i];break}
  if(!t){toast('Ya está al frente');return}const r=rest.indexOf(t);out=rest.slice(0,r+1).concat(g,rest.slice(r+1));L=lvOf(t);msg='Adelante'}
 else{const first=all.indexOf(g[0]);let t=null;for(let i=first-1;i>=0;i--)if(!S.has(all[i])&&ov(all[i])){t=all[i];break}
  if(!t){toast('Ya está al fondo');return}const r=rest.indexOf(t);out=rest.slice(0,r).concat(g,rest.slice(r));L=lvOf(t);msg='Atrás'}
 pushU();const mp=new Map();
 for(const s of g){const n={...s};if(L===(s.img?(s.fill?1:0):s.hl?2:3))delete n.zb;else n.zb=L;mp.set(s,n)}
 strokes=out.map(s=>mp.get(s)||s);sel=g.map(s=>mp.get(s));draw();save();toast(msg)}
$('zbk').onclick=()=>zMove('back');$('zbw').onclick=()=>zMove('bwd');$('zfw').onclick=()=>zMove('fwd');$('zfr').onclick=()=>zMove('front');
async function buildPdf3(){
 const b=bbox(),m=40,w=Math.max(b.x1-b.x0,20)+2*m,h=Math.max(b.y1-b.y0,20)+2*m,k=Math.min(1,14400/Math.max(w,h));
 const X=x=>((x-b.x0+m)*k).toFixed(2),Y=y=>((h-(y-b.y0+m))*k).toFixed(2),n4=v=>(+v).toFixed(4),PW=(w*k).toFixed(2),PH=(h*k).toFixed(2);
 let o='1 J 1 j\n';const ims=[];
 if(dark)o+='0.1255 0.1412 0.1686 rg 0 0 '+PW+' '+PH+' re f\n';
 const place=s=>{const p=s.p;return[k*(p[2]-p[0]),-k*(p[3]-p[1]),-k*(p[6]-p[0]),k*(p[7]-p[1]),k*(p[6]-b.x0+m),k*(h-p[7]+b.y0-m)].map(n4).join(' ')};
 for(const s of strokes){if(!s.img||s.fill)continue;const im=await loadIm(s.src);if(!im)continue;
  const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const g=c.getContext('2d');g.fillStyle=dark?'#20242B':'#FAFAF7';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0);
  const j=atob(c.toDataURL('image/jpeg',.97).split(',')[1]),by=new Uint8Array(j.length);for(let i=0;i<j.length;i++)by[i]=j.charCodeAt(i);
  ims.push({w:c.width,h:c.height,by});o+='q '+place(s)+' cm /Im'+(ims.length-1)+' Do Q\n'}
 for(const s of strokes){if(!s.fill)continue;
  if(s.txt&&s.rs&&TFONTS[s.ff||'arial']){const hs=new Set(),ts=new Set();txtPaint(document.createElement('canvas').getContext('2d'),s,(q,v)=>{(q==='h'?hs:ts).add(v);return null});
   const bg=dark?[32,36,43]:[250,250,247],mix=v=>{const h=col(v);return/^#[0-9a-f]{6}$/i.test(h)?'#'+bg.map((b,i)=>Math.round(b+(parseInt(h.slice(1+i*2,3+i*2),16)-b)*hlA(h)).toString(16).padStart(2,'0')).join(''):h};
   for(const[kind,set]of[['h',hs],['t',ts]])for(const v of set){const c=txtCanvas(s,(q,u)=>q===kind&&u===v?{c:'#fff',a:1,toString:()=>'#fff'}:null),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data,rb=(c.width+7)>>3,by=new Uint8Array(rb*c.height).fill(255);
    for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>127)by[y*rb+(x>>3)]&=~(128>>(x&7));
    ims.push({w:c.width,h:c.height,by,mask:1});o+=rgb(kind==='h'?mix(v):col(v))+' rg q '+place(s)+' cm /Im'+(ims.length-1)+' Do Q\n'}continue}
  const im=await loadIm(s.src);if(!im)continue;
  const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const g=c.getContext('2d');g.drawImage(im,0,0);
  const d=g.getImageData(0,0,c.width,c.height).data,rb=(c.width+7)>>3,by=new Uint8Array(rb*c.height).fill(255);
  for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>127)by[y*rb+(x>>3)]&=~(128>>(x&7));
  ims.push({w:c.width,h:c.height,by,mask:1});o+=rgb(col(s.c))+' rg q '+place(s)+' cm /Im'+(ims.length-1)+' Do Q\n'}
 const dS=s=>{const p=s.p;o+=gsN(s)+rgb(col(s.c))+' RG '+(s.w*k).toFixed(3)+' w '+(s.cap==='sq'?'2':s.dash?'0':'1')+' J\n'+(s.f?rgb(col(s.c))+' rg ':'')+X(p[0])+' '+Y(p[1])+' m\n';
  if(p.length<4)o+=X(p[0]+.01)+' '+Y(p[1])+' l\n';else if(s.k){const br=new Set(s.br);for(let i=2;i<p.length;i+=2)o+=X(p[i])+' '+Y(p[i+1])+(br.has(i/2)||(s.fd&&i===2)?' m\n':' l\n')}else{let cx=p[0],cy=p[1];for(let i=2;i<p.length-2;i+=2){const qx=p[i],qy=p[i+1],ex=(p[i]+p[i+2])/2,ey=(p[i+1]+p[i+3])/2;o+=X(cx+2/3*(qx-cx))+' '+Y(cy+2/3*(qy-cy))+' '+X(ex+2/3*(qx-ex))+' '+Y(ey+2/3*(qy-ey))+' '+X(ex)+' '+Y(ey)+' c\n';cx=ex;cy=ey}o+=X(p[p.length-2])+' '+Y(p[p.length-1])+' l\n'}if(s.fd){const c=rgb(col(s.c)).split(' ').map(Number),bg=rgb(dark?'#20242B':'#FAFAF7').split(' ').map(Number),ax=p[0],ay=p[1],dx=p[2]-ax,dy=p[3]-ay,l=Math.hypot(dx,dy)||1,b=bb(s),R=Math.hypot(b.x1-b.x0,b.y1-b.y0)+l,nx=-dy/l*R,ny=dx/l*R,N=48;o+='h q W n\n';
   for(let i=0;i<=N;i++){const t=i/N,t0=i?t:-R/l,t1=i<N?(i+1.5)/N:1+R/l,Q=(u,m)=>X(ax+dx*u+nx*m)+' '+Y(ay+dy*u+ny*m);o+=c.map((v,j)=>(bg[j]+(v-bg[j])*t).toFixed(3)).join(' ')+' rg '+Q(t0,1)+' m '+Q(t1,1)+' l '+Q(t1,-1)+' l '+Q(t0,-1)+' l h f\n'}o+='Q\n'}else o+=(s.f?'h f\n':s.dash?'['+(s.w*k*3).toFixed(2)+' '+(s.w*k*2.5).toFixed(2)+'] 0 d S [] 0 d\n':'S\n')};
 {const ES=expS();for(const s of ES)if(!s.img&&s.hl)dS(s);for(const s of ES)if(!s.img&&!s.hl)dS(s)}
 for(const s of strokes){if(!s.lb)continue;const{c,r}=lbImg(s,'#000'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data,rb=(c.width+7)>>3,by=new Uint8Array(rb*c.height).fill(255);
  for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>110)by[y*rb+(x>>3)]&=~(128>>(x&7));
  if(!r.side)o+=rgb(dark?'#20242B':'#FFFFFF')+' rg '+X(r.x0)+' '+Y(r.y1)+' '+(r.w*k).toFixed(2)+' '+(r.h*k).toFixed(2)+' re f\n';
  ims.push({w:c.width,h:c.height,by,mask:1});o+=rgb(col(s.c))+' rg q '+place({p:[r.x0,r.y0,r.x1,r.y0,r.x1,r.y1,r.x0,r.y1]})+' cm /Im'+(ims.length-1)+' Do Q\n'}
 const enc=new TextEncoder(),parts=[],off=[];let len=0;
 const add=u=>{parts.push(u);len+=u.length},str=t=>add(enc.encode(t));
 const obj=(i,head,bin)=>{off[i]=len;str(i+' 0 obj\n'+head);if(bin){add(bin);str('\nendstream')}str('\nendobj\n')};
 const tot=4+ims.length;str('%PDF-1.4\n');
 obj(1,'<</Type/Catalog/Pages 2 0 R>>');obj(2,'<</Type/Pages/Kids[3 0 R]/Count 1>>');
 obj(3,'<</Type/Page/Parent 2 0 R/MediaBox[0 0 '+PW+' '+PH+']/Contents 4 0 R/Resources<</ExtGState'+GSD+'/XObject<<'+ims.map((_,i)=>'/Im'+i+' '+(5+i)+' 0 R').join('')+'>>>>>>');
 obj(4,'<</Length '+o.length+'>>\nstream\n'+o+'endstream');
 ims.forEach((im,i)=>obj(5+i,im.mask?'<</Type/XObject/Subtype/Image/Width '+im.w+'/Height '+im.h+'/ImageMask true/BitsPerComponent 1/Length '+im.by.length+'>>\nstream\n':'<</Type/XObject/Subtype/Image/Width '+im.w+'/Height '+im.h+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+im.by.length+'>>\nstream\n',im.by));
 const xr=len;str('xref\n0 '+(tot+1)+'\n0000000000 65535 f \n');
 for(let i=1;i<=tot;i++)str(String(off[i]).padStart(10,'0')+' 00000 n \n');
 str('trailer\n<</Size '+(tot+1)+'/Root 1 0 R>>\nstartxref\n'+xr+'\n%%EOF');
 return new Blob(parts,{type:'application/pdf'})}
let lib=null,ready=false;
const newId=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const cmpN=(a,b)=>a.name.localeCompare(b.name,'es');
async function idbDel(k){const d=await idb;if(!d)return;try{d.transaction('i','readwrite').objectStore('i').delete(k)}catch(e){}}
function saveLib(){if(!lib)return;lib.s=Date.now();try{localStorage.setItem('lienzo-lib',JSON.stringify(lib))}catch(e){}idbPut('lib',lib)}
/* ===== notas grandes: se guardan por bloques y solo se reescribe lo que cambió =====
   El bloque se identifica por el contenido; los bloques nuevos, el índice y el borrado de los viejos van en UNA sola transacción. */
const KNOWN=new Map(),BROKEN=new Set();
const HF=new Float64Array(1),HI=new Int32Array(HF.buffer);let h1=0,h2=0;
function hN(x){HF[0]=x;h1=Math.imul(h1^HI[0],16777619);h1=Math.imul(h1^HI[1],16777619);h2=Math.imul(h2^HI[1],2246822519);h2=Math.imul(h2^HI[0],3266489917)^(h2>>>15)}
function hS(t){for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);h1=Math.imul(h1^c,16777619);h2=Math.imul(h2^c,2246822519)^(h2>>>13)}hN(t.length)}
function hV(v){if(typeof v==='number'){hN(v);return 1}if(typeof v==='string'){hS(v);return 1+(v.length>>3)}
 if(v&&typeof v==='object'){let n=1;if(Array.isArray(v)||ArrayBuffer.isView(v)){hN(v.length);let a=h1,b=h2;for(let i=0;i<v.length;i++){const x=v[i];if(typeof x==='number'){HF[0]=x;a=Math.imul(a^HI[0],16777619);a=Math.imul(a^HI[1],16777619);b=Math.imul(b^HI[1]^HI[0],2246822519)^(b>>>15);n++}else{h1=a;h2=b;n+=hV(x);a=h1;b=h2}}h1=a;h2=b}else for(const k in v){hS(k);n+=hV(v[k])}return n}
 hS(String(v));return 1}
const isBig=L=>{if(L.length>1500)return true;let n=0;for(const s of L){n+=(s.p?s.p.length:0)+(s.er?s.er.length:0)+(s.src?s.src.length>>3:0);if(n>120000)return true}return false};
function* chunksOf(key,L){let seen=0;const out=[];let part=[],a=0,b=0,w=0;
 const cut=()=>{if(!part.length)return;out.push(['c:'+key+':'+(a>>>0).toString(36)+'.'+(b>>>0).toString(36)+'.'+part.length,part]);part=[];a=b=w=0};
 for(const s of L){h1=-2128831035;h2=1540483477;w+=hV(s);part.push(s);a=Math.imul(a^h1,16777619);b=Math.imul(b^h2,2246822519)^(b>>>11);if((h1>>>24)===0||part.length>=800||w>60000)cut();if((++seen&63)===0)yield}
 cut();return out}
const PENDING=new Map(),SEQ=new Map();
const chunkRange=key=>IDBKeyRange.bound('c:'+key+':','c:'+key+':\uffff');
function writeNote(key,st,urgent){
 const seq=SEQ.get(key)||0,ok=()=>(SEQ.get(key)||0)===seq,prev=PENDING.get(key);
 const p=(prev&&!urgent?prev.then(()=>writeNow(key,st,urgent,ok)):writeNow(key,st,urgent,ok)).catch(()=>false);
 PENDING.set(key,p);p.then(()=>{if(PENDING.get(key)===p)PENDING.delete(key)});return p}
async function writeNow(key,st,urgent,fresh){
 if(!fresh())return true;
 if(!isBig(st.strokes)){const ok=await idbPut('n:'+key,st);if(ok&&KNOWN.has(key)){KNOWN.delete(key);const d=await idb;try{d.transaction('i','readwrite').objectStore('i').delete(chunkRange(key))}catch(e){}}return ok}
 const g=chunksOf(key,st.strokes);let C,t0=performance.now();
 for(;;){const n=g.next();if(n.done){C=n.value;break}if(!urgent&&performance.now()-t0>10){await new Promise(r=>setTimeout(r,0));if(!fresh())return true;t0=performance.now()}}
 const d=await idb;if(!d)return false;if(!fresh())return true;
 return new Promise(res=>{const fail=()=>{KNOWN.delete(key);res(false)};try{
  const keys=C.map(c=>c[0]),now=new Set(keys),old=KNOWN.get(key),t=d.transaction('i','readwrite'),o=t.objectStore('i');
  if(!old)o.delete(chunkRange(key));
  const done=new Set();for(const[k,part]of C){if(done.has(k)||(old&&old.has(k)))continue;done.add(k);o.put(part,k)}
  if(old)for(const k of old)if(!now.has(k))o.delete(k);
  o.put({v:3,t:st.t,chunks:keys,view:st.view,dark:st.dark},'n:'+key);
  KNOWN.set(key,now);if(urgent&&t.commit)t.commit();
  t.oncomplete=()=>{try{localStorage.removeItem('lienzo-n-'+key)}catch(e){}res(true)};t.onerror=fail;t.onabort=fail}catch(e){fail()}})}
async function readChunks(id,m){const d=await idb;return new Promise(res=>{try{const t=d.transaction('i'),o=t.objectStore('i'),R=m.chunks.map(k=>o.get(k));
 t.oncomplete=()=>{if(R.some(r=>!r.result)){res(null);return}const L=[],seen=new Set();for(let i=0;i<R.length;i++){const k=m.chunks[i],part=seen.has(k)?structuredClone(R[i].result):R[i].result;seen.add(k);for(const s of part)L.push(s)}KNOWN.set(id,seen);res({v:1,t:m.t,strokes:L,view:m.view,dark:m.dark})};
 t.onerror=t.onabort=()=>res(null)}catch(e){res(null)}})}
async function dropNote(id){await PENDING.get(id);KNOWN.delete(id);const d=await idb;if(!d)return;try{const o=d.transaction('i','readwrite').objectStore('i');o.delete('n:'+id);o.delete(chunkRange(id))}catch(e){}}
async function loadNote(id){await PENDING.get(id);let d=null;try{d=JSON.parse(localStorage.getItem('lienzo-n-'+id)||'null')}catch(e){}let b=await idbGet('n:'+id);if(b&&(!d||(b.t||0)>=(d.t||0))){
  if(b.v===3&&b.chunks){const r=await readChunks(id,b);if(!r){BROKEN.add(id);toast('No se pudo leer toda la nota. No se guardará encima: cierra y abre la app');return d}b=r}d=b}BROKEN.delete(id);return d}
async function storeNote(id,d){for(const s of d.strokes)if(s.img&&s.id&&s.src){if(await idbPut(s.id,s.src)){STORED.add(s.id);s.src=''}}if(!isBig(d.strokes)){try{localStorage.setItem('lienzo-n-'+id,JSON.stringify(d))}catch(e){}}await writeNote(id,d)}
function applyNote(d){lasers=[];lz=null;strokes=d&&Array.isArray(d.strokes)?d.strokes:[];view=safeView(d&&d.view?d.view:{x:W/2,y:H/2,z:(d&&Array.isArray(d.strokes)&&d.strokes.length)?1:35});relZ=view.z;dark=temaG(dark);undo=[];redo=[];sel=[];selG=null;cur=null;
 for(const s of strokes)if(s.img&&s.id&&!s.src){STORED.add(s.id);idbGet(s.id).then(v=>{if(v){s.src=v;draw()}})}
 $('dk').setAttribute('aria-pressed',dark);refreshSw();draw()}
function saveNow(urgent){clearTimeout(save.t);dirty=false;if(!ready||!lib)return;
 for(const s of strokes)if(s.img){if(!s.id)s.id='i'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);if(!STORED.has(s.id)&&s.src){STORED.add(s.id);idbPut(s.id,s.src).then(r=>{if(!r)STORED.delete(s.id)})}}
 if(BROKEN.has(lib.cur))return;
 const st=mkState(),key=lib.cur;let ok=false;
 const lsW=()=>{try{localStorage.setItem('lienzo-n-'+key,JSON.stringify(st));ok=true}catch(e){}};
 if(urgent&&!isBig(st.strokes))lsW();
 writeNote(key,st,urgent).then(r=>{if(!r&&!ok)lsW();$('warn').hidden=!!(ok||r);if(bkNeed&&Date.now()-lastBk>6e5)$('sv').classList.add('dirty')});
 const n=lib.notes.find(x=>x.id===key);if(n){n.t=Date.now();saveLib()}}
function setCur(){const n=lib&&lib.notes.find(x=>x.id===lib.cur),nm=n?n.name:'Notas';$('ncurn').textContent=nm;$('ncur').title='Notas, carpetas y papelera · '+nm}
async function goNote(id,sv){if(sv!==false&&ready)saveNow();ready=false;const d=await loadNote(id);lib.cur=id;applyNote(d);ready=true;saveLib();setCur()}
async function init(){
 let L=null;try{L=JSON.parse(localStorage.getItem('lienzo-lib')||'null')}catch(e){}
 {const b=await idbGet('lib'),vale=x=>x&&Array.isArray(x.notes);if(!vale(L))L=null;if(vale(b)&&(!L||(b.s||0)>(L.s||0)))L=b} /* gana la lista de notas más reciente */
 if(!L||!L.notes.length){
  let d=null;if(strokes.length)d={strokes,view,dark,t:Date.now()};else{const st=await idbGet('state');if(st&&Array.isArray(st.strokes))d=st}
  const id=newId('n');lib={v:1,folders:[],notes:[{id,name:'Nota 1',f:null,t:Date.now()}],cur:id};
  applyNote(d);ready=true;saveNow();saveLib();setCur();return}
 lib=L;if(!Array.isArray(lib.folders))lib.folders=[];
 if(!lib.notes.some(n=>n.id===lib.cur&&!n.del)){let nx=lib.notes.find(n=>!n.del);if(!nx){nx={id:newId('n'),name:'Nota 1',f:null,t:Date.now()};lib.notes.push(nx)}lib.cur=nx.id}
 applyNote(null);const d=await loadNote(lib.cur);applyNote(d);ready=true;saveLib();setCur()}
function mkBtn(t,f){const x=document.createElement('button');x.textContent=t;x.onclick=f;return x}
function dgScrim(){let sc=$('dgs');if(!sc){sc=document.createElement('div');sc.id='dgs';sc.hidden=true;sc.onclick=()=>{if(window.__dgCancel&&!$('dg').hidden)window.__dgCancel();if(!$('dlg').hidden)$('dlg').hidden=true};document.body.appendChild(sc);const sy=()=>{sc.hidden=$('dg').hidden&&$('dlg').hidden};for(const id of['dg','dlg'])new MutationObserver(sy).observe($(id),{attributes:true,attributeFilter:['hidden']})}return sc}
try{dgScrim()}catch(_){}
function anchorDlg(d,anc){let r=anc&&anc.isConnected?anc.getBoundingClientRect():null;if(!r||!r.width){d.classList.remove('flt');return}
 d.classList.add('flt');d.style.transform='none';const vw=innerWidth,vh=innerHeight,w=Math.min(d.offsetWidth||250,vw-16),h=d.offsetHeight;
 let l=Math.min(Math.max(8,r.right-w),vw-w-8),t=r.bottom+6;if(t+h>vh-8)t=r.top-h-6;if(t<8)t=Math.max(8,(vh-h)/2);d.style.left=l+'px';d.style.top=t+'px'}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#dg'))window.__anc=e.target.closest('button')||null},true);
function mkDlg(title,build,anc){return new Promise(res=>{const d=$('dg'),b=$('dgb');dgScrim();window.__dgCancel=null;$('dgt').textContent=String(title).replace(/^[^\p{L}\p{N}]+/u,'');b.innerHTML='';const done=v=>{d.hidden=true;window.__dgCancel=null;res(v)};build(b,done);
 d.classList.remove('flt');d.classList.toggle('wide',!!window.__dgWide);window.__dgWide=false;d.style.left=d.style.top=d.style.transform=d.style.width='';d.hidden=false;if(anc)anchorDlg(d,anc)})}
function askText(title,val){return mkDlg(title,(b,done)=>{const i=document.createElement('input');i.type='text';i.value=val||'';i.maxLength=60;b.appendChild(i);const r=document.createElement('div');r.className='row';const ok=mkBtn('Aceptar',()=>done(i.value.trim()||null));r.append(ok,mkBtn('Cancelar',()=>done(null)));b.appendChild(r);i.onkeydown=e=>{if(e.key==='Enter')ok.click()};setTimeout(()=>{i.focus();i.select()},60)})}
function askYes(title){return mkDlg(title,(b,done)=>{const r=document.createElement('div');r.className='row';r.append(mkBtn('Sí, eliminar',()=>done(true)),mkBtn('Cancelar',()=>done(false)));b.appendChild(r)})}
const PKI={r:'pen',m:'folder',d:'copy',x:'trash',nn:'filep',nf:'folderp',im:'upload'};
function askPick(title,items,o){return mkDlg(title,(b,done)=>{for(const it of items){const raw=String(it.label||''),x=document.createElement('button'),ic=PKI[it.v]||(/^\u{1F4C1}/u.test(raw)?'folder':'');x.className='pk'+(it.v==='x'?' danger':'');x.innerHTML=(ic?svgI(ic,20):'<i class="pki"></i>')+'<span></span>';x.lastChild.textContent=raw.replace(/^[^\p{L}\p{N}]+/u,'').trim();x.onclick=()=>done(it.v);x.style.paddingLeft=(14+(it.d||0)*16)+'px';b.appendChild(x)}const c=mkBtn('Cancelar',()=>done(undefined));c.className='pk cancel';if(!(o&&o.nc))b.appendChild(c);window.__dgCancel=()=>done(undefined)},window.__anc)}
function descF(id){const r=[id];for(const f of lib.folders)if(f.p===id)r.push(...descF(f.id));return r}
const ICO={
 note:'<rect x="4.5" y="3" width="15" height="15" rx="1.8"/><path d="M4.5 18v1.2A1.8 1.8 0 0 0 6.3 21H19.5"/><path d="m9 13.5 6-6"/>',
 trash:'<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/><path d="M10 11v6M14 11v6"/>',
 folder:'<path d="M3 7.5A1.5 1.5 0 0 1 4.5 6h4.2l2 2.2h8.8A1.5 1.5 0 0 1 21 9.7v8.8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5Z"/>',
 plus:'<circle cx="12" cy="12" r="9.5"/><path d="M12 7.5v9M7.5 12h9"/>',
 chev:'<path d="m9 6 6 6-6 6"/>'};
const svg=p=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>';
let dOpen={a:false,t:false,f:true},dQ='';
const byT=(a,b)=>(b.t||0)-(a.t||0);
function mk(tag,cls,html){const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
function openNote(id){if(id===lib.cur){closeLib();return}goNote(id).then(()=>{closeLib();renderTree()})}
function renderTree(){const D=$('dsc');D.innerHTML='';if(!lib)return;
 const L=lib.notes.filter(n=>!n.del),TR=lib.notes.filter(n=>n.del),q=dQ.trim().toLowerCase();
 const fn=id=>{const f=lib.folders.find(x=>x.id===id);return f?f.name:''};
 const noteRow=(n,d,showF)=>{const r=mk('div','it'+(n.id===lib.cur?' cur':''));r.style.paddingLeft=(d*16)+'px';
  const t=mk('button','tl');t.appendChild(document.createTextNode(n.name));
  if(showF&&n.f){const sm=mk('small');sm.textContent=fn(n.f);t.appendChild(sm)}
  t.onclick=()=>openNote(n.id);
  const m=mk('button','tm',svgI('kebab',20));m.setAttribute('aria-label','Opciones');m.onclick=()=>noteMenu(n);r.append(t,m);return r};
 if(q){const R=L.filter(n=>n.name.toLowerCase().includes(q)).sort(byT);
  if(!R.length)D.appendChild(mk('div','emp','Sin resultados.'));
  for(const n of R)D.appendChild(noteRow(n,0,true));return}
 const sec=(ico,txt,cnt,key,plus)=>{const o=dOpen[key];
  const r=mk('div','dr hd'+(key==='f'?' fo':''));r.tabIndex=0;r.setAttribute('role','button');r.setAttribute('aria-expanded',o);
  r.innerHTML=svg(ICO[ico])+'<span class="lbl">'+txt+'</span>'+(plus?'<button class="pl" aria-label="Nueva carpeta" title="Nueva carpeta">'+svg(ICO.plus)+'</button>':'')+'<span class="sp"></span><span class="cnt">'+cnt+'</span><span class="chv'+(o?' o':'')+'"'+(key==='t'&&!cnt?' style="visibility:hidden"':'')+'>'+svg(ICO.chev)+'</span>';
  const tg=()=>{dOpen[key]=!dOpen[key];renderTree()};r.onclick=tg;r.onkeydown=e=>{if(e.target===r&&(e.key==='Enter'||e.key===' ')){e.preventDefault();tg()}};
  if(plus)r.querySelector('.pl').onclick=e=>{e.stopPropagation();newFolder(null)};
  D.appendChild(r);return o?D.appendChild(mk('div','sub')):null};
 // Todas las notas
 let S=sec('note','Todas las notas',L.length,'a');
 if(S){if(!L.length)S.appendChild(mk('div','emp','Aún no hay notas.'));for(const n of L.slice().sort(byT))S.appendChild(noteRow(n,0,true))}
 // Papelera
 S=sec('trash','Papelera',TR.length,'t');
 if(S){if(!TR.length)S.appendChild(mk('div','emp','La papelera está vacía.'));
  for(const n of TR.sort((a,b)=>(b.dt||0)-(a.dt||0))){const r=mk('div','it');const t=mk('span','tl dim');t.textContent=n.name;
   const b1=mk('button','tm','\u21a9');b1.title='Restaurar';b1.setAttribute('aria-label','Restaurar');b1.onclick=()=>restoreNote(n.id);
   const b2=mk('button','tm',svg(ICO.trash));b2.title='Eliminar para siempre';b2.setAttribute('aria-label','Eliminar para siempre');b2.onclick=()=>purgeNote(n.id);
   r.append(t,b1,b2);S.appendChild(r)}
  if(TR.length){const e=mk('button','emptyT','Vaciar papelera');e.onclick=emptyTrash;S.appendChild(e)}}
 // Carpeta
 S=sec('folder','Carpeta',lib.folders.length,'f',true);
 if(S){if(!lib.folders.length)S.appendChild(mk('div','emp','Toca ⊕ para crear una carpeta.'));
  const walk=(p,d)=>{for(const f of lib.folders.filter(x=>(x.p||null)===p).sort(cmpN)){
    const r=mk('div','it');r.style.paddingLeft=(d*16)+'px';
    const nSub=lib.folders.filter(x=>x.p===f.id).length+L.filter(x=>x.f===f.id).length;
    const t=mk('button','tl fl','<span class="fch'+(f.open?' o':'')+'">'+svg(ICO.chev)+'</span>'+svg(ICO.folder)+'<span class="fnm"></span><span class="fct">'+nSub+'</span>');t.querySelector('.fnm').textContent=f.name;if(f.c){const ic=t.children[1];if(ic){ic.style.color=f.c;ic.style.fill=f.c+'33'}}t.setAttribute('aria-expanded',!!f.open);t.onclick=()=>{f.open=!f.open;saveLib();renderTree()};
    const m=mk('button','tm',svgI('kebab',20));m.setAttribute('aria-label','Opciones');m.onclick=()=>folderMenu(f);r.append(t,m);S.appendChild(r);
    if(f.open){walk(f.id,d+1);for(const n of L.filter(x=>x.f===f.id).sort(byT))S.appendChild(noteRow(n,d+1,false))}}};
  walk(null,0)}}
function openLib(){renderTree();$('scr').classList.add('on');$('drw').classList.add('on')}
function closeLib(){$('scr').classList.remove('on');$('drw').classList.remove('on');const d=$('drw');d.style.transform='';$('scr').style.opacity='';$('dq').blur()}
async function trashNotes(ids){const wasCur=ids.includes(lib.cur);if(wasCur&&ready)saveNow();
 for(const n of lib.notes)if(ids.includes(n.id)){n.del=true;n.dt=Date.now()}
 if(wasCur){let nx=lib.notes.find(n=>!n.del);if(!nx){nx={id:newId('n'),name:'Nota 1',f:null,t:Date.now()};lib.notes.push(nx)}await goNote(nx.id,false)}
 saveLib();renderTree()}
function restoreNote(id){const n=lib.notes.find(x=>x.id===id);if(!n)return;n.del=false;delete n.dt;if(n.f&&!lib.folders.some(f=>f.id===n.f))n.f=null;n.t=Date.now();saveLib();renderTree();toast('Nota restaurada')}
async function purgeNote(id){const n=lib.notes.find(x=>x.id===id);if(!n||!await askYes('¿Eliminar «'+n.name+'» para siempre?'))return;await removeNotes([id])}
async function emptyTrash(){const ids=lib.notes.filter(n=>n.del).map(n=>n.id);if(!ids.length||!await askYes('¿Vaciar la papelera? Se eliminarán '+ids.length+' nota(s) para siempre.'))return;await removeNotes(ids)}
async function noteMenu(n){const v=await askPick('📝 '+n.name,[{label:'✎ Renombrar',v:'r'},{label:'📁 Mover a…',v:'m'},{label:'⧉ Duplicar nota',v:'d'},{label:'🗑 Mover a la papelera',v:'x'}]);
 if(v==='r')await renameItem('n',n.id);else if(v==='m')await moveItem('n',n.id);else if(v==='d')await dupNote(n.id);else if(v==='x')await delNote(n.id)}
async function renameItem(k,id){const o=(k==='f'?lib.folders:lib.notes).find(x=>x.id===id),nm=await askText('Nuevo nombre',o.name);if(!nm)return;o.name=nm;saveLib();renderTree();setCur()}
async function newFolder(pid){const nm=await askText('Nombre de la carpeta','Carpeta nueva');if(!nm)return;lib.folders.push({id:newId('f'),name:nm,p:pid||null,open:true});if(pid){const f=lib.folders.find(x=>x.id===pid);if(f)f.open=true}saveLib();renderTree()}
async function moveItem(kind,id){const items=[{label:'📂 Raíz',v:'__r',d:0}],bad=kind==='f'?descF(id):[];
 const walk=(p,d)=>{for(const f of lib.folders.filter(x=>(x.p||null)===p).sort(cmpN)){if(bad.includes(f.id))continue;items.push({label:'📁 '+f.name,v:f.id,d});walk(f.id,d+1)}};walk(null,1);
 const v=await askPick('Mover a…',items);if(v===undefined)return;const dest=v==='__r'?null:v;
 if(kind==='f')lib.folders.find(x=>x.id===id).p=dest;else lib.notes.find(x=>x.id===id).f=dest;saveLib();renderTree()}
async function dupNote(id){const n=lib.notes.find(x=>x.id===id);let d;if(id===lib.cur){saveNow();d={v:1,t:Date.now(),strokes:mkState().strokes,view,dark}}else d=await loadNote(id);
 const nid=newId('n');lib.notes.push({id:nid,name:'Copia de '+n.name,f:n.f,t:Date.now()});if(d)await storeNote(nid,JSON.parse(JSON.stringify(d)));saveLib();renderTree()}
async function removeNotes(ids){const wasCur=ids.includes(lib.cur);if(wasCur){clearTimeout(save.t);dirty=false}
 lib.notes=lib.notes.filter(n=>!ids.includes(n.id));for(const id of ids){try{localStorage.removeItem('lienzo-n-'+id)}catch(e){}dropNote(id)}
 if(!lib.notes.length){const nid=newId('n');lib.notes.push({id:nid,name:'Nota 1',f:null,t:Date.now()});await goNote(nid,false)}
 else if(wasCur)await goNote(lib.notes[0].id,false);
 saveLib();renderTree()}
async function delNote(id){await trashNotes([id]);toast('Nota movida a la papelera')}
async function delFolder(id){const f=lib.folders.find(x=>x.id===id),fs=descF(id),inF=lib.notes.filter(n=>fs.includes(n.f)),ns=inF.filter(n=>!n.del).map(n=>n.id);
 if(!await askYes('¿Eliminar la carpeta «'+f.name+'»'+(ns.length?' ('+ns.length+' nota(s) irán a la papelera)':'')+'?'))return;
 lib.folders=lib.folders.filter(x=>!fs.includes(x.id));for(const n of inF)n.f=null;await trashNotes(ns)}
async function exportAll(){try{if(ready)saveNow();
 /* una nota por línea: sigue siendo JSON válido y se puede restaurar sin cargar todo el archivo a la vez */
 const parts=[];let cnt=0;
 for(const n of lib.notes){let d;if(n.id===lib.cur)d={v:1,t:Date.now(),strokes:strokes.map(s=>({...s})),view,dark};else d=await loadNote(n.id);
  if(!d||!Array.isArray(d.strokes)){if(BROKEN.has(n.id))throw new Error('nota');continue}try{await hydX(d.strokes)}catch(_){}for(const s of d.strokes)if(s.img&&!s.src&&s.id)s.src=(await idbGet(s.id))||'';
  parts.push(new Blob([(cnt++?',\n':'')+JSON.stringify(n.id)+':'+JSON.stringify(d)]))}
 let study=null,falta=false;try{if(window.LienzoStudyIO)study=await window.LienzoStudyIO.pack(lib.notes.map(n=>n.id))}catch(_){falta=true}
 study=study||{v:1};
 try{if(window.LZNOTAS)study.notas=await window.LZNOTAS.todas()}catch(_){falta=true}
 try{study.biblio=[];const bl=await blTx('readonly',s=>s.getAll());if(!bl)throw new Error('biblioteca');for(const x of bl){const data=await new Promise((ok,no)=>{const f=new FileReader();f.onload=()=>ok(f.result);f.onerror=no;f.readAsDataURL(x.blob)});study.biblio.push({...x,blob:data})}}catch(_){falta=true}
 const head=JSON.stringify({app:'lienzo',format:'lienzo-backup',v:2,date:new Date().toISOString(),counts:{folders:lib.folders.length,notes:lib.notes.length},lib});
 await saveFile(new Blob([head.slice(0,-1)+',"notes":{\n',...parts,'\n},"study":'+JSON.stringify(study)+'}'],{type:'application/json'}),'lienzo-copia-de-seguridad-'+new Date().toISOString().slice(0,10)+'.json');lastBk=Date.now();bkNeed=false;$('sv').classList.remove('dirty');if(falta)toast('Atención: la copia quedó incompleta. Inténtalo otra vez')}catch(e){toast('No se pudo crear la copia de seguridad')}}
async function* fileLines(f){const rd=f.stream().getReader(),dec=new TextDecoder();let buf=[];for(;;){const{done,value}=await rd.read();if(done)break;let t=dec.decode(value,{stream:true}),i;while((i=t.indexOf('\n'))>=0){buf.push(t.slice(0,i));yield buf.join('');buf=[];t=t.slice(i+1)}if(t)buf.push(t)}buf.push(dec.decode());const last=buf.join('');if(last)yield last}
/* copia grande en formato por líneas: devuelve {head, notas una a una, study}; null si es otro formato */
async function openBackup(f){if(f.size<3e7||!f.stream)return null;const head=await f.slice(0,4e6).text(),i=head.indexOf('\n');
 if(i<0||!head.slice(0,i).endsWith(',"notes":{'))return null;
 const it=fileLines(f),first=(await it.next()).value,d=JSON.parse(first+'}}');d.study=null;
 d.each=async fn=>{for(;;){const{done,value}=await it.next();if(done)throw new Error('incompleta');if(value[0]==='}'){d.study=JSON.parse('{"x":0'+value.slice(1)).study;return}const o=JSON.parse('{'+value.replace(/,$/,'')+'}');for(const k in o)await fn(k,o[k])}};
 return d}
async function importAll(e){const f=e.target.files[0];e.target.value='';if(!f)return;
 let d;try{d=await openBackup(f)||JSON.parse(await f.text())}catch(_){toast('El archivo no es una copia de seguridad válida');return}
 if(d&&Array.isArray(d.strokes)){try{if(await importAny(new File([JSON.stringify(d)],f.name.replace(/\.[^.]*$/,'')+'.json'),null))toast('Nota importada')}catch(_){toast('No se pudo importar la nota')}return}
 if(!d||d.v!==2||!d.lib||!Array.isArray(d.lib.notes)||(!d.each&&(!d.notes||typeof d.notes!=='object'))){toast('Ese archivo no es una copia de seguridad de InfiNote');return}
 try{const rid=newId('f'),fm={},fl=Array.isArray(d.lib.folders)?d.lib.folders:[];
  lib.folders.push({id:rid,name:'Restaurado '+new Date().toLocaleDateString('es'),p:null,open:true});
  for(const x of fl)fm[x.id]=newId('f');
  for(const x of fl){const o={id:fm[x.id],name:x.name||'Carpeta',p:x.p&&fm[x.p]?fm[x.p]:rid,open:false};if(x.c)o.c=x.c;lib.folders.push(o)}
  let ok=0,bad=0;const idMap={};
  const meta=new Map(d.lib.notes.map(n=>[n.id,n])),got=new Set();
  const add=async(oid,nd)=>{const n=meta.get(oid);if(!n||got.has(oid))return;got.add(oid);try{const nid=newId('n'),rec={id:nid,name:n.name||'Nota',f:n.f&&fm[n.f]?fm[n.f]:rid,t:n.t||Date.now()};
   if(n.del){rec.del=true;rec.dt=n.dt||Date.now()}
   if(nd&&Array.isArray(nd.strokes)){await dehydX(nd.strokes);await storeNote(nid,nd)}
   lib.notes.push(rec);idMap[n.id]=nid;ok++}catch(_){bad++}};
  if(d.each){try{await d.each(add)}catch(_){bad++}}
  for(const n of d.lib.notes)await add(n.id,d.notes&&d.notes[n.id]);
  let sx='';try{if(d.study&&window.LienzoStudyIO){const q=await window.LienzoStudyIO.unpack(d.study,idMap);sx=' + '+q.nc+' tarjetas, '+q.ns+' diapositivas, '+(q.ne||0)+' exámenes';if(q.fallo)bad+=q.fallo}}catch(_){bad++}
  const st=d.study||{};
  if(window.LZNOTAS&&Array.isArray(st.notas)){try{const N=window.LZNOTAS,ya=await N.todas();let k=0;
   for(const n of st.notas){if(!n)continue;if(ya.some(x=>x.c===n.c&&(x.t===n.t||x.t===n.t+' (copia)')))continue;
    const choca=ya.some(x=>String(x.id)===String(n.id)),o=choca?{...n,id:typeof n.id==='number'?Date.now()+k:n.id+'-copia',t:n.t+' (copia)'}:n;await N.guardar(o);ya.push(o);k++}
   sx+=', '+k+' notas de texto';N.refrescar()}catch(_){bad++}}
  if(Array.isArray(st.biblio)){try{await blLoad();const ya=new Set((await blTx('readonly',s=>s.getAll())||[]).map(x=>x.id));let k=0;
   for(const x of st.biblio){if(!x||ya.has(x.id))continue;const o={...x,blob:await(await fetch(x.blob)).blob()};if(!await blTx('readwrite',t=>{t.put(o)}))throw new Error('biblioteca');BL.items.unshift(o);k++}
   sx+=', '+k+' de Biblioteca'}catch(_){bad++}}
  if(st.prefs)sx+=', ajustes (cierra y abre la app)';
  saveLib();renderTree();toast('Copia restaurada: '+ok+' nota(s)'+sx+(bad?' ('+bad+' con error)':'')+' en «Restaurado»')}catch(err){toast('No se pudo restaurar la copia')}}
$('ncur').onclick=()=>$('drw').classList.contains('on')?closeLib():openLib();$('scr').onclick=closeLib;$('dq').oninput=e=>{dQ=e.target.value;renderTree()};addEventListener('keydown',e=>{if(e.key==='Escape')closeLib()});
$('lnn').onclick=()=>newNote((lib&&lib.notes.find(x=>x.id===lib.cur)||{}).f||null);
(()=>{const dw=$('drw'),ed=$('edge'),sc=$('scr');let sx=0,sy=0,mode=null,st=false;
 const Wd=()=>dw.offsetWidth||300;
 const setX=x=>{const w=Wd();x=Math.max(-w,Math.min(0,x));dw.style.transform='translateX('+x+'px)';sc.style.opacity=String(1+x/w)};
 const fin=open=>{dw.classList.remove('drag');sc.style.transition='';dw.style.transform='';sc.style.opacity='';open?openLib():closeLib()};
 ed.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;sx=e.clientX;sy=e.clientY;mode='o';st=false;try{ed.setPointerCapture(e.pointerId)}catch(_){}});
 ed.addEventListener('pointermove',e=>{if(mode!=='o')return;const dx=e.clientX-sx,dy=e.clientY-sy;
  if(!st){if(dx>8&&dx>Math.abs(dy)){st=true;renderTree();dw.classList.add('drag');sc.style.transition='none'}else return}
  setX(-Wd()+dx)});
 const eo=e=>{if(mode!=='o')return;mode=null;if(!st)return;st=false;fin(e.type==='pointerup'&&e.clientX-sx>Wd()*.3)};
 ed.addEventListener('pointerup',eo);ed.addEventListener('pointercancel',eo);
 dw.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'||!dw.classList.contains('on'))return;sx=e.clientX;sy=e.clientY;mode='c';st=false});
 dw.addEventListener('pointermove',e=>{if(mode!=='c')return;const dx=e.clientX-sx,dy=e.clientY-sy;
  if(!st){if(dx<-10&&-dx>Math.abs(dy)*1.5){st=true;dw.classList.add('drag');sc.style.transition='none';try{dw.setPointerCapture(e.pointerId)}catch(_){}}else return}
  setX(Math.min(0,dx))});
 const ec=e=>{if(mode!=='c')return;mode=null;if(!st)return;st=false;fin(!(e.type==='pointerup'&&e.clientX-sx<-Wd()*.3))};
 dw.addEventListener('pointerup',ec);dw.addEventListener('pointercancel',ec)})();
$('lbk').onclick=exportAll;$('lim').onclick=()=>pickImport(null);$('lrs').onclick=()=>$('lri').click();$('lri').onchange=importAll;
const lzc=document.getElementById('laser'),lzx=lzc.getContext('2d');

let hlCap='round',relW=true,relZ=1,ersR=12,lzDur=5000,lasers=[],lz=null,lzRun=false,popKey=null;
const PN={sync:{}};
const IC={'zbk':'<path d="M12 4v13M6 11l6 6 6-6"/><path d="M5 21h14"/>','zbw':'<path d="M12 5v13M6 12l6 6 6-6"/>','zfw':'<path d="M12 19V6M6 12l6-6 6 6"/>','zfr':'<path d="M12 20V7M6 13l6-6 6 6"/><path d="M5 3h14"/>',"menu": "<path d=\"M4 7h16M4 12h16M4 17h16\"/>", "pen": "<path d=\"M12 20h9\"/><path d=\"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z\"/>", "hl": "<path d=\"m9 11-6 6v3h9l3-3\"/><path d=\"m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4\"/>", "fill": "<path d=\"m19 11-8-8-8.6 8.6a2 2 0 0 0 0 2.8l5.2 5.2c.8.8 2 .8 2.8 0L19 11Z\"/><path d=\"m5 2 5 5\"/><path d=\"M2 13h15\"/><path d=\"M22 20a2 2 0 1 1-4 0c0-1.6 1.7-2.4 2-4 .3 1.6 2 2.4 2 4Z\"/>", "eraser": "<path d=\"m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21\"/><path d=\"M22 21H7\"/><path d=\"m5 11 9 9\"/>", "lasso": "<ellipse cx=\"12\" cy=\"9\" rx=\"9\" ry=\"6\"/><path d=\"M7 14c-1.5 2-1.5 4 0 5.5 1 1 2.5.7 3-.5\"/>", "shape": "<path d=\"M8.3 10a.7.7 0 0 1-.6-1.1L11.4 3a.7.7 0 0 1 1.2 0l3.7 5.9a.7.7 0 0 1-.6 1.1Z\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/><circle cx=\"17.5\" cy=\"17.5\" r=\"3.5\"/>", "text": "<path d=\"M4 7V4h16v3\"/><path d=\"M9 20h6\"/><path d=\"M12 4v16\"/>", "plus": "<path d=\"M5 12h14M12 5v14\"/>", "minus": "<path d=\"M5 12h14\"/>", "book": "<path d=\"M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z\"/><path d=\"M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z\"/>", "laser": "<path d=\"M20.5 3.5 9 15\"/><circle cx=\"7\" cy=\"17\" r=\"2\" fill=\"currentColor\"/><path d=\"M7 11.5v2M7 20.5v2M1.5 17h2M10.5 17h2M3.1 13.1l1.4 1.4M10.9 13.1l-1.4 1.4M3.1 20.9l1.4-1.4M10.9 20.9l-1.4-1.4\"/>", "undo": "<path d=\"M9 14 4 9l5-5\"/><path d=\"M4 9h10.5a5.5 5.5 0 0 1 0 11H11\"/>", "redo": "<path d=\"m15 14 5-5-5-5\"/><path d=\"M20 9H9.5a5.5 5.5 0 0 0 0 11H13\"/>", "more": "<circle cx=\"5\" cy=\"12\" r=\"1.3\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"12\" r=\"1.3\" fill=\"currentColor\"/><circle cx=\"19\" cy=\"12\" r=\"1.3\" fill=\"currentColor\"/>", "hand": "<path d=\"M18 11V6a2 2 0 0 0-4 0\"/><path d=\"M14 10V4a2 2 0 0 0-4 0v2\"/><path d=\"M10 10.5V6a2 2 0 0 0-4 0v8\"/><path d=\"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.3l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15\"/>", "copy": "<rect x=\"9\" y=\"9\" width=\"12\" height=\"12\" rx=\"2\"/><path d=\"M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1\"/>", "dup": "<rect x=\"9\" y=\"9\" width=\"12\" height=\"12\" rx=\"2\"/><path d=\"M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1\"/><path d=\"M15 12v6M12 15h6\"/>", "paste": "<rect x=\"8\" y=\"2\" width=\"8\" height=\"4\" rx=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/>", "trash": "<path d=\"M3 6h18\"/><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\"/><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/>", "clear": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m15 9-6 6M9 9l6 6\"/>", "fit": "<path d=\"M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3\"/>", "moon": "<path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z\"/>", "grid": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"1\"/><path d=\"M3 9h18M3 15h18M9 3v18M15 3v18\"/>", "dots": "<circle cx=\"6\" cy=\"6\" r=\"1.3\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"6\" r=\"1.3\" fill=\"currentColor\"/><circle cx=\"18\" cy=\"6\" r=\"1.3\" fill=\"currentColor\"/><circle cx=\"6\" cy=\"12\" r=\"1.3\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"12\" r=\"1.3\" fill=\"currentColor\"/><circle cx=\"18\" cy=\"12\" r=\"1.3\" fill=\"currentColor\"/><circle cx=\"6\" cy=\"18\" r=\"1.3\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"18\" r=\"1.3\" fill=\"currentColor\"/><circle cx=\"18\" cy=\"18\" r=\"1.3\" fill=\"currentColor\"/>", "lock": "<rect x=\"4\" y=\"11\" width=\"16\" height=\"10\" rx=\"2\"/><path d=\"M8 11V7a4 4 0 0 1 8 0v4\"/>", "shield": "<path d=\"M12 3 4 6v6c0 5 3.4 8 8 9 4.6-1 8-4 8-9V6l-8-3Z\"/>", "globe": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18\"/><path d=\"M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18\"/>", "braces": "<path d=\"M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1\"/><path d=\"M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1\"/>", "stylus": "<path d=\"m12 19 7-7 3 3-7 7-3-3Z\"/><path d=\"m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5Z\"/><path d=\"m2 2 7.6 7.6\"/><circle cx=\"11\" cy=\"11\" r=\"2\"/>", "pdf": "<path d=\"M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2Z\"/><path d=\"M14 2v6h6\"/><path d=\"M8 13h8M8 17h5\"/>", "save": "<path d=\"M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z\"/><path d=\"M17 21v-8H7v8\"/><path d=\"M7 3v5h8\"/>", "open": "<path d=\"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v1H3V7Z\"/><path d=\"M3 10h18l-2 8a2 2 0 0 1-2 1.5H5a2 2 0 0 1-2-2V10Z\"/>", "timer": "<circle cx=\"12\" cy=\"13\" r=\"8\"/><path d=\"M12 9v4l2 2M9 2h6\"/>", "image": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/><path d=\"m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21\"/>", "link": "<path d=\"M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7\"/><path d=\"M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7\"/>", "audio": "<rect x=\"9\" y=\"2\" width=\"6\" height=\"12\" rx=\"3\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M5 11a7 7 0 0 0 14 0\"/><path d=\"M12 18v3\"/><path d=\"M8.5 21h7\"/>"};
Object.assign(IC,{"filep": "<path d=\"M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2Z\"/><path d=\"M14 2v6h6\"/><path d=\"M12 12v6M9 15h6\"/>", "folderp": "<path d=\"M3 7.5A1.5 1.5 0 0 1 4.5 6h4.2l2 2.2h8.8A1.5 1.5 0 0 1 21 9.7v8.8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5Z\"/><path d=\"M12 11.5v5M9.5 14h5\"/>", "folder": "<path d=\"M3 7.5A1.5 1.5 0 0 1 4.5 6h4.2l2 2.2h8.8A1.5 1.5 0 0 1 21 9.7v8.8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5Z\"/>", "upload": "<path d=\"M12 16V4M7 9l5-5 5 5\"/><path d=\"M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3\"/>", "kebab": "<circle cx=\"12\" cy=\"5\" r=\"1.4\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"12\" r=\"1.4\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"19\" r=\"1.4\" fill=\"currentColor\"/>", "noteplus": "<rect x=\"4.5\" y=\"3\" width=\"15\" height=\"15\" rx=\"1.8\"/><path d=\"M4.5 18v1.2A1.8 1.8 0 0 0 6.3 21H19.5\"/><path d=\"M12 7.5v6M9 10.5h6\"/>"});
const svgI=(n,z)=>'<svg class="ic" viewBox="0 0 24 24" width="'+(z||22)+'" height="'+(z||22)+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[n]+'</svg>';
const MIC={png:'image','t-hand':'hand',dup:'dup',cpy:'copy',pst:'paste',del:'trash',cl:'clear',zo:'minus',zi:'plus',fit:'fit',dk:'moon',dkv:'moon',dts:'dots',grd:'grid',lk:'lock',pm:'shield',htm:'globe',jsn:'braces',pbt:'stylus',pdf:'pdf',sv:'save',op:'open',ab:'timer','tb-view':'book','tb-laser':'laser'};
for(const k of['zbk','zbw','zfw','zfr'])$(k).innerHTML=svgI(k,19);
const PAL=['#FF4500','#F03C2E','#E81C67','#962B9C','#5A3498','#3E49A5','#C3D93A','#75B843','#45A54B','#0B906F','#12BAD0','#1C91EF','#FFED29','#F9BA15','#F18F01','#E4A77D','#69413A','#A5A6A8'];
const SH=[['square','□','Cuadrado'],['rect','▭','Rectángulo'],['rectf','▮','Rectángulo relleno'],['circle','○','Círculo'],['hex','⬡','Hexágono'],['ell','⬭','Elipse'],['tri','△','Triángulo'],['dia','◇','Rombo'],['pent','⬠','Pentágono'],['oct','⯄','Octágono'],['star','☆','Estrella'],['trap','⏢','Trapecio'],['para','▱','Paralelogramo'],['rttri','◿','Triángulo rectángulo'],['cross','✚','Cruz'],['heart','♡','Corazón']];
const MM=96/25.4,SOFT=s=>!!(s.hl||s.t==='ab'||s.t==='pc');
/* Relativo desactivado: el grosor queda fijo en el lienzo, medido con el zoom que había al desactivarlo (relZ) */
const wsc=b=>b/(relW?view.z:relZ);
function penW(h){return wsc(h?Math.max(10,size*MM*2):Math.max(.4,size*MM))}
function pcW(){return wsc(Math.max(.5,size*MM))}
function abW(){return wsc(Math.max(10,size*MM*2.5))}
function curW(s){return s.t==='pc'?pcW():s.t==='ab'?abW():penW(!!s.hl)}
function updThk(){const i=$('thki');if(i){const d=Math.max(3,Math.min(22,size*MM*.8+2));i.style.width=d+'px';i.style.height=d+'px'}}
function pressSw(){document.querySelectorAll('.sw').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.c||'').toLowerCase()===String(color).toLowerCase()));const d=$('cdot');if(d){const six=COLORS.some(c=>c.toLowerCase()===String(color).toLowerCase());d.style.background=six?'':col(color)}}
function pickColor(c){if(TE){teColor(c);return}color=c;if(tool==='eraser'||(tool==='hand'||tool==='view'))setTool('pen');if(sel.length){prep();sel.forEach(s=>paintC(s,c));draw();save()}pressSw()}
const colSlot={ink:null,hl:null};
try{const h=localStorage.getItem('lienzo-hlcolor');if(h&&/^#[0-9a-f]{6}$/i.test(h))colSlot.hl=h}catch(e){}
function setTool(t){
 {const o=tool;if(t==='hl'&&o!=='hl'){colSlot.ink=color;color=colSlot.hl||'#FFD60A';pressSw()}
  else if(o==='hl'&&t!=='hl'){colSlot.hl=color;try{localStorage.setItem('lienzo-hlcolor',color)}catch(e){}if(colSlot.ink){color=colSlot.ink}pressSw()}}
 tool=t;
 if(t==='view'){const zi=document.getElementById('zind');if(zi){clearTimeout(zIT);zi.classList.remove('on')}}
 if(t!=='select'&&t!=='lasso'){sel=[];selG=null}
 const on=(id,v)=>{const e=$(id);if(e)e.setAttribute('aria-pressed',String(!!v))};
 on('tb-pen',t==='pen');on('tb-view',t==='view');on('tb-hl',t==='hl');on('tb-fill',t==='fill');
 on('tb-eraser',t==='eraser');on('tb-lasso',t==='lasso'||t==='select');
 on('tb-shape',t==='shape');on('tb-laser',t==='laser');on('tb-text',t==='text');
 on('t-hand',t==='hand');
 if(cv)cv.className=(t==='hand'||t==='view')?'hand':t==='eraser'?'eraser':t==='text'?'txt':'';
 if(typeof PN!=='undefined'&&PN.sync){for(const k of ['hl','er','lasso','sh','lz'])if(PN.sync[k])PN.sync[k]() }
 draw();
}
function trace(p,w){ctx.beginPath();ctx.moveTo(p[0],p[1]);if(p.length<4)ctx.lineTo(p[0]+.01,p[1]);else bsTo(ctx,bsQ(p,null,w||1))}
function rgbOf(c){const g=rgbOf.g||(rgbOf.g=document.createElement('canvas').getContext('2d'));g.fillStyle='#000';g.fillStyle=c;const v=String(g.fillStyle);if(v[0]==='#'){const n=parseInt(v.slice(1),16);return[n>>16,(n>>8)&255,n&255]}const m=/(\d+),\s*(\d+),\s*(\d+)/.exec(v);return m?[+m[1],+m[2],+m[3]]:[0,0,0]}
function pencilPat(c){let p=PCP.get(c);if(p)return p;if(PCP.size>40)PCP.clear();
 const T=192,cn=document.createElement('canvas');cn.width=cn.height=T;const g=cn.getContext('2d'),im=g.createImageData(T,T),d=im.data,[r,gg,b]=rgbOf(c);let a=1234567;
 const rnd=()=>{a|=0;a=a+0x6D2B79F5|0;let x=Math.imul(a^a>>>15,1|a);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296};
 const M=16,gr=[];for(let i=0;i<M*M;i++)gr.push(rnd());
 const sm=(x,y)=>{const fx=x/T*M,fy=y/T*M,x0=Math.floor(fx),y0=Math.floor(fy),tx=fx-x0,ty=fy-y0,q=(i,j)=>gr[((j%M)*M)+(i%M)];return(q(x0,y0)*(1-tx)+q(x0+1,y0)*tx)*(1-ty)+(q(x0,y0+1)*(1-tx)+q(x0+1,y0+1)*tx)*ty};
 for(let y=0;y<T;y++)for(let x=0;x<T;x++){const i=(y*T+x)*4,m=sm(x,y),dens=.52+.34*(m-.5)*2,n=rnd();d[i]=r;d[i+1]=gg;d[i+2]=b;
  d[i+3]=n<dens?Math.floor(90+165*Math.pow(rnd(),.7)):Math.floor(28*rnd())}
 g.putImageData(im,0,0);p=ctx.createPattern(cn,'repeat');PCP.set(c,p);return p}
function pencilPath(s){const o=Math.min(1,Math.max(.02,s.o==null?1:s.o)),c=col(s.c),w=Math.max(s.w,.5/view.z);
 ctx.lineCap='round';ctx.lineJoin='round';ctx.setLineDash([]);trace(s.p,s.w);
 ctx.strokeStyle=c;
 ctx.globalAlpha=o*.07;ctx.lineWidth=w*1.12;ctx.stroke();
 ctx.globalAlpha=o*.10;ctx.lineWidth=w*.92;ctx.stroke();
 ctx.globalAlpha=o*.14;ctx.lineWidth=w*.7;ctx.stroke();
 const pt=pencilPat(c);try{pt.setTransform(new DOMMatrix().scale(1.3/(dpr*view.z)))}catch(e){}
 ctx.strokeStyle=pt;ctx.globalAlpha=o;ctx.lineWidth=w*.95;ctx.stroke();
 ctx.globalAlpha=o*.55;ctx.lineWidth=w*.6;ctx.stroke();
 ctx.globalAlpha=1}
function airLayers(s,vz){const o=Math.min(1,Math.max(.02,s.o==null?.5:s.o)),n=Math.max(10,Math.min(16,Math.round(s.w*vz/3))),L=[],sg=.36;let prev=0;
 for(let j=1;j<=n;j++){const rho=(n-j+.5)/n,cum=o*Math.exp(-rho*rho/(2*sg*sg)),a=1-(1-cum)/(1-prev);prev=Math.max(prev,cum);L.push({w:s.w*(1-(j-1)/n),a:Math.max(0,Math.min(1,a))})}return L}
function airPath(s){const c=col(s.c);ctx.lineCap='round';ctx.lineJoin='round';ctx.setLineDash([]);ctx.strokeStyle=c;trace(s.p,s.w);
 for(const l of airLayers(s,view.z)){ctx.globalAlpha=l.a;ctx.lineWidth=Math.max(l.w,.5/view.z);ctx.stroke()}ctx.globalAlpha=1}
function expA(L){const o=[];for(const s of L){if(s.t!=='ab'||s.img){o.push(s);continue}for(const l of airLayers(s,1))o.push({c:s.c,w:l.w,p:s.p,o:l.a})}return o}
const gsN=s=>s.hl?'/G1 gs ':(s.o>0&&s.o<1?'/A'+Math.max(1,Math.round(s.o*100))+' gs ':'/G0 gs ');
let GSD='<</G0<</CA 1>>/G1<</CA .35>>';for(let i=1;i<=100;i++)GSD+='/A'+i+'<</CA '+(i/100)+'>>';GSD+='>>';
const PPM=new WeakMap();
/* ===== Trazo liso: B-spline cúbica (curvatura continua), esquinas conservadas y ancho continuo ===== */
function bsQ(p,pr,w){const n=p.length>>1,X=[],Y=[],V=[],th=Math.max(1e-4,(w||0)*.8);
 const put=(i,m)=>{for(let k=0;k<m;k++){X.push(p[2*i]);Y.push(p[2*i+1]);V.push(pr?pr[i]:1)}};
 put(0,3);
 for(let i=1;i<n-1;i++){const ax=p[2*i]-p[2*i-2],ay=p[2*i+1]-p[2*i-1],bx=p[2*i+2]-p[2*i],by=p[2*i+3]-p[2*i+1],la=Math.hypot(ax,ay),lb=Math.hypot(bx,by);let m=1;
  if(la>th&&lb>th){const c=(ax*bx+ay*by)/(la*lb);m=c<-.2?3:c<.3?2:1}put(i,m)}
 if(n>1)put(n-1,3);return{X,Y,W:V}}
function bsTo(c,Q){const X=Q.X,Y=Q.Y,m=X.length;c.moveTo((X[0]+4*X[1]+X[2])/6,(Y[0]+4*Y[1]+Y[2])/6);
 for(let j=0;j+3<m;j++){const bx=X[j+1],cx=X[j+2],dx=X[j+3],by=Y[j+1],cy=Y[j+2],dy=Y[j+3];c.bezierCurveTo((2*bx+cx)/3,(2*by+cy)/3,(bx+2*cx)/3,(by+2*cy)/3,(bx+4*cx+dx)/6,(by+4*cy+dy)/6)}}
function prDrawHL(s,p){const Q=bsQ(p,s.pr,s.w),X=Q.X,Y=Q.Y,m=X.length,B=s.w,Wm=Q.W.slice();
 for(let it=0;it<2;it++){const q=Wm.slice();for(let i=1;i<m-1;i++)Wm[i]=(q[i-1]+2*q[i]+q[i+1])/4}
 const T=ctx.getTransform(),sc=Math.hypot(T.a,T.b)||1,cw=ctx.canvas.width,ch=ctx.canvas.height,minW=.5*(dpr||1)/sc;
 ctx.lineCap='round';ctx.lineJoin='round';
 for(let j=0;j+3<m;j++){const ax=X[j],bx=X[j+1],cx=X[j+2],dx=X[j+3],ay=Y[j],by=Y[j+1],cy=Y[j+2],dy=Y[j+3];
  if(ax===bx&&bx===cx&&cx===dx&&ay===by&&by===cy&&cy===dy)continue;
  const sx=(ax+4*bx+cx)/6,sy=(ay+4*by+cy)/6,ex=(bx+4*cx+dx)/6,ey=(by+4*cy+dy)/6,c1x=(2*bx+cx)/3,c1y=(2*by+cy)/3,c2x=(bx+2*cx)/3,c2y=(by+2*cy)/3;
  const w0=(Wm[j]+4*Wm[j+1]+Wm[j+2])/6,w1=(Wm[j+1]+4*Wm[j+2]+Wm[j+3])/6,rr=Math.max(w0,w1)*B*sc/2+4;
  const xs=[sx,c1x,c2x,ex],ys=[sy,c1y,c2y,ey];let x0=1e18,y0=1e18,x1=-1e18,y1=-1e18;
  for(let q=0;q<4;q++){const u=T.a*xs[q]+T.c*ys[q]+T.e,v=T.b*xs[q]+T.d*ys[q]+T.f;if(u<x0)x0=u;if(u>x1)x1=u;if(v<y0)y0=v;if(v>y1)y1=v}
  if(x1+rr<0||x0-rr>cw||y1+rr<0||y0-rr>ch)continue;
  const ld=Math.hypot(ex-sx,ey-sy)||1e-9,dev=Math.max(Math.abs((c1x-sx)*(ey-sy)-(c1y-sy)*(ex-sx)),Math.abs((c2x-sx)*(ey-sy)-(c2y-sy)*(ex-sx)))/ld*sc,
   kk=Math.max(1,Math.min(400,Math.max(Math.ceil(Math.sqrt(dev*7.5)),Math.ceil(Math.abs(w1-w0)*B*sc/.35))));
  let px=sx,py=sy,wg=-1,open=false;
  for(let q=1;q<=kk;q++){const t=q/kk,u=1-t,qx=u*u*u*sx+3*u*u*t*c1x+3*u*t*t*c2x+t*t*t*ex,qy=u*u*u*sy+3*u*u*t*c1y+3*u*t*t*c2y+t*t*t*ey,wt=Math.max(B*(w0+(w1-w0)*((q-.5)/kk)),minW);
   if(wg<0||Math.abs(wt-wg)*sc>.35){if(open)ctx.stroke();ctx.lineWidth=wt;wg=wt;ctx.beginPath();ctx.moveTo(px,py);open=true}
   ctx.lineTo(qx,qy);px=qx;py=qy}
  if(open)ctx.stroke()}}
/* Trazos con grosor variable: los tramos se agrupan por grosor (el paso depende del tamaño en pantalla) y se dibujan en pocas llamadas.
 La geometria se guarda en cache, asi mover o acercar el lienzo no la vuelve a calcular. */
const PRC=new WeakMap();
function prGroups(s,p,mk,st){const Q=bsQ(p,s.pr,s.w),X=Q.X,Y=Q.Y,m=X.length,W=Q.W.slice();
 for(let it=0;it<2;it++){const q=W.slice();for(let i=1;i<m-1;i++)W[i]=(q[i-1]+2*q[i]+q[i+1])/4}
 const G=new Map();
 for(let j=0;j+3<m;j++){const bx=X[j+1],cx=X[j+2],dx=X[j+3],by=Y[j+1],cy=Y[j+2],dy=Y[j+3];
  if(X[j]===bx&&bx===cx&&cx===dx&&Y[j]===by&&by===cy&&cy===dy)continue;
  const k=Math.round((W[j]+5*W[j+1]+5*W[j+2]+W[j+3])/12/st);let g=G.get(k);if(!g)G.set(k,g={w:k*st,seg:mk?null:[],d:mk?new Path2D():null,last:-9});
  if(g.d){if(g.last!==j-1)g.d.moveTo((X[j]+4*bx+cx)/6,(Y[j]+4*by+cy)/6);g.d.bezierCurveTo((2*bx+cx)/3,(2*by+cy)/3,(bx+2*cx)/3,(by+2*cy)/3,(bx+4*cx+dx)/6,(by+4*cy+dy)/6)}
  else g.seg.push(g.last!==j-1,(X[j]+4*bx+cx)/6,(Y[j]+4*by+cy)/6,(2*bx+cx)/3,(2*by+cy)/3,(bx+2*cx)/3,(by+2*cy)/3,(bx+4*cx+dx)/6,(by+4*cy+dy)/6);
  g.last=j}
 return G}
function prDraw(s,p){const B=s.w,sc=ctx.getTransform().a||1,minW=.5*(dpr||1)/sc,px=B*sc,st=Math.max(.005,Math.min(.25,.7/px));ctx.lineCap='round';ctx.lineJoin='round';
 /* en vivo, o lejos del centro del lienzo (ver nitidez), se dibuja sin cache */
 if(s===cur||ctx._o){for(const g of prGroups(s,p,false,st).values()){const a=g.seg;ctx.lineWidth=Math.max(B*g.w,minW);ctx.beginPath();
   for(let i=0;i<a.length;i+=9){if(a[i])ctx.moveTo(a[i+1],a[i+2]);ctx.bezierCurveTo(a[i+3],a[i+4],a[i+5],a[i+6],a[i+7],a[i+8])}ctx.stroke()}return}
 const n=p.length;let c=PRC.get(p);
 if(!c||c.n!==n||c.pr!==s.pr||c.w!==B||c.st!==st||c.a!==p[0]||c.b!==p[n-2]||c.c!==p[n-1]){c={n,st,pr:s.pr,w:B,a:p[0],b:p[n-2],c:p[n-1],G:[...prGroups(s,p,true,st).values()]};PRC.set(p,c)}
 for(const g of c.G){ctx.lineWidth=Math.max(B*g.w,minW);ctx.stroke(g.d)}}
function sP2(s){const p=s.p,n=p.length,k=!!s.k,f=!!s.f;let e=PPM.get(p);if(e&&e.n===n&&e.k===k&&e.f===f&&e.a===p[0]&&e.b===p[n-2]&&e.c===p[n-1])return e.d;
 const d=new Path2D();if(s.br){addPoly(d,s);d.closePath();PPM.set(p,{n,k,f,a:p[0],b:p[n-2],c:p[n-1],d});return d}d.moveTo(p[0],p[1]);
 if(k){for(let i=2;i<n;i+=2)d.lineTo(p[i],p[i+1])}else{bsTo(d,bsQ(p,null,s.w))}
 if(f)d.closePath();PPM.set(p,{n,k,f,a:p[0],b:p[n-2],c:p[n-1],d});return d}
function pathRaw(s){if(s.t==='pc'){pencilPath(s);return}if(s.t==='ab'){airPath(s);return}
 const p=s.p;ctx.globalAlpha=s.hl?.35:1;ctx.strokeStyle=col(s.c);ctx.fillStyle=col(s.c);ctx.lineWidth=Math.max(s.w,.5/view.z);
 ctx.lineCap=s.cap==='sq'?'square':s.dash?'butt':'round';ctx.lineJoin=s.cap==='sq'?'bevel':'round';
 ctx.setLineDash(s.dash?[Math.max(s.w*3,4/view.z),Math.max(s.w*2.5,3/view.z)]:[]);
 if(s.pr&&s.pr.length*2===p.length&&p.length>=6&&!s.f&&!s.dash&&!s.k){(s.hl?prDrawHL:prDraw)(s,p)}else if(s!==cur&&p.length>=4&&!ctx._o){const d=sP2(s);if(s.f){if(s.fd)ctx.fillStyle=fadeFill(s);ctx.fill(d)}else ctx.stroke(d)}else{ctx.beginPath();if(s.br)addPoly(ctx,s);else ctx.moveTo(p[0],p[1]);
 if(s.br){}else if(p.length<4)ctx.lineTo(p[0]+.01,p[1]);
 else if(s.k){for(let i=2;i<p.length;i+=2)ctx.lineTo(p[i],p[i+1])}
 else bsTo(ctx,bsQ(p,null,s.w))
 if(s.f){if(s.fd&&p.length>=4)ctx.fillStyle=fadeFill(s);ctx.closePath();ctx.fill()}else ctx.stroke()}
 if(s.dash)ctx.setLineDash([]);ctx.globalAlpha=1}

/* ===== Precision a cualquier zoom: los puntos se re-centran (doble precision de JS) y solo se dibujan los tramos visibles ===== */
function visRuns(p,x0,y0,x1,y1){const n=p.length>>1,vis=new Uint8Array(n);
 for(let i=0;i<n-1;i++){const ax=p[2*i],ay=p[2*i+1],bx=p[2*i+2],by=p[2*i+3];if(Math.max(ax,bx)>=x0&&Math.min(ax,bx)<=x1&&Math.max(ay,by)>=y0&&Math.min(ay,by)<=y1){vis[i]=1;vis[i+1]=1}}
 const R=[];let st=-1;
 for(let i=0;i<=n;i++){if(i<n&&vis[i]){if(st<0)st=i}else if(st>=0){R.push([Math.max(0,st-3),Math.min(n-1,i-1+3)]);st=-1}}
 const M=[];for(const r of R){const l=M[M.length-1];if(l&&r[0]<=l[1]+1)l[1]=Math.max(l[1],r[1]);else M.push(r)}
 return M}
function path(s){
 if(s.lb&&LBS!==s){lbDraw(s);return}
 if(s.sk&&skDraw(s))return;
 const p=s.p;if(!p||p.length<4||s.img){pathRaw(s);return}
 const T=ctx.getTransform();if(T.b||T.c){pathRaw(s);return}
 const b=bb(s),ax=T.a,ay=T.d,X0=ax*b.x0+T.e,X1=ax*b.x1+T.e,Y0=ay*b.y0+T.f,Y1=ay*b.y1+T.f,ext=Math.max(Math.abs(X0),Math.abs(X1),Math.abs(Y0),Math.abs(Y1)),cw=ctx.canvas.width,ch=ctx.canvas.height;
 if(!(ext>12000)||!isFinite(ext)){pathRaw(s);return}
 const ox=(cw/2-T.e)/ax,oy=(ch/2-T.f)/ay,m=(s.w||0)*2+160/Math.abs(ax),vx0=(0-T.e)/ax-m,vx1=(cw-T.e)/ax+m,vy0=(0-T.f)/ay-m,vy1=(ch-T.f)/ay+m;
 const sub=(i0,i1)=>{const q=new Array((i1-i0+1)*2);for(let i=i0,k=0;i<=i1;i++,k+=2){q[k]=p[2*i]-ox;q[k+1]=p[2*i+1]-oy}return q};
 const can=!s.f&&!s.dash&&p.length>16,runs=can?visRuns(p,vx0,vy0,vx1,vy1):[[0,(p.length>>1)-1]];
 if(!runs.length)return;
 const hasPr=s.pr&&s.pr.length*2===p.length;
 ctx.save();ctx.translate(ox,oy);
 try{for(const r of runs){const s2={...s,p:sub(r[0],r[1])};if(hasPr)s2.pr=s.pr.slice(r[0],r[1]+1);else delete s2.pr;pathRaw(s2)}}
 finally{ctx.restore()}
 ctx.globalAlpha=1}
/* ===== Conectores tipo BioRender: cada uno es UN solo polígono relleno (se mueve, escala, rota, borra y exporta como una pieza) ===== */
const CN=(()=>{
const bez=(a,b,c,d,n)=>{const o=[];for(let i=0;i<=n;i++){const t=i/n,u=1-t;o.push([u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]])}return o};
const fn=(n,f)=>{const o=[];for(let i=0;i<=n;i++)o.push(f(i/n));return o};
/* polilínea con esquinas redondeadas */
function round(P,r){const o=[P[0]];for(let i=1;i<P.length-1;i++){const a=P[i-1],b=P[i],c=P[i+1],l1=Math.hypot(a[0]-b[0],a[1]-b[1]),l2=Math.hypot(c[0]-b[0],c[1]-b[1]),q=Math.min(r,l1*(i>1?.5:1),l2*(i<P.length-2?.5:1));
  if(q<1e-9){o.push(b);continue}const s=[b[0]+(a[0]-b[0])*q/l1,b[1]+(a[1]-b[1])*q/l1],e=[b[0]+(c[0]-b[0])*q/l2,b[1]+(c[1]-b[1])*q/l2];
  for(let j=0;j<=12;j++){const t=j/12,u=1-t;o.push([u*u*s[0]+2*u*t*b[0]+t*t*e[0],u*u*s[1]+2*u*t*b[1]+t*t*e[1]])}}
 o.push(P[P.length-1]);return o}
function center(g,x0,y0,x1,y1,c){if(c&&/^(line|arc|arch|swoop|sine|bell)$/.test(g))return fn(56,t=>{const u=1-t;return[u*u*x0+2*u*t*c[0]+t*t*x1,u*u*y0+2*u*t*c[1]+t*t*y1]});const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy),ux=L?dx/L:1,uy=L?dy/L:0,at=(u,v)=>[x0+ux*u*L+uy*v*L,y0+uy*u*L-ux*v*L],R=Math.min(Math.abs(dx),Math.abs(dy));
 switch(g){
  case'line':return[[x0,y0],[x1,y1]];
  case'elbow':return[[x0,y0],[x0,y1],[x1,y1]];
  case'elbowR':return round([[x0,y0],[x0,y1],[x1,y1]],R*.6);
  case'step':return[[x0,y0],[x0,(y0+y1)/2],[x1,(y0+y1)/2],[x1,y1]];
  case'stepR':return round([[x0,y0],[x0,(y0+y1)/2],[x1,(y0+y1)/2],[x1,y1]],Math.min(Math.abs(dx)*.3,Math.abs(dy)*.45));
  case'arc':return fn(48,t=>at(t,.9*t*(1-t)));
  case'arch':return fn(64,t=>[x0+dx*(1-Math.cos(Math.PI*t))/2,y0+dy*Math.pow(Math.sin(Math.PI*t),.8)]);
  case'swoop':return bez([x0,y0],[x0+dx*.08,y0+dy*.7],[x0+dx*.4,y1],[x1,y1],48);
  case'sine':return fn(72,t=>at(t,.25*Math.sin(2*Math.PI*t*1.08)));
  case'bell':return fn(72,t=>at(t,.6*Math.max(0,(Math.exp(-Math.pow((t-.5)/.14,2))-.0017)/.9983)));
 }return[[x0,y0],[x1,y1]]}
const len=P=>{let l=0;for(let i=1;i<P.length;i++)l+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return l};
function cut(P,a,b){const o=[];let l=0;for(let i=1;i<P.length;i++){const p=P[i-1],q=P[i],d=Math.hypot(q[0]-p[0],q[1]-p[1]);if(!d)continue;
  const s=Math.max(a,l),e=Math.min(b,l+d);if(e>s){const f=v=>[p[0]+(q[0]-p[0])*(v-l)/d,p[1]+(q[1]-p[1])*(v-l)/d];if(!o.length)o.push(f(s));o.push(f(e))}l+=d}return o}
const ptAt=(P,s)=>{const L=len(P),c=cut(P,Math.max(0,Math.min(L,s)-1e-6*L),Math.max(1e-6*L,Math.min(L,s)));return c[c.length-1]||P[0]};
/* contorno de una polilínea con grosor w (o grosor variable wf(0..1)) */
function outline(P,w,wf){const Q=[P[0]];for(const p of P){const q=Q[Q.length-1];if(Math.hypot(p[0]-q[0],p[1]-q[1])>w*1e-3)Q.push(p)}if(Q.length<2)return null;
 const L=len(Q),A=[],B=[];let s=0;
 for(let i=0;i<Q.length;i++){const p=Q[i];if(i)s+=Math.hypot(p[0]-Q[i-1][0],p[1]-Q[i-1][1]);
  const nr=(a,b)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]);return[-(b[1]-a[1])/d,(b[0]-a[0])/d]},n1=i?nr(Q[i-1],p):nr(p,Q[1]),n2=i<Q.length-1?nr(p,Q[i+1]):n1;
  let mx=n1[0]+n2[0],my=n1[1]+n2[1];const m=Math.hypot(mx,my)||1;mx/=m;my/=m;const h=(wf?wf(s/L):w)/2/Math.max(.4,mx*n1[0]+my*n1[1]);
  A.push([p[0]+mx*h,p[1]+my*h]);B.push([p[0]-mx*h,p[1]-my*h])}
 return A.concat(B.reverse())}
/* une varios polígonos en un solo objeto: misma orientación; br = índice donde empieza cada pieza */
function join(L){const o=[],br=[];for(let P of L){if(!P||P.length<2)continue;if(P.length>2){let a=0;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];a+=(p[0]-P[0][0])*(q[1]-P[0][1])-(q[0]-P[0][0])*(p[1]-P[0][1])}if(a<0)P=P.slice().reverse()}
  br.push(o.length/2);for(const p of P)o.push(p[0],p[1])}
 o.br=br;return o}
/* llaves y conectores ramificados */
function braces(g,x0,y0,x1,y1){const dx=x1-x0,dy=y1-y0,X=u=>x0+dx*u,Y=v=>y0+dy*v,P=a=>a.map(q=>[X(q[0]),Y(q[1])]),r=Math.min(Math.abs(dx),Math.abs(dy)/4),rv=r/(Math.abs(dy)||1),sq=[[1,0],[0,0],[0,1],[1,1]];
 switch(g){
  case'br':return[P(sq)];
  case'brR':return[round(P(sq),Math.min(Math.abs(dx),Math.abs(dy)*.3))];
  case'brT':return[P([[1,0],[.45,0],[.45,1],[1,1]]),P([[0,.5],[.45,.5]])];
  case'brA':return[P([[1,0],[.5,0],[.5,.5-rv*.5],[0,.5],[.5,.5+rv*.5],[.5,1],[1,1]])];
  case'brace':{const q=(a,b,c)=>bez(P([a])[0],P([[a[0]+(b[0]-a[0])*.67,a[1]+(b[1]-a[1])*.67]])[0],P([[c[0]+(b[0]-c[0])*.67,c[1]+(b[1]-c[1])*.67]])[0],P([c])[0],14),v=Math.min(.18,rv);
   return[[...q([1,0],[.5,0],[.5,v]),...q([.5,.5-v],[.5,.5],[0,.5]),...q([0,.5],[.5,.5],[.5,.5+v]),...q([.5,1-v],[.5,1],[1,1])]]}
  case'tr2':case'tr3':{const L=[P([[1,0],[.45,0],[.45,1],[1,1]]),P([[0,.5],[.45,.5]])];if(g==='tr3')L.push(P([[.45,.5],[1,.5]]));return L}
  case'tl2':case'tl3':{const L=[P([[0,0],[.55,0],[.55,1],[0,1]]),P([[.55,.5],[1,.5]])];if(g==='tl3')L.push(P([[0,.5],[.55,.5]]));return L}
 }return null}
/* v = geometría|punta|estilo */
function make(v,a,b,w,hmin,c){const[g,end,sty]=v.split('|'),[x0,y0]=a,[x1,y1]=b,br=braces(g,x0,y0,x1,y1);
 if(br)return join(br.map(P=>outline(P,w)));
 const P=g==='fork'?[[x1,y0],[x0,y0],[x0,y1],[x1,y1]]:center(g,x0,y0,x1,y1,c),L=len(P);if(!(L>0))return[x0,y0,x1,y1];
 const h=Math.min(Math.max(w*3.2,hmin),L*.4),two=end==='double',head=end==='arrow'||two,parts=[];
 if(sty==='fade')parts.push([P[0],ptAt(P,L*.6)]);
 const s0=two?h*.8:0,s1=head?L-h*.8:L,body=cut(P,s0,s1),bl=len(body);
 if(sty==='dash'){const on=w*2.6,off=w*1.9,n=Math.max(2,Math.min(80,Math.round((bl+off)/(on+off)))),k=bl/(n*on+(n-1)*off);for(let i=0;i<n;i++){const s=i*(on+off)*k;parts.push(outline(cut(body,s,s+on*k),w))}}
 else parts.push(outline(body,w,sty==='taper'?t=>w*(.15+1.9*t):null));
 const tri=(s,back)=>{const tip=ptAt(P,s),bs=ptAt(P,back),d=Math.hypot(tip[0]-bs[0],tip[1]-bs[1])||1,ux=(tip[0]-bs[0])/d,uy=(tip[1]-bs[1])/d,bx=tip[0]-ux*h,by=tip[1]-uy*h,hw=h*(sty==='taper'?.64:.55);return[tip,[bx-uy*hw,by+ux*hw],[bx+uy*hw,by-ux*hw]]};
 if(head)parts.push(tri(L,L-h));
 if(two)parts.push(tri(0,h));
 if(end==='tee'){const tip=P[P.length-1],q=ptAt(P,L-Math.min(L*.1,w*2)),d=Math.hypot(tip[0]-q[0],tip[1]-q[1])||1,ux=(tip[0]-q[0])/d,uy=(tip[1]-q[1])/d,t=Math.min(Math.max(w*2.8,hmin*.6),L*.3);parts.push(outline([[tip[0]-uy*t,tip[1]+ux*t],[tip[0]+uy*t,tip[1]-ux*t]],w))}
 return join(parts)}
/* ---- catálogo: [geometría|punta|estilo, nombre, caja de la miniatura] ---- */
const H=[6,18,42,18],E=[9,30,41,8],ST=[8,31,40,5],AR=[7,23,41,23],AH=[9,31,39,5],SW=[13,5,38,29],SI=[7,18,41,18],BE=[6,27,42,27],AC=[7,22,39,22];
const row=(g,box,nm,end,stys)=>stys.map(s=>[g+'|'+end+'|'+s,nm+({solid:'',fade:' degradada',dash:' punteada',taper:' afilada'})[s],box]);
const three=['solid','fade','dash'];
const TABS=[
 ['lines','Líneas',3,[
  ['Rectas',row('line',H,'Línea','none',three)],
  ['En ángulo',[...row('elbow',E,'Codo','none',['solid']),...row('elbowR',E,'Codo curvo','none',['solid']),...row('elbow',E,'Codo','none',['dash']),...row('step',ST,'Escalón','none',['solid']),...row('stepR',ST,'Escalón curvo','none',['solid']),...row('step',ST,'Escalón','none',['dash'])]],
  ['Curvas',[...row('arc',AR,'Arco','none',three),...row('arch',AH,'Parábola','none',three),...row('sine',SI,'Onda','none',three),...row('bell',BE,'Pico','none',three)]]]],
 ['arrows','Flechas',4,[
  ['Rectas',[...row('line',H,'Flecha','arrow',['solid','fade','dash']),['line|double|solid','Flecha doble',H]]],
  ['Afiladas',[['line|arrow|taper','Flecha afilada',H],['arc|arrow|taper','Arco afilado',AC],['swoop|arrow|taper','Giro afilado',SW],['elbowR|arrow|taper','Codo afilado',E]]],
  ['Arcos',[...row('arc',AC,'Flecha en arco','arrow',['solid','fade','dash']),['arc|double|solid','Arco doble',AC]]],
  ['En ángulo',[['elbow|arrow|solid','Codo',E],['elbowR|arrow|solid','Codo curvo',E],['elbow|double|solid','Codo doble',E],['elbow|arrow|dash','Codo punteado',E],['fork|double|solid','Bifurcación',[16,6,34,30]],['step|arrow|solid','Escalón',ST],['stepR|arrow|solid','Escalón curvo',ST],['stepR|arrow|dash','Escalón punteado',ST]]],
  ['Giros y ondas',[...row('swoop',SW,'Flecha en giro','arrow',['solid','fade','dash']),['swoop|double|solid','Giro doble',SW],...row('sine',SI,'Flecha ondulada','arrow',['solid','fade','dash']),['sine|double|solid','Onda doble',SI]]]]],
 ['tee','Inhibición',3,[
  ['Rectas',row('line',H,'Inhibición','tee',three)],
  ['En ángulo',[...row('elbow',E,'Inhibición en codo','tee',three),...row('elbowR',E,'Inhibición curva','tee',three),['step|tee|solid','Inhibición en escalón',ST],['stepR|tee|solid','Inhibición en S',ST],['step|tee|dash','Inhibición en escalón punteada',ST]]],
  ['Arcos',row('arc',AC,'Inhibición en arco','tee',three)]]],
 ['braces','Llaves',5,[
  ['Corchetes y llaves',[['br||','Corchete',[19,4,29,32]],['brR||','Corchete redondo',[19,4,29,32]],['brT||','Corchete con guía',[16,4,32,32]],['brA||','Llave angular',[16,4,32,32]],['brace||','Llave',[17,4,31,32]]]],
  ['Ramificaciones',[['tr2||','Dividir en 2',[11,7,37,29]],['tr3||','Dividir en 3',[11,7,37,29]],['tl2||','Unir 2',[11,7,37,29]],['tl3||','Unir 3',[11,7,37,29]]]]]]];
return{make,TABS,mid(v,a,b,c){const g=v.split('|')[0],P=center(g,a[0],a[1],b[0],b[1],c);return ptAt(P,len(P)/2)}}})();
let fdN=0;
function thumb(v,bx){const p=CN.make(v,[bx[0],bx[1]],[bx[2],bx[3]],2,9);const br=new Set(p.br);let d='M'+p[0].toFixed(2)+' '+p[1].toFixed(2);for(let i=2;i<p.length;i+=2)d+=(br.has(i/2)?'ZM':'L')+p[i].toFixed(2)+' '+p[i+1].toFixed(2);
 let df='',fl='currentColor';if(v.endsWith('|fade')){const id='tfd'+(++fdN);df='<linearGradient id="'+id+'" gradientUnits="userSpaceOnUse" x1="'+p[0]+'" y1="'+p[1]+'" x2="'+p[2]+'" y2="'+p[3]+'"><stop offset="0" stop-color="currentColor" stop-opacity="0"/><stop offset="1" stop-color="currentColor"/></linearGradient>';fl='url(#'+id+')'}
 return'<svg viewBox="0 0 48 36" width="48" height="36" aria-hidden="true">'+df+'<path d="'+d+'Z" fill="'+fl+'"/></svg>'}
function shThumb(v){const sq=v==='square'||v==='circle',a=sq?[11,5]:[7,5],b=sq?[37,31]:[41,31],z=view.z;let p;view.z=1;try{p=shapePts(v,a,b,false)}finally{view.z=z}
 let d='M'+p[0].toFixed(2)+' '+p[1].toFixed(2);for(let i=2;i<p.length;i+=2)d+='L'+p[i].toFixed(2)+' '+p[i+1].toFixed(2);
 return'<svg viewBox="0 0 48 36" width="48" height="36" aria-hidden="true"><path d="'+d+'" fill="'+(v==='rectf'?'currentColor':'none')+'" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>'}
function fadeFill(s){const p=s.p,c=col(s.c),g=ctx.createLinearGradient(p[0],p[1],p[2],p[3]);ctx.fillStyle=c;const h=ctx.fillStyle;
 const t=h[0]==='#'?h+'00':h.replace(/[\d.]+\)$/,'0)');g.addColorStop(0,t);g.addColorStop(1,h);return g}
function addPoly(c,s){const p=s.p,br=new Set(s.br);for(let i=0;i<p.length;i+=2){if(!i)c.moveTo(p[0],p[1]);else if(br.has(i/2)){c.closePath();c.moveTo(p[i],p[i+1])}else c.lineTo(p[i],p[i+1])}}
function shapePts(t,a,b,sh){
 if(t.includes('|')){let[x1,y1]=b;const[x0,y0]=a;if(sh){const dx=x1-x0,dy=y1-y0;if(/^(line|arc|sine|bell)\|/.test(t)){const st=Math.PI/4,an=Math.round(Math.atan2(dy,dx)/st)*st,l=Math.hypot(dx,dy);x1=x0+l*Math.cos(an);y1=y0+l*Math.sin(an)}else{const m=Math.max(Math.abs(dx),Math.abs(dy));x1=x0+(Math.sign(dx)||1)*m;y1=y0+(Math.sign(dy)||1)*m}}
  shapePts.snapped=false;
  if(!sh&&shapePts.live&&/^(line|arc|sine|bell)\|/.test(t)){const dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy);if(l>0){const r=snapA(Math.atan2(dy,dx));if(r.s){x1=x0+l*Math.cos(r.a);y1=y0+l*Math.sin(r.a)}shapePts.snapped=r.s}}
  shapePts.info=/^(line|arc|sine|bell|arch|swoop)\|/.test(t)?{l:Math.hypot(x1-x0,y1-y0),dx:x1-x0,dy:y1-y0,s:shapePts.snapped||!!sh}:{w:Math.abs(x1-x0),h:Math.abs(y1-y0)};
  shapePts.last=[x1,y1];return CN.make(t,a,[x1,y1],cnW0(),cnH0())}
 let[x0,y0]=a,[x1,y1]=b,dx=x1-x0,dy=y1-y0;
 shapePts.snapped=false;
 if(sh||t==='square'||t==='circle'){
  const m=Math.max(Math.abs(dx),Math.abs(dy));dx=Math.sign(dx||1)*m;dy=Math.sign(dy||1)*m;
  x1=x0+dx;y1=y0+dy;
 }
 shapePts.info={w:Math.abs(x1-x0),h:Math.abs(y1-y0)};
 const mx=(x0+x1)/2,my=(y0+y1)/2;
 if(t.startsWith('x-'))return skGen(t.slice(2),mx,my,Math.abs(x1-x0),Math.abs(y1-y0),0,wsc(24));
 if(t==='rect'||t==='square'||t==='rectf')return[x0,y0,x1,y0,x1,y1,x0,y1,x0,y0];
 if(t==='tri')return[mx,y0,x1,y1,x0,y1,mx,y0];
 if(t==='rttri')return[x0,y0,x1,y1,x0,y1,x0,y0];
 if(t==='dia')return[mx,y0,x1,my,mx,y1,x0,my,mx,y0];
 if(t==='trap')return[x0+dx*.22,y0,x0+dx*.78,y0,x1,y1,x0,y1,x0+dx*.22,y0];
 if(t==='para')return[x0+dx*.22,y0,x1,y0,x1-dx*.22,y1,x0,y1,x0+dx*.22,y0];
 if(t==='cross')return[x0+dx*.35,y0,x0+dx*.65,y0,x0+dx*.65,y0+dy*.35,x1,y0+dy*.35,x1,y0+dy*.65,x0+dx*.65,y0+dy*.65,x0+dx*.65,y1,x0+dx*.35,y1,x0+dx*.35,y0+dy*.65,x0,y0+dy*.65,x0,y0+dy*.35,x0+dx*.35,y0+dy*.35,x0+dx*.35,y0];
 if(t==='heart'){
  const pts=[];for(let i=0;i<=72;i++){const q=i/72*Math.PI*2,s=Math.sin(q),c=Math.cos(q),hx=16*s*s*s,hy=13*c-5*Math.cos(2*q)-2*Math.cos(3*q)-Math.cos(4*q);pts.push(mx+hx/32*dx,my-hy/30*dy)}return pts;
 }
 if(t==='pent'||t==='oct'||t==='star'){
  const pts=[],count=t==='pent'?5:t==='oct'?8:10;
  for(let i=0;i<=count;i++){const ang=-Math.PI/2+(i%count)/count*Math.PI*2,rad=t==='star'&&i%2===1?.46:1;pts.push(mx+dx*.5*rad*Math.cos(ang),my+dy*.5*rad*Math.sin(ang))}return pts;
 }
 const pts=[],count=t==='hex'?6:72;
 for(let i=0;i<=count;i++){const ang=i/count*Math.PI*2;pts.push(mx+dx*.5*Math.cos(ang),my+dy*.5*Math.sin(ang))}
 return pts;
}
function lzColor(){const c=String(color).toLowerCase();return c==='#000000'||c==='#ffffff'?'#ff2d2d':color}
let lzId=0,lzSig='',lzDrawn='',lzV='';const lzK=document.createElement('canvas'),lzKx=lzK.getContext('2d');
function lzStart(e){if(ptrs.size>1)return;const[x,y]=tw(e.clientX,e.clientY),pa=new Path2D();pa.moveTo(0,0);pa.lineTo(.01,0);lz={ox:x,oy:y,bw:Math.max(1.5,size*MM),p:[x,y],lx:x,ly:y,pa,id:++lzId,pid:e.pointerId,live:true,exp:0,dur:lzDur,c:lzColor()};lasers.push(lz);lzGo()}
function lzMove(e){if(!lz)return;const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e],p=lz.p;for(const ev of(evs.length?evs:[e])){const[x,y]=tw(ev.clientX,ev.clientY),n=p.length;if(Math.hypot(x-p[n-2],y-p[n-1])*view.z>=.7){p.push(x,y);lz.pa.quadraticCurveTo(lz.lx-lz.ox,lz.ly-lz.oy,(lz.lx+x)/2-lz.ox,(lz.ly+y)/2-lz.oy);lz.lx=x;lz.ly=y;lz.v=(lz.v|0)+1}}lzGo()}
function lzP(l){if(!l.live||l.lx===undefined)return l.pa;if(l.tv!==l.v){const q=new Path2D(l.pa);q.lineTo(l.lx-l.ox,l.ly-l.oy);l.tp=q;l.tv=l.v}return l.tp||l.pa}
function lzPaint(g,l,a){const w=wsc(1),c=Math.max(1.5,l.bw||2),P=lzP(l);g.save();g.translate(l.ox,l.oy);g.lineCap='round';g.lineJoin='round';g.strokeStyle=l.c;g.globalAlpha=a*.2;g.lineWidth=(c*2.6+6)*w;g.stroke(P);g.globalAlpha=a*.45;g.lineWidth=(c*1.8+3)*w;g.stroke(P);g.strokeStyle='#ffffff';g.globalAlpha=a*.95;g.lineWidth=c*w;g.stroke(P);g.restore()}
function lzEnd(){if(!lz)return;if(lz.lx!==undefined)lz.pa.lineTo(lz.lx-lz.ox,lz.ly-lz.oy);lz.live=false;lz.exp=lz.dur?performance.now()+lz.dur:0;lz=null}
function lzClear(){lzx.setTransform(1,0,0,1,0,0);lzx.clearRect(0,0,lzc.width,lzc.height)}
function lzGo(){if(lzRun)return;lzRun=true;requestAnimationFrame(lzFrame)}
function lzFrame(){const now=performance.now();lasers=lasers.filter(l=>l.live||!l.exp||now<l.exp);
 if(!lasers.length){lzClear();lzRun=false;lzSig='';lzDrawn='';return}
 const fd=l=>Math.max(300,l.dur*.25),st=[],dy=[];
 for(const l of lasers){if(l.live||(l.exp&&now>l.exp-fd(l)))dy.push(l);else st.push(l)}
 const sig=st.map(l=>l.id).join()+'|'+view.x+','+view.y+','+view.z+','+lzc.width+','+lzc.height;
 if(!dy.length&&sig===lzDrawn){requestAnimationFrame(lzFrame);return}
 const allLive=dy.length>0&&dy.every(l=>l.live),lkey=dy.map(l=>l.id+':'+(l.v|0)).join()+'|'+sig;
 if(allLive&&lkey===lzV){requestAnimationFrame(lzFrame);return}
 if(sig!==lzSig){if(lzK.width!==lzc.width||lzK.height!==lzc.height){lzK.width=lzc.width;lzK.height=lzc.height}
  lzKx.setTransform(1,0,0,1,0,0);lzKx.clearRect(0,0,lzK.width,lzK.height);
  if(st.length){lzKx.setTransform(dpr*view.z,0,0,dpr*view.z,dpr*view.x,dpr*view.y);for(const l of st)lzPaint(lzKx,l,1);lzKx.globalAlpha=1}
  lzSig=sig}
 lzClear();if(st.length)lzx.drawImage(lzK,0,0);
 if(dy.length){lzx.setTransform(dpr*view.z,0,0,dpr*view.z,dpr*view.x,dpr*view.y);for(const l of dy){const a=(l.live||!l.exp)?1:Math.max(0,Math.min(1,(l.exp-now)/fd(l)));lzPaint(lzx,l,a)}lzx.globalAlpha=1}
 lzDrawn=dy.length?'':sig;lzV=allLive?lkey:'';requestAnimationFrame(lzFrame)}
function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
function optBtn(txt,fn,pr){const b=el('button','opt',txt);b.onclick=fn;if(pr!=null)b.setAttribute('aria-pressed',pr);return b}
function closePop(){const p=$('pop');if(p)p.hidden=true;popKey=null}
function openPop(key,btn){const pop=$('pop');if(!pop||!PN[key])return;if(!pop.hidden&&popKey===key){closePop();return}
 pop.innerHTML='';pop.appendChild(PN[key]);if(PN.sync[key])PN.sync[key]();pop.hidden=false;popKey=key;
 const r=btn.getBoundingClientRect(),w=pop.offsetWidth,spaceBelow=innerHeight-r.bottom-16;
 pop.style.maxHeight=Math.max(120,Math.min(640,spaceBelow))+'px';
 const left=Math.max(8,Math.min(r.left,innerWidth-w-8));pop.style.left=left+'px';
 let top=r.bottom+6;const ph=pop.offsetHeight;if(top+ph>innerHeight-8)top=Math.max(8,r.top-ph-6);
 pop.style.top=top+'px'}
function initUI(){
 {const p=el('div','pp'),a=optBtn('● Punta redonda',()=>{hlCap='round';setTool('hl');closePop();toast('Resaltador: punta redonda')}),b=optBtn('■ Punta cuadrada',()=>{hlCap='sq';setTool('hl');closePop();toast('Resaltador: punta cuadrada')});
  p.append(el('div','ph2','Resaltador · tipo de punta'),a,b);PN.hl=p;PN.sync.hl=()=>{a.setAttribute('aria-pressed',String(hlCap==='round'));b.setAttribute('aria-pressed',String(hlCap==='sq'));const h=$('tb-hl');if(h)h.title='Resaltador · punta '+(hlCap==='round'?'redonda':'cuadrada')}}
 {const p=el('div','pp'),a=optBtn('╱ Por trazo',()=>{partial=false;setTool('eraser');closePop()}),b=optBtn('◌ Por área',()=>{partial=true;setTool('eraser');closePop()}),s=el('input'),v=el('span','val',ersR+' px'),r=el('div','rw2');
  s.type='range';s.min=4;s.max=60;s.step=1;s.value=ersR;s.oninput=()=>{ersR=+s.value;v.textContent=ersR+' px'};
  r.append(el('span',null,'Tamaño'),s,v);p.append(el('div','ph2','Borrador'),a,b,r);PN.er=p;PN.sync.er=()=>{a.setAttribute('aria-pressed',!partial);b.setAttribute('aria-pressed',partial)}}
 {const p=el('div','pp'),a=optBtn('➰ Libre',()=>{setTool('lasso');closePop()}),b=optBtn('⬚ Rectangular',()=>{setTool('select');closePop()});
  p.append(el('div','ph2','Lazo'),a,b);PN.lasso=p;PN.sync.lasso=()=>{a.setAttribute('aria-pressed',tool==='lasso');b.setAttribute('aria-pressed',tool==='select')}}
 {const p=el('div','pp'),r=el('div','rw2'),sz=$('sz'),t=optBtn('Relativo a la pantalla',()=>{relW=!relW;if(!relW)relZ=view.z;sync()},relW),h=el('div','hint');
  const sync=()=>{t.setAttribute('aria-pressed',relW);h.textContent=relW?'Activado: el trazo se ve igual de grueso en pantalla sin importar el zoom con el que dibujes.':'Desactivado: el grosor queda fijo en el lienzo, según el zoom actual. Al acercar se ve más grueso; al alejar, más fino.'};
  const mkS=(tx,d)=>{const b=el('button','opt',tx);b.style.cssText='width:40px;min-width:40px;padding:0;justify-content:center;font-size:22px;flex:0 0 auto';let t1=0,t2=0;
   const go=()=>{const v=+sz.value,st=v<2?.1:v<6?.2:v<12?.5:1;sz.value=Math.max(.1,Math.min(30,Math.round((v+d*st)*10)/10));sz.dispatchEvent(new Event('input'))},stop=()=>{clearTimeout(t1);clearInterval(t2)};
   b.addEventListener('pointerdown',e=>{e.preventDefault();stop();go();t1=setTimeout(()=>{t2=setInterval(go,90)},380)});['pointerup','pointercancel','pointerleave'].forEach(n=>b.addEventListener(n,stop));return b};
  sz.style.width='96px';sz.style.flex='1 1 auto';r.append(mkS('−',-1),sz,mkS('+',1),$('szv'));p.append(el('div','ph2','Grosor del lápiz (mm)'),r,t,h);PN.thk=p;PN.sync.thk=sync;sync()}
 {const tv=document.createElement('button');tv.id='dkv';tv.type='button';tv.title='Color de la hoja';tv.textContent='🌙';tv.onclick=()=>$('dk').click();document.body.append(tv);
  const p=el('div','pp wide'),SEC=[
   ['Vista',[['zl','Zoom'],['fit','Ver todo'],['dkv','Color de hoja'],['dts','Punteada'],['grd','Cuadrícula']]],
   ['Lápiz',[['pm','Modo lápiz'],['pbt','Botones']]],
   ['Exportar',[['pdf','PDF'],['jsn','JSON'],['htm','HTML'],['png','PNG']]],
   ['Lienzo',[['cl','Limpiar lienzo']]]];
  p.append(el('div','ph2','Más opciones'));
  for(const[tt,items]of SEC){const g=el('div','mg');
   for(const[id,lb]of items){const b=$(id);if(!b)continue;if(MIC[id])b.innerHTML=svgI(MIC[id],21);const c=el('div','mc'),l=el('span','lb',lb);l.onclick=()=>b.click();c.append(b,l);g.append(c)}
   g.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b.id!=='zo'&&b.id!=='zi'&&b.id!=='tb-laser')closePop()});
   p.append(el('div','ph2',tt),g)}
  PN.more=p}
 {const p=el('div','pp'),sync=()=>{a.setAttribute('aria-pressed',!penDash);b.setAttribute('aria-pressed',penDash);const t=$('tb-pen');if(t){t.dataset.dash=penDash?'1':'';t.title=penDash?'Bolígrafo (punteado)':'Bolígrafo'}},
   a=optBtn('━━  Línea continua',()=>{penDash=false;sync();closePop();toast('Bolígrafo: línea continua')}),
   b=optBtn('╌╌  Línea punteada',()=>{penDash=true;sync();closePop();toast('Bolígrafo: línea punteada')});
  p.append(el('div','ph2','Bolígrafo'),a,b);PN.pen=p;PN.sync.pen=sync;sync()}
 $('tb-pen').onclick=e=>{if(tool==='pen')openPop('pen',e.currentTarget);else{closePop();setTool('pen')}};
 $('tb-view').onclick=()=>{closePop();if(tool==='view'){setTool('pen');toast('Modo escritura')}else{setTool('view');toast('Modo lectura: solo mover y hacer zoom')}};
 $('tb-hl').onclick=e=>{setTool('hl');openPop('hl',e.currentTarget)};
 $('tb-text').onclick=()=>{closePop();setTool('text');toast('Toca el lienzo para escribir')};
 $('tb-eraser').onclick=e=>{setTool('eraser');openPop('er',e.currentTarget)};
 $('tb-lasso').onclick=e=>{if(tool!=='lasso'&&tool!=='select')setTool('lasso');openPop('lasso',e.currentTarget)};
 $('tb-img').onclick=()=>{closePop();$('fi').click()};
 $('tb-shape').onclick=e=>{if(!shape)shape='line|arrow|solid';setTool('shape');openPop('sh',e.currentTarget)};
 $('tb-laser').onclick=e=>{setTool('laser');openPop('lz',e.currentTarget)};
 $('tb-more-c').onclick=e=>openPop('col',e.currentTarget);
 $('tb-thk').onclick=e=>openPop('thk',e.currentTarget);
 $('tb-un').onclick=doUndo;$('tb-re').onclick=doRedo;
 $('tb-menu').onclick=e=>openPop('more',e.currentTarget);
 refreshSw();pressSw();updThk();setTool('pen')}
let fillPend=null,textPend=null;
function initUI2(){
 const cell=(ic,lb,fn)=>{const b=el('button','cell');b.append(el('span','ci',ic),el('span','cl',lb));b.onclick=fn;return b};
 const SHL={square:'Cuadrado',rect:'Rectángulo',rectf:'Relleno',circle:'Círculo',hex:'Hexágono',ell:'Elipse',tri:'Triángulo',dia:'Rombo',pent:'Pentágono',oct:'Octágono',star:'Estrella',trap:'Trapecio',para:'Paralelogramo',rttri:'Triángulo recto',cross:'Cruz',heart:'Corazón'};
 {const p=el('div','pp shp'),tabs=el('div','shtabs'),body=el('div'),bs=[],pages={};let tab='sk';
  const show=k=>{tab=k;for(const id in pages){const on=id===k;pages[id][0].hidden=!on;pages[id][1].setAttribute('aria-selected',String(on))}};
  const item=(g,v,nm,svg)=>{const b=el('button','shc');b.innerHTML=svg;b.title=nm;b.setAttribute('aria-label',nm);b.onclick=()=>{shape=v;setTool('shape');closePop();toast(nm+' · arrastra en el lienzo')};bs.push([v,b]);g.append(b)};
  const page=(k,title)=>{const t=el('button','shtab',title),pg=el('div','shpg');t.setAttribute('role','tab');t.onclick=()=>{show(k);$('pop').scrollTop=0};tabs.append(t);body.append(pg);pages[k]=[pg,t];return pg};
  const sec=(pg,title,cols)=>{const g=el('div','shg');g.style.gridTemplateColumns='repeat('+cols+',1fr)';pg.append(el('div','shh',title),g);return g};
  {const pg=page('sk','Boceto'),g=sec(pg,'Dibujo a mano',4),sv=d=>'<svg viewBox="0 0 48 36" width="48" height="36" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>';
   item(g,'x-rr','Rectángulo',sv('<rect x="6" y="8" width="36" height="20" rx="6"/>'));item(g,'x-dm','Rombo',sv('<path d="M22 6Q24 4 26 6L40 16Q42 18 40 20L26 30Q24 32 22 30L8 20Q6 18 8 16Z"/>'));
   item(g,'x-el','Elipse',sv('<ellipse cx="24" cy="18" rx="17" ry="13"/>'));item(g,'line|arrow|solid|sk','Flecha',sv('<path d="M8 30L40 6M30 7L40 6L37 16"/>'));item(g,'line|none|solid|sk','Línea',sv('<path d="M8 30L40 6"/>'))}
  {const pg=page('basic','Formas');let g=sec(pg,'Básicas',4),n=0;
   for(const[v,,nm]of SH){if(++n===9)g=sec(pg,'Polígonos y símbolos',4);item(g,v,SHL[v]||nm,shThumb(v))}}
  for(const[k,title,cols,secs]of CN.TABS){const pg=page(k,title);for(const[st,items]of secs){const g=sec(pg,st,k==='braces'&&st==='Ramificaciones'?4:cols);for(const[v,nm,bx]of items)item(g,v,nm,thumb(v,bx))}}
  p.append(tabs,body);show(tab);PN.sh=p;PN.sync.sh=()=>{bs.forEach(([v,b])=>b.setAttribute('aria-pressed',String(tool==='shape'&&shape===v)));show(tab)}}
 {const p=el('div','pp'),g=el('div','cg'),bs=[];
  for(const[ms,lb]of[[1000,'1 s'],[5000,'5 s'],[10000,'10 s'],[0,'Permanente']]){const b=cell('⏱',lb,()=>{lzDur=ms;setTool('laser');closePop();toast('Láser: '+(ms?'dura '+(ms/1000)+' s':'permanente'))});bs.push([ms,b]);g.append(b)}
  const clr=optBtn('🧹 Borrar trazos del láser',()=>{lasers=[];lz=null;lzClear();closePop()});
  p.append(el('div','ph2','Puntero láser · duración'),g,clr);PN.lz=p;PN.sync.lz=()=>bs.forEach(([ms,b])=>b.setAttribute('aria-pressed',lzDur===ms))}
 $('pop').addEventListener('pointerdown',e=>e.stopPropagation())}
function gm(){const a=[...ptrs.values()];return{x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2,d:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1}}
let penHov=0;const palmish=e=>Math.max(e.width||0,e.height||0)>=45;
for(const n of['pointermove','pointerover','pointerenter'])cv.addEventListener(n,e=>{if(e.pointerType==='pen')penHov=Date.now()},true);
cv.addEventListener('pointerleave',e=>{if(e.pointerType==='pen')penHov=0},true);
cv.addEventListener('pointerdown',e=>{if(cv.style.transform){clearTimeout(qT);drawNow()}
 if(e.isPrimary&&ptrs.size){for(const[id,v]of[...ptrs])if(v.t===e.pointerType)ptrs.delete(id);if(!ptrs.size){gest=null;panning=false;erasing=false;selG=null;cur=null;fillPend=null;textPend=null;incOn=false;if(lz){lasers=lasers.filter(l=>l!==lz);lz=null}}}
 if(e.pointerType==='pen'){penDown=true;if(!penSeen){penSeen=true;penMode=true;$('pm').setAttribute('aria-pressed',true);toast('Lápiz detectado: Modo lápiz activado')}}
 else if(e.pointerType==='touch'&&(penDown||(penSeen&&palmish(e))||(penMode&&(Date.now()-penUp<700||Date.now()-penHov<900))))return;

 try{cv.setPointerCapture(e.pointerId)}catch(_){}if(e.pointerType==='pen'&&penMode){for(const[id,v]of[...ptrs])if(v.t==='touch')ptrs.delete(id);gest=null;panning=false}ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY,t:e.pointerType});
 if(ptrs.size===2){if(lock){ptrs.delete(e.pointerId);return}if(erasing&&snap&&undo.length){strokes=undo.pop();sel=[]}snap=false;ersPos=null;ersRect=null;cur=null;erasing=false;panning=false;selG=null;fillPend=null;textPend=null;if(lz){lasers=lasers.filter(l=>l!==lz);lz=null}gest=gm();draw();return}
 if(ptrs.size>2)return;
 if(e.pointerType==='pen'){if(!penSeen)toast('Lápiz detectado: el dedo solo mueve el lienzo');penSeen=true}
 const pe=penErase(e);
 tapLk=null;if(e.button!==1&&((tool==='hand'||tool==='view')||space||(penMode&&e.pointerType==='touch'))){const[tx,ty]=tw(e.clientX,e.clientY);for(let i=strokes.length-1;i>=0;i--){const q=strokes[i];if(q.lk&&pip(tx,ty,q.p)){tapLk={s:q,x:e.clientX,y:e.clientY,pid:e.pointerId};break}}}
 if(lock&&(e.button===1||(tool==='hand'||tool==='view')||space||(penMode&&e.pointerType==='touch')))return;
 if(e.button===1||(tool==='hand'||tool==='view')||space||(penMode&&e.pointerType==='touch')){if(tool==='text'&&e.pointerType==='touch'&&e.button!==1)textPend={x:e.clientX,y:e.clientY,pid:e.pointerId};panning=true;lastP={x:e.clientX,y:e.clientY};cv.classList.add('grabbing');return}
 if(tool==='eraser'||pe){erasing=true;snap=false;lastE=null;ersOwn=new WeakSet();erase(e);return}
 if(tool==='laser'){lzStart(e);return}
 if(tool==='text'){textPend={x:e.clientX,y:e.clientY,pid:e.pointerId};return}
 if(tool==='fill'){fillPend={x:e.clientX,y:e.clientY,pid:e.pointerId};return}
 if(tool==='select'||tool==='lasso'){selDown(e);return}
 const[x,y]=tw(e.clientX,e.clientY);cur={c:color,w:penW(tool==='hl'),p:[x,y]};if(tool==='hl'){cur.hl=1;if(hlCap==='sq')cur.cap='sq'}if(tool==='shape'&&shape){cur.k=1;cur.sh=[x,y];if(shape==='rectf')cur.f=1;if(shape.includes('|')){cur.f=1;if(shape.endsWith('|fade'))cur.fd=1}if(shape.startsWith('x-')||shape.endsWith('|sk'))cur.sk={t:shape.startsWith('x-')?shape.slice(2):'ar',seed:1+Math.floor(Math.random()*1e5),r:wsc(24)}}rawT=e.timeStamp||0;if(tool==='pen'&&penDash)cur.dash=1;incOn=((tool==='pen'&&!penDash)||tool==='hl')&&view.z<=3&&view.z>=.05;incI=2;if(tool==='pen'&&!penDash){cur.fl=1;cur.sm=1;}lv.style.opacity=tool==='hl'?'.35':'';if(incOn)incDot();else drawLive();
});
let predBox=null;
function clearPred(){if(!predBox)return;const b=predBox;predBox=null;lctx.setTransform(1,0,0,1,0,0);lctx.clearRect(b[0],b[1],b[2]-b[0]+1,b[3]-b[1]+1)}
function drawPred(e){try{drawPred2(e)}catch(_){predBox=null}}
function drawPred2(e){clearPred();if(!incOn||!cur||cur.hl||!e.getPredictedEvents)return;let pv;try{pv=e.getPredictedEvents()}catch(_){return}if(!pv||!pv.length)return;
 const p=cur.p,n=p.length;let lx=p[n-2],ly=p[n-1];const k=dpr*view.z,w=Math.max(cur.w,.5/view.z);
 lctx.setTransform(k,0,0,k,dpr*view.x,dpr*view.y);lctx.lineCap='round';lctx.lineJoin='round';lctx.strokeStyle=col(cur.c);lctx.lineWidth=w;lctx.globalAlpha=1;
 lctx.beginPath();let sx=lx,sy=ly;if(n>=4&&incI>=2&&incI+1<n){sx=incI===2?p[0]:(p[incI-2]+p[incI])/2;sy=incI===2?p[1]:(p[incI-1]+p[incI+1])/2}lctx.moveTo(sx,sy);if(sx!==lx||sy!==ly)lctx.lineTo(lx,ly);let x0=Math.min(sx,lx),y0=Math.min(sy,ly),x1=Math.max(sx,lx),y1=Math.max(sy,ly);
 /* Predicción conservadora: 1 solo punto, máx. 4 px de pantalla y solo si el trazo sigue casi recto (evita las 'colas' rectas en curvas y espirales) */
 if(n>=6){const ax=p[n-2]-p[n-4],ay=p[n-1]-p[n-3],la=Math.hypot(ax,ay);const[x,y]=tw(pv[0].clientX,pv[0].clientY);let dx=x-lx,dy=y-ly;const ld=Math.hypot(dx,dy);
  if(la*view.z>=1&&ld*view.z>=.5&&(ax*dx+ay*dy)/(la*ld)>=.92){const mx=7/view.z;if(ld>mx){dx*=mx/ld;dy*=mx/ld}const qx=lx+dx,qy=ly+dy;lctx.lineTo(qx,qy);if(qx<x0)x0=qx;if(qx>x1)x1=qx;if(qy<y0)y0=qy;if(qy>y1)y1=qy}}
 lctx.stroke();const m=w/2+1/view.z;
 predBox=[Math.max(0,Math.floor((x0-m)*k+dpr*view.x)-2),Math.max(0,Math.floor((y0-m)*k+dpr*view.y)-2),Math.ceil((x1+m)*k+dpr*view.x)+2,Math.ceil((y1+m)*k+dpr*view.y)+2]}
function feed(e){if(!cur)return;
const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];
  for(const ev of (evs.length?evs:[e])){if(ev.timeStamp&&ev.timeStamp<=rawT)continue;rawT=ev.timeStamp||rawT;const[x,y]=tw(ev.clientX,ev.clientY),p=cur.p,n=p.length;
   {if(cur.rx!==undefined&&Math.hypot(x-cur.rx,y-cur.ry)*view.z>450)continue;cur.rx=x;cur.ry=y;let q=[x,y];if(!cur.k){if(cur.fx===undefined){cur.fx=p[n-2];cur.fy=p[n-1]}const a=ev.pointerType==='pen'?1:Math.min(.94,.68+Math.hypot(x-cur.fx,y-cur.fy)*view.z/28);cur.fx+=(x-cur.fx)*a;cur.fy+=(y-cur.fy)*a;q=[cur.fx,cur.fy]}if(Math.hypot(q[0]-p[n-2],q[1]-p[n-1])*view.z>=(cur.k?.35:cur.fl?.7:1)){p.push(q[0],q[1])}}}
  incOn?incDraw():drawLive()
 drawPred(e)}
cv.addEventListener('pointermove',e=>{
 if(!ptrs.has(e.pointerId))return;
 if(e.pointerType==='touch'&&(penSeen||penMode)&&(palmish(e)||penDown)){ptrs.delete(e.pointerId);gest=null;panning=false;return}ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY,t:e.pointerType});
 if(ptrs.size===2&&gest){const n=gm();zoomAt(gest.x,gest.y,n.d/gest.d);view.x+=n.x-gest.x;view.y+=n.y-gest.y;gest=n;quick();return}
 if(ptrs.size!==1)return;
 if(panning){view.x+=e.clientX-lastP.x;view.y+=e.clientY-lastP.y;lastP={x:e.clientX,y:e.clientY};quick();return}
 if(erasing){erase(e);return}
 if(selG){selMove(e);return}
 if(lz&&lz.pid===e.pointerId){lzMove(e);return}
 if(cur&&cur.sh){const[x,y]=tw(e.clientX,e.clientY);shapePts.live=1;try{cur.p=shapePts(shape,cur.sh,[x,y],e.shiftKey)}finally{shapePts.live=0}tipShape(e);{const i=shapePts.info;if(i&&i.l!==undefined&&!shape.includes('|'))cur.ro=Math.atan2(i.dy,i.dx)*180/Math.PI}if(cur.p.br)cur.br=cur.p.br;if(shape.includes('|')&&shapePts.last)cur.cn={v:shape,a:cur.sh.slice(),b:shapePts.last.slice(),c:null,w:cnW0(),hm:cnH0()};cur.m=1;drawLive();return}
 if(cur){feed(e)}
});
function up(e){
 if(e.pointerType==='touch'&&!ptrs.has(e.pointerId))return;
 clearPred();
 if(e.pointerType==='pen'){penDown=false;penUp=Date.now()}ptrs.delete(e.pointerId);if(ptrs.size<2)gest=null;
 if(tapLk&&tapLk.pid===e.pointerId){const t=tapLk;tapLk=null;if(ptrs.size===0&&e.type==='pointerup'&&Math.hypot(e.clientX-t.x,e.clientY-t.y)<10)openLink(t.s.url)}
 if(lz&&lz.pid===e.pointerId)lzEnd();
 if(fillPend&&fillPend.pid===e.pointerId){const f=fillPend;fillPend=null;if(ptrs.size===0&&Math.hypot(e.clientX-f.x,e.clientY-f.y)<14)bucket(f.x,f.y)}
 if(textPend&&textPend.pid===e.pointerId){const f=textPend;textPend=null;if(ptrs.size===0&&e.type==='pointerup'&&Math.hypot(e.clientX-f.x,e.clientY-f.y)<14)textTap(f.x,f.y)}
 if(ptrs.size===0){
  if(cur&&cur.sh&&!cur.m)cur=null;if(cur){if(cur.rx!==undefined&&!cur.k){const _p=cur.p,_n=_p.length;if(_n>=2&&Math.hypot(cur.rx-_p[_n-2],cur.ry-_p[_n-1])*view.z>.3)_p.push(cur.rx,cur.ry);}delete cur.fx;delete cur.fy;delete cur.rx;delete cur.ry;if(cur.dash&&!cur.k&&cur.p.length<4)delete cur.dash;pushU();delete cur.sh;delete cur.m;cur.p=cur.p.map(v=>Math.round(v*1e4)/1e4);strokes.push(cur);const st=cur;cur=null;if(incOn){incFinish(st);incOn=false;try{const b=bb(st),z=view.z,m=3+(st.cap==='sq'?st.w*z*.75:0);drawPart(b.x0*z+view.x-m,b.y0*z+view.y-m,b.x1*z+view.x+m,b.y1*z+view.y+m)}catch(e){}}else if(st.hl||view.z>3||view.z<.05)draw();else addInc(st)}
  panning=false;if(erasing){erasing=false;ersPos=null;ersRect=null;try{pruneEr()}catch(e){}draw()}erasing=false;lastE=null;if(lz)lzEnd();if(selG)selEnd();cv.classList.remove('grabbing');save()}
}
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('pointerrawupdate',e=>{try{if(erasing&&ptrs.size===1&&ptrs.has(e.pointerId)&&!panning){erase(e);return}if(cur&&!cur.sh&&ptrs.size===1&&ptrs.has(e.pointerId)&&!panning&&!erasing&&!selG&&!lz)feed(e)}catch(_){}});
cv.addEventListener('wheel',e=>{e.preventDefault();if(lock)return;
 if(e.ctrlKey||e.metaKey)zoomAt(e.clientX,e.clientY,Math.exp(-e.deltaY*.01));else{view.x-=e.deltaX;view.y-=e.deltaY}
 quick();clearTimeout(up.t);up.t=setTimeout(save,400)},{passive:false});
addEventListener('keydown',e=>{
 if(sel.length&&(e.key==='Delete'||e.key==='Backspace')&&e.target===document.body){e.preventDefault();delSel()}
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='d'&&e.target===document.body){e.preventDefault();dupSel()}
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='a'&&e.target===document.body){e.preventDefault();sel=strokes.slice();setTool('select');draw()}
 if(e.code==='Space'&&e.target===document.body){e.preventDefault();space=true;cv.classList.add('hand')}
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'&&e.target===document.body){e.preventDefault();e.shiftKey?doRedo():doUndo()}
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='y'&&e.target===document.body){e.preventDefault();doRedo()}
});
addEventListener('keyup',e=>{if(e.code==='Space'&&space){space=false;setTool(tool)}});
addEventListener('resize',resize);
$('t-hand').onclick=()=>setTool('hand');
$('del').onclick=delSel;function lkSync(){const q=$('lkq');if(!q)return;q.setAttribute('aria-pressed',lock);q.innerHTML='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/>'+(lock?'<path d="M8 11V8a4 4 0 0 1 8 0v3"/>':'<path d="M8 11V8a4 4 0 0 1 7.5-1.6"/>')+'</svg>'}
$('lk').onclick=()=>{lock=!lock;$('lk').setAttribute('aria-pressed',lock);lkSync();toast(lock?'Lienzo fijo':'Lienzo libre')};$('lkq').onclick=()=>$('lk').onclick();lkSync();
$('fi').onchange=e=>{addImageFile(e.target.files[0]);e.target.value=''};
addEventListener('paste',e=>{const t=e.target;if(t&&/^(INPUT|TEXTAREA)$/.test(t.tagName))return;const it=[...(e.clipboardData&&e.clipboardData.items||[])].find(i=>i.type.startsWith('image/'));
 if(it){e.preventDefault();addImageFile(it.getAsFile());return}
 e.preventDefault();if(clip.length)pasteClip();else{const tx=e.clipboardData&&e.clipboardData.getData('text');if(tx&&tx.trim()){const _t=tx.trim();if(/^https?:\/\/\S+$/i.test(_t)){addLink(_t,'');return}putText(_t.slice(0,2000),txSz)}}});
addEventListener('dragover',e=>e.preventDefault());addEventListener('drop',e=>{e.preventDefault();addImageFile(e.dataTransfer.files[0])});
addEventListener('pointerdown',e=>{if(!e.target.closest('#pop,#tb'))closePop()});
$('pm').onclick=()=>{penMode=!penMode;$('pm').setAttribute('aria-pressed',penMode)};
$('dk').onclick=()=>{if(!prefGet('lienzo-ui'))prefSet('lienzo-ui',uiD()?'d':'l');dark=!dark;prefSet('lienzo-tema',dark?'d':'l');$('dk').setAttribute('aria-pressed',dark);refreshSw();draw();save()};
function setBg(m){bgMode=bgMode===m?'none':m;showDots=bgMode!=='none';try{localStorage.setItem('lienzo-bg',bgMode);localStorage.setItem('lienzo-dots',showDots?'1':'0')}catch(e){}$('dts').setAttribute('aria-pressed',bgMode==='dots');$('grd').setAttribute('aria-pressed',bgMode==='grid');draw();toast(bgMode==='dots'?'Hoja punteada':bgMode==='grid'?'Hoja cuadriculada':'Hoja lisa')}$('dts').setAttribute('aria-pressed',bgMode==='dots');$('grd').setAttribute('aria-pressed',bgMode==='grid');$('dts').onclick=()=>setBg('dots');$('grd').onclick=()=>setBg('grid');
COLORS.forEach(c=>{const b=document.createElement('button');b.className='sw';b.style.background=c;b.dataset.c=c;b.setAttribute('aria-label','Color '+c);b.setAttribute('aria-pressed',c===color);
 b.onclick=()=>{if(TE){teColor(c);return}color=c;if(tool==='eraser'||(tool==='hand'||tool==='view'))setTool('pen');if(sel.length){prep();sel.forEach(s=>paintC(s,c));draw();save()}pressSw()};$('tcols').appendChild(b)});
let szSnap=false;$('sz').oninput=e=>{size=+e.target.value;updThk();$('szv').textContent=size.toFixed(1).replace('.0','')+' mm';if(sel.length){if(!szSnap){prep();szSnap=true}sel.forEach(s=>{if(!s.img){s.w=curW(s);if(s.cn){s.cn={...s.cn};cnRegen(s)}}});draw()}};$('sz').onchange=()=>{szSnap=false;save()};
$('fit').onclick=fit;
$('zi').onclick=()=>zoomBtn(1.5);$('zo').onclick=()=>zoomBtn(1/1.5);
$('cl').onclick=()=>{const b=$('cl');if(!strokes.length)return;
 if(clearT){clearTimeout(clearT);clearT=0;b.textContent='🧹';pushU();strokes=[];sel=[];draw();save();return}
 b.textContent='✔';toast('Toca otra vez para limpiar el lienzo');clearT=setTimeout(()=>{clearT=0;b.textContent='🧹'},3000)};
function rgb(h){return[1,3,5].map(i=>(parseInt(h.substr(i,2),16)/255).toFixed(3)).join(' ')}
function viewer(w,h,x0,y0){const g=document.getElementById('g');let z,x,y;
 function ap(){g.setAttribute('transform','translate('+x+' '+y+') scale('+z+')')}
 function fit(){z=Math.min(innerWidth/w,innerHeight/h);x=(innerWidth-w*z)/2-x0*z;y=(innerHeight-h*z)/2-y0*z;ap()}
 function zoom(px,py,k){const nz=Math.min(200,Math.max(.01,z*k));k=nz/z;x=px-(px-x)*k;y=py-(py-y)*k;z=nz;ap()}
 addEventListener('wheel',e=>{e.preventDefault();zoom(e.clientX,e.clientY,Math.exp(-e.deltaY*(e.ctrlKey?.01:.002)))},{passive:false});
 const P=new Map();let d0=0;
 addEventListener('pointerdown',e=>{P.set(e.pointerId,[e.clientX,e.clientY]);d0=0});
 addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;const o=P.get(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);
  if(P.size===1){x+=e.clientX-o[0];y+=e.clientY-o[1];ap()}
  else if(P.size===2){const a=[...P.values()],d=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]);if(d0)zoom((a[0][0]+a[1][0])/2,(a[0][1]+a[1][1])/2,d/d0);d0=d}});
 const end=e=>{P.delete(e.pointerId);d0=0};addEventListener('pointerup',end);addEventListener('pointercancel',end);
 addEventListener('dblclick',fit);addEventListener('resize',fit);fit()}
function buildHtml(){
 const b=bbox(),m=40,x0=b.x0-m,y0=b.y0-m,w=b.x1-b.x0+2*m,h=b.y1-b.y0+2*m,bg=dark?'#20242B':'#FAFAF7',r=n=>Math.round(n*100)/100;let d='';
 for(const s of [...strokes.filter(s=>s.img&&!s.fill),...strokes.filter(s=>s.fill)]){const p=s.p,a=(p[2]-p[0])/s.iw,bb=(p[3]-p[1])/s.iw,c=(p[6]-p[0])/s.ih,dd=(p[7]-p[1])/s.ih;const lkU=(s.lk&&/^(https?:|mailto:)/i.test(s.url||''))?s.url.replace(/&/g,'&amp;').replace(/"/g,'&quot;'):'';if(lkU)d+='<a href="'+lkU+'" target="_blank" rel="noopener">';d+='<image width="'+s.iw+'" height="'+s.ih+'" href="'+(s.fill?tintURL(s):s.src)+'" transform="matrix('+[a,bb,c,dd,p[0],p[1]].join(' ')+')"/>\n';if(lkU)d+='</a>\n'}
 const ES=expS();for(const s of [...ES.filter(s=>!s.img&&s.hl),...ES.filter(s=>!s.img&&!s.hl)]){const p=s.p;let q='M'+r(p[0])+' '+r(p[1]);
  if(p.length<4)q+='L'+r(p[0]+.01)+' '+r(p[1]);
  else if(s.k){const br=new Set(s.br);for(let i=2;i<p.length;i+=2)q+=(br.has(i/2)?'ZM':'L')+r(p[i])+' '+r(p[i+1])}
  else{for(let i=2;i<p.length-2;i+=2)q+='Q'+r(p[i])+' '+r(p[i+1])+' '+r((p[i]+p[i+2])/2)+' '+r((p[i+1]+p[i+3])/2);q+='L'+r(p[p.length-2])+' '+r(p[p.length-1])}
  let fu=col(s.c);if(s.fd){const id='fd'+(++fdN);d+='<linearGradient id="'+id+'" gradientUnits="userSpaceOnUse" x1="'+p[0]+'" y1="'+p[1]+'" x2="'+p[2]+'" y2="'+p[3]+'"><stop offset="0" stop-color="'+fu+'" stop-opacity="0"/><stop offset="1" stop-color="'+fu+'"/></linearGradient>';fu='url(#'+id+')'}
  d+='<path d="'+q+'"'+(s.f?' style="fill:'+fu+';stroke:none"':' stroke="'+col(s.c)+'" stroke-width="'+s.w+'"'+(s.hl?' stroke-opacity=".35"':(s.o>0&&s.o<1?' stroke-opacity="'+(Math.round(s.o*1000)/1000)+'"':''))+(s.dash?' stroke-dasharray="'+(s.w*3)+' '+(s.w*2.5)+'"':'')+(s.dash||s.cap==='sq'?' style="stroke-linecap:'+(s.cap==='sq'?'square':'butt')+'"':''))+'/>\n'}
 for(const s of strokes){if(!s.lb)continue;const{c,r:q}=lbImg(s,col(s.c));if(!q.side)d+='<rect x="'+q.x0+'" y="'+q.y0+'" width="'+q.w+'" height="'+q.h+'" fill="'+bg+'"/>';d+='<image x="'+q.x0+'" y="'+q.y0+'" width="'+q.w+'" height="'+q.h+'" href="'+c.toDataURL('image/png')+'"/>\n'}
 return '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>InfiNote</title><style>html,body{margin:0;height:100%;overflow:hidden;background:'+bg+';touch-action:none}svg{width:100%;height:100%;display:block}path{fill:none;stroke-linecap:round;stroke-linejoin:round}</style></head><body><svg xmlns="http://www.w3.org/2000/svg"><g id="g">'+d+'</g></svg><script>('+viewer.toString()+')('+[w,h,x0,y0].map(r).join(',')+')<\/script></body></html>'}
let dlBlob=null,dlName='';
/* ===== Modo app Android (Capacitor): guardar/compartir archivos, abrir enlaces, botón atrás ===== */
const NATIVE=!!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform());
const capP=n=>{try{return (Capacitor.Plugins&&Capacitor.Plugins[n])||Capacitor.registerPlugin(n)}catch(e){return null}};
function blobB64(b){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(',')[1]||'');r.onerror=()=>rej(r.error);r.readAsDataURL(b)})}
$('dl1').innerHTML=svgI('zbk',18)+'<span>Descargar</span>';
$('dl1').onclick=async()=>{if(!dlBlob)return;try{if(isNat()||WV){if(await nativeSave2(dlBlob,dlName,false)){$('dlg').hidden=true;return}}
 const u=URL.createObjectURL(dlBlob),a=document.createElement('a');a.href=u;a.download=dlName;a.rel='noopener';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);$('dlg').hidden=true;toast('Descarga iniciada')}catch(e){toast('No se pudo descargar el archivo')}};
$('dl2').onclick=()=>{const rd=new FileReader();rd.onload=()=>{const a=document.createElement('a');a.href=rd.result;a.download=dlName;document.body.appendChild(a);a.click();a.remove()};rd.readAsDataURL(dlBlob)};
$('dl3').onclick=async()=>{try{const f=new File([dlBlob],dlName,{type:dlBlob.type});if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],title:dlName});else toast('Este navegador no permite compartir archivos. Prueba otra opción')}catch(e){if(!e||e.name!=='AbortError')toast('No se pudo compartir')}};
$('dl4').onclick=()=>{const w=window.open(URL.createObjectURL(dlBlob),'_blank');if(!w)toast('Permite las ventanas emergentes para abrirlo')};
$('dl5').onclick=()=>{$('dlg').hidden=true};
try{localStorage.setItem('lienzo-tema',dark?'d':'l')}catch(e){}
$('dk').setAttribute('aria-pressed',dark);refreshSw();resize();
/* copia segura del tema elegido: si el teléfono no llega a guardar localStorage al cerrar la app, se recupera de aquí */
$('dk').addEventListener('click',()=>{idbPut('tema',dark?'d':'l')});
idbGet('tema').then(t=>{if(!t||PREF['lienzo-tema']!=null)return;PREF['lienzo-tema']=t;try{localStorage.setItem('lienzo-tema',t)}catch(e){}if((t==='d')!==dark){dark=t==='d';$('dk').setAttribute('aria-pressed',dark);refreshSw();draw()}});
try{initUI()}catch(e){console.error(e)}
try{initUI2()}catch(e){console.error(e)}
init();
/* ===== Enlaces y recorte de imágenes ===== */
let tapLk=null,CR=null,cdrag=null,BG=null,MG=null;
const newImgId=()=>'i'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
function safeUrl(u){try{const p=new URL(u);return ['http:','https:','mailto:','tel:','sms:','geo:','whatsapp:','tg:','market:','intent:','file:','content:','data:'].includes(p.protocol)}catch(e){return false}}
function openLink(u){if(!u||!safeUrl(u)){toast('Enlace no válido');return}
 if(NATIVE&&/^https?:/i.test(u)){const B=capP('Browser');if(B){B.open({url:u}).catch(()=>{});return}}
 try{const a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener noreferrer';document.body.appendChild(a);a.click();a.remove()}catch(e){try{window.open(u,'_blank')}catch(_){}}}
function normUrl(t){t=(t||'').trim();if(!t)return null;
 if(/^[a-z][a-z0-9+.-]*:/i.test(t)&&!/^[^\s/:]+:\d+(\/|$)/.test(t)){if(!/^(https?:|mailto:|tel:|sms:|geo:|whatsapp:|tg:|market:|intent:|file:|content:|data:text\/html)/i.test(t))return null;try{new URL(t);return t}catch(e){return null}}
 if(/^[^\s/]+\.[^\s/.]{2,}([/?#]\S*)?$/.test(t)){try{new URL('https://'+t);return 'https://'+t}catch(e){return null}}
 return 'https://www.google.com/search?q='+encodeURIComponent(t)}
function rrect(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function fitText(g,t,mw){if(g.measureText(t).width<=mw)return t;while(t.length>1&&g.measureText(t+'…').width>mw)t=t.slice(0,-1);return t+'…'}
const LK_FF='system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
const LK_PAL=[['#2563eb','#1d4ed8'],['#7c3aed','#5b21b6'],['#0891b2','#0e7490'],['#059669','#047857'],['#d97706','#b45309'],['#db2777','#9d174d'],['#4f46e5','#3730a3'],['#475569','#1e293b']];
const LK_BR=[
 [/(^|\.)(youtube\.com|youtu\.be|youtube-nocookie\.com)$/,'YouTube','Video','#ff3b3b','#b3001f','play'],
 [/(^|\.)notion\.(so|site)$/,'Notion','Página','#3b3b3b','#0a0a0a','N'],
 [/(^|\.)(github\.com|github\.io|gitlab\.com)$/,'GitHub','Código','#3b434d','#0d1117','code'],
 [/(^|\.)wikipedia\.org$/,'Wikipedia','Enciclopedia','#5b6472','#1f2937','W'],
 [/(^|\.)(pubmed\.ncbi\.nlm\.nih\.gov|ncbi\.nlm\.nih\.gov)$/,'PubMed','Artículo científico','#2f6fb5','#1e4e8c','book'],
 [/(^|\.)scielo\.[a-z.]+$/,'SciELO','Artículo científico','#c2410c','#7c2d12','book'],
 [/(^|\.)(sciencedirect|springer|nature|thelancet|nejm|jamanetwork|bmj|cochranelibrary|elsevier|wiley|ahajournals|frontiersin|plos|mdpi|researchgate|semanticscholar|scholar\.google)\.[a-z.]+$/,'','Artículo científico','#0f766e','#115e59','book'],
 [/(^|\.)(uptodate|medscape|msdmanuals|mayoclinic|medlineplus|clevelandclinic|who|paho|cdc|nih|fda)\.[a-z.]+$/,'','Referencia médica','#0e8aa8','#164e63','plus'],
 [/(^|\.)instagram\.com$/,'Instagram','Publicación','#e1306c','#833ab4','I'],
 [/(^|\.)(facebook\.com|fb\.com|fb\.watch)$/,'Facebook','Publicación','#2f86ff','#0b4fb3','f'],
 [/(^|\.)(x\.com|twitter\.com)$/,'X','Publicación','#3a3f47','#000000','X'],
 [/(^|\.)tiktok\.com$/,'TikTok','Video','#1b1b1f','#fe2c55','play'],
 [/(^|\.)linkedin\.com$/,'LinkedIn','Perfil o publicación','#0a66c2','#084a8f','in'],
 [/(^|\.)reddit\.com$/,'Reddit','Comunidad','#ff5a1f','#c23500','R'],
 [/(^|\.)(t\.me|telegram\.org)$/,'Telegram','Chat','#2aabee','#1573a3','chat'],
 [/(^|\.)(wa\.me|whatsapp\.com)$/,'WhatsApp','Chat','#25d366','#128c4a','chat'],
 [/(^|\.)spotify\.com$/,'Spotify','Audio','#1ed760','#117a37','play'],
 [/(^|\.)zoom\.us$/,'Zoom','Reunión','#2d8cff','#1a5fc4','play'],
 [/(^|\.)meet\.google\.com$/,'Google Meet','Reunión','#00a58e','#00695c','play'],
 [/(^|\.)teams\.(microsoft|live)\.com$/,'Microsoft Teams','Reunión','#6264d6','#464775','play'],
 [/(^|\.)canva\.com$/,'Canva','Diseño','#8b3dff','#00c4cc','C'],
 [/(^|\.)figma\.com$/,'Figma','Diseño','#a259ff','#0acf83','F'],
 [/(^|\.)(chatgpt\.com|openai\.com)$/,'ChatGPT','Asistente IA','#10a37f','#0b6e56','chat'],
 [/(^|\.)(claude\.ai|anthropic\.com)$/,'Claude','Asistente IA','#e0825f','#b4532f','chat'],
 [/(^|\.)dropbox\.com$/,'Dropbox','Archivo','#1a73ff','#003fa8','folder'],
 [/(^|\.)mega\.(nz|io)$/,'MEGA','Archivo','#e0383f','#9f1a20','folder'],
 [/(^|\.)(onedrive\.live\.com|1drv\.ms|sharepoint\.com)$/,'Microsoft OneDrive','Archivo','#2b8ae0','#004e8c','folder'],
 [/(^|\.)(medium\.com|substack\.com)$/,'','Artículo','#2b2b2b','#000000','M'],
 [/(^|\.)amazon\.[a-z.]+$/,'Amazon','Producto','#ffa31a','#c46f00','A'],
 [/(^|\.)mercadolibre\.[a-z.]+$/,'Mercado Libre','Producto','#f5c400','#c79a00','M'],
 [/(^|\.)(coursera\.org|udemy\.com|edx\.org|khanacademy\.org|osmosis\.org)$/,'','Curso','#2563eb','#1e3a8a','book'],
 [/(^|\.)ankiweb\.net$/,'AnkiWeb','Tarjetas','#3b82f6','#1d4ed8','A'],
 [/(^|\.)(maps\.app\.goo\.gl|goo\.gl)$/,'Google Maps','Mapa','#ef4b3c','#b3261e','pin'],
 [/(^|\.)forms\.gle$/,'Google Forms','Formulario','#8a5cc7','#4c2c85','doc']
];
const LK_NM={uptodate:'UpToDate',medscape:'Medscape',who:'OMS',paho:'OPS',nih:'NIH',cdc:'CDC',fda:'FDA',sciencedirect:'ScienceDirect',springer:'Springer',nature:'Nature',thelancet:'The Lancet',nejm:'NEJM',jamanetwork:'JAMA Network',bmj:'BMJ',cochranelibrary:'Cochrane Library',elsevier:'Elsevier',researchgate:'ResearchGate',mdpi:'MDPI',plos:'PLOS',medium:'Medium',substack:'Substack',coursera:'Coursera',udemy:'Udemy',edx:'edX',khanacademy:'Khan Academy',osmosis:'Osmosis',msdmanuals:'Manual MSD',mayoclinic:'Mayo Clinic',medlineplus:'MedlinePlus',clevelandclinic:'Cleveland Clinic',frontiersin:'Frontiers',wiley:'Wiley',semanticscholar:'Semantic Scholar',ahajournals:'AHA Journals'};
const lkCap=s=>s?s.charAt(0).toUpperCase()+s.slice(1):s;
function lkSeg(p){let s=(p||'').split('/').filter(Boolean).pop()||'';try{s=decodeURIComponent(s)}catch(e){}s=s.replace(/\.[a-z0-9]{2,5}$/i,'').replace(/[-_+]+/g,' ').trim();if(s.length<3||/^[\d\s]+$/.test(s)||/^[a-f0-9]{14,}$/i.test(s)||/^[\w-]{18,}$/.test(s)&&!/\s/.test(s)&&/\d/.test(s))return'';return lkCap(s)}
function lkYtId(u){const h=u.hostname.replace(/^www\./,''),seg=u.pathname.split('/').filter(Boolean);if(h==='youtu.be')return seg[0]||'';const v=u.searchParams.get('v');if(v)return v;if(['shorts','embed','live','v'].includes(seg[0]))return seg[1]||'';return''}
function linkInfo(url){
 let u=null;try{u=new URL(url)}catch(e){}
 const pr=u?u.protocol:'',h=u?u.hostname.replace(/^www\./,'').toLowerCase():'',path=u?u.pathname:'';
 const B=(n,cat,c1,c2,g,t,d)=>({n,cat,c1,c2,g,t:t||'',d:d||'',h});
 if(pr==='mailto:')return B('Correo','Mensaje','#14907f','#115e59','mail',url.slice(7).split('?')[0],'Abrir en tu app de correo');
 if(pr==='tel:')return B('Llamada','Teléfono','#0c82bf','#075985','phone',url.slice(4),'Llamar desde tu teléfono');
 if(pr==='sms:')return B('Mensaje','Teléfono','#0c82bf','#075985','phone',url.slice(4).split('?')[0],'Enviar un mensaje de texto');
 if(pr==='geo:')return B('Ubicación','Mapa','#ef4b3c','#b3261e','pin','Ubicación',url.slice(4));
 if(!u||!/^https?:$/.test(pr))return B('Enlace','Vínculo','#5b6472','#1f2937','globe','',url.slice(0,80));
 const full=h+(path&&path!=='/'?path:'');
 const is=(...a)=>a.some(x=>h===x||h.endsWith('.'+x));
 if(is('meet.google.com'))return B('Google Meet','Reunión','#00a58e','#00695c','play','Reunión de Google Meet',full);
 if(is('docs.google.com')){
  if(/^\/document/.test(path))return B('Google Docs','Documento','#4b8bf5','#2a5db0','doc','Documento de Google',full);
  if(/^\/spreadsheets/.test(path))return B('Google Sheets','Hoja de cálculo','#18b066','#0a6c3d','sheet','Hoja de cálculo de Google',full);
  if(/^\/presentation/.test(path))return B('Google Slides','Presentación','#f6bd1a','#c28a00','slides','Presentación de Google',full);
  if(/^\/forms/.test(path))return B('Google Forms','Formulario','#8a5cc7','#4c2c85','doc','Formulario de Google',full);
  return B('Google Docs','Documento','#4b8bf5','#2a5db0','doc','Documento de Google',full)}
 if(is('drive.google.com')){const f=/\/folders\//.test(path);return B('Google Drive',f?'Carpeta':'Archivo','#3dbb5f','#1b7a3d',f?'folder':'doc',f?'Carpeta de Google Drive':'Archivo de Google Drive',full)}
 if(is('google.com')||/(^|\.)google\.[a-z.]+$/.test(h)){
  if(/^\/maps/.test(path))return B('Google Maps','Mapa','#ef4b3c','#b3261e','pin',u.searchParams.get('q')||lkSeg(path.replace(/\/place\//,'/')),full);
  const q=u.searchParams.get('q');if(/^\/search/.test(path)&&q)return B('Google','Búsqueda','#4b8bf5','#2a5db0','search',q,full);
  return B('Google','Sitio web','#4b8bf5','#2a5db0','G','',full)}
 for(const r of LK_BR){if(r[0].test(h)){
  let t='';
  if(r[1]==='Wikipedia')t=lkSeg(path);
  else if(r[1]==='GitHub'){const sg=path.split('/').filter(Boolean);t=sg.slice(0,2).join('/')}
  else if(r[1]==='YouTube')t=u.pathname.indexOf('/@')===0?decodeURIComponent(path.slice(1)):(/playlist/.test(path)?'Lista de reproducción':'Video de YouTube');
  else t=lkSeg(path);
  const sld=h.split('.').slice(-2,-1)[0]||h,nm=r[1]||LK_NM[sld]||lkCap(sld);
  if(!t)t=r[2]+' en '+nm;
  return B(nm,r[2],r[3],r[4],r[5],t,full)}}
 let hs=0;for(let i=0;i<h.length;i++)hs=(hs*31+h.charCodeAt(i))>>>0;const pl=LK_PAL[hs%LK_PAL.length];
 const t=lkSeg(path);
 return B(h,'Sitio web',pl[0],pl[1],'globe',t||h,full)}
function lkGlyph(g,k,cx,cy,r,fg){g.save();g.translate(cx,cy);g.fillStyle=fg;g.strokeStyle=fg;g.lineWidth=Math.max(1.5,r*.1);g.lineCap='round';g.lineJoin='round';
 switch(k){
 case'play':g.beginPath();g.moveTo(-r*.26,-r*.4);g.lineTo(-r*.26,r*.4);g.lineTo(r*.44,0);g.closePath();g.fill();break;
 case'doc':rrect(g,-r*.36,-r*.5,r*.72,r,r*.1);g.stroke();for(let i=0;i<3;i++){g.beginPath();g.moveTo(-r*.18,-r*.2+i*r*.2);g.lineTo(r*.18,-r*.2+i*r*.2);g.stroke()}break;
 case'sheet':rrect(g,-r*.4,-r*.46,r*.8,r*.92,r*.1);g.stroke();g.beginPath();g.moveTo(-r*.4,-r*.08);g.lineTo(r*.4,-r*.08);g.moveTo(-r*.4,r*.24);g.lineTo(r*.4,r*.24);g.moveTo(0,-r*.46);g.lineTo(0,r*.46);g.stroke();break;
 case'slides':rrect(g,-r*.5,-r*.36,r,r*.72,r*.1);g.stroke();g.beginPath();g.moveTo(-r*.1,-r*.14);g.lineTo(-r*.1,r*.14);g.lineTo(r*.14,0);g.closePath();g.fill();break;
 case'folder':g.beginPath();g.moveTo(-r*.5,-r*.3);g.lineTo(-r*.5,r*.38);g.lineTo(r*.5,r*.38);g.lineTo(r*.5,-r*.2);g.lineTo(0,-r*.2);g.lineTo(-r*.12,-r*.34);g.lineTo(-r*.4,-r*.34);g.closePath();g.stroke();break;
 case'mail':rrect(g,-r*.5,-r*.34,r,r*.68,r*.1);g.stroke();g.beginPath();g.moveTo(-r*.5,-r*.26);g.lineTo(0,r*.1);g.lineTo(r*.5,-r*.26);g.stroke();break;
 case'phone':rrect(g,-r*.25,-r*.5,r*.5,r,r*.1);g.stroke();g.beginPath();g.moveTo(-r*.08,r*.36);g.lineTo(r*.08,r*.36);g.stroke();break;
 case'globe':g.beginPath();g.arc(0,0,r*.5,0,7);g.stroke();g.beginPath();g.ellipse(0,0,r*.22,r*.5,0,0,7);g.stroke();g.beginPath();g.moveTo(-r*.5,0);g.lineTo(r*.5,0);g.stroke();break;
 case'pin':g.beginPath();g.arc(0,-r*.12,r*.3,Math.PI*.82,Math.PI*.18);g.lineTo(0,r*.52);g.closePath();g.stroke();g.beginPath();g.arc(0,-r*.12,r*.1,0,7);g.fill();break;
 case'book':g.beginPath();g.moveTo(0,-r*.32);g.quadraticCurveTo(-r*.28,-r*.46,-r*.52,-r*.36);g.lineTo(-r*.52,r*.4);g.quadraticCurveTo(-r*.28,r*.3,0,r*.46);g.quadraticCurveTo(r*.28,r*.3,r*.52,r*.4);g.lineTo(r*.52,-r*.36);g.quadraticCurveTo(r*.28,-r*.46,0,-r*.32);g.moveTo(0,-r*.32);g.lineTo(0,r*.46);g.stroke();break;
 case'code':g.beginPath();g.moveTo(-r*.18,-r*.3);g.lineTo(-r*.48,0);g.lineTo(-r*.18,r*.3);g.moveTo(r*.18,-r*.3);g.lineTo(r*.48,0);g.lineTo(r*.18,r*.3);g.moveTo(r*.08,-r*.4);g.lineTo(-r*.08,r*.4);g.stroke();break;
 case'chat':rrect(g,-r*.5,-r*.4,r,r*.62,r*.18);g.stroke();g.beginPath();g.moveTo(-r*.2,r*.22);g.lineTo(-r*.3,r*.5);g.lineTo(r*.04,r*.22);g.stroke();break;
 case'search':g.beginPath();g.arc(-r*.1,-r*.1,r*.32,0,7);g.stroke();g.beginPath();g.moveTo(r*.14,r*.14);g.lineTo(r*.46,r*.46);g.stroke();break;
 case'plus':g.beginPath();g.moveTo(0,-r*.42);g.lineTo(0,r*.42);g.moveTo(-r*.42,0);g.lineTo(r*.42,0);g.lineWidth=r*.2;g.stroke();break;
 default:g.font='700 '+Math.round(r*1.05)+'px '+LK_FF;g.textAlign='center';g.textBaseline='middle';g.fillText(k,0,r*.04)}
 g.restore()}
function wrapT(g,t,mw,max){
 const w=String(t).split(' ').filter(Boolean),L=[];let cur='';
 for(let i=0;i<w.length&&L.length<max;i++){let tok=w[i];const test=cur?cur+' '+tok:tok;
  if(g.measureText(test).width<=mw){cur=test;continue}
  if(cur){L.push(cur);cur='';if(L.length>=max)break}
  while(g.measureText(tok).width>mw&&tok.length>1&&L.length<max-1){let n=tok.length;while(n>1&&g.measureText(tok.slice(0,n)).width>mw)n--;L.push(tok.slice(0,n));tok=tok.slice(n)}
  cur=tok}
 if(cur&&L.length<max)L.push(cur);
 if(L.join('').replace(/\s/g,'').length<String(t).replace(/\s/g,'').length&&L.length){const i=L.length-1;L[i]=fitText(g,L[i]+'…',mw)}
 else if(L.length&&g.measureText(L[L.length-1]).width>mw)L[L.length-1]=fitText(g,L[L.length-1],mw);
 return L}
function mkLinkImg(url,title,ex,_r){
 ex=ex||{};const m=linkInfo(url),S=2,W0=560,H0=176,c=document.createElement('canvas');c.width=W0*S;c.height=H0*S;const g=c.getContext('2d');g.scale(S,S);
 g.save();g.shadowColor='rgba(16,24,40,.20)';g.shadowBlur=14;g.shadowOffsetY=3;rrect(g,10,8,W0-20,H0-22,24);g.fillStyle='#ffffff';g.fill();g.restore();
 rrect(g,10,8,W0-20,H0-22,24);g.lineWidth=1.5;g.strokeStyle='#e2e6ee';g.stroke();
 const hx=22,hy=20,hw=162,hh=130;
 g.save();rrect(g,hx,hy,hw,hh,16);g.clip();
 const gr=g.createLinearGradient(hx,hy,hx+hw,hy+hh);gr.addColorStop(0,m.c1);gr.addColorStop(1,m.c2);g.fillStyle=gr;g.fillRect(hx,hy,hw,hh);
 if(ex.img){const im=ex.img,iw=im.naturalWidth,ih=im.naturalHeight,k=Math.max(hw/iw,hh/ih),sw=hw/k,sh=hh/k;
  g.drawImage(im,(iw-sw)/2,(ih-sh)/2,sw,sh,hx,hy,hw,hh);
  const sd=g.createLinearGradient(0,hy+hh*.55,0,hy+hh);sd.addColorStop(0,'rgba(0,0,0,0)');sd.addColorStop(1,'rgba(0,0,0,.38)');g.fillStyle=sd;g.fillRect(hx,hy,hw,hh);
  if(m.g==='play'){g.fillStyle='rgba(0,0,0,.58)';g.beginPath();g.arc(hx+hw/2,hy+hh/2,27,0,7);g.fill();lkGlyph(g,'play',hx+hw/2,hy+hh/2,42,'#ffffff')}
  else{g.fillStyle='#ffffff';rrect(g,hx+8,hy+hh-38,30,30,9);g.fill();if(ex.fav)g.drawImage(ex.fav,hx+12,hy+hh-34,22,22);else lkGlyph(g,m.g,hx+23,hy+hh-23,22,m.c1)}}
 else{g.fillStyle='rgba(255,255,255,.10)';g.beginPath();g.arc(hx+hw-14,hy+14,72,0,7);g.fill();g.beginPath();g.arc(hx+18,hy+hh+12,56,0,7);g.fill();
  g.fillStyle='rgba(255,255,255,.20)';g.beginPath();g.arc(hx+hw/2,hy+hh/2,44,0,7);g.fill();lkGlyph(g,m.g,hx+hw/2,hy+hh/2,60,'#ffffff')}
 g.restore();
 const x0=204,mw=330;g.textBaseline='alphabetic';g.textAlign='left';
 let sx=x0;
 if(ex.fav){g.save();rrect(g,x0,23,22,22,6);g.clip();g.drawImage(ex.fav,x0,23,22,22);g.restore();sx=x0+30}
 else{g.fillStyle=m.c1;g.beginPath();g.arc(x0+8,34,7,0,7);g.fill();sx=x0+24}
 const site=(ex.site||m.n).replace(/\s+/g,' ').slice(0,40);
 g.font='700 17px '+LK_FF;g.fillStyle=m.c1;const sw1=Math.min(g.measureText(site).width,mw-46-(sx-x0)-80);
 g.fillText(fitText(g,site,mw-46-(sx-x0)-60),sx,40);
 const tw1=g.measureText(fitText(g,site,mw-46-(sx-x0)-60)).width;
 g.font='500 17px '+LK_FF;g.fillStyle='#98a2b3';const cat='·  '+m.cat;if(sx+tw1+10+g.measureText(cat).width<x0+mw-40)g.fillText(cat,sx+tw1+10,40);
 g.fillStyle=m.c1;g.globalAlpha=.13;g.beginPath();g.arc(x0+mw-16,34,16,0,7);g.fill();g.globalAlpha=1;
 g.strokeStyle=m.c1;g.lineWidth=2.2;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(x0+mw-22,40);g.lineTo(x0+mw-10,28);g.moveTo(x0+mw-20,28);g.lineTo(x0+mw-10,28);g.lineTo(x0+mw-10,38);g.stroke();
 const tt=String(title||ex.title||m.t||m.n).replace(/\s+/g,' ').trim();
 g.font='700 28px '+LK_FF;g.fillStyle='#101828';
 const tl=wrapT(g,tt,mw,2);let y=80;for(const l of tl){g.fillText(l,x0,y);y+=34}
 const dd=String(ex.desc||m.d||'').replace(/\s+/g,' ').trim();
 g.font='400 19px '+LK_FF;g.fillStyle='#667085';
 if(dd){const dl=wrapT(g,dd,mw,tl.length>1?1:2);let yy=tl.length>1?142:112;for(const l of dl){g.fillText(l,x0,yy);yy+=25}}
 let out;try{out=c.toDataURL('image/png')}catch(e){if(_r||(!ex.img&&!ex.fav))throw e;return mkLinkImg(url,title,{...ex,img:null,fav:null},1)}
 return{src:out,iw:W0*S,ih:H0*S}}

const LKB=new Set();
const lkLoad=(u,t)=>new Promise(res=>{const im=new Image();im.crossOrigin='anonymous';let d=0;const f=v=>{if(!d){d=1;res(v)}};im.onload=()=>f(im.naturalWidth>1?im:null);im.onerror=()=>f(null);setTimeout(()=>f(null),t||6000);im.src=u});
const lkTmo=(p,t)=>Promise.race([p,new Promise(r=>setTimeout(()=>r(null),t))]);
async function lkGet(u){
 try{
  if(NATIVE){const H=capP('CapacitorHttp');if(H&&H.request){const r=await H.request({url:u,method:'GET',headers:{'Accept':'text/html,application/xhtml+xml;q=0.9,*/*;q=0.8','User-Agent':'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Mobile Safari/537.36'},responseType:'text',connectTimeout:6000,readTimeout:6000});return(r&&r.status>=200&&r.status<400&&typeof r.data==='string')?r.data:null}}
  const r=await fetch(u,{mode:'cors',credentials:'omit'});return r.ok?await r.text():null
 }catch(e){return null}}
function lkParse(html,base){
 const d=new DOMParser().parseFromString(String(html).slice(0,400000),'text/html'),q=k=>{const e=d.querySelector('meta[property="'+k+'"],meta[name="'+k+'"]');return e&&e.getAttribute('content')?e.getAttribute('content').replace(/\s+/g,' ').trim():''};
 let im=q('og:image')||q('twitter:image')||q('twitter:image:src');try{if(im)im=new URL(im,base).href}catch(e){im=''}
 return{title:(q('og:title')||q('twitter:title')||(d.title||'').replace(/\s+/g,' ').trim()).slice(0,140),desc:(q('og:description')||q('twitter:description')||q('description')).slice(0,240),site:q('og:site_name').slice(0,40),im}}
async function lkFetchMeta(url){
 let u;try{u=new URL(url)}catch(e){return null}
 const host=u.hostname.replace(/^www\./,''),ex={title:'',desc:'',site:'',img:null,fav:null},yt=lkYtId(u),T=[];
 if(/(^|\.)(youtube\.com|youtu\.be)$/.test(host)&&yt){
  T.push((async()=>{try{const r=await fetch('https://www.youtube.com/oembed?format=json&url='+encodeURIComponent(url));if(r.ok){const j=await r.json();ex.title=(j.title||'').slice(0,140);ex.desc=j.author_name?'Canal: '+j.author_name:''}}catch(e){}})());
  T.push((async()=>{ex.img=await lkLoad('https://i.ytimg.com/vi/'+encodeURIComponent(yt)+'/mqdefault.jpg')})())}
 else T.push((async()=>{const h=await lkTmo(lkGet(url),7000);if(!h)return;const m=lkParse(h,url);ex.title=m.title;ex.desc=m.desc;ex.site=m.site;if(m.im)ex.img=await lkLoad(m.im)})());
 T.push((async()=>{ex.fav=await lkLoad('https://www.google.com/s2/favicons?sz=64&domain='+encodeURIComponent(host))})());
 await lkTmo(Promise.all(T),9500);
 return(ex.title||ex.desc||ex.img||ex.fav)?ex:null}
function linkApply(n,url,title,ex){
 const old=n.ih/n.iw,k=mkLinkImg(url,title,ex);n.url=url;n.title=title||'';n.src=k.src;n.iw=k.iw;n.ih=k.ih;n.id=newImgId();
 const nr=k.ih/k.iw;if(isFinite(old)&&old>0&&Math.abs(nr-old)>.01&&n.p&&n.p.length>=8){const p=n.p,hx=p[6]-p[0],hy=p[7]-p[1],f=nr/old;n.p=[p[0],p[1],p[2],p[3],p[2]+hx*f,p[3]+hy*f,p[0]+hx*f,p[1]+hy*f]}}
async function linkEnrich(o){
 if(!o||!/^https?:/i.test(o.url||''))return;const url=o.url,id=o.id;if(LKB.has(url))return;LKB.add(url);
 try{const ex=await lkFetchMeta(url);if(!ex)return;
  const cur=strokes.includes(o)?o:strokes.find(s=>s.lk&&s.url===url&&s.id===id);if(!cur||cur.url!==url)return;
  const tu=cur.tu,t=tu?cur.title:(ex.title||cur.title||'');
  linkApply(cur,url,t,ex);cur.tu=tu;cur.pv=1;draw();save()}
 catch(e){console.warn('vista previa',e)}finally{LKB.delete(url)}}

function addLink(url,title){const k=mkLinkImg(url,title),ww=Math.min(340,(W-40)*.9)/view.z,hh=ww*k.ih/k.iw,[cx,cy]=tw(W/2,H/2+40),x0=cx-ww/2,y0=cy-hh/2;
 const o={img:1,lk:1,url,title:title||'',tu:!!title,id:newImgId(),src:k.src,iw:k.iw,ih:k.ih,c:'#000000',w:0,p:[x0,y0,x0+ww,y0,x0+ww,y0+hh,x0,y0+hh]};
 pushU();strokes.push(o);sel=[o];setTool('select');draw();save();toast('Enlace agregado');linkEnrich(o)}
async function editLink(o){const r=await askLink(o);if(!r)return;sel=[o];prep();const n=sel[0];linkApply(n,r.url,r.title);n.tu=!!r.title;draw();save();linkEnrich(n)}
let sbK='',sbW=0,sbH=0,sbXY='',tbH=0;
const tbTop=()=>tbH||(tbH=($('tb')||{}).offsetHeight||56);
function sbMore(v){const b=$('sbar');b.classList.toggle('more',v);$('sb-more').setAttribute('aria-expanded',String(v));sbK=''}
/* ===== Menú de selección: opciones según lo elegido ===== */
const sbSvg=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';
const SBI={edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',less:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M8 11h6"/>',more:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M8 11h6M11 8v6"/>',
 trash:'<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13M10 11v6M14 11v6"/>',dots:'<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.2"/>',crop:'<path d="M7 3v14h14M3 7h14v14"/>',bg:'<path d="M9 4l1.6 4.4L15 10l-4.4 1.6L9 16l-1.6-4.4L3 10l4.4-1.6zM17 14l.9 2.6 2.6.9-2.6.9L17 21l-.9-2.6-2.6-.9 2.6-.9z"/>',
 mg:'<path d="M4 20 15 9M14 4v3M19 9h-3M18.5 4.5 17 6M19.5 14v3M9 4.5v2"/>',open:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4V5a1 1 0 0 1 1-1h10v1"/>',
 cut:'<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M8 8l12 10M8 16 20 6"/>',paste:'<rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9 5V3h6v2M9 11h6M9 15h6"/>',grp:'<rect x="3" y="3" width="11" height="11" rx="1.5"/><rect x="10" y="10" width="11" height="11" rx="1.5"/>',
 ungrp:'<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/>',eq:'<path d="M5 9h14M5 15h14"/>',fill:'<path d="m5 11 7-7 7 7-7 7zM5 11h14M20 16s1.5 2 1.5 3a1.5 1.5 0 0 1-3 0c0-1 1.5-3 1.5-3"/>',tag:'<path d="M3 12V4h8l10 10-8 8z"/><path d="M8 8h.01" stroke-width="3"/>'};
const sbKeep={};
function sbTile(id,icon,label){const e=$(id);let ic=icon;if(ic===''){if(sbKeep[id]===undefined)sbKeep[id]=(e.querySelector('svg')||{}).outerHTML||'';ic=sbKeep[id]}else if(SBI[ic])ic=sbSvg(SBI[ic]);
 e.innerHTML='<span class="sbi">'+ic+'</span><span>'+label+'</span>';e.title=label;e.setAttribute('aria-label',label);return e}
/* ===== Menú de la selección ===== */
const CXI={copy:SBI.copy,cut:SBI.cut,paste:SBI.paste,trash:SBI.trash,edit:SBI.edit,crop:SBI.crop,bg:SBI.bg,mg:SBI.mg,open:SBI.open,grp:SBI.grp,ungrp:SBI.ungrp,eq:SBI.eq,fill:SBI.fill,tag:SBI.tag,less:SBI.less,more:SBI.more,
 dup:'<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M4 15V6a2 2 0 0 1 2-2h9M14 11v6M11 14h6"/>',pos:'<path d="m12 3 9 5-9 5-9-5zM3 13l9 5 9-5"/>',front:'<rect x="9" y="9" width="11" height="11" rx="2" fill="currentColor"/><path d="M6 15H4V4h11v2"/>',
 fwd:'<path d="m12 9 8 4-8 4-8-4zM12 10V3M9 6l3-3 3 3"/>',bwd:'<path d="m12 3 8 4-8 4-8-4zM12 14v7M9 18l3 3 3-3"/>',back:'<rect x="4" y="4" width="11" height="11" rx="2"/><path d="M18 9h2v11H9v-2" stroke-dasharray="3 2"/>',
 bib:'<path d="M5 4h13v16H7a2 2 0 0 1-2-2zM5 18a2 2 0 0 1 2-2h11M11.500 7v6M8.500 10h6"/>',img:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="8.500" cy="10" r="1.5"/><path d="m21 15-5-5-8 9"/>',
 flh:'<path d="M12 3v18M8 7l-5 10h5zM16 7l5 10h-5z"/>',flv:'<path d="M3 12h18M7 8l10-5v5zM7 16l10 5v-5z"/>',ul:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4.500 6h.01M4.500 12h.01M4.500 18h.01" stroke-width="3"/>',
 ol:'<path d="M10 6h10M10 12h10M10 18h10M4 4.500l1.500-.500v5M3.500 15h3l-3 4h3"/>',link:'<path d="M10 14a4 4 0 0 0 6 .400l3-3a4 4 0 0 0-5.600-5.600l-1.500 1.500M14 10a4 4 0 0 0-6-.400l-3 3a4 4 0 0 0 5.600 5.600l1.500-1.500"/>',
 ind:'<path d="M3 5h18M11 10h10M11 14h10M3 19h18M3 9l4 3-4 3"/>',out:'<path d="M3 5h18M11 10h10M11 14h10M3 19h18M7 9l-4 3 4 3"/>',hi:'<path d="M9 11l-4 4v3h5l3-3M9 11l7-7 5 5-7 7-5-5z"/>'};
const CXC={cut:'#e05a6d',copy:'#4d8fe8',paste:'#d99a22',dup:'#8a6fe0',trash:'#d9484f',pos:'#2a9d8f',bib:'#c07a3a',img:'#c956a8',ul:'#4a9b52',ol:'#3f8f9e',link:'#3d7de0'};
let cxSub='';
const cxIc=k=>'<i class="cxi" style="--c:'+(CXC[k]||'#64798c')+'">'+sbSvg(CXI[k]||'')+'</i>';
document.addEventListener('pointerdown',e=>{if(cxSub&&!e.target.closest('#sbfly,#sbar'))cxClose()},true);
function cxClose(){cxSub='';const f=$('sbfly');if(f)f.remove()}
function cxAgain(){cxClose();sbK='';draw();updSbar()}
/* cambia los textos seleccionados conservando posición, giro y escala */
function cxText(fn){if(!sel.some(q=>q.txt))return;prep();for(const o of sel){if(!o.txt)continue;const P=o.p,lu=Math.hypot(P[2]-P[0],P[3]-P[1])||1,lv=Math.hypot(P[6]-P[0],P[7]-P[1])||1,ux=(P[2]-P[0])/lu,uy=(P[3]-P[1])/lu,vx=(P[6]-P[0])/lv,vy=(P[7]-P[1])/lv;let f=lu/(o.cw||o.iw/2);
  const t={tx:o.tx,a:rsToArr(o.rs,o.tx.length),ff:o.ff||'arial',c:o.c,f};fn(t);const k=mkTextImg(t.tx,t.ff),w=k.cw*t.f,h=k.ch*t.f,x=P[0],y=P[1];
  Object.assign(o,{tx:t.tx,ff:t.ff,c:t.c,src:k.src,iw:k.iw,ih:k.ih,cw:k.cw,ch:k.ch,id:newImgId(),p:[x,y,x+ux*w,y+uy*w,x+ux*w+vx*h,y+uy*w+vy*h,x+vx*h,y+vy*h]});const rs=arrToRs(t.a);if(rs)o.rs=rs;else delete o.rs}
 save();cxAgain()}
/* cambia el principio de cada renglón (viñetas, números, sangría) sin perder colores */
function cxLines(fn){cxText(t=>{let at=0,n=0;const out=[],a=[];for(const l of t.tx.split('\n')){const st=t.a.slice(at,at+l.length),r=fn(l,n++),cut=l.length-r.rest.length,first=st[0]||{c:null,h:null,b:0};
   if(out.length)a.push(t.a[at-1]||first);out.push(r.pre+r.rest);for(let i=0;i<r.pre.length;i++)a.push({...first,h:null});a.push(...st.slice(cut));at+=l.length+1}t.tx=out.join('\n');t.a=a})}
const cxBare=l=>l.replace(/^(\s*)(?:[•○■–]\s|\d+[.)]\s)/,'$1');
function cxList(mark){const re=mark===1?/^\s*\d+[.)]\s/:new RegExp('^\\s*'+mark+'\\s'),all=sel.filter(q=>q.txt).every(q=>q.tx.split('\n').every(l=>re.test(l)));
 cxLines((l,n)=>{const b=cxBare(l),sp=b.match(/^\s*/)[0];return{pre:sp+(all||!mark?'':mark===1?(n+1)+'. ':mark+' '),rest:b.slice(sp.length)}})}
function cxFlip(h){const o=sel[0];if(!o||!o.src){toast('La imagen aún se está cargando');return}const im=new Image();im.onerror=()=>toast('No se pudo voltear');
 im.onload=()=>{const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const g=c.getContext('2d');g.translate(h?c.width:0,h?0:c.height);g.scale(h?-1:1,h?1:-1);g.drawImage(im,0,0);
  let src=c.toDataURL('image/webp',.95);if(!/^data:image\/webp/.test(src))src=c.toDataURL('image/png');sel=[o];prep();sel[0].src=src;sel[0].id=newImgId();save();cxAgain()};im.src=o.src}
async function cxLink(){const keep=sel.slice(),r=await askLink(keep[0].url?{url:keep[0].url,title:''}:null);if(!r||!r.url)return;sel=keep;prep();for(const o of sel)o.url=r.url;save();cxAgain();toast('Hipervínculo agregado')}
function cxRow(ic,label,fn,sub,cls){const b=document.createElement('button');b.type='button';b.className='cxr'+(cls?' '+cls:'');b.innerHTML=cxIc(ic)+'<span></span>'+(sub?'<em>▸</em>':'');b.children[1].textContent=label;
 b.onclick=()=>{if(sub)return cxFly(label,b,sub());cxClose();fn()};return b}
function cxFly(key,btn,rows){const same=cxSub===key;cxClose();if(same)return;cxSub=key;const f=document.createElement('div');f.id='sbfly';f.className='cx';f.append(...rows);document.body.appendChild(f);
 const m=$('sbar').getBoundingClientRect(),r=btn.getBoundingClientRect(),w=f.offsetWidth,h=f.offsetHeight;let x=m.right+4;if(x+w>innerWidth-6)x=m.left-w-4;if(x<6)x=Math.max(6,innerWidth-w-6);
 if(m.width>m.height){x=Math.max(6,Math.min(innerWidth-w-6,r.left));f.style.left=x+'px';f.style.top=(m.bottom+h+10<innerHeight?m.bottom+6:Math.max(6,m.top-h-6))+'px';return}
 f.style.left=x+'px';f.style.top=Math.max(6,Math.min(innerHeight-h-6,r.top-6))+'px'}
/* barrita de texto: tipo, tamaño, sangría, negrita, resaltado y color de letra */
function cxBarTxt(){const t=sel[0],a=rsToArr(t.rs,t.tx.length),el=document.createElement('div');el.className='cxt';
 const px=Math.round(Math.hypot(t.p[2]-t.p[0],t.p[3]-t.p[1])/(t.cw||t.iw/2)*view.z*64),bold=a.length&&a.every(q=>q.b);
 const mk=(html,label,fn,cls)=>{const b=document.createElement('button');b.type='button';b.innerHTML=html;b.title=label;b.setAttribute('aria-label',label);if(cls)b.className=cls;b.onclick=()=>fn(b);return b};
 const pick=(label,items)=>b=>cxFly(label,b,items());
 const opt=(txt,fn,fam)=>{const b=document.createElement('button');b.type='button';b.className='cxr';b.textContent=txt;if(fam)b.style.fontFamily=fam;b.onclick=fn;return b};
 const grid=(fn,none)=>{const g=document.createElement('div');g.className='cxg';for(const[,l]of TONES)for(const c of l){const b=mk('',c,()=>fn(c));b.style.background=c;g.appendChild(b)}return none?[g,opt(none,()=>fn(null))]:[g]};
 const all=f=>cxText(n=>{for(const q of n.a)f(q,n)});
 const F=TFONTS[t.ff||'arial'];
 const r1=document.createElement('div');r1.append(mk(F.n+' ▾','Tipo de letra',pick('cxf',()=>Object.keys(TFONTS).map(k=>opt(TFONTS[k].n,()=>cxText(n=>{n.ff=k}),TFONTS[k].s))),'wide'),
  mk(px+' ▾','Tamaño de letra',pick('cxs',()=>TE_SIZES.map(v=>opt(String(v),()=>cxText(n=>{n.f=v/view.z/64}))))),);
 const r2=document.createElement('div');r2.append(mk('<b>N</b>','Negrita',()=>all(q=>{q.b=bold?0:1})),
  mk(sbSvg(CXI.hi)+'<u style="background:'+((a[0]&&a[0].h)||txHl)+'"></u>','Resaltar',pick('cxh',()=>grid(c=>{if(c)txHl=c;all(q=>{q.h=c})},'Sin resaltado'))),
  mk('<b>A</b><u style="background:'+t.c+'"></u>','Color de letra',pick('cxc',()=>grid(c=>cxText(n=>{n.c=c;for(const q of n.a)q.c=null})))));
 r2.append(mk(sbSvg(CXI.out),'Quitar sangría',()=>cxLines(l=>({pre:'',rest:l.replace(/^ {1,4}/,'')}))),mk(sbSvg(CXI.ind),'Poner sangría',()=>cxLines(l=>({pre:'    ',rest:l}))));
 el.append(r1,r2);return el}
let sbPage=0;
function sbLayout(b,kind,o,gs,cl,hf){cxClose();const n=sel.length,text=sel.every(q=>q.txt&&!q.lk),img=kind==='im';
 /* los botones de siempre se guardan ocultos: el menú los usa por dentro */
 let keep=$('sbkeep');if(!keep){keep=document.createElement('div');keep.id='sbkeep';keep.hidden=true;keep.append(...b.querySelectorAll('button'));document.body.appendChild(keep)}
 b.classList.add('cx');b.classList.remove('more','tab');
 const run=id=>()=>$(id).click(),list=[],row=(...a)=>list.push(cxRow(...a)),line=()=>list.push(document.createElement('hr'));
 row('cut','Cortar',cutSel);row('copy','Copiar',()=>{copySel();cxAgain()});row('paste','Pegar',pasteClip);row('dup','Duplicar',dupSel);row('trash','Eliminar',delSel,null,'dng');line();
 row('pos','Posición',null,()=>[['front','Al frente','front'],['fwd','Adelantar','fwd'],['bwd','Retroceder','bwd'],['back','Al fondo','back']].map(([i,l,m])=>cxRow(i,l,()=>{zMove(m);cxAgain()})));
 row('bib','Añadir a biblioteca',run('sb-bib'));
 if(img)row('img','Imagen',null,()=>[cxRow('crop','Recortar',run('sb-crop')),cxRow('flh','Voltear horizontal',()=>cxFlip(true)),cxRow('flv','Voltear vertical',()=>cxFlip(false)),cxRow('bg','Quitar fondo',run('sb-bg')),cxRow('mg','Magia',run('sb-mg'))]);
 if(text){row('ul','Viñetas',null,()=>[['•','Redonda'],['○','Círculo'],['■','Cuadrada'],['–','Guion']].map(([m,l])=>cxRow('ul',m+'  '+l,()=>cxList(m))).concat(cxRow('less','Sin viñetas',()=>cxList(''))));
  row('ol','Numeración',()=>cxList(1))}
 line();row('link','Hipervínculo…',cxLink);if(o&&o.url&&!o.lk)row('open','Abrir enlace',()=>openLink(o.url));
 const extra=[];if(o&&o.lk)extra.push(['open','Abrir','sb-open']);if(o&&(o.lk||o.txt))extra.push(['edit',o.lk?'Editar enlace':'Editar texto','sb-edit']);
 if(n>1)extra.push([gs==='U'?'ungrp':'grp',gs==='U'?'Separar':'Combinar','sb-grp']);if(cl)extra.push(['tag','Etiqueta','sb-lb']);if(hf&&n<2)extra.push(['fill','Relleno','sb-fcol']);
 if(n<2&&!text&&!img&&!(o&&o.lk))extra.push(['more','Agrandar','sb-big'],['less','Reducir','sb-sm']);
 for(const[i,l,id]of extra)row(i,l,run(id));
 /* barra horizontal con palabras, repartida en páginas */
 b.classList.add('mini');b.style.width='auto';
 const items=[list[0],list[1],list[4],list[3],list[2],...list.slice(5)].filter(e=>e.tagName!=='HR');
 for(const e of items)if(e.children[1].textContent==='Posición')e.children[1].textContent='Organizar';
 if(text)items.splice(4,0,cxRow('edit','Formato',null,()=>[cxBarTxt()]));
 b.replaceChildren(...items);b.style.width='max-content';b.scrollLeft=0}
function updSbar(){const b=$('sbar');if(!b)return;
 const on=!CR&&!BG&&!MG&&(tool==='select'||tool==='lasso')&&sel.length&&!selG;
 if(!on){sbPage=0;cxClose();if(!b.hidden){b.hidden=true;sbK='';sbMore(false)}return}
 const o=sel.length===1?sel[0]:null,kind=o&&o.img?(o.lk?'lk':o.txt?'tx':o.fill?'fl':'im'):'m',hf=sel.some(q=>q.fill&&!q.txt),gs=sel.length<2?'':oneGrp()?'U':'G',cl=!!o&&isConn(o),k=kind+(clip.length?1:0)+(hf?'F':'')+gs+(cl?'L':'');
 const kk=k+(o&&o.txt?'':sel.length>1&&sel.every(q=>q.txt)?'T':'')+sel.length+'|'+innerWidth+'x'+innerHeight;
 if(sbK!==kk||b.hidden){sbK=kk;b.hidden=false;sbLayout(b,kind,o,gs,cl,hf);sbW=b.offsetWidth;sbH=b.offsetHeight;sbXY=''}
 {const B=bbox(sel),h=handles(),top=Math.min(B.y0*view.z+view.y,h.rot[1])-sbH-18,bot=Math.max(B.y1*view.z+view.y,h.se[1])+22,minY=tbTop()+6;
  const y=Math.max(minY,Math.min(innerHeight-sbH-12,top>=minY?top:bot)),x=Math.max(8,Math.min(innerWidth-sbW-8,(B.x0+B.x1)/2*view.z+view.x-sbW/2));
  b.style.maxHeight='none';const t='translate('+Math.round(x)+'px,'+Math.round(y)+'px)';if(t!==sbXY){sbXY=t;b.style.transform=t}return}
 const h=handles(),minY=tbTop()+6,R=h.se[0]+16,Lf=2*h.rot[0]-h.se[0]-sbW-16;let x=Math.max(8,Math.min(innerWidth-sbW-8,R+sbW<=innerWidth-8?R:Lf>=8?Lf:innerWidth-sbW-8)),y=Math.max(minY,Math.min(innerHeight-sbH-8,h.rot[1]));
  if(x!==R&&x!==Lf){if(h.se[1]+16+Math.min(sbH,260)<innerHeight)y=h.se[1]+16}
  b.style.maxHeight=Math.max(160,innerHeight-y-8)+'px';
 const t='translate('+Math.round(x)+'px,'+Math.round(y)+'px)';if(t!==sbXY){sbXY=t;b.style.transform=t}}
/* --- recorte --- */
function cropPaint(){if(!CR)return;const r=CR.f,B=CR.B,e=$('crr');e.style.left=r.x*B.w+'px';e.style.top=r.y*B.h+'px';e.style.width=r.w*B.w+'px';e.style.height=r.h*B.h+'px'}
function cropLayout(){if(!CR)return;const st=$('cst'),aw=Math.max(60,st.clientWidth-24),ah=Math.max(60,st.clientHeight-24),im=CR.im,k=Math.min(aw/im.naturalWidth,ah/im.naturalHeight);
 CR.B={w:Math.max(40,Math.floor(im.naturalWidth*k)),h:Math.max(40,Math.floor(im.naturalHeight*k))};const bx=$('cbx');bx.style.width=CR.B.w+'px';bx.style.height=CR.B.h+'px';cropPaint()}
function cropAsp(a){if(!CR)return;CR.asp=a==='o'?CR.im.naturalWidth/CR.im.naturalHeight:(+a||0);
 document.querySelectorAll('#cas [data-a]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.a===String(a))));
 if(CR.asp&&CR.B){const B=CR.B,r={x:CR.f.x*B.w,y:CR.f.y*B.h,w:CR.f.w*B.w,h:CR.f.h*B.h},cx=r.x+r.w/2,cy=r.y+r.h/2;let w=r.w,h=r.h;if(w/h>CR.asp)w=h*CR.asp;else h=w/CR.asp;
  const x=Math.max(0,Math.min(B.w-w,cx-w/2)),y=Math.max(0,Math.min(B.h-h,cy-h/2));CR.f={x:x/B.w,y:y/B.h,w:w/B.w,h:h/B.h};cropPaint()}}
function contentFrac(im){try{const k=Math.min(1,500/Math.max(im.naturalWidth,im.naturalHeight)),w=Math.max(1,Math.round(im.naturalWidth*k)),h=Math.max(1,Math.round(im.naturalHeight*k)),c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0,w,h);const d=g.getImageData(0,0,w,h).data;
 let x0=w,y0=h,x1=-1,y1=-1;for(let y=0;y<h;y++){const r=y*w*4+3;for(let x=0;x<w;x++)if(d[r+x*4]>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}
 if(x1<x0||y1<y0)return null;x0=Math.max(0,x0-1);y0=Math.max(0,y0-1);x1=Math.min(w-1,x1+1);y1=Math.min(h-1,y1+1);const f={x:x0/w,y:y0/h,w:(x1-x0+1)/w,h:(y1-y0+1)/h};
 return(f.w>.985&&f.h>.985)||f.w<.02||f.h<.02?null:f}catch(e){return null}}
function startCrop(s){if(!s||!s.img||s.lk||s.fill)return;if(!s.src){toast('La imagen aún se está cargando, intenta de nuevo');return}
 const im=new Image();im.onerror=()=>toast('No se pudo abrir la imagen');
 im.onload=()=>{const f0=contentFrac(im)||{x:0,y:0,w:1,h:1};CR={s,im,f:{...f0},f0,asp:0,B:{w:1,h:1}};$('cim').src=s.src;$('crp').hidden=false;$('sbar').hidden=true;cropAsp('0');cropLayout()};im.src=s.src}
function closeCrop(){$('crp').hidden=true;CR=null;cdrag=null;$('cim').removeAttribute('src');draw()}
function applyCrop(){if(!CR)return;const s=CR.s,im=CR.im,f=CR.f,nw=im.naturalWidth,nh=im.naturalHeight;
 const sx=Math.round(f.x*nw),sy=Math.round(f.y*nh),sw=Math.max(1,Math.min(nw-sx,Math.round(f.w*nw))),sh=Math.max(1,Math.min(nh-sy,Math.round(f.h*nh)));
 if(sw>=nw-1&&sh>=nh-1){closeCrop();return}
 const c=document.createElement('canvas');c.width=sw;c.height=sh;const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(im,sx,sy,sw,sh,0,0,sw,sh);
 let src;try{src=c.toDataURL('image/webp',.95);if(!/^data:image\/webp/.test(src))src=c.toDataURL('image/png')}catch(e){toast('No se pudo recortar la imagen');return}
 sel=[s];prep();const o=sel[0],P=o.p,Ux=P[2]-P[0],Uy=P[3]-P[1],Vx=P[6]-P[0],Vy=P[7]-P[1],fx=sx/nw,fy=sy/nh,fw=sw/nw,fh=sh/nh;
 const ox=P[0]+Ux*fx+Vx*fy,oy=P[1]+Uy*fx+Vy*fy,ux=Ux*fw,uy=Uy*fw,vx=Vx*fh,vy=Vy*fh;
 o.p=[ox,oy,ox+ux,oy+uy,ox+ux+vx,oy+uy+vy,ox+vx,oy+vy].map(v=>Math.round(v*100)/100);
 o.src=src;o.iw=sw;o.ih=sh;o.id=newImgId();
 closeCrop();sel=[o];draw();save();toast('Imagen recortada')}
(()=>{const rr=$('crr'),MIN=28,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
 rr.addEventListener('pointerdown',e=>{if(!CR||cdrag)return;e.preventDefault();e.stopPropagation();const B=CR.B,h=(e.target.dataset&&e.target.dataset.h)||'m';
  cdrag={id:e.pointerId,h,sx:e.clientX,sy:e.clientY,r:{x:CR.f.x*B.w,y:CR.f.y*B.h,w:CR.f.w*B.w,h:CR.f.h*B.h}};try{rr.setPointerCapture(e.pointerId)}catch(_){}});
 rr.addEventListener('pointermove',e=>{if(!CR||!cdrag||e.pointerId!==cdrag.id)return;const B=CR.B,d=cdrag,dx=e.clientX-d.sx,dy=e.clientY-d.sy,r0=d.r;let x0=r0.x,y0=r0.y,x1=r0.x+r0.w,y1=r0.y+r0.h;
  if(d.h==='m'){const x=cl(r0.x+dx,0,B.w-r0.w),y=cl(r0.y+dy,0,B.h-r0.h);x0=x;y0=y;x1=x+r0.w;y1=y+r0.h}
  else{const hw=d.h.includes('w'),he=d.h.includes('e'),hn=d.h.includes('n'),hs=d.h.includes('s');
   if(hw)x0=cl(r0.x+dx,0,x1-MIN);if(he)x1=cl(r0.x+r0.w+dx,x0+MIN,B.w);if(hn)y0=cl(r0.y+dy,0,y1-MIN);if(hs)y1=cl(r0.y+r0.h+dy,y0+MIN,B.h);
   const a=CR.asp;if(a){let w=x1-x0,h=y1-y0;const hz=hw||he,vt=hn||hs;
    if(hz&&!vt){const cy=r0.y+r0.h/2,mh=Math.min(cy,B.h-cy)*2;w=Math.min(w,mh*a);h=w/a;if(hw)x0=x1-w;else x1=x0+w;y0=cy-h/2;y1=cy+h/2}
    else if(vt&&!hz){const cx=r0.x+r0.w/2,mw=Math.min(cx,B.w-cx)*2;h=Math.min(h,mw/a);w=h*a;if(hn)y0=y1-h;else y1=y0+h;x0=cx-w/2;x1=cx+w/2}
    else{const mw=hw?x1:B.w-x0,mh=hn?y1:B.h-y0;w=Math.min(w,mw,mh*a);h=w/a;if(hw)x0=x1-w;else x1=x0+w;if(hn)y0=y1-h;else y1=y0+h}}}
  CR.f={x:x0/B.w,y:y0/B.h,w:(x1-x0)/B.w,h:(y1-y0)/B.h};cropPaint()});
 const en=e=>{if(cdrag&&e.pointerId===cdrag.id)cdrag=null};rr.addEventListener('pointerup',en);rr.addEventListener('pointercancel',en);
 document.querySelectorAll('#cas [data-a]').forEach(b=>b.onclick=()=>cropAsp(b.dataset.a));
 $('crs').onclick=()=>{if(!CR)return;CR.f={...(CR.f0||{x:0,y:0,w:1,h:1})};cropAsp('0');cropPaint()};
 $('cx').onclick=closeCrop;$('cok').onclick=applyCrop;
 addEventListener('resize',()=>{if(CR)cropLayout()});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&CR)closeCrop()});
 $('sb-crop').onclick=()=>{const o=sel[0];if(o)startCrop(o)};
 $('sb-open').onclick=()=>{const o=sel[0];if(o&&o.lk)openLink(o.url)};
 $('sb-edit').onclick=()=>{const o=sel[0];if(o&&o.lk)editLink(o);else if(o&&o.txt)editText(o,true)};
 $('sb-del').onclick=()=>delSel();
$('sb-more').onclick=()=>{sbMore(!$('sbar').classList.contains('more'));updSbar()};
 })();

/* ===== Quitar fondo (por color, sin conexión) ===== */
function bgAuto(d,w,h){const m=new Map(),add=i=>{if(d[i+3]<10)return;const k=(d[i]>>4)<<8|(d[i+1]>>4)<<4|(d[i+2]>>4);let e=m.get(k);if(!e){e=[0,0,0,0];m.set(k,e)}e[0]++;e[1]+=d[i];e[2]+=d[i+1];e[3]+=d[i+2]};
 for(let x=0;x<w;x++){add(x*4);add(((h-1)*w+x)*4)}for(let y=1;y<h-1;y++){add(y*w*4);add((y*w+w-1)*4)}
 let b=null;for(const e of m.values())if(!b||e[0]>b[0])b=e;return b?[b[1]/b[0],b[2]/b[0],b[3]/b[0]]:[255,255,255]}
function bgBlur(A,w,h,r){const k=2*r+1,T=new Float32Array(A.length),B=new Float32Array(A.length);
 for(let y=0;y<h;y++){const o=y*w;let s=0;for(let x=-r;x<=r;x++)s+=A[o+Math.min(w-1,Math.max(0,x))];for(let x=0;x<w;x++){T[o+x]=s/k;s+=A[o+Math.min(w-1,x+r+1)]-A[o+Math.max(0,x-r)]}}
 for(let x=0;x<w;x++){let s=0;for(let y=-r;y<=r;y++)s+=T[Math.min(h-1,Math.max(0,y))*w+x];for(let y=0;y<h;y++){B[y*w+x]=s/k;s+=T[Math.min(h-1,y+r+1)*w+x]-T[Math.max(0,y-r)*w+x]}}
 return B}
function bgCut(src,w,h,c,tol,edge,soft,pk){const d=src.data,N=w*h,thr=tol/100*200,t2=thr*thr,bgm=new Uint8Array(N),c0=c[0],c1=c[1],c2=c[2];
 const near=i=>{const j=i*4;if(d[j+3]<10)return true;const a=d[j]-c0,b=d[j+1]-c1,e=d[j+2]-c2;return a*a+b*b+e*e<=t2};
 if(!edge){for(let i=0;i<N;i++)if(near(i))bgm[i]=1}
 else{const q=new Int32Array(N);let qh=0,qt=0;const sd=i=>{if(!bgm[i]&&near(i)){bgm[i]=1;q[qt++]=i}};
  for(let x=0;x<w;x++){sd(x);sd((h-1)*w+x)}for(let y=0;y<h;y++){sd(y*w);sd(y*w+w-1)}
  while(qh<qt){const i=q[qh++],x=i%w;if(x>0)sd(i-1);if(x<w-1)sd(i+1);if(i>=w)sd(i-w);if(i<N-w)sd(i+w)}}
 if(pk){const bs=Math.max(c0,c1,c2)-Math.min(c0,c1,c2),neu=bs<30&&c0*.3+c1*.59+c2*.11>150,seen=new Uint8Array(N),q=new Int32Array(N),minA=Math.max(150,Math.round(N*.0004));
  const isC=i=>{const j=i*4;if(d[j+3]<10)return true;const r=d[j],g=d[j+1],b=d[j+2],dr=r-c0,dg=g-c1,db=b-c2;if(dr*dr+dg*dg+db*db<=t2)return true;if(!neu)return false;return Math.max(r,g,b)-Math.min(r,g,b)<28&&r*.3+g*.59+b*.11>150};
  for(let s0=0;s0<N;s0++){if(bgm[s0]||seen[s0]||!isC(s0))continue;let qh=0,qt=0;q[qt++]=s0;seen[s0]=1;
   while(qh<qt){const i=q[qh++],x=i%w;const tr=j=>{if(!bgm[j]&&!seen[j]&&isC(j)){seen[j]=1;q[qt++]=j}};if(x>0)tr(i-1);if(x<w-1)tr(i+1);if(i>=w)tr(i-w);if(i<N-w)tr(i+w)}
   if(qt>=minA)for(let k=0;k<qt;k++)bgm[q[k]]=1}}
 const L=Math.max(w,h);
 {const n1=Math.max(1,Math.round(L/1000)),t3=t2*2.25;
  const peel=lim=>{const rm=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(bgm[i])continue;if(!((x>0&&bgm[i-1])||(x<w-1&&bgm[i+1])||(y>0&&bgm[i-w])||(y<h-1&&bgm[i+w])))continue;
    const j=i*4,a=d[j]-c0,b=d[j+1]-c1,e=d[j+2]-c2;if(a*a+b*b+e*e>lim)continue;rm.push(i)}for(const i of rm)bgm[i]=1;return rm.length};
  for(let k=0;k<n1;k++)if(!peel(t3))break}
 const rb=soft>0?Math.max(1,Math.round(soft*L/1500)):0,lay=new Uint8Array(N);
 if(rb){let cur=[];const adj=i=>{const x=i%w;return(x>0&&bgm[i-1])||(x<w-1&&bgm[i+1])||(i>=w&&bgm[i-w])||(i<N-w&&bgm[i+w])};
  for(let i=0;i<N;i++)if(!bgm[i]&&adj(i)){lay[i]=1;cur.push(i)}
  for(let l=2;l<=rb;l++){const nx=[];for(const i of cur){const x=i%w,tr=j=>{if(!bgm[j]&&!lay[j]){lay[j]=l;nx.push(j)}};if(x>0)tr(i-1);if(x<w-1)tr(i+1);if(i>=w)tr(i-w);if(i<N-w)tr(i+w)}cur=nx}}
 const o=new Uint8ClampedArray(d.length),rw=rb+1;
 for(let i=0;i<N;i++){const j=i*4;
  if(bgm[i]){o[j]=d[j];o[j+1]=d[j+1];o[j+2]=d[j+2];o[j+3]=0;continue}
  o[j]=d[j];o[j+1]=d[j+1];o[j+2]=d[j+2];o[j+3]=d[j+3];
  if(!lay[i])continue;
  const x=i%w,y=(i-x)/w;let bd=-1,fr=0,fg=0,fb=0;
  for(let dy=-rw;dy<=rw;dy++){const yy=y+dy;if(yy<0||yy>=h)continue;for(let dx=-rw;dx<=rw;dx++){const xx=x+dx;if(xx<0||xx>=w)continue;const q=yy*w+xx;if(bgm[q])continue;const k=q*4,a=d[k]-c0,b=d[k+1]-c1,e=d[k+2]-c2,dd=a*a+b*b+e*e;if(dd>bd){bd=dd;fr=d[k];fg=d[k+1];fb=d[k+2]}}}
  const va=d[j]-c0,vb=d[j+1]-c1,vc=d[j+2]-c2,fa=fr-c0,fb2=fg-c1,fc=fb-c2,den=fa*fa+fb2*fb2+fc*fc;
  if(den<=1){o[j+3]=0;continue}
  let a=(va*fa+vb*fb2+vc*fc)/den;a=a*1.04-.02;a=a<0?0:a>1?1:a;
  if(a>=.98)continue;
  const ra=va-a*fa,rb2=vb-a*fb2,rc=vc-a*fc;if(ra*ra+rb2*rb2+rc*rc>900)continue;
  o[j]=fr;o[j+1]=fg;o[j+2]=fb;o[j+3]=Math.round(d[j+3]*a)}
 return o}
function bgLayout(){if(!BG)return;const st=$('bgst'),aw=Math.max(60,st.clientWidth-24),ah=Math.max(60,st.clientHeight-24),k=Math.min(aw/BG.w,ah/BG.h),cv=$('bgcv');cv.style.width=Math.max(40,Math.floor(BG.w*k))+'px';cv.style.height=Math.max(40,Math.floor(BG.h*k))+'px'}
function bgRender(){if(!BG)return;BG.raf=0;try{const o=bgCut(BG.base,BG.w,BG.h,BG.c,BG.tol,BG.edge,BG.soft,BG.pk);$('bgcv').getContext('2d').putImageData(new ImageData(o,BG.w,BG.h),0,0)}catch(e){}}
function bgSched(){if(BG&&!BG.raf)BG.raf=requestAnimationFrame(bgRender)}
function bgUI(){if(!BG)return;$('bgtol').value=BG.tol;$('bgtv').textContent=BG.tol;$('bgsoft').value=BG.soft;$('bgsv').textContent=BG.soft;
 $('bgm').setAttribute('aria-pressed',String(BG.edge));$('bgm').textContent=BG.edge?'Solo desde los bordes':'Todo ese color';
 $('bgpick').setAttribute('aria-pressed',String(BG.pick));$('bgpk').setAttribute('aria-pressed',String(BG.pk));$('bgpk').textContent=BG.pk?'Quitar zonas cerradas':'Dejar zonas cerradas';$('bgcv').classList.toggle('pk',BG.pick)}
function startBg(s){if(!s||!s.img||s.lk||s.fill)return;if(!s.src){toast('La imagen aún se está cargando, intenta de nuevo');return}
 const im=new Image();im.onerror=()=>toast('No se pudo abrir la imagen');
 im.onload=()=>{try{const k=Math.min(1,900/Math.max(im.naturalWidth,im.naturalHeight)),w=Math.max(1,Math.round(im.naturalWidth*k)),h=Math.max(1,Math.round(im.naturalHeight*k)),c=document.createElement('canvas');c.width=w;c.height=h;
  const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0,w,h);const base=g.getImageData(0,0,w,h),cv=$('bgcv');cv.width=w;cv.height=h;
  BG={s,im,w,h,base,c:bgAuto(base.data,w,h),tol:30,soft:1,edge:true,pk:true,pick:false,raf:0};$('bgp').hidden=false;$('sbar').hidden=true;bgUI();bgLayout();bgRender()}catch(e){BG=null;toast('No se pudo preparar la imagen')}};im.src=s.src}
function closeBg(){if(BG&&BG.raf)cancelAnimationFrame(BG.raf);$('bgp').hidden=true;BG=null;draw()}
function bgApply(){if(!BG)return;const s=BG.s,im=BG.im,par={c:BG.c,tol:BG.tol,edge:BG.edge,soft:BG.soft,pk:BG.pk};
 try{const k=Math.min(1,4096/Math.max(im.naturalWidth,im.naturalHeight),Math.sqrt(12e6/(im.naturalWidth*im.naturalHeight))),w=Math.max(1,Math.round(im.naturalWidth*k)),h=Math.max(1,Math.round(im.naturalHeight*k)),c=document.createElement('canvas');c.width=w;c.height=h;
  const g=c.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';g.drawImage(im,0,0,w,h);const id=g.getImageData(0,0,w,h),o=bgCut(id,w,h,par.c,par.tol,par.edge,par.soft,par.pk);g.putImageData(new ImageData(o,w,h),0,0);
  let x0=w,y0=h,x1=-1,y1=-1;for(let y=0;y<h;y++){const r=y*w*4+3;for(let x=0;x<w;x++)if(o[r+x*4]>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}
  if(!(x1>=x0&&y1>=y0)){toast('Se quitó todo y no quedó imagen. Baja la tolerancia o elige otro color');return}
  let cc=c,bx=0,by=0,bw=w,bh=h;if(x1>=x0&&y1>=y0){bx=Math.max(0,x0-1);by=Math.max(0,y0-1);bw=Math.min(w,x1+2)-bx;bh=Math.min(h,y1+2)-by;if(bw<w||bh<h){cc=document.createElement('canvas');cc.width=bw;cc.height=bh;cc.getContext('2d').drawImage(c,bx,by,bw,bh,0,0,bw,bh)}}
  const src=cc.toDataURL('image/png');if(!/^data:image\/png/.test(src))throw 0;
  closeBg();sel=[s];prep();const n=sel[0],P=n.p,Ux=P[2]-P[0],Uy=P[3]-P[1],Vx=P[6]-P[0],Vy=P[7]-P[1],fx=bx/w,fy=by/h,fw=bw/w,fh=bh/h,ox=P[0]+Ux*fx+Vx*fy,oy=P[1]+Uy*fx+Vy*fy,ux=Ux*fw,uy=Uy*fw,vx=Vx*fh,vy=Vy*fh;
  n.p=[ox,oy,ox+ux,oy+uy,ox+ux+vx,oy+uy+vy,ox+vx,oy+vy].map(v=>Math.round(v*100)/100);n.src=src;n.iw=bw;n.ih=bh;n.id=newImgId();sel=[n];draw();save();toast('Fondo quitado y recortado (puedes deshacer)')}
 catch(e){toast('No se pudo quitar el fondo')}}
(()=>{const cv=$('bgcv');
 $('bgtol').oninput=e=>{if(!BG)return;BG.tol=+e.target.value;$('bgtv').textContent=BG.tol;bgSched()};
 $('bgsoft').oninput=e=>{if(!BG)return;BG.soft=+e.target.value;$('bgsv').textContent=BG.soft;bgSched()};
 $('bgpk').onclick=()=>{if(!BG)return;BG.pk=!BG.pk;bgUI();bgSched()};
 $('bgm').onclick=()=>{if(!BG)return;BG.edge=!BG.edge;bgUI();bgSched()};
 $('bgpick').onclick=()=>{if(!BG)return;BG.pick=!BG.pick;bgUI();if(BG.pick)toast('Toca en la imagen el color que quieres quitar')};
 $('bgrs').onclick=()=>{if(!BG)return;BG.c=bgAuto(BG.base.data,BG.w,BG.h);BG.tol=30;BG.soft=1;BG.edge=true;BG.pk=true;BG.pick=false;bgUI();bgSched()};
 cv.addEventListener('pointerdown',e=>{if(!BG||!BG.pick)return;e.preventDefault();const r=cv.getBoundingClientRect(),x=Math.min(BG.w-1,Math.max(0,Math.floor((e.clientX-r.left)/r.width*BG.w))),y=Math.min(BG.h-1,Math.max(0,Math.floor((e.clientY-r.top)/r.height*BG.h))),d=BG.base.data;
  let a=0,b=0,c=0,n=0;for(let yy=Math.max(0,y-2);yy<=Math.min(BG.h-1,y+2);yy++)for(let xx=Math.max(0,x-2);xx<=Math.min(BG.w-1,x+2);xx++){const j=(yy*BG.w+xx)*4;if(d[j+3]<10)continue;a+=d[j];b+=d[j+1];c+=d[j+2];n++}
  if(n){BG.c=[a/n,b/n,c/n];BG.pick=false;bgUI();bgSched()}});
 $('bgx').onclick=closeBg;$('bgok').onclick=bgApply;
 addEventListener('resize',()=>{if(BG)bgLayout()});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&BG)closeBg()});
 $('sb-bg').onclick=()=>{const o=sel[0];if(o)startBg(o)};
})();

/* ===== Magia: mejorar calidad y borrar texto / números ===== */
function mgMorph(a,w,h,r,mx){const T=new Uint8Array(a.length),O=new Uint8Array(a.length);
 for(let y=0;y<h;y++){const o=y*w;for(let x=0;x<w;x++){let v=mx?0:255;for(let dx=-r;dx<=r;dx++){const u=a[o+Math.min(w-1,Math.max(0,x+dx))];if(mx?u>v:u<v)v=u}T[o+x]=v}}
 for(let x=0;x<w;x++)for(let y=0;y<h;y++){let v=mx?0:255;for(let dy=-r;dy<=r;dy++){const u=T[Math.min(h-1,Math.max(0,y+dy))*w+x];if(mx?u>v:u<v)v=u}O[y*w+x]=v}
 return O}
function mgFind(d,w,h,t){const N=w*h,L=new Uint8Array(N),S=new Uint8Array(N);
 for(let i=0;i<N;i++){const j=i*4,r=d[j],g=d[j+1],b=d[j+2];L[i]=r*.3+g*.59+b*.11;S[i]=Math.max(r,g,b)-Math.min(r,g,b)}
 const cl=mgMorph(mgMorph(L,w,h,t,true),w,h,t,false),c=new Uint8Array(N);
 for(let i=0;i<N;i++)if(cl[i]-L[i]>28&&L[i]<135&&S[i]<85)c[i]=1;
 const lab=new Int32Array(N),st=new Int32Array(N),cs=[null];let nl=0;
 for(let s0=0;s0<N;s0++){if(!c[s0]||lab[s0])continue;nl++;let sp=0,area=0,x0=w,y0=h,x1=0,y1=0;st[sp++]=s0;lab[s0]=nl;
  while(sp){const i=st[--sp],x=i%w,y=(i-x)/w;area++;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;
   for(let dy=-1;dy<=1;dy++){const yy=y+dy;if(yy<0||yy>=h)continue;for(let dx=-1;dx<=1;dx++){const xx=x+dx;if(xx<0||xx>=w)continue;const j=yy*w+xx;if(c[j]&&!lab[j]){lab[j]=nl;st[sp++]=j}}}}
  cs.push({area,bw:x1-x0+1,bh:y1-y0+1,big:0,touch:0,ok:0})}
 const k=2*t+1,maxS=k*6,hmin=Math.max(5,2*t),hmax=k*5;let any=false;
 for(let q=1;q<=nl;q++){const o=cs[q];if(o.bw>maxS||o.bh>maxS){o.big=1;any=true}}
 if(any){let S2=new Uint8Array(N);for(let i=0;i<N;i++)if(lab[i]&&cs[lab[i]].big)S2[i]=1;
  for(let it=0;it<2;it++){const q=S2.slice();for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(q[i])continue;if((x>0&&q[i-1])||(x<w-1&&q[i+1])||(y>0&&q[i-w])||(y<h-1&&q[i+w]))S2[i]=1}}
  for(let i=0;i<N;i++){const l=lab[i];if(l&&S2[i]&&!cs[l].big)cs[l].touch=1}}
 const ok=[];
 for(let q=1;q<=nl;q++){const o=cs[q];if(o.big||o.touch||o.area<6||o.bh<hmin||o.bh>hmax||o.bw>hmax*3.5)continue;const fill=o.area/(o.bw*o.bh),asp=o.bw/o.bh;if(fill<.16||fill>.85||asp<.12||asp>3.5)continue;o.ok=1;ok.push(o)}
 if(ok.length>=4){const H=new Map();for(const o of ok)H.set(o.bh,(H.get(o.bh)||0)+1);let best=0,bm=0;for(const hh of H.keys()){let s=0;for(let e=-2;e<=2;e++)s+=H.get(hh+e)||0;if(s>bm){bm=s;best=hh}}
  if(bm>=3)for(const o of ok)if(o.bh<best*.62||o.bh>best*1.6)o.ok=0}
 {const sm=new Float64Array(nl+1);for(let i=0;i<N;i++)if(lab[i])sm[lab[i]]+=L[i];const ml=[];for(let q=1;q<=nl;q++)if(cs[q].ok){cs[q].ml=sm[q]/cs[q].area;ml.push(cs[q].ml)}
  if(ml.length>=4){ml.sort((x,y)=>x-y);const med=ml[ml.length>>1];for(let q=1;q<=nl;q++)if(cs[q].ok&&cs[q].ml>med+22)cs[q].ok=0}}
 const out=new Uint8Array(N);let comps=0;for(let q=1;q<=nl;q++)if(cs[q].ok)comps++;
 for(let i=0;i<N;i++)if(lab[i]&&cs[lab[i]].ok)out[i]=1;
 {const q=out.slice();for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(q[i])continue;if((x>0&&q[i-1])||(x<w-1&&q[i+1])||(y>0&&q[i-w])||(y<h-1&&q[i+w]))out[i]=1}}
 return{mask:out,comps}}
function mgInpaint(id,w,h,unk){const d=id.data,N=w*h,q=new Uint8Array(N),R=3;let cur=[];
 const hasK=i=>{const x=i%w;return(x>0&&!unk[i-1])||(x<w-1&&!unk[i+1])||(i>=w&&!unk[i-w])||(i<N-w&&!unk[i+w])};
 for(let i=0;i<N;i++)if(unk[i]&&hasK(i)){cur.push(i);q[i]=1}
 let guard=0;
 while(cur.length&&guard++<5000){const res=new Float32Array(cur.length*3),ok=new Uint8Array(cur.length);
  for(let n=0;n<cur.length;n++){const i=cur[n],x=i%w,y=(i-x)/w;let sw=0,sr=0,sg=0,sb=0,s2=0;
   for(let dy=-R;dy<=R;dy++){const yy=y+dy;if(yy<0||yy>=h)continue;for(let dx=-R;dx<=R;dx++){const xx=x+dx;if(xx<0||xx>=w)continue;const j=yy*w+xx;if(unk[j])continue;const wt=1/(dx*dx+dy*dy+1),k=j*4,sm=d[k]+d[k+1]+d[k+2];sw+=wt;sr+=wt*d[k];sg+=wt*d[k+1];sb+=wt*d[k+2];s2+=wt*sm*sm}}
   if(sw>0){const mr=sr/sw,mg=sg/sw,mb=sb/sw,mm=mr+mg+mb,v=Math.max(0,s2/sw-mm*mm),sd=Math.sqrt(v)/3*.5,nz=(Math.random()+Math.random()+Math.random()-1.5)*sd*1.6;res[n*3]=mr+nz;res[n*3+1]=mg+nz;res[n*3+2]=mb+nz;ok[n]=1}}
  const nx=[];
  for(let n=0;n<cur.length;n++){if(!ok[n])continue;const i=cur[n],k=i*4;d[k]=res[n*3];d[k+1]=res[n*3+1];d[k+2]=res[n*3+2];d[k+3]=255;unk[i]=0}
  for(let n=0;n<cur.length;n++){if(!ok[n])continue;const i=cur[n],x=i%w,y=(i-x)/w;
   for(let dy=-1;dy<=1;dy++){const yy=y+dy;if(yy<0||yy>=h)continue;for(let dx=-1;dx<=1;dx++){const xx=x+dx;if(xx<0||xx>=w)continue;const j=yy*w+xx;if(unk[j]&&!q[j]){q[j]=1;nx.push(j)}}}}
  cur=nx}}
function lzW(sn,dn,a){const sc=dn/sn,out=new Array(dn);for(let i=0;i<dn;i++){const c=(i+.5)/sc-.5,f=Math.floor(c)-a+1,ws=new Float32Array(2*a);let s=0;for(let k=0;k<2*a;k++){const x=c-(f+k),v=Math.abs(x)<1e-6?1:(Math.abs(x)<a?a*Math.sin(Math.PI*x)*Math.sin(Math.PI*x/a)/(Math.PI*Math.PI*x*x):0);ws[k]=v;s+=v}for(let k=0;k<2*a;k++)ws[k]/=s;out[i]={f,ws}}return out}
function mgLanczos(src,sw,sh,dw,dh){const X=lzW(sw,dw,3),Y=lzW(sh,dh,3),T=new Float32Array(dw*sh*4);
 for(let y=0;y<sh;y++)for(let x=0;x<dw;x++){const f=X[x].f,ws=X[x].ws;let r=0,g=0,b=0,a=0;for(let k=0;k<6;k++){const xx=Math.min(sw-1,Math.max(0,f+k)),j=(y*sw+xx)*4,al=src[j+3],wa=ws[k]*al;r+=wa*src[j];g+=wa*src[j+1];b+=wa*src[j+2];a+=wa}const o=(y*dw+x)*4;T[o]=r;T[o+1]=g;T[o+2]=b;T[o+3]=a}
 const O=new Uint8ClampedArray(dw*dh*4);
 for(let y=0;y<dh;y++){const f=Y[y].f,ws=Y[y].ws;for(let x=0;x<dw;x++){let r=0,g=0,b=0,a=0;for(let k=0;k<6;k++){const yy=Math.min(sh-1,Math.max(0,f+k)),j=(yy*dw+x)*4,w2=ws[k];r+=w2*T[j];g+=w2*T[j+1];b+=w2*T[j+2];a+=w2*T[j+3]}const o=(y*dw+x)*4;if(a>.5){O[o]=r/a;O[o+1]=g/a;O[o+2]=b/a}O[o+3]=a}}
 return O}
function mgDenoise(d,w,h,sr){const o=new Uint8ClampedArray(d),k=-1/(2*sr*sr);
 for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=(y*w+x)*4;if(d[i+3]<255)continue;const l0=d[i]*.3+d[i+1]*.59+d[i+2]*.11;let sw=1,a=d[i],b=d[i+1],c=d[i+2];
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const j=((y+dy)*w+x+dx)*4,df=d[j]*.3+d[j+1]*.59+d[j+2]*.11-l0,wt=Math.exp(k*df*df);sw+=wt;a+=wt*d[j];b+=wt*d[j+1];c+=wt*d[j+2]}
  o[i]=a/sw;o[i+1]=b/sw;o[i+2]=c/sw}
 return o}
function mgSharp(d,w,h,r,amt,rc){const N=w*h;
 for(let ch=0;ch<3;ch++){const a=new Uint8Array(N),f=new Float32Array(N);for(let i=0;i<N;i++){const v=d[i*4+ch];a[i]=v;f[i]=v}
  const b=bgBlur(bgBlur(f,w,h,r),w,h,r),mn=mgMorph(a,w,h,rc,false),mx=mgMorph(a,w,h,rc,true);
  for(let i=0;i<N;i++){if(d[i*4+3]<8)continue;let v=a[i]+amt*(a[i]-b[i]);if(v<mn[i])v=mn[i];else if(v>mx[i])v=mx[i];d[i*4+ch]=v}}}
function mgShock(d,w,h,bl){const o=new Uint8ClampedArray(d),N=w*h,L=new Float32Array(N);for(let i=0;i<N;i++)L[i]=d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11;
 for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;let s=0,mn=1e9,mx=-1,im=i,iM=i;
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const j=i+dy*w+dx,v=L[j];s+=v;if(v<mn){mn=v;im=j}if(v>mx){mx=v;iM=j}}
  const lap=s/8-L[i];let g=-1;if(lap>1.5&&mn<L[i])g=im;else if(lap<-1.5&&mx>L[i])g=iM;if(g<0||d[i*4+3]<255)continue;
  for(let ch=0;ch<3;ch++)o[i*4+ch]=d[i*4+ch]*(1-bl)+d[g*4+ch]*bl}
 return o}
function mgEnhanceData(id){const w=id.width,h=id.height;let d=id.data,flat=0,tot=0;
 for(let y=1;y<h-1;y+=3)for(let x=1;x<w-1;x+=3){const i=(y*w+x)*4,j=i+4,k=i+w*4,l=d[i]*.3+d[i+1]*.59+d[i+2]*.11;tot++;if(Math.abs(l-(d[j]*.3+d[j+1]*.59+d[j+2]*.11))+Math.abs(l-(d[k]*.3+d[k+1]*.59+d[k+2]*.11))<4)flat++}
 const ill=tot>0&&flat/tot>.55;d=mgDenoise(d,w,h,ill?14:12);
 const mx=Math.max(w,h);let k=mx<800?3:mx<1700?2:mx<2600?1.5:1;k=Math.min(k,4096/mx,Math.sqrt(14e6/(w*h)));if(k<1.05)k=1;
 let nw=w,nh=h;if(k>1){nw=Math.round(w*k);nh=Math.round(h*k);d=mgLanczos(d,w,h,nw,nh)}
 mgSharp(d,nw,nh,Math.max(1,Math.round(k*.8)),ill?1.8:1.1,k>=2?2:1);
 if(ill)d=mgShock(d,nw,nh,.6);
 return new ImageData(d,nw,nh)}
function mgSetSize(w,h){const cv=$('mgcv'),mk=$('mgmk');cv.width=mk.width=w;cv.height=mk.height=h;MG.w=w;MG.h=h;mgLay()}
function mgDoEnhance(){if(!MG)return;if(MG.enhDone){toast('Ya está mejorada. Si quieres repetirlo, usa Deshacer primero');return}toast('Mejorando calidad…');
 setTimeout(()=>{if(!MG)return;try{const g=$('mgcv').getContext('2d',{willReadFrequently:true}),id=g.getImageData(0,0,MG.w,MG.h);MG.hist.push({id:new ImageData(new Uint8ClampedArray(id.data),MG.w,MG.h),enh:MG.enhDone});if(MG.hist.length>4)MG.hist.shift();
  const r=mgEnhanceData(id);mgSetSize(r.width,r.height);$('mgcv').getContext('2d',{willReadFrequently:true}).putImageData(r,0,0);MG.enhDone=true;toast('Calidad mejorada: '+r.width+'×'+r.height+' px')}catch(e){toast('No se pudo mejorar la imagen')}},40)}
function mgUndo(){if(!MG)return;const p=MG.hist.pop();if(!p){toast('No hay nada que deshacer');return}
 if(p.id.width!==MG.w||p.id.height!==MG.h)mgSetSize(p.id.width,p.id.height);$('mgcv').getContext('2d',{willReadFrequently:true}).putImageData(p.id,0,0);MG.enhDone=p.enh;$('mgmk').getContext('2d').clearRect(0,0,MG.w,MG.h)}
function mgLay(){if(!MG)return;const st=$('mgst'),aw=Math.max(60,st.clientWidth-16),ah=Math.max(60,st.clientHeight-16),k=Math.min(aw/MG.w,ah/MG.h),w=Math.max(40,Math.floor(MG.w*k)),h=Math.max(40,Math.floor(MG.h*k)),b=$('mgw');b.style.width=w+'px';b.style.height=h+'px';MG.k=MG.w/w}
function mgUI(){if(!MG)return;$('mgsv').textContent=MG.size;$('mgtv').textContent=MG.tx;$('mgadd').setAttribute('aria-pressed',String(MG.mode==='add'));$('mgdel').setAttribute('aria-pressed',String(MG.mode==='del'))}
function startMg(s){if(!s||!s.img||s.lk||s.fill)return;if(!s.src){toast('La imagen aún se está cargando, intenta de nuevo');return}
 const im=new Image();im.onerror=()=>toast('No se pudo abrir la imagen');
 im.onload=()=>{try{const k=Math.min(1,3000/Math.max(im.naturalWidth,im.naturalHeight)),w=Math.max(1,Math.round(im.naturalWidth*k)),h=Math.max(1,Math.round(im.naturalHeight*k)),cv=$('mgcv'),mk=$('mgmk');
  cv.width=mk.width=w;cv.height=mk.height=h;const g=cv.getContext('2d',{willReadFrequently:true});g.clearRect(0,0,w,h);g.imageSmoothingQuality='high';g.drawImage(im,0,0,w,h);mk.getContext('2d').clearRect(0,0,w,h);
  MG={s,w,h,k:1,size:18,tx:4,mode:'add',enhDone:false,hist:[],pt:null};$('mgsz').value=18;$('mgtx').value=4;$('mgp').hidden=false;$('sbar').hidden=true;mgUI();mgLay();toast('Marca los números con el dedo o usa Detectar texto')}catch(e){MG=null;toast('No se pudo preparar la imagen')}};im.src=s.src}
function closeMg(){$('mgp').hidden=true;MG=null;draw()}
function mgXY(e){const r=$('mgmk').getBoundingClientRect();return[(e.clientX-r.left)/r.width*MG.w,(e.clientY-r.top)/r.height*MG.h]}
function mgStroke(a,b){const g=$('mgmk').getContext('2d');g.save();g.lineCap='round';g.lineJoin='round';g.lineWidth=MG.size*MG.k;
 if(MG.mode==='add'){g.globalCompositeOperation='source-over';g.strokeStyle='rgba(255,40,70,.6)'}else{g.globalCompositeOperation='destination-out';g.strokeStyle='#000'}
 g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0]+.01,b[1]);g.stroke();g.restore()}
function mgDetect(){if(!MG)return;const w=MG.w,h=MG.h,S=Math.min(1,1000/Math.max(w,h)),sw=Math.max(1,Math.round(w*S)),sh=Math.max(1,Math.round(h*S)),c=document.createElement('canvas');c.width=sw;c.height=sh;
 const g=c.getContext('2d',{willReadFrequently:true});g.drawImage($('mgcv'),0,0,sw,sh);const r=mgFind(g.getImageData(0,0,sw,sh).data,sw,sh,MG.tx);
 const id=g.createImageData(sw,sh);for(let i=0;i<r.mask.length;i++)if(r.mask[i]){id.data[i*4]=255;id.data[i*4+1]=40;id.data[i*4+2]=70;id.data[i*4+3]=255}
 g.putImageData(id,0,0);const m=$('mgmk').getContext('2d');m.save();m.globalAlpha=.6;m.imageSmoothingEnabled=true;m.drawImage(c,0,0,w,h);m.restore();
 toast(r.comps?('Se marcaron '+r.comps+' zonas. Quita con "Quitar marca" lo que no sea texto'):'No se detectó texto. Prueba otro Tamaño texto o marca con el dedo')}
function mgMask(){const w=MG.w,h=MG.h,d=$('mgmk').getContext('2d').getImageData(0,0,w,h).data,m=new Uint8Array(w*h);let n=0;for(let i=0;i<m.length;i++)if(d[i*4+3]>40){m[i]=1;n++}
 const r=Math.max(1,Math.round(Math.max(w,h)/900));for(let it=0;it<r&&n;it++){const c=m.slice();for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(c[i])continue;if((x>0&&c[i-1])||(x<w-1&&c[i+1])||(y>0&&c[i-w])||(y<h-1&&c[i+w])){m[i]=1;n++}}}
 return{m,n}}
function mgErase(){if(!MG)return;const r=mgMask();if(!r.n){toast('Primero marca los números con el dedo o usa Detectar texto');return}
 const g=$('mgcv').getContext('2d',{willReadFrequently:true}),id=g.getImageData(0,0,MG.w,MG.h);MG.hist.push({id:new ImageData(new Uint8ClampedArray(id.data),MG.w,MG.h),enh:MG.enhDone});if(MG.hist.length>4)MG.hist.shift();toast('Borrando…');
 setTimeout(()=>{if(!MG)return;try{mgInpaint(id,MG.w,MG.h,r.m);g.putImageData(id,0,0);$('mgmk').getContext('2d').clearRect(0,0,MG.w,MG.h);toast('Listo. Si quedó algún rastro, márcalo y borra otra vez')}catch(e){toast('No se pudo borrar')}},30)}
function mgApply(){if(!MG)return;const s=MG.s;if(!MG.hist.length){closeMg();return}toast('Procesando…');
 setTimeout(()=>{if(!MG)return;try{const cv=$('mgcv'),w=cv.width,h=cv.height,d=cv.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data;let al=false;for(let i=3;i<d.length;i+=16)if(d[i]<250){al=true;break}
  let src=al?cv.toDataURL('image/png'):cv.toDataURL('image/webp',.97);if(!al&&!/^data:image\/webp/.test(src))src=cv.toDataURL('image/jpeg',.97);
  closeMg();sel=[s];prep();const n=sel[0];n.src=src;n.iw=w;n.ih=h;n.id=newImgId();sel=[n];draw();save();toast('Listo (puedes deshacer)')}catch(e){toast('No se pudo aplicar')}},30)}
(()=>{const mk=$('mgmk'),end=()=>{if(MG)MG.pt=null};
 mk.addEventListener('pointerdown',e=>{if(!MG)return;e.preventDefault();try{mk.setPointerCapture(e.pointerId)}catch(_){}MG.pt=mgXY(e);mgStroke(MG.pt,MG.pt)});
 mk.addEventListener('pointermove',e=>{if(!MG||!MG.pt)return;e.preventDefault();const p=mgXY(e);mgStroke(MG.pt,p);MG.pt=p});
 mk.addEventListener('pointerup',end);mk.addEventListener('pointercancel',end);
 $('mgsz').oninput=e=>{if(MG){MG.size=+e.target.value;mgUI()}};$('mgtx').oninput=e=>{if(MG){MG.tx=+e.target.value;mgUI()}};
 $('mgadd').onclick=()=>{if(MG){MG.mode='add';mgUI()}};$('mgdel').onclick=()=>{if(MG){MG.mode='del';mgUI()}};
 $('mgdet').onclick=mgDetect;$('mger').onclick=mgErase;
 $('mgund').onclick=mgUndo;
 $('mgenh').onclick=mgDoEnhance;
 $('mgx').onclick=closeMg;$('mgok').onclick=mgApply;
 addEventListener('resize',()=>{if(MG)mgLay()});addEventListener('keydown',e=>{if(e.key==='Escape'&&MG)closeMg()});
 $('sb-mg').onclick=()=>{const o=sel[0];if(o)startMg(o)};
})();

/* ===== Limpieza de imágenes vacías (fantasmas) ===== */
const BLK=new Map();
function imgBlank(src){if(BLK.has(src))return BLK.get(src);const pr=new Promise(res=>{const im=new Image();im.onload=()=>{try{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0,64,64);const d=g.getImageData(0,0,64,64).data;let mx=0;for(let i=3;i<d.length;i+=4)if(d[i]>mx)mx=d[i];res(mx<3)}catch(e){res(false)}};im.onerror=()=>res(false);im.src=src});BLK.set(src,pr);return pr}
async function purgeGhosts(L){try{const gh=[];for(const s of L){if(!s.img||s.lk||s.txt||s.fill||!s.src||!/^data:image\//.test(s.src))continue;if(await imgBlank(s.src))gh.push(s)}
 if(!gh.length)return 0;const set=new Set(gh);pushU();strokes=strokes.filter(x=>!set.has(x));sel=sel.filter(x=>!set.has(x));draw();save();toast(gh.length===1?'Se eliminó una imagen vacía (fantasma). Puedes deshacer':'Se eliminaron '+gh.length+' imágenes vacías (fantasmas)');return gh.length}catch(e){return 0}}
{const _se=selEnd;selEnd=function(){_se();if(sel.some(s=>s.img&&!s.lk&&!s.txt&&!s.fill))purgeGhosts(sel.slice())}}
setTimeout(()=>purgeGhosts(strokes.slice()),3500);
if(NATIVE){const A=capP('App');if(A&&A.addListener){
 A.addListener('backButton',()=>{if($('drw').classList.contains('on'))closeLib();else if(CR)closeCrop();else if(BG)closeBg();else if(MG)closeMg();else if(window.lzPresBack&&window.lzPresBack());else if(window.exBack&&window.exBack());else if(window.hvClose&&hvClose());else if(window.lzEstBack&&window.lzEstBack());else if(!$('pop').hidden)closePop();else{try{saveNow(true)}catch(e){}A.minimizeApp?A.minimizeApp():A.exitApp()}});
 A.addListener('pause',()=>{try{saveNow(true)}catch(e){}})}}
/* ===== Texto, copiar / cortar / pegar ===== */
let clip=[],pasteN=0,txSz=28;
addEventListener('resize',()=>{tbH=0;sbK=''});
const TSZ=[['P',18],['M',28],['G',44],['XG',72]];
function mkTextImg(t,ff,mid){const FS=64,lines=String(t).split('\n'),f='400 '+FS+'px '+TFONTS[ff||'arial'].s,m=document.createElement('canvas').getContext('2d');m.font=f;
 let w=1;for(const l of lines)w=Math.max(w,m.measureText(l).width);
 const lh=Math.round(FS*1.28),pad=Math.round(FS*.2),cw=Math.ceil(w)+pad*2,ch=lh*lines.length+pad*2,S=Math.max(.2,Math.min(6,4096/cw,4096/ch)),c=document.createElement('canvas');
 c.width=Math.max(1,Math.round(cw*S));c.height=Math.max(1,Math.round(ch*S));const g=c.getContext('2d');g.scale(c.width/cw,c.height/ch);g.font=f;g.fillStyle='#fff';g.textBaseline='middle';g.textAlign=mid?'center':'left';
 lines.forEach((l,i)=>g.fillText(l,mid?cw/2:pad,pad+lh*i+lh/2));
 return{src:c.toDataURL('image/png'),iw:c.width,ih:c.height,cw,ch,FS}}
function askTextBox(val,withSize){return mkDlg(withSize?'Agregar texto':'Editar texto',(b,done)=>{
 const t=document.createElement('textarea');t.rows=4;t.maxLength=2000;t.placeholder='Escribe aquí…';t.value=val||'';b.appendChild(t);let cs=txSz;
 if(withSize){const h=document.createElement('div');h.className='hint';h.textContent='Tamaño del texto';const r=document.createElement('div');r.className='row';const bs=[];
  for(const[n,v]of TSZ){const x=mkBtn(n,()=>{cs=v;txSz=v;bs.forEach(([vv,xx])=>xx.setAttribute('aria-pressed',String(vv===v)))});x.setAttribute('aria-pressed',String(v===cs));bs.push([v,x]);r.appendChild(x)}b.append(h,r)}
 const r2=document.createElement('div');r2.className='row';const ok=mkBtn('Aceptar',()=>done({t:t.value,sz:cs}));r2.append(ok,mkBtn('Cancelar',()=>done(null)));b.appendChild(r2);
 t.onkeydown=e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey))ok.click()};setTimeout(()=>{t.focus();t.setSelectionRange(t.value.length,t.value.length)},60)})}
function putText(txt,sz,x,y){if(!txt||!txt.trim())return;const k=mkTextImg(txt.replace(/\s+$/,'')),f=txRel?sz/view.z/k.FS:teFix().fw,ww=k.cw*f,hh=k.ch*f;
 if(x==null){[x,y]=tw(W/2,(H+tbTop())/2);x-=ww/2}
 const x0=x,y0=y-hh/2,o={img:1,fill:1,txt:1,tx:txt,ff:txFont,id:newImgId(),src:k.src,iw:k.iw,ih:k.ih,cw:k.cw,ch:k.ch,c:color,w:0,p:[x0,y0,x0+ww,y0,x0+ww,y0+hh,x0,y0+hh]};
 pushU();strokes.push(o);sel=[o];setTool('select');draw();save()}
async function addTextAt(x,y){const r=await askTextBox('',true);if(r&&r.t.trim())putText(r.t,r.sz,x,y)}
async function editText(o,keepSel){const r=await askTextBox(o.tx||'',false);if(!r||!r.t.trim()){if(!keepSel){sel=[];draw()}return}
 sel=[o];prep();const n=sel[0],k=mkTextImg(r.t.replace(/\s+$/,'')),P=n.p,Ux=P[2]-P[0],Uy=P[3]-P[1],Vx=P[6]-P[0],Vy=P[7]-P[1],lu=Math.hypot(Ux,Uy)||1,lv=Math.hypot(Vx,Vy)||1,kx=lu/(n.cw||n.iw/2),ky=lv/(n.ch||n.ih/2),nu=k.cw*kx,nv=k.ch*ky,ax=Ux/lu*nu,ay=Uy/lu*nu,bx=Vx/lv*nv,by=Vy/lv*nv;
 n.p=[P[0],P[1],P[0]+ax,P[1]+ay,P[0]+ax+bx,P[1]+ay+by,P[0]+bx,P[1]+by];n.tx=r.t;n.src=k.src;n.iw=k.iw;n.ih=k.ih;n.cw=k.cw;n.ch=k.ch;n.id=newImgId();
 if(!keepSel)sel=[];draw();save()}
function textTap(sx,sy){const[x,y]=tw(sx,sy);for(let i=strokes.length-1;i>=0;i--){const q=strokes[i];if(q.txt&&pip(x,y,q.p)){editText(q,false);return}}addTextAt(x,y)}
function cloneS(q){const c={...q,p:q.p.slice()};if(q.cn)c.cn=cnMove(q.cn,0,0);if(c.img)c.id=newImgId();return c}
function copySel(quiet){if(!sel.length){toast('Primero selecciona algo');return false}
 if(sel.some(q=>q.img&&!q.src)){toast('La imagen aún se está cargando');return false}
 clip=whole(sel).map(cloneS);pasteN=0;
 if(sel.length===1&&sel[0].txt){try{navigator.clipboard&&navigator.clipboard.writeText(sel[0].tx).catch(()=>{})}catch(e){}}
 if(!quiet)toast(clip.length>1?'Copiados '+clip.length+' elementos':'Copiado');updSbar();return true}
function cutSel(){if(copySel(true)){delSel();toast('Cortado')}}
async function pasteClip(){
 if(!clip.length){try{const t=await navigator.clipboard.readText();if(t&&t.trim()){putText(t.trim().slice(0,2000),txSz);return}}catch(e){}toast('No hay nada copiado');return}
 pasteN++;const b=bbox(clip),[cx,cy]=tw(W/2,(H+tbTop())/2),off=(pasteN-1)*22/view.z,dx=cx-(b.x0+b.x1)/2+off,dy=cy-(b.y0+b.y1)/2+off;
 const nw=clip.map(q=>{const c=cloneS(q);c.p=c.p.map((v,i)=>v+(i%2?dy:dx));if(c.cn)c.cn=cnMove(c.cn,dx,dy);if(c.lb&&c.lb.at)c.lb={...c.lb,at:[c.lb.at[0]+dx,c.lb.at[1]+dy]};if(c.er)c.er=c.er.map((v,i)=>i%3===2?v:v+(i%3===1?dy:dx));return c});
 fixBind(nw);pushU();strokes=strokes.concat(nw);sel=nw;if(tool!=='select'&&tool!=='lasso')setTool('select');draw();save();toast('Pegado')}
$('sb-copy').onclick=()=>copySel();$('sb-dup').innerHTML=svgI('dup',19);$('sb-dup').onclick=()=>dupSel();$('sb-cut').onclick=cutSel;$('sb-paste').onclick=pasteClip;
$('cpy').onclick=()=>copySel();$('pst').onclick=pasteClip;
addEventListener('keydown',e=>{if(!(e.ctrlKey||e.metaKey)||e.target!==document.body)return;const k=e.key.toLowerCase();
 if(k==='c'&&sel.length){e.preventDefault();copySel()}else if(k==='x'&&sel.length){e.preventDefault();cutSel()}});
addEventListener('blur',()=>{ptrs.clear();gest=null;panning=false;erasing=false;if(cur&&!cur.sh){cur=null;incOn=false}});
/* ===== Relleno: Predeterminados / Pastel / Tonos ===== */
const PASTEL=[['#F4A3A8','Rojo pastel'],['#F9C4C7','Rojo claro'],['#F7B3A1','Coral pastel'],['#FAC8B8','Salmón'],['#F6C08B','Naranja pastel'],['#FBD5AE','Durazno'],['#FDE0B5','Melón'],['#FBEBC8','Crema'],['#F8E6A0','Amarillo pastel'],['#F6F2A6','Limón pastel'],['#FFF7C2','Vainilla'],['#DDEFA5','Lima pastel'],['#A8DDB5','Verde pastel'],['#B9EBD0','Menta'],['#C9EFB8','Verde claro'],['#D3E8B0','Pistacho'],['#A5DDE0','Turquesa pastel'],['#B5EEF0','Aqua'],['#B8E1F7','Celeste pastel'],['#CDEBFB','Cielo'],['#A9C9F5','Azul pastel'],['#C4D8F9','Azul claro'],['#B7BEF2','Periwinkle'],['#CDCCF6','Lavanda azul'],['#C7B5ED','Violeta pastel'],['#DACCF3','Lavanda'],['#E3C8F0','Lila'],['#EBC1E6','Orquídea'],['#F2B6D0','Rosa pastel'],['#F8C9DE','Rosa chicle'],['#FBDDE8','Rosa claro'],['#F0A8CF','Fucsia pastel'],['#E8D9C3','Arena'],['#F1E7D8','Beige'],['#D5D9E0','Gris pastel'],['#E7EAEF','Gris claro']];
let fillColor=COLORS[2],fillMode='pure';
try{const fp=JSON.parse(localStorage.getItem('lienzo-fillpref')||'null');if(fp){if(/^#[0-9a-f]{6}$/i.test(fp.c||''))fillColor=fp.c;if(fp.m==='pastel'||fp.m==='pure'||fp.m==='tones')fillMode=fp.m}}catch(e){}
const saveFP=()=>{try{localStorage.setItem('lienzo-fillpref',JSON.stringify({c:fillColor,m:fillMode}))}catch(e){}};
function updFillInd(){const b=$('tb-fill');if(b)b.style.boxShadow='inset 0 -4px 0 '+col(fillColor)}
function pickFill(c){fillColor=c;saveFP();updFillInd();
 if(sel.some(s=>s.fill&&!s.txt)){prep();sel.forEach(s=>{if(s.fill&&!s.txt)s.c=c});draw();save()}
 closePop()}
/* Gama completa: cada fila es una familia, de claro a oscuro */
const TONES=[
 ['Rojos','FCE4E4 F5C6C6 EEA0A0 E87979 E34B4B C92D3A 991F32 650D24'],
 ['Rosas','FCE7F0 F7C9DC F2A8C7 EA82B0 E45A99 D63384 AC2369 741544'],
 ['Magentas y fucsias','FCE4F8 F4C4EB E9A1DB D979C7 C64CAF AC2996 861D77 570F50'],
 ['Naranjas','FFF0E0 FFD8B5 FFC18A FFA45C FF8733 F56B16 CC4F0B 8C3205'],
 ['Amarillos','FFFDE7 FFF9B8 FFF176 FFEB3B FDD835 F9C80E D9A900 947000'],
 ['Dorados y ocres','FFF1CC F5DFA5 EBD083 D9B45C C49A36 A77C21 805C16 533A0B'],
 ['Verde lima','F4F9D8 E7F2B0 D5E77D BBDD4D 9CCB29 7BAA1B 5B8014 38520B'],
 ['Verdes','E8F5E9 C8E6C9 A5D6A7 81C784 4CAF50 388E3C 246B32 144421'],
 ['Menta y turquesa','E0F7F1 B9E9DD 91D8C9 68C6B5 3BAE9D 218F80 176D63 0B4842'],
 ['Cianes','E0F7FA B2EBF2 80DEEA 4DD0E1 26C6DA 00ACC1 00838F 004D55'],
 ['Azules','E3F2FD BBDEFB 90CAF9 64B5F6 2196F3 1976D2 1455A0 0D2F59'],
 ['Índigos y azul violeta','E8EAF6 C5CAE9 9FA8DA 7986CB 5C6BC0 3949AB 283593 151B55'],
 ['Violetas y lilas','F3E5F5 E1BEE7 CE93D8 BA68C8 AB47BC 8E24AA 6A1B9A 3E0D5C'],
 ['Marrones y tierras','F3E5D8 E3C6AD CDA889 B98565 A66B45 8D5A3B 69412F 42271D'],
 ['Neutros y grises','FFFFFF F5F5F5 E0E0E0 BDBDBD 9E9E9E 757575 424242 171717']
].map(([n,l])=>[n,l.split(' ').map(h=>'#'+h)]);
const SHADE=['muy claro','claro','suave','medio claro','medio','intenso','oscuro','muy oscuro'];
/* Panel de color común: pestañas, rejilla y color personalizado */
function colorPanel(o){
 const p=el('div','pp clr'),tabs=el('div','fpt'),body=el('div','cbody'),r=el('div','rw2'),ci=el('input'),btns={};
 const sw=(c,nm)=>{const b=el('button','fsw');b.style.background=col(c);b.title=nm;b.dataset.k=c.toLowerCase();b.setAttribute('aria-label',nm);b.onclick=()=>{o.pick(c);mark()};return b};
 const mark=()=>{const cur=String(o.cur()).toLowerCase();body.querySelectorAll('.fsw').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.k===cur)));
  ci.value=/^#[0-9a-f]{6}$/.test(cur)?cur:'#000000'};
 const rend=()=>{const m=o.mode();for(const k in btns)btns[k].setAttribute('aria-pressed',String(k===m));
  body.innerHTML='';body.scrollTop=0;
  if(m==='tones'){for(const[fam,list]of TONES){const g=el('div','tg');list.forEach((c,i)=>g.append(sw(c,fam+', '+SHADE[i])));body.append(el('div','tn',fam),g)}}
  else{const g=el('div','pal');for(const[c,nm]of o.list(m))g.append(sw(c,nm));body.append(g)}
  mark()};
 for(const[k,t]of o.tabs){btns[k]=optBtn(t,()=>{o.setMode(k);rend();placeClr();show()});tabs.append(btns[k])}
 /* al abrir la gama, deja a la vista la familia del color actual */
 const show=()=>{const b=body.querySelector('.fsw[aria-pressed="true"]');if(b&&o.mode()==='tones'){const d=b.getBoundingClientRect().top-body.getBoundingClientRect().top;body.scrollTop+=d-body.clientHeight/2+b.offsetHeight/2}};
 ci.type='color';ci.onchange=()=>{o.pick(ci.value.toUpperCase());mark()};
 r.append(el('span',null,'Personalizado'),ci);p.append(el('div','ph2',o.title),tabs,body,r);
 return{p,sync:()=>{rend();requestAnimationFrame(show)}}}
let clrAt=null;
function placeClr(){const q=$('pop');if(!clrAt||q.hidden)return;q.style.maxHeight=(innerHeight-16)+'px';
 const h=q.offsetHeight,below=innerHeight-clrAt.bottom-14,above=clrAt.top-14;
 q.style.top=(h<=below?clrAt.bottom+6:h<=above?clrAt.top-6-h:Math.max(8,innerHeight-8-h))+'px'}
{const op0=openPop;openPop=function(key,btn){const clr=key==='fill'||key==='col';const r=clr?btn.getBoundingClientRect():null;op0(key,btn);if(clr&&popKey===key){clrAt=r;placeClr()}}}
{const f=colorPanel({title:'Relleno · tipo de color',tabs:[['pure','Predeterminados'],['pastel','Pastel'],['tones','Tonos']],
  mode:()=>fillMode,setMode:m=>{fillMode=m;saveFP()},cur:()=>fillColor,pick:c=>pickFill(c),
  list:m=>m==='pastel'?PASTEL:COLORS.concat(PAL).map((c,i)=>[c,'Color '+(i+1)])});
 PN.fill=f.p;PN.sync.fill=()=>{f.sync();updFillInd()}}
{let m='pure';try{if(localStorage.getItem('lienzo-coltab')==='tones')m='tones'}catch(e){}
 const f=colorPanel({title:'Más colores',tabs:[['pure','Predeterminados'],['tones','Tonos']],
  mode:()=>m,setMode:k=>{m=k;try{localStorage.setItem('lienzo-coltab',k)}catch(e){}},cur:()=>color,pick:c=>pickColor(c),
  list:()=>PAL.map((c,i)=>[c,'Color '+(i+1)])});
 PN.col=f.p;PN.sync.col=f.sync}
$('tb-fill').onclick=e=>{setTool('fill');openPop('fill',e.currentTarget)};
$('sb-fcol').onclick=e=>openPop('fill',e.currentTarget);
updFillInd();
/* ===== Exportar JSON ===== */
/* ===== Botones del Redmi Smart Pen ===== */
const PB={on:true,map:{bottom:['b2','k308'],top:['b4','k309','b32']},last:0,seen:0,pen:false,penT:0,cal:null,ui:null,log:'',t:{}};
try{const q=JSON.parse(localStorage.getItem('lienzo-penbtn2')||'null');if(q){PB.on=q.on!==false;if(q.map&&Array.isArray(q.map.bottom)&&Array.isArray(q.map.top)&&q.map.bottom.length&&q.map.top.length)PB.map={bottom:q.map.bottom.map(String),top:q.map.top.map(String)}}}catch(e){}
const savePB=()=>{try{localStorage.setItem('lienzo-penbtn2',JSON.stringify({on:PB.on,map:PB.map}))}catch(e){}};
const PBW=2|4|8|16|32;
const pbMask=()=>{let m=0;for(const id of PB.map.bottom.concat(PB.map.top))if(/^b\d+$/.test(id))m|=+id.slice(1);return m};
const pbHas=id=>PB.map.bottom.includes(id)||PB.map.top.includes(id);
function penErase(e){return e.pointerType==='pen'&&!!((e.buttons&(PB.on?34&~pbMask():34))||(e.button===5&&!(PB.on&&pbHas('b32'))))}
function penNextColor(){const i=COLORS.findIndex(c=>c.toLowerCase()===String(color).toLowerCase()),n=(i+1)%COLORS.length;color=COLORS[n];pressSw();toast('Color '+(n+1)+' de '+COLORS.length)}
function penAct(w){
 if(w==='bottom'){if(tool==='view')return;const er=tool==='eraser';setTool(er?'pen':'eraser');closePop();toast(er?'Lápiz':'Borrador')}
 else penNextColor()}
function penLog(s){PB.log=s;if(PB.ui)PB.ui()}
function penFire(id){const n=performance.now();if(PB.t[id]&&n-PB.t[id]<300)return false;PB.t[id]=n;
 if(PB.cal){PB.map[PB.cal]=[id];PB.cal=null;savePB();if(PB.ui)PB.ui();return true}
 if(!PB.on)return false;
 if(PB.map.bottom.includes(id)){penAct('bottom');return true}
 if(PB.map.top.includes(id)){penAct('top');return true}
 return false}
function penBtn(e){if(e.pointerType!=='pen')return;PB.pen=true;PB.penT=Date.now();
 const nb=e.buttons&PBW,rise=nb&~PB.last,fall=PB.last&~nb;
 if(rise||fall)penLog(e.type+' buttons='+e.buttons+' button='+e.button);
 PB.last=nb;if(nb)PB.seen|=nb;
 if(rise)for(const b of[2,4,8,16,32])if(rise&b)penFire('b'+b)}
['pointerdown','pointermove','pointerup','pointerover','pointerenter','pointerrawupdate'].forEach(t=>addEventListener(t,penBtn,true));
addEventListener('pointercancel',e=>{if(e.pointerType==='pen')PB.last=0},true);
const penRecent=e=>e.pointerType==='pen'||(Date.now()-PB.penT<1500);
addEventListener('contextmenu',e=>{if(!penRecent(e))return;penLog('contextmenu (botón de barril)');const h=penFire('b2');if(h||PB.on)e.preventDefault()},true);
addEventListener('auxclick',e=>{if(!penRecent(e))return;const id=e.button===1?'b4':e.button===2?'b2':'b'+e.button;penLog('auxclick button='+e.button);if(penFire(id))e.preventDefault()},true);
addEventListener('keydown',e=>{if(e.repeat)return;const tg=e.target;if(tg&&/^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName))return;
 const id=(e.keyCode&&e.keyCode!==229)?'k'+e.keyCode:'c'+(e.code||'')+'|'+(e.key||'');
 if(PB.ui)penLog('tecla key='+e.key+' code='+e.code+' keyCode='+e.keyCode);
 if(PB.cal||pbHas(id)){if(penFire(id))e.preventDefault()}},true);
const pbName=id=>{const n=id.slice(1);return id[0]==='b'?(id==='b2'?'barril (2)':id==='b4'?'central (4)':id==='b32'?'borrador (32)':'botón '+n):id[0]==='k'?'tecla '+n:'tecla '+id.slice(1)};
const pbList=a=>a.map(pbName).join(' / ');
function penDialog(){return mkDlg('Botones del lápiz',(b,done)=>{
 const st=el('div','hint'),lv=el('div','hint');
 const tg=mkBtn('',()=>{PB.on=!PB.on;savePB();$('pbt').setAttribute('aria-pressed',String(PB.on));upd()});
 const upd=()=>{tg.textContent=PB.on?'✔ Botones activados':'✖ Botones desactivados';
  st.textContent='Inferior: '+pbList(PB.map.bottom)+' → lápiz ⇄ borrador. Superior: '+pbList(PB.map.top)+' → siguiente color.'+(PB.cal?' PRESIONA AHORA el botón '+(PB.cal==='bottom'?'INFERIOR':'SUPERIOR')+' del lápiz…':'');
  lv.textContent=(PB.pen?'Lápiz detectado.':'Aún no se detecta el lápiz: acércalo o toca la pantalla.')+' Último evento: '+(PB.log||'ninguno')+'.'+(PB.pen&&!PB.log?' Si al presionar los botones sigue sin aparecer nada, Android/HyperOS no los entrega a esta app.':'')};
 PB.ui=upd;
 const c1=mkBtn('Detectar botón inferior',()=>{PB.cal='bottom';upd()}),c2=mkBtn('Detectar botón superior',()=>{PB.cal='top';upd()}),
  rs=mkBtn('Restablecer',()=>{PB.map={bottom:['b2','k308'],top:['b4','k309','b32']};PB.cal=null;savePB();upd()}),cl=mkBtn('Cerrar',()=>{PB.cal=null;PB.ui=null;done()});
 b.append(tg,st,lv,c1,c2,rs,cl);upd()})}
$('pbt').onclick=()=>{closePop();penDialog()};
$('pbt').setAttribute('aria-pressed',String(PB.on));
let errT=0;const showErr=m=>{const n=Date.now();if(n-errT<4000)return;errT=n;try{toast('Error: '+m)}catch(_){}};
addEventListener('error',e=>showErr(e.message||'desconocido'));addEventListener('unhandledrejection',e=>showErr((e.reason&&e.reason.message)||'desconocido'));
let rawT=0;
if('onpointerrawupdate' in window)addEventListener('pointerrawupdate',e=>{
 if(!cur||!incOn||cur.sh||panning||erasing||selG||lz||ptrs.size!==1||!ptrs.has(e.pointerId))return;
 if(e.timeStamp&&e.timeStamp<=rawT)return;rawT=e.timeStamp||rawT;
 const[x,y]=tw(e.clientX,e.clientY),p=cur.p,n=p.length;
 if(Math.hypot(x-p[n-2],y-p[n-1])*view.z>=.35){p.push(x,y);incDraw()}},{passive:true});
/* ===== Pantalla completa ===== */
(function(){const de=document.documentElement;let t=0;const go=()=>{if(document.fullscreenElement||document.webkitFullscreenElement)return;const n=Date.now();if(n-t<1200)return;t=n;try{const f=de.requestFullscreen||de.webkitRequestFullscreen;if(f){const r=f.call(de,{navigationUI:'hide'});if(r&&r.catch)r.catch(()=>{})}}catch(e){}};
const once=()=>{removeEventListener('pointerup',once,true);go()};addEventListener('pointerup',once,true)})();
/* ===================== v11: APK, importar, HTML, audio, fluidez ===================== */
const isNat=()=>{try{return !!(window.Capacitor&&(Capacitor.isNativePlatform?Capacitor.isNativePlatform():Capacitor.isNative))}catch(e){return false}};
const WV=/; wv\)|Android.*Version\/[\d.]+/.test(navigator.userAgent);
const noteName=()=>{const n=lib&&lib.notes.find(x=>x.id===lib.cur);return n?(n.name.replace(/[^\w\- áéíóúñÁÉÍÓÚÑ]/g,'').trim().replace(/\s+/g,'-')||'lienzo'):'lienzo'};
/* --- 1. Guardar / exportar en APK --- */
async function nativeSave2(blob,name,silent){
 const FS=capP('Filesystem'),SH=capP('Share');let data;
 if(FS&&FS.appendFile&&blob.size>8e6){const STEP=3145728;for(const dir of['DOCUMENTS','EXTERNAL','DATA']){try{const path='InfiNote/'+name;await FS.writeFile({path,data:await blobB64(blob.slice(0,STEP)),directory:dir,recursive:true});for(let o=STEP;o<blob.size;o+=STEP)await FS.appendFile({path,data:await blobB64(blob.slice(o,o+STEP)),directory:dir});if(!silent)toast('Guardado en '+(dir==='DOCUMENTS'?'Documentos':dir==='EXTERNAL'?'el almacenamiento':'los datos de la app')+' → InfiNote/'+name);return true}catch(e){}}}
 try{data=await blobB64(blob)}catch(e){return false}
 if(FS){
  if(SH&&!silent){try{const r=await FS.writeFile({path:name,data,directory:'CACHE'});await SH.share({title:name,url:r.uri,dialogTitle:'Guardar o compartir'});toast('Archivo listo');return true}catch(e){if(e&&/cancel/i.test(String(e.message||e)))return true}}
  for(const dir of['DOCUMENTS','EXTERNAL','DATA']){try{await FS.writeFile({path:'InfiNote/'+name,data,directory:dir,recursive:true});if(!silent)toast('Guardado en '+(dir==='DOCUMENTS'?'Documentos':dir==='EXTERNAL'?'el almacenamiento':'los datos de la app')+' → InfiNote/'+name);return true}catch(e){}}
 }
 try{const f=new File([blob],name,{type:blob.type});if(!silent&&navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:name});return true}}catch(e){if(e&&e.name==='AbortError')return true}
 return false}
function fileFallback(blob,name){dlBlob=blob;dlName=name;
 $('dlt').textContent=name+' — no se pudo guardar directo. Instala en el proyecto: npm i @capacitor/filesystem @capacitor/share @capacitor/browser @capacitor/app y luego npx cap sync android';
 let c=$('dl6');if(!c){c=mkBtn('📋 Copiar contenido',async()=>{try{await navigator.clipboard.writeText(await dlBlob.text());toast('Copiado: pégalo en un archivo nuevo')}catch(e){toast('No se pudo copiar')}});c.id='dl6';$('dl5').before(c)}
 c.hidden=!/json|text|html/.test(blob.type||'');$('dlg').hidden=false}
async function saveFile(blob,name,silent){
 if(isNat()||WV){if(await nativeSave2(blob,name,silent))return}
 try{const d=window.claude?await window.claude.use('downloads'):null;if(d){await d.save({filename:name,data:blob});toast('Archivo listo');return}}catch(err){if(!err||err.code!=='declined')toast('No se pudo guardar el archivo');return}
 if(isNat()||WV){if(!silent)fileFallback(blob,name);return}
 if(silent){const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);return}
 dlBlob=blob;dlName=name;$('dlt').textContent=name;const c=$('dl6');if(c)c.hidden=true;$('dlg').hidden=false}
/* datos de audio / HTML guardados aparte (IndexedDB) */
const blobURL=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)});
function urlBlob(u){const[h,b]=u.split(','),m=/:(.*?);/.exec(h),s=atob(b),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return new Blob([a],{type:m?m[1]:'audio/mpeg'})}
async function noteDataObj(){const L=[];for(const s of strokes){const o={...s,p:s.p.slice()};if(o.img&&!o.src&&o.id)o.src=(await idbGet(o.id))||'';L.push(o)}await hydX(L);
 const nm=lib&&lib.notes.find(n=>n.id===lib.cur);return{format:'lienzo-json',v:1,app:'InfiNote',exported:new Date().toISOString(),name:nm?nm.name:'Nota',view,dark,fill:{color:fillColor,mode:fillMode},strokes:L}}
const _bb=bbox;
bbox=function(L){const r=(L!==undefined&&L!==strokes)?selBB(L):_bb(L);return r};
$('jsn').onclick=async()=>{if(!strokes.length){toast('Dibuja algo antes de exportar');return}
 try{await saveFile(new Blob([JSON.stringify(await noteDataObj())],{type:'application/json'}),noteName()+'.json')}catch(e){toast('No se pudo exportar el JSON')}};
$('htm').onclick=async()=>{if(!strokes.length){toast('Dibuja algo antes de exportar');return}
 try{let h=buildHtml();const j=JSON.stringify(await noteDataObj()).replace(/</g,'\\u003c');
  h=h.replace(/<\/body><\/html>$/,()=>'<script type="application/lienzo+json" id="lienzo-data">'+j+'<\/script></body></html>');
  await saveFile(new Blob([h],{type:'text/html'}),noteName()+'.html')}catch(e){toast('No se pudo exportar el HTML')}};
$('pdf').onclick=async()=>{if(!strokes.length){toast('Dibuja algo antes de exportar');return}
 try{toast('Generando PDF…');let blob=await buildPdf3();
  const b64=await blobB64(new Blob([JSON.stringify(await noteDataObj())]));
  await saveFile(new Blob([blob,'\n%LIENZO:'+b64+'\n'],{type:'application/pdf'}),noteName()+'.pdf')}catch(e){toast('No se pudo crear el PDF')}};
async function buildPng(){const b=bbox(),m=40,x0=b.x0-m,y0=b.y0-m,w=Math.max(b.x1-b.x0+2*m,10),h=Math.max(b.y1-b.y0+2*m,10),bg=dark?'#20242B':'#FAFAF7';
 const mm=/<g id="g">([\s\S]*)<\/g><\/svg><script>/.exec(buildHtml());if(!mm)return null;
 let sc=Math.max(3,4096/Math.max(w,h));sc=Math.min(sc,8192/Math.max(w,h),Math.sqrt(40e6/(w*h)));
 const cw=Math.max(1,Math.round(w*sc)),ch=Math.max(1,Math.round(h*sc)),r=n=>Math.round(n*100)/100;
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+cw+'" height="'+ch+'" viewBox="'+r(x0)+' '+r(y0)+' '+r(w)+' '+r(h)+'"><style>path{fill:none;stroke-linecap:round;stroke-linejoin:round}</style><rect x="'+r(x0)+'" y="'+r(y0)+'" width="'+r(w)+'" height="'+r(h)+'" fill="'+bg+'"/>'+mm[1]+'</svg>';
 const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));
 try{const im=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(new Error('svg'));i.src=url});
  const c=document.createElement('canvas');c.width=cw;c.height=ch;const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,cw,ch);g.drawImage(im,0,0,cw,ch);
  return await new Promise(res=>c.toBlob(res,'image/png'))}finally{URL.revokeObjectURL(url)}}
$('png').onclick=async()=>{if(!strokes.length){toast('Dibuja algo antes de exportar');return}
 try{toast('Generando PNG…');const bl=await buildPng();if(!bl)throw 0;await saveFile(bl,noteName()+'.png')}catch(e){toast('No se pudo crear el PNG')}};
/* --- 2. Importar nota (JSON / HTML / XML / PDF) desde el menú ⋮ de una carpeta --- */
async function importAny(f,fid){
 const nm=f.name.replace(/\.[^.]+$/,'')||'Importado',ext=(f.name.split('.').pop()||'').toLowerCase();let d=null;
 if(ext==='json'){d=JSON.parse(await f.text());if(d&&d.v===2&&d.lib&&d.notes){await importAll({target:{files:[f],value:''}});return true}}
 else if(ext==='html'||ext==='htm'){const t=await f.text(),m=/<script type="application\/lienzo\+json" id="lienzo-data">([\s\S]*?)<\/script>/.exec(t);
  if(m)d=JSON.parse(m[1]);else{const hid=newImgId();await idbPut('h:'+hid,t);const k=mkCard('html',nm,(t.length/1024).toFixed(0)+' KB'),ww=300,hh=ww*k.ih/k.iw;
   d={strokes:[{img:1,lk:1,url:'lienzo-html:'+hid,hid,title:nm,sub:(t.length/1024).toFixed(0)+' KB',id:newImgId(),src:k.src,iw:k.iw,ih:k.ih,c:'#000000',w:0,p:[0,0,ww,0,ww,hh,0,hh]}],view:{x:W/2-150,y:H/2-40,z:1}}}}
 else if(ext==='pdf'){const t=new TextDecoder('latin1').decode(await f.arrayBuffer()),i=t.lastIndexOf('%LIENZO:');if(i<0){toast('Ese PDF no fue exportado desde InfiNote: no tiene datos editables');return false}
  const b64=t.slice(i+8).split('\n')[0].trim(),bin=atob(b64),u8=new Uint8Array(bin.length);for(let k=0;k<bin.length;k++)u8[k]=bin.charCodeAt(k);d=JSON.parse(new TextDecoder().decode(u8))}
 else if(ext==='xml'){const t=await f.text(),m=/<data[^>]*>\s*(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?\s*<\/data>/.exec(t);let j=null;
  if(/<lienzo[\s>]/.test(t)&&m){try{j=JSON.parse(m[1].trim())}catch(_){}}
  if(j&&j.v===2&&j.lib&&j.notes){await importAll({target:{files:[new File([JSON.stringify(j)],'copia.json',{type:'application/json'})],value:''}});return true}
  if(j&&Array.isArray(j.strokes))d=j;
  else{const esc=t.replace(/&/g,'&amp;').replace(/</g,'&lt;'),h='<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="margin:16px;background:#fff;color:#111"><pre style="white-space:pre-wrap;word-break:break-word;font:13px/1.5 ui-monospace,monospace">'+esc+'</pre>',hid=newImgId();
   await idbPut('h:'+hid,h);const kb=(t.length/1024).toFixed(0)+' KB',k=mkCard('html',nm,kb),ww=300,hh=ww*k.ih/k.iw;
   d={strokes:[{img:1,lk:1,url:'lienzo-html:'+hid,hid,title:nm,sub:kb,id:newImgId(),src:k.src,iw:k.iw,ih:k.ih,c:'#000000',w:0,p:[0,0,ww,0,ww,hh,0,hh]}],view:{x:W/2-150,y:H/2-40,z:1}}}}
 else{toast('Formato no compatible. Usa JSON, HTML, XML o PDF');return false}
 if(!d||!Array.isArray(d.strokes))throw 0;
 await dehydX(d.strokes);const id=newId('n');lib.notes.push({id,name:d.name&&ext==='json'?d.name:nm,f:fid||null,t:Date.now()});
 await storeNote(id,{v:1,t:Date.now(),strokes:d.strokes,view:d.view||{x:W/2,y:H/2,z:1},dark:!!d.dark});
 if(fid){const fo=lib.folders.find(x=>x.id===fid);if(fo)fo.open=true}saveLib();renderTree();return true}
function pickImport(fid){const i=document.createElement('input');i.type='file';i.multiple=true;i.accept='.json,.html,.htm,.xml,.pdf,application/json,text/html,text/xml,application/xml,application/pdf';i.style.display='none';document.body.appendChild(i);
 i.onchange=async()=>{let ok=0;for(const f of i.files){try{if(await importAny(f,fid))ok++}catch(e){toast('No se pudo importar «'+f.name+'»')}}i.remove();if(ok)toast(ok+' nota(s) importada(s)')};i.click()}
const FCOL=[['#7aa2f7','Azul'],['#4fc3b0','Turquesa'],['#7fc97f','Verde'],['#e5c04f','Amarillo'],['#f0985a','Naranja'],['#e5706b','Rojo'],['#c58be8','Violeta'],['#ea8ab8','Rosa'],['','Sin color']];
IC.palette='<circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="11" r="1.1" fill="currentColor"/><circle cx="12" cy="7.8" r="1.1" fill="currentColor"/><circle cx="15.5" cy="11" r="1.1" fill="currentColor"/><path d="M9 16.5h6"/>';PKI.c='palette';
function pickFolderColor(f){return mkDlg('Color de carpeta',(b,done)=>{const g=document.createElement('div');g.className='fcg';
  for(const [c,n] of FCOL){const x=document.createElement('button');x.className='fcs'+((f.c||'')===c?' on':'');x.title=n;x.setAttribute('aria-label',n);x.style.setProperty('--c',c||'#3a3a3c');
   if(!c)x.innerHTML='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#cfcfd3" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12"/></svg>';
   x.onclick=()=>{if(c)f.c=c;else delete f.c;saveLib();renderTree();done(c)};g.appendChild(x)}
  b.appendChild(g);const cb=mkBtn('Cancelar',()=>done(undefined));cb.className='pk cancel';b.appendChild(cb);window.__dgCancel=()=>done(undefined)},window.__anc)}
async function folderMenu(f){const v=await askPick(f.name,[{label:'Crear nota',v:'nn'},{label:'Crear subcarpeta',v:'nf'},{label:'Importar nota',v:'im'},{label:'Renombrar',v:'r'},{label:'Cambiar color',v:'c'},{label:'Mover a',v:'m'},{label:'Eliminar carpeta',v:'x'}]);
 if(v==='nn')await newNote(f.id);else if(v==='nf')await newFolder(f.id);else if(v==='im')pickImport(f.id);else if(v==='r')await renameItem('f',f.id);else if(v==='c')await pickFolderColor(f);else if(v==='m')await moveItem('f',f.id);else if(v==='x')await delFolder(f.id)}
const _an=applyNote;applyNote=function(d){_an(d);try{pruneEr()}catch(e){}};
async function newNote(fid){const nm=await askText('Nombre de la nota','Nota nueva');if(!nm)return;
 const id=newId('n');lib.notes.push({id,name:nm,f:fid||null,t:Date.now()});if(fid){const f=lib.folders.find(x=>x.id===fid);if(f)f.open=true}
 await goNote(id);saveNow();renderTree();closeLib()}
/* --- 4. Enlaces: cualquier URL, código HTML o archivo HTML --- */
function mkCard(kind,title,sub){const S=2,W0=560,H0=132,c=document.createElement('canvas');c.width=W0*S;c.height=H0*S;const g=c.getContext('2d');g.scale(S,S);
 rrect(g,2,2,W0-4,H0-4,22);g.fillStyle='#ffffff';g.fill();g.lineWidth=3;g.strokeStyle='#cfd5df';g.stroke();
 rrect(g,18,18,96,96,22);g.fillStyle=kind==='aud'?'#7c3aed':'#e44d26';g.fill();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';
 g.font='700 '+(kind==='aud'?60:40)+'px system-ui,-apple-system,Segoe UI,sans-serif';if(kind==='aud'){g.save();g.translate(38,40);g.scale(2.33,2.33);g.fillStyle='#fff';g.strokeStyle='#fff';g.lineWidth=1.8;g.lineCap='round';rrect(g,9,2,6,12,3);g.fill();g.beginPath();g.arc(12,11,7,0,Math.PI);g.moveTo(12,18);g.lineTo(12,21);g.moveTo(8.5,21);g.lineTo(15.5,21);g.stroke();g.restore()}else g.fillText('</>',66,68);
 g.textAlign='left';g.textBaseline='alphabetic';const mw=W0-164;
 g.font='700 32px system-ui,-apple-system,Segoe UI,sans-serif';g.fillStyle='#1b2330';g.fillText(fitText(g,title||'Sin título',mw),134,62);
 g.font='400 22px system-ui,-apple-system,Segoe UI,sans-serif';g.fillStyle='#667085';g.fillText(fitText(g,(kind==='aud'?'Audio · ':'HTML · ')+(sub||''),mw),134,96);
 return{src:c.toDataURL('image/png'),iw:W0*S,ih:H0*S}}
function placeCard(k,extra){const ww=Math.min(300,(W-40)*.85)/view.z,hh=ww*k.ih/k.iw,[cx,cy]=tw(W/2,H/2+40),x0=cx-ww/2,y0=cy-hh/2;
 const o={img:1,lk:1,id:newImgId(),src:k.src,iw:k.iw,ih:k.ih,c:'#000000',w:0,p:[x0,y0,x0+ww,y0,x0+ww,y0+hh,x0,y0+hh],...extra};pushU();strokes.push(o);sel=[o];setTool('select');draw();save();return o}
function askLink(v){return mkDlg('',(b,done)=>{window.__dgWide=true;
 const u=document.createElement('input');u.type='text';u.maxLength=200000;u.spellcheck=false;u.autocomplete='off';u.placeholder='Pega el enlace o vínculo';u.value=v?v.url:'';
 const go=()=>{const raw=u.value.trim();if(!v&&raw[0]==='<'){done({html:raw,title:'HTML'});return}const nu=normUrl(raw);if(!nu){toast('Enlace no válido');u.focus();return}done({url:nu,title:v?(v.title||''):''})};
 const r=document.createElement('div');r.className='row';const ok=mkBtn('Insertar',go);r.appendChild(ok);b.append(u,r);
 u.onkeydown=e=>{if(e.key==='Enter')go()};window.__dgCancel=()=>done(null);setTimeout(()=>u.focus(),60)},window.__anc)}
$('tb-link').onclick=async()=>{closePop();const r=await askLink();if(!r)return;if(r.html!=null)addHtmlCard(r.html,r.title);else addLink(r.url,r.title)};
function hvClose(){const d=document.getElementById('hv');if(!d)return false;d.remove();return true}
async function openHtml(hid){const h=await getH(hid);if(h==null){toast('No se encontró el HTML');return}hvClose();const s=strokes.find(q=>q.hid===hid);
 const d=document.createElement('div');d.id='hv';d.style.cssText='position:fixed;inset:0;z-index:20;display:flex;flex-direction:column;overflow:auto;background:var(--ui);padding-top:env(safe-area-inset-top,0px)';
 const bar=document.createElement('div');bar.style.cssText='display:flex;gap:8px;align-items:center;padding:6px 8px;border-bottom:1px solid var(--line)';
 const t=document.createElement('b');t.textContent=(s&&s.title)||'HTML';t.style.cssText='flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap';bar.append(mkBtn('✕ Cerrar',hvClose),t);
 const fr=document.createElement('iframe');fr.setAttribute('sandbox','allow-scripts allow-forms allow-modals allow-popups allow-downloads');fr.style.cssText='flex:1;border:0;width:100%;background:#fff';fr.srcdoc=String(h);d.append(bar,fr);document.body.appendChild(d)}
/* --- 5. Audio (MP3, WAV, M4A/AAC) --- */
let AP=null;const fmtT=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function stopAudio(){if(!AP)return;try{AP.a.pause()}catch(e){}URL.revokeObjectURL(AP.u);AP.bar.remove();AP=null}
{const b=document.getElementById('tb-aud');b.onclick=()=>{closePop();document.getElementById('afi').click()};document.getElementById('afi').onchange=e=>{addAudio(e.target.files[0]);e.target.value=''}}
const _ol=openLink;openLink=function(u){if(/^lienzo-html:/.test(u))return openHtml(u.slice(12));if(/^lienzo-audio:/.test(u))return playAudio(u.slice(13));return _ol(u)};
const _el=editLink;editLink=async function(o){if(o.hid||o.aid){const nm=await askText('Nombre',o.title||'');if(!nm)return;sel=[o];prep();const n=sel[0],k=mkCard(n.aid?'aud':'html',nm,n.sub||'');n.title=nm;n.src=k.src;n.iw=k.iw;n.ih=k.ih;n.id=newImgId();draw();save();return}return _el(o)};
/* --- 6. Fluidez al seleccionar: el resto del dibujo se guarda en un bitmap y solo se repinta lo seleccionado --- */
{const _m=selMove;selMove=function(e){const g=selG;if(g&&g.rf)e={clientX:e.clientX,clientY:e.clientY,shiftKey:true};_m(e);if(!g||g.m!=='scale'||!g.i)return;
 try{if(g.rf===undefined){g.rf=boxPlan(g);if(g.rf){g.dyn=false;g.L=null}}if(g.rf)boxReflow(g)}catch(x){g.rf=null;console.error(x)}}}
let SCC=null;const _dn=drawNow;
drawNow=function(R){const g=selG;if(!R&&g&&(g.m==='lasso'||g.m==='marq'||(g.i&&sel.length&&!g.rf))){fastSel(g);return}SCN=null;dropL();if(!R&&g&&g.rf&&g.rf.L.every(t=>t.i>=0)){fastSelOld(g);return}SCC=null;_dn(R)};
let smE=null,smR=0;const _sm=selMove,_se=selEnd;
selMove=function(e){const g=selG;if(g&&(g.m==='move'||g.m==='scale'||g.m==='rot')){smE=e;if(!smR)smR=requestAnimationFrame(()=>{smR=0;const ev=smE;smE=null;if(ev&&selG){selRec(ev);_sm(ev)}})}else _sm(e)};
selEnd=function(){if(smE){const ev=smE;smE=null;if(selG){selRec(ev);_sm(ev)}}_se()};
/* audio / HTML: memoria + IndexedDB + respaldo dentro de la nota */
const AMEM=new Map(),HMEM=new Map();
async function putA(aid,f,ty){const buf=await f.arrayBuffer();AMEM.set(aid,new Blob([buf],{type:ty}));let ok=false;try{ok=await idbPut('a:'+aid,{ty,buf})}catch(e){}return ok}
async function getA(aid){let b=AMEM.get(aid);if(b)return b;let v=null;try{v=await idbGet('a:'+aid)}catch(e){}
 if(v)b=v instanceof Blob?v:new Blob([v.buf],{type:v.ty});else{const s=strokes.find(q=>q.aid===aid&&q.as);if(s)b=urlBlob(s.as)}if(b)AMEM.set(aid,b);return b||null}
async function getH(hid){if(HMEM.has(hid))return HMEM.get(hid);let h=null;try{h=await idbGet('h:'+hid)}catch(e){}if(h==null){const s=strokes.find(q=>q.hid===hid&&q.hs!=null);if(s)h=s.hs}return h}
async function hydX(L){for(const s of L){if(s.aid&&!s.as){const b=await getA(s.aid);if(b)s.as=await blobURL(b)}if(s.hid&&s.hs==null){const h=await getH(s.hid);if(h!=null)s.hs=h}}}
async function dehydX(L){for(const s of L){if(s.as&&s.aid){const b=urlBlob(s.as);AMEM.set(s.aid,b);let ok=false;try{ok=await idbPut('a:'+s.aid,{ty:b.type,buf:await b.arrayBuffer()})}catch(e){}if(ok)delete s.as}
 if(s.hs!=null&&s.hid){HMEM.set(s.hid,s.hs);let ok=false;try{ok=await idbPut('h:'+s.hid,s.hs)}catch(e){}if(ok)delete s.hs}}}
async function addHtmlCard(html,title){const hid=newImgId();HMEM.set(hid,html);let ok=false;try{ok=await idbPut('h:'+hid,html)}catch(e){}
 const sub=(html.length/1024).toFixed(0)+' KB',ex={url:'lienzo-html:'+hid,hid,title,sub};if(!ok)ex.hs=html;placeCard(mkCard('html',title,sub),ex);toast('HTML agregado: tócalo con ✋ o usa «Abrir»')}
async function addAudio(f){if(!f)return;const ext=(f.name.split('.').pop()||'').toLowerCase(),ty=f.type||({mp3:'audio/mpeg',wav:'audio/wav',m4a:'audio/mp4',aac:'audio/aac',ogg:'audio/ogg'})[ext]||'audio/mpeg',aid=newImgId();
 toast('Cargando audio…');let ok=false;try{ok=await putA(aid,f,ty)}catch(e){toast('No se pudo leer el audio');return}
 const title=f.name.replace(/\.[^.]+$/,''),sub=(ext||'audio').toUpperCase()+' · '+(f.size/1048576).toFixed(1)+' MB',ex={url:'lienzo-audio:'+aid,aid,title,sub};if(!ok)ex.as=await blobURL(AMEM.get(aid));
 placeCard(mkCard('aud',title,sub),ex);toast('Audio agregado: muévelo donde quieras; tócalo con ✋ para reproducir')}
async function playAudio(aid){if(AP&&AP.aid===aid){AP.a.paused?AP.a.play():AP.a.pause();return}
 const b=await getA(aid);if(!b){toast('No se encontró el audio');return}stopAudio();
 const u=URL.createObjectURL(b),a=new Audio(u),bar=document.createElement('div');bar.id='apl';
 bar.innerHTML='<button>⏸</button><input type="range" min="0" max="1000" value="0" aria-label="Posición"><span>0:00</span><button>✕</button>';document.body.appendChild(bar);
 const[bp,rg,tm,bx]=bar.children;let seek=false;AP={a,u,aid,bar};
 a.ontimeupdate=()=>{if(!seek&&a.duration)rg.value=a.currentTime/a.duration*1000;tm.textContent=fmtT(a.currentTime)+' / '+fmtT(a.duration)};
 a.onplay=()=>{bp.textContent='⏸'};a.onpause=()=>{bp.textContent='▶'};bp.onclick=()=>a.paused?a.play():a.pause();bx.onclick=stopAudio;
 rg.oninput=()=>{seek=true;if(a.duration)a.currentTime=rg.value/1000*a.duration};rg.onchange=()=>{seek=false};
 a.play().catch(()=>toast('No se pudo reproducir este audio'))}
document.getElementById('tb-aud').onclick=async()=>{closePop();
 const G=window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform()&&window.Capacitor.Plugins.Grabadora;
 if(!G){captureAudio();return}
 let r=null;try{r=await G.grabar()}catch(e){recordAudio();return}
 if(r&&r.data){const bin=atob(r.data),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);addAudio(new File([u],r.nombre||'grabacion.m4a',{type:r.tipo||'audio/mp4'}));return}
 PKI.af='upload';const v=await askPick('La grabadora no devolvió el audio',[{label:'Elegir grabación guardada',v:'af'}],{nc:1});if(v==='af')document.getElementById('afi').click()};
/* ===== v11.2: aerógrafo/lápiz fluidos al mover la selección y goma sin "trazos fantasma" ===== */
function erCov(s,x,y){const e=s&&s.er;if(!e)return false;for(let i=0;i<e.length;i+=3)if(Math.hypot(x-e[i],y-e[i+1])<=e[i+2])return true;return false}
function pruneEr(){let ch=false;const out=[];
 for(const s of strokes){if(s.img||!s.er||!s.er.length){out.push(s);continue}
  const e=s.er,p=s.p,f=(s.t==='ab'?.25:.5)*(s.w||0),st=Math.max(2,(s.w||0)*.5);let vis=false;
  const cov=(x,y)=>{for(let i=0;i<e.length;i+=3)if(Math.hypot(x-e[i],y-e[i+1])+f<=e[i+2]+.01)return true;return false};
  if(p.length<4)vis=!cov(p[0],p[1]);
  else for(let i=0;i<p.length-2&&!vis;i+=2){const ax=p[i],ay=p[i+1],bx=p[i+2],by=p[i+3],n=Math.max(1,Math.ceil(Math.hypot(bx-ax,by-ay)/st));for(let j=0;j<=n;j++)if(!cov(ax+(bx-ax)*j/n,ay+(by-ay)*j/n)){vis=true;break}}
  if(vis)out.push(s);else{ch=true;try{hcDrop(s)}catch(e2){}}}
 if(ch){strokes=out;sel=sel.filter(s=>out.includes(s))}return ch}
function visBB(s){const e=s.er,p=s.p;if(e.length/3*p.length/2>3e5)return null;let x0=1e12,y0=1e12,x1=-1e12,y1=-1e12;
 for(let i=0;i<p.length;i+=2){const x=p[i],y=p[i+1];if(erCov(s,x,y))continue;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 if(x0>x1)return null;const h=(s.w||0)/2;return{x0:x0-h,y0:y0-h,x1:x1+h,y1:y1+h}}
function selBB(L){let x0=1e12,y0=1e12,x1=-1e12,y1=-1e12;for(const s of L){const b=(!s.img&&s.er&&s.er.length&&visBB(s))||bb(s);if(b.x0<x0)x0=b.x0;if(b.x1>x1)x1=b.x1;if(b.y0<y0)y0=b.y0;if(b.y1>y1)y1=b.y1}return{x0,y0,x1,y1}}
let SELMODE=0;const _hit=hit,_sd=selDown;
hit=function(s,x,y,r){if(SELMODE&&!s.img&&s.er&&s.er.length&&erCov(s,x,y))return false;return _hit(s,x,y,r)};
selDown=function(e){SELMODE=1;try{pruneEr();_sd(e)}finally{SELMODE=0}};
function selRec(ev){const[x,y]=tw(ev.clientX,ev.clientY);selG.lx=x;selG.ly=y;selG.sh=!!ev.shiftKey}
function selT(g){if(g.lx==null)return false;const x=g.lx,y=g.ly;let T;
 if(g.m==='move')T={a:1,b:0,c:0,d:1,tx:x-g.x,ty:y-g.y};
 else if(g.m==='rot'){let an=Math.atan2(y-g.cy,x-g.cx)-g.a0;if(g.sh)an=Math.round(an/(Math.PI/12))*Math.PI/12;const co=Math.cos(an),si=Math.sin(an);T={a:co,b:si,c:-si,d:co,tx:g.cx-(co*g.cx-si*g.cy),ty:g.cy-(si*g.cx+co*g.cy)}}
 else{const[ax,ay]=g.A,[qx,qy]=g.C;let fx,fy;if(g.k==='n'||g.k==='s'){fx=1;fy=(y-ay)/(qy-ay||1)}else if(g.k==='e'||g.k==='w'){fy=1;fx=(x-ax)/(qx-ax||1)}else if(g.sh){fx=(x-ax)/(qx-ax||1);fy=(y-ay)/(qy-ay||1)}else{const d=(qx-ax)**2+(qy-ay)**2||1;fx=fy=((x-ax)*(qx-ax)+(y-ay)*(qy-ay))/d}fx=Math.max(.05,fx);fy=Math.max(.05,fy);T={a:fx,b:0,c:0,d:fy,tx:ax*(1-fx),ty:ay*(1-fy)}}
 g.T=T;return true}
function drawSelObj(s){try{s.img?drawImg(s):((s.er&&s.er.length)||s.t==='ab'||s.t==='pc'||s.hl)?hlDraw(s):path(s)}catch(e){ctx.setLineDash([]);ctx.globalAlpha=1}}
function fastSelOld(g){if(g.rf)g.L=null;const k=view.x+'|'+view.y+'|'+view.z+'|'+cv.width+'|'+cv.height+'|'+dark+'|'+strokes.length;
 if(!(SCC&&SCC.g===g&&SCC.k===k)){const kS=strokes,kSel=sel,kG=selG;if(g.i&&sel.length){const st=new Set(sel);strokes=kS.filter(s=>!st.has(s))}sel=[];selG=null;
  try{_dn()}finally{strokes=kS;sel=kSel;selG=kG}
  if(!SCC)SCC={c:document.createElement('canvas')};SCC.c.width=cv.width;SCC.c.height=cv.height;SCC.c.getContext('2d').drawImage(cv,0,0);SCC.g=g;SCC.k=k}
 ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.drawImage(SCC.c,0,0);
 if(g.i&&sel.length){if(g.L===undefined)selLayer(g);
  if(g.L&&selT(g)){const T=g.T,ox=dpr*view.x,oy=dpr*view.y;ctx.setTransform(T.a,T.b,T.c,T.d,ox*(1-T.a)-T.c*oy+dpr*view.z*T.tx,oy*(1-T.d)-T.b*ox+dpr*view.z*T.ty);ctx.drawImage(g.L,0,0);ctx.setTransform(1,0,0,1,0,0)}
  else{ctx.setTransform(dpr*view.z,0,0,dpr*view.z,dpr*view.x,dpr*view.y);ctx.lineCap='round';ctx.lineJoin='round';for(const s of sel)drawSelObj(s);ctx.globalAlpha=1}}
 try{ovl()}catch(e){}}
function captureAudio(){const i=document.createElement('input');i.type='file';i.accept='audio/*';i.setAttribute('capture','');i.style.display='none';document.body.appendChild(i);i.onchange=()=>{const f=i.files[0];i.remove();if(f)addAudio(f)};i.click()}
async function recordAudio(){let st;
 if(!navigator.mediaDevices||!window.MediaRecorder){micHelp();return}
 try{st=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){micHelp();return}
 const mt=['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(t=>MediaRecorder.isTypeSupported(t))||'',rec=new MediaRecorder(st,mt?{mimeType:mt}:undefined),ch=[],t0=Date.now();let tmr;
 rec.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data)};
 const ok=await mkDlg('🎙 Grabando…',(b,done)=>{const tm=document.createElement('div');tm.className='hint';tm.style.fontSize='24px';tm.style.textAlign='center';tm.textContent='0:00';b.appendChild(tm);tmr=setInterval(()=>{tm.textContent=fmtT((Date.now()-t0)/1000)},500);
  const r=document.createElement('div');r.className='row';r.append(mkBtn('⏹ Detener y guardar',()=>done(true)),mkBtn('Cancelar',()=>done(false)));b.appendChild(r);rec.start(1000)});
 clearInterval(tmr);const stp=new Promise(r=>{rec.onstop=r});if(rec.state!=='inactive')rec.stop();await stp;st.getTracks().forEach(t=>t.stop());
 if(!ok||!ch.length)return;const ty=(rec.mimeType||mt||'audio/webm').split(';')[0],d=new Date(),p=n=>String(n).padStart(2,'0');
 addAudio(new File(ch,'Grabación '+p(d.getHours())+'-'+p(d.getMinutes())+'.'+(ty.includes('mp4')?'m4a':'webm'),{type:ty}))}
/* ===== v11.4: lazo mueve imágenes/audio; arrastre por GPU (la selección es una capa que solo se desplaza) ===== */
var SELL=null,SCN=null;
function dropL(){if(SELL){SELL.remove();SELL=null}}
function selLayer(g){g.L=null;if(sel.some(q=>q.lb))return;if(g.m==='scale'&&g.k&&g.k.length===1&&sel.some(q=>q.txt))return;const cl=sel.map((s,i)=>({...s,p:g.base[i],w:g.bw[i],er:g.ber[i]||undefined,cn:(g.bcn&&g.bcn[i])||undefined}));
 let a=1e12,b=1e12,c=-1e12,d=-1e12;for(const s of cl){const q=bb(s);if(q.x0<a)a=q.x0;if(q.y0<b)b=q.y0;if(q.x1>c)c=q.x1;if(q.y1>d)d=q.y1}
 const z=view.z,X0=a*z+view.x,Y0=b*z+view.y,X1=c*z+view.x,Y1=d*z+view.y;if(!(X0>=0&&Y0>=0&&X1<=W&&Y1<=H))return;
 g.R=[Math.max(0,X0-56),Math.max(0,Y0-56),Math.min(W,X1+56),Math.min(H,Y1+56)];
 const L=document.createElement('canvas');L.width=cv.width;L.height=cv.height;const m=ctx;ctx=L.getContext('2d');
 try{ctx.setTransform(dpr*z,0,0,dpr*z,dpr*view.x,dpr*view.y);ctx.lineCap='round';ctx.lineJoin='round';for(const s of cl)drawSelObj(s);ctx.globalAlpha=1}finally{ctx=m}
 g.L=L}
function showL(g){const L=g.L;if(!L.isConnected){L.style.cssText='position:fixed;left:0;top:0;pointer-events:none;display:block;transform-origin:0 0;will-change:transform;width:'+W+'px;height:'+H+'px';cv.after(L);SELL=L}
 if(selT(g)){const T=g.T,ox=view.x,oy=view.y;L.style.transform='matrix('+T.a+','+T.b+','+T.c+','+T.d+','+(ox*(1-T.a)-T.c*oy+view.z*T.tx)+','+(oy*(1-T.d)-T.b*ox+view.z*T.ty)+')'}}
function fastSel(g){const mv=g.i&&sel.length;
 if(mv&&g.L===undefined)selLayer(g);
 if(mv&&!g.L){dropL();return fastSelOld(g)}
 const k=view.x+'|'+view.y+'|'+view.z+'|'+cv.width+'|'+cv.height+'|'+dark+'|'+strokes.length;
 if(SCN&&SCN.g===g&&SCN.k!==k){if(mv){g.L=null;dropL();SCN=null;return fastSelOld(g)}SCN=null}
 if(!(SCN&&SCN.g===g)){const kS=strokes,kSel=sel,kG=selG;let R;
  if(mv){const st=new Set(sel);strokes=kS.filter(s=>!st.has(s));R=g.R}
  sel=[];selG=null;try{_dn(R)}finally{strokes=kS;sel=kSel;selG=kG}SCN={g,k}}
 if(mv)showL(g);
 lctx.setTransform(1,0,0,1,0,0);lctx.clearRect(0,0,lv.width,lv.height);const m=ctx;ctx=lctx;try{ovl()}catch(e){}finally{ctx=m}}
function micHelp(){return mkDlg('🎙 Aquí no se puede grabar',(b,done)=>{const t=document.createElement('div');t.className='hint';t.style.whiteSpace='normal';
 t.textContent='Este visor (por ejemplo Acode) no da acceso al micrófono. Graba con la grabadora del teléfono, guarda la grabación y luego elige «Elegir grabación guardada». En Chrome o en el APK instalado sí graba directo.';
 const r=document.createElement('div');r.className='row';r.style.flexWrap='wrap';
 r.append(mkBtn('📱 Abrir grabadora del teléfono',()=>{done(true);captureAudio()}),mkBtn('📁 Elegir grabación guardada',()=>{done(true);document.getElementById('afi').click()}),mkBtn('Cancelar',()=>done(false)));b.append(t,r)})}

/* ===== Texto escrito directo sobre el lienzo (como Excalidraw): fuentes Manuscrita y Arial ===== */
const TFONTS={hand:{n:'Manuscrita',s:'"Virgil","Segoe Print","Comic Sans MS",cursive'},arial:{n:'Arial',s:'"LienzoSans",Arial,"Liberation Sans",Helvetica,sans-serif'}};
let txFont=(()=>{try{const v=localStorage.getItem('lienzo-txfont');return TFONTS[v]?v:'hand'}catch(e){return'hand'}})();
{const _m=mkTextImg;mkTextImg=function(t,ff,mid){return _m(t,ff||txFont,mid)}}
{const st=document.createElement('style');st.textContent='.te{position:fixed;z-index:40;margin:0;border:0;outline:1.5px dashed rgba(26,86,219,.55);background:transparent;resize:none;overflow:hidden;white-space:pre;box-sizing:border-box;transform-origin:0 0;caret-color:#1a56db;-webkit-text-size-adjust:none;min-width:12px;-webkit-text-fill-color:transparent}.te::selection{-webkit-text-fill-color:transparent;background:rgba(26,86,219,.28)}.te-m{position:fixed;z-index:39;margin:0;white-space:pre;overflow:hidden;box-sizing:border-box;transform-origin:0 0;pointer-events:none;-webkit-text-size-adjust:none;min-width:12px}';document.head.appendChild(st)}
let TE=null,teRaf=0;
const teBar=document.createElement('div');teBar.id='tebar';
teBar.style.cssText='position:fixed;left:8px;right:8px;display:none;flex-wrap:wrap;gap:6px;align-items:center;z-index:41;padding:6px;border-radius:12px;background:var(--ui);color:var(--ui-t);border:1px solid var(--line);box-shadow:0 4px 18px rgba(0,0,0,.25);font:600 13px system-ui,sans-serif';
const teBtn=(txt,fn,fam)=>{const b=document.createElement('button');b.textContent=txt;b.style.cssText='flex:none;min-height:34px;padding:0 12px;border-radius:9px;border:1px solid var(--line);background:transparent;color:inherit;font:inherit'+(fam?';font-family:'+fam:'');
 b.addEventListener('pointerdown',ev=>{ev.preventDefault();if(TE)TE.barDown=1});b.onclick=()=>{fn();if(TE){TE.barDown=0;try{TE.el.focus()}catch(e){}}};teBar.appendChild(b);return b};
const TE_SIZES=[8,9,10,11,12,14,16,18,20,22,24,26,28,36,48,72];
let txRel=(()=>{try{return localStorage.getItem('lienzo-txrel')!=='0'}catch(e){return true}})(),txHl=(()=>{try{return localStorage.getItem('lienzo-txhl')||'#E9AA00'}catch(e){return'#E9AA00'}})();
/* orden: tipo de letra, Rel, tamaño, negrita, resaltado */
const teFBt=teBtn('',()=>teDrop('font',teFBt));teFBt.title='Tipo de letra';
const teRB=teBtn('',()=>teRelToggle());teRB.title='Tamaño relativo a la pantalla';teRB.setAttribute('role','switch');
teRB.innerHTML='Rel<i style="position:relative;width:28px;height:16px;border-radius:8px;flex:none"><i style="position:absolute;top:2px;left:2px;width:12px;height:12px;border-radius:50%;background:#fff;transition:transform .15s"></i></i>';
const teZB=teBtn('',()=>teDrop('size',teZB));teZB.title='Tamaño de letra';
const teBB=teBtn('N',()=>teBold());teBB.title='Negrita';teBB.setAttribute('aria-label','Negrita');
const teHB=teBtn('',()=>teDrop('hi',teHB));teHB.title='Resaltar';teHB.setAttribute('aria-label','Resaltar');
teHB.innerHTML='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11l-4 4v3h5l3-3M9 11l7-7 5 5-7 7-5-5z"/></svg><i style="display:block;width:20px;height:4px;border-radius:2px"></i>';
teHB.style.flexDirection='column';teHB.style.gap='1px';
const teDD=document.createElement('div');teDD.hidden=true;teDD.style.cssText='position:absolute;top:calc(100% + 6px);left:0;display:none;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;padding:5px;border-radius:12px;background:var(--ui);border:1px solid var(--line);box-shadow:0 8px 24px rgba(0,0,0,.35)';teBar.appendChild(teDD);
let teDDk='';
document.body.appendChild(teBar);
/* barra de texto: una sola fila compacta y centrada, en celular y tablet */
function teBarLayout(){const tab=Math.min(screen.width,screen.height)>=600;
 Object.assign(teBar.style,{left:'50%',right:'auto',transform:'translateX(-50%)',width:'max-content',maxWidth:'calc(100vw - 12px)',flexWrap:'nowrap',gap:tab?'6px':'4px',padding:tab?'6px':'5px',borderRadius:'14px'});
 for(const b of teBar.querySelectorAll(':scope>button'))Object.assign(b.style,{display:b.hidden?'none':'inline-flex',alignItems:'center',justifyContent:'center',height:tab?'38px':'34px',minHeight:'0',minWidth:tab?'40px':'34px',padding:'0 '+(tab?'11px':'8px'),gap:b===teHB?'1px':'5px',fontSize:b===teBB?'16px':'13px',whiteSpace:'nowrap'});
 teBB.style.fontWeight='900'}
function teDrop(key,btn){const same=key&&teDDk===key;teDD.hidden=true;teDD.style.display='none';teDD.textContent='';teDDk='';if(!key||same||!TE)return;
 closePop();teDDk=key;const q=teCur();
 const item=(txt,fn,on,fam)=>{const b=teBtn(txt,()=>{fn();teDrop(null)},fam);b.style.border='0';teOn(b,on);teDD.appendChild(b);return b};
 teDD.hidden=false;
 if(key==='hi'){/* los tonos de «Más colores», sin nombres. Vertical: una familia por fila; si falta alto (horizontal): una por columna */
  const d=Math.min(screen.width,screen.height)>=600?24:21,free=(window.visualViewport?visualViewport.height:innerHeight)-teBar.getBoundingClientRect().bottom-14,land=free<TONES.length*(d+3)+50&&innerWidth>=TONES.length*(d+3)+28;
  Object.assign(teDD.style,{display:'grid',gap:'3px',padding:'7px',width:'max-content',gridAutoFlow:land?'column':'row',gridTemplateColumns:land?'repeat('+TONES.length+','+d+'px)':'repeat(8,'+d+'px)',gridTemplateRows:land?'repeat(8,'+d+'px) 26px':''});
  for(const[n,l]of TONES)l.forEach((c,k)=>{const on=(q.h||'').toUpperCase()===c,b=item('',()=>teHi(c),false);b.style.cssText+=';width:'+d+'px;height:'+d+'px;min-height:0;padding:0;border-radius:6px;border:1px solid var(--line);background:'+c+(on?';outline:2px solid var(--ui-t);outline-offset:0':'');b.setAttribute('aria-label',n+', '+SHADE[k])});
  const x=item('Sin resaltado',()=>teHi(null),false);Object.assign(x.style,{gridColumn:'1/-1',gridRow:land?'9':'auto',minHeight:'26px',border:'1px solid var(--line)',fontSize:'12px'})}
 else{Object.assign(teDD.style,{display:'flex',flexDirection:'column',gap:'2px',padding:'5px',width:key==='size'?'64px':'140px'});
  if(key==='font')for(const k in TFONTS)item(TFONTS[k].n,()=>teSetF(k),k===TE.ff,TFONTS[k].s).style.flex='none';
  else{const cur=teSize();for(const v of TE_SIZES){const b=item(String(v),()=>teSetS(v),v===cur);b.style.flex='none';if(v===cur)setTimeout(()=>{teDD.scrollTop=b.offsetTop-60},0)}}}
 const vh=window.visualViewport?visualViewport.height:innerHeight,r=teBar.getBoundingClientRect(),w=teDD.offsetWidth;
 teDD.style.left=(Math.max(8,Math.min(r.left+btn.offsetLeft,innerWidth-w-8))-r.left-1)+'px';
 teDD.style.maxHeight=Math.max(110,Math.min(key==='hi'?460:360,vh-r.bottom-14))+'px'}
/* paleta de colores abierta mientras se escribe: debajo de la barra, nunca encima; si no hay sitio, la barra se aparta */
function tePlacePop(){const pop=$('pop');if(!TE||!pop||pop.hidden)return;teBar.style.visibility='';
 const vh=window.visualViewport?visualViewport.height:innerHeight,r=teBar.getBoundingClientRect();let top=r.bottom+8,room=vh-top-8;
 if(room<220){teBar.style.visibility='hidden';top=tbTop()+6;room=vh-top-8}
 pop.style.boxSizing='border-box';pop.style.zIndex='43';pop.style.top=top+'px';pop.style.maxHeight=Math.max(120,Math.min(640,room))+'px'}
{const _op=openPop,_cp=closePop;openPop=function(k,btn){if(TE)teDrop(null);_op(k,btn);tePlacePop()};closePop=function(){_cp();teBar.style.visibility='';const p=$('pop');if(p)p.style.zIndex=p.style.boxSizing=''}}
addEventListener('resize',()=>{if(TE){teBarLayout();tePlacePop()}});
if(window.visualViewport)visualViewport.addEventListener('resize',()=>{if(TE)tePlacePop()});
function teSizes(open){teZL.hidden=!open;teZL.style.display=open?'flex':'none';if(!open)return;closePop();teZL.style.left=teZB.offsetLeft+'px';const vh=window.visualViewport?visualViewport.height:innerHeight,r=teBar.getBoundingClientRect();teZL.style.maxHeight=Math.max(120,vh-r.bottom-12)+'px';const cur=teZI[teSize()];teZL.scrollTop=cur?cur.offsetTop-40:0}
/* Modo fijo: se guarda por nota el tamaño real en el lienzo del número elegido; no cambia con el zoom */
const TE_FIX=new Map();
const teFKey=()=>'lienzo-txfix:'+((typeof lib==='object'&&lib&&lib.cur)||'');
function teSetFix(fw,n){const k=teFKey(),v={fw,n};TE_FIX.set(k,v);try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}return v}
function teFix(){const k=teFKey();let v=TE_FIX.get(k);if(!v){try{v=JSON.parse(localStorage.getItem(k))}catch(e){}if(v&&v.fw>0&&v.n>0)TE_FIX.set(k,v);else v=teSetFix(txSz/view.z/64,txSz)}return v}
const teNewFw=()=>txRel?28/view.z/64:teFix().fw;
const teSize=()=>{if(txRel)return Math.round(TE.fw*64*view.z);const f=teFix();return Math.round(TE.fw/f.fw*f.n)};
function teOn(b,on){b.style.background=on?'var(--acc)':'transparent';b.style.color=on?'var(--acc-t)':'inherit';b.setAttribute('aria-pressed',String(!!on))}
const teRange=()=>[TE.el.selectionStart,TE.el.selectionEnd];
/* estilo que se ve en la selección o donde está el cursor */
function teCur(){const[i,j]=teRange(),T=TE;if(j>i){const L=T.a.slice(i,j);return{b:L.every(q=>q.b),h:L.every(q=>q.h)?L[0].h:null}}
 return T.pend&&T.pendAt===i?T.pend:(T.a[i-1]||T.a[i]||{c:null,h:null,b:0})}
function teRefBar(){if(!TE)return;const T=TE,q=teCur(),F=TFONTS[T.ff],s=teSize();
 const lab=F.n+' ▾';if(teFBt.textContent!==lab)teFBt.textContent=lab;teFBt.style.fontFamily=F.s;
 teOn(teBB,q.b);teBB.hidden=teHB.hidden=!!T.lbl;
 teHB.lastElementChild.style.background=col(q.h||txHl);teHB.style.background=q.h?'color-mix(in srgb,var(--acc) 30%,transparent)':'transparent';
 teRB.setAttribute('aria-checked',String(txRel));const sw=teRB.querySelector('i');sw.style.background=txRel?'var(--acc)':'#7a828c';sw.firstChild.style.transform=txRel?'translateX(12px)':'none';sw.firstChild.style.background=txRel?'var(--acc-t)':'#fff';
 teZB.disabled=txRel;teZB.style.opacity=txRel?'.4':'1';teZB.textContent=s+' ▾';teBarLayout()}
function teApply(fn){const[i,j]=teRange(),T=TE;if(j>i){for(let k=i;k<j;k++)T.a[k]=fn({...T.a[k]})}else{T.pend=fn({...teCur()});T.pendAt=i}teMirror();teRefBar()}
function teBold(){if(!TE)return;const v=teCur().b?0:1;teApply(q=>({c:q.c||null,h:q.h||null,b:v}))}
function teColor(c){const T=TE;if(!T)return;T.barDown=0;closePop();const[i,j]=teRange(),n=T.el.value.length;
 if(!n||(i===0&&j===n)){T.c=c;T.pend=null;for(const q of T.a)q.c=null;if(!T.o){color=c;pressSw()}teMirror();teRefBar()}
 else teApply(q=>({h:q.h||null,b:q.b?1:0,c:c===T.c?null:c}));
 try{T.el.focus({preventScroll:true})}catch(e){}}
/* Resaltar: pinta la selección; sin selección, todo el texto y lo que se siga escribiendo. c=null lo quita */
function teHi(c){const T=TE;if(!T)return;const[i,j]=teRange();if(c){txHl=c;try{localStorage.setItem('lienzo-txhl',c)}catch(e){}}
 if(j>i)teApply(q=>({c:q.c||null,h:c,b:q.b?1:0}));
 else{const cur=teCur();for(const q of T.a)q.h=c;T.pend={c:cur.c||null,h:c,b:cur.b?1:0};T.pendAt=i;teMirror();teRefBar()}}
function teRelToggle(){if(!TE)return;const screen=Math.round(TE.fw*64*view.z);let had=false;try{had=TE_FIX.has(teFKey())||!!localStorage.getItem(teFKey())}catch(e){}
 txRel=!txRel;teDrop(null);try{localStorage.setItem('lienzo-txrel',txRel?'1':'0')}catch(e){}
 /* al apagarlo vuelve el tamaño que ya estaba elegido; si nunca se eligió, se queda el que se ve ahora */
 if(!txRel&&!had)teSetFix(TE.fw,TE_SIZES.reduce((m,v)=>Math.abs(v-screen)<Math.abs(m-screen)?v:m));
 if(!TE.o){TE.fw=teNewFw();TE.lfs=-1}teStyle();teRefBar()}
function teSetF(k){if(!TE)return;TE.ff=k;txFont=k;try{localStorage.setItem('lienzo-txfont',k)}catch(e){}TE.lfs=-1;teStyle();teMirror();teRefBar()}
function teSetS(v){if(!TE||txRel)return;TE.fw=teSetFix(v/view.z/64,v).fw;txSz=v;TE.lfs=-1;teStyle();teRefBar();setTimeout(teReveal,30)}
/* capa que muestra colores, resaltado y negrita debajo de la caja de escritura (la negrita va por contorno: no cambia anchos) */
function teMirror(){const T=TE;if(!T)return;const m=T.m,v=T.el.value;m.textContent='';
 const g=document.createElement('canvas').getContext('2d');g.font='400 64px '+TFONTS[T.ff].s;g.textBaseline='middle';const bands=v.split('\n').map(l=>hlBand(g,l));g.textBaseline='alphabetic';const fm=g.measureText('x'),top=(82-fm.fontBoundingBoxAscent-fm.fontBoundingBoxDescent)/2,em=u=>(u/64)+'em';
 for(let i=0;i<v.length;){const q=T.a[i];let k=i+1;while(k<v.length&&v[k-1]!=='\n'&&T.a[k].c===q.c&&T.a[k].h===q.h&&T.a[k].b===q.b)k++;
  const band=bands[v.slice(0,i).split('\n').length-1],x=document.createElement('span'),c=col(q.c||T.c);const tx=document.createElement('span');tx.textContent=v.slice(i,k);tx.style.position='relative';x.appendChild(tx);x.style.color=c;if(q.b)x.style.webkitTextStroke='0.045em '+c;if(q.h){const h='color-mix(in srgb,'+col(q.h)+' '+hlA(col(q.h))*100+'%,transparent)';x.style.padding='.5em 0';x.style.background='linear-gradient('+h+','+h+') no-repeat 0 '+em(band.T-top+32)+' / 100% '+em(band.B-band.T)}m.appendChild(x);i=k}
 m.appendChild(document.createTextNode('\u200b'))}
/* al escribir o borrar, los estilos siguen a sus letras */
function teSync(){const T=TE,v=T.el.value,o=T.v;if(v===o)return;let p=0,q=0;const max=Math.min(v.length,o.length),end=T.el.selectionEnd;
 while(p<max&&p<end&&v[p]===o[p])p++;while(q<max-p&&v[v.length-1-q]===o[o.length-1-q])q++;
 while(p<max-q&&v[p]===o[p])p++;
 const del=o.length-p-q,ins=v.length-p-q,usePend=T.pend&&T.pendAt===p,st=usePend?T.pend:((del?T.a[p]:T.a[p-1]||T.a[p])||{c:null,h:null,b:0});
 T.a.splice(p,del,...Array.from({length:ins},()=>({c:st.c||null,h:st.h||null,b:st.b?1:0})));if(usePend)T.pendAt=p+ins;T.v=v}
document.addEventListener('selectionchange',()=>{if(TE&&document.activeElement===TE.el){if(TE.el.value===TE.v)teRefBar()}});
/* tocar los colores de arriba no debe cerrar la caja ni perder la selección */
for(const id of['tcols','tb-more-c','pop'])$(id)&&$(id).addEventListener('pointerdown',e=>{if(TE){TE.barDown=1;if(!e.target.closest('input'))e.preventDefault()}},true);
/* texto dentro de una figura: salta de línea y la caja crece sola */
function boxStart(box){const T=TE;if(!T||!box||box.nt)return;const b=bb0box(box),p=box.p;let a=0;for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)a+=p[j]*p[i+1]-p[i]*p[j+1];
 T.box0=T.boxCur=box;T.bx=b;T.rf=Math.abs(a/2)/((b.x1-b.x0)*(b.y1-b.y0)||1)>.85?.94:.7;T.center=1;T.wx=(b.x0+b.x1)/2;T.wy=(b.y0+b.y1)/2;
 T.el.wrap='soft';T.el.style.textAlign='center';for(const e of[T.el,T.m]){e.style.whiteSpace='pre-wrap';e.style.overflowWrap='break-word';e.style.boxSizing='border-box'}T.lfs=-1;teStyle();boxGrow()}
function bb0box(s){const p=s.p;let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;for(let i=0;i<p.length;i+=2){x0=Math.min(x0,p[i]);x1=Math.max(x1,p[i]);y0=Math.min(y0,p[i+1]);y1=Math.max(y1,p[i+1])}return{x0,y0,x1,y1}}
function boxW(T){return Math.max((T.bx.x1-T.bx.x0)*T.rf,T.fw*70)}
/* inserta los saltos de línea donde el texto ya no cabe (respeta los colores por letra) */
function boxWrap(T,v){const g=document.createElement('canvas').getContext('2d');g.font='400 64px '+TFONTS[T.ff].s;const max=boxW(T)/T.fw-26,a=T.a.slice(0,v.length);let out='',A=[],line='',i=0;
 for(const tok of v.split(/(\n| +)/)){const n=tok.length;if(!n)continue;const st=a.slice(i,i+n);i+=n;
  if(tok==='\n'){out+=tok;A.push(...st);line='';continue}
  if(g.measureText(line+tok).width<=max){out+=tok;A.push(...st);line+=tok;continue}
  if(tok[0]===' '){out+='\n';A.push(st[0]);line='';continue}
  if(line){out=out.replace(/ $/,'\n');if(!out.endsWith('\n')){out+='\n';A.push(st[0])}line=''}
  for(let k=0;k<n;k++){if(line&&g.measureText(line+tok[k]).width>max){out+='\n';A.push(st[k]);line=''}out+=tok[k];A.push(st[k]);line+=tok[k]}}
 return{t:out,a:A}}
function boxGrow(){const T=TE;if(!T||!T.box0)return;const n=boxWrap(T,T.el.value||' ').t.split('\n').length,h0=T.bx.y1-T.bx.y0,need=(82*n+26)*T.fw/(T.rf>.8?.94:.7),k=Math.max(1,need/(h0||1));
 const i=strokes.indexOf(T.boxCur);if(i<0)return;const o=k>1.001?{...T.box0,p:T.box0.p.map((v,j)=>j%2?T.bx.y0+(v-T.bx.y0)*k:v)}:T.box0;
 T.wy=T.bx.y0+h0*k/2;if(o===T.boxCur)return;T.boxCur=strokes[i]=o;T.grow=o===T.box0?null:o;relink();draw()}
function teFit(){const T=TE,e=T.el;if(T.box0){e.style.width=(boxW(T)*view.z)+'px';e.style.height='0px';e.style.height=e.scrollHeight+'px';return}
 e.style.width='0px';e.style.height='0px';e.style.width=(e.scrollWidth+3)+'px';e.style.height=e.scrollHeight+'px'}
function teStyle(){const T=TE;if(!T)return;const e=T.el,fs=T.fw*64*view.z,F=TFONTS[T.ff],sx=T.wx*view.z+view.x,sy=T.wy*view.z+view.y;
 if(T.lfs!==fs){T.lfs=fs;e.style.font='400 '+fs+'px '+F.s;e.style.lineHeight=(fs*1.28)+'px';e.style.padding=(fs*.2)+'px';teFit()}
 e.style.left=sx+'px';e.style.top=sy+'px';e.style.transform=T.center?'translate(-50%,-50%)':T.ang?'rotate('+T.ang+'rad)':'';e.style.color=col(T.c);teBar.style.top=(tbTop()+8)+'px';
 const m=T.m;for(const k of['font','lineHeight','padding','left','top','width','height','transform','textAlign'])if(m.style[k]!==e.style[k])m.style[k]=e.style[k]}
function teLoop(){if(!TE)return;teStyle();teRaf=requestAnimationFrame(teLoop)}
function teReveal(){if(!TE)return;const vh=window.visualViewport?visualViewport.height:innerHeight,r=TE.el.getBoundingClientRect(),lim=vh-28,top0=Math.max(tbTop()+64,teBar.getBoundingClientRect().bottom+10);let d=0;if(r.bottom>lim)d=r.bottom-lim;if(r.top-d<top0)d=Math.min(d,r.top-top0);if(d>1){view.y-=d;TE.shifted=1;draw()}}
if(window.visualViewport)visualViewport.addEventListener('resize',()=>setTimeout(teReveal,60));
function teOpen(o,sx,sy){
 let prevEl=null;if(TE){prevEl=TE.el;teCommit(true)}
 let T;
 if(o){const P=o.p,Ux=P[2]-P[0],Uy=P[3]-P[1],lu=Math.hypot(Ux,Uy)||1;T={o,wx:P[0],wy:P[1],ang:Math.atan2(Uy,Ux),fw:lu/(o.cw||o.iw/2),ff:o.ff||'arial',c:o.c,t:o.tx||''}}
 else{const fw=teNewFw(),[x,y]=tw(sx,sy);T={o:null,wx:x-.2*64*fw,wy:y-.84*64*fw,ang:0,fw,ff:txFont,c:color,t:''}}
 T.fw0=T.fw;T.ff0=T.ff;T.t0=T.t;T.c0=T.c;T.rs0=JSON.stringify((o&&o.rs)||null);T.a=rsToArr(o&&o.rs,T.t.length);T.v=T.t;T.pend=null;T.lfs=-1;T.vy0=view.y;
 const e=document.createElement('textarea');e.className='te';e.wrap='off';e.spellcheck=false;e.rows=1;e.value=T.t;e.setAttribute('autocomplete','off');e.setAttribute('autocorrect','off');
 document.body.appendChild(e);T.el=e;{const m=document.createElement('div');m.className='te-m';m.setAttribute('aria-hidden','true');e.before(m);T.m=m}TE=T;teDrop(null);teMirror();
 if(o){T.orig=strokes.slice();strokes=strokes.filter(q=>q!==o);sel=[];draw()}
 e.addEventListener('input',()=>{if(TE&&TE.el===e){teSync();boxGrow();teMirror();teFit();teReveal();teRefBar()}});
 e.addEventListener('keydown',ev=>{if(ev.key==='Escape'){ev.preventDefault();teCommit()}else if(ev.key==='Enter'&&(ev.ctrlKey||ev.metaKey)){ev.preventDefault();teCommit()}ev.stopPropagation()});
 e.addEventListener('blur',()=>setTimeout(()=>{if(TE&&TE.el===e&&!TE.barDown&&!TE.hold&&document.activeElement!==e)teCommit()},180));
 teBar.style.display='flex';teStyle();teRefBar();try{$('tcols').scrollIntoView({inline:'center',block:'nearest'})}catch(_){}
 e.focus({preventScroll:true});try{e.setSelectionRange(e.value.length,e.value.length)}catch(_){}if(prevEl){prevEl.previousSibling&&prevEl.previousSibling.className==='te-m'&&prevEl.previousSibling.remove();prevEl.remove()}
 cancelAnimationFrame(teRaf);teRaf=requestAnimationFrame(teLoop);
 setTimeout(teReveal,320);setTimeout(teReveal,750)}
function teCommit(keepEl){const T=TE;if(!T)return;TE=null;cancelAnimationFrame(teRaf);if(!keepEl){kbHold=Date.now()+700;if(T.vy0!=null&&T.shifted){const y0=T.vy0,y1=view.y,t0=performance.now(),st=n=>{const k=Math.min(1,(n-t0)/220),e=1-Math.pow(1-k,3);view.y=y1+(y0-y1)*e;draw();if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)}}let txt=T.el.value.replace(/\s+$/,''),empty=!txt.trim();if(T.box0&&!empty&&!keepEl){T.ob=txt;const w=boxWrap(T,txt);txt=w.t;T.a=w.a}if(!keepEl){T.m.remove();T.el.remove();teBar.style.display='none';teBar.style.visibility='';teDrop(null);closePop()}
 {const a=T.a.slice(0,txt.length),c=a.length&&a[0].c;if(c&&a.every(q=>q.c===c)){T.c=c;for(const q of a)q.c=null}T.rs=arrToRs(a)}
 if(T.o)strokes=T.orig;else if(T.grow){const i=strokes.indexOf(T.boxCur);if(i>=0)strokes[i]=T.box0;relink()}
 if(T.lbl){lbApply(T,txt,empty);return}
 if(T.o&&!empty&&txt===T.t0&&T.ff===T.ff0&&T.c===T.c0&&JSON.stringify(T.rs)===T.rs0&&Math.abs(T.fw-T.fw0)<1e-9){draw();return}
 if(!T.o&&empty){draw();return}
 teMake(T,txt,empty)}
const teFontsLoad=()=>Promise.all(Object.values(TFONTS).map(F=>document.fonts.load('400 64px '+F.s.split(',')[0])));
const teFontsOK=()=>{try{return Object.values(TFONTS).every(F=>document.fonts.check('400 64px '+F.s.split(',')[0]))}catch(e){return true}};
function teMake(T,txt,empty){if(teFontsOK())return teMakeNow(T,txt,empty);teFontsLoad().then(()=>teMakeNow(T,txt,empty),()=>teMakeNow(T,txt,empty))}
function teMakeNow(T,txt,empty){
 const k=empty?null:mkTextImg(txt,T.ff,!!T.box0);
 let p=null;if(k){const ww=k.cw*T.fw,hh=k.ch*T.fw,ux=Math.cos(T.ang),uy=Math.sin(T.ang),vx=-uy,vy=ux;if(T.center){T.wx-=ww/2;T.wy-=hh/2;T.center=0}p=[T.wx,T.wy,T.wx+ux*ww,T.wy+uy*ww,T.wx+ux*ww+vx*hh,T.wy+uy*ww+vy*hh,T.wx+vx*hh,T.wy+vy*hh].map(v=>Math.round(v*1e4)/1e4)}
 pushU();
 if(T.box0&&T.grow){const i=strokes.indexOf(T.box0);if(i>=0){strokes[i]=T.grow;relink()}}
 const keepTool=tool!=='select'&&tool!=='lasso';
 if(T.o){const i=strokes.indexOf(T.o);if(empty){if(i>=0)strokes.splice(i,1);sel=[]}else{const n={...T.o,p,tx:txt,ff:T.ff,c:T.c,src:k.src,iw:k.iw,ih:k.ih,cw:k.cw,ch:k.ch,id:newImgId()};if(T.rs)n.rs=T.rs;else delete n.rs;if(T.box0){n.al='c';if(T.ob!=null){n.ob=T.ob;n.ov=txt}}if(i>=0)strokes[i]=n;else strokes.push(n);sel=keepTool?[]:[n]}}
 else{const o={img:1,fill:1,txt:1,tx:txt,ff:T.ff,id:newImgId(),src:k.src,iw:k.iw,ih:k.ih,cw:k.cw,ch:k.ch,c:T.c,w:0,p};if(T.rs)o.rs=T.rs;if(T.box0){o.al='c';if(T.ob!=null){o.ob=T.ob;o.ov=txt}}strokes.push(o);sel=keepTool?[]:[o]}
 if(T.box0&&!empty)boxBind(T.grow||T.box0,T.o?strokes.find(s=>s.txt&&s.p===p):strokes[strokes.length-1]);
 draw();save()}
editText=async function(o){teOpen(o)};
textTap=function(sx,sy){const[x,y]=tw(sx,sy);for(let i=strokes.length-1;i>=0;i--){const q=strokes[i];if(q.txt&&pip(x,y,q.p)){teOpen(q);return}}if(TE){teCommit();return}teOpen(null,sx,sy)};
cv.addEventListener('pointerdown',()=>{if(!TE)return;if(tool==='text')TE.hold=1;else teCommit()},true);
addEventListener('pointerup',()=>{if(TE)setTimeout(()=>{if(TE)TE.hold=0},400)},true);
addEventListener('pointercancel',()=>{if(TE)setTimeout(()=>{if(TE)TE.hold=0},400)},true);
/* la herramienta Texto solo se deja cuando el usuario elige otra */
{const _st=setTool;setTool=function(t){if(TE&&t!=='text')teCommit();return _st.apply(this,arguments)}}
/* no perder lo escrito si la app pasa a segundo plano */
document.addEventListener('visibilitychange',()=>{if(document.hidden&&TE)teCommit()});
addEventListener('pagehide',()=>{if(TE)teCommit()});
try{teFontsLoad()}catch(e){}

/* al estirar una figura, su texto conserva el tamaño, se reacomoda y queda centrado (en vivo) */
/* rectángulo tipo Excalidraw: las esquinas no se deforman al cambiar el tamaño */
function boxRound(o){const p=o.p,rect=!o.sk&&p.length===10&&p[1]===p[3]&&p[2]===p[4]&&p[5]===p[7]&&p[6]===p[0];
 if(o.ro||!(rect||(o.sk&&o.sk.t==='rr')))return o;if(rect)o.sk={t:'rr',seed:1+Math.floor(Math.random()*1e5),r:wsc(24)};
 const b=bb0box(o);o.p=skGen('rr',(b.x0+b.x1)/2,(b.y0+b.y1)/2,b.x1-b.x0,b.y1-b.y0,0,o.sk.r);return o}
function boxBind(box,t){const i=strokes.indexOf(box);if(i<0||!t||box.img)return;const id=box.grp||t.grp||'g'+newImgId();
 const b=boxRound({...box,grp:id}),j=strokes.indexOf(t);strokes[i]=b;strokes[j]={...t,grp:id};sel=sel.map(s=>s===box?b:s===t?strokes[j]:s)}
function boxPlan(g){
 const sh=sel.filter(s=>!s.txt);if(sh.length!==1||sh[0].img||sh[0].cn||sh[0].nt)return null;
 const box=sh[0],p0=g.base[sel.indexOf(box)],B=bb0box({...box,p:p0}),L=[];
 strokes.forEach((s,at)=>{if(!s.txt||s.al!=='c'||Math.abs(s.p[3]-s.p[1])>1e-3*Math.abs(s.p[2]-s.p[0]))return;
  const i=sel.indexOf(s),P=i<0?s.p:g.base[i],x=(P[0]+P[4])/2,y=(P[1]+P[5])/2;if(x>B.x0&&x<B.x1&&y>B.y0&&y<B.y1)L.push({s,at,i,P,last:s})});
 if(!L.length||sel.some(s=>s.txt&&!L.some(t=>t.s===s)))return null;
 let a2=0;for(let i=0,j=p0.length-2;i<p0.length;j=i,i+=2)a2+=p0[j]*p0[i+1]-p0[i]*p0[j+1];
 return{box,L,rf:Math.abs(a2/2)/((B.x1-B.x0)*(B.y1-B.y0)||1)>.85?.94:.7}}
function boxReflow(g){
 const{box,L,rf}=g.rf;
 for(const t of L){
  const{s,P}=t,fw=Math.hypot(P[2]-P[0],P[3]-P[1])/(s.cw||s.iw/2),ff=s.ff||'arial';
  let v=s.tx,a=rsToArr(s.rs,s.tx.length);
  if(s.ob!=null&&s.ov===s.tx){let j=0;a=[...Array(s.ob.length)].map((_,k)=>{if(s.tx[j]!==s.ob[k]&&s.tx[j]==='\n'&&s.ob[k]!==' ')j++;return{...(a[j++]||a[0])}});v=s.ob}
  let b=bb0box(box);
  {const c=document.createElement('canvas').getContext('2d');c.font='400 64px '+TFONTS[ff].s;const min=(Math.max(...[...v].map(q=>c.measureText(q).width))+28)*fw/rf,wd=b.x1-b.x0;
   if(wd<min&&g.k!=='n'&&g.k!=='s'){const ax=g.A[0];box.p=box.p.map((q,n)=>n%2?q:ax+(q-ax)*min/(wd||1));b=bb0box(box)}}
  const w=boxWrap({ff,a,bx:b,rf,fw},v),need=(82*w.t.split('\n').length+26)*fw/(rf>.8?.94:.7),k=need/((b.y1-b.y0)||1);
  if(k>1){box.p=box.p.map((q,n)=>n%2?b.y0+(q-b.y0)*k:q);b=bb0box(box)}
  let n=t.last;
  if(n===s||n.tx!==w.t){const m=mkTextImg(w.t,ff,true);n={...s,tx:w.t,ob:v,ov:w.t,src:m.src,iw:m.iw,ih:m.ih,cw:m.cw,ch:m.ch,id:newImgId()};const rs=arrToRs(w.a);if(rs)n.rs=rs;else delete n.rs}
  const W=n.cw*fw,H=n.ch*fw,x=(b.x0+b.x1-W)/2,y=(b.y0+b.y1-H)/2;
  n={...n,p:[x,y,x+W,y,x+W,y+H,x,y+H]};
  box.grp=n.grp=box.grp||n.grp||'g'+newImgId();
  strokes[t.at]=t.last=n;if(t.i>=0)sel[t.i]=n}
 boxRound(box);const bw=g.bw[sel.indexOf(box)];if(typeof bw==='number')box.w=bw;
 relink();draw()}
{const _end=selEnd;selEnd=function(){const g=selG;const r=_end.apply(this,arguments);if(g&&g.rf){draw();save()}return r}}

/* ===== Trazo nítido a cualquier zoom (lápiz y resaltador) =====
   Los puntos que entrega el dedo/lápiz vienen cuantizados (escalones de ~1 px). Con zoom 5000 % esos escalones se ven como dientes.
   Solución: al soltar el trazo se ajusta una curva Bézier cúbica (algoritmo de Schneider) con tolerancia sub-píxel y se vuelve a muestrear
   de forma adaptativa: el resultado es una curva matemática lisa que se ve igual de limpia a cualquier zoom. */
/* ===== Bolígrafo fluido: lo que se ve al escribir es lo mismo que queda al soltar ===== */
{const LQ=new WeakMap();
 const put=(q,s,i,m)=>{for(let k=0;k<m;k++){q.X.push(s.p[2*i]);q.Y.push(s.p[2*i+1]);q.W.push(s.pr&&s.pr[i]!==undefined?s.pr[i]:1)}};
 const feedQ=s=>{let q=LQ.get(s);if(!q){q={X:[],Y:[],W:[],i:1,j:0};put(q,s,0,3);LQ.set(s,q)}
  const p=s.p,n=p.length>>1,th=Math.max(1e-4,s.w*.8);
  for(;q.i<n-1;q.i++){const i=q.i,ax=p[2*i]-p[2*i-2],ay=p[2*i+1]-p[2*i-1],bx=p[2*i+2]-p[2*i],by=p[2*i+3]-p[2*i+1],la=Math.hypot(ax,ay),lb=Math.hypot(bx,by);let m=1;
   if(la>th&&lb>th){const c=(ax*bx+ay*by)/(la*lb);m=c<-.2?3:c<.3?2:1}put(q,s,i,m)}
  return q};
 const segs=(s,q)=>{const{X,Y,W}=q;for(;q.j+3<X.length;q.j++){const j=q.j,bx=X[j+1],cx=X[j+2],dx=X[j+3],by=Y[j+1],cy=Y[j+2],dy=Y[j+3];
   ctx.lineWidth=Math.max(s.w*(W[j+1]+W[j+2])/2,.5/view.z);ctx.beginPath();ctx.moveTo((X[j]+4*bx+cx)/6,(Y[j]+4*by+cy)/6);
   ctx.bezierCurveTo((2*bx+cx)/3,(2*by+cy)/3,(bx+2*cx)/3,(by+2*cy)/3,(bx+4*cx+dx)/6,(by+4*cy+dy)/6);ctx.stroke()}};
 const _d=incDraw,_f=incFinish,_p=drawPred;
 incDraw=function(s){s=s||cur;if(!s||!s.fl)return _d(s);incSet(s);if(s.p.length>=4)segs(s,feedQ(s))};
 incFinish=function(s){if(!s.fl)return _f(s);const n=s.p.length>>1;if(n<2)return;incSet(s);const q=feedQ(s);put(q,s,n-1,3);segs(s,q);LQ.delete(s)};
 /* punta: une la tinta ya fijada con la posición real del dedo, sin hueco ni retraso */
 drawPred=function(e){if(!cur||!cur.fl)return _p(e);clearPred();if(!incOn||cur.rx===undefined)return;
  const s=cur,p=s.p,n=p.length>>1,q=LQ.get(s),k=dpr*view.z,w=Math.max(s.w*(s.pr?s.pr[s.pr.length-1]:1),.5/view.z),P=[];
  if(q&&q.j){const j=q.j-1;P.push((q.X[j+1]+4*q.X[j+2]+q.X[j+3])/6,(q.Y[j+1]+4*q.Y[j+2]+q.Y[j+3])/6)}else P.push(p[0],p[1]);
  for(let i=Math.max(1,n-2);i<n;i++)P.push(p[2*i],p[2*i+1]);P.push(s.rx,s.ry);
  lctx.setTransform(k,0,0,k,dpr*view.x,dpr*view.y);lctx.lineCap='round';lctx.lineJoin='round';lctx.strokeStyle=col(s.c);lctx.lineWidth=w;lctx.globalAlpha=1;
  lctx.beginPath();lctx.moveTo(P[0],P[1]);let i=2;for(;i+3<P.length;i+=2)lctx.quadraticCurveTo(P[i],P[i+1],(P[i]+P[i+2])/2,(P[i+1]+P[i+3])/2);lctx.lineTo(P[i],P[i+1]);lctx.stroke();
  let x0=1e18,y0=1e18,x1=-1e18,y1=-1e18;for(let i=0;i<P.length;i+=2){x0=Math.min(x0,P[i]);x1=Math.max(x1,P[i]);y0=Math.min(y0,P[i+1]);y1=Math.max(y1,P[i+1])}
  predBox=[Math.max(0,Math.floor((x0-w)*k+dpr*view.x)-2),Math.max(0,Math.floor((y0-w)*k+dpr*view.y)-2),Math.ceil((x1+w)*k+dpr*view.x)+2,Math.ceil((y1+w)*k+dpr*view.y)+2]}}
/* ===== Notas adhesivas, flechas que se pegan a las figuras y texto que acompaña a su figura ===== */
function isShape(s){if(!s||!s.k||s.cn||s.br||s.img)return false;const p=s.p,n=p.length;if(n<8)return false;if(s.f)return true;const b=bb(s);return Math.hypot(p[0]-p[n-2],p[1]-p[n-1])<=Math.max(b.x1-b.x0,b.y1-b.y0)*.001}
const isTarget=s=>isShape(s)||!!(s&&s.img&&!s.fill&&!s.txt);
const canBind=v=>/^[^|]+\|(arrow|double|tee)\|/.test(v||'');
const midOf=s=>{const b=bb(s);return[(b.x0+b.x1)/2,(b.y0+b.y1)/2]};
const newBid=()=>'b'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
function fixBind(L){const G=new Map();for(const s of L)if(s.grp){if(!G.has(s.grp))G.set(s.grp,'g'+newBid());s.grp=G.get(s.grp)}const m=new Map();for(const s of L)if(s.bid){const id=newBid();m.set(s.bid,id);s.bid=id}
 for(const s of L)if(s.cn&&(s.cn.A||s.cn.B)){const c={...s.cn};for(const k of['A','B'])if(c[k]){if(m.has(c[k]))c[k]=m.get(c[k]);else delete c[k]}s.cn=c}}
/* punto del borde de la figura en dirección a "to" */
function edgePt(T,to,gap){const p=T.p,n=p.length,[cx,cy]=midOf(T),l=Math.hypot(to[0]-cx,to[1]-cy);if(!(l>0))return null;const dx=(to[0]-cx)/l,dy=(to[1]-cy)/l;let t=-1;
 for(let i=0,j=n-2;i<n;j=i,i+=2){const ex=p[i]-p[j],ey=p[i+1]-p[j+1],d=dx*ey-dy*ex;if(Math.abs(d)<1e-12)continue;const u=((p[j]-cx)*ey-(p[j+1]-cy)*ex)/d,v=((p[j]-cx)*dy-(p[j+1]-cy)*dx)/d;if(v>=-1e-9&&v<=1+1e-9&&u>t)t=u}
 return t<0||l<=t+gap?null:[cx+dx*(t+gap),cy+dy*(t+gap)]}
/* marco de la figura (centro, giro, tamaño): el punto de anclaje se guarda relativo a él */
function frameOf(T){const p=T.p,a=T.img?Math.atan2(p[3]-p[1],p[2]-p[0]):(T.ro||0)*Math.PI/180,co=Math.cos(a),si=Math.sin(a);let x0=1e18,y0=1e18,x1=-1e18,y1=-1e18;
 for(let i=0;i<p.length;i+=2){const u=p[i]*co+p[i+1]*si,v=p[i+1]*co-p[i]*si;x0=Math.min(x0,u);x1=Math.max(x1,u);y0=Math.min(y0,v);y1=Math.max(y1,v)}
 const u=(x0+x1)/2,v=(y0+y1)/2;return{co,si,x:u*co-v*si,y:u*si+v*co,w:x1-x0||1,h:y1-y0||1}}
function anchorPt(T,F,to,gap){const f=frameOf(T),u=F[0]*f.w,v=F[1]*f.h,x=f.x+u*f.co-v*f.si,y=f.y+u*f.si+v*f.co;if(!F[2])return[x,y];const l=Math.hypot(to[0]-x,to[1]-y)||1;return[x+(to[0]-x)/l*gap,y+(to[1]-y)/l*gap]}
/* null = al centro; si no, el punto exacto donde se soltó (pegado al borde si está cerca) */
function focusAt(T,pt){const f=frameOf(T),p=T.p,[x,y]=pt;if(Math.hypot(x-f.x,y-f.y)<=Math.max(14/view.z,Math.min(f.w,f.h)*.12))return null;
 let best=1e18,q=pt;for(let k=0,j=p.length-2;k<p.length;j=k,k+=2){const ax=p[j],ay=p[j+1],ex=p[k]-ax,ey=p[k+1]-ay,n=ex*ex+ey*ey,t=n?Math.max(0,Math.min(1,((x-ax)*ex+(y-ay)*ey)/n)):0,d=Math.hypot(x-ax-t*ex,y-ay-t*ey);if(d<best){best=d;q=[ax+t*ex,ay+t*ey]}}
 const edge=best<=14/view.z||!pip(x,y,p),P=edge?q:pt,dx=P[0]-f.x,dy=P[1]-f.y;return[(dx*f.co+dy*f.si)/f.w,(dy*f.co-dx*f.si)/f.h,edge?1:0]}
function relink(){if(!strokes.some(s=>s.cn&&(s.cn.A||s.cn.B)))return false;
 const m=new Map();for(const s of strokes)if(s.bid)m.set(s.bid,s);let ch=false;const rep=new Map();
 strokes.forEach((s,i)=>{const c=s.cn;if(!c||!(c.A||c.B))return;const TA=c.A&&m.get(c.A),TB=c.B&&m.get(c.B),gap=c.w*1.5;
  const tA=TA?(c.FA?anchorPt(TA,c.FA,c.b,0):midOf(TA)):c.a,tB=TB?(c.FB?anchorPt(TB,c.FB,c.a,0):midOf(TB)):c.b,
  a=(TA&&(c.FA?anchorPt(TA,c.FA,tB,gap):edgePt(TA,tB,gap)))||c.a,b=(TB&&(c.FB?anchorPt(TB,c.FB,tA,gap):edgePt(TB,tA,gap)))||c.b,lost=(c.A&&!TA)||(c.B&&!TB),
   moved=Math.hypot(a[0]-c.a[0],a[1]-c.a[1])+Math.hypot(b[0]-c.b[0],b[1]-c.b[1])>c.w*.01;
  if(!lost&&!moved)return;const n={...c};if(c.A&&!TA)delete n.A;if(c.B&&!TB)delete n.B;const o={...s,cn:n};
  if(moved){n.a=a;n.b=b;if(c.c)n.c=[c.c[0]+(a[0]-c.a[0]+b[0]-c.b[0])/2,c.c[1]+(a[1]-c.a[1]+b[1]-c.b[1])/2];const p=CN.make(n.v,a,b,n.w,n.hm,n.c);o.p=p;o.br=p.br}
  strokes[i]=o;rep.set(s,o);ch=true});
 if(rep.size){sel=sel.map(s=>rep.get(s)||s)}return ch}
/* figura bajo un extremo de flecha */
function bindAt(pt,other,self){const r=18/view.z,[x,y]=pt;for(let i=strokes.length-1;i>=0;i--){const s=strokes[i];if(s===self||!isTarget(s))continue;
  const p=s.p,n=p.length;let near=false;for(let k=0,j=n-2;k<n&&!near;j=k,k+=2){const ax=p[j],ay=p[j+1],ex=p[k]-ax,ey=p[k+1]-ay,q=ex*ex+ey*ey,t=q?Math.max(0,Math.min(1,((x-ax)*ex+(y-ay)*ey)/q)):0;near=Math.hypot(x-ax-t*ex,y-ay-t*ey)<=r}
  const inside=pip(x,y,p);if(!near&&!inside)continue;if(pip(other[0],other[1],p))continue;if(s.img&&!near)continue;return s}return null}
function bindEnd(s,k){const c=s.cn,K=k==='a'?'A':'B',T=bindAt(c[k],c[k==='a'?'b':'a'],s);const n={...c};delete n[K];delete n['F'+K];
 if(T){const F=focusAt(T,c[k]);if(F)n['F'+K]=F;if(!T.bid)T.bid=newBid();if(n[K==='A'?'B':'A']!==T.bid)n[K]=T.bid}s.cn=n}
/* lo escrito sobre una nota (y el texto dentro de una figura) se mueve con ella */
function withInside(L){const out=L.slice(),seen=new Set(L);for(const box of L){const note=!!box.nt;if(!note&&!isShape(box))continue;const i=strokes.indexOf(box);if(i<0)continue;const b=bb(box);
  for(let j=i+1;j<strokes.length;j++){const q=strokes[j];if(seen.has(q)||q.nt||!(note||q.txt))continue;const c=bb(q);if(c.x1-c.x0>(b.x1-b.x0)*1.05||c.y1-c.y0>(b.y1-b.y0)*1.05)continue;
   const m=midOf(q);if(pip(m[0],m[1],box.p)){out.push(q);seen.add(q)}}}return out}
{const _bt=beginT;beginT=function(m,k,x,y){if(sel.length)sel=withInside(sel);_bt(m,k,x,y)};
 const _sm=selMove;selMove=function(e){const g=selG;_sm(e);if(!g||!g.i||!(g.m==='move'||g.m==='scale'||g.m==='rot'||g.m==='cn'))return;
  if(g.m!=='cn'){const ids=new Set(sel.map(s=>s.bid).filter(Boolean));for(const s of sel){const c=s.cn;if(!c||!(c.A||c.B))continue;const n={...c};for(const K of['A','B'])if(n[K]&&!ids.has(n[K]))delete n[K];s.cn=n}}
  if(relink())draw()};
 const _cd=cnDrag;cnDrag=function(g,x,y){const s=sel[0];if(g.k!=='m'&&s&&s.cn){const n={...s.cn};delete n[g.k==='a'?'A':'B'];s.cn=n}_cd(g,x,y)};
 const _se=selEnd;selEnd=function(){const g=selG;if(g&&g.m==='cn'&&g.i&&g.k!=='m'&&sel.length===1&&sel[0].cn&&canBind(sel[0].cn.v))bindEnd(sel[0],g.k);_se();if(relink())draw()};
 const _sv=save;save=function(){if(!cur&&relink())draw();_sv()};
 let pend=null;cv.addEventListener('pointerup',()=>{pend=cur},true);
 cv.addEventListener('pointerup',()=>{const s=pend;pend=null;if(!s||!s.cn||!canBind(s.cn.v)||strokes[strokes.length-1]!==s)return;bindEnd(s,'a');bindEnd(s,'b');if(s.cn.A||s.cn.B){relink();draw();save()}});
 const glow=(g,T)=>{const p=T.p;g.save();g.setTransform(dpr,0,0,dpr,0,0);g.setLineDash([]);g.globalAlpha=.65;g.strokeStyle='#4dabf7';g.lineWidth=5;g.lineJoin='round';g.beginPath();for(let i=0;i<p.length;i+=2){const X=p[i]*view.z+view.x,Y=p[i+1]*view.z+view.y;i?g.lineTo(X,Y):g.moveTo(X,Y)}g.closePath();g.stroke();const m=midOf(T);g.fillStyle='#4dabf7';g.beginPath();g.arc(m[0]*view.z+view.x,m[1]*view.z+view.y,5,0,7);g.fill();g.restore()};
 const _ov=ovl;ovl=function(){_ov();const g=selG;if(g&&g.m==='cn'&&g.i&&g.k!=='m'&&sel[0]&&sel[0].cn&&canBind(sel[0].cn.v)){const c=sel[0].cn,T=bindAt(c[g.k],c[g.k==='a'?'b':'a'],sel[0]);if(T)glow(ctx,T)}};
 const _dl=drawLive;drawLive=function(){_dl();if(cur&&cur.cn&&canBind(cur.cn.v))requestAnimationFrame(()=>{if(!cur||!cur.cn)return;const c=cur.cn;for(const[k,o]of[['a','b'],['b','a']]){const T=bindAt(c[k],c[o],cur);if(T)glow(lctx,T)}})}}
/* ===== Notas adhesivas ===== */
const NOTEC=[['#FFE06B','Amarillo'],['#FCE4EC','Rosa'],['#D3F9D8','Verde'],['#D0EBFF','Celeste'],['#FFD8A8','Naranja'],['#E5DBFF','Lila']];
function noteImg(color,date){const c=document.createElement('canvas');c.width=c.height=640;const g=c.getContext('2d');
 const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
 g.fillStyle='rgba(0,0,0,.16)';rr(14,16,624,622,36);g.fill();g.fillStyle=color;rr(2,2,622,620,36);g.fill();g.strokeStyle='rgba(0,0,0,.07)';g.lineWidth=2;g.stroke();
 g.fillStyle='rgba(0,0,0,.28)';g.font='28px system-ui,sans-serif';g.textAlign='right';g.fillText(date,590,586);return c.toDataURL('image/png')}
const noteDate=()=>{const d=new Date();return d.getDate()+' '+['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'][d.getMonth()]};
function addNote(color){const side=Math.min(W,H)*.72/view.z,[cx,cy]=tw(W/2,H/2+20),x0=cx-side/2,y0=cy-side/2,x1=x0+side,y1=y0+side,date=noteDate();
 const o={img:1,nt:color,nd:date,id:newImgId(),src:noteImg(color,date),iw:640,ih:640,c:'#000000',w:0,p:[x0,y0,x1,y0,x1,y1,x0,y1]};
 pushU();strokes.push(o);setTool('select');sel=[o];draw();save();toast('Nota agregada: arrástrala. Para escribir encima, elige el bolígrafo')}
function pickNote(color){closePop();if(sel.some(s=>s.nt)){prep();for(const s of sel)if(s.nt){s.nt=color;s.id=newImgId();s.src=noteImg(color,s.nd||noteDate())}draw();save()}else addNote(color)}
{const p=el('div','pp'),g=el('div','pal');for(const[c,n]of NOTEC){const b=el('button');b.style.cssText='width:44px;height:44px;border-radius:9px;border:1px solid #0003;box-shadow:3px 3px 0 #0003;background:'+c;b.title=n;b.setAttribute('aria-label','Nota '+n);b.onclick=()=>pickNote(c);g.append(b)}
 p.append(el('div','ph2','Nota adhesiva'),g);PN.note=p;$('tb-note').onclick=()=>openPop('note',$('tb-note'))}
/* ===== Formas tipo boceto (rectángulo, rombo, elipse y flecha a mano alzada) ===== */
const SKC='#6965db',SKM=new WeakMap();
const isSk=s=>!!(s&&s.sk&&s.sk.t!=='ar'&&!s.cn);
/* contorno limpio: sirve para tocar, pegar flechas y medir; la figura se regenera al cambiar de tamaño (las esquinas no se deforman) */
function skGen(t,cx,cy,w,h,a,r){const q=[],st=(2*w+2*h)/150||1,line=(x0,y0,x1,y1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)/st));for(let i=1;i<=n;i++)q.push(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n)};
 if(t==='el'){for(let i=0;i<=96;i++){const u=i/96*Math.PI*2-Math.PI/2;q.push(w/2*Math.cos(u),h/2*Math.sin(u))}}
 else if(t==='dm'){const V=[[0,-h/2],[w/2,0],[0,h/2],[-w/2,0]],f=.16,E=V.map((P,i)=>{const A=V[(i+3)%4],B=V[(i+1)%4];return[[P[0]+(A[0]-P[0])*f,P[1]+(A[1]-P[1])*f],P,[P[0]+(B[0]-P[0])*f,P[1]+(B[1]-P[1])*f]]});
  q.push(E[0][0][0],E[0][0][1]);E.forEach(([A,P,B],i)=>{for(let k=1;k<=14;k++){const u=k/14,m=1-u;q.push(m*m*A[0]+2*m*u*P[0]+u*u*B[0],m*m*A[1]+2*m*u*P[1]+u*u*B[1])}const N=E[(i+1)%4][0];line(B[0],B[1],N[0],N[1])});
  let mx=0,my=0;for(let i=0;i<q.length;i+=2){mx=Math.max(mx,Math.abs(q[i]));my=Math.max(my,Math.abs(q[i+1]))}for(let i=0;i<q.length;i+=2){q[i]*=w/2/(mx||1);q[i+1]*=h/2/(my||1)}}
 else{const R=Math.min(r||0,w*.25,h*.25),X=w/2,Y=h/2,arc=(x,y,a0)=>{for(let k=1;k<=12;k++){const u=a0+k/12*Math.PI/2;q.push(x+R*Math.cos(u),y+R*Math.sin(u))}};
  q.push(-X+R,-Y);line(-X+R,-Y,X-R,-Y);arc(X-R,-Y+R,-Math.PI/2);line(X,-Y+R,X,Y-R);arc(X-R,Y-R,0);line(X-R,Y,-X+R,Y);arc(-X+R,Y-R,Math.PI/2);line(-X,Y-R,-X,-Y+R);arc(-X+R,-Y+R,Math.PI)}
 const co=Math.cos(a),si=Math.sin(a);for(let i=0;i<q.length;i+=2){const x=q[i],y=q[i+1];q[i]=cx+x*co-y*si;q[i+1]=cy+x*si+y*co}return q}
/* caja orientada: centro, tamaño y giro */
function skBox(s){const a=(s.ro||0)*Math.PI/180,co=Math.cos(a),si=Math.sin(a),p=s.p;let x0=1e18,y0=1e18,x1=-1e18,y1=-1e18;
 for(let i=0;i<p.length;i+=2){const u=p[i]*co+p[i+1]*si,v=-p[i]*si+p[i+1]*co;if(u<x0)x0=u;if(u>x1)x1=u;if(v<y0)y0=v;if(v>y1)y1=v}
 const u=(x0+x1)/2,v=(y0+y1)/2;return{cx:u*co-v*si,cy:u*si+v*co,w:x1-x0,h:y1-y0,a}}
function skRnd(seed,k){const v=Math.sin(seed*12.9898+k*78.233)*43758.5453;return(v-Math.floor(v))*Math.PI*2}
/* dos pasadas ligeramente distintas = aspecto de dibujo a mano */
function skLines(s){const key=s.cn?s.cn:s.p,m=SKM.get(key);if(m&&m.w===s.w)return m.L;const L=[],seed=s.sk.seed;
 if(s.sk.t==='ar'){const{a,b,c,v,hm}=s.cn,w=s.cn.w,end=v.split('|')[1],at=t=>c?[(1-t)*(1-t)*a[0]+2*(1-t)*t*c[0]+t*t*b[0],(1-t)*(1-t)*a[1]+2*(1-t)*t*c[1]+t*t*b[1]]:[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
  let len=0,pv=a;for(let i=1;i<=32;i++){const q=at(i/32);len+=Math.hypot(q[0]-pv[0],q[1]-pv[1]);pv=q}
  const A=Math.min(w*.8,len*.005);
  for(let k=0;k<2;k++){const o=[],ph=skRnd(seed,k);for(let i=0;i<=32;i++){const t=i/32,q=at(t),n=at(Math.min(1,t+.01)),p=at(Math.max(0,t-.01)),dx=n[0]-p[0],dy=n[1]-p[1],l=Math.hypot(dx,dy)||1,f=A*Math.sin(Math.PI*t)*Math.sin(t*8+ph);o.push(q[0]-dy/l*f,q[1]+dx/l*f)}L.push(o)}
  const h=Math.min(Math.max(w*3.2,hm)*2.3,len*.45),head=(tip,from)=>{const an=Math.atan2(tip[1]-from[1],tip[0]-from[0]);for(const d of[-.44,.44])L.push([tip[0]-h*Math.cos(an+d),tip[1]-h*Math.sin(an+d),tip[0],tip[1]])};
  if(end==='arrow'||end==='double')head(b,at(.96));if(end==='double')head(a,at(.04))}
 else{const p=s.p,n=(p.length>>1)-1,B=skBox(s),mn=Math.min(B.w,B.h),A=Math.min(Math.max(s.w*.6,mn*.004),mn*.02),U=[0];
  for(let i=1;i<=n;i++)U.push(U[i-1]+Math.hypot(p[2*i]-p[2*i-2],p[2*i+1]-p[2*i-1]));const T=U[n]||1;
  for(let k=0;k<2;k++){const o=[],f1=skRnd(seed,2*k),f2=skRnd(seed,2*k+1);for(let i=0;i<=n;i++){const u=U[i]/T*Math.PI*2,j=i%n,pr=(j+n-1)%n,nx=(j+1)%n,dx=p[2*nx]-p[2*pr],dy=p[2*nx+1]-p[2*pr+1],l=Math.hypot(dx,dy)||1,f=A*(.65*Math.sin(2*u+f1)+.35*Math.sin(5*u+f2));o.push(p[2*i]-dy/l*f,p[2*i+1]+dx/l*f)}L.push(o)}}
 SKM.set(key,{w:s.w,L});return L}
function skDraw(s){if(s.sk.t==='ar'&&!s.cn)return false;
 ctx.globalAlpha=1;ctx.setLineDash([]);ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=col(s.c);ctx.lineWidth=Math.max((s.cn?s.cn.w:s.w)*.72,.5/view.z);ctx.beginPath();
 for(const o of skLines(s)){ctx.moveTo(o[0],o[1]);for(let i=2;i<o.length;i+=2)ctx.lineTo(o[i],o[i+1])}ctx.stroke();return true}
/* al exportar (HTML/PDF) salen las mismas líneas a mano */
function skExp(list){const o=[];for(const s of list){if(!s.sk||(s.sk.t==='ar'&&!s.cn)){o.push(s);continue}for(const p of skLines(s))o.push({c:s.c,w:(s.cn?s.cn.w:s.w)*.72,k:1,p,er:s.er})}return o}
/* tiradores: 8 cuadrados + giro, alineados con la figura */
function skH(s){const B=skBox(s),pad=6/view.z,X=B.w/2+pad,Y=B.h/2+pad,co=Math.cos(B.a),si=Math.sin(B.a),P=(x,y)=>[(B.cx+x*co-y*si)*view.z+view.x,(B.cy+x*si+y*co)*view.z+view.y],H={nw:P(-X,-Y),ne:P(X,-Y),se:P(X,Y),sw:P(-X,Y)};
 if(B.w*view.z>36){H.n=P(0,-Y);H.s=P(0,Y)}if(B.h*view.z>36){H.w=P(-X,0);H.e=P(X,0)}H.rot=P(0,-Y-26/view.z);return H}
function skOvl(s){const H=skH(s);ctx.save();ctx.setLineDash([]);ctx.strokeStyle=SKC;ctx.lineWidth=1.2;ctx.beginPath();['nw','ne','se','sw'].forEach((k,i)=>i?ctx.lineTo(H[k][0],H[k][1]):ctx.moveTo(H[k][0],H[k][1]));ctx.closePath();ctx.stroke();
 ctx.fillStyle=dark?'#20242B':'#fff';ctx.lineWidth=1.5;for(const k in H){const[x,y]=H[k];ctx.beginPath();if(k==='rot')ctx.arc(x,y,5.5,0,7);else ctx.roundRect?ctx.roundRect(x-5,y-5,10,10,2.5):ctx.rect(x-5,y-5,10,10);ctx.fill();ctx.stroke()}ctx.restore()}
/* redibujo en vivo: flechas pegadas y texto interior siguen a la figura mientras se arrastra */
function skDyn(g){const S=new Set(sel),ids=new Set(sel.map(s=>s.bid).filter(Boolean)),idx=new Set();let ar=0;
 strokes.forEach((s,i)=>{if(S.has(s))idx.add(i);else if(s.cn&&(ids.has(s.cn.A)||ids.has(s.cn.B))){idx.add(i);ar=1}});
 if(g.m!=='ex')return ar?{idx}:null;for(const q of g.in)idx.add(q.j);return{idx}}
function skLive(g){const D=g.dyn,k=view.x+'|'+view.y+'|'+view.z+'|'+cv.width+'|'+cv.height+'|'+dark;
 if(D.k!==k){const kS=strokes,kSel=sel,kG=selG;strokes=kS.filter((s,i)=>!D.idx.has(i));sel=[];selG=null;try{_dn()}finally{strokes=kS;sel=kSel;selG=kG}
  D.bg=document.createElement('canvas');D.bg.width=cv.width;D.bg.height=cv.height;D.bg.getContext('2d').drawImage(cv,0,0);D.k=k}
 ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.drawImage(D.bg,0,0);ctx.setTransform(dpr*view.z,0,0,dpr*view.z,dpr*view.x,dpr*view.y);ctx.lineCap='round';ctx.lineJoin='round';
 for(const i of D.idx)drawSelObj(strokes[i]);ctx.globalAlpha=1;try{ovl()}catch(e){}}
{const _d=drawNow;drawNow=function(R){const g=selG;if(!R&&g&&g.i&&sel.length&&(g.m==='ex'||g.m==='move'||g.m==='scale'||g.m==='rot')){if(g.dyn===undefined)g.dyn=skDyn(g);if(g.dyn){dropL();SCC=null;SCN=null;relink();skLive(g);return}}_d(R)}}

/* ===== Combinar (agrupar) lo seleccionado ===== */
function expandG(L){const ids=new Set(L.map(s=>s.grp).filter(Boolean));if(!ids.size)return L;const S=new Set(L);return strokes.filter(s=>S.has(s)||ids.has(s.grp))}
const oneGrp=()=>sel.length>1&&!!sel[0].grp&&sel.every(s=>s.grp===sel[0].grp);
function toggleGroup(){if(sel.length<2){toast('Selecciona dos o más cosas');return}const un=oneGrp(),id='g'+newBid();prep();for(const s of sel)if(un)delete s.grp;else s.grp=id;draw();save();toast(un?'Separados':'Combinados: ahora se mueven como una sola cosa')}
$('sb-grp').onclick=toggleGroup;

/* ===== Tamaño de lo seleccionado: A−, A+ e Igualar ===== */
function zoomItem(s,ax,ay,k){const fn=(x,y)=>[ax+(x-ax)*k,ay+(y-ay)*k],o=s.p,p=new Array(o.length);for(let j=0;j<o.length;j+=2){const q=fn(o[j],o[j+1]);p[j]=q[0];p[j+1]=q[1]}s.p=p;
 if(typeof s.w==='number')s.w*=k;if(s.cn){const c=s.cn,t=q=>fn(q[0],q[1]);s.cn={...c,a:t(c.a),b:t(c.b),c:c.c?t(c.c):null,w:c.w*k,hm:c.hm*k}}
 if(s.lb){s.lb={...s.lb,s:s.lb.s*k};if(s.lb.at)s.lb.at=fn(s.lb.at[0],s.lb.at[1])}
 if(s.er){const e=s.er.slice();for(let j=0;j<e.length;j+=3){const q=fn(e[j],e[j+1]);e[j]=q[0];e[j+1]=q[1];e[j+2]*=k}s.er=e}}
function zoomUnit(u,k){const b=bbox(u),ay=(b.y0+b.y1)/2;for(const s of u)zoomItem(s,b.x0,ay,k)}
function resizeSel(k){if(!sel.length)return;sel=expandG(sel);prep();
 if(sel.every(s=>s.txt))for(const s of sel)zoomUnit([s],k);else zoomUnit(sel,k);
 relink();draw();save()}
/* unidades a igualar: cada texto o imagen, cada grupo, y los trazos sueltos que se tocan (una palabra o renglón) */
function sizeUnits(L){const out=[],grp=new Map(),loose=[];
 for(const s of L){if(s.img)out.push([s]);else if(s.grp){let u=grp.get(s.grp);if(!u){u=[];grp.set(s.grp,u);out.push(u)}u.push(s)}else loose.push(s)}
 if(!loose.length)return out;
 const B=loose.map(s=>bb(s)),hs=B.map(b=>b.y1-b.y0).sort((a,b)=>a-b),g=Math.max(hs[hs.length>>1],8/view.z)*.6,par=loose.map((_,i)=>i),find=i=>{while(par[i]!==i)i=par[i]=par[par[i]];return i};
 const ord=par.slice().sort((i,j)=>B[i].x0-B[j].x0);
 for(let a=0;a<ord.length;a++){const i=ord[a];for(let c=a+1;c<ord.length;c++){const j=ord[c];if(B[j].x0>B[i].x1+g)break;if(B[j].y0<=B[i].y1+g*.25&&B[i].y0<=B[j].y1+g*.25)par[find(j)]=find(i)}}
 const m=new Map();loose.forEach((s,i)=>{const r=find(i);let u=m.get(r);if(!u){u=[];m.set(r,u);out.push(u)}u.push(s)});return out}
function equalSel(){if(sel.length<2)return;sel=expandG(sel);const texts=sel.filter(s=>s.txt),byText=texts.length>1;
 if(!byText&&sizeUnits(sel).length<2){toast('Selecciona dos o más textos o palabras separadas');return}
 prep();const U=byText?sel.filter(s=>s.txt).map(s=>[s]):sizeUnits(sel);
 const size=u=>{if(byText){const s=u[0],p=s.p;return Math.hypot(p[6]-p[0],p[7]-p[1])/(s.ch||s.ih/2)}const b=bbox(u);return b.y1-b.y0};
 const v=U.map(size),o=v.slice().sort((a,b)=>a-b),n=o.length,med=n%2?o[n>>1]:(o[n/2-1]+o[n/2])/2;
 U.forEach((u,i)=>{if(v[i]>0)zoomUnit(u,med/v[i])});
 relink();draw();save();toast('Quedaron del mismo tamaño')}
$('sb-sm').onclick=()=>resizeSel(1/1.15);$('sb-big').onclick=()=>resizeSel(1.15);$('sb-eq').onclick=equalSel;

/* ===== Cambiar de forma arrastrando los tiradores ===== */
{const _sd=selDown;selDown=function(e){if(sel.length===1&&isSk(sel[0])){const H=skH(sel[0]);let k=null,d=22;for(const n in H){const l=Math.hypot(e.clientX-H[n][0],e.clientY-H[n][1]);if(l<d){d=l;k=n}}
   if(k){const[x,y]=tw(e.clientX,e.clientY);selG={m:'ex',k,i:0,L:null,x,y,B:skBox(sel[0]),in:[]};draw();return}}_sd(e)};
 const _sm=selMove;selMove=function(e){const g=selG;if(!g||g.m!=='ex'){_sm(e);return}const[x,y]=tw(e.clientX,e.clientY);
  if(!g.i){if(Math.hypot(x-g.x,y-g.y)*view.z<3)return;g.i=1;prep();g.in=withInside([sel[0]]).slice(1).map(q=>{const j=strokes.indexOf(q);strokes[j]={...q};return{j,p:q.p.slice(),m:midOf(q)}})}
  const s=sel[0],B=g.B,co=Math.cos(B.a),si=Math.sin(B.a);let cx=B.cx,cy=B.cy,w=B.w,h=B.h,a=B.a;
  if(g.k==='rot'){a=Math.atan2(y-cy,x-cx)+Math.PI/2;const r=snapA(a);if(r.s)a=r.a;s.ro=a*180/Math.PI;tip('↻ '+absDeg(a)+'°',e.clientX,e.clientY,r.s)}
  else{const du=(x-g.x)*co+(y-g.y)*si,dv=-(x-g.x)*si+(y-g.y)*co,mn=14/view.z;let x0=-w/2,x1=w/2,y0=-h/2,y1=h/2;
   if(g.k.includes('w'))x0=Math.min(x0+du,x1-mn);if(g.k.includes('e'))x1=Math.max(x1+du,x0+mn);if(g.k.includes('n'))y0=Math.min(y0+dv,y1-mn);if(g.k.includes('s'))y1=Math.max(y1+dv,y0+mn);
   const u=(x0+x1)/2,v=(y0+y1)/2;w=x1-x0;h=y1-y0;cx+=u*co-v*si;cy+=u*si+v*co;tip(Math.round(w*view.z)+' × '+Math.round(h*view.z),e.clientX,e.clientY,false)}
  s.p=skGen(s.sk.t,cx,cy,w,h,a,s.sk.r);
  const da=a-B.a,c2=Math.cos(da),s2=Math.sin(da);
  for(const q of g.in){const o=strokes[q.j],dx=q.m[0]-B.cx,dy=q.m[1]-B.cy;
   if(g.k==='rot'){const f=(px,py)=>[cx+(px-B.cx)*c2-(py-B.cy)*s2,cy+(px-B.cx)*s2+(py-B.cy)*c2],n=q.p.slice();for(let i=0;i<n.length;i+=2){const t=f(q.p[i],q.p[i+1]);n[i]=t[0];n[i+1]=t[1]}o.p=n}
   else{const u=(dx*co+dy*si)/(B.w||1)*w,v=(-dx*si+dy*co)/(B.h||1)*h,nx=cx+u*co-v*si-q.m[0],ny=cy+u*si+v*co-q.m[1];o.p=q.p.map((val,i)=>val+(i%2?ny:nx))}}
  relink();draw()};
 const _se=selEnd;selEnd=function(){const g=selG;if(g&&g.m==='ex'){selG=null;hideTip();if(g.i){sel[0].p=sel[0].p.map(v=>Math.round(v*1e4)/1e4);relink()}draw();return}_se();if(sel.length){const n=expandG(sel);if(n.length!==sel.length){sel=n;draw()}}};
 const _bt=beginT;beginT=function(m,k,x,y){sel=expandG(sel);_bt(m,k,x,y)};
 /* como en Excalidraw: al terminar de dibujar la figura queda seleccionada para ajustarla */
 let pend=null;cv.addEventListener('pointerup',()=>{pend=cur},true);
 cv.addEventListener('pointerup',()=>{const s=pend;pend=null;if(!s||!s.sk||strokes[strokes.length-1]!==s&&!strokes.some(q=>q.p===s.p))return;
  const n=strokes[strokes.length-1],b=bb(n);if(Math.max(b.x1-b.x0,b.y1-b.y0)*view.z<10){strokes.pop();undo.pop();draw();return}
  setTool('lasso');sel=[n];draw()})}

/* ===== Doble toque en la pantalla = escribir texto ===== */
function dblText(sx,sy){const[x,y]=tw(sx,sy);let o=null,box=null;
 for(let i=strokes.length-1;i>=0;i--){const q=strokes[i];if(q.txt&&pip(x,y,q.p))break;if(isConn(q)&&hit(q,x,y,16/view.z+(q.w||0)/2)){lbEdit(q,[x,y]);return}}
 for(let i=strokes.length-1;i>=0&&!o&&!box;i--){const q=strokes[i];if(q.txt&&pip(x,y,q.p))o=q;else if((isShape(q)&&!q.hl&&pip(x,y,q.p))||(q.nt&&pip(x,y,q.p)))box=q}
 if(box&&!box.nt)o=withInside([box]).find(q=>q.txt)||null;
 if(o)teOpen(o);else{teOpen(null,sx,sy);if(box&&!box.nt&&TE){const m=midOf(box);TE.center=1;TE.wx=m[0];TE.wy=m[1];TE.lfs=-1;TE.el.style.textAlign='center';teStyle()}}
 if(TE){TE.dbl=1;boxStart(box)}}
/* el toque no debe quitarle el foco al cuadro de texto (si no, el teclado se cierra y el texto se pierde) */
addEventListener('mousedown',e=>{if(TE&&TE.dbl&&e.target===cv)e.preventDefault()},true);
{let d=null,prev=null;
 const TOOLS=['pen','hl','shape','select','lasso','hand'];
 addEventListener('pointerdown',e=>{if(e.target!==cv)return;
  if(TE&&TE.dbl){teCommit();e.stopPropagation();d=prev=null;return}
  if(!e.isPrimary){d=prev=null;return}
  const draws=!['select','lasso','hand'].includes(tool),near=draws&&(tool==='pen'||tool==='hl')?18:30;
  const second=!!prev&&e.timeStamp-prev.t<330&&Math.hypot(e.clientX-prev.x,e.clientY-prev.y)<near&&!(e.pointerType==='pen'&&draws);
  d={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp,n:second?prev.n:strokes.length,second}},true);
 addEventListener('pointermove',e=>{if(d&&e.pointerId===d.id&&Math.hypot(e.clientX-d.x,e.clientY-d.y)>10)d=prev=null},true);
 addEventListener('pointercancel',()=>{d=prev=null},true);
 addEventListener('pointerup',e=>{const a=d;d=null;if(!a||e.target!==cv||e.pointerId!==a.id)return;
  if(e.timeStamp-a.t>300||!TOOLS.includes(tool)||ptrs.size>1){prev=null;return}
  if(!a.second){prev={x:a.x,y:a.y,t:e.timeStamp,n:a.n};return}
  prev=null;const[x,y]=tw(a.x,a.y);if(strokes.some(q=>q.lk&&pip(x,y,q.p)))return;
  cur=null;incOn=false;selG=null;textPend=null;fillPend=null;panning=false;
  /* quita el punto que dejó el primer toque */
  if(strokes.length===a.n+1){const q=strokes[a.n],b=bb(q);if(!q.img&&(Math.max(b.x1-b.x0,b.y1-b.y0)-q.w*2)*view.z<14){strokes.pop();undo.pop()}}
  sel=[];draw();dblText(a.x,a.y)},true)}

/* pestaña de figuras */
/* ===== Etiquetas de conector: texto sobre líneas, flechas, inhibiciones, curvas, llaves y boceto =====
   La etiqueta es parte del propio conector (s.lb): lo sigue al moverlo, curvarlo, copiarlo, agruparlo o deshacer. */
const isConn=s=>!!(s&&!s.img&&(s.cn||s.lb||(s.k&&s.f&&s.br)));
const LBM=new WeakMap(),LBG=document.createElement('canvas').getContext('2d');let LBS=null;
function lbMeas(L){let m=LBM.get(L);if(m)return m;const lines=L.t.split('\n');LBG.font='400 64px '+(TFONTS[L.ff]||TFONTS.hand).s;let w=1;for(const l of lines)w=Math.max(w,LBG.measureText(l).width);
 m={lines,w,h:lines.length*80};if(teFontsOK())LBM.set(L,m);return m}
/* rectángulo de la etiqueta: en el centro del trazo; en llaves y ramificaciones, al lado de la punta */
function lbRect(s){const L=s.lb,m=lbMeas(L),k=L.s/64,w=(m.w+40)*k,h=(m.h+16)*k;let c=L.at,side=false;
 if(s.cn){const g=s.cn.v.split('|')[0],a=s.cn.a,b=s.cn.b,d=Math.sign(b[0]-a[0])||1;
  if(/^(br|brR|brT|brA|brace|tr2|tr3)$/.test(g)){c=[a[0]-d*(w/2+L.s*.3),(a[1]+b[1])/2];side=true}
  else if(/^tl[23]$/.test(g)){c=[b[0]+d*(w/2+L.s*.3),(a[1]+b[1])/2];side=true}
  else c=cnMidW(s.cn)}
 if(!c){const p=s.p;c=[p[0],p[1]]}
 return{cx:c[0],cy:c[1],w,h,k,side,lines:m.lines,x0:c[0]-w/2,y0:c[1]-h/2,x1:c[0]+w/2,y1:c[1]+h/2}}
function lbDraw(s){const editing=TE&&TE.lbl&&TE.lbl.s===s;LBS=s;
 try{if(editing){path(s);return}const r=lbRect(s);
  if(r.side)path(s);else{const b=_bb0(s),m=r.h*4+(s.w||0)*4;ctx.save();ctx.beginPath();
   const x0=Math.min(b.x0,r.x0)-m,y0=Math.min(b.y0,r.y0)-m;ctx.rect(x0,y0,Math.max(b.x1,r.x1)+m-x0,Math.max(b.y1,r.y1)+m-y0);ctx.rect(r.x0,r.y0,r.w,r.h);ctx.clip('evenodd');try{path(s)}finally{ctx.restore()}}
  ctx.save();ctx.transform(r.k,0,0,r.k,r.cx,r.cy);ctx.globalAlpha=1;ctx.fillStyle=col(s.c);ctx.font='400 64px '+(TFONTS[s.lb.ff]||TFONTS.hand).s;ctx.textAlign='center';ctx.textBaseline='middle';
  r.lines.forEach((l,i)=>ctx.fillText(l,0,(i-(r.lines.length-1)/2)*80));ctx.restore()}
 finally{LBS=null}}
const _bb0=bb;bb=function(s){const e=_bb0(s);if(!s.lb)return e;const r=lbRect(s);return{n:e.n,w:e.w,x0:Math.min(e.x0,r.x0),y0:Math.min(e.y0,r.y0),x1:Math.max(e.x1,r.x1),y1:Math.max(e.y1,r.y1)}};
{const _h=hit;hit=function(s,x,y,r){if(s.lb){const q=lbRect(s);if(x>=q.x0&&x<=q.x1&&y>=q.y0&&y<=q.y1)return true}return _h(s,x,y,r)}}
/* escribir o editar la etiqueta */
function lbEdit(s,tap){if(TE)teCommit();const L=s.lb;let at=null;
 if(!s.cn&&!L){const b=bb(s);at=tap||[(b.x0+b.x1)/2,(b.y0+b.y1)/2]}
 sel=[];teOpen(null,0,0);const T=TE;T.lbl={s};T.at=at;T.c=s.c;T.dbl=1;
 if(L){T.el.value=L.t;T.ff=L.ff;T.fw=L.s/64}
 const r=lbRect({...s,lb:{t:T.el.value||'Texto',ff:T.ff,s:T.fw*64,at:(L&&L.at)||at||undefined}});
 T.t0=T.el.value;T.ff0=T.ff;T.fw0=T.fw;T.center=1;T.wx=r.cx;T.wy=r.cy;T.lfs=-1;
 T.el.style.textAlign='center';T.el.style.background=dark?'#20242B':'#FAFAF7';T.el.placeholder='';teStyle();teRefBar();
 try{T.el.setSelectionRange(T.el.value.length,T.el.value.length)}catch(e){}draw();setTimeout(teReveal,350)}
function lbApply(T,txt,empty){const s=T.lbl.s,i=strokes.indexOf(s);
 if(i<0||(empty&&!s.lb)||(!empty&&s.lb&&txt===T.t0&&T.ff===T.ff0&&Math.abs(T.fw-T.fw0)<1e-9)){draw();return}
 pushU();const n={...s};if(empty)delete n.lb;else{n.lb={t:txt,ff:T.ff,s:T.fw*64};if(!n.cn)n.lb.at=(s.lb&&s.lb.at)||T.at}
 strokes[i]=n;if(tool==='select'||tool==='lasso')sel=[n];draw();save()}
$('sb-lb').onclick=()=>{if(sel.length===1&&isConn(sel[0]))lbEdit(sel[0])};
/* imagen de la etiqueta para exportar a PDF y HTML */
function lbImg(s,color){const r=lbRect(s),S=2,c=document.createElement('canvas');c.width=Math.max(1,Math.round((r.w/r.k)*S));c.height=Math.max(1,Math.round((r.h/r.k)*S));const g=c.getContext('2d');
 g.scale(S,S);g.font='400 64px '+(TFONTS[s.lb.ff]||TFONTS.hand).s;g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';r.lines.forEach((l,i)=>g.fillText(l,r.w/r.k/2,r.h/r.k/2+(i-(r.lines.length-1)/2)*80));return{c,r}}
/* ===== Biblioteca de imágenes, ilustraciones y elementos del lienzo =====
   Se guarda aparte (IndexedDB "lienzo-biblioteca"), así sirve para todas las notas. */
const BL={items:null,sel:new Set(),db:null,busy:false};
const blDB=()=>BL.db||(BL.db=new Promise(r=>{try{const q=indexedDB.open('lienzo-biblioteca',1);q.onupgradeneeded=()=>q.result.createObjectStore('i',{keyPath:'id'});q.onsuccess=()=>r(q.result);q.onerror=q.onblocked=()=>r(null);setTimeout(()=>r(null),4000)}catch(e){r(null)}}));
async function blTx(mode,fn){const d=await blDB();if(!d)return null;return new Promise(r=>{try{const t=d.transaction('i',mode),q=fn(t.objectStore('i'));t.oncomplete=()=>r(q&&q.result!==undefined?q.result:true);t.onerror=t.onabort=()=>r(null)}catch(e){r(null)}})}
async function blLoad(){if(BL.items)return BL.items;const a=await blTx('readonly',s=>s.getAll());if(!BL.items)BL.items=(Array.isArray(a)?a:[]).sort((x,y)=>y.t-x.t);return BL.items}
async function blPut(it){BL.items.unshift(it);const ok=await blTx('readwrite',s=>{s.put(it)});if(!ok)toast('Sin espacio: este elemento se perderá al cerrar la app');else try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}}
const blId=()=>'b'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const blNorm=t=>String(t).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().trim();
const blClean=n=>String(n||'').replace(/\s+/g,' ').trim().slice(0,60)||'Sin nombre';

/* --- tipos de archivo --- */
const BLX={png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',jfif:'image/jpeg',webp:'image/webp',gif:'image/gif',bmp:'image/bmp',svg:'image/svg+xml',avif:'image/avif',ico:'image/x-icon',heic:'image/heic',heif:'image/heif',tif:'image/tiff',tiff:'image/tiff'};
const blExt=n=>{const m=/\.([a-z0-9]+)$/i.exec(n||'');return m?m[1].toLowerCase():''};
const blExtOf=t=>t==='image/svg+xml'?'svg':t==='image/jpeg'?'jpg':t==='image/x-icon'?'ico':(t.split('/')[1]||'png').replace(/[^a-z0-9]/g,'');
function blThumb(im,w,h){const k=Math.min(1,320/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(im,0,0,c.width,c.height);return c.toDataURL('image/png')}
/* un SVG sin tamaño propio se vería diminuto o vacío: se le pone el de su viewBox */
async function blFixSvg(blob){try{const d=new DOMParser().parseFromString(await blob.text(),'image/svg+xml'),s=d.documentElement;if(!s||s.nodeName!=='svg')return blob;
 const num=a=>{const v=s.getAttribute(a);return v&&!v.includes('%')?parseFloat(v):0};let w=num('width'),h=num('height');const vb=(s.getAttribute('viewBox')||'').split(/[\s,]+/).map(Number);
 if(!(w>0&&h>0)){if(vb.length===4&&vb[2]>0&&vb[3]>0){w=vb[2];h=vb[3]}else{w=h=300}}
 else if(vb.length!==4)s.setAttribute('viewBox','0 0 '+w+' '+h);
 const k=512/Math.max(w,h);if(k>1){w*=k;h*=k}s.setAttribute('width',Math.round(w));s.setAttribute('height',Math.round(h));
 return new Blob([new XMLSerializer().serializeToString(d)],{type:'image/svg+xml'})}catch(e){return blob}}
async function blImageItem(blob,name){let type=BLX[blExt(name)]||blob.type||'';if(!/^image\//.test(type))return null;
 blob=new Blob([await blob.arrayBuffer()],{type});if(type==='image/svg+xml')blob=await blFixSvg(blob);
 let src=await blobURL(blob);const im=await loadIm(src);if(!im||!im.naturalWidth)return null;
 let w=im.naturalWidth,h=im.naturalHeight;
 if(type!=='image/svg+xml'&&Math.max(w,h)>4096){const k=4096/Math.max(w,h),c=document.createElement('canvas');c.width=w=Math.round(w*k);c.height=h=Math.round(h*k);c.getContext('2d').drawImage(im,0,0,w,h);blob=urlBlob(c.toDataURL('image/webp',.95))}
 return{id:blId(),kind:'img',name:blClean(name.replace(/^.*\//,'').replace(/\.[a-z0-9]+$/i,'')),t:Date.now(),w,h,blob,thumb:blThumb(im,w,h)}}

/* --- elementos del lienzo --- */
/* dibuja una lista de trazos en un lienzo aparte, con fondo transparente */
async function blRender(L,max){for(const s of L)if(s.img&&s.src){let im=IM.get(s.src);if(!im||!im.complete){im=await loadIm(s.src);if(im)IM.set(s.src,im)}}
 const k={ctx,view,dpr,dark,W,H,TE};dark=false;TE=null;
 try{const b=selBB(L),pad=6,bw=Math.max(b.x1-b.x0,1e-9),bh=Math.max(b.y1-b.y0,1e-9),z=(max-pad*2)/Math.max(bw,bh),c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(bw*z)+pad*2);c.height=Math.max(1,Math.ceil(bh*z)+pad*2);
  ctx=c.getContext('2d');dpr=1;W=c.width;H=c.height;view={x:pad-b.x0*z,y:pad-b.y0*z,z};ctx.setTransform(z,0,0,z,view.x,view.y);ctx.lineCap='round';ctx.lineJoin='round';
  const ix=new Map(L.map((s,i)=>[s,i]));for(const s of L.slice().sort((p,q)=>lvOf(p)-lvOf(q)||ix.get(p)-ix.get(q))){ctx.globalAlpha=1;ctx.setLineDash([]);drawSelObj(s)}return c}
 finally{ctx=k.ctx;view=k.view;dpr=k.dpr;dark=k.dark;W=k.W;H=k.H;TE=k.TE}}
/* solo se admiten datos de dibujo: sin audios, páginas ni enlaces */
function blSafe(L){if(!Array.isArray(L)||!L.length||L.length>20000)return null;const o=[];
 for(const q of L){if(!q||!Array.isArray(q.p)||q.p.length<2||!q.p.every(Number.isFinite))return null;if(q.lk||q.aid||q.hid)continue;if(q.img&&!(typeof q.src==='string'&&q.src.startsWith('data:image/')))continue;
  const s=JSON.parse(JSON.stringify(q));delete s.as;delete s.hs;if(typeof s.c!=='string')s.c='#000000';if(!Number.isFinite(s.w))s.w=0;o.push(s)}return o.length?o:null}
async function blAddSel(){if(!sel.length){toast('Primero selecciona algo');return}
 const raw=[];for(const s of strokes.filter(q=>sel.includes(q))){const c={...s};if(c.img&&!c.src&&c.id)c.src=(await idbGet(c.id))||'';raw.push(c)}
 const L=blSafe(raw);if(!L){toast(raw.some(q=>q.lk)?'Los audios y tarjetas no se pueden guardar en la biblioteca':'La imagen aún se está cargando');return}
 await blLoad();const b=selBB(L),sw=Math.max(b.x1-b.x0,b.y1-b.y0)*view.z,sug='Elemento '+(BL.items.length+1);
 const nm=await askText('Nombre para la biblioteca',sug);if(nm===null)return;
 const big=await blRender(L,1400),blob=urlBlob(big.toDataURL('image/png'));
 await blPut({id:blId(),kind:'obj',name:blClean(nm),t:Date.now(),w:big.width,h:big.height,sw,strokes:L,blob,thumb:blThumb(big,big.width,big.height)});
 if(!$('bib').hidden)blShow();toast('Guardado en la biblioteca')}

/* --- insertar en el lienzo --- */
function blXform(s,k,fx,fy){const f=(x,y)=>[fx+x*k,fy+y*k],pts=a=>a.map((v,i)=>(i%2?fy:fx)+v*k);
 s.p=pts(s.p);s.w=(s.w||0)*k;if(s.er)s.er=s.er.map((v,i)=>i%3===2?v*k:(i%3?fy:fx)+v*k);
 if(s.cn){const c=s.cn;s.cn={...c,a:f(c.a[0],c.a[1]),b:f(c.b[0],c.b[1]),c:c.c?f(c.c[0],c.c[1]):c.c,w:c.w*k,hm:c.hm*k}}
 if(s.lb)s.lb={...s.lb,s:s.lb.s*k,...(s.lb.at?{at:f(s.lb.at[0],s.lb.at[1])}:{})};if(s.sk&&s.sk.r)s.sk={...s.sk,r:s.sk.r*k};return s}
async function blInsert(list){if(!list.length)return;if(BL.busy)return;BL.busy=true;
 try{const made=[],n=list.length,cols=Math.ceil(Math.sqrt(n)),rows=Math.ceil(n/cols),aw=W-40,ah=H-tbTop()-60,cell=Math.min(aw/cols,ah/rows),[cx,cy]=tw(W/2,(H+tbTop())/2);let i=0;
  for(const it of list){const px=cx+((i%cols)-(cols-1)/2)*cell/view.z,py=cy+(Math.floor(i/cols)-(rows-1)/2)*cell/view.z;i++;
   if(it.kind==='obj'){const L=blSafe(it.strokes);if(!L)continue;const b=selBB(L),m=Math.max(b.x1-b.x0,b.y1-b.y0)||1,max=n>1?cell*.9:Math.min(aw,ah)*.85,k=Math.min(it.sw||max*.7,max)/view.z/m;
    const dx=px-k*(b.x0+b.x1)/2,dy=py-k*(b.y0+b.y1)/2;for(const s of L){blXform(s,k,dx,dy);if(s.img)s.id=newImgId()}fixBind(L);
    if(L.length>1){const g='g'+newBid();for(const s of L)s.grp=g}made.push(...L)}
   else{const src=await blobURL(it.blob),im=await loadIm(src);if(!im)continue;IM.set(src,im);
    let sw=Math.min(aw*.6,Math.max(it.w,160));let sh=sw*it.h/it.w;const mx=n>1?cell*.9:ah*.8,r=Math.min(1,mx/Math.max(n>1?sw:sh,sh));sw*=r;sh*=r;
    const w=sw/view.z,h=sh/view.z,x=px-w/2,y=py-h/2;made.push({img:1,id:newImgId(),src,iw:it.w,ih:it.h,c:'#000000',w:0,p:[x,y,x+w,y,x+w,y+h,x,y+h]})}}
  if(!made.length){toast('No se pudo insertar');return}
  blClose();pushU();strokes=strokes.concat(made);setTool('lasso');sel=made;draw();save();toast('Insertado')}
 finally{BL.busy=false}}

/* --- ZIP (importar y exportar todo en un solo archivo) --- */
const CRCT=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
function crc32(u){let c=0xffffffff;for(let i=0;i<u.length;i++)c=CRCT[(c^u[i])&255]^(c>>>8);return(c^0xffffffff)>>>0}
function zipMake(files){const enc=new TextEncoder(),parts=[],cen=[];let off=0;
 for(const{name,data}of files){const nm=enc.encode(name),crc=crc32(data),h=new DataView(new ArrayBuffer(30)),c=new DataView(new ArrayBuffer(46));
  h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x800,true);h.setUint16(12,33,true);h.setUint32(14,crc,true);h.setUint32(18,data.length,true);h.setUint32(22,data.length,true);h.setUint16(26,nm.length,true);
  c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x800,true);c.setUint16(14,33,true);c.setUint32(16,crc,true);c.setUint32(20,data.length,true);c.setUint32(24,data.length,true);c.setUint16(28,nm.length,true);c.setUint32(42,off,true);
  parts.push(h.buffer,nm,data);cen.push(c.buffer,nm);off+=30+nm.length+data.length}
 const size=cen.reduce((a,b)=>a+b.byteLength,0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,size,true);e.setUint32(16,off,true);
 return new Blob([...parts,...cen,e.buffer],{type:'application/zip'})}
async function zipRead(file,want){const buf=await file.arrayBuffer(),v=new DataView(buf),dec=new TextDecoder();let e=buf.byteLength-22;
 while(e>=0&&e>buf.byteLength-66000&&v.getUint32(e,true)!==0x06054b50)e--;if(e<0||v.getUint32(e,true)!==0x06054b50)throw new Error('zip');
 const n=Math.min(v.getUint16(e+10,true),65535);let p=v.getUint32(e+16,true);const out=new Map();let total=0;
 for(let i=0;i<n;i++){if(v.getUint32(p,true)!==0x02014b50)break;const met=v.getUint16(p+10,true),cs=v.getUint32(p+20,true),us=v.getUint32(p+24,true),nl=v.getUint16(p+28,true),xl=v.getUint16(p+30,true),cl=v.getUint16(p+32,true),lo=v.getUint32(p+42,true),name=dec.decode(new Uint8Array(buf,p+46,nl));p+=46+nl+xl+cl;
  if(want&&!want(name))continue;total+=us;if(us>6e7||total>4e8||name.endsWith('/')||name.startsWith('__MACOSX'))continue;
  const start=lo+30+v.getUint16(lo+26,true)+v.getUint16(lo+28,true),raw=new Uint8Array(buf,start,cs);
  if(met===0)out.set(name,new Blob([raw]));else if(met===8&&window.DecompressionStream)out.set(name,await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).blob())}
 return out}
async function blExport(list){if(!list.length){toast('La biblioteca está vacía');return}toast('Preparando archivo…');
 const used=new Set(),files=[],man=[];
 for(const it of list){const ext=blExtOf(it.blob.type||'image/png'),base=it.name.replace(/[\\/:*?"<>|\x00-\x1f]/g,'-')||'imagen';let f=base+'.'+ext,i=2;while(used.has(f.toLowerCase()))f=base+' '+(i++)+'.'+ext;used.add(f.toLowerCase());
  files.push({name:f,data:new Uint8Array(await it.blob.arrayBuffer())});man.push({file:f,name:it.name,kind:it.kind,...(it.kind==='obj'?{sw:it.sw,strokes:it.strokes}:{})})}
 files.push({name:'biblioteca.json',data:new TextEncoder().encode(JSON.stringify({format:'lienzo-biblioteca',v:1,items:man}))});
 await saveFile(zipMake(files),'Biblioteca InfiNote '+new Date().toISOString().slice(0,10)+'.zip')}
async function blZip(file){const z=await zipRead(file),out=[];let man=null;
 const j=z.get('biblioteca.json');if(j)try{const d=JSON.parse(await j.text());if(d&&d.format==='lienzo-biblioteca'&&Array.isArray(d.items))man=d.items}catch(e){}
 if(man){for(const m of man){const f=z.get(m.file);if(!f)continue;const it=await blImageItem(f,String(m.file));if(!it)continue;it.name=blClean(m.name);
    if(m.kind==='obj'){const L=blSafe(m.strokes);if(L){it.kind='obj';it.strokes=L;it.sw=Number(m.sw)||200}}out.push(it)}}
 else for(const[name,f]of z){if(!BLX[blExt(name)])continue;const it=await blImageItem(f,name);if(it)out.push(it)}
 return out}
async function blImport(files){if(!files.length)return;await blLoad();toast('Importando…');let ok=0;const bad=[];
 for(const f of files){try{if(blExt(f.name)==='zip'||/zip/.test(f.type)){const L=await blZip(f);if(!L.length)bad.push(f.name);for(const it of L.reverse()){await blPut(it);ok++}}
   else{const it=await blImageItem(f,f.name);if(it){await blPut(it);ok++}else bad.push(f.name)}}catch(e){bad.push(f.name)}
  blShow()}
 toast(bad.length?(ok?ok+' importados. ':'')+'No compatible: '+bad.slice(0,2).join(', ')+(bad.length>2?'…':''):ok+(ok===1?' elemento importado':' elementos importados'))}
function blPick(){const i=document.createElement('input');i.type='file';i.multiple=true;i.style.display='none';document.body.appendChild(i);i.onchange=()=>{const f=[...i.files];i.remove();blImport(f)};i.click()}

/* --- panel --- */
const blChosen=()=>(BL.items||[]).filter(i=>BL.sel.has(i.id));
async function blRename(it){const n=await askText('Renombrar',it.name);if(n===null)return;it.name=blClean(n);await blTx('readwrite',s=>{s.put(it)});blShow()}
async function blDelete(list){if(!list.length)return;if(!await askYes(list.length===1?'¿Eliminar «'+list[0].name+'» de la biblioteca?':'¿Eliminar '+list.length+' elementos de la biblioteca?'))return;
 const ids=new Set(list.map(i=>i.id));BL.items=BL.items.filter(i=>!ids.has(i.id));for(const id of ids)BL.sel.delete(id);try{const k='lienzo-bl-del';localStorage.setItem(k,JSON.stringify([...JSON.parse(localStorage.getItem(k)||'[]'),...ids].slice(-500)))}catch(e){}await blTx('readwrite',s=>{for(const id of ids)s.delete(id)});blShow();toast('Eliminado')}
function blBar(){const b=$('bibb'),n=BL.sel.size;b.textContent='';const add=(t,f,c)=>{const x=mkBtn(t,f);if(c)x.className=c;b.appendChild(x)};
 if(n){add('Insertar ('+n+')',()=>blInsert(blChosen()),'pri');if(n===1)add('Renombrar',()=>blRename(blChosen()[0]));add('Exportar',()=>blExport(blChosen()));add('Eliminar',()=>blDelete(blChosen()))}
 else{add('Importar',blPick,'pri');add('Exportar todo',()=>blExport(BL.items||[]));if(sel.length)add('Añadir selección',blAddSel)}}
function blShow(){const g=$('bibg'),q=blNorm($('bibf').value),all=BL.items||[],L=all.filter(i=>!q||blNorm(i.name).includes(q));g.textContent='';$('bibn').textContent=all.length||'';
 if(!L.length){const e=document.createElement('div');e.className='bibe';e.textContent=all.length?'Nada con ese nombre.':'Tu biblioteca está vacía. Toca «Importar», o selecciona algo en el lienzo y toca «Biblioteca».';g.appendChild(e)}
 for(const it of L){const d=document.createElement('div');d.className='bit'+(BL.sel.has(it.id)?' on':'');
  const th=mkBtn('',()=>{if(BL.sel.size)tg();else blInsert([it])});th.className='th';th.title=it.name;const im=document.createElement('img');im.src=it.thumb;im.alt=it.name;im.loading='lazy';th.appendChild(im);
  const tg=()=>{BL.sel.has(it.id)?BL.sel.delete(it.id):BL.sel.add(it.id);d.classList.toggle('on');ck.firstChild.textContent=BL.sel.has(it.id)?'✓':'';ck.setAttribute('aria-pressed',BL.sel.has(it.id));blBar()};
  const ck=mkBtn('',()=>tg());ck.className='ck';ck.setAttribute('aria-label','Seleccionar '+it.name);const i=document.createElement('i');i.textContent=BL.sel.has(it.id)?'✓':'';ck.appendChild(i);
  const nm=mkBtn(it.name,()=>blRename(it));nm.className='nm';nm.title='Renombrar';d.append(th,ck,nm);g.appendChild(d)}
 blBar()}
async function blOpen(){closePop();if(TE)teCommit();BL.sel.clear();$('bibf').value='';$('bibm').hidden=true;$('bibs').hidden=false;$('bib').hidden=false;blShow();await blLoad();blShow()}
function blClose(){$('bib').hidden=true;$('bibs').hidden=true;$('bibm').hidden=true;BL.sel.clear()}
$('bibq').onclick=blOpen;$('bibc').onclick=blClose;$('bibs').onclick=blClose;$('bibf').oninput=blShow;$('sb-bib').onclick=blAddSel;
$('bibk').onclick=()=>{$('bibm').hidden=!$('bibm').hidden};
$('bibm').onclick=e=>{const a=e.target.dataset.a;if(!a)return;$('bibm').hidden=true;
 if(a==='im')blPick();else if(a==='ex')blExport(BL.sel.size?blChosen():BL.items||[]);else if(a==='all'){const q=blNorm($('bibf').value);for(const i of BL.items||[])if(!q||blNorm(i.name).includes(q))BL.sel.add(i.id);blShow()}
 else if(a==='none'){BL.sel.clear();blShow()}else if(a==='del'){if(BL.sel.size)blDelete(blChosen());else toast('Marca primero lo que quieres eliminar')}};
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('bib').hidden&&$('dg').hidden)blClose()});
try{setTool('view')}catch(e){}

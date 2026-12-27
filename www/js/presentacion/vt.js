
/* ===== Mapa general (botón "Ver todo") =====
   Muestra TODO el apunte de una vez y lo divide en SECCIONES (grupos de contenido separados por espacio vacío).
   Abajo hay una tira con la miniatura de cada sección: tocarla te lleva ahí. También puedes tocar una sección en el mapa. */
(()=>{
const D=Math.min(2,window.devicePixelRatio||1);
let ov=null,cvs=null,g=null,info=null,strip=null,hint=null,M={x:0,y:0,z:1},zMin=.001,raf=0,B=null,FB=null,SEC=[],LOOSE=[];
const P=new Map();let moved=false,st=null,pinch=null;
const ok=n=>typeof n==='number'&&isFinite(n);
const AC='#0ea5e9';
function scan(){
 const items=[];let x0=1e15,y0=1e15,x1=-1e15,y1=-1e15;
 for(const s of strokes){
  if(!s.p||s.p.length<2)continue;
  let a,b,c,d;try{const e=bb(s);a=e.x0;b=e.y0;c=e.x1;d=e.y1}catch(_){continue}
  if(!ok(a)||!ok(b)||!ok(c)||!ok(d))continue;
  if(s.lb){try{const r=lbRect(s);if(r&&ok(r.x0)&&ok(r.y0)&&ok(r.x1)&&ok(r.y1)){a=Math.min(a,r.x0);b=Math.min(b,r.y0);c=Math.max(c,r.x1);d=Math.max(d,r.y1)}}catch(_){}}
  items.push({s,x0:a,y0:b,x1:c,y1:d});
  if(a<x0)x0=a;if(b<y0)y0=b;if(c>x1)x1=c;if(d>y1)y1=d}
 return items.length?{items,B:{x0,y0,x1,y1,n:items.length}}:null}
/* --- secciones: se marcan las celdas de una cuadrícula que toca el contenido y se unen las celdas vecinas --- */
function clusterOnce(items,B,cs){
 const bw=B.x1-B.x0,bh=B.y1-B.y0,nx=Math.floor(bw/cs)+1,ny=Math.floor(bh/cs)+1,mark=new Uint8Array(nx*ny);
 const cx=x=>Math.max(0,Math.min(nx-1,Math.floor((x-B.x0)/cs))),cy=y=>Math.max(0,Math.min(ny-1,Math.floor((y-B.y0)/cs)));
 const mk=(i,j)=>{if(i>=0&&j>=0)mark[j*nx+i]=1};
 for(const it of items){const s=it.s,p=s.p;
  if(s.img||s.f||p.length<4){const j1=cy(it.y1),i1=cx(it.x1);for(let j=cy(it.y0);j<=j1;j++)for(let i=cx(it.x0);i<=i1;i++)mk(i,j);continue}
  let px=NaN,py=NaN;
  for(let k=0;k<p.length;k+=2){const x=p[k],y=p[k+1];if(!ok(x)||!ok(y))continue;
   if(ok(px)){const d=Math.max(Math.abs(x-px),Math.abs(y-py));if(d>cs){const n=Math.ceil(d/cs);for(let t=1;t<n;t++)mk(cx(px+(x-px)*t/n),cy(py+(y-py)*t/n))}}
   mk(cx(x),cy(y));px=x;py=y}}
 const lab=new Int32Array(nx*ny).fill(-1);let nl=0;const stk=[];
 for(let q=0;q<mark.length;q++){if(!mark[q]||lab[q]!==-1)continue;lab[q]=nl;stk.length=0;stk.push(q);
  while(stk.length){const c=stk.pop(),ci=c%nx,cj=(c-ci)/nx;
   for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){const ni=ci+di,nj=cj+dj;if(ni<0||nj<0||ni>=nx||nj>=ny)continue;const n=nj*nx+ni;if(mark[n]&&lab[n]===-1){lab[n]=nl;stk.push(n)}}}
  nl++}
 const comps=[];for(let i=0;i<nl;i++)comps.push({list:[],x0:1e15,y0:1e15,x1:-1e15,y1:-1e15});
 for(const it of items){const s=it.s,p=s.p;let i,j;
  if(s.img||s.f||p.length<4){i=cx((it.x0+it.x1)/2);j=cy((it.y0+it.y1)/2)}
  else{let k=0;while(k<p.length&&!(ok(p[k])&&ok(p[k+1])))k+=2;if(k>=p.length)continue;i=cx(p[k]);j=cy(p[k+1])}
  let l=lab[j*nx+i];if(l<0){l=0}
  const c=comps[l];c.list.push(it);if(it.x0<c.x0)c.x0=it.x0;if(it.y0<c.y0)c.y0=it.y0;if(it.x1>c.x1)c.x1=it.x1;if(it.y1>c.y1)c.y1=it.y1}
 return comps.filter(c=>c.list.length)}
function textTitle(c){
 let best=null,bh=0;
 for(const it of c.list){const s=it.s;if(!(s.img&&s.txt&&typeof s.tx==='string'))continue;const t=s.tx.split('\n').map(x=>x.trim()).find(Boolean);if(!t||t.length<2)continue;const h=it.y1-it.y0;if(h>bh){bh=h;best=t}}
 if(!best)return'';return best.length>30?best.slice(0,29)+'…':best}
function sections(items,B){
 const span=Math.max(B.x1-B.x0,B.y1-B.y0,100);let cs=Math.max(80,span/40),comps=[],tries=0;
 for(;;){
  comps=clusterOnce(items,B,cs);
  const loose=c=>c.list.length<=2&&!c.list.some(it=>it.s.img)&&Math.max(c.x1-c.x0,c.y1-c.y0)<cs*.8;
  if(comps.filter(c=>!loose(c)).length<=60||++tries>6)break;cs*=1.6}
 const isLoose=c=>c.list.length<=2&&!c.list.some(it=>it.s.img)&&Math.max(c.x1-c.x0,c.y1-c.y0)<cs*.8;
 const main=comps.filter(c=>!isLoose(c)),loose=comps.filter(isLoose);
 /* orden de lectura: por filas (arriba→abajo) y dentro de cada fila izquierda→derecha */
 main.sort((a,b)=>a.y0-b.y0);const rows=[];
 for(const c of main){const r=rows.find(r=>c.y0<r.y0+(r.y1-r.y0)*.6);if(r){r.items.push(c);r.y1=Math.max(r.y1,c.y1)}else rows.push({y0:c.y0,y1:c.y1,items:[c]})}
 const out=[];for(const r of rows){r.items.sort((a,b)=>a.x0-b.x0);for(const c of r.items)out.push(c)}
 out.forEach((c,i)=>{c.n=i+1;c.title=textTitle(c)||('Sección '+(i+1))});
 return{main:out,loose}}
/* --- dibujo --- */
function ordered(list){const a=[],b=[],c=[];for(const s of list){(s.img?a:s.hl?b:c).push(s)}return a.concat(b,c)}
function drawStroke(gx,s,z,ox,oy,dk){if(s.img)block(gx,s,z,ox,oy,dk);else line(gx,s,z,ox,oy,dk)}
function line(gx,s,z,ox,oy,dk){
 const p=s.p,n=p.length;let c;try{c=col(s.c||'#000000')}catch(_){c=dk?'#fff':'#000'}
 gx.globalAlpha=s.hl?.35:(s.o>0&&s.o<1?s.o:1);
 gx.strokeStyle=c;gx.fillStyle=c;gx.lineWidth=Math.min(40,Math.max((s.w||1)*z*(s.hl?1.6:1),1.3));
 let X=p[0]*z+ox,Y=p[1]*z+oy;if(!ok(X)||!ok(Y))return;
 gx.beginPath();gx.moveTo(X,Y);
 if(n<4){gx.lineTo(X+.1,Y)}
 else{let lx=X,ly=Y;for(let i=2;i<n;i+=2){const x=p[i]*z+ox,y=p[i+1]*z+oy;if(!ok(x)||!ok(y))continue;if(Math.abs(x-lx)+Math.abs(y-ly)<.7&&i<n-2)continue;gx.lineTo(x,y);lx=x;ly=y}}
 if(s.f){gx.closePath();gx.fill()}else gx.stroke()}
function block(gx,s,z,ox,oy,dk){
 const p=s.p;if(!p||p.length<8)return;
 const X=i=>p[i]*z+ox,Y=i=>p[i+1]*z+oy;
 let im=null;if(s.src&&!s.fill&&!s.txt){try{im=getIm(s.src)}catch(_){}}
 if(im){const iw=s.iw||im.naturalWidth,ih=s.ih||im.naturalHeight;
  if(iw>0&&ih>0){gx.save();gx.globalAlpha=1;gx.transform((p[2]-p[0])/iw*z,(p[3]-p[1])/iw*z,(p[6]-p[0])/ih*z,(p[7]-p[1])/ih*z,X(0),Y(0));gx.drawImage(im,0,0,iw,ih);gx.restore();return}}
 let c;try{c=col(s.c||'#808080')}catch(_){c='#808080'}
 gx.globalAlpha=s.fill?.5:.28;gx.fillStyle=c;gx.strokeStyle=c;gx.lineWidth=1;
 gx.beginPath();gx.moveTo(X(0),Y(0));gx.lineTo(X(2),Y(2));gx.lineTo(X(4),Y(4));gx.lineTo(X(6),Y(6));gx.closePath();gx.fill();
 gx.globalAlpha=.6;gx.stroke();gx.globalAlpha=1}
function cw(){return cvs.width/D}function ch(){return cvs.height/D}
function build(){
 if(ov)return;
 ov=document.createElement('div');ov.id='vtm';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Mapa general');
 ov.innerHTML='<div class="vh"><b>Mapa general<small></small></b><button type="button" data-a="fit" title="Ajustar todo en la pantalla normal">Ajustar</button><button type="button" data-a="x" aria-label="Cerrar">✕</button></div><div class="vb"><canvas class="vm"></canvas><div class="vt"></div></div><div class="vs"></div>';
 document.body.appendChild(ov);
 cvs=ov.querySelector('canvas.vm');g=cvs.getContext('2d');info=ov.querySelector('small');strip=ov.querySelector('.vs');hint=ov.querySelector('.vt');
 ov.querySelector('[data-a="x"]').onclick=close;
 ov.querySelector('[data-a="fit"]').onclick=()=>{close();try{fitOld()}catch(e){}};
 cvs.addEventListener('pointerdown',down);cvs.addEventListener('pointermove',move);
 cvs.addEventListener('pointerup',up);cvs.addEventListener('pointercancel',up);
 cvs.addEventListener('wheel',e=>{e.preventDefault();const r=cvs.getBoundingClientRect();zoomAt(e.clientX-r.left,e.clientY-r.top,Math.exp(-e.deltaY*(e.ctrlKey?.01:.0015)));sched()},{passive:false});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&ov.classList.contains('on'))close()});
 addEventListener('resize',()=>{if(ov.classList.contains('on')){size();fitMap();sched()}});
}
function size(){const r=cvs.getBoundingClientRect();cvs.width=Math.max(1,Math.round(r.width*D));cvs.height=Math.max(1,Math.round(r.height*D))}
function fitMap(){
 const m=22,F=FB||B,bw=Math.max(F.x1-F.x0,20),bh=Math.max(F.y1-F.y0,20),z=Math.min((cw()-2*m)/bw,(ch()-2*m-24)/bh,4);
 M.z=z;zMin=z*.04;M.x=(cw()-(F.x1+F.x0)*z)/2;M.y=(ch()-24-(F.y1+F.y0)*z)/2}
function zoomAt(px,py,k){const nz=Math.min(12,Math.max(zMin,M.z*k));k=nz/M.z;M.x=px-(px-M.x)*k;M.y=py-(py-M.y)*k;M.z=nz}
function sched(){if(raf)return;raf=requestAnimationFrame(()=>{raf=0;render()})}
let snap=null,S0=null;
function render(){
 if(!ov.classList.contains('on'))return;
 const z=M.z,W0=cw(),H0=ch(),dk=!!dark;
 if(P.size&&moved&&S0){const k=z/S0.z;g.setTransform(D,0,0,D,0,0);g.globalAlpha=1;g.fillStyle=dk?'#20242B':'#FAFAF7';g.fillRect(0,0,W0,H0);g.drawImage(snap,M.x-S0.x*k,M.y-S0.y*k,W0*k,H0*k);return}
 g.setTransform(D,0,0,D,0,0);g.globalAlpha=1;g.fillStyle=dk?'#20242B':'#FAFAF7';g.fillRect(0,0,W0,H0);
 g.lineCap='round';g.lineJoin='round';
 const vis=s=>{try{const e=bb(s);return e.x1*z+M.x>-20&&e.x0*z+M.x<W0+20&&e.y1*z+M.y>-20&&e.y0*z+M.y<H0+20}catch(_){return false}};
 const L=[];for(const it of ALL){if(vis(it.s))L.push(it.s)}
 for(const s of ordered(L))drawStroke(g,s,z,M.x,M.y,dk);
 g.globalAlpha=1;
 /* cuadros de sección con su número */
 if(SEC.length>1){
  g.setLineDash([6,4]);g.lineWidth=1.6;
  for(const c of SEC){
   const x=c.x0*z+M.x-6,y=c.y0*z+M.y-6,w=(c.x1-c.x0)*z+12,h=(c.y1-c.y0)*z+12;
   if(x>W0||y>H0||x+w<0||y+h<0)continue;
   g.strokeStyle=AC;g.globalAlpha=.75;rrectP(g,x,y,Math.max(w,14),Math.max(h,14),8);g.stroke()}
  g.setLineDash([]);g.globalAlpha=1;
  for(const c of SEC){const bx=c.x0*z+M.x-6,by=c.y0*z+M.y-6;if(bx>W0||by>H0||bx<-30||by<-30)continue;
   g.fillStyle=AC;g.beginPath();g.arc(bx+2,by+2,11,0,7);g.fill();g.fillStyle='#fff';g.font='700 12px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(String(c.n),bx+2,by+2.5);
   const bw=(c.x1-c.x0)*z;if(bw>60){g.textAlign='left';g.fillStyle=dk?'#f0efed':'#2c2c2b';let t=c.title;while(t.length>3&&g.measureText(t).width>bw-8)t=t.slice(0,-2)+'…';g.fillText(t,bx+17,by+2.5)}}
  g.textAlign='left';g.textBaseline='alphabetic'}
 /* recuadro de lo que se ve ahora en el lienzo normal */
 if(ok(view.x)&&ok(view.z)&&view.z>0){
  let rx=(-view.x/view.z)*z+M.x,ry=(-view.y/view.z)*z+M.y,rw=(W/view.z)*z,rh=(H/view.z)*z;
  const mn=16;let cx=rx+rw/2,cy=ry+rh/2;if(rw<mn){rx=cx-mn/2;rw=mn}if(rh<mn){ry=cy-mn/2;rh=mn}
  g.fillStyle='rgba(98,211,255,.14)';g.fillRect(rx,ry,rw,rh);
  g.lineWidth=2.2;g.strokeStyle='#38bdf8';g.strokeRect(rx,ry,rw,rh);
  if(rw<=mn+1){g.beginPath();g.moveTo(cx-14,cy);g.lineTo(cx+14,cy);g.moveTo(cx,cy-14);g.lineTo(cx,cy+14);g.stroke()}}
 if(!snap)snap=document.createElement('canvas');
 if(snap.width!==cvs.width||snap.height!==cvs.height){snap.width=cvs.width;snap.height=cvs.height}
 const sg=snap.getContext('2d');sg.clearRect(0,0,snap.width,snap.height);sg.drawImage(cvs,0,0);S0={x:M.x,y:M.y,z:M.z};
}
function rrectP(gx,x,y,w,h,r){gx.beginPath();gx.moveTo(x+r,y);gx.arcTo(x+w,y,x+w,y+h,r);gx.arcTo(x+w,y+h,x,y+h,r);gx.arcTo(x,y+h,x,y,r);gx.arcTo(x,y,x+w,y,r);gx.closePath()}
/* --- tira de secciones con miniaturas --- */
function thumbs(){
 strip.innerHTML='';
 if(SEC.length<2){strip.classList.remove('on');return}
 const dk=!!dark,TW=132,TH=82;
 for(const c of SEC){
  const b=document.createElement('button');b.type='button';b.className='vc';b.setAttribute('aria-label','Ir a '+c.title);
  const cv=document.createElement('canvas');cv.width=TW*D;cv.height=TH*D;
  const t=cv.getContext('2d');t.setTransform(D,0,0,D,0,0);t.fillStyle=dk?'#20242B':'#FAFAF7';t.fillRect(0,0,TW,TH);t.lineCap='round';t.lineJoin='round';
  const bw=Math.max(c.x1-c.x0,20),bh=Math.max(c.y1-c.y0,20),z=Math.min((TW-12)/bw,(TH-12)/bh,2),ox=(TW-(c.x1+c.x0)*z)/2,oy=(TH-(c.y1+c.y0)*z)/2;
  try{for(const s of ordered(c.list.map(it=>it.s)))drawStroke(t,s,z,ox,oy,dk)}catch(_){}
  const sp=document.createElement('span'),n=document.createElement('i'),e=document.createElement('em');n.textContent=c.n;e.textContent=c.title;sp.append(n,e);
  b.append(cv,sp);b.onclick=()=>goSec(c);strip.appendChild(b)}
 strip.classList.add('on');strip.scrollLeft=0}
/* --- gestos --- */
function pt(e){const r=cvs.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
function down(e){
 try{cvs.setPointerCapture(e.pointerId)}catch(_){}
 P.set(e.pointerId,pt(e));
 if(P.size===1){moved=false;st=pt(e);pinch=null}else{moved=true;pinch=null}}
function move(e){
 if(!P.has(e.pointerId))return;
 const o=P.get(e.pointerId),n=pt(e);P.set(e.pointerId,n);
 if(P.size===1){
  if(!moved&&Math.hypot(n.x-st.x,n.y-st.y)>8)moved=true;
  if(moved){M.x+=n.x-o.x;M.y+=n.y-o.y;sched()}}
 else if(P.size>=2){
  const a=[...P.values()],d=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1,c={x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2};
  if(pinch){M.x+=c.x-pinch.c.x;M.y+=c.y-pinch.c.y;zoomAt(c.x,c.y,d/pinch.d);sched()}
  pinch={d,c}}}
function up(e){
 const had=P.has(e.pointerId),n=pt(e);P.delete(e.pointerId);pinch=null;
 if(had&&P.size===0&&!moved&&e.type==='pointerup')tap(n.x,n.y);
 else if(had&&P.size===0)sched()}
function tap(x,y){
 const z=M.z,wx=(x-M.x)/z,wy=(y-M.y)/z,pad=8/z;
 let hit=null,ha=Infinity;
 for(const c of SEC.concat(LOOSE)){if(wx>=c.x0-pad&&wx<=c.x1+pad&&wy>=c.y0-pad&&wy<=c.y1+pad){const a=(c.x1-c.x0+2*pad)*(c.y1-c.y0+2*pad);if(a<ha){ha=a;hit=c}}}
 if(hit&&SEC.length>1)goSec(hit);else goPt(wx,wy)}
function topY(){const tb=document.getElementById('tb');return tb?tb.getBoundingClientRect().bottom:0}
function goPt(wx,wy){
 const tz=(ok(view.z)&&view.z>=.5)?view.z:1;
 view={z:tz,x:W/2-wx*tz,y:(topY()+H)/2-wy*tz};
 mon();close();draw();save()}
function goSec(c){
 const top=topY(),aw=W-24,ah=H-top-24,bw=Math.max(c.x1-c.x0,40),bh=Math.max(c.y1-c.y0,40);
 let z=Math.min(aw/bw,ah/bh,1.5),x,y;
 if(z<.4){z=.5;x=16-c.x0*z;y=top+16-c.y0*z}
 else{x=12+(aw-bw*z)/2-c.x0*z;y=top+12+(ah-bh*z)/2-c.y0*z}
 view={z,x,y};mon();close();draw();save();
 if(c.n)toast('Sección '+c.n+(c.title&&c.title!=='Sección '+c.n?' · '+c.title:''))}
function open(){
 const sc=scan();
 if(!sc){toast('El lienzo está vacío');return}
 B=sc.B;ALL=sc.items;
 let r={main:[],loose:[]};try{r=sections(sc.items,sc.B)}catch(e){console.warn('secciones',e)}
 SEC=r.main;LOOSE=r.loose;
 /* el mapa se ajusta a las secciones; un trazo suelto lejano no debe encoger todo lo demás */
 FB=null;if(SEC.length){FB={x0:1e15,y0:1e15,x1:-1e15,y1:-1e15};for(const c of SEC){FB.x0=Math.min(FB.x0,c.x0);FB.y0=Math.min(FB.y0,c.y0);FB.x1=Math.max(FB.x1,c.x1);FB.y1=Math.max(FB.y1,c.y1)}}
 build();ov.classList.add('on');S0=null;
 thumbs();size();fitMap();
 const ns=SEC.length;
 info.textContent=(ns>1?ns+' secciones · '+B.n+' elementos':B.n+' elementos')+(LOOSE.length&&ns?' · '+LOOSE.length+' suelto'+(LOOSE.length>1?'s':''):'');
 hint.textContent=ns>1?'Toca una sección (aquí o abajo) para ir · Pellizca para mover el mapa':'Toca un lugar para ir ahí · Pellizca para mover el mapa';
 render()}
let ALL=[];
function close(){if(ov)ov.classList.remove('on');P.clear();pinch=null}
/* --- minimapa fijo: dónde estás dentro de todo el apunte --- */
let mm=null,mc=null,cache=null,csig='',vsig='',T=null,drag=false,busy=false,last=0,down_=0,job=0;
const touch=e=>{last=performance.now();if(e.type==='pointerdown')down_=1;else if(e.type!=='pointermove'&&e.type!=='wheel')down_=0};
for(const n of['pointerdown','pointermove','pointerup','pointercancel','wheel'])addEventListener(n,touch,{capture:true,passive:true});
function rebuild(sig,dk){
 busy=true;const my=++job,src=strokes,sc=scan();
 const done=c=>{busy=false;if(my!==job)return;cache=c;csig=sig;vsig='';mdraw()};
 if(!sc)return done({src,B:null});
 const b=sc.B,z=Math.min(360/Math.max(b.x1-b.x0,20),270/Math.max(b.y1-b.y0,20),3),cv=document.createElement('canvas');
 cv.width=Math.ceil(Math.max(b.x1-b.x0,20)*z);cv.height=Math.ceil(Math.max(b.y1-b.y0,20)*z);
 const t=cv.getContext('2d');t.lineCap=t.lineJoin='round';
 const L=ordered(sc.items.map(i=>i.s));let i=0;
 const step=()=>{if(my!==job){busy=false;return}
  if(down_||performance.now()-last<250)return setTimeout(step,250);
  const t0=performance.now();try{while(i<L.length&&performance.now()-t0<6)drawStroke(t,L[i++],z,-b.x0*z,-b.y0*z,dk)}catch(e){i++}
  if(i<L.length)setTimeout(step,16);else done({src,B:b,cv,z})};
 step()}
const mget=()=>{try{return localStorage.getItem('lienzo-mini')}catch(e){return null}};
const mset=v=>{try{localStorage.setItem('lienzo-mini',v)}catch(e){}};
function mbuild(){
 if(mm)return;
 const st=document.createElement('style');
 st.textContent='#lzmm{position:fixed;left:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:5;background:var(--ui);color:var(--ui-t);border:1px solid var(--line);border-radius:14px;box-shadow:0 6px 20px rgba(0,0,0,.3);overflow:hidden}#lzmm canvas{display:block;touch-action:none}#lzmm div{display:flex}#lzmm button{flex:1;min-height:36px;padding:0;border:0;border-radius:0;font-size:13px}';
 document.head.appendChild(st);
 mm=document.createElement('div');mm.id='lzmm';mm.hidden=true;
 mm.innerHTML='<canvas aria-label="Minimapa: toca para moverte"></canvas><div><button type="button" data-m="t">Tamaño</button><button type="button" data-m="m">Mapa</button><button type="button" data-m="x" aria-label="Ocultar minimapa">✕</button></div>';
 document.body.appendChild(mm);mc=mm.querySelector('canvas');
 mm.querySelector('[data-m="t"]').onclick=()=>{mset(mget()==='b'?'s':'b');vsig='';mdraw()};
 mm.querySelector('[data-m="m"]').onclick=()=>open();
 mm.querySelector('[data-m="x"]').onclick=()=>{mset('0');mm.hidden=true};
 const go=e=>{if(!T)return;const r=mc.getBoundingClientRect(),wx=(e.clientX-r.left-T.x)/T.z,wy=(e.clientY-r.top-T.y)/T.z;view={z:view.z,x:W/2-wx*view.z,y:(topY()+H)/2-wy*view.z};draw();mdraw()};
 mc.addEventListener('pointerdown',e=>{e.preventDefault();drag=true;try{mc.setPointerCapture(e.pointerId)}catch(_){}go(e)});
 mc.addEventListener('pointermove',e=>{if(drag)go(e)});
 const end=()=>{if(!drag)return;drag=false;save();mdraw()};
 mc.addEventListener('pointerup',end);mc.addEventListener('pointercancel',end);
}
function mdraw(){
 const m=mget();
 if((m!=='s'&&m!=='b')||(ov&&ov.classList.contains('on'))){if(mm)mm.hidden=true;return}
 if(!ok(view.z)||view.z<=0)return;
 mbuild();
 const big=m==='b',w=big?Math.min(300,innerWidth-20):150,h=big?Math.round(w*.75):110,dk=!!dark;
 const sig=[strokes.length,undo.length,dk].join();
 if(!busy&&(sig!==csig||!cache||cache.src!==strokes)&&!down_&&performance.now()-last>(cache?900:0))rebuild(sig,dk);
 if(!cache)return;
 const now=[view.x,view.y,view.z,W,H,w].join();
 if(!mm.hidden&&now===vsig)return;
 vsig=now;mm.hidden=false;
 if(mc.width!==w*D||mc.height!==h*D){mc.width=w*D;mc.height=h*D;mc.style.width=w+'px';mc.style.height=h+'px'}
 const vx=-view.x/view.z,vy=-view.y/view.z,vw=W/view.z,vh=H/view.z,b=cache.B;
 if(!drag){const x0=Math.min(vx,b?b.x0:vx),y0=Math.min(vy,b?b.y0:vy),x1=Math.max(vx+vw,b?b.x1:vx+vw),y1=Math.max(vy+vh,b?b.y1:vy+vh),z=Math.min((w-10)/(x1-x0),(h-10)/(y1-y0));
  T={z,x:(w-(x0+x1)*z)/2,y:(h-(y0+y1)*z)/2}}
 const t=mc.getContext('2d');t.setTransform(D,0,0,D,0,0);t.fillStyle=dk?'#20242B':'#FAFAF7';t.fillRect(0,0,w,h);
 if(b)t.drawImage(cache.cv,b.x0*T.z+T.x,b.y0*T.z+T.y,cache.cv.width/cache.z*T.z,cache.cv.height/cache.z*T.z);
 const rw=Math.max(vw*T.z,8),rh=Math.max(vh*T.z,8),rx=(vx+vw/2)*T.z+T.x-rw/2,ry=(vy+vh/2)*T.z+T.y-rh/2;
 t.fillStyle='rgba(56,189,248,.18)';t.fillRect(rx,ry,rw,rh);t.strokeStyle='#0ea5e9';t.lineWidth=2;t.strokeRect(rx,ry,rw,rh);
}
setInterval(()=>{if(!document.hidden)try{mdraw()}catch(e){console.warn('minimapa',e)}},80);
function mon(){const m=mget();if(m!=='b')mset('s');vsig=''}
window.vtMap={open,close};
})();

/* espacio para escribir a mano bajo la tarjeta. No toca el repaso: se apaga con ✍ */
(()=>{
const K='lienzo-escribir';let on=true,usoLapiz=false;try{on=localStorage.getItem(K)!=='0'}catch(e){}
function panel(fc){
 const p=document.createElement('div');p.className='lzw';
 p.innerHTML='<div class="h"><button data-a="on">✍ Escribir</button><span></span><button data-a="undo">↶ Deshacer</button><button data-a="del">Borrar</button></div><canvas></canvas>';
 const cv=p.querySelector('canvas'),x=cv.getContext('2d');let trazos=[],act=null;
 const pintar=()=>{const r=cv.getBoundingClientRect(),d=devicePixelRatio||1;if(!r.width)return;
  if(cv.width!==Math.round(r.width*d)||cv.height!==Math.round(r.height*d)){cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d)}
  x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,r.width,r.height);x.strokeStyle=x.fillStyle=getComputedStyle(cv).color;x.lineCap=x.lineJoin='round';
  for(const t of trazos){if(t.length===1){x.beginPath();x.arc(t[0][0],t[0][1],t[0][2]/2,0,7);x.fill()}for(let i=1;i<t.length;i++){x.lineWidth=t[i][2];x.beginPath();x.moveTo(t[i-1][0],t[i-1][1]);x.lineTo(t[i][0],t[i][1]);x.stroke()}}};
 const punto=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top,e.pointerType==='pen'?1.2+(e.pressure||.5)*2.4:2.6]};
 cv.onpointerdown=e=>{if(e.pointerType==='pen')usoLapiz=true;else if(usoLapiz&&e.pointerType==='touch')return;e.preventDefault();cv.setPointerCapture(e.pointerId);trazos.push(act=[punto(e)]);pintar()};
 cv.onpointermove=e=>{if(!act||!cv.hasPointerCapture(e.pointerId))return;for(const c of (e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e]))act.push(punto(c));pintar()};
 cv.onpointerup=cv.onpointercancel=()=>{act=null};
 const estado=()=>{p.classList.toggle('off',!on);if(on)requestAnimationFrame(pintar)};
 p.onclick=e=>{const a=e.target.dataset.a;if(a==='on'){on=!on;try{localStorage.setItem(K,on?'1':'0')}catch(_){}estado()}else if(a==='undo'){trazos.pop();pintar()}else if(a==='del'){trazos=[];pintar()}};
 ['pointerdown','pointermove','pointerup','touchstart','touchmove','click','keydown'].forEach(n=>p.addEventListener(n,e=>e.stopPropagation()));
 fc.after(p);estado();new ResizeObserver(pintar).observe(cv)}
const css=document.createElement('style');
css.textContent='.lzw{flex:none;width:100%;box-sizing:border-box;margin:8px 0;grid-column:1/-1}.lzw .h{display:flex;align-items:center;gap:6px}.lzw .h span{flex:1}'+
'.lzw button{all:unset!important;cursor:pointer;padding:6px 10px!important;border-radius:14px!important;font-size:13px!important;background:#8882!important;color:inherit!important}'+
'.lzw canvas{display:block;width:100%;height:clamp(120px,24vh,260px);margin-top:6px;border:1.5px dashed #8886;border-radius:14px;touch-action:none;background:#8881}.lzw.off canvas,.lzw.off [data-a=undo],.lzw.off [data-a=del]{display:none!important}';
document.head.append(css);
const buscar=()=>document.querySelectorAll('.st-fc:not([data-lzw])').forEach(fc=>{fc.dataset.lzw=1;const s=fc.parentElement;s.querySelectorAll(':scope>.lzw').forEach(v=>v.remove());panel(fc)});
new MutationObserver(buscar).observe(document.documentElement,{childList:true,subtree:true});buscar();
})();

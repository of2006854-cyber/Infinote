/* Escribir encima de la tarjeta, más salir, deshacer y ⋮. La tarjeta y la bomba no cambian. */
window.LZPZ=(()=>{
 const ls={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
 let activa=ls.get('lienzo-escribir','1')!=='0',lapiz=ls.get('lienzo-lapiz','0')==='1',color=ls.get('lienzo-tinta','#ff5a5f'),grosor=+ls.get('lienzo-grosor','4')||4;
 const P={atras:'M19 12H5M11 6l-6 6 6 6',deshacer:'M9 7L4 12l5 5M4 12h10a6 6 0 0 1 6 6',rehacer:'M15 7l5 5-5 5M20 12H10a6 6 0 0 0-6 6',pizarra:'M4 20h4L19 9l-4-4L4 16zM13 7l4 4M13 20c3 0 3-3 6-3',mas:'M12 5h.01M12 12h.01M12 19h.01',
  limpiar:'M6 6l12 12M18 6L6 18',color:'M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2s0-2.5 1.5-2.5h3A3 3 0 0 0 21 13.500000 9.500000 9.500000 0 0 0 12 3zM7.500000 11h.01M10 7h.01M15 7h.01',lapiz:'M4 20h4L19 9l-4-4L4 16zM3 23h18',editar:'M4 20h4L19 9l-4-4L4 16zM13 7l4 4',pausa:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM10 9v6M14 9v6',borrar:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',voz:'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3'};
 const svg=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+P[k]+'"/></svg>';
 const mk=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;if(t==='button')e.type='button';return e};
 const boton=(ic,nombre,fn,clase)=>{const b=mk('button',clase||'pz-ib');b.innerHTML=svg(ic);b.setAttribute('aria-label',nombre);b.title=nombre;b.onclick=e=>{e.stopPropagation();fn()};return b};

 function montar(o,wrap){
  const s={trazos:[],rehacer:[],act:null,o};
  wrap.classList.add('pz');
  const top=wrap.querySelector('.st-top'),cv=mk('canvas','pz-cv'),x=cv.getContext('2d');
  const pintar=()=>{const fc=s.o.fc;cv.style.top=fc.offsetTop+'px';cv.style.left=fc.offsetLeft+'px';cv.style.width=fc.offsetWidth+'px';cv.style.height=fc.offsetHeight+'px';
   const d=devicePixelRatio||1,w=fc.offsetWidth,h=fc.offsetHeight;if(!w)return;if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}
   x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);x.lineCap=x.lineJoin='round';
   for(const t of s.trazos){x.strokeStyle=x.fillStyle=t.c;x.lineWidth=t.g;const p=t.p;x.beginPath();if(p.length===1){x.arc(p[0][0],p[0][1],t.g/2,0,7);x.fill();continue}
    x.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length-1;i++)x.quadraticCurveTo(p[i][0],p[i][1],(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2);x.lineTo(p[p.length-1][0],p[p.length-1][1]);x.stroke()}};
  const punto=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  /* LÁPIZ: solo escribe. DEDO: con lápiz detectado solo voltea (toque limpio); la palma se descarta */
  const dedos=new Set();let dedo=null;
  /* respuesta o pregunta que no cabe: el dedo desplaza el texto (el lápiz sigue escribiendo) */
  const largo=()=>{const f=s.o.fc.querySelector(s.o.fl?'.st-f.bk':'.st-f:not(.bk)');return f&&f.scrollHeight>f.clientHeight+4?f:null};
  cv.onwheel=e=>{const f=largo();if(f){f.scrollTop+=e.deltaY;e.preventDefault()}};
  const nuevo=e=>{const t={c:color,g:grosor,p:[punto(e)]};s.trazos.push(t);s.rehacer=[];s.act={id:e.pointerId,t,pen:e.pointerType==='pen'};pintar();botones()};
  cv.onpointerdown=e=>{e.stopPropagation();e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}
   if(e.pointerType==='pen'){s.pluma=Date.now();dedo=null;
    if(!lapiz&&ls.get('lienzo-lapiz','')===''){lapiz=true;ls.set('lienzo-lapiz','1')}
    if(s.act&&!s.act.pen){s.trazos.splice(s.trazos.indexOf(s.act.t),1);s.act=null}
    if(!s.act)nuevo(e);return}
   if(e.pointerType==='touch'){dedos.add(e.pointerId);
    const palma=dedos.size>1||(s.act&&s.act.pen)||Date.now()-(s.pluma||0)<600||Math.max(e.width||0,e.height||0)>70;
    if(palma){dedo=null;return}}
   const f=e.pointerType==='touch'?largo():null;
   dedo={id:e.pointerId,x:e.clientX,y:e.clientY,hora:Date.now(),limpio:true,f,top:f?f.scrollTop:0};
   if((!lapiz||e.pointerType==='mouse')&&!s.act&&!f)nuevo(e)};
  cv.onpointermove=e=>{if(e.pointerType==='pen')s.pluma=Date.now();
   if(dedo&&dedo.id===e.pointerId&&Math.hypot(e.clientX-dedo.x,e.clientY-dedo.y)>12)dedo.limpio=false;
   if(dedo&&dedo.id===e.pointerId&&dedo.f&&!dedo.limpio)dedo.f.scrollTop=dedo.top-(e.clientY-dedo.y);
   if(!s.act||s.act.id!==e.pointerId)return;const l=e.getCoalescedEvents?e.getCoalescedEvents():[];for(const c of l.length?l:[e])s.act.t.p.push(punto(c));pintar()};
  const soltar=(e,cancelado)=>{dedos.delete(e.pointerId);const a=s.act,d=dedo;
   if(a&&a.id===e.pointerId){s.act=null;if(a.pen)s.pluma=Date.now()}
   if(!d||d.id!==e.pointerId)return;dedo=null;
   if(cancelado||!d.limpio||Date.now()-d.hora>350||Date.now()-(s.pluma||0)<600)return;
   if(a&&a.id===e.pointerId){s.trazos.splice(s.trazos.indexOf(a.t),1);pintar();botones()}
   s.o.voltear()};
  cv.onpointerup=e=>soltar(e);cv.onpointercancel=e=>soltar(e,true);
  cv.onclick=e=>e.stopPropagation();
  const deshacer=()=>{if(s.trazos.length){s.rehacer.push(s.trazos.pop());pintar();botones()}else s.o.deshacer()};
  const rehacer=()=>{if(s.rehacer.length){s.trazos.push(s.rehacer.pop());pintar();botones()}};
  const despejar=()=>{s.trazos=[];s.rehacer=[];pintar();botones()};
  const bUn=boton('deshacer','Deshacer',deshacer),bMas=boton('mas','Más opciones',()=>menu());
  const botones=()=>{bUn.disabled=!s.trazos.length&&!s.o.hayDeshacer();};
  const alternar=()=>{activa=!activa;ls.set('lienzo-escribir',activa?'1':'0');estado()};
  const estado=()=>{cv.hidden=!activa||!s.o.dibuja;wrap.classList.toggle('pz-on',!cv.hidden);botones();pintar()};
  function hoja(armar){cerrar();const f=mk('div','pz-fondo'),h=mk('div','pz-hoja');armar(h);f.append(h);f.onclick=e=>{e.stopPropagation();if(e.target===f)cerrar()};wrap.append(f)}
  const cerrar=()=>{const v=wrap.querySelector('.pz-fondo');if(v)v.remove()};
  const fila=(h,ic,texto,fn,no,rojo)=>{const b=mk('button',rojo?'pz-op rojo':'pz-op');b.innerHTML=svg(ic);b.append(mk('span','',texto));b.disabled=!!no;b.onclick=()=>{cerrar();fn()};h.append(b)};
  const voz=()=>document.getElementById('lzau-btn');
  function menu(){hoja(h=>{const v=voz(),t=v?v.textContent:'';
   fila(h,'rehacer','Volver a poner el trazo',rehacer,!s.rehacer.length);
   fila(h,'limpiar','Despejar pizarra',despejar,!s.trazos.length);
   fila(h,'color','Editor de pizarra',editor,!s.o.dibuja);
   fila(h,'lapiz',lapiz?'Permitir escribir con el dedo':'Solo lápiz (el dedo voltea)',()=>{lapiz=!lapiz;ls.set('lienzo-lapiz',lapiz?'1':'0')},!s.o.dibuja);
   fila(h,'pizarra',activa?'Desactivar pizarra':'Activar pizarra',alternar,!s.o.dibuja);
   h.append(mk('hr'));
   fila(h,'editar','Editar nota',()=>s.o.editar());
   fila(h,'pausa','Suspender tarjeta',()=>s.o.suspender());
   fila(h,'borrar','Eliminar nota',()=>s.o.eliminar(),false,true);
   h.append(mk('hr'));
   fila(h,'voz',!v?'Reproducción de voz (solo en la app)':/no/.test(t)?'Activar reproducción de voz':/libre/.test(t)?'Desactivar reproducción de voz':'Voz en modo manos libres',()=>v.click(),!v)})}
  function editor(){hoja(h=>{h.append(mk('b','pz-tit','Editor de pizarra'));const c=mk('div','pz-col'),g=mk('div','pz-col');
   for(const k of['#ff5a5f','#111111','#4da3ff','#34d399','#ffd23f','#c084fc']){const b=mk('button',k===color?'on':'');b.style.background=k;b.setAttribute('aria-label','Color '+k);b.onclick=()=>{color=k;ls.set('lienzo-tinta',k);editor()};c.append(b)}
   for(const[n,v]of[['Fino',2],['Medio',4],['Grueso',8]]){const b=mk('button',v===grosor?'pz-gr on':'pz-gr',n);b.onclick=()=>{grosor=v;ls.set('lienzo-grosor',v);editor()};g.append(b)}
   const l=mk('button','pz-main','Listo');l.onclick=cerrar;h.append(c,g,l)})}
  const bSal=boton('atras','Salir',()=>s.o.salir(),'pz-ib pz-salir');top.prepend(bSal);top.append(bUn,bMas);wrap.append(cv);
  s.poner=n=>{s.o=n;cerrar();cv.classList.toggle('tenue',n.fl);estado()};
  new ResizeObserver(pintar).observe(wrap);new ResizeObserver(pintar).observe(o.fc);
  return s}

 /* el repaso llama aquí cada vez que dibuja la tarjeta (antes de colocarla en pantalla) */
 function ver(o){queueMicrotask(()=>{const wrap=o.fc.parentElement;if(!wrap)return;const s=wrap._pz||(wrap._pz=montar(o,wrap));s.poner(o)})}
 return{ver}})();

(()=>{const c=document.createElement('style');c.textContent=`
body:has(.st-wrap.pz) #lzau-btn{display:none!important}
.es-root .st-wrap.pz>.st-top{justify-content:flex-end;gap:4px}
.es-root .st-wrap.pz>.st-top .es-peekbtn{display:none!important}
.es-root .st-wrap.pz>.st-top .pz-salir{margin-right:auto}
.es-root .st-wrap.pz .pz-ib{display:flex;align-items:center;justify-content:center;flex:none;width:44px;height:44px;min-height:0!important;padding:0!important;border:0!important;border-radius:50%;background:transparent!important;box-shadow:none!important;color:inherit!important}
.es-root .st-wrap.pz .pz-ib:disabled{opacity:.3}
.st-wrap.pz svg.pz-i,.st-wrap.pz .pz-ib svg,.st-wrap.pz .pz-op svg{width:24px;height:24px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}
.pz-cv{position:absolute;z-index:4;touch-action:none;transition:opacity .2s}.pz-cv[hidden]{display:none}.pz-cv.tenue{opacity:.4}
.pz-fondo{position:fixed;inset:0;z-index:39;background:#0009;color:#f4f4f5}
.pz-hoja{position:absolute;right:8px;top:calc(env(safe-area-inset-top,0px) + 8px);width:min(310px,calc(100% - 16px));max-height:calc(100% - 24px);overflow:auto;box-sizing:border-box;padding:8px;border-radius:20px;background:#232326;box-shadow:0 14px 40px #000a}
.pz-hoja hr{border:0;border-top:1px solid #ffffff1c;margin:6px 8px}
.es-root .st-wrap.pz .pz-op{display:flex;align-items:center;justify-content:flex-start!important;gap:16px;width:100%!important;min-height:48px;padding:8px 12px;border:0!important;border-radius:12px;background:transparent!important;box-shadow:none!important;color:#f4f4f5!important;font-size:15px;text-align:left}
.es-root .st-wrap.pz .pz-op:disabled{opacity:.35}.es-root .st-wrap.pz .pz-op.rojo{color:#ff6b6b!important}
.pz-tit{display:block;padding:8px 10px}.pz-col{display:flex;gap:8px;flex-wrap:wrap;padding:8px 10px}
.es-root .st-wrap.pz .pz-col button{width:38px;height:38px;min-height:0;border-radius:50%;border:2px solid #ffffff40}.es-root .st-wrap.pz .pz-col button.on{border-color:#fff}
.es-root .st-wrap.pz .pz-col .pz-gr{width:auto;border-radius:12px;padding:0 14px;background:#ffffff14!important;color:#fff!important}.es-root .st-wrap.pz .pz-col .pz-gr.on{background:#be185d!important}
.es-root .st-wrap.pz .pz-main{width:100%;min-height:46px;border:0!important;border-radius:14px;background:#be185d!important;color:#fff!important;font-weight:700}
`;document.head.append(c)})();

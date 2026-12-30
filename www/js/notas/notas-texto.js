
/* Notas: pega el texto copiado (markdown) y se muestra ordenado. Guardado aparte: no toca los demás datos. */
window.LZNOTAS=(()=>{
 let el;
 const db=()=>new Promise((ok,no)=>{const r=indexedDB.open('lienzo-notas',1);r.onupgradeneeded=()=>r.result.createObjectStore('n',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
 const op=async(m,f)=>{const d=await db();return new Promise((ok,no)=>{const t=d.transaction('n',m),r=f(t.objectStore('n'));t.oncomplete=()=>ok(r.result);t.onabort=t.onerror=()=>no(t.error)})};
 const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const lin=s=>esc(s.replace(/\\([.\-()\[\]#*_])/g,'$1')).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
 const COL=['#2e8540','#8a6500','#ffc3a0','#8e3be8','#2f7de1','#d64550'];
 const IMG=/^!\[([^\]]*)\]\((https:\/\/[^\s)]+)\)$/;
 const img=m=>'<img loading="lazy" referrerpolicy="no-referrer" alt="'+esc(m[1])+'" src="'+esc(m[2])+'" onerror="this.remove()">';
 const widget=(h,o)=>{let t='';if(o.length&&/^<h[1-3]>/.test(o[o.length-1]))t=o.pop();o.push('<div class="card">'+t+h+'</div>')};
 function md(t){
  const L=t.replace(/\r/g,'').split('\n'),o=[];let fig=[],i=0;
  const vacia=k=>{while(k<L.length&&!L[k].trim())k++;return k};
  const soltar=()=>{if(fig.length)o.push('<div class="fig">'+fig.join('')+'</div>');fig=[]};
  /* gráfico: "imagen, nombre, ### 43%" repetido */
  const porc=k=>{const a=[];for(;;){let j=vacia(k);while(L[j]&&L[j].startsWith('!['))j=vacia(j+1);const n=L[j],h=vacia(j+1),m=/^(#{1,4}\s*)?(\d+(?:[.,]\d+)?)\s*%$/.exec((L[h]||'').trim());if(!n||/^[#|*!]/.test(n)||!m)return{a,k};a.push([n.trim(),+m[2].replace(',','.'),!m[1]]);k=h+1}};
  /* columnas: (imagen, nombre, lista opcional) repetido dos o más veces */
  const cols=k=>{const a=[];for(;;){let j=vacia(k),m;const fs=[];while(m=IMG.exec((L[j]||'').trim())){fs.push(m);j=vacia(j+1)}
    let n=(L[j]||'').trim(),num='';const q=/^#{1,4}\s*([\d.,]+)$/.exec(n);if(q){num=q[1];j=vacia(j+1);n=(L[j]||'').trim()}
    if(!fs.length||!n||n.length>110||/^([#|!]|[*-]\s|[“"])/.test(n))return{a,k};j++;const li=[];let z=vacia(j);while(/^[*-]\s+/.test((L[z]||'').trim())){li.push(L[z].trim().slice(2));j=z+1;z=vacia(j)}
    a.push({fs,n,num,li});k=j}};
  while(i<L.length){
   const s=L[i].trim();if(!s){i++;continue}
   const c=cols(i);
   if(c.a.length>1&&!porc(i).a.length){const ult=c.a[c.a.length-1];soltar();widget('<div class="gr'+(c.a.some(x=>x.li.length)?' dos':'')+'">'+c.a.map(x=>'<div>'+img(x.fs[0])+(x.num?'<big>'+x.num+'</big>':'')+'<b>'+lin(x.n)+'</b>'+(x.li.length?'<ul>'+x.li.map(v=>'<li>'+lin(v)+'</li>').join('')+'</ul>':'')+'</div>').join('')+'</div>',o);i=c.k;continue}
   const g=porc(i);
   if(g.a.length>1&&g.a.every(p=>p[2])){const f=fig.join('');fig=[];widget((f?'<div class="fig">'+f+'</div>':'')+g.a.map((p,n)=>'<div class="br"><b>'+lin(p[0])+'</b><b>'+p[1]+'%</b><i><u style="width:'+Math.min(100,p[1])+'%;background:'+['#389a63','#387dc2','#d89a30','#9262c9'][n%4]+'"></u></i></div>').join(''),o);i=g.k;continue}
   if(g.a.length>1){soltar();const tot=g.a.reduce((x,y)=>x+y[1],0)||1;let ac=0;
    widget('<div class="dn" style="background:conic-gradient('+g.a.map((p,n)=>{const d=ac/tot*100;ac+=p[1];return COL[n%6]+' '+d+'% '+ac/tot*100+'%'}).join()+')"></div><div class="lg">'+g.a.map((p,n)=>'<p><i style="background:'+COL[n%6]+'"></i>'+lin(p[0])+' <b>'+p[1]+'%</b></p>').join('')+'</div>',o);i=g.k;continue}
   let m=IMG.exec(s);
   if(m){fig.push('<img loading="lazy" referrerpolicy="no-referrer" alt="'+esc(m[1])+'" src="'+esc(m[2])+'" onerror="this.remove()">');i++;continue}
   soltar();
   if(m=/^(#{1,6})\s+(.*)/.exec(s)){const n=Math.min(3,Math.max(1,m[1].length-2));o.push('<h'+n+'>'+lin(m[2])+'</h'+n+'>');i++;continue}
   if(s[0]==='|'){const F=[];while(L[i]&&L[i].trim()[0]==='|')F.push(L[i++].trim().replace(/^\||\|$/g,'').split('|'));
    o.push('<div class="tb2"><table>'+F.filter(f=>!f.every(c=>/^[\s:-]*$/.test(c))).map((f,n)=>'<tr>'+f.map(c=>n?'<td>'+lin(c.trim())+'</td>':'<th>'+lin(c.trim())+'</th>').join('')+'</tr>').join('')+'</table></div>');continue}
   if(/^[*-]\s+/.test(s)){const it=[];while(i<L.length){const x=L[i];if(/^\s*[*-]\s+/.test(x))it.push([x.replace(/^\s*[*-]\s+/,''),'']);else if(/^\s{3,}\S/.test(x))it[it.length-1][1]+=x.trim()+' ';else if(x.trim())break;i++}
    o.push(it.some(x=>x[1])?'<div class="tl">'+it.map(x=>'<b>'+lin(x[0])+'</b>'+lin(x[1])).join('')+'</div>':'<ul>'+it.map(x=>'<li>'+lin(x[0])+'</li>').join('')+'</ul>');continue}
   o.push('<p>'+lin(s)+'</p>');i++}
  soltar();return o.join('')}
 const callar=()=>{if(window.LZLEC)window.LZLEC.cerrar()};
 const $n=h=>{callar();el.innerHTML=h;el.scrollTop=0;return s=>el.querySelector(s)};
 /* ---------- lista de notas ----------
    Campos opcionales de cada nota: fav (favorita), mod (último cambio), del (fecha en que fue a la papelera),
    purgada (borrada para siempre: queda una marca vacía para que Drive no la vuelva a traer). */
 let vista='notas',busca='',orden='nuevas',sel=null;
 try{orden=localStorage.getItem('lienzo-notas-orden')||'nuevas'}catch(e){}
 const norm=x=>String(x||'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
 const limpio=c=>String(c||'').replace(/!\[[^\]]*\]\([^)]*\)/g,' ').replace(/\[([^\]]*)\]\([^)]*\)/g,'$1').replace(/[#*|\\>_]+/g,' ').replace(/-{2,}/g,' ').replace(/\s+/g,' ').trim();
 const mk=(tag,clase,texto)=>{const e=document.createElement(tag);if(clase)e.className=clase;if(texto!==undefined)e.textContent=texto;if(tag==='button')e.type='button';return e};
 const leer=()=>op('readonly',s=>s.getAll());
 const nuevoId=(usados)=>{let id=Date.now();while(usados.has(id))id++;return id};
 const poner=arr=>op('readwrite',s=>{let r;for(const n of arr)r=s.put(n);return r});
 /* aplica un cambio sobre la versión guardada ahora (no sobre una copia vieja de la pantalla) */
 const cambiar=async(ids,fn)=>{const set=new Set(ids.map(String)),a=(await leer()).filter(n=>set.has(String(n.id))&&!n.purgada);
  if(a.length)await poner(a.map(n=>{const x={...n};fn(x);return x}));return a};
 const aPapelera=ids=>cambiar(ids,x=>{x.del=Date.now()});
 const restaurar=ids=>cambiar(ids,x=>{delete x.del});
 const purgar=async ids=>{await cambiar(ids,x=>{x.purgada=true;x.del=x.del||Date.now();x.t='';x.c='';delete x.fav});
  for(const id of ids){try{localStorage.removeItem('lienzo-lec-'+id)}catch(e){}}};
 let tt=0;
 function aviso(texto,boton,fn){const v=el.querySelector('.nt-av');if(v)v.remove();clearTimeout(tt);
  const a=mk('div','nt-av');a.append(mk('span','',texto));if(boton){const b=mk('button','',boton);b.onclick=()=>{a.remove();fn()};a.append(b)}
  el.append(a);tt=setTimeout(()=>a.remove(),6000)}
 const intentar=async fn=>{try{await fn()}catch(e){console.warn('notas',e);aviso('No se pudo completar. Inténtalo otra vez.')}};
 function hoja(titulo,armar){const viejo=el.querySelector('.nt-fondo');if(viejo)viejo.remove();const av=el.querySelector('.nt-av');if(av)av.remove();
  const f=mk('div','nt-fondo'),h=mk('div','nt-hoja'),cerrar=()=>f.remove();
  h.append(mk('b','nt-tit',titulo));armar(h,cerrar);f.append(h);f.onclick=e=>{if(e.target===f)cerrar()};el.append(f)}
 const opciones=(titulo,lst)=>hoja(titulo,(h,cerrar)=>{for(const[t,fn,rojo]of lst){const b=mk('button',rojo?'op rojo':'op',t);b.onclick=()=>{cerrar();intentar(fn)};h.append(b)}
  const c=mk('button','op','Cancelar');c.onclick=cerrar;h.append(c)});
 const confirmar=(titulo,texto,boton,fn)=>hoja(titulo,(h,cerrar)=>{h.append(mk('p','',texto));const a=mk('button','op rojo',boton),c=mk('button','op','Cancelar');a.onclick=()=>{cerrar();intentar(fn)};c.onclick=cerrar;h.append(a,c)});
 const renombrar=(n,despues)=>hoja('Cambiar nombre',(h,cerrar)=>{const i=mk('input');i.type='text';i.value=n.t;i.maxLength=120;
  const g=mk('button','op pri','Guardar'),c=mk('button','op','Cancelar');
  g.onclick=()=>{const t=i.value.trim();if(!t){i.focus();return}cerrar();intentar(async()=>{await cambiar([n.id],x=>{x.t=t;x.mod=Date.now()});await despues()})};
  i.onkeydown=e=>{if(e.key==='Enter')g.onclick()};c.onclick=cerrar;h.append(i,g,c);setTimeout(()=>i.focus(),50)});
 const duplicar=async n=>{const a=await leer(),id=nuevoId(new Set(a.map(x=>x.id)));const x={...n,id,t:n.t+' (copia)',mod:Date.now()};delete x.fav;await poner([x])};
 const nombreArchivo=n=>(n.t.replace(/[^\p{L}\p{N} _-]/gu,'').trim().replace(/\s+/g,'-').slice(0,60)||'nota')+'.md';
 const textoNota=n=>n.t+'\n\n'+n.c;
 const cancelado=e=>e&&(e.name==='AbortError'||/cancel/i.test(String(e.message||e)));
 async function compartir(n){const C=window.Capacitor,S=C&&C.Plugins&&C.Plugins.Share;
  try{if(S&&C.isNativePlatform())await S.share({title:n.t,text:textoNota(n),dialogTitle:'Compartir nota'});
   else if(navigator.share)await navigator.share({title:n.t,text:textoNota(n)});
   else{await navigator.clipboard.writeText(textoNota(n));aviso('Texto copiado')}}catch(e){if(!cancelado(e))throw e}}
 async function exportar(n){const C=window.Capacitor,P=C&&C.Plugins;
  if(P&&C.isNativePlatform()&&P.Filesystem&&P.Share){
   try{const r=await P.Filesystem.writeFile({path:nombreArchivo(n),data:n.c,directory:'CACHE',encoding:'utf8'});await P.Share.share({title:n.t,url:r.uri,dialogTitle:'Guardar o compartir archivo'})}catch(e){if(!cancelado(e))throw e}return}
  const u=URL.createObjectURL(new Blob([n.c],{type:'text/markdown'})),a=mk('a');a.href=u;a.download=nombreArchivo(n);document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}
 function importar(){const i=mk('input');i.type='file';i.accept='.txt,.md,text/plain,text/markdown';i.multiple=true;
  i.onchange=()=>intentar(async()=>{const usados=new Set((await leer()).map(x=>x.id)),nuevas=[];let mal=0;
   for(const f of i.files){if(f.size>5e6||!/\.(txt|md|markdown)$/i.test(f.name)&&!/^text\//.test(f.type)){mal++;continue}
    const c=await f.text();if(!c.trim()){mal++;continue}const id=nuevoId(usados);usados.add(id);nuevas.push({id,t:f.name.replace(/\.[^.]+$/,'').slice(0,120)||'Nota',c,mod:Date.now()})}
   if(nuevas.length)await poner(nuevas);vista='notas';await lista();
   aviso(nuevas.length+' nota(s) importada(s)'+(mal?' · '+mal+' archivo(s) no válidos':''))});
  i.click()}
 const mover=async ids=>{await aPapelera(ids);sel=null;await pintar();aviso(ids.length>1?ids.length+' notas en la papelera':'Nota en la papelera','Deshacer',()=>intentar(async()=>{await restaurar(ids);await pintar()}))};
 const borrarYa=(ids,titulo)=>confirmar(titulo,'No se podrá recuperar.','Borrar para siempre',async()=>{await purgar(ids);sel=null;await pintar()});
 function menuNota(n){
  if(vista==='papelera')return opciones(n.t,[['Restaurar',async()=>{await restaurar([n.id]);await pintar();aviso('Nota restaurada')}],['Borrar para siempre',()=>borrarYa([n.id],'¿Borrar esta nota?'),1]]);
  opciones(n.t,[[n.fav?'Quitar de favoritas':'⭐ Marcar como favorita',async()=>{await cambiar([n.id],x=>{if(x.fav)delete x.fav;else x.fav=true});await pintar()}],
   ['Cambiar nombre',()=>renombrar(n,pintar)],['Editar',()=>editar(n)],['Duplicar',async()=>{await duplicar(n);await pintar();aviso('Nota duplicada')}],
   ['Compartir texto',()=>compartir(n)],['Exportar archivo (.md)',()=>exportar(n)],['Seleccionar varias',()=>{sel=new Set([String(n.id)]);return pintar()}],['Mover a la papelera',()=>mover([n.id]),1]])}
 let turnoLista=0;
 async function pintar(){
  const caja=el.querySelector('#l');if(!caja)return;const turno=++turnoLista;
  let todas;try{todas=(await leer()).filter(n=>!n.purgada)}catch(e){caja.textContent='No se pudieron leer las notas.';return}
  if(turno!==turnoLista||!caja.isConnected)return;
  const enP=vista==='papelera',base=todas.filter(n=>!!n.del===enP),q=norm(busca).trim();
  const fecha=n=>enP?n.del:(n.mod||(typeof n.id==='number'?n.id:parseInt(n.id,10))||0);
  const a=base.filter(n=>!q||norm(n.t+' '+limpio(n.c)).includes(q)).sort((x,y)=>(!enP&&!!y.fav-!!x.fav)||(orden==='az'?x.t.localeCompare(y.t,'es'):orden==='viejas'?fecha(x)-fecha(y):fecha(y)-fecha(x)));
  if(sel){const hay=new Set(base.map(n=>String(n.id)));for(const id of[...sel])if(!hay.has(id))sel.delete(id)}
  const nPap=todas.filter(n=>n.del).length;
  el.querySelector('#tit').textContent=enP?'Papelera':'Notas';
  el.querySelector('#cuenta').textContent=q?a.length+' de '+base.length:base.length+(base.length===1?' nota':' notas');
  el.querySelector('#pap').textContent=enP?'📝 Ver notas':'🗑️ Papelera'+(nPap?' ('+nPap+')':'');
  el.querySelector('#nu').hidden=el.querySelector('#imp').hidden=enP;
  el.querySelector('#vac').hidden=!enP||!nPap||!!sel;
  const bs=el.querySelector('#bsel');bs.hidden=!sel;bs.textContent='';
  if(sel){const ids=()=>base.filter(n=>sel.has(String(n.id))).map(n=>n.id),boton=(t,fn,rojo)=>{const b=mk('button',rojo?'rojo':'',t);b.disabled=!sel.size&&t!=='Todas'&&t!=='Cancelar';b.onclick=()=>intentar(fn);bs.append(b)};
   bs.append(mk('span','',sel.size+' selec.'));
   boton('Todas',()=>{a.forEach(n=>sel.add(String(n.id)));return pintar()});
   if(enP){boton('Restaurar',async()=>{await restaurar(ids());sel=null;await pintar()});boton('Borrar',()=>borrarYa(ids(),'¿Borrar las notas elegidas?'),1)}
   else boton('A la papelera',()=>mover(ids()),1);
   boton('Cancelar',()=>{sel=null;return pintar()})}
  caja.textContent='';
  if(!a.length){caja.append(mk('p','nt-vacio',q?'No hay resultados para «'+busca.trim()+'».':enP?'La papelera está vacía.':'Todavía no hay notas. Toca «Nueva nota» o «Importar».'));return}
  for(const n of a){const fila=mk('div','nt-fila'),b=mk('button','it'),m=mk('button','nt-mas',sel?(sel.has(String(n.id))?'☑':'☐'):'⋮');
   const r=limpio(n.c),f=fecha(n);
   b.append(mk('b','',(n.fav&&!enP?'⭐ ':'')+n.t),mk('span','',r.slice(0,90)),mk('small','',f?new Date(f).toLocaleDateString('es',{day:'numeric',month:'short',year:'numeric'}):''));
   const marcar=()=>{const k=String(n.id);sel.has(k)?sel.delete(k):sel.add(k);pintar()};
   b.onclick=()=>sel?marcar():enP?menuNota(n):ver(n);
   m.onclick=()=>sel?marcar():menuNota(n);m.setAttribute('aria-label',sel?'Seleccionar':'Opciones de la nota');
   fila.append(b,m);caja.append(fila)}}
 async function lista(){
  sel=null;
  const q=$n('<div class="ntbar"><button id="x">← Volver</button><button id="nu">+ Nueva nota</button><button id="imp">Importar</button></div>'
   +'<h2 id="tit">Notas</h2><input type="text" id="bus" placeholder="🔍 Buscar en título y contenido" autocomplete="off">'
   +'<div class="nt-op"><span id="cuenta"></span><select id="ord" aria-label="Ordenar"><option value="nuevas">Más recientes</option><option value="viejas">Más antiguas</option><option value="az">A → Z</option></select></div>'
   +'<div id="bsel" class="nt-sel" hidden></div><div id="l"></div><div class="nt-pie"><button id="pap">🗑️ Papelera</button><button id="vac" class="rojo" hidden>Vaciar papelera</button></div>');
  q('#x').onclick=()=>{if(sel){sel=null;pintar();return}if(vista==='papelera'){vista='notas';lista();return}callar();el.hidden=true};
  q('#nu').onclick=()=>editar();q('#imp').onclick=importar;
  q('#bus').value=busca;q('#bus').oninput=e=>{busca=e.target.value;pintar()};
  q('#ord').value=orden;q('#ord').onchange=e=>{orden=e.target.value;try{localStorage.setItem('lienzo-notas-orden',orden)}catch(_){}pintar()};
  q('#pap').onclick=()=>{vista=vista==='papelera'?'notas':'papelera';busca='';lista()};
  q('#vac').onclick=()=>intentar(async()=>{const ids=(await leer()).filter(n=>n.del&&!n.purgada).map(n=>n.id);borrarYa(ids,'¿Vaciar la papelera ('+ids.length+')?')});
  await pintar()}
 function editar(n){
  const q=$n('<div class="ntbar"><button id="x">Cancelar</button><button id="g">Guardar</button></div><input type="text" id="t" placeholder="Título"><textarea id="ntx" rows="14" placeholder="Pega aquí el texto copiado"></textarea>');
  if(n){q('#t').value=n.t;q('#ntx').value=n.c}
  q('#x').onclick=()=>{const salir=()=>n?ver(n):lista(),igual=q('#t').value===(n?n.t:'')&&q('#ntx').value===(n?n.c:'');
   if(igual)salir();else confirmar('¿Descartar los cambios?','Lo que escribiste no se guardará.','Descartar',salir)};
  q('#g').onclick=async()=>{const c=q('#ntx').value;if(!c.trim())return;const x={...n,id:n?n.id:Date.now(),t:q('#t').value.trim()||c.trim().split('\n')[0].replace(/[#*\\]/g,'').trim().slice(0,60)||'Nota',c,mod:Date.now()};delete x.del;
   try{await op('readwrite',s=>s.put(x));ver(x)}catch(e){q('#g').textContent='No se guardó (sin espacio)'}}}
 function ver(n){
  const q=$n('<div class="ntbar"><button id="x">← Notas</button><button id="e">Editar</button><button id="d">Borrar</button></div><h2></h2><div id="ntc"></div>');
  q('h2').textContent=n.t;q('#ntc').innerHTML=md(n.c);
  {const b=document.createElement('button');b.textContent='🔊 Escuchar';q('.ntbar').append(b);
   b.onclick=()=>window.LZLEC.abrir(el,n.id,[q('h2'),q('#ntc')]);
   const p=document.createElement('button');p.textContent='✨ Voz pro';q('.ntbar').append(p);p.onclick=()=>{window.LZLEC.cerrar();window.LZVOZ.abrir(el,n.id,[q('h2'),q('#ntc')])}}
  q('#x').onclick=lista;q('#e').onclick=()=>editar(n);
  q('#d').onclick=()=>intentar(async()=>{await aPapelera([n.id]);vista='notas';await lista();aviso('Nota en la papelera','Deshacer',()=>intentar(async()=>{await restaurar([n.id]);await pintar()}))});
  /* barra superior delgada: atrás · Escuchar · menú */
  const barra=q('.ntbar'),[oir,pro]=[...barra.children].slice(3),menu=document.createElement('div'),mas=document.createElement('button');
  const ic=d=>'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="pointer-events:none;flex:none"><path d="'+d+'"/></svg>';
  barra.classList.add('pro');menu.className='mn';menu.hidden=true;
  q('#x').innerHTML=ic('M19 12H5M11 6l-6 6 6 6');q('#x').setAttribute('aria-label','Volver a notas');
  pro.innerHTML=ic('M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z')+'<span>Escuchar</span>';pro.className='oir';
  mas.innerHTML=ic('M12 5h.01M12 12h.01M12 19h.01');mas.setAttribute('aria-label','Más opciones');
  oir.textContent='Voz del teléfono';q('#d').textContent='Mover a la papelera';q('#e').textContent='Editar';
  const comp=mk('button','','Compartir');comp.onclick=()=>intentar(()=>compartir(n));const expo=mk('button','','Exportar archivo (.md)');expo.onclick=()=>intentar(()=>exportar(n));
  menu.append(q('#e'),oir,comp,expo,q('#d'));barra.append(q('#x'),pro,mas,menu);
  mas.onclick=()=>{menu.hidden=!menu.hidden};menu.addEventListener('click',ev=>{if(ev.target.id!=='d')menu.hidden=true});
  const css=document.createElement('style');css.textContent='#nt .ntbar.pro{align-items:center;gap:6px;margin:0 -8px;padding:calc(env(safe-area-inset-top,0px) + 6px) 0 6px;border-bottom:1px solid #8883}'+
   '#nt .ntbar.pro button{display:flex!important;align-items:center;justify-content:center;gap:8px;width:auto!important;min-width:42px!important;height:42px!important;min-height:0!important;margin:0!important;padding:0 10px!important;border:0!important;border-radius:21px!important;line-height:1!important;white-space:nowrap}'+
   '#nt .ntbar.pro .oir{margin-left:auto!important;padding:0 16px!important;background:#8882!important;font-size:14px;font-weight:600}'+
   '#nt .ntbar.pro .mn{position:absolute;right:0;top:100%;min-width:200px;padding:6px;border-radius:14px;background:inherit;border:1px solid #8885;box-shadow:0 10px 28px #0006}#nt .ntbar.pro .mn[hidden]{display:none}'+
   '#nt .ntbar.pro .mn button{width:100%!important;justify-content:flex-start;border-radius:10px!important}';
  barra.append(css)}
 return{todas:()=>op('readonly',s=>s.getAll()),guardar:n=>op('readwrite',s=>s.put(n)),quitar:id=>op('readwrite',s=>s.delete(id)),refrescar(){if(el&&!el.hidden&&el.querySelector('#l'))pintar()},abrir(){if(!el){el=document.createElement('div');el.id='nt';document.body.append(el)}el.hidden=false;lista()},md}
})();

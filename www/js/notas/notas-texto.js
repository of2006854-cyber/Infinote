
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
 async function lista(){
  const q=$n('<div class="ntbar"><button id="x">← Volver</button><button id="nu">+ Nueva nota</button></div><h2>Notas</h2><div id="l"></div>');
  q('#x').onclick=()=>{callar();el.hidden=true};q('#nu').onclick=()=>editar();
  try{const a=await op('readonly',s=>s.getAll());for(const n of a.sort((x,y)=>y.id-x.id)){const b=document.createElement('button');b.className='it';b.textContent=n.t;b.onclick=()=>ver(n);q('#l').append(b)}
   if(!a.length)q('#l').textContent='Todavía no hay notas.'}catch(e){q('#l').textContent='No se pudieron leer las notas.'}}
 function editar(n){
  const q=$n('<div class="ntbar"><button id="x">Cancelar</button><button id="g">Guardar</button></div><input type="text" id="t" placeholder="Título"><textarea id="ntx" rows="14" placeholder="Pega aquí el texto copiado"></textarea>');
  if(n){q('#t').value=n.t;q('#ntx').value=n.c}
  q('#x').onclick=()=>n?ver(n):lista();
  q('#g').onclick=async()=>{const c=q('#ntx').value;if(!c.trim())return;const x={id:n?n.id:Date.now(),t:q('#t').value.trim()||c.trim().split('\n')[0].replace(/[#*\\]/g,'').trim().slice(0,60),c};
   try{await op('readwrite',s=>s.put(x));ver(x)}catch(e){q('#g').textContent='No se guardó (sin espacio)'}}}
 function ver(n){
  const q=$n('<div class="ntbar"><button id="x">← Notas</button><button id="e">Editar</button><button id="d">Borrar</button></div><h2></h2><div id="ntc"></div>');
  q('h2').textContent=n.t;q('#ntc').innerHTML=md(n.c);
  {const b=document.createElement('button');b.textContent='🔊 Escuchar';q('.ntbar').append(b);
   b.onclick=()=>window.LZLEC.abrir(el,n.id,[q('h2'),q('#ntc')]);
   const p=document.createElement('button');p.textContent='✨ Voz pro';q('.ntbar').append(p);p.onclick=()=>{window.LZLEC.cerrar();window.LZVOZ.abrir(el,n.id,[q('h2'),q('#ntc')])}}
  q('#x').onclick=lista;q('#e').onclick=()=>editar(n);
  let seguro=false;q('#d').onclick=async()=>{if(!seguro){seguro=true;q('#d').textContent='¿Borrar? Toca otra vez';return}await op('readwrite',s=>s.delete(n.id));lista()};
  /* barra superior delgada: atrás · Escuchar · menú */
  const barra=q('.ntbar'),[oir,pro]=[...barra.children].slice(3),menu=document.createElement('div'),mas=document.createElement('button');
  const ic=d=>'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="pointer-events:none;flex:none"><path d="'+d+'"/></svg>';
  barra.classList.add('pro');menu.className='mn';menu.hidden=true;
  q('#x').innerHTML=ic('M19 12H5M11 6l-6 6 6 6');q('#x').setAttribute('aria-label','Volver a notas');
  pro.innerHTML=ic('M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z')+'<span>Escuchar</span>';pro.className='oir';
  mas.innerHTML=ic('M12 5h.01M12 12h.01M12 19h.01');mas.setAttribute('aria-label','Más opciones');
  oir.textContent='Voz del teléfono';q('#d').textContent='Borrar nota';q('#e').textContent='Editar';
  menu.append(q('#e'),oir,q('#d'));barra.append(q('#x'),pro,mas,menu);
  mas.onclick=()=>{menu.hidden=!menu.hidden};menu.addEventListener('click',ev=>{if(ev.target.id!=='d')menu.hidden=true});
  const css=document.createElement('style');css.textContent='#nt .ntbar.pro{align-items:center;gap:6px;margin:0 -8px;padding:calc(env(safe-area-inset-top,0px) + 6px) 0 6px;border-bottom:1px solid #8883}'+
   '#nt .ntbar.pro button{display:flex!important;align-items:center;justify-content:center;gap:8px;width:auto!important;min-width:42px!important;height:42px!important;min-height:0!important;margin:0!important;padding:0 10px!important;border:0!important;border-radius:21px!important;line-height:1!important;white-space:nowrap}'+
   '#nt .ntbar.pro .oir{margin-left:auto!important;padding:0 16px!important;background:#8882!important;font-size:14px;font-weight:600}'+
   '#nt .ntbar.pro .mn{position:absolute;right:0;top:100%;min-width:200px;padding:6px;border-radius:14px;background:inherit;border:1px solid #8885;box-shadow:0 10px 28px #0006}#nt .ntbar.pro .mn[hidden]{display:none}'+
   '#nt .ntbar.pro .mn button{width:100%!important;justify-content:flex-start;border-radius:10px!important}';
  barra.append(css)}
 return{todas:()=>op('readonly',s=>s.getAll()),guardar:n=>op('readwrite',s=>s.put(n)),quitar:id=>op('readwrite',s=>s.delete(id)),refrescar(){if(el&&!el.hidden&&el.querySelector('#l'))lista()},abrir(){if(!el){el=document.createElement('div');el.id='nt';document.body.append(el)}el.hidden=false;lista()},md}
})();

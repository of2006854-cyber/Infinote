/* Lector de notas: reproductor con voz, resaltado tipo karaoke, pausas y posición guardada. */
window.LZLEC=(()=>{
 const P=()=>window.LZAU&&window.LZAU.P();
 const ls={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
 const OPC=[['karaoke','Resaltar lo que se lee'],['scroll','Desplazamiento automático'],['pausas','Pausa en títulos y subtítulos'],['tono','Entonación según el contenido'],['medico','Pronunciar términos médicos']];
 let cfg={karaoke:1,scroll:1,pausas:1,tono:1,medico:1};
 try{Object.assign(cfg,JSON.parse(ls.get('lienzo-lector','{}')))}catch(e){}
 let voz=ls.get('lienzo-voz',''),vel=+ls.get('lienzo-vel',1)||1;
 let raiz=null,nota='',seg=[],i=0,c=0,sonando=false,turno=0,reloj=0,guardia=0,panel=null,oyendo=false,tocado=0;

 /* abreviaturas médicas que la voz deletrea o lee mal */
 const MED={HTA:'hipertensión arterial',DM:'diabetes mellitus',DM1:'diabetes mellitus tipo 1',DM2:'diabetes mellitus tipo 2',IAM:'infarto agudo de miocardio',ACV:'accidente cerebrovascular',ECV:'enfermedad cardiovascular',ERC:'enfermedad renal crónica',ICC:'insuficiencia cardíaca congestiva',EPOC:'epóc',TBC:'tuberculosis',IRA:'infección respiratoria aguda',IRAs:'infecciones respiratorias agudas',EDA:'enfermedad diarreica aguda',EDAs:'enfermedades diarreicas agudas',ITS:'infecciones de transmisión sexual',RN:'recién nacido',FC:'frecuencia cardíaca',FR:'frecuencia respiratoria',PA:'presión arterial',IMC:'índice de masa corporal',APS:'atención primaria de salud',Dx:'diagnóstico',Tx:'tratamiento',Rx:'radiografía',Hb:'hemoglobina','SARS-CoV-2':'sars cov dos','COVID-19':'covid diecinueve'};
 const UNIDAD=/^(mmHg|mEq|mmol|mcg|[µμ]g|ng|mg|kg|g|km|cm|mm|m|ml|mL|dl|dL|l|L|UI|lpm|rpm|kcal|min|seg|s|h|%|°C)([\/.,;:)]|$)/;
 const una=w=>{
  if(cfg.medico){w=w.replace(/(?<=[.,;:)”"]|\p{L}{4})[⁰¹²³⁴-⁹]+/gu,'');w=w.replace(/(?<![\p{L}\d-])(SARS-CoV-2|COVID-19|[\p{L}]{2,4}\d?)(?![\p{L}\d-])/gu,m=>MED[m]||m)}
  return window.LZAU.decir(w)};
 /* texto que se dice + mapa hacia las letras que se ven */
 const preparar=(texto,ini,fin)=>{
  const re=/\S+/g,t=texto.slice(ini,fin),W=[];let m;while(m=re.exec(t))W.push([ini+m.index,ini+m.index+m[0].length,m[0]]);
  let dice='';const mapa=[];
  for(let k=0;k<W.length;k++){let [a,b,w]=W[k];
   if(/\d$/.test(w)&&W[k+1]&&UNIDAD.test(W[k+1][2])){w+=' '+W[k+1][2];b=W[++k][1]}
   const d=una(w);if(!d)continue;if(dice)dice+=' ';mapa.push([dice.length,a,b]);dice+=d}
  return{dice,mapa}};

 const EN_LINEA=/^(B|I|U|EM|STRONG|A|SPAN|SUP|SUB|BIG|SMALL)$/;
 const bloque=n=>{let e=n.parentElement;while(EN_LINEA.test(e.tagName)&&e.parentElement.tagName!=='DIV')e=e.parentElement;return e};
 function partir(elems){
  seg=[];
  for(const r of elems){
   const g=[],w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);let n,u=null;
   while(n=w.nextNode()){const b=bloque(n);if(!u||u.b!==b){u={b,nodos:[],t:''};g.push(u)}u.nodos.push([u.t.length,n]);u.t+=n.data}
   for(const x of g){
    const titulo=/^H[1-6]$/.test(x.b.tagName)||!!x.b.closest('h1,h2,h3');
    const re=/(?<!^\s*\d{1,3}(?:\.\d{1,3})*)[.!?…;][⁰¹²³⁴-⁹)”"]*\s+/g;let a=0,m;const cortes=[];while(m=re.exec(x.t))cortes.push(m.index+m[0].length);cortes.push(x.t.length);
    for(const z of cortes){const p=preparar(x.t,a,z);
     if(/[\p{L}\d]/u.test(p.dice))seg.push({...x,titulo,ini:a,fin:z,dice:p.dice,mapa:p.mapa,ultimo:z===x.t.length});a=z}}}}

 /* posición en la pantalla */
 const punto=(s,p,final)=>{let k=s.nodos.length-1;while(k>0&&(final?s.nodos[k][0]>=p:s.nodos[k][0]>p))k--;const[o,n]=s.nodos[k];return[n,Math.min(n.data.length,p-o)]};
 const rango=(s,a,b)=>{const r=new Range();r.setStart(...punto(s,a));r.setEnd(...punto(s,b,true));return r};
 const hl=()=>window.CSS&&CSS.highlights&&window.Highlight;
 const limpiar=()=>{if(hl()){CSS.highlights.delete('lec-frase');CSS.highlights.delete('lec-palabra')}raiz&&raiz.querySelectorAll('.lec-on').forEach(e=>e.classList.remove('lec-on'))};
 const marcarFrase=()=>{limpiar();const s=seg[i];if(!s)return;
  if(cfg.karaoke){if(hl())CSS.highlights.set('lec-frase',new Highlight(rango(s,s.ini,s.fin)));else s.b.classList.add('lec-on')}
  if(cfg.scroll){const r=rango(s,s.ini,s.fin).getBoundingClientRect(),abajo=panel.getBoundingClientRect().top;
   if(r.top<90||r.bottom>abajo-20)raiz.scrollBy({top:r.top-Math.max(100,abajo*.3),behavior:'smooth'})}};
 const marcarPalabra=p=>{const s=seg[i];if(!s)return;let k=0;while(k+1<s.mapa.length&&s.mapa[k+1][0]<=p)k++;const m=s.mapa[k];if(!m)return;c=m[0];
  if(cfg.karaoke&&hl()){const h=new Highlight(rango(s,m[1],m[2]));h.priority=1;CSS.highlights.set('lec-palabra',h)}
  if(cfg.scroll){const r=rango(s,m[1],m[2]).getBoundingClientRect();if(r.bottom>panel.getBoundingClientRect().top-20)raiz.scrollBy({top:r.top-160,behavior:'smooth'})}};

 /* posición guardada por nota */
 const guardar=()=>{if(nota&&seg.length)ls.set('lienzo-lec-'+nota,JSON.stringify([i,c,seg[i]?seg[i].dice.slice(0,40):'']))};
 const recordar=()=>{i=0;c=0;try{const[k,p,t]=JSON.parse(ls.get('lienzo-lec-'+nota,'[0,0,""]'));let j=seg[k]&&seg[k].dice.startsWith(t)?k:seg.findIndex(s=>t&&s.dice.startsWith(t));if(j>=0){i=j;c=p}}catch(e){}};

 /* motor de voz: el de Android; en navegador, el del navegador */
 const callarVoz=()=>{turno++;clearTimeout(reloj);clearTimeout(guardia);const p=P();if(p)p.callar().catch(()=>{});else if(window.speechSynthesis)speechSynthesis.cancel()};
 const entonar=s=>{let ritmo=.96,tono=1;if(cfg.tono){const t=s.dice.trim();
   if(s.titulo){ritmo=.88;tono=.95}else if(/\?$/.test(t))tono=1.08;else if(/!$/.test(t)){tono=1.12;ritmo=1.03}else if(/:$/.test(t)){ritmo=.92;tono=1.02}else if(/^(importante|nota|ojo|atención|definición)\b/i.test(t)){ritmo=.88;tono=.96}}
  return{ritmo:ritmo*vel,tono}};
 async function decirActual(){
  if(!sonando)return;const s=seg[i];if(!s){sonando=false;i=0;c=0;limpiar();guardar();pintar();return}
  callarVoz();const t=turno,desde=c,texto=s.dice.slice(desde);
  marcarFrase();if(desde)marcarPalabra(desde);guardar();pintar();
  const listo=()=>{if(t!==turno||!sonando)return;clearTimeout(guardia);
   const pausa=s.titulo&&s.ultimo?(cfg.pausas?900:200):s.ultimo?350:150;i++;c=0;reloj=setTimeout(decirActual,pausa)};
  const palabra=p=>{if(t===turno&&sonando)marcarPalabra(desde+p)};
  api.alPalabra=(id,x)=>{if(id===String(t))palabra(x)};api.alFin=id=>{if(id===String(t))listo()};
  const e=entonar(s),p=P();
  if(p){ try{await p.leer({text:texto,voz,ritmo:e.ritmo,tono:e.tono,id:String(t)})}catch(x){return fallar()}
   if(t!==turno)return;
   /* por si el motor de voz nunca avisa que terminó */
   guardia=setTimeout(listo,texto.length*130/e.ritmo+6000)}
  else if(window.speechSynthesis){const u=new SpeechSynthesisUtterance(texto);u.lang='es-US';u.rate=e.ritmo;u.pitch=e.tono;
   const v=speechSynthesis.getVoices().find(v=>v.name===voz);if(v)u.voice=v;u.onboundary=x=>palabra(x.charIndex);u.onend=listo;speechSynthesis.speak(u)}
  else fallar()}
 const fallar=()=>{sonando=false;pintar();const a=panel&&panel.querySelector('.lec-av');if(a)a.textContent='No se pudo usar la voz. Instala el APK nuevo.'};

 async function reproducir(){
  if(sonando||!seg.length)return;sonando=true;pintar();const p=P();
  if(p){try{await p.start();if(!oyendo){oyendo=true;
      await p.addListener('lectura',d=>{const f=d.tipo==='palabra'?api.alPalabra:api.alFin;if(f)f(d.id,d.ini)});
      await p.addListener('boton',d=>{if(!panel||Date.now()-tocado<450)return;tocado=Date.now();if(d.b==='play')sonando?pausar():reproducir();else if(d.b==='next')saltar(15);else if(d.b==='prev')saltar(-15)})}}catch(e){return fallar()}}
  if(sonando){cargarVoces();decirActual()}}
 const pausar=()=>{sonando=false;callarVoz();guardar();pintar()};
 /* unas 14 letras por segundo a velocidad normal */
 function saltar(s){if(!seg.length)return;let n=Math.round(Math.abs(s)*14*vel);
  if(s>0){while(i<seg.length-1&&c+n>=seg[i].dice.length){n-=seg[i].dice.length-c;i++;c=0}c=Math.min(c+n,Math.max(0,seg[i].dice.length-1))}
  else{while(i>0&&n>c){n-=c;i--;c=seg[i].dice.length}c=Math.max(0,c-n)}
  c=c?seg[i].dice.lastIndexOf(' ',c)+1:0;mover()}
 const mover=()=>{if(sonando)decirActual();else{callarVoz();marcarFrase();if(c)marcarPalabra(c);guardar();pintar()}};
 const inicio=()=>{i=0;c=0;raiz.scrollTo({top:0,behavior:'smooth'});mover()};

 async function cargarVoces(intento=0){
  const sel=panel&&panel.querySelector('#lec-voz');if(!sel||sel.options.length>1)return;const p=P();let v=[];
  try{v=p?(await p.voices()).voces:speechSynthesis.getVoices().filter(x=>/^es/i.test(x.lang)).map(x=>x.name)}catch(e){}
  if(sel.options.length>1)return;
  if(!v.length){if(intento<5)setTimeout(()=>cargarVoces(intento+1),600);return}
  v.forEach((n,k)=>{const pais=(/^es-(\w\w)/i.exec(n)||[])[1];sel.add(new Option('Voz '+(k+1)+(pais?' ('+pais.toUpperCase()+')':'')+(/network|red/i.test(n)?' · internet':''),n))});
  sel.value=v.includes(voz)?voz:''}

 const pintar=()=>{if(!panel)return;const b=panel.querySelector('[data-a=play]');b.textContent=sonando?'⏸️ Pausar':(i||c)?'▶️ Continuar':'▶️ Reproducir';
  panel.querySelector('.lec-av').textContent=seg.length?'Parte '+Math.min(i+1,seg.length)+' de '+seg.length+' · toca una frase para leer desde ahí':''};
 const tocarTexto=e=>{if(!panel||e.target.closest('a,button,#lec'))return;
  const x=e.clientX,y=e.clientY;
  for(let k=0;k<seg.length;k++){if(!seg[k].b.contains(e.target))continue;
   if([...rango(seg[k],seg[k].ini,seg[k].fin).getClientRects()].some(r=>x>=r.left&&x<=r.right&&y>=r.top-4&&y<=r.bottom+4)){i=k;c=0;mover();return}}};

 function cerrar(){if(!panel)return;sonando=false;callarVoz();guardar();limpiar();raiz.removeEventListener('click',tocarTexto);raiz.style.removeProperty('--lec');panel.remove();panel=null;seg=[];const p=P();if(p)p.stop().catch(()=>{})}
 function abrir(cont,id,elems){
  cerrar();raiz=cont;nota=id;partir(elems);recordar();
  panel=document.createElement('div');panel.id='lec';
  panel.innerHTML='<div class="lec-bt"><button data-a="ini">⏮️ Inicio</button><button data-a="atras">⏪ 15 s</button><button data-a="play"></button><button data-a="adel">15 s ⏩</button></div>'
   +'<div class="lec-av"></div><div class="lec-bt"><button data-a="aj">⚙️ Voz y ajustes</button><button data-a="x">✕ Cerrar</button></div>'
   +'<div class="lec-aj" hidden><label>Voz <select id="lec-voz"><option value="">Predeterminada</option></select></label><label>Velocidad <select id="lec-vel">'
   +[.75,1,1.25,1.5,1.75].map(v=>'<option value="'+v+'">'+v+'×</option>').join('')+'</select></label>'
   +OPC.map(([k,n])=>'<label><input type="checkbox" data-k="'+k+'"'+(cfg[k]?' checked':'')+'> '+n+'</label>').join('')+'</div>';
  cont.append(panel);
  const q=s=>panel.querySelector(s);q('#lec-vel').value=vel;
  panel.onclick=e=>{const a=e.target.dataset&&e.target.dataset.a;if(!a)return;
   if(a==='play')sonando?pausar():reproducir();else if(a==='ini')inicio();else if(a==='atras')saltar(-15);else if(a==='adel')saltar(15);else if(a==='x')cerrar();else{q('.lec-aj').hidden=!q('.lec-aj').hidden;cargarVoces()}};
  panel.onchange=e=>{const t=e.target;
   if(t.id==='lec-voz'){voz=t.value;ls.set('lienzo-voz',voz)}else if(t.id==='lec-vel'){vel=+t.value;ls.set('lienzo-vel',vel)}
   else{cfg[t.dataset.k]=t.checked?1:0;ls.set('lienzo-lector',JSON.stringify(cfg));if(t.dataset.k==='medico'){const k=i;partir(elems);i=Math.min(k,seg.length-1);c=0}}
   mover()};
  cont.addEventListener('click',tocarTexto);raiz.style.setProperty('--lec','260px');pintar();reproducir()}
 document.addEventListener('visibilitychange',()=>{if(document.hidden)guardar()});
 const api={abrir,cerrar,alPalabra:null,alFin:null};
 return api})();


/* Repaso con voz y audífonos */
window.LZAU=(()=>{
 const P=()=>{const C=window.Capacitor;return C&&C.isNativePlatform&&C.isNativePlatform()&&C.Plugins.LienzoAudio};
 let seg=30,bt=null;try{seg=+localStorage.getItem('lienzo-seg')||30}catch(e){}
 let voz='',bv=null;try{voz=localStorage.getItem('lienzo-voz')||''}catch(e){}
 let on=false,libre=false,aviso='',auto=0,st=null,dicho=null,btn=null,reloj=0,oyendo=false,last=0;
 try{const v=localStorage.getItem('lienzo-audio');on=v==='1'||v==='2';libre=v==='2'}catch(e){}
 const texto=f=>{const c=f.cloneNode(true);c.querySelectorAll('.nf-hd,.nf-ft,button,input,textarea,select,audio,small,style,script').forEach(e=>e.remove());
  c.querySelectorAll('h1,h2,h3').forEach(e=>e.prepend('\u0001'));c.querySelectorAll('td,th,.br b').forEach(e=>e.append(', '));c.querySelectorAll('br,div,p,li,h1,h2,h3,tr').forEach(e=>e.append('\n'));
  return c.textContent.split('\n').map(l=>l.replace(/\s+/g,' ').replace(/,\s*$/,'').trim()).filter(l=>l.replace(/[\u0001.,; ]/g,'')).map(l=>/[.!?:;…]$/.test(l)?l:l+'.').join('\n')};
 /* signos y abreviaturas que la voz suele leer mal */
 const signos=t=>t.replace(/\p{Extended_Pictographic}|\uFE0F/gu,'').replace(/→|⇒|->/g,', lleva a ').replace(/←/g,', viene de ').replace(/↔/g,' en ambos sentidos con ').replace(/↑+/g,' aumento de ').replace(/↓+/g,' disminución de ').replace(/≈|~/g,' aproximadamente ').replace(/≠/g,' distinto de ').replace(/=/g,' igual a ').replace(/&/g,' y ')
  .replace(/α/g,' alfa ').replace(/β/g,' beta ').replace(/γ/g,' gamma ').replace(/δ|Δ/g,' delta ').replace(/κ/g,' kappa ')
  .replace(/\bvs\b\.?/gi,'versus').replace(/\bp\. ?ej\./gi,'por ejemplo').replace(/\bDr\./g,'doctor').replace(/\bDra\./g,'doctora').replace(/[•▪●◦*#_|]+/g,' ');
 /* guiones y signos: solo se leen "más" o "menos" cuando de verdad lo son */
 const ROM={I:1,II:2,III:3,IV:4,V:5,VI:6,VII:7,VIII:8,IX:9,X:10,XI:11,XII:12,XIII:13,XIV:14,XV:15,XVI:16,XVII:17,XVIII:18,XIX:19,XX:20,XXI:21};
 const operadores=l=>{
  const formula=/ igual a |÷|dividido entre/.test(l);
  l=l.replace(/^(\u0001?)\s*[-–—]\s+/,'$1').replace(/\(\s*\+\s*\)/g,' positivo ').replace(/\(\s*[-–−]\s*\)/g,' negativo ')
   .replace(/\b(siglo|tipo|fase|grado|estadio|clase|capítulo)\s+([IVX]+)(?![\p{L}])/giu,(a,p,r)=>ROM[r]?p+' '+ROM[r]:a).replace(/\by\/o\b/gi,'y o')
   .replace(/(^|[\s(:])[-−](?=\d)/g,'$1menos ');
  if(formula)l=l.replace(/\s[-–−]\s/g,' menos ');
  else l=l.replace(/\s*—\s*|\s+[-–]\s+/g,', ').replace(/(?<=[\p{L}\d])\+(?![\p{L}\d])(?!\s*[\p{L}\d])/gu,' positivo').replace(/(?<=\b(?:Na|K|H|Ca|Rh|CD\d))\+/g,' positivo ').replace(/\s*[()\[\]]\s*/g,', ');
  return l.replace(/−/g,' menos ').replace(/\+/g,' más ').replace(/["“”«»]/g,'').replace(/ *,( *,)+/g,',').replace(/ +([,.;:])/g,'$1').replace(/,([.;:])/g,'$1').replace(/ {2,}/g,' ').replace(/^[, ]+/,'')};
 /* cómo se leen abreviaturas y símbolos (solo para la voz; la tarjeta no cambia) */
 const decir=t=>{
  const U={'mmhg':'milímetros de mercurio','meq':'miliequivalentes','mmol':'milimoles','mcg':'microgramos','µg':'microgramos','μg':'microgramos','ng':'nanogramos','mg':'miligramos','kg':'kilogramos','g':'gramos','km':'kilómetros','cm':'centímetros','mm':'milímetros','µm':'micrómetros','μm':'micrómetros','nm':'nanómetros','m':'metros','ml':'mililitros','dl':'decilitros','µl':'microlitros','μl':'microlitros','l':'litros','ui':'unidades internacionales','lpm':'latidos por minuto','rpm':'respiraciones por minuto','min':'minutos','seg':'segundos','s':'segundos','h':'horas','kcal':'kilocalorías'};
  const POR={'ml':'mililitro','dl':'decilitro','l':'litro','kg':'kilo','min':'minuto','h':'hora','día':'día','dia':'día','m²':'metro cuadrado','m2':'metro cuadrado','µl':'microlitro','μl':'microlitro','mm³':'milímetro cúbico','mm3':'milímetro cúbico'};
  const uni=u=>U[u.toLowerCase()]||u;
  return signos(t)
   .replace(/\(\s*[x×*]\s*\)|×/gi,' por ').replace(/(\d)\s*[x*]\s*(?=\d)/gi,'$1 por ').replace(/ [x*] /g,' por ')
   /* unidades después de un número, con o sin "por": 5 mg/kg/día */
   .replace(/(\d)\s*(mmHg|mEq|mmol|mcg|[µμ]g|ng|mg|kg|km|cm|mm|[µμ]m|nm|ml|dl|[µμ]l|UI|lpm|rpm|kcal|min|seg|[gmlLsh])(?![\p{L}\d²³])/giu,(a,n,u)=>n+' '+uni(u))
   .replace(/\/\s*(mm³|mm3|m²|m2|ml|dl|[µμ]l|l|kg|min|h|d[ií]a)(?![\p{L}\d])/giu,(a,u)=>' por '+(POR[u.toLowerCase()]||u))
   .replace(/(?<![\p{L}\d])(mmHg|mEq|mmol|mcg|[µμ]g|mg|kg|km|cm|mm|ml|dl|lpm|rpm)(?![\p{L}\d²³])/giu,(a,u)=>uni(u))
   .replace(/°\s*C\b/g,' grados centígrados').replace(/%/g,' por ciento')
   .replace(/(\d)[ \t]*[-–](?=\d)/g,'$1 a ')
   .split('\n').map(operadores).join('\n').replace(/±/g,' más o menos ').replace(/≥/g,' mayor o igual que ').replace(/≤/g,' menor o igual que ').replace(/>/g,' mayor que ').replace(/</g,' menor que ')
   .replace(/≈|~/g,' aproximadamente ').replace(/=/g,' igual a ').replace(/÷/g,' dividido entre ').replace(/↑/g,' aumenta ').replace(/↓/g,' disminuye ').replace(/→|⇒/g,' produce ')
   .replace(/\s+/g,' ').trim()};
 const hablar=()=>{if(!on||!st)return;const k=st.inn,lado=st.fl?1:0;if(dicho&&dicho[0]===k&&dicho[1]===lado)return;dicho=[k,lado];
  const t=texto(st.fl?k.lastElementChild:k.firstElementChild)||'Tarjeta con imagen';
  P().speak({text:(aviso?aviso+'. ':'')+decir(t),voz});aviso='';clearTimeout(auto);
  /* manos libres: tras leer la pregunta y unos segundos para pensar, muestra la respuesta */
  if(libre&&!st.fl)auto=setTimeout(()=>{if(on&&libre&&st&&st.inn===k&&!st.fl&&st.fc.isConnected)st.flip()},Math.max(5,(window.LZBOMBA||30)-3)*1000)};
 const tocar=e=>{if(!on||!st||!st.fc.isConnected||st.busy()||Date.now()-last<450)return;const b=e.b;
  if(!st.fl){if(b==='play'||b==='next'){last=Date.now();st.flip()}return}
  const r={play:0,prev:1,volup:2,next:3}[b];if(r!==undefined){last=Date.now();if(libre)aviso=['Otra vez','Difícil','Bien','Fácil'][r];st.go(r)}};
 const fin=()=>{clearInterval(reloj);clearTimeout(auto);reloj=0;st=null;dicho=null;if(btn){btn.remove();btn=null}if(bv){bv.remove();bv=null}if(bt){bt.remove();bt=null}const p=P();if(!p)return;if(aviso&&on){p.speak({text:aviso+'. Repaso terminado.',voz});aviso='';setTimeout(()=>{if(!btn)p.stop()},3500)}else p.stop()};
 const pintar=()=>{btn.textContent=!on?'🎧 no':libre?'🎧 libre':'🎧 sí'};
 const activar=()=>{const p=P();if(!oyendo){oyendo=true;p.addListener('boton',tocar)}p.start().then(()=>{dicho=null;hablar()}).catch(()=>{on=false;if(btn)pintar()})};
 return{P,decir,leer:e=>decir(texto(e)),ver(o){if(!P())return;st=o;try{voz=localStorage.getItem('lienzo-voz')||''}catch(e){}
  if(!btn){btn=document.createElement('button');btn.type='button';btn.id='lzau-btn';
   btn.style.cssText='position:fixed;left:12px;top:calc(env(safe-area-inset-top,0px) + 8px);z-index:2147483000;padding:8px 12px;border-radius:20px;border:1px solid #8886;background:#222;color:#fff;font-size:13px';
   btn.onclick=()=>{if(!on){on=true;libre=false}else if(!libre)libre=true;else{on=false;libre=false}
    try{localStorage.setItem('lienzo-audio',!on?'0':libre?'2':'1')}catch(e){}pintar();clearTimeout(auto);aviso='';if(on)activar();else P().stop()};
   document.body.append(btn);pintar();

if(on)activar();
   let fuera=0;reloj=setInterval(()=>{fuera=st&&st.fc.isConnected?0:fuera+1;if(fuera>3)fin()},400)}
  setTimeout(hablar,50)}}
})();

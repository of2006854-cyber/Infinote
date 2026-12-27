
/* «Ajustes»: reúne copia de seguridad, restaurar, Drive y actualizaciones (se mueven los mismos botones, con sus mismas funciones) */
(function(){
 function init(){
  const ft=document.querySelector('.dft'),dw=document.getElementById('drw');if(!ft||!dw||document.getElementById('laj'))return;
  const ic=d=>'<svg class="ic" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';
  const mk=(c,h)=>{const e=document.createElement(c);if(h)e.innerHTML=h;return e};
  const open=mk('button',ic('<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>')+'<span>Ajustes</span>');open.id='laj';open.type='button';
  const pn=mk('div');pn.id='lzaj';pn.hidden=true;
  const back=mk('button',ic('<path d="M15 5l-7 7 7 7"/>')+'<span>Ajustes</span>');back.className='lz-back';back.type='button';back.setAttribute('aria-label','Volver');
  const g1=mk('h3'),b1=mk('div'),g2=mk('h3'),b2=mk('div'),g3=mk('h3'),b3=mk('div');
  g1.textContent='Tus datos';g2.textContent='Sincronización';g3.textContent='Aplicación';
  for(const b of[b1,b2,b3])b.style.cssText='display:flex;flex-direction:column;gap:8px';
  pn.append(back,g1,b1,g2,b2,g3,b3);ft.append(open,pn);
  const th=mk('button'),lbl=()=>{th.textContent=uiD()?'☀️ Cambiar a modo claro':'🌙 Cambiar a modo oscuro'};th.type='button';th.onclick=()=>{prefSet('lienzo-ui',uiD()?'l':'d');applyTheme();lbl()};const g0=mk('h3');g0.textContent='Apariencia';back.after(g0,th);
  open.onclick=()=>{lbl();pn.hidden=false};back.onclick=()=>{pn.hidden=true};
  const place=()=>{for(const el of[...ft.children]){
    if(el===open||el===pn||el.id==='lnn'||el.id==='lim')continue;
    if(el.id==='lbk'||el.id==='lrs'||el.id==='lri')b1.append(el);
    else if(el.id==='lcd')b2.append(el);
    else{if(el.tagName==='BUTTON')el.classList.add('lz-x');b3.append(el)}}
   g3.hidden=!b3.children.length;g2.hidden=!b2.children.length};
  place();new MutationObserver(place).observe(ft,{childList:true});
  new MutationObserver(()=>{if(!dw.classList.contains('on'))pn.hidden=true}).observe(dw,{attributes:true,attributeFilter:['class']});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

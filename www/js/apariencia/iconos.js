
/* Íconos nuevos: bolígrafo, resaltador y gota toman el color elegido */
(function(){
 const A='<svg class="ic" data-lz="1" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
 const IC={
  'tb-pen':'<g transform="rotate(45 12 12)" stroke-width="1.7"><path style="fill:var(--inkp,#E8A900)" d="M8.6 14.5h6.8L12 22.6z"/><path d="M8.6 14.5V3.6a2 2 0 0 1 2-2h2.8a2 2 0 0 1 2 2v10.9M8.6 6h6.8"/></g>',
  'tb-hl':'<g transform="rotate(45 12 12)" stroke-width="1.7"><path style="fill:var(--inkh,#FFD60A)" d="M9.2 15.8h5.6v3.4l-5.6 3.9z"/><path stroke="none" style="fill:var(--inkh,#FFD60A)" d="M7.8 11.5V3a2 2 0 0 1 2-2h4.4a2 2 0 0 1 2 2v8.5z"/><path d="M7.8 11.5V3a2 2 0 0 1 2-2h4.4a2 2 0 0 1 2 2v8.5l-1.4 4.3H9.2zM7.8 11.5h8.4"/></g>',
  'tb-eraser':'<path fill="#b9bcc3" stroke="none" d="M8 9.3l7.4 7.4-3.6 3.6a1.6 1.6 0 0 1-1.1.4H9a2 2 0 0 1-1.3-.6l-4.2-4.1a1.5 1.5 0 0 1 0-2.1z"/><path d="m3.5 13.9 9.6-9.9a2 2 0 0 1 2.8 0l4.6 4.6a2 2 0 0 1 0 2.8l-8.9 8.9a1.6 1.6 0 0 1-1.1.4H9a2 2 0 0 1-1.3-.6l-4.2-4.1a1.5 1.5 0 0 1 0-2.1zM8 9.3l7.4 7.4M13 20.7h8"/>',
  'tb-fill':'<path stroke="none" style="fill:var(--fillc,#e5252a)" d="M5.2 12.8h9.6l-4.1 4.1a1.6 1.6 0 0 1-1.4 0z"/><path d="m9.5 4.5 7 7-5.8 5.8a2 2 0 0 1-2.8 0l-4.2-4.2a2 2 0 0 1 0-2.8zM7 3l2.5 1.5M3.5 12h13"/><path style="fill:var(--fillc,#B52D32)" stroke-width="1.2" d="M19 13s2.8 3.3 2.8 5.3a2.8 2.8 0 0 1-5.6 0C16.200 16.300 19 13 19 13z"/>',
  'tb-thk':'<path stroke-width=".9" d="M3 5h18"/><path stroke-width="1.8" d="M3 9.500h18"/><path stroke-width="2.8" d="M3 14.500h18"/><path stroke-width="3.8" d="M3 20h18"/>'};
 function draw(){for(const id in IC){const b=document.getElementById(id);if(!b||b.querySelector('svg[data-lz]'))continue;
   const old=b.querySelector('svg');if(old)old.remove();b.insertAdjacentHTML('afterbegin',A+IC[id]+'</svg>')}}
 let last='';
 function tint(){try{const h=tool==='hl',p=col(h?colSlot.ink||color:color),m=col(h?color:colSlot.hl||'#FFD60A'),f=fillColor?col(fillColor):'none',k=p+m+f;
   if(k===last)return;last=k;const s=document.getElementById('tb').style;s.setProperty('--inkp',p);s.setProperty('--inkh',m);s.setProperty('--fillc',f)}catch(e){}}
 function init(){draw();tint();new MutationObserver(draw).observe(document.getElementById('tb'),{childList:true,subtree:true})}
 for(const e of['click','input','change','pointerup','keyup'])addEventListener(e,()=>setTimeout(tint,40),true);
 setInterval(tint,500);
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();


/* Ícono de nota (hoja con líneas): «Crear nota», «Nota nueva» y cada nota de la lista */
(function(){
 const D='<path d="M6 3h9l4.5 4.5V19a2 2 0 0 1-2 2H6.5a2 2 0 0 1-2-2V4.5A1.5 1.5 0 0 1 6 3z"/><path d="M15 3v3a1.5 1.5 0 0 0 1.5 1.5h3M7.5 7h4M7.5 9.8h4M7.5 12.6h9M7.5 15.3h9M7.5 18h9"/>';
 try{IC.filep=D;IC.noteplus=D}catch(e){}
 function rows(){for(const b of document.querySelectorAll('#dsc .it .tl:not(.fl)')){if(!b.querySelector('.nic'))b.insertAdjacentHTML('afterbegin','<svg class="nic" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+D+'</svg>')}}
 function init(){const n=document.querySelector('#lnn svg');if(n)n.innerHTML=D;const d=document.getElementById('dsc');if(d){rows();new MutationObserver(rows).observe(d,{childList:true,subtree:true})}}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

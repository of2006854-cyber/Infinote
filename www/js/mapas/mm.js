
(()=>{
const F='<g fill="currentColor" fill-opacity=".22">';
const I={
Tarjetas:['#5eead4',F+'<rect x="3" y="8" width="13" height="12" rx="3"/></g><path d="M8 4h10a3 3 0 0 1 3 3v9"/>'],
'Presentación':['#fbbf6a',F+'<rect x="3" y="4" width="18" height="12" rx="3"/></g><path d="M10 7.5l5 2.5-5 2.5zM12 16v4M8 20h8"/>'],
'Notas':['#fdba74','<path d="M6 3h9l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM14 3v5h5M8 12h8M8 16h6"/>'],
'Enséñalo':['#a5b4fc',F+'<path d="M2 9l10-5 10 5-10 5z"/></g><path d="M6 11.5V16c3 3 9 3 12 0v-4.500M22 9v6"/>'],
Examen:['#f9a8d4',F+'<rect x="5" y="4" width="14" height="17" rx="3"/></g><path d="M9 4V3h6v1M8.500 13l2.500 2.500 4.500-5"/>'],
fit:['#67d4ff','<path d="M4 9V6a2 2 0 0 1 2-2h3M15 4h3a2 2 0 0 1 2 2v3M20 15v3a2 2 0 0 1-2 2h-3M9 20H6a2 2 0 0 1-2-2v-3"/>'+F+'<rect x="8.500" y="8.500" width="7" height="7" rx="2"/></g>'],
dk:['#c4a7ff',F+'<path d="M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z"/></g>'],
dts:['#fcd34d','<path stroke-width="3.200" d="M6 6h.01M12 6h.01M18 6h.01M6 12h.01M12 12h.01M18 12h.01M6 18h.01M12 18h.01M18 18h.01"/>'],
grd:['#f0b08a',F+'<rect x="4" y="4" width="16" height="16" rx="3"/></g><path d="M4 9.500h16M4 14.500h16M9.500 4v16M14.500 4v16"/>'],
pm:['#c4a7ff',F+'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/></g><path d="M9 15l.5-2.500 4.500-4.500 2 2-4.500 4.500z"/>'],
pbt:['#6ee7a8',F+'<path d="M4 20l1.500-5L15 5.500a2.100 2.100 0 0 1 3.500 3.500L9 18.500z"/></g><path d="M9.500 11.500l3 3"/>'],
pdf:['#fb8f7e',F+'<path d="M6 3h8l5 5v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/></g><path d="M14 3v5h5M8 13h8M8 17h5"/>'],
jsn:['#c4a7ff','<path d="M9 4c-5 0-1 8-5 8 4 0 0 8 5 8M15 4c5 0 1 8 5 8-4 0 0 8-5 8"/>'],
htm:['#8fb4ff',F+'<circle cx="12" cy="12" r="9"/></g><path d="M3 12h18M12 3c3 3 3 15 0 18-3-3-3-15 0-18z"/>'],
png:['#f0abfc',F+'<rect x="3" y="4" width="18" height="16" rx="3"/></g><circle cx="8.500" cy="9" r="1.500"/><path d="M5 19l6-6 3 3 2.500-2.500L21 18"/>'],
cl:['#f87171','<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>']};
const svg=p=>'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
function skin(){
 let p;try{p=PN.more}catch(e){return}if(!p)return;p.classList.add('mm');
 p.querySelectorAll('.mg').forEach(g=>{g.classList.toggle('five',g.children.length===5);g.classList.toggle('danger',!!g.querySelector('#cl'))});
 p.querySelectorAll('.mc button').forEach(b=>{const d=I[b.id]||I[b.getAttribute('aria-label')];if(b.id==='zl'){b.style.setProperty('--c','#d4d4d8');return}if(!d)return;b.style.setProperty('--c',d[0]);b.innerHTML=svg(d[1])});
}
document.addEventListener('click',e=>{if(e.target.closest('#tb-menu'))skin()},true);
})();

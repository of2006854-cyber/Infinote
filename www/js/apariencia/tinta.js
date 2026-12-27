
/* la punta del bolígrafo y del resaltador muestran el color elegido */
(function(){function t(){try{const h=tool==='hl',r=document.documentElement.style;r.setProperty('--inkp',col(h?colSlot.ink||color:color));r.setProperty('--inkh',col(h?color:colSlot.hl||'#FFD60A'))}catch(e){}}
 addEventListener('click',()=>setTimeout(t,30),true);addEventListener('load',()=>setTimeout(t,600))})();

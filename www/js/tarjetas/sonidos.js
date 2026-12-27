
/* Sonidos y vibración del repaso de tarjetas: generados con WebAudio (sin archivos) y configurables en Ajustes */
window.LZSND=(()=>{
 const KEY='lienzo-sonido',EV=[['flip','Voltear'],['r0','Fallé'],['r1','Me costó'],['r2','Lo recuerdo'],['r3','Lo domino'],['fin','Terminar la sesión']];
 const cfg={on:true,vol:60,vib:1,off:{}};try{Object.assign(cfg,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
 const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(cfg))}catch(e){}};
 const NOTAS={r0:[[196,0,.22]],r1:[[330,0,.09]],r2:[[523,0,.1],[659,.09,.16]],r3:[[659,0,.09],[784,.08,.09],[1047,.16,.22]],fin:[[523,0,.16],[659,.15,.16],[784,.3,.16],[1047,.45,.5]]};
 const VIB={r0:[20,50,20],r1:[18],r2:[12],r3:[12],fin:[60]};
 let ac=null;
 const voz=()=>{try{const C=window.Capacitor;return !!(C&&C.isNativePlatform&&C.isNativePlatform()&&/^[12]$/.test(localStorage.getItem('lienzo-audio')||''))}catch(e){return false}};
 function sonar(n){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=ac||new A();if(ac.state==='suspended')ac.resume();
  const t=ac.currentTime+.01,v=cfg.vol/100*.35,g=(a,d,p)=>{const x=ac.createGain();x.gain.setValueAtTime(.0001,a);x.gain.exponentialRampToValueAtTime(Math.max(.0002,p),a+.012);x.gain.exponentialRampToValueAtTime(.0001,a+d);x.connect(ac.destination);return x};
  if(n==='flip'){const len=Math.floor(ac.sampleRate*.12),b=ac.createBuffer(1,len,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len);const s=ac.createBufferSource(),f=ac.createBiquadFilter();s.buffer=b;f.type='bandpass';f.frequency.value=2200;s.connect(f);f.connect(g(t,.12,v*.8));s.start(t);return}
  for(const[hz,ini,dur]of NOTAS[n]||[]){const o=ac.createOscillator();o.type=n==='r0'?'sine':'triangle';o.frequency.value=hz;o.connect(g(t+ini,dur,v));o.start(t+ini);o.stop(t+ini+dur+.02)}}
 function play(n,prueba){try{if(cfg.vib&&VIB[n]&&navigator.vibrate)navigator.vibrate(VIB[n].map((ms,i)=>cfg.vib===2&&!(i%2)?ms*3:ms))}catch(e){}
  try{if(cfg.vol>0&&(prueba||(cfg.on&&!cfg.off[n]&&!voz())))sonar(n)}catch(e){}}
 function panel(){const E=(t,x)=>{const e=document.createElement(t);if(x)e.textContent=x;return e};
  const bg=E('div'),box=E('div');bg.id='lzsnd';bg.style.cssText='position:fixed;inset:0;z-index:2147483300;background:#0008;display:flex;align-items:center;justify-content:center;padding:16px';
  box.style.cssText='background:var(--paper,#fff);color:var(--ui-t,#222);border-radius:18px;padding:18px;width:100%;max-width:380px;max-height:90%;overflow:auto;font-size:16px';
  const fila=(txt,ctl,btn)=>{const r=E('div'),l=E('label');r.style.cssText='display:flex;align-items:center;gap:10px;min-height:46px';l.style.cssText='display:flex;align-items:center;gap:10px;flex:1';l.append(ctl,document.createTextNode(txt));r.append(l);if(btn)r.append(btn);box.append(r)};
  const chk=(val,fn)=>{const c=E('input');c.type='checkbox';c.checked=val;c.style.cssText='width:22px;height:22px';c.onchange=()=>{fn(c.checked);save()};return c};
  const boton=(x,fn)=>{const b=E('button',x);b.type='button';b.style.cssText='padding:8px 14px;border-radius:12px;border:1px solid #8886;background:transparent;color:inherit;font:inherit';b.onclick=fn;return b};
  box.append(E('h3','Sonidos y vibración'));fila('Sonidos activados',chk(cfg.on,v=>cfg.on=v));
  for(const[n,t]of EV)fila(t,chk(!cfg.off[n],v=>cfg.off[n]=!v),boton('Probar',()=>play(n,true)));
  const vol=E('input');vol.type='range';vol.min=0;vol.max=100;vol.value=cfg.vol;vol.style.flex='1';vol.oninput=()=>{cfg.vol=+vol.value;save()};vol.onchange=()=>play('r2',true);fila('Volumen ',vol);
  const sel=E('select');['Apagada','Suave','Fuerte'].forEach((x,i)=>sel.add(new Option(x,i)));sel.value=cfg.vib;sel.style.cssText='font:inherit;padding:6px';sel.onchange=()=>{cfg.vib=+sel.value;save();play('r1')};fila('Vibración ',sel);
  box.append(E('small','Mientras el modo de voz 🎧 está activo, los sonidos se silencian.'));
  const c=boton('Cerrar',()=>bg.remove());c.style.cssText+=';display:block;width:100%;margin-top:12px';box.append(c);bg.append(box);bg.onclick=e=>{if(e.target===bg)bg.remove()};document.body.append(bg)}
return{play,panel}})();

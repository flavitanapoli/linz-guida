/* Mappa con gli spilli (2/12/2026): la usano la pagina iniziale e il Mariendom.
   Dati e posizioni in mappa-dati.js (creato da strumenti/gen-pulita.py).
   disegnaMappa(contenitore, base) -> base = '' nella pagina iniziale, '../' dentro una tappa. */
(function(){
const css=`.mp{position:relative;width:100%;border-radius:14px;overflow:hidden;background:#f6f2ea}
.mp img{display:block;width:100%;height:auto}
.pin{position:absolute;transform:translate(-50%,-100%);text-decoration:none;color:#2b2420;-webkit-tap-highlight-color:transparent}
.pin .pt{display:grid;place-items:center;width:34px;height:34px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:#c0392b;border:2.5px solid #fff;box-shadow:0 3px 8px rgba(0,0,0,.35)}
.pin .pt b{transform:rotate(45deg);color:#fff;font:800 16px/1 "Atkinson Hyperlegible",system-ui,sans-serif}
.pin .nm{position:absolute;top:6px;left:38px;white-space:nowrap;background:rgba(255,255,255,.92);border-radius:8px;padding:2px 7px;font:700 13px/1.3 "Atkinson Hyperlegible",system-ui,sans-serif;box-shadow:0 1px 3px rgba(0,0,0,.15)}
.pin.su .nm{top:auto;bottom:40px;left:50%;transform:translateX(-50%)}
.pin.fu{transform:none;display:flex;align-items:center;gap:6px;background:rgba(255,255,255,.92);border-radius:10px;padding:6px 9px 6px 6px;font:700 13px/1.2 "Atkinson Hyperlegible",system-ui,sans-serif;box-shadow:0 1px 4px rgba(0,0,0,.2)}
.pin.fu .pt{width:28px;height:28px}.pin.fu .pt b{font-size:14px}.pin.fu small{display:block;font-weight:400;color:#5e554d}
.mp .me{position:absolute;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;background:#1a73e8;border:3px solid #fff;box-shadow:0 0 0 8px rgba(26,115,232,.25)}
.mp .me[hidden]{display:none}`;
const corti={2:'Hofgasse'},sopra={2:1};
window.disegnaMappa=function(el,base){
 const M=window.MAPPA;if(!M||!el)return;
 if(!document.getElementById('mpcss')){const s=document.createElement('style');s.id='mpcss';s.textContent=css;document.head.appendChild(s)}
 const e=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const f=M.fuori;
 el.innerHTML=`<div class="mp"><img src="${base+M.img}" alt="Mappa del percorso a piedi">`+
  M.pins.map(p=>`<a class="pin${sopra[p.n]?' su':''}" href="${base+p.url}" style="left:${p.x}%;top:${p.y}%" aria-label="Tappa ${p.n}, ${e(p.nome)}"><span class="pt"><b>${p.n}</b></span><span class="nm">${e(corti[p.n]||p.nome)}</span></a>`).join('')+
  (f?`<a class="pin fu" href="${base+f.url}" style="left:3%;top:2%" aria-label="Tappa ${f.n}, ${e(f.nome)}">↖<span class="pt"><b>${f.n}</b></span><span>${e(f.nome)}<small>${e(f.nota)}</small></span></a>`:'')+
  `<span class="me" hidden></span></div>`;
};
/* punto blu: risponde con un messaggio da mostrare */
window.dovesono=function(el,cb){
 const M=window.MAPPA,pj=M.proj,me=el.querySelector('.me');
 if(!navigator.geolocation){cb('Questo telefono non dà la posizione.');return}
 cb('Cerco la vostra posizione…');
 navigator.geolocation.getCurrentPosition(p=>{const x=(p.coords.longitude-pj.lon0)/(pj.lon1-pj.lon0),y=(pj.lat1-p.coords.latitude)/(pj.lat1-pj.lat0);
  if(x<0||x>1||y<0||y>1){me.hidden=true;cb('Siete fuori dalla mappa: il punto blu comparirà quando sarete nel centro di Linz.');return}
  me.style.left=x*100+'%';me.style.top=y*100+'%';me.hidden=false;cb('Il punto blu siete voi.');me.scrollIntoView({block:'center',behavior:'smooth'})},
  ()=>cb('Posizione non disponibile: controllate che la localizzazione del telefono sia accesa.'),{enableHighAccuracy:true,timeout:15000})};
})();

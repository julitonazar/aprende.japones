/* Pie compartido: estrellita en GitHub y selector de idioma (español / inglés). */
(function(){
const REPO='https://github.com/julitonazar/aprende.japones';
const STAR='⭐ Apóyame con una estrellita en GitHub';
const LBL='Idioma';
const me=document.currentScript&&document.currentScript.src||'';
const root=me.replace(/site\.js(\?.*)?$/,'');
const isEn=/\/en\/$/.test(root);
const esRoot=isEn?root.replace(/en\/$/,''):root, enRoot=esRoot+'en/';
const here=location.href.split('#')[0], hash=location.hash;
const rel=here.startsWith(root)?here.slice(root.length):'';
function go(lang){try{localStorage.setItem('aj:lang',lang)}catch(e){}
 const t=(lang==='en'?enRoot:esRoot)+rel+hash; if(t!==location.href)location.href=t}
let pref=null;try{pref=localStorage.getItem('aj:lang')}catch(e){}
if(root&&rel.indexOf('..')<0){
 if(!pref){const nl=(navigator.languages&&navigator.languages[0]||navigator.language||'es').toLowerCase();pref=nl.startsWith('es')?'es':'en';try{localStorage.setItem('aj:lang',pref)}catch(e){}}
 if(pref==='en'&&!isEn){go('en');return}
 if(pref==='es'&&isEn){go('es');return}
}

/* Robustez: guardar seguro, copias automáticas, aviso de respaldo, sin conexión y errores. */
const AJT={save:'No se pudo guardar tu avance en este navegador: puede que no quede espacio o que no lo permita.',priv:'Este navegador no está guardando tu avance (puede ser una ventana privada). Lo que hagas se perderá al cerrarla.',back:'Hace tiempo que no descargas una copia de tu avance.',backA:'Descargar copia',off:'Sin conexión: estás viendo una copia guardada de esta página.',err:'Algo falló en esta página. Recárgala; si sigue pasando, avísame en GitHub.',close:'Cerrar',upd:'Actualizado el ',info:'Privacidad y estado del sitio'};
const KEEPK=k=>/^(aj:|mnn:|jcards$|kq-|dlgMode$|litVista$)/.test(k)||/-lineas$/.test(k)||k==='biri-kanji-ro';
function ajToast(id,msg,link,linkTxt){try{if(sessionStorage.getItem('aj:toast:'+id))return}catch(e){}
 const go=()=>{if(document.getElementById('ajt-'+id))return;let box=document.querySelector('.ajtoasts');if(!box){box=document.createElement('div');box.className='ajtoasts';box.setAttribute('role','status');box.setAttribute('aria-live','polite');document.body.appendChild(box)}
 const d=document.createElement('div');d.className='ajtoast';d.id='ajt-'+id;const p=document.createElement('span');p.textContent=msg;d.appendChild(p);
 if(link){const a=document.createElement('a');a.href=link;a.textContent=linkTxt;d.appendChild(a)}
 const x=document.createElement('button');x.type='button';x.textContent='×';x.setAttribute('aria-label',AJT.close);x.onclick=()=>{d.remove();try{sessionStorage.setItem('aj:toast:'+id,'1')}catch(e){}};d.appendChild(x);box.appendChild(d)};
 if(document.body)go();else document.addEventListener('DOMContentLoaded',go)}
let ajOK=true;try{localStorage.setItem('aj:t','1');localStorage.removeItem('aj:t')}catch(e){ajOK=false}
if(!ajOK)ajToast('priv',AJT.priv);
else{const _set=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){try{return _set.call(this,k,v)}catch(e){ajToast('save',AJT.save,esRoot+(isEn?'en/':'')+'avance/',AJT.backA);}}}
function ajDump(){const o={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(KEEPK(k))o[k]=localStorage.getItem(k)}}catch(e){}return o}
function ajHas(o){return Object.keys(o).some(k=>/^(aj:srs|aj:prog|mnn:prog|jcards|aj:diag|aj:rutas|aj:lect|aj:escr:|aj:diario)/.test(k))}
function ajDB(){return new Promise((ok,ko)=>{if(!window.indexedDB)return ko();const r=indexedDB.open('aj-copias',1);r.onupgradeneeded=()=>r.result.createObjectStore('c',{keyPath:'t'});r.onsuccess=()=>ok(r.result);r.onerror=()=>ko()})}
const ajBackup={snap(why){const o=ajDump();if(!ajHas(o))return Promise.resolve(false);return ajDB().then(db=>new Promise(ok=>{const tx=db.transaction('c','readwrite'),st=tx.objectStore('c');st.put({t:Date.now(),why:why||'auto',n:Object.keys(o).length,d:o});
  const g=st.getAllKeys();g.onsuccess=()=>{const ks=g.result.sort((a,b)=>a-b);ks.slice(0,Math.max(0,ks.length-10)).forEach(k=>st.delete(k))};tx.oncomplete=()=>ok(true)})).catch(()=>false)},
 list(){return ajDB().then(db=>new Promise(ok=>{const g=db.transaction('c').objectStore('c').getAll();g.onsuccess=()=>ok(g.result.sort((a,b)=>b.t-a.t));g.onerror=()=>ok([])})).catch(()=>[])},
 restore(t){return this.list().then(L=>{const c=L.find(x=>x.t===t);if(!c)return false;return this.snap('antes de restaurar').then(()=>{Object.keys(c.d).forEach(k=>localStorage.setItem(k,c.d[k]));return true})})}};
window.ajBackup=ajBackup;
if(ajOK){const today=new Date().toISOString().slice(0,10);let last='';try{last=localStorage.getItem('aj:lastSnap')||''}catch(e){}
 if(last!==today){ajBackup.snap('auto').then(r=>{if(r)try{localStorage.setItem('aj:lastSnap',today)}catch(e){}})}
 try{if(!localStorage.getItem('aj:first'))localStorage.setItem('aj:first',String(Date.now()))}catch(e){}
 const o=ajDump();
 if(ajHas(o)){if(navigator.storage&&navigator.storage.persist&&!localStorage.getItem('aj:persist'))navigator.storage.persist().then(r=>{try{localStorage.setItem('aj:persist',r?'1':'0')}catch(e){}}).catch(()=>{});
  const now=Date.now(),lx=+(localStorage.getItem('aj:lastExport')||0),fu=+(localStorage.getItem('aj:first')||now),ln=+(localStorage.getItem('aj:backNag')||0),D=864e5;
  if(!/\/avance\/$/.test(location.pathname)&&now-Math.max(lx,fu)>30*D&&now-ln>7*D){try{localStorage.setItem('aj:backNag',String(now))}catch(e){}ajToast('back',AJT.back,esRoot+(isEn?'en/':'')+'avance/#copias',AJT.backA)}}}
if('serviceWorker' in navigator&&location.protocol==='https:'&&esRoot)navigator.serviceWorker.register(esRoot+'sw.js',{scope:esRoot}).catch(()=>{});
function ajNet(){if(!navigator.onLine)ajToast('off',AJT.off)}
addEventListener('offline',ajNet);if(document.readyState!=='loading')ajNet();else document.addEventListener('DOMContentLoaded',ajNet);
addEventListener('error',e=>{if(e.filename&&e.filename.indexOf(location.origin)===0)ajToast('err',AJT.err,REPO+'/issues','GitHub')});
function foot(){
 if(document.querySelector('.ajfoot'))return;
 const f=document.createElement('footer');f.className='ajfoot';
 const a=document.createElement('a');a.className='ajstar';a.href=REPO;a.target='_blank';a.rel='noopener';a.textContent=STAR;f.appendChild(a);
 const nf=document.createElement('p');nf.className='ajinfo';const ia=document.createElement('a');ia.href=(isEn?enRoot:esRoot)+'estado/';ia.textContent=AJT.info;nf.appendChild(ia);const sp=document.createElement('span');sp.textContent=' · '+AJT.upd+'29-12-2026';nf.appendChild(sp);f.appendChild(nf);
 document.body.appendChild(f);
 const s=document.createElement('div');s.className='ajlang';s.setAttribute('role','group');s.setAttribute('aria-label',LBL);
 [['es','ES'],['en','EN']].forEach(([l,t])=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.lang=l;b.setAttribute('aria-pressed',String((l==='en')===isEn));b.onclick=()=>go(l);s.appendChild(b)});
 document.body.appendChild(s);
}
const st=document.createElement('style');
st.textContent='.ajfoot{text-align:center;margin:36px 0 18px;padding-bottom:env(safe-area-inset-bottom)}.ajstar{display:inline-block;font:700 15px/1.3 inherit;font-family:inherit;color:inherit;text-decoration:none;border:2px solid currentColor;border-radius:999px;padding:8px 16px;opacity:.8}.ajstar:hover,.ajstar:focus-visible{opacity:1}.ajinfo{margin:12px 0 0;font-size:13px;opacity:.75}.ajinfo a{color:inherit}.ajtoasts{position:fixed;left:50%;bottom:calc(12px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:130;display:flex;flex-direction:column;gap:8px;width:min(560px,calc(100% - 24px))}.ajtoast{display:flex;gap:10px;align-items:center;background:var(--ink,CanvasText);color:var(--card,Canvas);border-radius:14px;padding:10px 12px;font:600 14px/1.35 system-ui,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.25)}.ajtoast span{flex:1}.ajtoast a{color:inherit;font-weight:800;white-space:nowrap}.ajtoast button{all:unset;cursor:pointer;font-size:20px;line-height:1;padding:0 4px}.ajtoast button:focus-visible{outline:2px solid currentColor}.ajlang{position:fixed;top:10px;right:10px;z-index:120;display:flex;border:2px solid currentColor;border-radius:999px;overflow:hidden;background:var(--card,Canvas);color:var(--ink,CanvasText);font:800 13px/1 system-ui,sans-serif;box-shadow:0 2px 0 currentColor}.ajlang button{all:unset;cursor:pointer;padding:6px 10px}.ajlang button[aria-pressed=true]{background:currentColor}.ajlang button[aria-pressed=true]{background:var(--ink,CanvasText);color:var(--card,Canvas)}';
document.head.appendChild(st);
if(document.readyState!=='loading')foot();else document.addEventListener('DOMContentLoaded',foot);
function ajOpenHash(){const id=decodeURIComponent(location.hash.slice(1));if(!id)return;let el=document.getElementById(id);if(!el){try{el=document.querySelector('details[data-k="'+CSS.escape(id)+'"]')}catch(e){}}if(el&&el.tagName==='DETAILS'){el.open=true;setTimeout(()=>el.scrollIntoView({block:'start'}),80)}}
if(document.readyState!=='loading')ajOpenHash();else document.addEventListener('DOMContentLoaded',ajOpenHash);addEventListener('hashchange',ajOpenHash);
})();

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
function foot(){
 if(document.querySelector('.ajfoot'))return;
 const f=document.createElement('footer');f.className='ajfoot';
 const a=document.createElement('a');a.className='ajstar';a.href=REPO;a.target='_blank';a.rel='noopener';a.textContent=STAR;f.appendChild(a);
 document.body.appendChild(f);
 const s=document.createElement('div');s.className='ajlang';s.setAttribute('role','group');s.setAttribute('aria-label',LBL);
 [['es','ES'],['en','EN']].forEach(([l,t])=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.lang=l;b.setAttribute('aria-pressed',String((l==='en')===isEn));b.onclick=()=>go(l);s.appendChild(b)});
 document.body.appendChild(s);
}
const st=document.createElement('style');
st.textContent='.ajfoot{text-align:center;margin:36px 0 18px;padding-bottom:env(safe-area-inset-bottom)}.ajstar{display:inline-block;font:700 15px/1.3 inherit;font-family:inherit;color:inherit;text-decoration:none;border:2px solid currentColor;border-radius:999px;padding:8px 16px;opacity:.8}.ajstar:hover,.ajstar:focus-visible{opacity:1}.ajlang{position:fixed;top:10px;right:10px;z-index:120;display:flex;border:2px solid currentColor;border-radius:999px;overflow:hidden;background:var(--card,Canvas);color:var(--ink,CanvasText);font:800 13px/1 system-ui,sans-serif;box-shadow:0 2px 0 currentColor}.ajlang button{all:unset;cursor:pointer;padding:6px 10px}.ajlang button[aria-pressed=true]{background:currentColor}.ajlang button[aria-pressed=true]{background:var(--ink,CanvasText);color:var(--card,Canvas)}';
document.head.appendChild(st);
if(document.readyState!=='loading')foot();else document.addEventListener('DOMContentLoaded',foot);
function ajOpenHash(){const id=decodeURIComponent(location.hash.slice(1));if(!id)return;let el=document.getElementById(id);if(!el){try{el=document.querySelector('details[data-k="'+CSS.escape(id)+'"]')}catch(e){}}if(el&&el.tagName==='DETAILS'){el.open=true;setTimeout(()=>el.scrollIntoView({block:'start'}),80)}}
if(document.readyState!=='loading')ajOpenHash();else document.addEventListener('DOMContentLoaded',ajOpenHash);addEventListener('hashchange',ajOpenHash);
})();

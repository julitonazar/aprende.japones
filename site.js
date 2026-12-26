/* Pie compartido: estrellita en GitHub y selector de idioma. */
(function(){
const REPO='https://github.com/julitonazar/aprende.japones';
function foot(){
 if(document.querySelector('.ajfoot'))return;
 const f=document.createElement('footer');f.className='ajfoot';
 f.innerHTML='<a class="ajstar" href="'+REPO+'" target="_blank" rel="noopener">⭐ Apóyame con una estrellita en GitHub</a>';
 document.body.appendChild(f);
}
const st=document.createElement('style');
st.textContent='.ajfoot{text-align:center;margin:36px 0 18px;padding-bottom:env(safe-area-inset-bottom)}.ajstar{display:inline-block;font:700 15px/1.3 inherit;font-family:inherit;color:inherit;text-decoration:none;border:2px solid currentColor;border-radius:999px;padding:8px 16px;opacity:.8}.ajstar:hover,.ajstar:focus-visible{opacity:1}';
document.head.appendChild(st);
if(document.readyState!=='loading')foot();else document.addEventListener('DOMContentLoaded',foot);
})();

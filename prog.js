/* Avance y repaso compartidos por todo el sitio. Todo queda guardado en este equipo (localStorage). */
(function(){
const K='aj:prog';
const today=()=>{const t=new Date();return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0')};
function L(){try{const p=JSON.parse(localStorage.getItem(K));if(p&&p.d&&p.days)return p}catch(e){}return {d:{},days:{}}}
function S(p){try{localStorage.setItem(K,JSON.stringify(p))}catch(e){}}
const AJ={today,
 act(){const p=L(),t=today();p.days[t]=(p.days[t]||0)+1;S(p)},
 is(k){return !!L().d[k]},
 set(k,on){const p=L();if(on)p.d[k]=Date.now();else delete p.d[k];S(p);if(on)AJ.act();sync()},
 done(k){if(!AJ.is(k))AJ.set(k,true);else AJ.act()},
 miss(c){try{const d=JSON.parse(localStorage.getItem('jcards')||'{}'),now=Date.now();let x=d[c.id];
   if(!x)x=d[c.id]={f:c.f,b:c.b,say:c.say||'',src:c.src||'',box:0,due:now,miss:0,seen:0,t:now};
   x.miss++;x.box=0;x.due=now;localStorage.setItem('jcards',JSON.stringify(d))}catch(e){}},
 quiz(key,ok,n){if(n&&ok/n>=.7)AJ.done(key);else AJ.act()}
};
window.AJ=AJ;
function sync(){document.querySelectorAll('.ajt').forEach(b=>{const on=AJ.is(b.dataset.aj),t=on?'✓ Completado':'Marcar como completado';if(b.textContent!==t)b.textContent=t;if(b.getAttribute('aria-pressed')!==String(on))b.setAttribute('aria-pressed',String(on))})}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.ajt');if(!b)return;e.preventDefault();e.stopPropagation();AJ.set(b.dataset.aj,!AJ.is(b.dataset.aj))},true);
const st=document.createElement('style');st.textContent='.ajt{font:700 15px inherit;font-family:inherit;padding:8px 14px;margin:10px 0;border:2px solid #264653;border-radius:999px;background:transparent;color:inherit;cursor:pointer}.ajt[aria-pressed=true]{background:#264653;color:#fff}';
document.head.appendChild(st);
let q=0;new MutationObserver(()=>{if(q)return;q=1;requestAnimationFrame(()=>{q=0;sync()})}).observe(document.documentElement,{childList:true,subtree:true});
if(document.readyState!=='loading')sync();else document.addEventListener('DOMContentLoaded',sync);
})();

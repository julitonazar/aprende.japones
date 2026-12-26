/* Práctica de escritura de kanji con el dedo: compara cada trazo con el orden de KanjiVG. */
(function(){
const NS='http://www.w3.org/2000/svg';
const ST=()=>{try{return STROKES}catch(e){return window.STROKES||{}}};
const css=document.createElement('style');css.textContent=`.kwp{margin:10px 0 16px;padding:12px;border:2px solid var(--line,#ddd);border-radius:14px;background:var(--card,#fff)}
.kwp .kwc{position:relative;width:min(300px,82vw);aspect-ratio:1;touch-action:none;border-radius:12px;background:#fffdf7;border:2px solid #264653}
.kwp svg,.kwp canvas{position:absolute;inset:0;width:100%;height:100%}.kwp .gd line{stroke:#e7dccb;stroke-dasharray:3 3;stroke-width:.6}
.kwp .gh path{stroke:#eee3d3;stroke-width:4;fill:none;stroke-linecap:round;stroke-linejoin:round}.kwp .ok path{stroke:#264653;stroke-width:4.2;fill:none;stroke-linecap:round;stroke-linejoin:round}
.kwp .bad path{stroke:#d9411e;stroke-width:4.2;fill:none;stroke-linecap:round;stroke-linejoin:round;opacity:.9}.kwp .dot{fill:#d9411e}
.kwp .kwb{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.kwp .kwb button,.kwgo{font:700 15px inherit;font-family:inherit;padding:8px 14px;border:2px solid #264653;border-radius:999px;background:transparent;color:inherit;cursor:pointer}
.kwgo{background:#b84a62;border-color:#b84a62;color:#fff}.kwp .kwm{min-height:1.4em;margin:8px 0 0;font-weight:700}.kwp .kwm.e{color:#d9411e}.kwp .kwm.g{color:#2a7a4b}`;
document.head.appendChild(css);
const cache={};
function pts(d){if(cache[d])return cache[d];const s=document.createElementNS(NS,'svg');s.setAttribute('style','position:absolute;width:0;height:0');const p=document.createElementNS(NS,'path');p.setAttribute('d',d);s.appendChild(p);document.body.appendChild(s);
 let L=0;try{L=p.getTotalLength()}catch(e){}const out=[];for(let i=0;i<24;i++){let q={x:0,y:0};try{q=p.getPointAtLength(L*i/23)}catch(e){}out.push([q.x,q.y])}s.remove();return cache[d]=out}
function resample(a,n){if(a.length<2)return Array(n).fill(a[0]||[0,0]);const seg=[0];for(let i=1;i<a.length;i++)seg.push(seg[i-1]+Math.hypot(a[i][0]-a[i-1][0],a[i][1]-a[i-1][1]));const L=seg[seg.length-1]||1,out=[];let j=1;
 for(let i=0;i<n;i++){const t=L*i/(n-1);while(j<seg.length-1&&seg[j]<t)j++;const f=(t-seg[j-1])/((seg[j]-seg[j-1])||1);out.push([a[j-1][0]+(a[j][0]-a[j-1][0])*f,a[j-1][1]+(a[j][1]-a[j-1][1])*f])}return out}
const md=(a,b)=>a.reduce((s,p,i)=>s+Math.hypot(p[0]-b[i][0],p[1]-b[i][1]),0)/a.length;
function len(a){let s=0;for(let i=1;i<a.length;i++)s+=Math.hypot(a[i][0]-a[i-1][0],a[i][1]-a[i-1][1]);return s}
function mount(host,ch,opt){opt=opt||{};const data=ST()[ch];if(!data){host.innerHTML='<p>No tengo los trazos de este kanji.</p>';return}
 const P=data.p;let k=0,err=0,fails=0,guide=true,cur=null;
 host.innerHTML=`<div class="kwp"><p class="mn">${opt.title||''}Dibuja <b lang="ja">${ch}</b> trazo por trazo, en orden. ${P.length} trazos.</p><div class="kwc"><svg viewBox="0 0 109 109"><g class="gd"><line x1="54.5" y1="0" x2="54.5" y2="109"/><line x1="0" y1="54.5" x2="109" y2="54.5"/></g><g class="gh">${P.map(d=>`<path d="${d}"/>`).join('')}</g><g class="ok"></g><g class="bad"></g><g class="hint"></g></svg><canvas></canvas></div>
 <p class="kwm" aria-live="polite"></p><div class="kwb"><button type="button" data-a="guide">Ocultar guía</button><button type="button" data-a="anim">▶ Ver trazos</button><button type="button" data-a="reset">↺ Empezar de nuevo</button>${opt.next?'<button type="button" data-a="next">Siguiente ›</button>':''}</div></div>`;
 const box=host.querySelector('.kwc'),cv=box.querySelector('canvas'),ctx=cv.getContext('2d'),ok=box.querySelector('.ok'),bad=box.querySelector('.bad'),hint=box.querySelector('.hint'),gh=box.querySelector('.gh'),msg=host.querySelector('.kwm');
 function fit(){const r=box.getBoundingClientRect(),dpr=window.devicePixelRatio||1;cv.width=Math.max(1,r.width*dpr);cv.height=Math.max(1,r.height*dpr);ctx.setTransform(cv.width/109,0,0,cv.height/109,0,0);ctx.lineWidth=4;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#555'}
 fit();
 const say=(t,c)=>{msg.textContent=t;msg.className='kwm '+(c||'')};
 function at(e){const r=box.getBoundingClientRect();return[(e.clientX-r.left)/r.width*109,(e.clientY-r.top)/r.height*109]}
 function showHint(){hint.innerHTML='';if(k<P.length&&fails>=2){const s=pts(P[k])[0];hint.innerHTML=`<circle class="dot" cx="${s[0]}" cy="${s[1]}" r="3.2"/>`}}
 function flash(i){bad.innerHTML=`<path d="${P[i]}"/>`;setTimeout(()=>{bad.innerHTML=''},1100)}
 function judge(u){if(k>=P.length)return;if(len(u)<3&&u.length<3)return;const U=resample(u,24),X=pts(P[k]),R=X.slice().reverse(),df=md(U,X),dr=md(U,R),tol=Math.max(10,len(X)*0.22);
  if(df<=tol){ok.insertAdjacentHTML('beforeend',`<path d="${P[k]}"/>`);k++;fails=0;hint.innerHTML='';
   if(k===P.length){say(err?`¡Terminado! Con ${err} ${err===1?'corrección':'correcciones'}.`:'¡Perfecto! Todo en orden.','g');if(window.AJ)AJ.act();if(opt.onDone)opt.onDone(err)}else say(`Bien. Trazo ${k+1} de ${P.length}.`,'g');return}
  err++;fails++;let w='La forma no calza con el trazo '+(k+1)+'.';
  if(dr<=tol)w=`El trazo ${k+1} va al revés: empieza en el otro extremo.`;
  else{for(let j=k+1;j<P.length;j++){if(md(U,pts(P[j]))<=tol){w=`Ese es el trazo ${j+1}. Ahora toca el ${k+1}.`;break}}}
  say(w+' Mira el trazo correcto en rojo.','e');flash(k);showHint()}
 box.addEventListener('pointerdown',e=>{if(k>=P.length)return;e.preventDefault();box.setPointerCapture(e.pointerId);fit();cur=[at(e)]});
 box.addEventListener('pointermove',e=>{if(!cur)return;e.preventDefault();const p=at(e),l=cur[cur.length-1];if(Math.hypot(p[0]-l[0],p[1]-l[1])<0.8)return;cur.push(p);ctx.clearRect(0,0,109,109);ctx.beginPath();ctx.moveTo(cur[0][0],cur[0][1]);cur.forEach(q=>ctx.lineTo(q[0],q[1]));ctx.stroke()});
 const up=e=>{if(!cur)return;const u=cur;cur=null;ctx.clearRect(0,0,109,109);judge(u)};box.addEventListener('pointerup',up);box.addEventListener('pointercancel',()=>{cur=null;ctx.clearRect(0,0,109,109)});
 host.querySelector('.kwb').addEventListener('click',e=>{const a=e.target.dataset.a;if(!a)return;
  if(a==='guide'){guide=!guide;gh.style.display=guide?'':'none';e.target.textContent=guide?'Ocultar guía':'Mostrar guía'}
  if(a==='reset'){k=0;err=0;fails=0;ok.innerHTML='';hint.innerHTML='';say('')}
  if(a==='anim'){ok.innerHTML='';k=0;fails=0;let i=0;const step=()=>{if(i>=P.length){setTimeout(()=>{ok.innerHTML='';say('Ahora tú: empieza por el trazo 1.')},700);return}ok.insertAdjacentHTML('beforeend',`<path d="${P[i]}" style="stroke:#d9411e"/>`);if(i>0)ok.children[i-1].style.stroke='';i++;setTimeout(step,650)};step()}
  if(a==='next'&&opt.next)opt.next()});
 say('Empieza por el trazo 1.')}
window.KW={mount};
/* botón ✍️ junto a cada animación de trazos (.kanw con .kanb) */
function deco(){document.querySelectorAll('.kanw').forEach(w=>{if(w.dataset.kw)return;const b=w.querySelector('.kanb');if(!b||!b.dataset.k)return;w.dataset.kw=1;
  const x=document.createElement('button');x.type='button';x.className='kwgo';x.textContent='✍️ Practicar escritura';x.dataset.k=b.dataset.k;w.appendChild(x)});
 const mb=document.getElementById('matBody');if(mb&&!mb.querySelector('.kwweek')){const nav=mb.querySelector('.mnav');if(nav){const ks=[...nav.querySelectorAll('[data-go^="k-"]')].map(a=>a.dataset.go.slice(2)).filter(c=>ST()[c]);if(ks.length){const d=document.createElement('div');d.className='kwweek';d.innerHTML=`<button type="button" class="kwgo" data-week="${ks.join('')}">✍️ Practicar la escritura de la semana (${ks.length} kanji)</button><div class="kwwh"></div>`;nav.after(d)}}}}
document.addEventListener('click',e=>{const b=e.target.closest('.kwgo');if(!b)return;e.preventDefault();
 if(b.dataset.week!=null){const ks=[...b.dataset.week],h=b.nextElementSibling;let i=0;const go=()=>{mount(h,ks[i],{title:`Kanji ${i+1} de ${ks.length}. `,next:i<ks.length-1?()=>{i++;go()}:null});};go();return}
 let h=b.parentNode.nextElementSibling;if(!h||!h.classList.contains('kwhost')){h=document.createElement('div');h.className='kwhost';b.parentNode.after(h)}mount(h,b.dataset.k)});
let q=0;new MutationObserver(()=>{if(q)return;q=1;requestAnimationFrame(()=>{q=0;deco()})}).observe(document.documentElement,{childList:true,subtree:true});
if(document.readyState!=='loading')deco();else document.addEventListener('DOMContentLoaded',deco);
})();

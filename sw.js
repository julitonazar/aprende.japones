/* Copia sin conexión: primero la red; si no hay, la copia guardada de lo que ya abriste. */
const C='aj-v1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const OFF={es:['Sin conexión','Esta página todavía no está guardada en este equipo. Las páginas que ya abriste se pueden ver sin conexión. Vuelve cuando tengas internet.','Ir al inicio'],
 en:['Offline','This page is not saved on this device yet. Pages you have already opened can be viewed offline. Come back when you are online.','Go to the home page']};
function offPage(url){const en=/\/en\//.test(url),t=OFF[en?'en':'es'],home=self.registration.scope+(en?'en/':'');
 return new Response('<!doctype html><html lang="'+(en?'en':'es')+'"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+t[0]+'</title><body style="font-family:system-ui,sans-serif;max-width:560px;margin:40px auto;padding:0 16px;line-height:1.5"><h1>📶 '+t[0]+'</h1><p>'+t[1]+'</p><p><a href="'+home+'">'+t[2]+'</a></p></body></html>',{headers:{'Content-Type':'text/html; charset=utf-8'}})}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 const same=u.origin===self.location.origin,font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!same&&!font)return;
 if(same&&!u.pathname.startsWith(new URL(self.registration.scope).pathname))return;
 e.respondWith(fetch(r).then(res=>{if(res&&((res.ok&&(res.type==='basic'||res.type==='cors'))||(font&&(res.ok||res.type==='opaque')))){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp)).catch(()=>{})}return res})
  .catch(()=>caches.open(C).then(c=>c.match(r,{ignoreSearch:true})).then(m=>m||(r.mode==='navigate'?offPage(r.url):Response.error()))))});

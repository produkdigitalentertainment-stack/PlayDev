const C='playdev-shell';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||!(u.origin===location.origin||/^(www|fonts)\.gstatic\.com$|^fonts\.googleapis\.com$/.test(u.hostname)))return;
 e.respondWith(fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const k=x.clone();caches.open(C).then(c=>c.put(r,k))}return x}).catch(()=>caches.match(r,{ignoreSearch:r.mode==='navigate'}).then(x=>x||Response.error())))});

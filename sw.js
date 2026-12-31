const C='playdev-v1';
const INTI=['./','index.html','manifest.json','logo.png','icon-192.png','icon-512.png',
'https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js',
'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js',
'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js',
'https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&display=swap'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.allSettled(INTI.map(u=>c.add(u)))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 const sendiri=u.origin===location.origin,pustaka=u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'||(u.hostname==='www.gstatic.com'&&u.pathname.startsWith('/firebasejs/'));
 if(!sendiri&&!pustaka)return;
 const simpan=x=>{if(x.ok||x.type==='opaque'){const salin=x.clone();caches.open(C).then(c=>c.put(r,salin))}return x};
 if(pustaka)e.respondWith(caches.match(r).then(v=>v||fetch(r).then(simpan)));
 else e.respondWith(fetch(r).then(simpan).catch(()=>caches.match(r,{ignoreSearch:true}).then(v=>v||(r.mode==='navigate'?caches.match('index.html'):Response.error()))))});

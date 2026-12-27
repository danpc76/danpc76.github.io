// La página se pide primero a la red y queda una copia para usar sin señal. Los modelos llevan su versión en la dirección.
const CACHE='valvulas-v1',BASE=['./','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','fonts/figtree.woff2','vis.js?v=f3a57e2e'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(BASE)));self.skipWaiting()});
// Solo borra cachés propias: en este dominio también viven Notes, Voces, Motores e Instrumentos.
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('valvulas-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const guarda=async(r,x)=>{const c=await caches.open(CACHE),u=new URL(r.url);for(const k of await c.keys()){const v=new URL(k.url);if(v.pathname===u.pathname&&v.search!==u.search)await c.delete(k)}await c.put(r,x)};
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(e.request.mode==='navigate'){e.respondWith(Promise.race([fetch(e.request),new Promise((_,no)=>setTimeout(no,4000))]).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(CACHE).then(k=>k.put('./',c)))}return r}).catch(()=>caches.open(CACHE).then(c=>c.match('./')).then(r=>r||fetch(e.request))));return}
 e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request).then(x=>{if(x.ok){const c=x.clone();e.waitUntil(guarda(e.request,c))}return x})))});

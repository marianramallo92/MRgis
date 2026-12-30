// Guarda la última versión (cifrada) para abrir el mapa sin señal
const C='mrgis-1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;const k=u.origin+u.pathname;
 e.respondWith((async()=>{const c=await caches.open(C),dato=/datos-\d+\.bin$/.test(k);if(dato){const h=await c.match(k);if(h)return h}
  try{const r=await fetch(e.request);if(r.ok){await c.put(k,r.clone());if(dato)for(const q of await c.keys())if(/datos-\d+\.bin$/.test(q.url)&&q.url!=k)await c.delete(q)}return r}
  catch(x){const h=await c.match(k);if(h)return h;throw x}})())});

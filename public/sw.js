const C='chortkeh-v2'
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.add('/').then(()=>c.match('/')).then(r=>r.text()).then(h=>c.addAll(h.match(/\/assets\/[^"]+/g)||[]))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return
e.respondWith(fetch(e.request).then(r=>{const x=r.clone();caches.open(C).then(c=>c.put(e.request,x));return r}).catch(()=>caches.match(e.request)))})

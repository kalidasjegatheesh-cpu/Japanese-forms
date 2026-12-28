const C="forms-v2",F=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("forms-")&&n!=C).map(n=>caches.delete(n))))));
// network first, so edits show up; saved copy when offline
self.addEventListener("fetch",e=>{if(e.request.method!="GET")return;
e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{if(r.ok){const x=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,x)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});

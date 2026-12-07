const C="cs-v11",F=["./","./index.html","./manifest.webmanifest","./icon-certus-192.png","./icon-certus-512.png","./icon-certus-maskable-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("cs-")&&x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
 const u=new URL(e.request.url);
 if(/manifest\.webmanifest$|icon-certus/.test(u.pathname)){e.respondWith(fetch(e.request).then(x=>{if(x.ok){const k=x.clone();caches.open(C).then(c=>c.put(e.request,k))}return x}).catch(()=>caches.match(e.request,{ignoreSearch:true})));return}
 e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>{const n=fetch(e.request).then(x=>{if(x.ok)c.put(e.request,x.clone());return x}).catch(()=>r||c.match("./index.html"));return r||n})))});

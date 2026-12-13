const C="moldes-v11",F=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>fetch(u,{cache:"reload"}).then(r=>c.put(u,r)).catch(()=>{})))));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C&&x!="compartido").map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
 if(e.request.method=="POST"&&u.pathname.endsWith("/share")){e.respondWith((async()=>{try{const fd=await e.request.formData(),f=fd.get("modelo");if(f&&f.size){const c=await caches.open("compartido");await c.put(new URL("modelo-compartido",self.registration.scope).href,new Response(f,{headers:{"x-name":f.name||"modelo.stl"}}))}}catch(x){}return Response.redirect(new URL("./?compartido=1",self.registration.scope).href,303)})());return}
 if(e.request.method!="GET")return;const html=u.origin==location.origin&&(u.pathname.endsWith("/")||u.pathname.endsWith("index.html"));
 const keep=n=>{const c=n.clone();caches.open(C).then(x=>x.put(e.request,c));return n};
 e.respondWith(html?fetch(e.request,{cache:"no-store"}).then(keep).catch(()=>caches.match(e.request).then(r=>r||caches.match("index.html"))):caches.match(e.request).then(r=>r||fetch(e.request).then(keep).catch(()=>caches.match("index.html"))))});

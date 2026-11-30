const C='baeun-v11',SHELL=['./','index.html','manifest.webmanifest','appicon2-192.png','appicon2-512.png','appicon2-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  const font=u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';if(u.origin!==location.origin&&!font)return;
  e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(r,{ignoreSearch:!font});
    if(font&&hit)return hit;
    try{const x=await fetch(r,font?{}:{cache:'no-cache'});if(x&&(x.ok||x.type==='opaque'))c.put(r,x.clone());return x}catch(err){if(hit)return hit;throw err}}))});

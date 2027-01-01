const C='trip-f194a513b5',F=['./','manifest.webmanifest','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('trip-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('version.json'))return;
 if(r.mode==='navigate'){const net=fetch(r,{cache:'no-cache'}).then(async x=>{if(!x.ok)throw 0;const c=await caches.open(C);await c.put('./',x.clone());return x});
  e.waitUntil(net.catch(()=>{}));e.respondWith(Promise.race([net,new Promise((_,n)=>setTimeout(n,3500))]).catch(async()=>(await caches.match('./'))||net));return}
 e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
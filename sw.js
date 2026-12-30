// 앱 설치와 인터넷이 끊겼을 때를 위한 것. 늘 새 내용을 먼저 받고, 못 받을 때만 지난번에 본 것을 보여 줌. 직원 화면과 음악은 저장하지 않음
const C='chunghyang-2';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','assets/style.css','assets/site.js','assets/icon.png'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('chunghyang')).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/staff|\.mp3$/.test(u.pathname))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok&&!r.redirected&&r.status===200){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)).catch(()=>{}))}return r}).catch(async x=>{const m=await caches.match(e.request,{ignoreSearch:true})||await caches.match(u.pathname.replace(/\.html$/,''),{ignoreSearch:true})||(e.request.mode==='navigate'?await caches.match('./'):null);if(m)return m;throw x}))});

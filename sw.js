// Keeps the 3D models, sounds and fonts on the device, so the second visit starts at once.
const FILES='na-files-1',APP='na-app-1798474648';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('na-')&&n!==FILES&&n!==APP).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const keep=async(box,req)=>{const c=await caches.open(box),h=await c.match(req);if(h)return h;const r=await fetch(req);if(r.ok&&r.status===200)c.put(req,r.clone());return r;};
// the site can hand out the last version for a moment while it updates; only the right one is kept
const keepApp=async req=>{const c=await caches.open(APP),h=await c.match(req);if(h)return h;let r=await fetch(req),t=await r.clone().text();if(!t.includes('na-build-1798474648')){r=await fetch(req,{cache:'reload'});t=await r.clone().text();}if(r.ok&&t.includes('na-build-1798474648'))c.put(req,r.clone());return r;};
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;const f=u.pathname.split('/').pop();
 if(/^(a_|s_)|\.woff2$/.test(f))e.respondWith(keep(FILES,r));
 else if(/^app\.(js|css)$/.test(f)&&u.searchParams.get('v')==='1798474648')e.respondWith(keepApp(r));
 else if(r.mode==='navigate')e.respondWith(fetch(r).then(x=>{if(x.ok)caches.open(APP).then(c=>c.put('page',x.clone())).catch(()=>{});return x.clone();}).catch(async()=>(await (await caches.open(APP)).match('page'))||Response.error()));});

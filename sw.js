const scope=self.registration.scope, rev='5cc2d9957d9fc5'
const mediaPrefix='anatomy-lab-media:'+scope+':',mediaKey=mediaPrefix+rev
const prefix='anatomy-lab:'+scope+':',key=prefix+rev
const files=['index.html','manifest.webmanifest'].map(url=>new URL(url,scope).href)
self.oninstall=e=>e.waitUntil((async()=>{
  const cache=await caches.open(key)
  await cache.addAll(files.map(url=>new Request(url,{cache:'no-cache'})))
  await self.skipWaiting()
})())
self.onactivate=e=>e.waitUntil((async()=>{
 for(const name of await caches.keys())if((name.startsWith(prefix)&&name!==key)||(name.startsWith(mediaPrefix)&&name!==mediaKey))await caches.delete(name)
 await self.clients.claim()
})())
self.onfetch=e=>{
 if(e.request.method!=='GET')return
 const u=new URL(e.request.url)
 if(u.href===scope+'models.js?v='+rev||u.href===scope+'plates.js?v='+rev){
   e.respondWith(caches.open(mediaKey).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))
   return
 }
 u.search='';u.hash=''
 const entry=u.href===scope?files[0]:u.href
 if(files.includes(entry))e.respondWith(caches.open(key).then(c=>c.match(entry)).then(r=>r||fetch(e.request)))
}

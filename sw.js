const scope = self.registration.scope;
const prefix = 'anatomy-lab:' + scope + ':';
const version = prefix + '367cb1b5d49c80a5';
const files = ['index.html','manifest.webmanifest','icon192.png','icon512.png'].map(f => new URL(f,scope).href);
self.addEventListener('install', event => event.waitUntil((async()=>{
 const cache=await caches.open(version);
 await cache.addAll(files.map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);
 url.search='';url.hash='';
 const key=url.href===scope?files[0]:url.href;
 if(!files.includes(key))return;
 event.respondWith(caches.open(version).then(cache=>cache.match(key)).then(hit=>hit||fetch(event.request)));
});

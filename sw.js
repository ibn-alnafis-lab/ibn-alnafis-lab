const CACHE = 'ibn-alnafis-smart-v4-emerald';
const SCOPE = new URL(self.registration.scope);
const HOME = new URL('index.html', SCOPE).href;
const PUBLIC = new Set(['index.html','manifest.webmanifest','icon.svg','icon-180.png','icon-192.png','icon-512.png','icon-maskable.png'].map(x=>new URL(x,SCOPE).href));
function safe(response){return response.ok && response.type==='basic' && !response.redirected && !/\b(no-store|private)\b/i.test(response.headers.get('Cache-Control')||'');}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const response=await fetch(HOME,{cache:'reload'});
 if(!safe(response))throw Error('Offline page unavailable');
 await (await caches.open(CACHE)).put(HOME,response);
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key!==CACHE && key.startsWith('ibn-alnafis-'))await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const r=event.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==SCOPE.origin||u.search||r.headers.has('Authorization')||r.headers.has('Range'))return;
 const homeNav=r.mode==='navigate'&&(u.href===SCOPE.href||u.href===HOME);
 if(!homeNav && !PUBLIC.has(u.href))return;
 if(r.mode==='navigate'&&!homeNav)return;
 event.respondWith((async()=>{
 const cache=await caches.open(CACHE),key=homeNav?HOME:u.href;
 try{const response=await fetch(r,{cache:'no-cache'});if(safe(response)){try{await cache.put(key,response.clone());}catch(e){}}return homeNav ? await stamp(response) : response;}
 catch(e){const saved=await cache.match(key);return saved ? (homeNav ? await stamp(saved) : saved) : Response.error();}
 })());
});

async function stamp(response){
 if(!response.ok || !/text\/html/i.test(response.headers.get('Content-Type')||''))return response;
 const html=await response.clone().text();
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(html));
 const hash=Array.from(new Uint8Array(bytes)).map(x=>x.toString(16).padStart(2,'0')).join('');
 const headers=new Headers(response.headers);for(const k of ['content-length','content-encoding','etag'])headers.delete(k);
 return new Response(html.replace(/<head(?:\s[^>]*)?>/i,m=>m+'<meta name="lab-source-hash" content="'+hash+'">'),{status:response.status,headers});
}

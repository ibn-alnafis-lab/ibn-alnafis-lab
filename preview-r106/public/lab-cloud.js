(()=>{const URL="https://huzfolbwwvsulgjvatcx.supabase.co", KEY="sb_publishable_yd7mM16RZBsmp6V7qANNig_Plun5nRW", IDS={"lab_tests": "b2f52f54-2e06-58f1-9b8f-ba60006213df", "lab_packages": "91b064c8-d5b8-5c98-bac6-2b58efe759f5", "lab_offers": "4cb74390-1470-542e-bef2-245dbd19c9b9"};
const cache='lab-cloud-v1';
function read(){try{return JSON.parse(localStorage.getItem(cache)||'{}')||{}}catch{return {}}}
window.labCloud=read();
let interacted=false, busy=false;
for(const event of ['pointerdown','keydown','input','touchstart']) document.addEventListener(event,()=>{interacted=true},{capture:true,passive:true});
function valid(t,v){if(t==='lab_offers')return !!v&&typeof v.enabled==='boolean'&&Array.isArray(v.items)&&v.items.every(x=>x&&Number.isSafeInteger(x.id)&&Number.isSafeInteger(x.price)&&x.price>=0);return Array.isArray(v)&&v.length>0&&v.every(x=>x&&Number.isSafeInteger(x.id)&&(t==='lab_tests'?typeof x.ar==='string'&&typeof x.en==='string'&&Number.isSafeInteger(x.price)&&x.price>=0:typeof x.title==='string'&&typeof x.price==='string'&&Array.isArray(x.items)));}
async function sync(){if(busy)return;busy=true;try{
 const entries=await Promise.all(Object.keys(IDS).map(async t=>{const r=await fetch(URL+'/rest/v1/'+t+'?id=eq.'+IDS[t]+'&published=eq.true&select=data',{headers:{apikey:KEY},cache:'no-store',signal:AbortSignal.timeout(12000)});if(!r.ok)throw Error('HTTP '+r.status);const rows=await r.json();const v=rows[0]?.data;if(!valid(t,v))throw Error('Invalid '+t);return [t,v]}));
 const next=Object.fromEntries(entries), serialized=JSON.stringify(next);localStorage.setItem(cache,serialized);
 if(JSON.stringify(window.labCloud)!==serialized&&!interacted&&document.visibilityState==='visible'){location.reload();}
 }catch(e){console.warn('Lab cloud sync:',e.message)}finally{busy=false}}
sync();document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')sync()});window.addEventListener('online',sync);
})();

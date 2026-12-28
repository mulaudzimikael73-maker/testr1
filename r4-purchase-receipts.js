/* Additive local outbox for confirmed shop purchases; never changes wallet or inventory. */
(()=>{
'use strict';
const KEY='lizzy:r4:shop-receipts',TOKEN='lizzy_ge_device_r3';
let busy=false;
function load(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch{return []}}
function save(rows){localStorage.setItem(KEY,JSON.stringify(rows));window.dispatchEvent(new Event('r5ReceiptStatus'))}
async function flush(){
 if(busy||!localStorage.getItem(TOKEN)||!window.LIZZY_TELEGRAM_WORKER_URL)return;
 busy=true;
 try{
  for(const x of load()){
   if(x.synced)continue;
   const res=await fetch(window.LIZZY_TELEGRAM_WORKER_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'shop_receipt_put',deviceToken:localStorage.getItem(TOKEN),receipt:x}),cache:'no-store',signal:typeof AbortSignal.timeout==='function'?AbortSignal.timeout(20000):undefined});
   const d=await res.json();if(!res.ok||!d.stored)break;
   const latest=load(),row=latest.find(r=>r.id===x.id);if(row){row.synced=true;row.telegram=d.telegram||row.telegram||'';save(latest)}
  }
 }catch(e){console.warn('Purchase receipt will retry:',e.message)}finally{busy=false}
}
function record({title,price,balance,kind,status='recorded',id}){
 const n=Number(price);if(!title||!Number.isFinite(n)||n<0)return false;
 try{const rows=load(),receipt={id:id||crypto.randomUUID(),title,price:n,balance,kind,status,at:Date.now()};
 if(!rows.some(r=>r.id===receipt.id)){rows.push(receipt);save(rows)}
 flush();return true;
 }catch(e){console.warn('Could not store purchase receipt:',e.message);return false}
}
window.LizzyR4Receipts={record,flush,status:()=>({pending:load().filter(x=>!x.synced).length,connected:!!localStorage.getItem(TOKEN)})};
window.addEventListener('online',flush);window.addEventListener('focus',flush);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)flush()});
setInterval(()=>{if(!document.hidden)flush()},15000);flush();
})();

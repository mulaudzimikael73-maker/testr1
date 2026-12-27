/* LizzyOS claimable Telegram deposits — device wallets stay separate */
(()=>{"use strict";
const WALLET_KEY="lizzyMickyBucsV1",APPLIED_KEY="lizzyTelegramDepositsAppliedV2";
const WORKER=window.LIZZY_TELEGRAM_WORKER_URL||"https://mickyhq-test.mulaudzimikael73.workers.dev/";
const wallet=()=>Math.max(0,Math.floor(Number(localStorage.getItem(WALLET_KEY))||0));
const setWallet=n=>{n=Math.max(0,Math.floor(Number(n)||0));localStorage.setItem(WALLET_KEY,String(n));window.dispatchEvent(new CustomEvent("mickyBucsBalanceChanged",{detail:{balance:n,source:"telegram_claim"}}));window.dispatchEvent(new Event("lizzyStoreRefresh"));return n};
const GE_DEVICE_KEY="lizzyGirlfriendEraBankDeviceV1";
const geToken=()=>localStorage.getItem("lizzy_ge_device_r3")||"";
const geDevice=()=>{let id=localStorage.getItem(GE_DEVICE_KEY);if(!id){id=crypto.randomUUID?.()||"ge_"+Date.now()+"_"+Math.random().toString(36).slice(2);localStorage.setItem(GE_DEVICE_KEY,id)}return id};
const applied=()=>{try{let x=JSON.parse(localStorage.getItem(APPLIED_KEY)||"[]");return Array.isArray(x)?x:[]}catch{return[]}};
const saveApplied=x=>localStorage.setItem(APPLIED_KEY,JSON.stringify([...new Set(x)].slice(-500)));
async function post(body){const r=await fetch(WORKER,{method:"POST",headers:{"Content-Type":"text/plain;charset=UTF-8"},body:JSON.stringify(body)});const d=await r.json();return d}
async function pending(){const r=await fetch(WORKER+"?pendingMickyDeposits=1",{cache:"no-store"});const d=await r.json();const old=d?.success&&Array.isArray(d.deposits)?d.deposits:[];if(!geToken())return old;try{const u=new URL(WORKER);u.pathname=u.pathname.replace(/\/$/,"")+"/girlfriend-era";const res=await fetch(u,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"bank_pending",deviceToken:geToken(),device:geDevice()})});const ge=await res.json();return [...old,...(ge.success&&Array.isArray(ge.deposits)?ge.deposits:[])]}catch{return old}}
function ensureUI(){if(document.getElementById("telegramDepositTray"))return;const e=document.createElement("div");e.id="telegramDepositTray";e.style.cssText="position:fixed;right:18px;bottom:78px;z-index:99999;max-width:340px;font-family:inherit";document.body.appendChild(e)}
async function render(){
 ensureUI();const tray=document.getElementById("telegramDepositTray");
 try{const items=await pending();if(!items.length){tray.innerHTML="";return}
tray.innerHTML=items.map(d=>`<div style="background:#050505;color:#b968ff;border:2px solid #8f35e8;border-radius:18px;padding:14px 16px;margin-top:10px;box-shadow:0 10px 30px rgba(143,53,232,.30),0 0 18px rgba(185,104,255,.18)"><div style="font-weight:900;font-size:16px;color:#c77dff">💰 Incoming Micky Bank Deposit</div><div style="margin:6px 0 10px;color:#b968ff">Mikael deposited <b style="color:#d7a6ff">${Math.floor(Number(d.amount)||0)} MB</b></div>${d.note?`<div style="margin:0 0 12px;padding:8px 10px;background:rgba(155,77,255,.12);border-radius:10px;font-style:italic;color:#e4c9ff">"${String(d.note).replace(/</g,"&lt;")}"</div>`:""}<button data-claim-mb="${d.id}" style="border:2px solid #9b4dff;border-radius:12px;padding:9px 14px;font-weight:900;cursor:pointer;background:#080808;color:#c77dff;box-shadow:0 0 12px rgba(155,77,255,.20)">Claim Deposit</button></div>`).join("");
 tray.querySelectorAll("[data-claim-mb]").forEach(b=>b.onclick=()=>claim(b.dataset.claimMb,b));
 }catch(e){console.warn("Pending deposits failed",e)}
}
async function claimEra(id,button){
 const perform=async()=>{const receiptKey="lizzyEraBankReceipt:"+id,device=geDevice();let receipt;
 try{receipt=JSON.parse(localStorage.getItem(receiptKey)||"null")}catch{}
 if(applied().includes(id)){
   await post({type:"micky_bank_claim_confirm",id,device,geDeviceToken:geToken(),walletAfter:receipt?.after??wallet()});await render();return;
 }
 const res=await post({type:"micky_bank_claim_one",id,device,geDeviceToken:geToken(),walletBefore:wallet()});
 if(!res?.success)throw Error(res?.error||"Already claimed on another device.");
 if(!receipt){receipt={before:wallet(),after:wallet()+Number(res.amount||0)};localStorage.setItem(receiptKey,JSON.stringify(receipt))}
 if(wallet()===receipt.before)setWallet(receipt.after);
 else if(wallet()!==receipt.after)throw Error("Wallet changed during recovery. Please check with Micky HQ.");
 saveApplied([...applied(),id]);
 await post({type:"micky_bank_claim_confirm",id,device,geDeviceToken:geToken(),walletAfter:receipt.after});
 button.textContent="Claimed +"+res.amount+" MB ✓";await render();
 };
 if(navigator.locks?.request)return navigator.locks.request("lizzy-ge-bank",perform);
 return perform();
}
async function claim(id,button){
 button.disabled=true;button.textContent="Claiming…";
 try{
  if(id.startsWith("ge_gift_")){await claimEra(id,button);return;}
  const seen=applied();if(seen.includes(id)){await render();return}
  const res=await post({type:"micky_bank_claim_one",id,walletBefore:wallet()});
  if(!res?.success){button.textContent=res?.alreadyClaimed?"Already claimed":"Try Again";setTimeout(render,1000);return}
  saveApplied([...seen,id]);const after=setWallet(wallet()+Number(res.amount||0));
  await post({type:"micky_bank_claim_confirm",id,walletAfter:after});
  button.textContent=`Claimed +${res.amount} MB ✓`;setTimeout(render,1200);
 }catch(e){console.warn(e);button.disabled=false;button.textContent="Try Claim Again"}
}
window.renderPendingMickyDeposits=render;
window.addEventListener("load",()=>setTimeout(render,1200));window.addEventListener("focus",render);
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")render()});setInterval(render,60000);
})();

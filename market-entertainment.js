(()=>{
"use strict";
const core=window.LizzyInternetCore;if(!core)return;
const $=id=>document.getElementById(id),esc=s=>String(s??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
const WORKER=(core.worker||window.LIZZY_TELEGRAM_WORKER_URL||"https://mickyhq-test.mulaudzimikael73.workers.dev/").trim();
const MARKET_KEY="lizzyFictionalStockMarketV1",ENT_KEY="lizzyEntertainmentTicketsV1";
const MARKET_TICK_MS=30*60*1000;
const STOCKS=[
 {ticker:"CEH",name:"Chocolate Emergency Holdings",industry:"Emergency Confectionery",price:42,vol:.055,logo:"chocolate-emergency.webp",desc:"Sweet solutions for situations that probably did not require a holding company."},
 {ticker:"BOM",name:"Bank of Micky Financial Group",industry:"Definitely Regulated Finance",price:118,vol:.022,logo:"bank-of-micky.webp",desc:"Private banking, public confidence and paperwork of uncertain regulatory origin."},
 {ticker:"GOBS",name:"The Daily Gobshite Media",industry:"Media",price:36,vol:.065,logo:"daily-gobshite.webp",desc:"Exclusive LizzyOS headlines, breaking nonsense and journalism with dramatic fonts."},
 {ticker:"EVLY",name:"Eventually Airways",industry:"Aviation",price:73,vol:.07,logo:"eventually-airways.webp",desc:"Somewhere soon-ish. Arrival remains an aspirational target."},
 {ticker:"POTA",name:"Potato Industries International",industry:"Agriculture & Consulting",price:29,vol:.048,logo:"potato-industries.webp",desc:"Feeding a brighter tomorrow one suspiciously executive potato at a time."},
 {ticker:"PAIR",name:"Premium Air Ltd",industry:"Luxury Atmosphere",price:64,vol:.045,logo:"premium-air.webp",desc:"Higher standards. Smoother landings. Air now available in premium."},
 {ticker:"PAPR",name:"Micky’s Executive Paperclips",industry:"Corporate Stationery",price:18,vol:.08,logo:"executive-paperclips.webp",desc:"Holding big ideas together with leadership-grade paperclips."},
 {ticker:"BTW",name:"Bluetooth Water Co.",industry:"Connected Hydration",price:52,vol:.075,logo:"bluetooth-water.webp",desc:"Stay connected. Stay hydrated. Pairing code may be required."},
 {ticker:"TFF",name:"Tax Fraud Flakes Foods",industry:"Breakfast",price:47,vol:.09,logo:"tax-fraud-flakes.webp",desc:"They’re gr-r-risky good. Compliance department currently at breakfast."},
 {ticker:"NAPS",name:"Department of Naps PLC",industry:"Rest & Productivity Avoidance",price:34,vol:.035,logo:"department-of-naps.webp",desc:"Resting today. Building a better tomorrow, eventually."},
 {ticker:"RDFL",name:"RedFlagr Technologies",industry:"Dating Technology",price:81,vol:.095,logo:"redflagr.webp",desc:"Detect. Alert. Question everything. Especially the bio."},
 {ticker:"QDBV",name:"Questionable Decisions Beverages",industry:"Beverages",price:58,vol:.085,logo:"questionable-decisions.webp",desc:"Bad choices taste better when properly carbonated."},
 {ticker:"ICE",name:"Micky Premium Ice Cubes",industry:"Luxury Cooling",price:25,vol:.04,logo:"micky-premium-ice.webp",desc:"A higher class of cold for glasses that demand status."},
 {ticker:"CHIP",name:"One Chip Delivery Group",industry:"Logistics",price:31,vol:.08,logo:"one-chip-delivery.webp",desc:"Late night. Every night. Exactly one chip per delivery."},
 {ticker:"BAG",name:"Invisible Handbag Holdings",industry:"Luxury Fashion",price:92,vol:.075,logo:"invisible-handbag.webp",desc:"Always in style. Never in sight. Inventory audits are difficult."},
 {ticker:"LOAD",name:"Eau de Loadshedding Fragrance House",industry:"Fragrance",price:76,vol:.06,logo:"eau-de-loadshedding.webp",desc:"The scent of uncertainty, with warm notes of candlelight."},
 {ticker:"NITE",name:"Indoor Night Sunglasses Inc.",industry:"Eyewear",price:43,vol:.065,logo:"indoor-night-sunglasses.webp",desc:"Because bright ideas can hurt, particularly indoors at midnight."},
 {ticker:"ROCK",name:"Luxury Rock Corporation",industry:"Luxury Assets",price:109,vol:.05,logo:"luxury-rock.webp",desc:"Ordinary rocks. Extraordinary value. Comes with a velvet explanation."},
 {ticker:"TUES",name:"Tuesday Global",industry:"Weekday Management",price:67,vol:.045,logo:"tuesday-global.webp",desc:"Plans today. Possibilities tomorrow. Wednesday not included."},
 {ticker:"SCIG",name:"Suspiciously Cheap Insurance Group",industry:"Insurance",price:55,vol:.11,logo:"suspiciously-cheap-insurance.webp",desc:"Cover for whatever happens. Or does not. Terms remain suspicious."},
 {ticker:"FASH",name:"Fashionista Designer Shoes Group",industry:"Fashion",price:126,vol:.06,logo:"fashionista-designer-shoes.webp",desc:"Walk ahead always, preferably in shoes that look expensive."}
];
const COMPANY_NEWS=[
 ["CEH","Chocolate Emergency discovers a second chocolate. Analysts call this vertical integration.",1],
 ["POTA","Potato Industries CEO accidentally becomes a carrot ambassador.",-1],
 ["EVLY","Eventually Airways flight arrives on time. Investors remain deeply suspicious.",1],
 ["PAIR","Premium Air Ltd announces Air Pro Max with 14% more atmosphere.",1],
 ["PAPR","Executive Paperclips wins a government contract for seven paperclips.",1],
 ["RDFL","RedFlagr user base jumps after a catastrophically successful dating weekend.",1],
 ["TFF","Tax Fraud Flakes announces a new compliance-flavoured cereal. Nobody asks questions.",-1],
 ["NAPS","Department of Naps delays its earnings call because everyone is asleep.",-1],
 ["ROCK","Luxury Rock Corporation unveils a rock with slightly more sparkle.",1],
 ["TUES","Tuesday Global confirms Tuesday will return next week. Markets rally.",1],
 ["SCIG","Suspiciously Cheap Insurance says claims remain ‘more of a suggestion.’",-1],
 ["FASH","Fashionista launches a shoe so elegant it refuses to touch ordinary flooring.",1]
];
const MARKET_EVENT_NEWS={
 crash:[
  "MARKET CRASH: Investors panic after someone whispers ‘sell’ near the Wi-Fi router.",
  "BREAKING: Micky Stock Exchange falls sharply. Analysts recommend chocolate and absolutely no eye contact.",
  "Markets tumble after confidence leaves the building without signing out.",
  "Financial emergency declared as graphs discover they can point down.",
  "The market has entered freefall. Bank of Micky insists this is ‘character building.’",
  "Trading floor update: everyone is calm, except everyone.",
  "Stocks plunge after the economy receives a suspiciously dramatic group-chat message.",
  "Market crash confirmed. Department of Naps advises sleeping through it."
 ],
 rally:[
  "MARKET RALLY: Investors discover optimism and immediately overuse it.",
  "Stocks surge after someone says ‘to the moon’ with unreasonable confidence.",
  "Micky Stock Exchange turns green. Financial experts take full credit despite doing nothing.",
  "Markets rally strongly after Chocolate Emergency announces morale remains delicious.",
  "Investor confidence returns from lunch and chooses violence — upward violence.",
  "Breaking: nearly everything is up. Analysts pretend this was obvious all along.",
  "Stocks climb as Tuesday Global confirms there will, in fact, be another Tuesday.",
  "Bull market energy detected. Premium Air is now 37% more confident than normal."
 ],
 recover:[
  "MARKET RECOVERY: Prices crawl back up and investors suddenly remember their long-term strategy.",
  "Stocks recover after everyone agrees to stop refreshing the portfolio every nine seconds.",
  "The market is healing. Bank of Micky has removed the emergency biscuit tray.",
  "Recovery underway as investors quietly delete yesterday’s panicked messages.",
  "Markets rebound. Analysts describe the strategy as ‘apparently just waiting.’",
  "Confidence returns cautiously, wearing a helmet and carrying paperwork.",
  "Stocks begin recovering after Department of Naps wakes up and checks the charts.",
  "The market has stopped screaming and is now speaking in a firm indoor voice."
 ],
 pump:[
  "Sudden surge detected. Investors insist they definitely knew this would happen.",
  "Shares jump after one extremely confident person says ‘trust me.’",
  "Price rockets higher. Fundamentals have requested not to be involved."
 ],
 drop:[
  "Shares slide after investors collectively develop second thoughts.",
  "Price falls sharply. Management says the graph is simply exploring the lower half of the screen.",
  "Investors retreat after a meeting that could absolutely have been an email."
 ]
};
function randomMarketHeadline(action,scope,ticker){
 const pool=MARKET_EVENT_NEWS[action]||[];
 if(!pool.length)return null;
 let headline=pool[Math.floor(Math.random()*pool.length)];
 if(scope!=="market"&&ticker){const st=STOCKS.find(x=>x.ticker===ticker);if(st)headline=`${st.name}: ${headline}`}
 return headline;
}
function marketEventSentiment(action){
 return action==="crash"?"catastrophic":action==="rally"?"ridiculously positive":action==="recover"||action==="pump"?"positive":action==="drop"?"negative":"neutral";
}
function read(key,fallback){try{const x=localStorage.getItem(key);return x==null?fallback:JSON.parse(x)}catch{return fallback}}
function write(key,v){localStorage.setItem(key,JSON.stringify(v))}
const round=n=>Math.round(Number(n||0)*100)/100,fmt=n=>round(n).toFixed(2).replace(/\.00$/,"")+" MB";
function marketState(){
 let s=read(MARKET_KEY,null); if(!s||typeof s!=="object")s={};
 s.prices=s.prices||{};s.history=s.history||{};s.holdings=s.holdings||{};s.news=Array.isArray(s.news)?s.news:[];s.frozen=s.frozen||{};s.trends=s.trends||{};s.mode=s.mode||"normal";
 for(const st of STOCKS){if(!Number.isFinite(Number(s.prices[st.ticker])))s.prices[st.ticker]=st.price;if(!Array.isArray(s.history[st.ticker]))s.history[st.ticker]=[{t:Date.now(),p:s.prices[st.ticker]}]}
 s.lastTick=Number(s.lastTick)||Date.now();return s;
}
function saveMarket(s){write(MARKET_KEY,s)}
function modeBias(mode){return mode==="rally"?.012:mode==="correction"?-.008:mode==="crash"?-.03:mode==="bubble"?.025:0}
function marketTick(force=false){
 const s=marketState(),now=Date.now();let steps=force?1:Math.floor((now-s.lastTick)/MARKET_TICK_MS);if(steps<=0)return s;steps=Math.min(steps,48);
 for(let z=0;z<steps;z++)for(const st of STOCKS){if(s.frozen[st.ticker])continue;const trend=s.trends[st.ticker];const trendBias=trend&&trend.remaining>0?Number(trend.perTick||0):0;const shock=(Math.random()-.5)*2*st.vol;const drift=modeBias(s.mode)+(.0015*(Math.random()-.45))+trendBias;let p=Math.max(1,round(s.prices[st.ticker]*(1+shock+drift)));s.prices[st.ticker]=p;const h=s.history[st.ticker];h.push({t:now-(steps-z-1)*MARKET_TICK_MS,p});if(h.length>72)h.splice(0,h.length-72);if(trend&&trend.remaining>0){trend.remaining--;if(trend.remaining<=0)delete s.trends[st.ticker]}}
 s.lastTick=now;
 if(Math.random()<.22){const [ticker,headline,dir]=COMPANY_NEWS[Math.floor(Math.random()*COMPANY_NEWS.length)],st=STOCKS.find(x=>x.ticker===ticker);if(st&&!s.frozen[ticker]){const pct=(.025+Math.random()*.055)*dir;s.prices[ticker]=Math.max(1,round(s.prices[ticker]*(1+pct)));s.history[ticker].push({t:now,p:s.prices[ticker]});s.news.unshift({id:"n"+now,t:now,ticker,headline,sentiment:dir>0?"positive":"negative"});s.news=s.news.slice(0,15)}}
 saveMarket(s);return s;
}
function sparkline(points){const ps=(points||[]).slice(-24);if(ps.length<2)return"";const vals=ps.map(x=>Number(x.p)||0),min=Math.min(...vals),max=Math.max(...vals),span=max-min||1;const xy=vals.map((v,i)=>`${(i/(vals.length-1)*100).toFixed(1)},${(34-(v-min)/span*30).toFixed(1)}`).join(" ");const up=vals.at(-1)>=vals[0];return `<svg class="marketSpark" viewBox="0 0 100 36" preserveAspectRatio="none"><polyline class="${up?"up":"down"}" points="${xy}"/></svg>`}
function stockChange(s,ticker){const h=s.history[ticker]||[],a=h[Math.max(0,h.length-2)]?.p||s.prices[ticker],b=s.prices[ticker];return a?((b-a)/a*100):0}
function holdingValue(s,ticker){const h=s.holdings[ticker];return h?round(h.shares*s.prices[ticker]):0}
function totalPortfolio(s){return round(Object.keys(s.holdings).reduce((n,t)=>n+holdingValue(s,t),0))}
function totalCost(s){return round(Object.values(s.holdings).reduce((n,h)=>n+(Number(h.shares)||0)*(Number(h.avg)||0),0))}
function market(){
 const s=marketTick(),portfolio=totalPortfolio(s),cash=core.bankSpendable(),cost=totalCost(s),portfolioPL=round(portfolio-cost);core.setAddress("https://mickystockexchange.lizzy");
 const cards=STOCKS.map(st=>{const p=s.prices[st.ticker],chg=stockChange(s,st.ticker),h=s.holdings[st.ticker]||{shares:0,avg:0},value=holdingValue(s,st.ticker),invested=round(h.shares*h.avg),pnl=round(value-invested),pnlPct=invested?round(pnl/invested*100):0,trend=s.trends[st.ticker];return `<article class="stockCard"><div class="stockHead"><img src="assets/market/logos/${st.logo}" alt="${esc(st.name)} logo"><div><b>${esc(st.name)}</b><span>${st.ticker} · ${esc(st.industry)}</span></div><strong>${fmt(p)}</strong></div>${sparkline(s.history[st.ticker])}<div class="stockMeta"><span class="${chg>=0?"gain":"loss"}">${chg>=0?"▲":"▼"} ${Math.abs(chg).toFixed(2)}%</span><span>${h.shares?`${h.shares} shares · ${fmt(value)}`:"No shares owned"}</span></div>${h.shares?`<div class="holdingStats"><span>Avg buy <b>${fmt(h.avg)}</b></span><span>P/L <b class="${pnl>=0?"gain":"loss"}">${pnl>=0?"+":""}${fmt(pnl)} (${pnlPct>=0?"+":""}${pnlPct.toFixed(1)}%)</b></span></div>`:""}${trend?`<div class="stockTrend">${trend.perTick>=0?"↗":"↘"} HQ trend active · ${trend.remaining} market ticks remaining</div>`:""}<p>${esc(st.desc)}</p><div class="stockTrade"><input type="number" min="1" step="1" value="1" data-stock-qty="${st.ticker}" aria-label="Shares"><button data-market-buy="${st.ticker}">Buy</button><button data-market-sell="${st.ticker}" ${h.shares?"":"disabled"}>Sell</button></div></article>`}).join("");
 const sentIcon=n=>n.sentiment==="catastrophic"?"💥":n.sentiment==="ridiculously positive"?"🚀":n.sentiment==="positive"?"📈":n.sentiment==="negative"?"📉":"📰";
 const news=s.news.slice(0,5).map(n=>`<div class="marketNewsItem ${esc(n.sentiment||"neutral")}"><b>${sentIcon(n)} ${esc(n.ticker)}</b><span>${esc(n.headline)}</span></div>`).join("")||'<div class="marketEmpty">No ridiculous market news yet.</div>';
 $("browserPage").innerHTML=`<div class="marketSite"><header class="marketHero"><div><small>100% FICTIONAL • FAKE MONEY</small><h1>Micky Stock Exchange</h1><p>Invest MB in extremely questionable companies.</p></div><div class="marketTotals"><span>Spendable cash <b>${fmt(cash)}</b></span><span>Portfolio <b>${fmt(portfolio)}</b></span><span>Portfolio P/L <b class="${portfolioPL>=0?"gain":"loss"}">${portfolioPL>=0?"+":""}${fmt(portfolioPL)}</b></span></div></header><div class="marketTicker">${STOCKS.slice(0,8).map(st=>`<span>${st.ticker} <b>${fmt(s.prices[st.ticker])}</b></span>`).join("")}</div><div id="p3MarketStatus"></div><section class="marketNews"><h3>Market News</h3>${news}</section><div class="stockGrid">${cards}</div></div>`;
 window.LizzyPart3?.mountMarket?.();
 }
function buyStock(ticker){const s=marketTick(),st=STOCKS.find(x=>x.ticker===ticker),q=Math.max(1,Math.floor(Number(document.querySelector(`[data-stock-qty="${CSS.escape(ticker)}"]`)?.value)||1));if(!st)return;const price=s.prices[ticker],cost=round(q*price);if(!core.bankSpend(cost,`Bought ${q} ${ticker} share${q===1?"":"s"}`,"stock-buy")){alert(`Not enough MB. You need ${fmt(cost)}.`);return}const h=s.holdings[ticker]||{shares:0,avg:0},newShares=h.shares+q;h.avg=round(((h.avg*h.shares)+(price*q))/newShares);h.shares=newShares;s.holdings[ticker]=h;saveMarket(s);market();pushSnapshot();
 try{window.LizzyPart3?.queueStockPurchase?.({ticker,company:st.name,quantity:q,unitPrice:price,total:cost,companyShares:newShares,totalShares:Object.values(s.holdings).reduce((a,h)=>a+(Number(h.shares)||0),0),portfolioValue:totalPortfolio(s),walletRemaining:core.bankSpendable()});}catch(e){console.warn('Stock notification receipt delayed:',e);}
}
function sellStock(ticker){const s=marketTick(),st=STOCKS.find(x=>x.ticker===ticker),q=Math.max(1,Math.floor(Number(document.querySelector(`[data-stock-qty="${CSS.escape(ticker)}"]`)?.value)||1));if(!st)return;const h=s.holdings[ticker]||{shares:0,avg:0};if(h.shares<q){alert(`You only own ${h.shares} ${ticker} share${h.shares===1?"":"s"}.`);return}const proceeds=round(q*s.prices[ticker]);h.shares-=q;if(!h.shares)delete s.holdings[ticker];else s.holdings[ticker]=h;core.bankCredit(proceeds,`Sold ${q} ${ticker} share${q===1?"":"s"}`,"stock-sell");saveMarket(s);market();pushSnapshot();}

const ENT_ITEMS={
 theatre:{type:"theatre",icon:"🎭",name:"Theatre Show",title:"Micky's Theatre Night",media:"video",tiers:[["Front Section",180],["Middle Section",130],["Back Section",95]],desc:"An exclusive acting/theatre performance from Mikael."},
 opera:{type:"opera",icon:"🎼",name:"The Opera",title:"Micky at the Opera",media:"video",tiers:[["Front Section",195],["Middle Section",145],["Back Section",100]],desc:"A dramatic vocal performance worthy of an unnecessarily fancy curtain."},
 live:{type:"live",icon:"🎤",name:"Live Show",title:"Micky Live",media:"audio_or_video",tiers:[["Front Section",170],["Middle Section",120],["Back Section",90]],desc:"Singing, dancing, music and whatever happens on stage."},
 song:{type:"song",icon:"🎧",name:"Exclusive Song",title:"Micky Exclusive Session",media:"audio",tiers:[["Standard Access",95],["Premium Access",130],["Deluxe Access",150]],desc:"An audio-only exclusive: singing, an instrument, or a private recording."}
};
function entState(){const s=read(ENT_KEY,{purchases:[]});s.purchases=Array.isArray(s.purchases)?s.purchases:[];return s}
function saveEnt(s){write(ENT_KEY,s)}
const MediaDB=(()=>{let dbp;function db(){if(dbp)return dbp;dbp=new Promise((res,rej)=>{const r=indexedDB.open("lizzy-entertainment-test",1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains("media"))r.result.createObjectStore("media")};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});return dbp}return{async put(id,v){const d=await db();return new Promise((res,rej)=>{const t=d.transaction("media","readwrite");t.objectStore("media").put(v,id);t.oncomplete=()=>res();t.onerror=()=>rej(t.error)})},async get(id){const d=await db();return new Promise((res,rej)=>{const t=d.transaction("media","readonly"),r=t.objectStore("media").get(id);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}}})();
function entertainment(){core.setAddress("https://mickyentertainment.lizzy");const s=entState(),cash=core.bankSpendable();const shop=Object.values(ENT_ITEMS).map(it=>`<article class="entCard"><div class="entIcon">${it.icon}</div><h3>${esc(it.name)}</h3><b>${esc(it.title)}</b><p>${esc(it.desc)}</p><div class="ticketTiers">${it.tiers.map(([name,price])=>`<button data-ent-buy="${it.type}" data-ent-tier="${esc(name)}" data-ent-price="${price}"><span>${esc(name)}</span><b>${price} MB</b></button>`).join("")}</div></article>`).join("");const lib=s.purchases.slice().reverse().map(p=>{const it=ENT_ITEMS[p.type]||{};return `<article class="libraryItem"><div class="entIcon">${it.icon||"🎟️"}</div><div><b>${esc(p.title)}</b><span>${esc(p.tier)} · ${fmt(p.price)} · ${new Date(p.boughtAt).toLocaleDateString("en-ZA")}</span><small>${p.status==="ready"?"✅ Ready to enjoy":"⏳ Purchased — waiting for Mikael to upload your content"}</small></div>${p.status==="ready"?`<button data-ent-play="${esc(p.id)}">${p.mediaType==="audio"?"Listen":"Watch"}</button>`:""}</article>`}).join("")||'<div class="marketEmpty">Your Entertainment folder is empty. Buy a ticket or exclusive song above.</div>';
 $("browserPage").innerHTML=`<div class="entSite"><header class="entHero"><div><small>THE INTERNET • ENTERTAINMENT</small><h1>Micky Entertainment</h1><p>Buy access now. Once Mikael uploads the performance, it appears in your Entertainment folder.</p></div><strong>${fmt(cash)}<small>Spendable MB</small></strong></header><div class="entGrid">${shop}</div><section class="entLibrary"><div class="entLibraryHead"><div><small>MY FOLDER</small><h2>🎟️ Entertainment</h2></div><span>${s.purchases.length} purchase${s.purchases.length===1?"":"s"}</span></div>${lib}</section></div>`;}
function purchaseEntertainment(type,tier,price){const it=ENT_ITEMS[type],amount=Number(price);if(!it||!it.tiers.some(x=>x[0]===tier&&x[1]===amount))return;if(!core.bankSpend(amount,`${it.name} · ${tier}`,"entertainment-ticket")){alert(`Not enough MB. This ticket costs ${fmt(amount)}.`);return}const s=entState(),p={id:`ticket-${type}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,type,title:it.title,tier,price:amount,boughtAt:Date.now(),status:"waiting",mediaType:it.media};s.purchases.push(p);saveEnt(s);entertainment();pushSnapshot();}
async function entertainmentObjectURL(media){
 if(!media?.data)return null;
 try{
  const res=await fetch(media.data),raw=await res.blob(),mime=String(media.mime||raw.type||(media.mediaType==="audio"?"audio/mp4":"video/mp4"));
  const blob=raw.type===mime?raw:new Blob([await raw.arrayBuffer()],{type:mime});
  return URL.createObjectURL(blob);
 }catch{return null}
}
async function playEntertainment(id){
 const p=entState().purchases.find(x=>x.id===id);if(!p||p.status!=="ready")return;
 const media=await MediaDB.get(p.mediaId||p.id);
 if(!media?.data){alert("That media is not stored on this device yet. Keep The Internet open for a few seconds so it can sync from MickyHQ.");return}
 const src=await entertainmentObjectURL(media);
 if(!src){alert("That file was delivered, but the browser could not prepare it for playback. Try uploading it again from the Test HQ.");return}
 const isAudio=(media.mediaType||p.mediaType)==="audio";
 const modal=document.createElement("div");modal.className="entModal";
 modal.innerHTML=`<div class="entPlayer"><button class="entClose" aria-label="Close">×</button><small>${esc(ENT_ITEMS[p.type]?.name||"Entertainment")}</small><h2>${esc(p.title)}</h2>${isAudio?`<audio preload="metadata" src="${esc(src)}"></audio><div class="entAudioControls"><button type="button" data-ent-audio-play>▶ Play</button><button type="button" data-ent-audio-pause>⏸ Pause</button><span data-ent-audio-status>Ready</span></div><div class="entNativeAudio"><audio controls preload="metadata" src="${esc(src)}"></audio></div>`:`<video controls playsinline preload="metadata" src="${esc(src)}"></video>`}<p>${esc(p.tier)} · Purchased for ${fmt(p.price)}</p></div>`;
 document.body.appendChild(modal);
 const close=()=>{modal.querySelectorAll("audio,video").forEach(el=>{try{el.pause()}catch{}});URL.revokeObjectURL(src);modal.remove()};
 modal.querySelector(".entClose").onclick=close;modal.onclick=e=>{if(e.target===modal)close()};
 if(isAudio){
  const audio=modal.querySelector(".entPlayer>audio"),play=modal.querySelector("[data-ent-audio-play]"),pause=modal.querySelector("[data-ent-audio-pause]"),status=modal.querySelector("[data-ent-audio-status]");
  const set=t=>{if(status)status.textContent=t};
  play.onclick=async()=>{try{await audio.play();set("Playing") }catch{set("Tap Play again or use the player below")}};
  pause.onclick=()=>{audio.pause();set("Paused")};
  audio.addEventListener("playing",()=>set("Playing"));audio.addEventListener("pause",()=>{if(!audio.ended)set("Paused")});audio.addEventListener("ended",()=>set("Finished"));
  audio.addEventListener("error",()=>set("This browser could not decode the audio. Re-upload as M4A/AAC, MP3 or WAV."));
 }
}

async function worldApi(action,body={}){if(!WORKER)throw new Error("LizzyOS Worker not configured");const r=await fetch(WORKER,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action,...body,deviceToken:localStorage.getItem("lizzy_ge_device_r3")||""}),cache:"no-store"});const d=await r.json().catch(()=>({}));if(!r.ok||d.success===false)throw new Error(d.error||`Request failed (${r.status})`);return d}
async function getWorldQueue(){if(!WORKER)return[];if(localStorage.getItem("lizzy_ge_device_r3")){try{return (await worldApi("world_queue_private")).commands||[]}catch{}}const r=await fetch(WORKER+"?action=world_queue",{cache:"no-store"});const d=await r.json().catch(()=>({}));if(!r.ok)return[];return d.commands||[]}
function marketMove(s,tickers,pct){for(const ticker of tickers){if(s.frozen[ticker]&&pct!==0)continue;const p=Math.max(1,round(s.prices[ticker]*(1+pct/100)));s.prices[ticker]=p;(s.history[ticker]||(s.history[ticker]=[])).push({t:Date.now(),p});s.history[ticker]=s.history[ticker].slice(-72)}}
function applyMarketCommand(c){const s=marketState(),all=STOCKS.map(x=>x.ticker),ticker=String(c.ticker||"").toUpperCase(),targets=c.scope==="market"?all:(STOCKS.some(x=>x.ticker===ticker)?[ticker]:[]);if(!targets.length&&c.action!=="set_mode")return;let pct=Number(c.percent);if(!Number.isFinite(pct)||pct<=0)pct=undefined;switch(c.action){case"pump":marketMove(s,targets,pct||12);break;case"drop":marketMove(s,targets,-(pct||12));break;case"crash":marketMove(s,targets,-(pct||35));break;case"rally":marketMove(s,targets,pct||22);break;case"recover":marketMove(s,targets,pct||15);break;case"gradual_rise":{const total=pct||12,steps=6;marketMove(s,targets,total/steps);targets.forEach(t=>s.trends[t]={perTick:(total/100)/steps,remaining:steps-1});break}case"gradual_decline":{const total=-(pct||12),steps=6;marketMove(s,targets,total/steps);targets.forEach(t=>s.trends[t]={perTick:(total/100)/steps,remaining:steps-1});break}case"freeze":targets.forEach(t=>s.frozen[t]=true);break;case"unfreeze":targets.forEach(t=>delete s.frozen[t]);break;case"set_mode":s.mode=c.mode||"normal";break;default:return}
 const automaticAction=c.action==="set_mode"?(c.mode==="crash"?"crash":c.mode==="rally"||c.mode==="bubble"?"rally":c.mode==="normal"?"recover":null):c.action;
 const autoHeadline=automaticAction?randomMarketHeadline(automaticAction,c.scope,ticker):null;
 const headline=String(c.headline||autoHeadline||"").trim();
 if(headline){s.news.unshift({id:"hq"+Date.now()+Math.random().toString(36).slice(2,6),t:Date.now(),ticker:c.scope==="market"?"MARKET":ticker,headline:headline.slice(0,220),sentiment:c.headline?(c.sentiment||marketEventSentiment(automaticAction)):marketEventSentiment(automaticAction),hq:true});s.news=s.news.slice(0,15)}
 saveMarket(s);if(document.querySelector(".marketSite"))market();}
// Only confirm delivery after the matching ticket exists and the media was saved locally.
// Do not delete the cloud copy before the delivery queue has been acknowledged.
async function applyDelivery(c){
 const s=entState(),p=s.purchases.find(x=>x.id===c.purchaseId);
 if(!p){console.warn("Entertainment delivery held: ticket not found on this browser",c.purchaseId);return false;}
 const d=await worldApi("world_media_get",{mediaId:c.mediaId});
 if(!d.media?.data){console.warn("Entertainment delivery held: media not available yet",c.mediaId);return false;}
 await MediaDB.put(p.id,d.media);
 p.status="ready";p.mediaId=p.id;p.deliveredAt=Date.now();p.mediaType=d.media.mediaType||p.mediaType;
 saveEnt(s);
 if(document.querySelector(".entSite"))entertainment();
 return true;
}
const purchaseAttempts=new Map();
let purchaseSyncRunning=false;
async function syncEntertainmentPurchases(){
 if(purchaseSyncRunning)return;
 purchaseSyncRunning=true;
 try{
  for(const p of entState().purchases){
   if(p.r4RemoteTicketSaved&&p.r4NoticeAttempted)continue;
   const attempted=Number(purchaseAttempts.get(p.id)||0);
   if(attempted&&Date.now()-attempted<45000)continue;
   purchaseAttempts.set(p.id,Date.now());
   try{
    const answer=await worldApi('world_ent_purchase',{purchase:p});
    if(answer?.stored){
     const fresh=entState(),row=fresh.purchases.find(x=>x.id===p.id);
     if(row){row.remoteTicketSaved=true;row.r4RemoteTicketSaved=true;row.r4NoticeAttempted=!!answer.noticeAttempted;if(answer.notified)row.remoteTelegramNotified=true;saveEnt(fresh)}
    }
    if(!answer?.notified&&answer?.telegramError)console.warn('Entertainment Telegram alert pending:',answer.telegramError);
   }catch(e){console.warn('Entertainment ticket syncing will retry:',e?.message||e)}
  }
 }finally{purchaseSyncRunning=false}
}
async function pushSnapshot(){await syncEntertainmentPurchases();try{const s=marketTick(),e=entState();await worldApi("world_snapshot_put",{snapshot:{at:Date.now(),cash:core.bankSpendable(),stocks:STOCKS.map(st=>({ticker:st.ticker,name:st.name,price:s.prices[st.ticker],frozen:!!s.frozen[st.ticker]})),marketMode:s.mode,holdings:s.holdings,portfolioValue:totalPortfolio(s),portfolioCost:totalCost(s),purchases:e.purchases.map(p=>({id:p.id,type:p.type,title:p.title,tier:p.tier,price:p.price,boughtAt:p.boughtAt,status:p.status,mediaType:p.mediaType}))}})}catch{}}
let worldSyncBusy=false;
async function syncR4Tickets(){
 if(!localStorage.getItem("lizzy_ge_device_r3"))return;
 const out=await worldApi("world_ticket_list");
 for(const t of out.tickets||[]){
  let st=entState(),p=st.purchases.find(x=>x.id===t.id);
  if(!p){p={id:t.id,type:t.type,title:t.title,tier:t.tier,price:t.price,boughtAt:t.boughtAt,status:"waiting",mediaType:t.mediaType,remoteTicketSaved:true,r4RemoteTicketSaved:true,r4NoticeAttempted:true};st.purchases.push(p);saveEnt(st)}
  if(!t.mediaId)continue;
  if(p.remoteMediaId!==t.mediaId||!await MediaDB.get(p.id)){
   const d=await worldApi("world_media_get",{mediaId:t.mediaId});if(!d.media?.data)continue;
   await MediaDB.put(p.id,d.media);
   st=entState();p=st.purchases.find(x=>x.id===t.id);if(!p)continue;
   Object.assign(p,{status:"ready",mediaId:p.id,remoteMediaId:t.mediaId,deliveredAt:Date.now(),mediaType:d.media.mediaType||p.mediaType});saveEnt(st);
   if(document.querySelector(".entSite"))entertainment();
  }
  if(t.status!=="ready")await worldApi("world_ticket_ack",{id:t.id,mediaId:t.mediaId});
 }
}
async function syncWorld(){
 if(worldSyncBusy)return;worldSyncBusy=true;
 try{
  try{await syncEntertainmentPurchases();await syncR4Tickets()}catch(e){console.warn("Ticket sync will retry",e.message)}

  const cmds=await getWorldQueue(),ids=[];
  for(const c of cmds){
   try{
    if(c.kind==="market"){applyMarketCommand(c);ids.push(c.id);}
    else if(c.kind==="ent_delivery"){
     // Do not acknowledge a missing ticket, missing media or failed IndexedDB write.
     if(await applyDelivery(c))ids.push(c.id);
    }
    else ids.push(c.id);
   }catch(e){console.warn("Entertainment/market delivery will retry",c.id,e?.message||e);}
  }
  if(ids.length)await worldApi("world_ack",{ids});
  await pushSnapshot();
 }catch(e){console.warn("Entertainment sync error",e?.message||e);}finally{worldSyncBusy=false}
}
function open(site){site==="market"?market():entertainment()}
$("browserPage")?.addEventListener("click",e=>{const buy=e.target.closest("[data-market-buy]")?.dataset.marketBuy;if(buy)return buyStock(buy);const sell=e.target.closest("[data-market-sell]")?.dataset.marketSell;if(sell)return sellStock(sell);const eb=e.target.closest("[data-ent-buy]");if(eb)return purchaseEntertainment(eb.dataset.entBuy,eb.dataset.entTier,eb.dataset.entPrice);const play=e.target.closest("[data-ent-play]")?.dataset.entPlay;if(play)playEntertainment(play)});
window.LizzyMarketEntertainment={open,market,entertainment,sync:syncWorld};
window.addEventListener("bankOfMickyUpdated",()=>{if(document.querySelector(".marketSite"))market();if(document.querySelector(".entSite"))entertainment()});
marketTick();syncWorld();setInterval(()=>{if(!document.hidden)syncWorld()},15000);setInterval(()=>{marketTick();if(document.querySelector(".marketSite"))market()},MARKET_TICK_MS);window.addEventListener("focus",syncWorld);window.addEventListener("online",syncWorld);document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")syncWorld()});
})();

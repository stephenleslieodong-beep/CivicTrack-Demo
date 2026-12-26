/* CivicTrack field app, v13: text that breathes, "Your part" at the bottom of each page, and a request to turn on location after sign-in. */

// ---------- Larger text and more space ----------
(function(){const s=document.createElement('style');s.textContent=`
 body{font-size:17px;line-height:1.55}
 .sm{font-size:15.5px;line-height:1.55}.xs{font-size:13.5px;line-height:1.5}
 .card{padding:16px 18px;margin-bottom:14px}.card p{margin:8px 0}
 .sh-body{padding:16px}.sh-body>*+*{margin-top:4px}
 .bubble{font-size:16.5px;line-height:1.55;padding:14px 16px}.bubble .bfrom{margin-bottom:4px}
 .list-item{padding:12px 4px}.list-item .t1{font-size:16px;line-height:1.35}.list-item .t2{font-size:14px;line-height:1.45;margin-top:2px}
 .yourpart{line-height:1.55}.chip{font-size:13px;padding:4px 10px}
 .btn{font-size:16px;min-height:48px}.btn.sm{font-size:14.5px;min-height:42px}
 .sec{font-size:13px;letter-spacing:.04em;margin:18px 4px 8px}
 .in,select.in,textarea.in{font-size:16px;padding:12px}
 .brow{padding:10px 0;line-height:1.5}
 h2{line-height:1.3}`;document.head.appendChild(s)})();

// ---------- "Your part" goes to the bottom: the ask and the action come first ----------
function cutDiv(h,start){const re=/<div\b|<\/div>/g;re.lastIndex=start;let d=0,m;while((m=re.exec(h))){d+=m[0]==='</div>'?-1:1;if(d===0)return [h.slice(start,m.index+6),start,m.index+6]}return null}
const _sh20=sheetHTML;sheetHTML=function(key){let h=_sh20(key);if(typeof h!=='string'||!S.user)return h;const i=h.indexOf('<div class="yourpart');if(i<0)return h;
  const c=cutDiv(h,i);if(!c)return h;h=h.slice(0,c[1])+h.slice(c[2]);
  const body=h.indexOf('class="sh-body');if(body<0)return h;const bd=cutDiv(h,h.lastIndexOf('<div',body));if(!bd)return h;
  const end=bd[2]-6;return h.slice(0,end)+`<div style="margin-top:16px">${c[0]}</div>`+h.slice(end)};

// ---------- After sign-in: ask to turn on location (photos then show where they were taken) ----------
const LOC_KEY='ctLocAsk';
async function locState(){try{if(navigator.permissions){const p=await navigator.permissions.query({name:'geolocation'});return p.state}}catch(e){}return 'prompt'}
function locCard(st){document.querySelector('.loccard')?.remove();const el=document.createElement('div');el.className='loccard';
  el.style.cssText='position:fixed;left:12px;right:12px;bottom:84px;z-index:70;background:#fff;border-radius:16px;box-shadow:0 8px 28px rgba(0,0,0,.28);padding:16px 18px;max-width:520px;margin:0 auto;border-left:6px solid var(--g)';
  el.innerHTML=`<div style="display:flex;gap:12px;align-items:flex-start"><span style="font-size:30px">📍</span><div class="grow"><b style="font-size:17px">Turn on location</b>
   <p class="sm" style="margin:6px 0 0">${st==='denied'?'Location is blocked for CivicTrack. Open your browser settings, find this site, and allow Location. Your photos will then show where they were taken.':'So your photos show where they were taken, as evidence of your visits. CivicTrack uses it only when you take a photo or check a facility.'}</p>
   <div class="btns" style="margin-top:10px">${st==='denied'?'':'<button class="btn y" data-a="locOn">Turn On Location</button>'}<button class="btn ghost" data-a="locLater">Not now</button></div></div></div>`;document.body.appendChild(el)}
EXT.locOn=()=>{document.querySelector('.loccard')?.remove();try{navigator.geolocation.getCurrentPosition(p=>{try{sessionStorage.setItem('ctLastPos',JSON.stringify({lat:p.coords.latitude,lng:p.coords.longitude,acc:Math.round(p.coords.accuracy||0),t:Date.now()}))}catch(e){}toast('Location is on ✓')},
  err=>{if(err&&err.code===1)locCard('denied');else toast('Could not find your location yet. Try outdoors.')},{enableHighAccuracy:true,timeout:15000,maximumAge:60000})}catch(e){}};
EXT.locLater=()=>{document.querySelector('.loccard')?.remove();try{localStorage.setItem(LOC_KEY,JSON.stringify({t:Date.now()}))}catch(e){}};
async function maybeAskLocation(){if(!S.user||sessionStorage.getItem('ctLocShown'))return;if(!navigator.geolocation)return;const st=await locState();if(st==='granted')return;
  let last=null;try{last=JSON.parse(localStorage.getItem(LOC_KEY)||'null')}catch(e){}
  if(last&&Date.now()-last.t<2*864e5)return; // asked recently: ask again in two days
  sessionStorage.setItem('ctLocShown','1');setTimeout(()=>{if(S.user&&!document.querySelector('.sheet'))locCard(st);else sessionStorage.removeItem('ctLocShown')},1500)}
const _rn20=render;render=function(){_rn20.apply(this,arguments);maybeAskLocation()};
// never cover a page the leader has opened
setInterval(()=>{if(document.querySelector('.sheet'))document.querySelector('.loccard')?.remove()},300);

/* CivicTrack · shared demo store (Supabase).
   Every phone and computer reads and writes one shared store, so a seat (council + position + area) is the same
   account on any device, and Mission 86 sees responses as they arrive.
   How it works, in plain terms:
   - The app keeps working from its copy on the device, so it stays fast and works offline.
   - Each part of the store (reports, actions, visits…) is one row in the table ct_kv, per council.
   - Changes are sent a moment after they are saved; other devices check for news every 15 seconds.
   - Two people adding at the same time do not overwrite each other: lists are merged item by item.
   - Photos stay on the device in this demo (the full build keeps them in file storage).
   - Sample data only: this demo database is outside Uganda. */
const CT_SYNC={url:'https://jiasqrgzhgzyoxzpxxhb.supabase.co',key:'sb_publishable_jfL_cs-E6kilg0yIDlbLGw_eP7M1hL0',table:'ct_kv',every:15000};
(function(){try{const o=localStorage.getItem('ctSyncURL');if(o&&/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o))CT_SYNC.url=o}catch(e){}})();

const SYNC={on:!!CT_SYNC.url&&!/[?&]local=1/.test(location.search),base:{},dirty:new Set(),state:'starting',last:0,busy:false,timer:null};
const sKey=n=>n+':'+DBKEY;
function syncLoadMeta(){SYNC.fresh=!localStorage.getItem(sKey('ctSyncMeta'));try{const m=JSON.parse(localStorage.getItem(sKey('ctSyncMeta'))||'{}');SYNC.base=m.base||{};SYNC.dirty=new Set(m.dirty||[]);SYNC.epoch=m.epoch||0}catch(e){SYNC.base={};SYNC.dirty=new Set();SYNC.epoch=0}}
function syncSaveMeta(){try{localStorage.setItem(sKey('ctSyncMeta'),JSON.stringify({base:SYNC.base,dirty:[...SYNC.dirty],epoch:SYNC.epoch}))}catch(e){}}
const syncSeat=()=>{try{if(typeof uKey==='function'&&uKey())return uKey();if(typeof hubUK==='function')return hubUK()}catch(e){}return ''};

// Photos stay on the device: strip them before sending, keep them when news arrives.
function syncStrip(v){if(Array.isArray(v))return v.map(syncStrip);if(v&&typeof v==='object'){const o={};for(const k in v){if(k==='photos'&&Array.isArray(v[k])&&v[k].some(p=>typeof p==='string'&&p.startsWith('data:'))){o.photos=[];o.photosOnDevice=v[k].length}else o[k]=syncStrip(v[k])}return o}return v}
const idOf=x=>x&&typeof x==='object'&&x.id!=null?'#'+x.id:JSON.stringify(x);
// Merge "theirs" (shared) with "mine" (this device): lists are joined item by item; for the same item, mine wins,
// but photos are never lost; for objects, keys are merged; for plain values, mine wins.
function syncMerge(theirs,mine){if(mine===undefined)return theirs;if(theirs===undefined||theirs===null)return mine;
  if(Array.isArray(theirs)&&Array.isArray(mine)){const out=[],seen=new Map();theirs.forEach(x=>{seen.set(idOf(x),out.length);out.push(x)});
    mine.forEach(x=>{const k=idOf(x);if(seen.has(k)){const i=seen.get(k);out[i]=syncItem(out[i],x)}else{seen.set(k,out.length);out.push(x)}});return out}
  if(theirs&&mine&&typeof theirs==='object'&&typeof mine==='object'&&!Array.isArray(theirs)&&!Array.isArray(mine)){const o={...theirs};for(const k in mine)o[k]=syncMerge(theirs[k],mine[k]);return o}
  return mine}
function syncItem(theirs,mine){if(!mine||typeof mine!=='object')return mine;const o=Array.isArray(mine)?mine:{...mine};if(!Array.isArray(mine)&&theirs&&typeof theirs==='object'){for(const k in theirs)if(!(k in o))o[k]=theirs[k]}return o}
// News from the shared store, keeping photos already on this device.
function syncKeepPhotos(shared,local){if(Array.isArray(shared)&&Array.isArray(local)){const m=new Map(local.map(x=>[idOf(x),x]));return shared.map(x=>{const l=m.get(idOf(x));return l&&l.photos&&l.photos.length&&x&&typeof x==='object'&&(!x.photos||!x.photos.length)?{...x,photos:l.photos}:x})}return shared}

async function syncApi(path,opt={}){const r=await fetch(CT_SYNC.url+'/rest/v1/'+path,{...opt,headers:{apikey:CT_SYNC.key,'Content-Type':'application/json',...(opt.headers||{})}});
  if(!r.ok&&r.status!==409)throw new Error('HTTP '+r.status);return r.status===204?null:r.status===409?{conflict:true}:r.json()}
const syncLocal=()=>{try{return Object.assign(DB.blank(),JSON.parse(localStorage.getItem(DBKEY))||{})}catch(e){return DB.blank()}};
const _dbSave=DB.save.bind(DB),_dbReset=DB.reset.bind(DB);
// Don't redraw the screen under someone who is filling in a form; tell the app once they are done.
function syncFormBusy(){const a=document.activeElement;if(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))return true;const sh=[...document.querySelectorAll('.sheet')].pop();
  return !!(sh&&[...sh.querySelectorAll('input,textarea,select')].some(x=>(x.type==='radio'||x.type==='checkbox')?x.checked&&!x.defaultChecked:x.tagName!=='SELECT'&&x.value&&x.value!==x.defaultValue))}
function syncAnnounce(){if(syncFormBusy()){SYNC.later=true;return}SYNC.later=false;try{window.dispatchEvent(new StorageEvent('storage',{key:DBKEY}))}catch(e){}}
function syncWriteLocal(d,announce){_dbSave(d);if(announce)syncAnnounce()}
document.addEventListener('click',()=>{if(SYNC.later)setTimeout(()=>{if(SYNC.later&&!syncFormBusy())syncAnnounce()},400)});

async function syncPull(){const rows=await syncApi(`${CT_SYNC.table}?council=eq.${encodeURIComponent(CID)}&select=k,v,rev`);let cur=syncLocal(),changed=false;
  if(SYNC.fresh){cur=DB.blank();SYNC.dirty.clear();SYNC.base={};changed=true;SYNC.fresh=false} // first time on the shared demo: start from the shared store
  const ep=rows.find(r=>r.k==='_epoch');if(ep&&ep.v&&ep.v.t>SYNC.epoch){if(SYNC.epoch){cur=DB.blank();SYNC.dirty.clear();SYNC.base={};changed=true}SYNC.epoch=ep.v.t}
  rows.forEach(r=>{if(r.k==='_epoch')return;const b=SYNC.base[r.k];if(b&&b.rev===r.rev)return;const shared=r.v===null?DB.blank()[r.k]??null:r.v;
    const nv=SYNC.dirty.has(r.k)?syncMerge(shared,cur[r.k]):syncKeepPhotos(shared,cur[r.k]);if(JSON.stringify(nv)!==JSON.stringify(cur[r.k])){cur[r.k]=nv;changed=true}SYNC.base[r.k]={rev:r.rev,h:JSON.stringify(syncStrip(shared))}});
  syncSaveMeta();if(changed)syncWriteLocal(cur,true)}
async function syncPushKey(k){for(let tries=0;tries<4;tries++){const cur=syncLocal(),send=syncStrip(cur[k]),b=SYNC.base[k],rev=Date.now(),seat=syncSeat();
    if(b){const res=await syncApi(`${CT_SYNC.table}?council=eq.${encodeURIComponent(CID)}&k=eq.${encodeURIComponent(k)}&rev=eq.${b.rev}`,{method:'PATCH',headers:{Prefer:'return=representation'},body:JSON.stringify({v:send,rev,updated_by:seat})});
      if(Array.isArray(res)&&res.length){SYNC.base[k]={rev,h:JSON.stringify(send)};return true}}
    else{const res=await syncApi(CT_SYNC.table,{method:'POST',headers:{Prefer:'return=representation'},body:JSON.stringify({council:CID,k,v:send,rev,updated_by:seat})});
      if(Array.isArray(res)&&res.length){SYNC.base[k]={rev,h:JSON.stringify(send)};return true}}
    // Someone else changed it first: fetch theirs, merge with mine, try again.
    const row=(await syncApi(`${CT_SYNC.table}?council=eq.${encodeURIComponent(CID)}&k=eq.${encodeURIComponent(k)}&select=v,rev`))[0];
    if(row){const c2=syncLocal();c2[k]=syncMerge(row.v===null?DB.blank()[k]??null:row.v,c2[k]);syncWriteLocal(c2,true);SYNC.base[k]={rev:row.rev,h:JSON.stringify(syncStrip(row.v))}}else delete SYNC.base[k]}
  return false}
async function syncRun(){if(!SYNC.on||SYNC.busy)return;SYNC.busy=true;try{await syncPull();for(const k of [...SYNC.dirty]){if(await syncPushKey(k))SYNC.dirty.delete(k)}syncSaveMeta();SYNC.state=SYNC.dirty.size?'pending':'ok';SYNC.last=Date.now()}
  catch(e){SYNC.state=navigator.onLine===false?'offline':'error'}finally{SYNC.busy=false;syncBadge()}}
function syncSoon(ms=700){clearTimeout(SYNC.soon);SYNC.soon=setTimeout(syncRun,ms)}

if(SYNC.on){syncLoadMeta();
  // Before saving, fold in any news already on this device, so a screen that was not redrawn never overwrites it.
  DB.save=function(d){const cur=syncLocal();for(const k in cur)if(k in d)d[k]=syncMerge(cur[k],d[k]);else d[k]=cur[k];const ok=_dbSave(d);if(!ok)return ok;const blank=DB.blank();for(const k in d){const h=JSON.stringify(syncStrip(d[k])),b=SYNC.base[k];if(b?b.h!==h:JSON.stringify(blank[k])!==h)SYNC.dirty.add(k)}syncSaveMeta();SYNC.state='pending';syncBadge();syncSoon();return ok};
  DB.reset=function(){_dbReset();const t=Date.now();try{fetch(CT_SYNC.url+'/rest/v1/'+CT_SYNC.table+'?council=eq.'+encodeURIComponent(CID)+'&k=neq._epoch',{method:'PATCH',keepalive:true,headers:{apikey:CT_SYNC.key,'Content-Type':'application/json'},body:JSON.stringify({v:null,rev:t,updated_by:syncSeat()})});
    fetch(CT_SYNC.url+'/rest/v1/'+CT_SYNC.table+'?on_conflict=council,k',{method:'POST',keepalive:true,headers:{apikey:CT_SYNC.key,'Content-Type':'application/json',Prefer:'resolution=merge-duplicates'},body:JSON.stringify({council:CID,k:'_epoch',v:{t},rev:t,updated_by:syncSeat()})})}catch(e){}
    SYNC.dirty.clear();SYNC.base={};SYNC.epoch=t;syncSaveMeta()};
  setTimeout(syncRun,300);SYNC.timer=setInterval(()=>{if(document.visibilityState!=='hidden')syncRun()},CT_SYNC.every);
  window.addEventListener('focus',()=>syncSoon(100));window.addEventListener('online',()=>syncSoon(100))}

// A small status line, always in words: shared and up to date, waiting to send, or working offline.
function syncBadge(){let el=document.getElementById('ctSync');if(!el){if(!document.body)return;el=document.createElement('div');el.id='ctSync';el.setAttribute('role','status');
    el.style.cssText='position:fixed;left:8px;bottom:8px;z-index:9999;font:600 11px/1.2 system-ui,sans-serif;padding:4px 8px;border-radius:999px;background:rgba(20,20,20,.82);color:#fff;pointer-events:none';document.body.appendChild(el)}
  const t={starting:'○ Connecting to the shared demo…',ok:'● Shared demo · up to date',pending:'◐ Saved on this device · sending…',offline:'○ Offline · saved on this device, will send later',error:'○ Shared store not reachable · saved on this device'}[SYNC.on?SYNC.state:'off']||'○ This device only';
  el.textContent=SYNC.on?t:'○ This device only (?local=1)'}
document.addEventListener('DOMContentLoaded',syncBadge);

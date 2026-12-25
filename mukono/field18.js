/* CivicTrack field app, v11 additions (layered on field17):
   1. Full asset register: every school, health facility, road (produce and security), water point and market,
      with outcomes a leader can check, an NDP I–III marker, and a next step for every answer.
   2. Messages that arrive while the leader uses the app, and WhatsApp-style unread counts.
   3. Every page ends with something to do or something to know. */

// ---------- 1. Asset register ----------
const RG_F={t:'all'};
const regChecks=()=>XD('regChecks',{});
const regEra=it=>{const u=XD('regEra',{})[it.id];return u!=null?+u:it.era};
function regStatus(it){const c=(regChecks()[it.id]||[])[0];if(c)return c.status;
  if(it.st0==='Functional')return 'Working well';if(it.st0==='Closed')return 'Not working';
  if(it.st0==='Under construction'||it.st0==='Not yet built')return it.st0;return 'Status not known'}
const RG_COL={'Working well':'var(--ok)','Partly working':'var(--warn-ink)','Not working':'var(--bad)','Status not known':'var(--n-400)','Under construction':'var(--info)','Not yet built':'var(--n-400)'};
const regTypeOf=it=>REG_TYPES[it.k]||{t:it.k,ic:'📍',n:it.k};
function regMine(){const sc=scope(),wide=sc.length>=SUBS.length;const own=XD('regOwn',[]).filter(x=>x.council===REG_COUNCIL);
  return [...REG,...own].filter(it=>wide?true:sc.includes(it.sub))}
function eraBadge(it){const e=regEra(it);if(!isPastNDP(e))return e===4?'<span class="chip c-blue">NDP IV</span>':'';
  return `<span class="chip" style="background:#fff4c2;color:#5c4400;border:1.5px solid var(--flag-yellow)">🏛 ${e===23?'NDP II–III':NDP_ERA[e].split(' (')[0]} investment</span>`}
function regRow(it){const st=regStatus(it),T=regTypeOf(it);
  return `<button class="list-item" data-a="open" data-v="reg:${it.id}" style="min-height:60px"><div class="av" style="background:${RG_COL[st]||'var(--n-400)'};font-size:20px">${T.ic}</div>
   <div class="grow"><div class="t1">${esc(it.n)}</div><div class="t2">${[it.lvl,it.km,subName(it.sub)||'Sub-county not stated'].filter(Boolean).map(esc).join(' · ')}</div>
   <div style="margin-top:3px;display:flex;gap:4px;flex-wrap:wrap"><span class="chip" style="background:${RG_COL[st]};color:#fff">${esc(st)}</span>${eraBadge(it)}</div></div><span class="chev">›</span></button>`}
function registerSheet(){const all=regMine(),sc=scope(),wide=sc.length>=SUBS.length;
  const cnt=k=>all.filter(i=>i.k===k).length,unk=all.filter(i=>regStatus(i)==='Status not known').length,bad=all.filter(i=>['Not working','Partly working'].includes(regStatus(i))).length,past=all.filter(i=>isPastNDP(regEra(i)));
  const L=all.filter(i=>RG_F.t==='all'?true:RG_F.t==='past'?isPastNDP(regEra(i)):RG_F.t==='unk'?regStatus(i)==='Status not known':i.k===RG_F.t);
  const chips=[['all','All',all.length],['unk','Not yet checked',unk],['past','🏛 Built NDP I–III',past.length],...Object.entries(REG_TYPES).map(([k,T])=>[k,T.ic+' '+T.n,cnt(k)]).filter(c=>c[2])];
  const src=REG_SRC[REG_COUNCIL]||['',''];
  const hidden=wide?0:REG.filter(i=>!i.sub).length;
  return `<div class="card" style="border-left:5px solid var(--flag-yellow)"><b>Assets are outputs. What matters is what they deliver.</b>
    <p class="sm" style="margin:4px 0 0">Open any school, health centre, road or water point and answer a few taps: are teachers in class, are medicines in stock, can a lorry pass in the rains? Each answer becomes ground data for planners, and shows what you can do next.</p>
    <div style="display:flex;gap:8px;margin-top:10px;text-align:center"><div style="flex:1"><b style="font-size:20px">${all.length}</b><div class="xs mut">assets in your area</div></div><div style="flex:1"><b style="font-size:20px;color:var(--n-600)">${unk}</b><div class="xs mut">not yet checked</div></div><div style="flex:1"><b style="font-size:20px;color:var(--bad)">${bad}</b><div class="xs mut">need attention</div></div></div>
    ${unk?`<button class="btn y" style="width:100%;margin-top:10px;min-height:48px" data-a="regNext">Check the next one</button>`:''}</div>
   <div class="mchips" style="flex-wrap:wrap">${chips.map(([k,l,n])=>`<button class="mchip ${RG_F.t===k?'on':''}" data-a="regF" data-v="${k}">${esc(l)} <b>${n}</b></button>`).join('')}</div>
   ${RG_F.t==='past'?`<div class="card sm" style="background:#fffbe6">🏛 <b>Built under NDP I to III (2010–2025).</b> Government has already invested here. Checking that these deliver is the cheapest way to grow.</div>`:''}
   <div class="card" style="padding:2px 12px">${L.length?L.slice(0,150).map(regRow).join(''):'<p class="sm mut">None listed in your area yet. Add one below.</p>'}${L.length>150?`<p class="xs mut">Showing 150 of ${L.length}. Pick a type above to see the rest.</p>`:''}</div>
   <button class="btn ghost" style="width:100%;min-height:48px" data-a="open" data-v="regadd">＋ Add an asset that is missing</button>
   <button class="btn ghost" style="width:100%;min-height:48px;margin-top:8px" data-a="open" data-v="assetsbig">🏗️ Big projects and investments</button>
   <p class="xs mut" style="margin-top:8px">Source: <a href="${esc(src[1])}" target="_blank" rel="noopener">${esc(src[0])}</a>. ${REG_COVER[REG_COUNCIL]==='full'?'Lists every school and health facility that receives a government grant in the council\'s own report, and the roads, water and markets named there. Private schools and clinics are not in it yet.':'The council\'s reports name only some assets here. Add the rest as you find them.'} ${hidden?`${hidden} more in the district have no sub-county in the source.`:''} 🏛 marks assets built under NDP I–III; seed schools are dated from the seed-school programme (ESTIMATE). Answers you give are <span class="chip c-demo">DEMO</span> until real data replaces them.</p>`}
function regItemSheet(id){const it=regMine().find(x=>x.id===id)||REG.find(x=>x.id===id)||XD('regOwn',[]).find(x=>x.id===id);if(!it)return '<div class="card sm">Not found.</div>';
  const T=regTypeOf(it),O=REG_OUT[it.k]||REG_OUT.m,hist=regChecks()[it.id]||[],last=hist[0],st=regStatus(it),e=regEra(it);
  const qs=O.q.map(([k,q,ans,act])=>`<div class="sm" style="font-weight:800;margin-top:12px">${esc(q)}</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">${ans.map((a,i)=>`<label style="flex:1 1 auto;min-width:72px;border:2px solid var(--n-200,#ddd);border-radius:12px;padding:10px 8px;display:flex;gap:8px;align-items:center;cursor:pointer"><input type="radio" name="rq_${k}" value="${i}" ${last&&last.ans&&last.ans[k]===i?'checked':''} style="width:20px;height:20px;accent-color:var(--g)"><span class="sm"><b>${esc(a)}</b></span></label>`).join('')}</div>`).join('');
  const todo=last?O.q.filter(([k,,ans])=>last.ans&&last.ans[k]>0).map(([k,q,ans,act])=>`<div class="brow" style="align-items:flex-start"><span style="font-size:18px">👉</span><div class="grow sm"><b>${esc(q)}</b> ${esc(ans[last.ans[k]])}.<br>${esc(act)}</div></div>`).join(''):'';
  return `<div class="card"><div style="display:flex;gap:12px;align-items:center"><div class="av" style="background:${RG_COL[st]};width:52px;height:52px;font-size:26px">${T.ic}</div><div class="grow"><b style="font-size:17px">${esc(it.n)}</b><div class="xs mut">${[T.t,it.lvl,it.km,it.own,subName(it.sub)].filter(Boolean).map(esc).join(' · ')}</div></div></div>
    <div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap"><span class="chip" style="background:${RG_COL[st]};color:#fff">${esc(st)}</span>${eraBadge(it)}</div>
    ${it.work?`<p class="sm" style="margin:8px 0 0">${esc(it.work)}</p>`:''}${it.note?`<p class="sm" style="margin:6px 0 0">${esc(it.note)}</p>`:''}
    ${isPastNDP(e)?`<p class="xs" style="margin:8px 0 0;background:#fffbe6;padding:8px;border-radius:8px">🏛 Built under ${esc(NDP_ERA[e])}${e===23?' (ESTIMATE)':''}. Government has invested here. Is it delivering what it was built for?</p>`:''}
    ${e==null?`<details style="margin-top:8px"><summary class="xs" style="cursor:pointer;font-weight:700">Do you know when it was built?</summary><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">${[0,1,2,3,4].map(k=>`<button class="btn ghost sm" data-a="regEra" data-v="${it.id}|${k}">${esc(NDP_ERA[k].replace(' (','\n('))}</button>`).join('')}</div></details>`:''}</div>
   <div class="card"><b>Check what it delivers</b><p class="xs mut" style="margin:2px 0 0">${esc(O.why)}</p>${qs}
    <details style="margin-top:10px"><summary class="xs" style="cursor:pointer;font-weight:700">Add a note (only if needed)</summary><textarea class="in" id="rqnote" rows="2" placeholder="What you saw, who you spoke to"></textarea></details>
    <button class="btn y" style="width:100%;margin-top:12px;min-height:50px" data-a="regSave" data-v="${it.id}">Save What I Found</button></div>
   ${todo?`<div class="card" style="border-left:5px solid var(--warn-ink)"><b>What you can do</b>${todo}
     <button class="btn ghost" style="width:100%;margin-top:8px;min-height:48px" data-a="regHelp" data-v="${it.id}">Ask Mission 86 for help with this</button></div>`:last?`<div class="card sm" style="border-left:5px solid var(--ok)">✓ Working well at your last check. Check again next quarter.</div>`:''}
   ${hist.length?`<div class="sec">Checks so far · ${hist.length}</div><div class="card" style="padding:2px 12px">${hist.slice(0,6).map(h=>`<div class="brow"><span class="chip" style="background:${RG_COL[h.status]};color:#fff">${esc(h.status)}</span><span class="grow xs">${esc(h.by)}${h.note?' · '+esc(h.note):''}</span><span class="xs mut">${ago(h.ts)}</span></div>`).join('')}</div>`:''}
   <p class="xs mut">Source: ${it.own==='Added by a leader'?'added by a leader in CivicTrack':esc((REG_SRC[it.src]||REG_SRC[REG_COUNCIL]||[''])[0])}.</p>`}
EXT.regF=v=>{RG_F.t=v;refreshTop()};
EXT.regNext=()=>{const n=regMine().find(i=>regStatus(i)==='Status not known');if(n)openSheet('reg:'+n.id)};
EXT.regEra=v=>{const [id,k]=v.split('|');const m=XD('regEra',{});m[id]=+k;save();refreshTop();toast('Thank you ✓')};
EXT.regSave=id=>{const it=regMine().find(x=>x.id===id)||REG.find(x=>x.id===id)||XD('regOwn',[]).find(x=>x.id===id);if(!it)return;const O=REG_OUT[it.k]||REG_OUT.m,ans={};let miss=0;
  O.q.forEach(([k,,a])=>{const r=document.querySelector(`input[name="rq_${k}"]:checked`);if(r)ans[k]=+r.value;else miss++});
  if(Object.keys(ans).length===0){toast('Tap at least one answer');return}
  const worst=Math.max(...Object.entries(ans).map(([k,v])=>v/((O.q.find(q=>q[0]===k)[2].length-1)||1)));
  const status=worst>=1?'Not working':worst>0?'Partly working':'Working well';
  const all=regChecks();(all[id]=all[id]||[]).unshift({ts:Date.now(),uk:myUK(),by:byLine(),role:role(),sub:it.sub||scope()[0],ans,status,note:($('#rqnote')?.value||'').trim(),miss});save();refreshTop();toast('Saved ✓ '+status)};
EXT.regHelp=id=>{const it=regMine().find(x=>x.id===id)||REG.find(x=>x.id===id)||XD('regOwn',[]).find(x=>x.id===id);if(!it)return;if(D.esc.some(e=>e.refId===id&&e.status==='Open')){toast('Already with Mission 86');return}
  const last=(regChecks()[id]||[])[0];D.esc.unshift({id:'es'+Date.now(),type:'asset',refId:id,subject:it.n+': '+(last?last.status:'needs attention'),reason:(last&&last.note)||'Found during a facility check',raisedBy:{uk:uKey(),by:byLine(),role:role(),sub:scope()[0]},against:{n:it.n,t:'Facility',inApp:false},status:'Open',log:[],ts:Date.now()});save();refreshTop();toast('Sent to Mission 86 ✓')};
function regAddSheet(){const sc=scope();return `<div class="card"><label class="f">Name</label><input class="in" id="ranm" placeholder="e.g. Kisoga P.S. or Nsonga borehole">
  <label class="f">What is it?</label><select class="in" id="rak">${Object.entries(REG_TYPES).map(([k,T])=>`<option value="${k}">${T.ic} ${esc(T.n)}</option>`).join('')}</select>
  <label class="f">Where</label><select class="in" id="rasub">${SUBS.filter(s=>sc.includes(s.id)).map(s=>`<option value="${s.id}">${esc(s.n)}</option>`).join('')}</select>
  <button class="btn y" style="width:100%;margin-top:12px;min-height:50px" data-a="regAdd">Add and Check It</button><p class="xs mut">It is marked as added by you until the district confirms it.</p></div>`}
EXT.regAdd=()=>{const n=($('#ranm')?.value||'').trim();if(n.length<3){toast('Type the name');return}const it={id:'rgown'+Date.now(),k:$('#rak').value,n,sub:$('#rasub').value,lvl:'',km:'',own:'Added by a leader',work:'',era:null,st0:null,note:'',src:REG_COUNCIL,council:REG_COUNCIL,by:byLine()};
  XD('regOwn',[]).push(it);save();goBack&&goBack();setTimeout(()=>openSheet('reg:'+it.id),250)};

const _sh18=sheetHTML;sheetHTML=function(key){
  if(S.user&&key==='assets')return mSheet(key,'Asset Register',registerSheet());
  if(S.user&&key==='assetsbig'){const h=_sh18('assets');return typeof h==='string'?h.replace('<h2>Asset Register','<h2>Big Projects and Investments').replace(/data-key="assets"/,'data-key="assetsbig"'):h}
  if(S.user&&key.startsWith('reg:'))return mSheet(key,'Asset',regItemSheet(key.slice(4)));
  if(S.user&&key==='regadd')return mSheet(key,'Add an Asset',regAddSheet());
  let h=_sh18(key);
  // 3. Every page ends with something to know or something to do.
  if(S.user&&typeof h==='string'&&h.includes('class="sheet"')){const body=h.slice(h.indexOf('sh-body'));const acts=(body.match(/data-a="(?!back")/g)||[]).length+(body.match(/<(input|textarea|select)\b/g)||[]).length;
    if(!acts)h=h.replace(/<\/div><\/div>\s*$/,`${nextStepCard(key)}</div></div>`)}
  return h};
function nextStepCard(key){const n=myDirectives().filter(d=>!myResp(d)).length;
  return `<div class="card" style="border-left:5px solid var(--g);margin-top:10px"><b class="sm">What you can do with this</b>
   <div class="grid g2" style="gap:8px;margin-top:8px"><button class="btn y" style="min-height:48px" data-a="nsMsg">💬 ${n?n+' message'+(n>1?'s':'')+' waiting':'My messages'}</button><button class="btn ghost" style="min-height:48px" data-a="open" data-v="assets">🏫 Check an asset</button></div>
   <p class="xs mut" style="margin:6px 0 0">This page is to know. Use it when you talk to people in your area, and act through your messages.</p></div>`}
EXT.nsMsg=()=>{closeAll();V.tab=0;V.mf='all';render()};

// The register is reachable from My Work (LC1/LC2), the menu and the NDP IV tab.
const _rn18=render;render=function(){_rn18.apply(this,arguments);if(!S.user)return;
  if(simpleSeat()){const pg=document.querySelectorAll('#pages .page')[1];
    if(pg&&!pg.querySelector('.bigreg')){const unk=regMine().filter(i=>regStatus(i)==='Status not known').length;pg.insertAdjacentHTML('afterbegin',`<button class="card bigreg" data-a="open" data-v="assets" style="width:100%;text-align:left;display:flex;gap:12px;align-items:center;min-height:72px;border-left:6px solid var(--flag-yellow)"><span style="font-size:30px">🏫</span><span class="grow"><b>Schools, health centres, roads, water</b><br><span class="xs mut">${unk} in your area not yet checked</span></span><span class="chev">›</span></button>`)}}
  paintUnread()};

// Quarterly visits include every asset in the register.
if(typeof visitStructures==='function'){const _vs18=visitStructures;visitStructures=function(sc,uk){const A=_vs18(sc,uk),T={h:'Health',s:'School',ss:'School',rp:'Road',rs:'Road',w:'Water',m:'Market'};
  const R=REG.filter(i=>sc.includes(i.sub)).map(i=>({id:i.id,n:i.n,type:T[i.k]||'Project',sub:i.sub}));return [...A,...R].filter((x,i,arr)=>arr.findIndex(y=>y.n===x.n)===i)}}

// ---------- 2. Messages: live arrivals and WhatsApp-style unread counts ----------
function paintUnread(){document.querySelectorAll('.thread .tdot').forEach(d=>{d.className='tcount';d.textContent='1'});
  document.querySelectorAll('.thread.unr .ttime').forEach(t=>t.classList.add('new'));
  const tb=document.querySelector('.tabs .tab .tbadge');if(tb)tb.classList.add('wa')}
(function css(){const s=document.createElement('style');s.textContent=`.tcount{min-width:22px;height:22px;border-radius:11px;background:#25D366;color:#fff;font-size:12px;font-weight:900;display:inline-flex;align-items:center;justify-content:center;padding:0 6px;flex:none}
 .thread.unr .ttime.new{color:#1DAA4F}.tbadge.wa{background:#25D366;color:#fff;border-radius:11px;min-width:20px;display:inline-block;text-align:center}
 .livetoast{position:fixed;left:12px;right:12px;top:64px;z-index:60;background:#fff;border-radius:14px;box-shadow:0 6px 24px rgba(0,0,0,.25);padding:12px 14px;display:flex;gap:10px;align-items:center;border-left:6px solid #25D366;max-width:520px;margin:0 auto}
 .btn{min-height:44px}.list-item .t1{font-size:15px}`;document.head.appendChild(s)})();
function showLive(d){document.querySelector('.livetoast')?.remove();const el=document.createElement('button');el.className='livetoast';el.dataset.a='liveOpen';el.dataset.v=d.id;
  el.innerHTML=`<span style="font-size:24px">💬</span><span class="grow" style="text-align:left"><span class="xs mut">New message · Mission 86</span><br><b class="sm">${esc(d.short||d.title)}</b></span><span class="tcount">1</span>`;document.body.appendChild(el);setTimeout(()=>el.remove(),7000)}
EXT.liveOpen=id=>{document.querySelector('.livetoast')?.remove();closeAll();V.tab=0;render();const b=document.createElement('button');b.dataset.a='thr';b.dataset.v='dir:'+id;b.style.display='none';document.body.appendChild(b);b.click();b.remove()};
setInterval(()=>{if(!S.user||typeof liveTick!=='function')return;const f=liveTick();if(!f.length)return;S.toasted=[...new Set([...(S.toasted||[]),...f.map(d=>d.id)])];showLive(f[f.length-1]);
  const busy=document.activeElement&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);if(!busy&&!document.querySelector('.sheet'))render();else refreshTop()},4000);

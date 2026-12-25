/* CivicTrack field app, v12 (layered on field18):
   sign-in fixes, simpler LC1/LC2 messages and actions with range answers, smart outcome checks with maintenance,
   visit calendar with the days left in the quarter, a profile photo kept on the phone, camera that stamps time and place,
   pictures for "Learn the words", and "why it matters" that fits each kind of asset. */

// ---------- Names that must not be localised (the council list shows every council by its own name) ----------
const noLoc=s=>String(s).replace(/Mukono/g,'Muk<span></span>ono').replace(/MUKONO/g,'MUK<span></span>ONO');
councilCard=function(c){return `<button class="role" data-a="pickCouncil" data-v="${c.id}" style="${c.id===CID?'border-color:var(--g)':''}"><span class="ic">${c.type==='city'?'🏙️':'📍'}</span><span class="grow"><b>${noLoc(esc(c.n))}</b><br><span class="sm mut">${c.pop.toLocaleString()} people (Census 2024) · ${c.counts.subs} ${c.type==='city'?'divisions':'sub-counties'}</span></span><span class="mut">›</span></button>`};
welcomeBack=(function(orig){return function(){return orig().replace(/(<span class="sm mut">[^<]*· )([^<]*)(<\/span>)/g,(m,a,b,c)=>a+noLoc(b)+c)}})(welcomeBack);

// ---------- LC1 sign-in: pick the village from the list (type it only if it is missing) ----------
const _lv19=loginView;loginView=function(){let h=_lv19();if(!(V.login&&V.login.role==='lc1'))return h;
  return h.replace(/<input class="in" id="pvil" list="vlist"[^>]*><datalist id="vlist">([\s\S]*?)<\/datalist>/,(m,opts)=>{const vs=[...opts.matchAll(/value="([^"]*)"/g)].map(x=>x[1]);if(!vs.length)return m;
    return `<select class="in" id="pvilsel">${vs.map(v=>`<option value="${v}">${v}</option>`).join('')}<option value="__other">My village is not on the list</option></select><input class="in" id="pvil" type="hidden" value="${vs[0]}" placeholder="Type your village name" style="margin-top:6px">`}).replace(/Village · type yours or pick from (\d+) listed/,'Village · pick from $1 listed')};
document.addEventListener('change',e=>{if(!e.target||e.target.id!=='pvilsel')return;const inp=$('#pvil');if(!inp)return;
  if(e.target.value==='__other'){inp.type='text';inp.value='';inp.focus()}else{inp.type='hidden';inp.value=e.target.value}});

// ---------- Profile photo: kept on this phone, so it is never lost when the shared store syncs ----------
const AV_KEY=()=>'ctAvatar:'+myUK();
const avatarOf=()=>{try{return localStorage.getItem(AV_KEY())||''}catch(e){return ''}};
document.addEventListener('change',async e=>{if(!e.target||(e.target.id!=='profph'&&e.target.id!=='profcam'))return;e.stopImmediatePropagation();const f=e.target.files&&e.target.files[0];if(!f)return;
  const src=await compress(f,320);let ok=true;try{localStorage.setItem(AV_KEY(),src)}catch(err){ok=false}
  if(!ok){toast('Phone storage is full: photo not saved');return}render();refreshTop();toast('Profile photo saved ✓')},true);
profOf=(function(orig){return function(uk){const p=orig(uk);const a=(!uk||uk===myUK())?avatarOf():'';return a?{...p,photos:[a]}:p}})(profOf);
const _pc19=profileCard;profileCard=function(){return _pc19().replace(/<label class="btn ghost sm" style="cursor:pointer;margin-top:6px">([^<]*)<input type="file" accept="image\/\*" id="profph" style="display:none"><\/label>/,
  (m,l)=>`<div class="btns" style="margin-top:6px"><label class="btn y sm" style="cursor:pointer">📷 Take a photo<input type="file" accept="image/*" capture="user" id="profcam" style="display:none"></label><label class="btn ghost sm" style="cursor:pointer">🖼️ ${avatarOf()?'Change':'Choose'} photo<input type="file" accept="image/*" id="profph" style="display:none"></label></div><div class="xs mut" style="margin-top:4px">Your photo stays on this phone.</div>`)};

// ---------- Camera: ask for the phone's location as soon as it opens, keep trying, and stamp time and place ----------
const LASTPOS='ctLastPos';
CAM.status='Finding your location…';
camStart=(function(orig){return function(){CAM.opened=Date.now();CAM.status='Finding your location…';
  try{const lp=JSON.parse(sessionStorage.getItem(LASTPOS)||'null');if(lp&&Date.now()-lp.t<120000)CAM.pos=lp}catch(e){}
  orig();
  const ok=p=>{CAM.pos={lat:p.coords.latitude,lng:p.coords.longitude,acc:Math.round(p.coords.accuracy||0),t:Date.now()};CAM.status='';try{sessionStorage.setItem(LASTPOS,JSON.stringify(CAM.pos))}catch(e){}};
  const bad=err=>{CAM.status=err&&err.code===1?'Location is off for CivicTrack: allow location in your browser settings':'Still finding your location… stand in the open';};
  if(navigator.geolocation){try{navigator.geolocation.getCurrentPosition(ok,bad,{enableHighAccuracy:false,timeout:10000,maximumAge:120000})}catch(e){}
    if(CAM.watch!=null)try{navigator.geolocation.clearWatch(CAM.watch)}catch(e){}
    try{CAM.watch=navigator.geolocation.watchPosition(ok,bad,{enableHighAccuracy:true,timeout:20000,maximumAge:30000})}catch(e){}
    clearInterval(CAM.retry);CAM.retry=setInterval(()=>{if(!$('#camv')){clearInterval(CAM.retry);return}if(!CAM.pos)try{navigator.geolocation.getCurrentPosition(ok,bad,{enableHighAccuracy:true,timeout:15000,maximumAge:60000})}catch(e){}},8000)}
  else CAM.status='This phone cannot share its location';
  const tk=setInterval(()=>{const el=$('#camst');if(!el){clearInterval(tk);return}if(CAM.status&&!CAM.pos)el.innerHTML+=`<br><span style="color:#ffd666">${esc(CAM.status)}</span>`;else if(CAM.pos&&CAM.pos.acc)el.innerHTML+=` <span style="opacity:.8">(±${CAM.pos.acc} m)</span>`},1000)}})(camStart);
burnStamp=(function(orig){return function(cv,s){orig(cv,s);const g=cv.getContext('2d'),h=Math.round(cv.width*0.11);if(CAM.opened){g.font=`500 ${Math.round(h*0.22)}px Inter,sans-serif`;g.fillStyle='rgba(255,255,255,.85)';
  const o=new Date(CAM.opened);g.fillText('Camera opened '+o.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})+' · CivicTrack',h*0.25,cv.height-h-6)}}})(burnStamp);
// Photos for asset checks go with the check, not with a message step.
const PEND_PH={};
camSave=(function(orig){return function(id,i,src,meta){if(String(id).startsWith('asset~')){const aid=id.slice(6);(PEND_PH[aid]=PEND_PH[aid]||[]).push({src,meta});camStop();goBack();refreshTop();toast('Photo added to this check ✓');return}return orig(id,i,src,meta)}})(camSave);
stepState=(function(orig){return function(d,uk){if(d&&String(d.id).startsWith('asset~'))return {};return orig(d,uk)}})(stepState);

// ---------- Smart outcome checks: answers in words and ranges, maintenance with a note ----------
// One check sheet for every asset: register items, big projects and facilities added by leaders
function anyAsset(id){const R=(typeof regMine==='function'?[...REG,...XD('regOwn',[])]:[]).find(x=>x.id===id);if(R)return R;
  const A=(typeof ASSETS!=='undefined'?ASSETS:[]).find(x=>x.id===id);if(A)return {...A,k:null,big:true};
  const P=(typeof PROJECTS!=='undefined'?PROJECTS:[]).find(x=>x.id===id);if(P)return {...P,k:null,big:true};
  if(String(id).startsWith('sal:')){const s=(SEED.sal||[]).find(x=>'sal:'+x.id===id);if(s)return {id,n:s.fac,sub:s.sub,type:/HC|Hospital/i.test(s.fac)?'Health':'School'}}
  const mine=Object.values(XD('myFac',{})).flat().find(x=>x.id===id);return mine||null}
regItemSheet=function(id){const it=anyAsset(id);if(!it)return '<div class="card sm">Not found.</div>';
  const kind=smartKind(it),S=SMART[kind]||SMART.other,hist=regChecks()[id]||[],last=hist[0],st=regStatus(it),e=it.era!=null?regEra(it):null,T=REG_TYPES[it.k]||{ic:'🏗️',t:it.type||'Project'};
  const ph=PEND_PH[id]||[];
  const todo=last?S.q.filter(([k,,opts,flag])=>{const v=last.ans[k];if(v==null)return false;if(flag===2)return (v||[]).some(x=>x>0);return v>0&&opts[v]!=='Not known'}).map(([k,q,opts,flag])=>{const v=last.ans[k];const a=flag===2?v.filter(x=>x>0).map(i=>opts[i]).join(', '):opts[v];
    return `<div class="brow" style="align-items:flex-start"><span style="font-size:18px">👉</span><div class="grow sm"><b>${esc(q.replace(/\?$/,''))}:</b> ${esc(a)}.<br>${esc(SMART_DO[k]||SMART_DO.maint)}</div></div>`}).join(''):'';
  return `<div class="card"><div style="display:flex;gap:12px;align-items:center"><div class="av" style="background:${RG_COL[st]||'var(--n-400)'};width:52px;height:52px;font-size:26px">${T.ic}</div><div class="grow"><b style="font-size:17px">${esc(it.n)}</b><div class="xs mut">${[T.t,it.lvl,it.km,it.own,subName(it.sub)].filter(Boolean).map(esc).join(' · ')}</div></div></div>
    <div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap"><span class="chip" style="background:${RG_COL[st]||'var(--n-400)'};color:#fff">${esc(st)}</span>${it.era!==undefined?eraBadge(it):''}</div>
    ${it.work?`<p class="sm" style="margin:8px 0 0">${esc(it.work)}</p>`:''}${it.note?`<p class="sm" style="margin:6px 0 0">${esc(it.note)}</p>`:''}
    <p class="sm" style="margin:8px 0 0">💡 ${esc(S.why)}</p>
    ${isPastNDP(e)?`<p class="xs" style="margin:8px 0 0;background:#fffbe6;padding:8px;border-radius:8px">🏛 Built under ${esc(NDP_ERA[e])}${e===23?' (ESTIMATE)':''}. Government has invested here. Is it delivering what it was built for?</p>`:''}
    ${it.era===null?`<details style="margin-top:8px"><summary class="xs" style="cursor:pointer;font-weight:700">Do you know when it was built?</summary><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">${[0,1,2,3,4].map(k=>`<button class="btn ghost sm" data-a="regEra" data-v="${it.id}|${k}">${esc(NDP_ERA[k])}</button>`).join('')}</div></details>`:''}</div>
   <div class="card"><b>Check what it delivers</b><p class="xs mut" style="margin:2px 0 0">Tap the answers. Skip any you cannot see.</p>${smartForm(kind,null,'sq')}
    <div class="btns" style="margin-top:12px"><button class="btn ghost sm" data-a="open" data-v="cam:asset~${esc(id)}|0">📷 Take a photo${ph.length?` (${ph.length})`:''}</button></div>
    <details style="margin-top:8px"><summary class="xs" style="cursor:pointer;font-weight:700">Add a general note (only if needed)</summary><textarea class="in" id="rqnote" rows="2" placeholder="What you saw, who you spoke to"></textarea></details>
    <button class="btn y" style="width:100%;margin-top:12px;min-height:50px" data-a="regSave" data-v="${esc(id)}">Save What I Found</button></div>
   ${todo?`<div class="card" style="border-left:5px solid var(--warn-ink)"><b>What you can do</b>${todo}<button class="btn ghost" style="width:100%;margin-top:8px;min-height:48px" data-a="regHelp" data-v="${esc(id)}">Ask Mission 86 for help with this</button></div>`:last?`<div class="card sm" style="border-left:5px solid var(--ok)">✓ Working well at the last check. Check again next quarter.</div>`:''}
   ${hist.length?`<div class="sec">Checks so far · ${hist.length}</div><div class="card" style="padding:2px 12px">${hist.slice(0,6).map(h=>`<div class="brow" style="align-items:flex-start"><span class="chip" style="background:${RG_COL[h.status]||'var(--n-400)'};color:#fff">${esc(h.status)}</span><span class="grow xs">${esc(h.by)}${h.txt?'<br>'+esc(h.txt):''}${h.note?'<br>'+esc(h.note):''}${(h.photos||[]).length?'<br>📷 '+h.photos.length+' photo(s)':''}</span><span class="xs mut">${ago(h.ts)}</span></div>`).join('')}</div>`:''}
   <p class="xs mut">Source: ${it.own==='Added by a leader'?'added by a leader in CivicTrack':it.big?'the council\'s project records':esc(((REG_SRC[it.src]||REG_SRC[REG_COUNCIL])||[''])[0])}. Answers are <span class="chip c-demo">DEMO</span> until real checks replace them.</p>`};
const VKIND={health:'health',school:'school',road:'road',secroad:'road',water:'water',livewater:'water',market:'market',landing:'market',agro:'agro',energy:'energy',env:'other',other:'other'};
EXT.regSave=id=>{const it=anyAsset(id);if(!it)return;const kind=smartKind(it),{ans,notes}=smartRead(kind,'sq');if(!Object.keys(ans).length){toast('Tap at least one answer');return}
  const status=smartStatus(kind,ans),txt=smartText(kind,ans),note=($('#rqnote')?.value||'').trim(),photos=(PEND_PH[id]||[]).map(p=>p.src),meta=(PEND_PH[id]||[]).map(p=>p.meta);delete PEND_PH[id];
  const all=regChecks();(all[id]=all[id]||[]).unshift({ts:Date.now(),uk:myUK(),by:byLine(),role:role(),sub:it.sub||scope()[0],kind,ans,notes,status,txt,note,photos,meta});
  XD('visits',[]).unshift({id:'vi'+Date.now(),uk:myUK(),by:byLine(),role:role(),fac:id,n:it.n,sub:it.sub||scope()[0],kind:VKIND[kind]||'other',smart:true,status,txt,ts:Date.now(),ok:[]});
  save();refreshTop();toast('Saved ✓ '+status)};
// Visits and project pages open the same check
const _sh19=sheetHTML;sheetHTML=function(key){
  if(S.user&&key.startsWith('visit:')){const id=key.slice(6);if(anyAsset(id))return mSheet('reg:'+id,'Check a Facility',regItemSheet(id))}
  let h=_sh19(key);
  if(S.user&&typeof h==='string'&&/^(asset|proj):/.test(key)){const id=key.split(':')[1],it=anyAsset(id);
    if(it){const kind=smartKind(it),S2=SMART[kind]||SMART.other,last=(regChecks()[id]||[])[0];
      h=h.replace(/<div class="sh-body[^"]*">/,m=>m+`<div class="card" style="border-left:5px solid var(--g)"><b>What it should deliver</b><p class="sm" style="margin:4px 0 0">${esc(S2.why)}</p>
        <div class="xs mut" style="margin-top:6px">${S2.q.map(q=>esc(q[1].replace(/\?$/,''))).join(' · ')}</div>
        ${last?`<p class="sm" style="margin:6px 0 0"><span class="chip" style="background:${RG_COL[last.status]||'var(--n-400)'};color:#fff">${esc(last.status)}</span> last checked ${ago(last.ts)} by ${esc(last.by)}</p>`:'<p class="sm" style="margin:6px 0 0">Not checked yet.</p>'}
        <button class="btn y" style="width:100%;margin-top:8px;min-height:48px" data-a="open" data-v="reg:${esc(id)}">Check It Now</button></div>`)}}
  return h};
// Why it matters, by what the project is (a valley tank is about water for animals, not roads)
const WHY_KIND={health:SMART.health.why,school:SMART.school.why,road:SMART.road.why,secroad:SMART.secroad.why,water:SMART.water.why,livewater:SMART.livewater.why,market:SMART.market.why,landing:SMART.landing.why,agro:SMART.agro.why,energy:SMART.energy.why,env:SMART.env.why,other:SMART.other.why};
(function(){if(typeof ALERTS==='undefined'||typeof ALERT_WHY==='undefined')return;const PJ=(typeof PROJECTS_ALL!=='undefined'?PROJECTS_ALL:(typeof PROJECTS!=='undefined'?PROJECTS:[]));
  ALERTS.forEach(a=>{const p=a.pj&&PJ.find(x=>x.id===a.pj);if(p)ALERT_WHY[a.id]=WHY_KIND[smartKind({n:p.n,type:p.type})]||ALERT_WHY[a.id]})})();

// Project report form: the six outcome checks become answers in words and ranges
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-a="submit"]');if(!b)return;const r=smartRead('other','oc');window._ocx=Object.keys(r.ans).length?r:null;window._ocxT=Date.now();
  setTimeout(()=>{if(!window._ocx)return;const rp=(D.reports||[])[0];if(rp&&Date.now()-rp.ts<3000&&!rp.ocx){rp.ocx=window._ocx;rp.ocxt=smartText('other',window._ocx.ans);save()}window._ocx=null},400)},true);
const _rf19=sheetHTML;sheetHTML=function(key){let h=_rf19(key);if(typeof h==='string'&&h.includes('class="checks"')&&h.includes('class="roc"'))
  h=h.replace(/<label class="f">Outcome checks<\/label><div class="checks">[\s\S]*?<\/div>/,`<label class="f">Outcome checks</label><div class="card" style="padding:4px 12px">${smartForm('other',null,'oc')}</div>`);return h};

// ---------- Visits: the quarter as a calendar, with the days left ----------
const FYQ=(t=Date.now())=>{const d=new Date(t),m=d.getMonth(),y=d.getFullYear(),q=m>=6?Math.floor((m-6)/3)+1:Math.floor((m+6)/3)+1,fy=m>=6?`${y}/${String(y+1).slice(2)}`:`${y-1}/${String(y).slice(2)}`;
  const s=new Date(y,Math.floor(m/3)*3,1),e=new Date(y,Math.floor(m/3)*3+3,0,23,59,59);return {q,fy,s,e,label:`Q${q} FY${fy}`}};
qLabel=(t=Date.now())=>{const f=FYQ(t);return `${f.label} (${f.s.toLocaleDateString('en-GB',{month:'short'})}–${f.e.toLocaleDateString('en-GB',{month:'short'})})`};
function visitCalendar(){const f=FYQ(),now=Date.now(),days=Math.ceil((f.e-now)/864e5),tot=Math.round((f.e-f.s)/864e5),gone=tot-days,pct=Math.min(100,Math.max(0,gone/tot*100));
  const need=planTotal(),done=planDone(),left=Math.max(0,need-done),wk=Math.max(1,Math.ceil(days/7));
  const months=[0,1,2].map(i=>new Date(f.s.getFullYear(),f.s.getMonth()+i,1));
  const mine=visitsThisQ(myUK());
  return `<div class="card" style="border-left:5px solid ${left&&days<15?'var(--bad)':'var(--g)'}"><div class="xs mut" style="font-weight:800">${esc(f.label)} · TODAY ${new Date().toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})}</div>
   <div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:4px"><b style="font-size:26px">${days} day${days===1?'':'s'}</b><span class="sm">left before the quarter closes on ${f.e.toLocaleDateString('en-GB',{day:'numeric',month:'short'})}</span></div>
   <div style="position:relative;height:30px;margin-top:8px;border-radius:8px;overflow:hidden;background:var(--n-100,#f1f1f1);display:flex">${months.map(m=>`<div style="flex:1;border-right:2px solid #fff;font-size:11px;font-weight:700;padding:7px 6px;color:var(--n-600)">${m.toLocaleDateString('en-GB',{month:'short'})}</div>`).join('')}
    <div style="position:absolute;left:0;top:0;bottom:0;width:${pct}%;background:rgba(0,135,81,.18)"></div><div style="position:absolute;left:calc(${pct}% - 1px);top:0;bottom:0;width:3px;background:var(--bad)"></div>
    ${mine.map(v=>{const p=Math.min(100,Math.max(0,(v.ts-f.s)/(f.e-f.s)*100));return `<div title="${esc(v.n)}" style="position:absolute;left:calc(${p}% - 5px);bottom:3px;width:10px;height:10px;border-radius:50%;background:var(--g);border:2px solid #fff"></div>`}).join('')}</div>
   <div class="xs mut" style="margin-top:4px">Red line = today · green dots = your visits</div>
   <p class="sm" style="margin:8px 0 0">${left?`<b>${left} more visit${left>1?'s':''}</b> needed: about <b>${Math.ceil(left/wk)} a week</b> to finish on time.`:'✓ All visits for this quarter are done. Thank you.'}</p></div>`}
const _vs19=visitsSheet;visitsSheet=function(){return visitCalendar()+_vs19()};

// ---------- LC1/LC2: a short message, then Take Action (the full detail is one tap away) ----------
const MSG_IC=d=>{const t=((d.title||'')+' '+(d.prog||'')+' '+(d.id||'')).toLowerCase();return /coffee/.test(t)?'☕':/drip|bottle/.test(t)?'💧':/school|pupil|term/.test(t)?'🏫':/immun|vaccin/.test(t)?'💉':/water point|borehole|water/.test(t)?'🚰':/road/.test(t)?'🛣️':/tree|wetland|nrecc/.test(t)?'🌳':/fish/.test(t)?'🐟':/pasture|cattle|milk/.test(t)?'🐄':/zone|crop|agro/.test(t)?'🌱':/health|birth|medicine|drug/.test(t)?'🏥':/youth|skill/.test(t)?'🧰':/market|clean/.test(t)?'🧹':/tour/.test(t)?'📷':/mine|quarr/.test(t)?'⛏️':/secur/.test(t)?'🛡️':'📢'};
const firstSent=(s,max)=>{s=String(s||'').trim();const m=s.match(/^[^.!?]+[.!?]/);let r=m?m[0]:s;if(r.length>(max||170))r=r.slice(0,(max||170)-1).replace(/\s+\S*$/,'')+'…';return r};
function simpleTop(d){const due=d.due?new Date(d.due).toLocaleDateString('en-GB',{day:'numeric',month:'short'}):'';const b=budgetOf(d);
  return `<div class="bubble" style="max-width:100%"><div class="xs bfrom">Mission 86</div><div style="display:flex;gap:10px;align-items:flex-start"><span style="font-size:34px;line-height:1">${MSG_IC(d)}</span>
   <div class="grow"><div style="font-weight:800;font-size:16px">${esc(d.short||d.title)}</div><div class="sm" style="margin-top:4px">${esc(d.simple||firstSent(d.body))}</div></div></div>
   <div class="xs" style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap">${due?`<span class="chip">📅 By ${esc(due)}</span>`:''}<span class="chip ${b.has?'c-ok':''}">${b.has?'💰 Has a budget':'No budget needed'}</span></div>
   ${d.why?`<div class="sm" style="margin-top:8px">💡 ${esc(firstSent(d.why,140))}</div>`:''}</div>`}
const _dirSh19=sheetHTML;sheetHTML=function(key){let h=_dirSh19(key);if(!(S.user&&simpleSeat()&&typeof h==='string'&&key.startsWith('dir:')))return h;
  const d=allDirectives(D).find(x=>x.id===key.slice(4));if(!d)return h;
  const bodyAt=h.indexOf('<div class="sh-body chatbg">');if(bodyAt<0)return h;const head=h.slice(0,bodyAt+'<div class="sh-body chatbg">'.length);
  const firstBub=h.indexOf('<div class="bubble ',bodyAt),botAt=h.indexOf('<div class="bubble bot',bodyAt),acrossAt=h.indexOf('<details class="card" style="margin-top:10px"><summary class="sm" style="font-weight:800;cursor:pointer">Across',bodyAt),rbAt=h.indexOf('<div class="replybox"',bodyAt);
  const endChat=[acrossAt,rbAt].filter(x=>x>0).sort((a,b)=>a-b)[0]||h.length-12;
  const chat=botAt>0&&botAt<endChat?h.slice(botAt,endChat):'';
  const more=h.slice(bodyAt+'<div class="sh-body chatbg">'.length,botAt>0?botAt:endChat);
  const sp=stepsProgress(d,myUK());
  return head+simpleTop(d)+chat+`<div class="replybox" id="replybox" style="text-align:center"><button class="btn y" style="width:100%;min-height:56px;font-size:17px" data-a="open" data-v="act:${esc(d.id)}">Take Action ›</button>
    <div class="xs mut" style="margin-top:6px">${sp.total?`${sp.done} of ${sp.total} steps done · `:''}<button class="linkbtn xs" data-a="open" data-v="words">What do the words mean?</button></div></div>
    <details class="card" style="margin-top:10px"><summary class="xs" style="font-weight:700;cursor:pointer">More about this message</summary>${more}</details></div></div>`};
// Action page for LC1/LC2: one step at a time, big buttons, numbers as ranges
const RANGES=[['0–10',5],['11–25',18],['26–50',38],['51–100',75],['101–200',150],['Over 200',250]];
const rangeChips=(name,cur)=>chipCSS+`<div class="sq" style="margin-top:6px"><div class="opts">${RANGES.map(([l,v],i)=>`<label><input type="radio" name="${name}" value="${v}" data-rl="${l}" ${cur===l?'checked':''}>${l}</label>`).join('')}</div></div>`;
function simpleSteps(d){const me=myUK(),S0=stepsOf(d),st=stepState(d,me),pr=stepsProgress(d,me);
  return `<div class="card"><div style="display:flex;justify-content:space-between;align-items:center"><b>Steps</b><span class="sm"><b>${pr.done}</b> of ${pr.total} done</span></div>
   <div style="height:8px;border-radius:4px;background:var(--n-100,#eee);margin-top:6px;overflow:hidden"><div style="height:100%;width:${pr.total?pr.done/pr.total*100:0}%;background:var(--g)"></div></div>
   ${S0.map((s,i)=>{const x=st[i]||{},kind=s[1],done=stepDone(x,kind),meta=x.meta||[],ph=x.photos||[];let body='';
     if(x.st==='skip'||x.st==='alt')body=`<div class="xs" style="margin-top:4px"><span class="chip c-warn">${x.st==='skip'?'Skipped':'Done another way'}</span> ${esc(x.note||'')}</div>`;
     else if(kind==='photo')body=`${ph.length?`<div class="photos" style="margin-top:6px">${ph.map(p=>`<img src="${p}" alt="">`).join('')}</div>`:''}<button class="btn y" style="width:100%;margin-top:8px;min-height:50px" data-a="open" data-v="cam:${esc(d.id)}|${i}">📷 ${ph.length?'Add another photo':'Take Photo'}</button>`;
     else if(kind==='note')body=`<div class="btns" style="margin-top:6px"><input class="in" id="stt_${i}" value="${esc(x.note||'')}" placeholder="A few words"><button class="btn ghost" data-a="stepVal" data-v="${esc(d.id)}|${i}">Save</button></div>`;
     else if(kind==='count')body=`<div class="xs mut" style="margin-top:6px">About how many?</div>${rangeChips('str_'+i,x.rng)}<input type="hidden" id="stn_${i}" value="${x.n??''}"><button class="btn ghost" style="margin-top:6px" data-a="stepVal" data-v="${esc(d.id)}|${i}">Save</button>`;
     else if(kind==='households'){const homes=distinctHomes(meta);
       body=`<div class="xs mut" style="margin-top:6px">About how many homes took part?</div>${rangeChips('srh_'+i,x.rng)}<input type="hidden" id="sts_${i}" value="${x.seen??''}"><input type="hidden" id="stc_${i}" value="${x.council??''}">
        <div class="sm" style="margin-top:8px">Photograph <b>5 different homes</b>: ${[0,1,2,3,4].map(k=>k<homes?'🟢':'⚪').join('')}</div>
        <div class="btns" style="margin-top:6px"><button class="btn ghost" data-a="stepRange" data-v="${esc(d.id)}|${i}">Save</button><button class="btn y" data-a="open" data-v="cam:${esc(d.id)}|${i}">📷 Photo of a Home</button></div>`}
     const other=done&&!x.st?'':`<details style="margin-top:6px"><summary class="xs mut" style="cursor:pointer">Can't do this step?</summary><div class="btns" style="margin-top:6px"><input class="in" id="sto_${i}" placeholder="Say why in a few words"><button class="btn ghost sm" data-a="stepSkip" data-v="${esc(d.id)}|${i}|skip">Skip</button><button class="btn ghost sm" data-a="stepSkip" data-v="${esc(d.id)}|${i}|alt">Did it another way</button></div></details>`;
     return `<div style="padding:12px 0;border-top:1px solid var(--n-200,#eee)"><div style="display:flex;gap:10px;align-items:center"><div class="av soft" style="font-size:16px;${done?'background:var(--g);color:#fff':''}">${done?'✓':i+1}</div><b class="grow" style="font-size:15px">${esc(s[0])}</b></div>${body}${other}</div>`}).join('')}</div>`}
document.addEventListener('change',e=>{const el=e.target;if(!el||!el.name)return;let m=el.name.match(/^str_(\d+)$/);if(m){const h=$('#stn_'+m[1]);if(h)h.value=el.value}
  m=el.name.match(/^srh_(\d+)$/);if(m){const t=+el.value,s=$('#sts_'+m[1]),c=$('#stc_'+m[1]);if(s)s.value=Math.min(5,t);if(c)c.value=Math.max(0,t-Math.min(5,t))}});
EXT.stepRange=v=>{const [id,i]=v.split('|'),r=document.querySelector(`input[name="srh_${i}"]:checked`);if(!r){toast('Tap about how many homes');return}const t=+r.value;
  stSet(id,+i,{seen:Math.min(5,t),council:Math.max(0,t-Math.min(5,t)),rng:r.dataset.rl});refreshTop();toast('Saved ✓')};
const _sv19=EXT.stepVal;EXT.stepVal=v=>{const [id,i]=v.split('|'),r=document.querySelector(`input[name="str_${i}"]:checked`);_sv19(v);if(r)stSet(id,+i,{rng:r.dataset.rl})};
// Simple reply: numbers as ranges
simpleReply=(function(orig){return function(d){let h=orig(d);const last=(D.dirResp[d.id]||[]).find(r=>r.uk===uKey());
  if(d.kind==='scale')h=h.replace(/<div class="grid g2" style="gap:8px;margin-top:8px"><div><label class="xs">([^<]*)<\/label><input class="in" type="number" min="0" id="sest"[^>]*><\/div><div><label class="xs">([^<]*)<\/label><input class="in" type="number" min="0" id="sn"[^>]*><\/div><\/div>/,
    (m,a,b)=>`<div class="xs mut" style="margin-top:10px;font-weight:700">About how many ${esc(a.toLowerCase())}?</div>${rangeChips('rsest',last?.estR)}<input type="hidden" id="sest" value="${last?.est??''}"><div class="xs mut" style="margin-top:8px;font-weight:700">About how many ${esc(b.toLowerCase())} so far?</div>${rangeChips('rsn',last?.nR)}<input type="hidden" id="sn" value="${last?.n??''}">`);
  else if(d.kind==='finite'&&(d.count||0)>3)h=h.replace(/<label class="xs" style="margin-top:8px;display:block">([^<]*)<\/label><input class="in" type="number" min="0" id="sn"[^>]*>/,(m,a)=>`<div class="xs mut" style="margin-top:10px;font-weight:700">About how many ${esc(a.toLowerCase())} so far?</div>${rangeChips('rsn',last?.nR)}<input type="hidden" id="sn" value="${last?.n??''}">`);
  return h}})(simpleReply);
document.addEventListener('change',e=>{const el=e.target;if(!el)return;if(el.name==='rsest'){const h=$('#sest');if(h)h.value=el.value}if(el.name==='rsn'){const h=$('#sn');if(h)h.value=el.value}});
const _ss19=EXT.simpleSend;EXT.simpleSend=id=>{const a=document.querySelector('input[name=rsest]:checked'),b=document.querySelector('input[name=rsn]:checked');
  // ranges: the count cannot be more than the total
  if(a&&b&&+b.value>+a.value){const h=$('#sn');if(h)h.value=a.value}
  _ss19(id);const r=(D.dirResp[id]||[])[0];if(r&&Date.now()-r.ts<2000){if(a)r.estR=a.dataset.rl;if(b)r.nR=b.dataset.rl;save()}};
const _act19=actSheet;actSheet=function(id){if(!simpleSeat())return _act19(id);const d=pseudoDir(id)||allDirectives(D).find(x=>x.id===id);if(!d)return _act19(id);
  const h=_act19(id),a=h.indexOf('<div class="replybox"');const reply=a>=0?h.slice(a):'';
  return `<div class="card" style="display:flex;gap:10px;align-items:center"><span style="font-size:30px">${MSG_IC(d)}</span><div class="grow"><b style="font-size:16px">${esc(d.short||d.title)}</b><div class="xs mut">${esc(progLabel(d))}</div></div></div>${simpleSteps(d)}${reply}`};

// ---------- Learn the words: pictures where they help, an emoji where enough, nothing where the word is plain ----------
const PIC={
 'Output':`<svg viewBox="0 0 220 90" width="100%" style="max-width:280px"><rect x="20" y="30" width="80" height="50" fill="#fff4c2" stroke="#000" stroke-width="2"/><polygon points="15,32 60,8 105,32" fill="#d90000"/><rect x="50" y="52" width="20" height="28" fill="#000"/><text x="120" y="55" font-size="13" font-family="Inter,sans-serif">A classroom</text><text x="120" y="72" font-size="13" font-family="Inter,sans-serif">is built</text></svg>`,
 'Outcome':`<svg viewBox="0 0 220 90" width="100%" style="max-width:280px"><rect x="10" y="12" width="90" height="56" rx="4" fill="#163" /><text x="22" y="45" fill="#fff" font-size="16" font-family="Inter,sans-serif">A B C</text>${[0,1,2].map(i=>`<circle cx="${25+i*30}" cy="80" r="8" fill="#e6a000"/>`).join('')}<text x="115" y="45" font-size="13" font-family="Inter,sans-serif">Children are</text><text x="115" y="62" font-size="13" font-family="Inter,sans-serif">learning</text></svg>`,
 'Tenfold Growth Strategy':`<svg viewBox="0 0 220 115" width="100%" style="max-width:260px"><rect x="20" y="88" width="30" height="10" fill="#008751"/><text x="14" y="82" font-size="11" font-family="Inter,sans-serif">$50bn</text><text x="18" y="108" font-size="10" font-family="Inter,sans-serif">2023</text><rect x="90" y="74" width="30" height="24" fill="#008751" opacity=".7"/><text x="86" y="68" font-size="11" font-family="Inter,sans-serif">today</text><rect x="160" y="10" width="30" height="88" fill="#e6a000"/><text x="150" y="8" font-size="11" font-family="Inter,sans-serif">$500bn</text><text x="160" y="108" font-size="10" font-family="Inter,sans-serif">2040</text></svg>`,
 'Cluster':`<svg viewBox="0 0 240 100" width="100%" style="max-width:300px"><rect x="95" y="8" width="50" height="22" rx="4" fill="#000"/><text x="120" y="23" fill="#fff" font-size="11" text-anchor="middle" font-family="Inter,sans-serif">NDP IV</text>${['Production','Enablers','Social','Governance'].map((t,i)=>`<line x1="120" y1="30" x2="${31+i*59}" y2="62" stroke="#999"/><rect x="${3+i*59}" y="62" width="56" height="26" rx="4" fill="#fff4c2" stroke="#e6a000"/><text x="${31+i*59}" y="79" font-size="9" text-anchor="middle" font-family="Inter,sans-serif">${t}</text>`).join('')}</svg>`};
const WORD_IC={'NDP IV':'📘','Cluster':'🧺','Programme':'📂','ATMS':'🚀','Tenfold Growth Strategy':'📈','Output':'🏗️','Outcome':'🌱','Task, suggestion, formal instruction':'📨','Proof':'📷','Mission 86':'🤝','PDMIS':'🗂️'};
wordsSheet=function(){return `<div class="card sm">Words used in government plans and meetings. Tap a word.</div><div class="card" style="padding:2px 12px">${WORDS.map(([w,d])=>`<details style="padding:12px 0;border-bottom:1px solid var(--n-200,#eee)"><summary style="font-weight:800;cursor:pointer;font-size:15px">${WORD_IC[w]?WORD_IC[w]+' ':''}${esc(w)}</summary>${PIC[w]?`<div style="margin:8px 0">${PIC[w]}</div>`:''}<p class="sm" style="margin:6px 0 0">${esc(d)}</p></details>`).join('')}</div>`};

render();

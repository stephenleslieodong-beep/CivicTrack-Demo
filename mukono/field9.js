/* CivicTrack field app · part 9: every message is a conversation.
   Acting logs a reply in the thread, CivicTrack answers with what is left, and the thread closes with thanks when done. */
const firstName=()=>(S.user?.name||'').replace(/^Hon\.\s*/,'').split(' ')[0]||'';
const BOT='CivicTrack';
const tick=(ts,read)=>`<div class="xs mut" style="text-align:right">${timeLbl(ts)} <span class="dtick">${read?'✓✓':'✓'}</span></div>`;
const inBub=(from,html,ts,cls='')=>`<div class="bubble ${cls}"><div class="xs bfrom">${esc(from)}</div>${html}<div class="xs mut" style="text-align:right">${timeLbl(ts)}</div></div>`;
const meBub=(html,ts)=>`<div class="bubble me">${html}${tick(ts,true)}</div>`;
const botBub=(html,ts,done)=>`<div class="bubble bot ${done?'ok':''}"><div class="xs bfrom">🤖 ${BOT}</div>${html}<div class="xs mut" style="text-align:right">${timeLbl(ts)}</div></div>`;
const closedBar=(txt)=>`<div class="closedbar" role="status">✅ ${txt}</div>`;

// What a single update means, and what is left after it
function dirStep(d,r){
  if(d.kind==='scale'){const p=r.est?Math.round((r.n||0)/r.est*100):0,need=Math.max(0,Math.ceil((r.est||0)*d.thr/100)-(r.n||0)),done=r.est>0&&p>=d.thr;
    return {done,txt:done?`Target reached: <b>${(r.n||0).toLocaleString()} of ${r.est.toLocaleString()} ${esc(d.unit)}</b> (${p}%, target ${d.thr}%).`:`Progress: <b>${(r.n||0).toLocaleString()} of ${(r.est||0).toLocaleString()} ${esc(d.unit)}</b> (${p}%).<br><b>Still to do:</b> about ${need.toLocaleString()} more to reach ${d.thr}%.`}}
  if(d.kind==='finite'){const n=r.n||0,done=n>=d.count;return {done,txt:done?`All <b>${d.count} ${esc(d.unit)}</b>: done.`:`Progress: <b>${n} of ${d.count} ${esc(d.unit)}</b>.<br><b>Still to do:</b> ${d.count-n} more.`}}
  const done=r.status==='Done';
  return {done,txt:done?'Activity completed.':r.status==='In progress'?'Marked <b>in progress</b>.<br><b>Still to do:</b> finish the activity, then send an update marked <b>Done</b> with what you did.':'Noted: you have <b>seen it</b>.<br><b>Still to do:</b> start the activity and send an update when there is progress.'}}
const LVL_NEXT={'Activity done':'When you can, show the <b>output</b> too (for example how many people took part or were trained).','Output delivered':'Later, tell us the <b>outcome</b>: what changed for people.','Outcome seen':''};

const _sh9b=sheetHTML;
sheetHTML=function(key){if(!key.startsWith('dir:'))return _sh9b(key);
  const id=key.slice(4),d=allDirectives(D).find(x=>x.id===id);if(!d)return '';
  if(!(S.seenDir||[]).includes(id)){S.seenDir=[...(S.seenDir||[]),id];save()}
  D.dirSeen=D.dirSeen||{};const o=(D.dirSeen[id]=D.dirSeen[id]||{});if(!o[uKey()]){o[uKey()]={by:byLine(),sub:scope()[0],ts:Date.now()};DB.save(D)}
  const M=MODES[d.mode||'request'],mine=(D.dirResp[id]||[]).filter(r=>r.uk===uKey()).slice().reverse(),last=mine[mine.length-1],st=dirState(d),f=dirFunnel(D,d),closed=!!last&&dirStep(d,last).done;
  const target=d.kind==='scale'?`at least <b>${d.thr}%</b> of the ${esc(d.baseLabel)}, counted by you`:d.kind==='finite'?`<b>${d.count} ${esc(d.unit)}</b>`:'<b>one activity</b>, done and reported';
  const extras=[d.atms?`<button class="btn ghost sm" data-a="open" data-v="atms:${d.atms}">Learn: ${esc(ATMS[d.atms].n)}</button>`:'',d.chain?`<button class="btn ghost sm" data-a="open" data-v="chain:${d.chain}">${esc(CHAINS[d.chain].n)}</button>`:'',d.chain==='coffee'&&d.tpl==='drip'?'<button class="btn ghost sm" data-a="open" data-v="irr">💧 Bottle-drip costs</button>':'',/asset/i.test(d.title)?'<button class="btn ghost sm" data-a="open" data-v="assets">🏗️ Asset Register</button>':'',/survey/i.test(d.title)?'<button class="btn ghost sm" data-a="newReport" data-v="survey">📋 Village survey</button>':''].filter(Boolean).join('');
  // the message
  let b=`<div class="xs mut chatmeta"><span class="chip ${d.priority==='High'?'c-bad':'c-warn'}">${esc(d.priority)} priority</span> <span class="chip ${M[1]}">${M[0]}</span>${d.sample?' <span class="chip c-demo">sample</span>':''}${d.due?` <span class="chip">Due ${esc(d.due)}</span>`:''}<div style="margin-top:4px">${esc(progLine(d.atms,d.prog))}</div></div>
  ${inBub(d.by,`<div class="sm" style="font-weight:800">${esc(d.title)}</div><div class="sm" style="margin-top:4px">${esc(d.body)}</div>${d.why?`<div class="why" style="margin:8px 0 0">💡 <b>Why it matters:</b> ${esc(d.why)}</div>`:''}<div class="sm" style="margin-top:8px">🎯 <b>Target:</b> ${target}.</div>${extras?`<div class="btns" style="margin-top:8px">${extras}</div>`:''}`,d.ts)}`;
  // opening prompt, so the leader always knows the next step
  b+=botBub(`<div class="sm">${mine.length?'Your updates are below.':`Reply here when you start. Each update you send gets an answer with what is left to do.`}</div>`,(o[uKey()]||{}).ts||d.ts);
  // each reply and CivicTrack's answer
  mine.forEach((r,i)=>{const s=dirStep(d,r),isLast=i===mine.length-1;
    b+=meBub(`<div class="sm"><span class="chip ${DSTAT.find(x=>x[0]===r.status)?.[1]||''}">${esc(s.done?'Done':r.status)}</span>${r.n!=null&&d.kind!=='single'?` <b>${r.n}${r.est?' of '+r.est:''} ${esc(d.unit||'')}</b>`:''}${r.lvl?` <span class="xs mut">· ${esc(r.lvl)}</span>`:''}</div>${r.note?`<div class="sm" style="margin-top:4px">${esc(r.note)}</div>`:''}`,r.ts);
    b+=botBub(`<div class="sm">Received ✓ ${s.txt}</div>${s.done?`<div class="sm" style="margin-top:6px"><b>Thank you${firstName()?', '+esc(firstName()):''}.</b> This ${M[0].toLowerCase()} is now closed.</div>`:isLast&&r.lvl&&LVL_NEXT[r.lvl]?`<div class="xs mut" style="margin-top:4px">${LVL_NEXT[r.lvl]}</div>`:''}<div class="xs mut" style="margin-top:4px">Shared with ${esc(d.by.split(' (')[0])} and Mission 86.</div>`,r.ts+1000,s.done)});
  // across Mukono, folded
  b+=`<details class="card" style="margin-top:10px"><summary class="sm" style="font-weight:800;cursor:pointer">Across Mukono: ${f.reported} of ${f.total} leaders reported</summary><div class="stat" style="margin-top:6px"><div><b>${f.delivered}</b><span class="xs mut">received</span></div><div><b>${f.started}</b><span class="xs mut">started</span></div><div><b>${f.reported}</b><span class="xs mut">reported</span></div><div><b>${f.met}</b><span class="xs mut">met target</span></div></div></details>`;
  // the same reply box every time, or a closed notice
  const reply=closed?closedBar(`Completed ${timeLbl(last.ts)}. Thank you. This conversation is closed.`):`<div class="replybox" id="replybox"><div class="row"><b class="sm grow">✍️ Your update</b><span class="xs mut">${mine.length?esc(st.next):'Not started'}</span></div>
     <label class="f">Status</label><select class="in" id="dstat">${DSTAT.map(([x])=>`<option ${(last?.status||'Acknowledged')===x?'selected':''}>${x}</option>`).join('')}</select>
     ${d.kind==='scale'?`<div class="row" style="gap:8px"><div class="grow"><label class="f">${esc(d.baseLabel[0].toUpperCase()+d.baseLabel.slice(1))} (your count)</label><input class="in" id="dest" type="number" inputmode="numeric" min="0" value="${last?.est||''}"></div><div class="grow"><label class="f">${esc(d.unit[0].toUpperCase()+d.unit.slice(1))} so far</label><input class="in" id="dn" type="number" inputmode="numeric" min="0" value="${last?.n||''}"></div></div>`:d.kind==='finite'?`<label class="f">${esc(d.unit[0].toUpperCase()+d.unit.slice(1))} so far (of ${d.count})</label><input class="in" id="dn" type="number" inputmode="numeric" min="0" max="${d.count}" value="${last?.n||''}">`:''}
     <label class="f">What changed so far?</label><select class="in" id="dlvl">${LEVELS.map(x=>`<option ${last?.lvl===x?'selected':''}>${x}</option>`).join('')}</select>
     <label class="f">What you did / evidence</label><textarea class="in" id="dnote" rows="2" placeholder="Who you worked with, where, what you need"></textarea>
     <button class="btn y" style="margin-top:10px;width:100%" data-a="dirSend" data-v="${id}">Send Update</button></div>`;
  return `<div class="sheet chat" data-key="${esc(key)}"><div class="sh-hdr"><button class="ibtn" data-a="back" aria-label="Back">←</button><h2>${esc(d.short||d.title)}</h2></div><div class="sh-body chatbg">${b}${reply}</div></div>`};

// After sending: stay in the conversation and show the answer
const _sdr9=sendDirResp;sendDirResp=function(id){const before=(D.dirResp[id]||[]).length;_sdr9(id);if((D.dirResp[id]||[]).length===before)return;refreshTop();
  const el=[...document.querySelectorAll('.sheet')].pop()?.querySelector('.sh-body');if(el)el.scrollTop=el.scrollHeight;
  const d=allDirectives(D).find(x=>x.id===id),r=(D.dirResp[id]||[])[0];toast(d&&r&&dirStep(d,r).done?'Done ✓ Thank you. Closed.':'Update sent ✓ See what is left below.')};
// Opening a conversation that has replies: jump to the latest
const _os9=openSheet;openSheet=function(key,fd){_os9(key,fd);if(key.startsWith('dir:')||key.startsWith('alert:')||key.startsWith('asset:')){const el=[...document.querySelectorAll('.sheet')].pop()?.querySelector('.sh-body');if(el&&el.querySelectorAll('.bubble.me').length)el.scrollTop=el.scrollHeight}};

// ---------- Alerts: a report sent from the message comes back into the same conversation ----------
const _sh9c=sheetHTML;
sheetHTML=function(key){let h=_sh9c(key);if(!key.startsWith('alert:'))return h;const id=key.slice(6),al=ALERTS.find(x=>x.id===id);if(!al)return h;
  const mine=[...allReports(D).filter(r=>r.uk===uKey()&&r.pj===al.pj),...allActions(D).filter(a=>a.uk===uKey()&&a.pj===al.pj)].sort((a,b)=>a.ts-b.ts);if(!mine.length)return h;
  const ver=mine.some(x=>D.verif[x.id]==='ok'),done=ver||mine.length>1;
  // add CivicTrack's answer after each of my reports
  let k=0;h=h.replace(/(<div class="bubble me">[\s\S]*?<\/div><\/div>)/g,m=>{const x=mine[k++];if(!x)return m;const okd=D.verif[x.id]==='ok';
    return m+botBub(`<div class="sm">Received ✓ ${okd?'Your report has been <b>verified</b>.':k===1&&!done?'<b>Still to do:</b> a second leader or a technical officer confirms it. You will see it here.':'Logged.'}</div>`,x.ts+1000,okd)});
  if(done)h=h.replace(/<div class="card"><b class="sm">Next step<\/b>[\s\S]*?Under To Do\.<\/p><\/div>/,closedBar(`${ver?'Verified':'Confirmed by more than one report'}. Thank you${firstName()?', '+esc(firstName()):''}. This conversation is closed.`));
  return h.replace('<div class="sheet"','<div class="sheet chat"').replace('<div class="sh-body">','<div class="sh-body chatbg">')};
// Remember the conversation a report was started from, and return to it after sending
document.addEventListener('click',e=>{const b=e.target.closest('[data-a="newReport"]');if(!b)return;const top=V.stack[V.stack.length-1]||'';V.fromThread=/^(alert|dir):/.test(top)?top:null},true);
const _sub9=submitReport;submitReport=async function(){const back=V.fromThread;await _sub9();V.fromThread=null;if(back&&S.user){setTimeout(()=>{openSheet(back);const el=[...document.querySelectorAll('.sheet')].pop()?.querySelector('.sh-body');if(el)el.scrollTop=el.scrollHeight},50)}};

// ---------- Facility status: answer and close until the next check ----------
const _sh9d=sheetHTML;
sheetHTML=function(key){let h=_sh9d(key);if(!key.startsWith('asset:'))return h;const a0=ASSETS.find(x=>x.id===key.slice(6));if(!a0)return h;const a=assetView(D,a0),pr=(D.assetPrompt||{})[a.id]||0;
  const mine=a.updates.find(u=>u.uk===uKey()&&u.ts>pr&&Date.now()-u.ts<30*864e5);if(!mine)return h;
  const ans=botBub(`<div class="sm">Received ✓ You reported <b>${esc(mine.status)}</b>${mine.needs?.length?`, needs ${esc(mine.needs.join(', ').toLowerCase())}`:''}. The custodian office and Mission 86 can see it. It is confirmed when a leader from another office agrees.</div><div class="sm" style="margin-top:6px"><b>Thank you${firstName()?', '+esc(firstName()):''}.</b> Nothing more is needed now. We will ask again in 3 months.</div>`,mine.ts+1000,true);
  return h.replace(/<div class="card"><b class="sm">Report what you see<\/b>[\s\S]*?Send Status<\/button><\/div>/,ans+closedBar('Status received. This check is closed until the next one.'))};
const _as9=EXT.assetSend;EXT.assetSend=v=>{_as9(v);refreshTop();const el=[...document.querySelectorAll('.sheet')].pop()?.querySelector('.sh-body');if(el)el.scrollTop=el.scrollHeight};


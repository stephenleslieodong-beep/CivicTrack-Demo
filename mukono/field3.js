/* CivicTrack field app · part 3: one Messages stream (no pop-ups), live updates from any tab,
   session that survives moving between pages, ATMS-first orientation. Loaded last. */

// ---------- Session: keep the leader signed in across pages and tabs (until log-out or 4 h idle) ----------
const LKEY='ctUser3last';
(function restore(){if(S.user)return;try{const L=JSON.parse(localStorage.getItem(LKEY));if(L&&L.user&&L.lastActive&&Date.now()-L.lastActive<IDLE_H*H){Object.assign(S,L);sessionStorage.setItem('ctUser3',JSON.stringify(S))}}catch(e){}})();
S.fired=S.fired||[];S.readAlerts=S.readAlerts||[];V.fired=S.fired;
const _save=save;
save=function(){_save();try{localStorage.setItem(LKEY,JSON.stringify(S.user?S:{user:null}))}catch(e){}refreshMsgs()};
touch=function(){if(!S.user)return;const n=Date.now();if(!S.lastActive||n-S.lastActive>60000){S.lastActive=n;sessionStorage.setItem('ctUser3',JSON.stringify(S));try{localStorage.setItem(LKEY,JSON.stringify(S))}catch(e){}}};

// ---------- No pop-ups: alerts and directives arrive as messages ----------
scheduleAlerts=function(){V.alertTimers.forEach(clearTimeout);V.alertTimers=ALERTS.filter(a=>!S.fired.includes(a.id)).map(a=>setTimeout(()=>showAlert(a),a.at*1000))};
showAlert=function(a){if(!S.user||S.fired.includes(a.id))return;S.fired.push(a.id);a.firedAt=Date.now();S.firedAt={...(S.firedAt||{}),[a.id]:Date.now()};save();toast('💬 New message: '+a.t)};
checkDirectives=function(){if(!S.user)return;markDelivered();const nd=myDirectives().filter(d=>!(S.toasted||[]).includes(d.id)&&!(S.seenDir||[]).includes(d.id));if(nd.length){S.toasted=[...(S.toasted||[]),...nd.map(d=>d.id)];sessionStorage.setItem('ctUser3',JSON.stringify(S));if(Date.now()-(V.loginAt||0)>3000)toast('💬 New message: '+(nd[0].short||nd[0].title))}};
function timeLbl(ts){const d=(Date.now()-ts)/864e5;if(d<1&&new Date(ts).getDate()===new Date().getDate())return new Date(ts).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});if(d<2)return 'Yesterday';if(d<7)return new Date(ts).toLocaleDateString('en-GB',{weekday:'short'});return new Date(ts).toLocaleDateString('en-GB',{day:'numeric',month:'short'})}
const unreadN=()=>threads().filter(t=>t.unread).length;

// ---------- Threads: everything that needs the leader's attention, newest first ----------
function threads(){if(!S.user)return [];const T=[],me=uKey();
  const myReps=allReports(D).filter(r=>r.uk===me),myActs=allActions(D).filter(a=>a.uk===me);
  // directives & requests
  myDirectives().forEach(d=>{const st=dirState(d),m=myResp(d);T.push({key:'dir:'+d.id,ic:'📢',c:d.priority==='High'?'var(--r)':ATMS_C(d.atms),title:d.short||d.title,sub:progLine(d.atms,d.prog),ts:m?.ts||d.ts,
    snip:m?`${st.prog} · ${st.next}`:d.body,st,unread:!(S.seenDir||[]).includes(d.id),mode:d.mode})});
  // alerts (formerly pop-ups)
  ALERTS.filter(al=>S.fired.includes(al.id)).forEach(al=>{const pj=PJ[al.pj],t0=(S.firedAt||{})[al.id]||0,did=[...myReps.filter(r=>r.pj===al.pj&&r.ts>=t0),...myActs.filter(a=>a.pj===al.pj&&a.ts>=t0)].sort((a,b)=>b.ts-a.ts);
    const seen=S.readAlerts.includes(al.id);
    T.push({key:'alert:'+al.id,ic:'🔔',c:'var(--info)',title:pj?.n||al.t,sub:progLine(PROG[pj?.prog]?.atms,pj?.prog),ts:did[0]?.ts||t0,
      snip:did.length?(D.verif[did[0].id]==='ok'?`Your report was verified. Done: ${did[0].t}`:`You reported (${did.length}) · Next: a second source verifies · ${did[0].t}`):al.t+': '+al.b,
      st:did.length?{done:D.verif[did[0].id]==='ok'||did.length>1,label:'Reported',cls:'c-blue'}:{done:false,label:al.k,cls:'c-warn'},unread:!seen})});
  // assets
  ASSETS.filter(a=>inScope(a.sub)).map(a=>assetView(D,a)).filter(a=>(D.assetPrompt||{})[a.id]||['Idle','Broken / needs repair'].includes(a.status)||(S.user.scope!=='all'&&(a.due||['Under-used','Not yet built'].includes(a.status)))).forEach(a=>{
    const pr=(D.assetPrompt||{})[a.id]||0,mine=a.updates.find(u=>u.uk===me&&u.ts>pr&&Date.now()-u.ts<30*864e5);
    T.push({key:'asset:'+a.id,ic:'🏗️',c:'var(--warn-ink)',title:a.n,sub:progLine('',ASSET_PROG[a.type]),ts:mine?.ts||pr||Date.now()-Math.min(a.lastDays,30)*864e5,
      snip:mine?`You reported: ${mine.status}${mine.needs?.length?' · needs '+mine.needs.join(', ').toLowerCase():''} · Next: check again in 3 months`:pr?`Mission 86 asks for a status update. Last record: ${a.status.toLowerCase()}.`:`Status update due: ${a.status.toLowerCase()}, last confirmed ${Math.round(a.lastDays)} days ago. Is it working?`,
      st:mine?{done:true,label:'Done',cls:'c-ok'}:{done:false,label:'Update due',cls:'c-warn'},unread:!mine&&(!(S.seenAsset||[]).includes(a.id)||pr>((S.seenAssetTs||{})[a.id]||0))})});
  // my own actions: follow-ups due, results logged
  myActs.filter(a=>a.expect).forEach(a=>{const r=actRes(a),due=!r&&a.followAt<=Date.now();if(!r&&!due)return;
    T.push({key:r?'act:'+a.id:'fup:'+a.id,ic:'✊🏾',c:'var(--g)',title:a.t,sub:progLine(a.atms||IND[a.ind]?.atms,a.prog||PJ[a.pj]?.prog),ts:r?.ts||a.followAt,
      snip:r?`Result logged: ${r.v}${r.n!=null?' · '+r.n:''}. Complete.`:`Did it work? You expected: ${a.expect}${a.expectN?' ('+a.expectN+')':''}`,st:r?{done:true,label:'Done',cls:'c-ok'}:{done:false,label:'Follow up',cls:'c-warn'},unread:!r})});
  // my reports: verification comes back as a status update
  myReps.filter(r=>!ALERTS.some(al=>S.fired.includes(al.id)&&al.pj===r.pj)).slice(0,8).forEach(r=>{const v=D.verif[r.id],pj=PJ[r.pj];
    T.push({key:'rep:'+r.id,ic:(KIND[r.k]||'📝 ').trim()||'📝',c:'var(--n-600)',title:r.t,sub:progLine(atmsOf(r),progOf(r)||pj?.prog),ts:r.ts,snip:v==='ok'?'Verified by a second source. Complete.':v==='flag'?'Flagged by Mission 86 · Next: add evidence or a photo':'Sent · Next: awaiting verification by a second source',
      st:v==='ok'?{done:true,label:'Verified',cls:'c-ok'}:v==='flag'?{done:false,label:'Flagged',cls:'c-bad'}:{done:false,label:'Sent',cls:'c-blue'},unread:v==='flag'})});
  // information requests
  D.reqs.filter(q=>q.uk===me).forEach(q=>{const ans=D.reqAns[q.id];T.push({key:'reqt:'+q.id,ic:'📨',c:'var(--g2)',title:'Request: '+q.what,sub:'Cluster 4 · Governance › Development Plan Implementation',ts:q.ts,snip:ans?'Answered: '+ans:`Sent to ${q.who} · Next: awaiting reply`,st:ans?{done:true,label:'Answered',cls:'c-ok'}:{done:false,label:'Waiting',cls:'c-blue'},unread:!!ans&&!(S.seenReq||[]).includes(q.id)})});
  // target questions
  Object.entries(D.tq||{}).forEach(([id,ops])=>{const o=ops.find(z=>z.by===byLine());if(!o)return;const x=TG[id],resp=(D.tqResp||{})[id];T.push({key:'tgt:'+id,ic:'🔍',c:'var(--warn-ink)',title:'Target: '+x.n,sub:'Cluster 4 · Governance › Development Plan Implementation',ts:o.ts,snip:resp?'District replied: '+resp:'Your view was sent · Next: await the District Planner\'s reply',st:resp?{done:true,label:'Replied',cls:'c-ok'}:{done:false,label:'Waiting',cls:'c-blue'},unread:!!resp&&!(S.seenTq||[]).includes(id)})});
  return T.sort((a,b)=>b.ts-a.ts)}
function messagesView(){const T=threads(),f=V.mf||'all',L=T.filter(t=>f==='all'||(f==='todo'?!t.st.done:t.st.done));const todo=T.filter(t=>!t.st.done).length;
  return `<div class="mchips">${[['todo','To Do',todo],['done','Done',T.length-todo],['all','All',T.length]].map(([k,n,c])=>`<button class="mchip ${f===k?'on':''}" data-a="mf" data-v="${k}">${n} <b>${c}</b></button>`).join('')}</div>
  <div class="threads">${L.map(t=>`<button class="thread ${t.unread?'unr':''}" data-a="thr" data-v="${esc(t.key)}"><div class="tav" style="background:${t.c}">${t.ic}</div><div class="tbody"><div class="trow"><b class="ttl">${esc(t.title)}</b><span class="ttime ${t.unread?'new':''}">${timeLbl(t.ts)}</span></div>
   <div class="tsub">${esc(t.sub)}</div><div class="trow"><span class="tsnip">${t.st.done?'<span class="dtick">✓✓</span> ':''}${esc(t.snip)}</span>${t.unread?'<span class="tdot"></span>':t.st.done?'':`<span class="chip ${t.st.cls}" style="flex:none">${esc(t.st.label)}</span>`}</div></div></button>`).join('')||`<p class="mut sm" style="padding:20px;text-align:center">${f==='todo'?'Nothing waiting for you. Well done.':'Nothing here yet.'}</p>`}</div>
  <p class="xs mut" style="padding:10px 14px">Every request, alert and update comes here, newest first. Open one to act; when you come back it shows what you did and the next step. Learn as you go under ATMS and NDP IV.</p>`}
function refreshMsgs(){if(!S.user)return;const pg=$('#pages');if(!pg)return;const sec=pg.querySelector('.page');if(sec){const st=sec.scrollTop;sec.innerHTML=messagesView();sec.scrollTop=st}
  const tab=document.querySelector('.tab');if(tab){const n=unreadN();tab.innerHTML='Messages'+(n?`<span class="tbadge">${n}</span>`:'')}}
EXT.thr=(v,el)=>{const [k,id]=v.split(':');
  if(k==='alert'&&!S.readAlerts.includes(id)){S.readAlerts.push(id)}
  if(k==='asset'){S.seenAsset=[...new Set([...(S.seenAsset||[]),id])];S.seenAssetTs={...(S.seenAssetTs||{}),[id]:Date.now()}}
  if(k==='tgt')S.seenTq=[...new Set([...(S.seenTq||[]),id])];if(k==='reqt')S.seenReq=[...new Set([...(S.seenReq||[]),id])];
  save();openSheet(v,!!el.closest('#detail'))};


// ---------- Sheets for alerts and requests (the "chat" view of a message) ----------
const _sh3=sheetHTML;
sheetHTML=function(key){const i=key.indexOf(':'),k=i<0?key:key.slice(0,i),id=i<0?'':key.slice(i+1);let t,b;
  const bubble=(from,txt,ts)=>`<div class="bubble"><div class="xs" style="font-weight:800;color:var(--info)">${esc(from)}</div><div class="sm">${esc(txt)}</div><div class="xs mut" style="text-align:right">${timeLbl(ts)}</div></div>`;
  if(k==='alert'){const al=ALERTS.find(x=>x.id===id),pj=PJ[al.pj],t0=(S.firedAt||{})[id]||Date.now();t=pj?.n||al.t;
    const mine=[...allReports(D).filter(r=>r.uk===uKey()&&r.pj===al.pj),...allActions(D).filter(a=>a.uk===uKey()&&a.pj===al.pj)].sort((a,b)=>a.ts-b.ts);
    b=`<div class="xs mut" style="margin:0 4px 6px">${esc(progLine(PROG[pj?.prog]?.atms,pj?.prog))}</div>${bubble('CivicTrack · '+al.k,al.t+'. '+al.b,t0)}
     <div class="why">💡 <b>Why it matters:</b> ${esc(ALERT_WHY[id]||'')}</div>
     ${mine.map(x=>`<div class="bubble me"><div class="sm">${esc(x.t)}</div><div class="xs mut" style="text-align:right">${timeLbl(x.ts)} ${D.verif[x.id]==='ok'?'<span class="dtick">✓✓ verified</span>':'✓ sent'}</div></div>`).join('')}
     <div class="card"><b class="sm">${mine.length?'Next step':'Act now'}</b><div class="btns" style="margin-top:8px"><button class="btn y sm" data-a="newReport" data-v="project:${al.pj}">📷 ${al.k==='Verify'?'Verify Now':'Report What You See'}</button>${pj?.casual?`<button class="btn ghost sm" data-a="newReport" data-v="recommend:${al.pj}">👷 Recommend Local Workers</button>`:''}<button class="btn ghost sm" data-a="open" data-v="proj:${al.pj}">Project Details</button>${pj&&PROG[pj.prog]?.atms?`<button class="btn ghost sm" data-a="open" data-v="atms:${PROG[pj.prog].atms}">Learn: ${esc(ATMS[PROG[pj.prog].atms].n)}</button>`:''}</div><p class="xs mut" style="margin-top:8px">Not now? Just go back. It stays in Messages under To Do.</p></div>`}
  else if(k==='reqt'){const q=D.reqs.find(x=>x.id===id);if(!q)return '';t='Information Request';const ans=D.reqAns[id];
    b=`<div class="bubble me"><div class="sm">${esc(q.what)}</div><div class="xs mut" style="text-align:right">To ${esc(q.who)} · ${esc(q.how)} · ${timeLbl(q.ts)} ✓</div></div>${ans?bubble(q.who,ans,Date.now()):'<p class="sm mut" style="text-align:center">Waiting for a reply. You will see it here.</p>'}`}
  else return _sh3(key);
  return `<div class="sheet" data-key="${esc(key)}"><div class="sh-hdr"><button class="ibtn" data-a="back" aria-label="Back">←</button><h2>${esc(t)}</h2></div><div class="sh-body">${b}</div></div>`};
// directive sheet: show request type, why it matters, results level
const _sh4=sheetHTML;
sheetHTML=function(key){let h=_sh4(key);if(!key.startsWith('dir:'))return h;const d=allDirectives(D).find(x=>x.id===key.slice(4));if(!d)return h;const M=MODES[d.mode||'request'];
  h=h.replace('<h2>Directive</h2>',`<h2>${M[0]}</h2>`).replace('<span class="chip">'+esc(KINDS[d.kind||'single'])+'</span>',`<span class="chip">${esc(KINDS[d.kind||'single'])}</span><span class="chip ${M[1]}">${M[0]}</span>`);
  h=h.replace('<div class="sm" style="background:var(--n-50);border-radius:10px;padding:8px 10px">',`${d.why?`<div class="why">💡 <b>Why it matters:</b> ${esc(d.why)}</div>`:''}<div class="sm" style="background:var(--n-50);border-radius:10px;padding:8px 10px">`);
  const m=myResp(d);h=h.replace('<label class="f">What you did / evidence</label>',`<label class="f">What changed so far?</label><select class="in" id="dlvl">${LEVELS.map(x=>`<option ${m?.lvl===x?'selected':''}>${x}</option>`).join('')}</select><div class="xs mut">${LEVEL_TXT}</div><label class="f">What you did / evidence</label>`);
  if(d.atms)h=h.replace('<div class="card" style="border-left:5px solid',`<div class="btns" style="margin:0 0 10px"><button class="btn ghost sm" data-a="open" data-v="atms:${d.atms}">Learn while you act: ${esc(ATMS[d.atms].n)}</button></div><div class="card" style="border-left:5px solid`);
  return h};
const _sdr3=sendDirResp;sendDirResp=function(id){const lvl=$('#dlvl')?.value;_sdr3(id);const r=(D.dirResp[id]||[])[0];if(r&&r.uk===uKey()&&lvl){r.lvl=lvl;DB.save(D);refreshMsgs()}};

// ---------- After acting from a message, land back on Messages ----------
const _sub3=submitReport;submitReport=async function(){const fromMsgs=V.tab===0;await _sub3();if(fromMsgs&&S.user){V.tab=0;const pg=$('#pages');if(pg){pg.scrollLeft=0;document.querySelectorAll('.tab').forEach((b2,j)=>b2.classList.toggle('on',j===0))}refreshMsgs()}};

// ---------- ATMS tab: act first, learn as you go ----------
const _tf=tenfoldView;
tenfoldView=function(){const g=ROLE_GUIDE[role()];const todo=threads().filter(t=>!t.st.done).length;
  return `<div class="card" style="border-left:5px solid var(--y)"><div class="xs" style="font-weight:800;letter-spacing:.06em">ALL HANDS ON DECK</div><div class="sm" style="margin-top:4px">Tenfold growth is driven by four engines: <b>A</b>gro-industrialisation, <b>T</b>ourism, <b>M</b>inerals, <b>S</b>cience & technology. You don't need to master the plan to help. Act on what is in front of you, and learn as you go.</div>${todo?`<button class="btn y sm" style="margin-top:8px" data-a="tab" data-v="0">💬 ${todo} message${todo===1?'':'s'} need${todo===1?'s':''} your action</button>`:''}</div>
  ${g?`<details class="card"><summary class="sm" style="font-weight:800;cursor:pointer">Your role in tenfold growth · ${esc(S.user.title)}</summary><div class="sm" style="margin-top:6px"><b>What you can move</b>${g.can.map(x=>`<div class="bul">${esc(x)}</div>`).join('')}<b>Work with</b><div class="mut">${g.with.map(esc).join(' · ')}</div><b style="display:block;margin-top:6px">What to report</b><div class="mut">${g.report.map(esc).join(' · ')}</div></div></details>`:''}`+_tf()};
const _rr=refreshTop;refreshTop=function(){_rr();refreshMsgs()};
const _render3=render;render=function(){_render3();refreshMsgs()};

if(S.user){V.loginAt=Date.now();idleCheck();scheduleAlerts()}

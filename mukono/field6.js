/* CivicTrack field app · part 6: contacts (message leaders, OWC and CIMIC; call staff and institutions),
   notes of what an office said, escalation to Mission 86, LC3 revenue plans, MP budget follow-up,
   Q1 expenditure limits, and source page numbers in explainers. Loaded last. */

// ---------- Explainers: add page-numbered sources ----------
const _ex6=EXT.ex;EXT.ex=(v,el)=>{_ex6(v,el);const x=EXPLAIN[v],box=document.querySelector('.exbox');if(!x||!box||!x.srcP)return;const note=[...box.querySelectorAll('p.xs.mut')].pop();
  box.querySelectorAll('p.xs.mut').forEach(p=>{if(p.textContent.startsWith('No single source'))p.remove()});note?.insertAdjacentHTML('beforebegin',x.srcP.map(([k,p])=>typeof SRC[k]==='function'?srcP(k,p):srcRow(k)).join(''))};

// ---------- Contacts: who can be messaged, who can be called ----------
contactsList=function(){const L=[];
  ROSTER.filter(r=>['mp','lc5','rdc','lc3','lc2','cimic','owc'].includes(r.role)).forEach(r=>L.push({id:'L:'+r.key,kind:'leader',role:r.role,sub:r.sub,parish:r.parish,n:r.name,t:r.title,area:r.sub==='all'?'Mukono District':subName(r.sub)+(r.parish?' · '+r.parish:''),inApp:true}));
  TECH.forEach((x,i)=>L.push({id:'T:'+i,kind:'staff',n:x.n,t:x.role,area:'Mukono District · '+x.dept,inApp:false,call:true,real:x.real}));
  INSTITUTIONS.filter(i=>i[0]!=='owcs').forEach(([id,n,d])=>L.push({id:'I:'+id,kind:'inst',n:'Head of office · '+n,t:d,area:'Institution',inApp:false,call:true}));
  return L};
const _sh8=sheetHTML;
sheetHTML=function(key){const i=key.indexOf(':'),k=i<0?key:key.slice(0,i),id=i<0?'':key.slice(i+1);let t,b;
  const wrap=()=>`<div class="sheet" data-key="${esc(key)}"><div class="sh-hdr"><button class="ibtn" data-a="back" aria-label="Back">←</button><h2>${esc(t)}</h2></div><div class="sh-body">${b}</div></div>`;
  if(k==='contacts'){let h=_sh8(key);
    h=h.replace(/<div class="card sm">Find a leader[^<]*<\/div>/,'<div class="card sm"><b>Message</b> other leaders, OWC and CIMIC directly. <b>Call</b> district staff and heads of institutions, then record what they told you, so it counts as evidence. Mission 86 can see the network but does not approve it.</div>');
    h=h.replace(/<button class="mchip[^"]*" data-a="cf" data-v="contractor">Project sites<\/button>/,'').replace(/<span class="chip c-demo">DEMO<\/span><\/button>/g,'<span class="chip c-warn">📞 call</span></button>');
    h=h.replace(/“In app” contacts receive[^<]*/,'Leaders, OWC and CIMIC receive your message in their CivicTrack Messages. Phone numbers for staff and institutions load from the approved directory in the full product (DEMO here). Names are placeholders unless confirmed.');
    const notes=D.officeNotes.filter(n=>n.uk===uKey());if(notes.length){const at=h.lastIndexOf('</div></div>');h=h.slice(0,at)+`<div class="sec">What Offices Told Me</div><div class="card" style="padding:2px 12px">${notes.map(n=>`<button class="list-item" data-a="open" data-v="onv:${n.id}"><div class="grow"><div class="t1">${esc(n.office)}: ${esc(n.asked)}</div><div class="t2">${ago(n.ts)}${n.followDue?' · follow-up promised '+esc(n.followDue):''}</div></div></button>`).join('')}</div>`+h.slice(at)}
    return h}
  if(k==='ct'){const c=contactsList().find(x=>x.id===id);if(!c)return '';if(c.inApp)return _sh8(key);t=c.n;
    b=`<div class="card"><div class="row"><div class="av" style="font-size:15px">${initials(c.n)}</div><div class="grow"><b>${esc(c.n)}</b><div class="xs mut">${esc(c.t)} · ${esc(c.area)}</div></div></div>
     <button class="btn y" style="margin-top:12px" data-a="callDemo" data-v="${esc(c.n)}">📞 Call</button><p class="xs mut">DEMO: the number loads from the approved directory in the full product. Staff and institutions are not messaged through CivicTrack.</p></div>
    <div class="card"><b class="sm">After the call</b><p class="sm mut" style="margin:4px 0 8px">Record what you asked and what they told you. It becomes evidence that Mission 86 and other leaders can see, and you can escalate if a promise is not kept.</p><button class="btn ghost" data-a="open" data-v="onote:${esc(c.id)}">📝 Record What They Told Me</button></div>
    ${D.officeNotes.filter(n=>n.cid===c.id).length?`<div class="sec">Earlier Notes</div><div class="card" style="padding:2px 12px">${D.officeNotes.filter(n=>n.cid===c.id).map(n=>`<button class="list-item" data-a="open" data-v="onv:${n.id}"><div class="grow"><div class="t1">${esc(n.asked)}</div><div class="t2">${esc(n.by)} · ${ago(n.ts)}</div></div></button>`).join('')}</div>`:''}`;return wrap()}
  if(k==='onote'){const c=contactsList().find(x=>x.id===id);t='What They Told Me';
    b=`<div class="card sm">Office: <b>${esc(c.n)}</b> · ${esc(c.t)}</div><label class="f">What did you ask?</label><input class="in" id="onA" placeholder="e.g. When will the Kasawo–Nakifuma road be graded?">
     <label class="f">What did they tell you?</label><textarea class="in" id="onS" placeholder="e.g. Grader comes in the week of 12 January; fuel already released"></textarea>
     <label class="f">Did they promise something by a date? (optional)</label><input class="in" id="onD" type="date">
     <label class="f">Link to an engine (optional)</label><select class="in" id="onE"><option value="">—</option>${Object.entries(ATMS).map(([L,a])=>`<option value="${L}">${esc(a.n)}</option>`).join('')}<option value="E">Enablers</option></select>
     <button class="btn y" style="margin-top:14px" data-a="onSave" data-v="${esc(id)}">Save</button>`;return wrap()}
  if(k==='onv'){const n=D.officeNotes.find(x=>x.id===id);if(!n)return '';t='Office Note';const late=n.followDue&&new Date(n.followDue).getTime()<Date.now();
    b=`<div class="card"><div class="xs mut">${esc(n.office)} · recorded by ${esc(n.by)} · ${ago(n.ts)}</div><div class="sm" style="margin-top:8px"><b>Asked:</b> ${esc(n.asked)}</div><div class="sm" style="margin-top:4px"><b>Told:</b> ${esc(n.said)}</div>${n.followDue?`<div class="sm" style="margin-top:4px"><b>Promised by:</b> ${esc(n.followDue)} ${late?'<span class="chip c-bad">overdue</span>':''}</div>`:''}</div>
     ${n.uk===uKey()?escBlock('note',n.id,n.asked,{n:n.office,t:n.officeT,id:n.cid},late?0:n.ts):''}`;return wrap()}
  if(k==='esc'){const e=D.esc.find(x=>x.id===id);if(!e)return '';t='Escalation';
    const bub=(txt,me,ts,who)=>`<div class="bubble ${me?'me':''}">${who?`<div class="xs" style="font-weight:800;color:var(--info)">${esc(who)}</div>`:''}<div class="sm">${txt}</div><div class="xs mut" style="text-align:right">${timeLbl(ts)}</div></div>`;
    const d=e.instr?allDirectives(D).find(x=>x.id===e.instr):null,resp=d?(D.dirResp[d.id]||[])[0]:null;
    b=`<div class="xs mut" style="margin:0 4px 6px">${esc(ESC_TYPES[e.type]||'')} · about ${esc(e.against.n)}</div>${bub(`<b>${esc(e.subject)}</b><br>${esc(e.reason)}`,e.raisedBy.uk===uKey(),e.ts,e.raisedBy.uk===uKey()?'':e.raisedBy.by)}
     ${e.instr||e.instrTxt?bub(`Instruction sent to <b>${esc(e.against.n)}</b>: ${esc(d?.body||e.instrTxt||'')}`,false,d?.ts||e.ts,'Mission 86'):'<p class="sm mut" style="text-align:center">With Mission 86. You will see their action here.</p>'}
     ${resp?bub(`<span class="chip">${esc(resp.status)}</span> ${esc(resp.note||'')}`,false,resp.ts,resp.by):''}
     ${(e.log||[]).map(l=>bub(esc(l.txt),l.uk===uKey(),l.ts,l.uk===uKey()?'':l.by)).join('')}
     <div class="card sm">Status: <span class="chip ${e.status==='Resolved'?'c-ok':e.status==='Instructed'?'c-blue':'c-warn'}">${esc(e.status)}</span>${e.raisedBy.uk===uKey()&&e.status!=='Resolved'?`<div class="btns" style="margin-top:8px"><button class="btn ghost sm" data-a="escDone" data-v="${e.id}">It is resolved</button><button class="btn ghost sm" data-a="escStill" data-v="${e.id}">Still not resolved</button></div>`:''}</div>`;return wrap()}
  if(k==='revplan'){const sub=id||scope()[0],p=revPlan(D,sub),mine=role()==='lc3'&&scope().includes(sub);t='Revenue Plan · '+subName(sub);
    const R=allRev(D).filter(r=>r.unit===sub);const wk=R.reduce((a,r)=>{const am=r.confs.map(c=>c.amt).sort((x,y)=>x-y);return a+(am.length?am[Math.floor(am.length/2)]:0)},0);
    const tgt=p?Object.values(p.target).reduce((a,b2)=>a+(+b2||0),0):0,base=p?Object.values(p.base).reduce((a,b2)=>a+(+b2||0),0):0;
    b=`<div class="card"><div class="row"><b class="grow">Why it matters ${exI('localrev')}</b></div><p class="sm" style="margin:4px 0 0">Central transfers cannot fund every NDP IV priority. NDP IV aims to almost triple local government revenue nationally, from Shs${LGREV.from}bn to Shs${LGREV.to}bn by ${LGREV.target}.</p>${srcP('ndp4p','257')}</div>
    ${p&&tgt?`<div class="card"><b class="sm">This year</b><div class="stat"><div><b>UGX ${base.toLocaleString()}m</b><span class="xs mut">last year</span></div><div><b>UGX ${tgt.toLocaleString()}m</b><span class="xs mut">target</span></div><div><b>${base?((tgt/base-1)*100).toFixed(0)+'%':'—'}</b><span class="xs mut">increase</span></div></div>
      <div class="sm" style="margin-top:8px">Weekly check-ins recorded so far: <b>UGX ${wk.toFixed(1)}m</b> ${R.length?`(${R.length} week${R.length===1?'':'s'})`:''}</div>${p.ideas?.length?`<div class="sm" style="margin-top:6px"><b>Committed to:</b> ${p.ideas.map(esc).join('; ')}</div>`:''}<div class="xs mut" style="margin-top:6px">Set by ${esc(p.by)} · ${ago(p.ts)}</div></div>`:`<div class="card sm" style="background:var(--y-bg)">No revenue plan for ${esc(subName(sub))} yet.${mine?' Set one below.':''}</div>`}
    ${mine?`<div class="card"><b class="sm">${p?'Update':'Set'} the plan (UGX millions a year)</b><table class="sm" style="width:100%;margin-top:6px"><tr><th style="text-align:left">Source</th><th>Last year</th><th>Target</th></tr>${REV_SOURCES.map(([k2,n])=>`<tr><td>${n}</td><td><input class="in" style="padding:6px" id="rb_${k2}" type="number" inputmode="decimal" value="${p?.base?.[k2]||''}"></td><td><input class="in" style="padding:6px" id="rt_${k2}" type="number" inputmode="decimal" value="${p?.target?.[k2]||''}"></td></tr>`).join('')}</table>
      <label class="f">Ways you will raise more (tick what you commit to)</label><div class="checks">${REV_IDEAS.map(x=>`<label><input type="checkbox" class="rideas" value="${esc(x)}" ${p?.ideas?.includes(x)?'checked':''}>${esc(x)}</label>`).join('')}</div>
      <button class="btn y" style="margin-top:12px" data-a="revSave" data-v="${sub}">Save Plan</button><p class="xs mut">Use last year's figures from the sub-county's final accounts. Weekly market check-ins (Money tab) count towards the target.</p></div>`:''}
    ${!mine&&['lc5','rdc','mp'].includes(role())?`<div class="sec">All Sub-counties</div><div class="card" style="padding:2px 12px">${SUBS.filter(s=>inScope(s.id)).map(s=>{const q=revPlan(D,s.id);return `<button class="list-item" data-a="open" data-v="revplan:${s.id}"><div class="grow"><div class="t1">${esc(s.n)}</div><div class="t2">${q?'Target UGX '+Object.values(q.target).reduce((a,b2)=>a+(+b2||0),0).toLocaleString()+'m · enablers '+revReadiness(q)+'% ready':'No plan yet'}</div></div></button>`}).join('')}</div>`:''}`;return wrap()}
  if(k==='budget'){t='Budget Follow-up';
    b=`<div class="card sm">Projects in national plans that name Mukono, and the dates when budget questions can be raised. Ask the responsible ministry when funding starts, and record the answer. ${exI('compliance')}</div>
    <div class="sec">How Mukono's Plans Line Up With NDP IV</div><div class="card"><table class="sm" style="width:100%"><tr><th style="text-align:left">Year</th>${COMPLIANCE.cols.map(c=>`<th>${c}</th>`).join('')}</tr>${COMPLIANCE.district.map(r=>`<tr><td>${r[0]}</td>${r.slice(1).map((v,j)=>`<td style="text-align:center;${j===3?'font-weight:800':''}">${v}%</td>`).join('')}</tr>`).join('')}</table><div class="xs mut" style="margin-top:4px">Mukono District. Municipal Council overall: ${COMPLIANCE.municipal.map(r=>r[4]+'%').join(' → ')}.</div>${srcRow('coc')}</div>
    <div class="sec">Projects Naming Mukono</div><div class="card" style="padding:2px 12px">${NDP_MUKONO.map(p=>{const q=D.budgetQs.filter(x=>x.pid===p.id);return `<div class="list-item" style="display:block"><div class="t1">${esc(p.n)}</div><div class="t2 wrap">${esc(p.mda)} · ${esc(p.cost)} · ${esc(p.period)} · ${esc(p.status)}</div><div class="xs mut">${p.src[1]?esc(SRC[p.src[0]](p.src[1])[0]):esc(SRC[p.src[0]][0])}</div>${q.length?`<div class="xs" style="margin-top:4px">${q.map(x=>`✓ ${esc(x.by)} asked ${esc(x.to)} · ${esc(x.status)}${x.answer?': '+esc(x.answer):''}`).join('<br>')}</div>`:''}<button class="btn ghost sm" style="margin-top:6px" data-a="open" data-v="bq:${p.id}">Ask When Funding Starts</button></div>`}).join('')}</div>
    <div class="sec">Budget Calendar</div><div class="card" style="padding:2px 12px">${BUDGET_CAL.map(([d,e])=>`<div class="list-item"><div class="av soft" style="font-size:11px;width:64px;border-radius:8px">${esc(d)}</div><div class="grow t1" style="font-weight:600">${esc(e)}</div></div>`).join('')}<div class="src">MOFPED Times Issue 19, Client Charter: key timelines.</div></div>`;return wrap()}
  if(k==='bq'){const p=NDP_MUKONO.find(x=>x.id===id);t='Ask When Funding Starts';const mine=D.budgetQs.filter(x=>x.pid===id&&x.uk===uKey());
    b=`<div class="card sm"><b>${esc(p.n)}</b><div class="mut">${esc(p.mda)} · ${esc(p.cost)} · ${esc(p.period)} · ${esc(p.status)}</div></div>
     <label class="f">Asked to</label><input class="in" id="bqTo" value="${esc(p.mda)}"><label class="f">How</label><select class="in" id="bqHow"><option>In Parliament / committee</option><option>Letter to the ministry</option><option>Budget consultation meeting</option><option>Phone call</option></select>
     <label class="f">Question</label><textarea class="in" id="bqQ">In which financial year will funding for this project start, and how much is planned?</textarea><button class="btn y" style="margin-top:12px" data-a="bqSave" data-v="${id}">Record Question</button>
     ${mine.length?`<div class="sec">Your Questions</div>${mine.map(x=>`<div class="card sm"><b>${esc(x.to)}</b> · ${esc(x.how)} · ${ago(x.ts)}<div>${esc(x.q)}</div><div style="margin-top:6px">Status: <span class="chip">${esc(x.status)}</span>${x.answer?` · ${esc(x.answer)}`:''}</div>${x.status!=='Answered'?`<input class="in" id="bqA_${x.id}" placeholder="Answer received" style="margin-top:6px"><button class="btn ghost sm" style="margin-top:6px" data-a="bqAns" data-v="${x.id}">Record Answer</button>`:''}</div>`).join('')}`:''}`;return wrap()}
  if(k==='q1lim'){t='This Quarter: Expenditure Limits';const L=Q1LIM.district,pc=x=>Math.round(x/L.total*100);
    b=`<div class="card"><div class="xs mut">${Q1LIM.fy} · ${Q1LIM.q}</div><h3 style="margin:4px 0">Mukono District (vote ${VOTES.district.code}): UGX ${(L.total/1e9).toFixed(2)}bn</h3>
     ${[['Wages',L.wage,'var(--warn-ink)'],['Non-wage running costs',L.nonwage,'var(--info)'],['Development',L.dev,'var(--ok)']].map(([n,v,c])=>`<div class="sm" style="margin-top:8px">${n}: <b>UGX ${(v/1e9).toFixed(2)}bn</b> (${pc(v)}%)<div class="bar"><i style="width:${pc(v)}%;background:${c}"></i></div></div>`).join('')}
     <div class="sm" style="margin-top:10px">Mukono Municipal Council (vote ${VOTES.municipal.code}): <b>UGX ${(Q1LIM.municipal.total/1e9).toFixed(2)}bn</b></div><p class="xs mut" style="margin-top:8px">${esc(Q1LIM.note)} The development column shows zero for the district this quarter.</p>${srcRow('q1')}</div>`;return wrap()}
  let h=_sh8(key);
  if(k==='refv'){const r=D.refs.find(x=>x.id===id);if(r&&r.from.uk===uKey()&&!['Done','Accepted','In progress'].includes(r.status)){const at=h.lastIndexOf('</div></div>');h=h.slice(0,at)+escBlock('ref',r.id,r.subject,r.to,r.ts)+h.slice(at)}}
  if(k==='reqt'){const q=D.reqs.find(x=>x.id===id);if(q&&q.uk===uKey()&&!D.reqAns[q.id]){const at=h.lastIndexOf('</div></div>');h=h.slice(0,at)+escBlock('req',q.id,q.what,{n:q.who,t:'Information request'},q.ts)+h.slice(at)}}
  if(k==='assets')h=h.replace('<h2>Asset Register</h2>',`<h2>Asset Register ${exI('spear')}</h2>`);
  return h};
function escBlock(type,refId,subject,against,ts){const ex=D.esc.find(e=>e.refId===refId);if(ex)return `<div class="card sm">Escalated to Mission 86 · <span class="chip c-blue">${esc(ex.status)}</span> <button class="btn ghost sm" data-a="open" data-v="esc:${ex.id}">Open</button></div>`;
  const days=(Date.now()-ts)/864e5,ok=days>=ESC_DAYS||(S.escDemo||[]).includes(refId);
  return `<div class="card sm" style="background:var(--y-bg)"><b>No reply?</b> ${ok?`You can escalate this to Mission 86, which can send an instruction to the person or office concerned.<label class="f">What is the problem?</label><input class="in" id="escR" placeholder="e.g. No response after two follow-ups"><button class="btn y sm" style="margin-top:8px" data-a="escSend" data-v="${type}|${refId}">Escalate to Mission 86</button>`:`If there is no reply within ${ESC_DAYS} days you can escalate it to Mission 86. <button class="btn ghost sm" data-a="escDemo" data-v="${refId}">Demo: skip ${ESC_DAYS} days</button>`}</div>`}
EXT.callDemo=v=>toast('DEMO: this would dial '+v+' from the approved directory');
EXT.onSave=v=>{const c=contactsList().find(x=>x.id===v),a=$('#onA').value.trim(),s2=$('#onS').value.trim();if(!a||!s2){toast('Fill in what you asked and what they said');return}
  D.officeNotes.unshift({id:'on'+Date.now(),cid:c.id,office:c.n,officeT:c.t,asked:a,said:s2,followDue:$('#onD').value,atms:$('#onE').value,uk:uKey(),by:byLine(),role:role(),sub:scope()[0],ts:Date.now()});save();goBack();refreshTop();toast('Saved ✓')};
EXT.escDemo=v=>{S.escDemo=[...(S.escDemo||[]),v];save();refreshTop()};
EXT.escSend=v=>{const [type,refId]=v.split('|');let subject='',against={};
  if(type==='ref'){const r=D.refs.find(x=>x.id===refId);subject=r.subject;against={n:r.to.n,t:r.to.t,role:r.to.role,sub:r.to.sub,parish:r.to.parish,id:r.to.id,inApp:r.to.inApp}}
  if(type==='req'){const q=D.reqs.find(x=>x.id===refId);subject=q.what;against={n:q.who,t:'District office',inApp:false}}
  if(type==='note'){const n=D.officeNotes.find(x=>x.id===refId);subject=n.asked;against={n:n.office,t:n.officeT,id:n.cid,inApp:false}}
  D.esc.unshift({id:'es'+Date.now(),type:type==='note'?'rep':type,refId,subject,reason:($('#escR')?.value||'').trim()||'No reply received',raisedBy:{uk:uKey(),by:byLine(),role:role(),sub:scope()[0]},against,status:'Open',log:[],ts:Date.now()});save();refreshTop();toast('Escalated ✓ Mission 86 will follow up')};
EXT.escDone=v=>{const e=D.esc.find(x=>x.id===v);e.status='Resolved';e.log.push({uk:uKey(),by:byLine(),txt:'Confirmed resolved.',ts:Date.now()});save();refreshTop()};
EXT.escStill=v=>{const e=D.esc.find(x=>x.id===v);e.status='Open';e.log.push({uk:uKey(),by:byLine(),txt:'Still not resolved.',ts:Date.now()});save();refreshTop();toast('Mission 86 has been told')};
EXT.revSave=v=>{const base={},target={};REV_SOURCES.forEach(([k])=>{base[k]=+$('#rb_'+k).value||0;target[k]=+$('#rt_'+k).value||0});if(!Object.values(target).some(Boolean)){toast('Enter at least one target');return}
  D.revPlans[v]={by:byLine(),uk:uKey(),ts:Date.now(),base,target,ideas:[...document.querySelectorAll('.rideas:checked')].map(x=>x.value)};save();refreshTop();toast('Revenue plan saved ✓')};
EXT.bqSave=v=>{const p=NDP_MUKONO.find(x=>x.id===v);D.budgetQs.unshift({id:'bq'+Date.now(),pid:v,project:p.n,to:$('#bqTo').value.trim(),how:$('#bqHow').value,q:$('#bqQ').value.trim(),status:'Asked',uk:uKey(),by:byLine(),role:role(),ts:Date.now()});save();refreshTop();toast('Recorded ✓')};
EXT.bqAns=v=>{const x=D.budgetQs.find(q=>q.id===v),a=($('#bqA_'+v)?.value||'').trim();if(!a){toast('Type the answer');return}x.answer=a;x.status='Answered';x.ansTs=Date.now();save();refreshTop()};

// ---------- Messages: escalations, office promises, revenue plan prompt, budget questions ----------
const _thr6=threads;
threads=function(){const T=_thr6();if(!S.user)return T;const me=uKey();
  D.esc.filter(e=>e.raisedBy.uk===me).forEach(e=>{const d=e.instr?allDirectives(D).find(x=>x.id===e.instr):null,resp=d?(D.dirResp[d.id]||[])[0]:null;
    T.push({key:'esc:'+e.id,ic:'🚨',c:'var(--r)',title:'Escalated: '+e.subject,sub:'Mission 86 · about '+e.against.n,ts:Math.max(e.ts,d?.ts||0,resp?.ts||0,...(e.log||[]).map(l=>l.ts)),snip:resp?`${resp.by}: ${resp.status}${resp.note?' · '+resp.note:''}`:(e.instr||e.instrTxt)?`Mission 86 sent an instruction to ${e.against.n} · Next: wait for their action`:'With Mission 86 · Next: they will act and you will see it here',st:e.status==='Resolved'?{done:true,label:'Resolved',cls:'c-ok'}:{done:false,label:e.status,cls:(e.instr||e.instrTxt)?"c-blue":"c-warn"},unread:false})});
  D.officeNotes.filter(n=>n.uk===me&&n.followDue).forEach(n=>{const due=new Date(n.followDue).getTime(),late=due<Date.now(),esd=D.esc.some(e=>e.refId===n.id);if(!late||esd)return;
    T.push({key:'onv:'+n.id,ic:'📞',c:'var(--warn-ink)',title:'Promise due: '+n.office,sub:'Office note',ts:due,snip:`They said: ${n.said} · Next: call again or escalate`,st:{done:false,label:'Overdue',cls:'c-bad'},unread:true})});
  if(role()==='lc3'&&!(revPlan(D,scope()[0])&&Object.values(revPlan(D,scope()[0]).target||{}).some(Boolean)))T.push({key:'revplan:'+scope()[0],ic:'💵',c:'var(--ok)',title:'Set this year\'s revenue targets',sub:'Cluster 3 · Social Development › Regional Development',ts:V.loginAt||Date.now(),snip:`NDP IV aims to almost triple local revenue by ${LGREV.target}. Set ${subName(scope()[0])}'s targets by source.`,st:{done:false,label:'To do',cls:'c-warn'},unread:!(S.seenRevP)});
  D.budgetQs.filter(x=>x.uk===me).forEach(x=>T.push({key:'bq:'+x.pid,ic:'🏛️',c:'var(--g2)',title:'Budget question: '+x.project.split(',')[0],sub:'Cluster 4 · Governance › Legislation, Oversight & Representation',ts:x.ansTs||x.ts,snip:x.answer?`${x.to} answered: ${x.answer}`:`Asked ${x.to} · Next: record the answer when it comes`,st:x.answer?{done:true,label:'Answered',cls:'c-ok'}:{done:false,label:'Asked',cls:'c-blue'}}));
  return T.sort((a,b)=>b.ts-a.ts)};
const _thrC6=EXT.thr;EXT.thr=(v,el)=>{if(v.startsWith('revplan:'))S.seenRevP=true;_thrC6(v,el)};

// ---------- Targeted instructions from Mission 86 reach only the named person ----------
const _myD=myDirectives;myDirectives=function(){return _myD().filter(d=>!d.parish||!S.user.parish||d.parish===S.user.parish)};

// ---------- Engine evidence: NDP IV projects naming Mukono ----------
const _eev=engineEvidence;engineEvidence=function(Lt,subs){const ev=_eev(Lt,subs),all=subs==='all';NDP_MUKONO.filter(p=>p.atms===Lt&&(all||subs.includes(p.sub)||(p.id==='np1'&&subs.includes('katosi')))).forEach(p=>ev.unshift(['open:budget','📘',p.n,`NDP IV project · ${p.status} · ${p.cost}`]));return ev.map(e=>e[0]==='open:budget'?['budget',e[1],e[2],e[3]]:e)};

// ---------- Tiles: Money gets the revenue plan and Q1 limits; NDP IV gets budget follow-up ----------
const _bf6=blocksFor;blocksFor=function(tab){const B=_bf6(tab),n=tabList()[tab]?.n;
  if(n==='Money'){B.unshift({key:'q1lim',ic:'📅',t:'This Quarter\'s Limits',sub:`${Q1LIM.q} · UGX ${(Q1LIM.district.total/1e9).toFixed(2)}bn`});B.unshift({key:'revplan:'+(scope()[0]),ic:'💵',t:role()==='lc3'?'My Revenue Plan':'Revenue Plans',sub:role()==='lc3'?(revPlan(D,scope()[0])?'Enablers '+revReadiness(revPlan(D,scope()[0]))+'% ready':'Set this year\'s targets'):'Targets by sub-county',ex:'localrev'})}
  if(n==='NDP IV')B.splice(1,0,{key:'budget',ic:'🏛️',t:'Budget Follow-up',sub:'NDP IV projects naming Mukono · alignment scores',ex:'compliance'});
  return B};
window.addEventListener('popstate',()=>document.querySelector('.exmodal')?.remove(),true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelector('.exmodal')?.remove()});
// render in field7

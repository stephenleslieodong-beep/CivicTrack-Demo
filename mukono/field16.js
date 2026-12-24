/* CivicTrack field app · part 16: the December 2026 positions, for leaders.
   My Leadership: agenda from NDP IV and ATMS, personal initiatives (private until shared), monitoring visits on a
   rotation, non-cash support, agreements Uganda is party to, and the year-end report of what your work added.
   Priority actions now carry a "Basis" footer and a "what others reported" note. Figures far outside the usual
   range wait in a verification tray. Loaded last: calls render(). */

const myUK=()=>uKey();
const progName=id=>(PROG[id]||{}).n||'Other / local priority';
const lowSeat=()=>['lc1','lc2'].includes(role());
const itemBtn=(v,ic,t,d,extra='')=>`<button class="list-item" data-a="open" data-v="${v}"><div class="av soft" style="font-size:18px">${ic}</div><div class="grow"><div class="t1">${t}</div><div class="t2 wrap">${d}</div></div>${extra}</button>`;
function myVQ(){const me=myUK(),r=role(),sc=scope();return vqItems().filter(it=>it.uk===me||(VQ_VERIFIERS.includes(r)&&(r==='rdc'||sc.includes(it.sub))))}

function leadMenu(){const ag=agendaOf(myUK()),vis=visitsThisQ(myUK()).length,ini=XD('inits',[]).filter(x=>x.uk===myUK()).length,vq=myVQ().filter(it=>vqState(it).code==='awaiting').length,sup=XD('support',[]).filter(x=>x.uk===myUK());
  return `<div class="sec">My Leadership</div><div class="card" style="padding:2px 12px">
  ${itemBtn('agenda','🧭','My agenda',ag.picks.length?`${ag.picks.length} priorities from NDP IV and ATMS${ag.local?' + 1 local priority':''}`:'Choose up to '+AGENDA_MAX+' priorities from NDP IV and ATMS for your area')}
  ${itemBtn('inits','🌱','My initiatives',ini?`${ini} recorded · private until you share`:'Record your own initiative; CivicTrack files it under the right programme')}
  ${itemBtn('money','💰','Households in the money economy','Which households have left subsistence: counted by village, totals only')}
  ${itemBtn('obs','✅','Outputs & outcomes','Is each school, clinic, dam, road and market being used and working?')}
  ${itemBtn('visits','🏫','Monitoring visits',`${vis} of ${VISITS_PER_Q} this quarter (${qLabel()})`)}
  ${itemBtn('support','🤝','Outside support (not only money)',sup.length?`${sup.length} recorded · ${ugxN(sup.filter(s=>s.status==='Delivered').reduce((a,s)=>a+supVal(s),0))} delivered`:'Labour, land, materials, expertise: recorded at standard rates')}
  ${itemBtn('treaties','🌍',lowSeat()?'Questions to ask of every plan':'Agreements Uganda is party to',lowSeat()?'Children, women, disability, farming, climate':'What each commits Uganda to, and the question for local plans')}
  ${itemBtn('vq','⚖️','Verification tray',vq?`${vq} figure${vq===1?'':'s'} awaiting verification`:'Figures far outside the usual range are checked before they count',vq?'<span class="chip c-warn">'+vq+'</span>':'')}
  ${itemBtn('year','📈','My year: what my work added to NDP IV','Your actions, by programme, and where the district stands')}</div>`}

function agendaSheet(){const ag=agendaOf(myUK()),picked=new Set(ag.picks);
  const opt=(id,label,sub)=>`<label class="list-item" style="display:flex;gap:10px;align-items:flex-start"><input type="checkbox" class="agp" value="${esc(id)}" ${picked.has(id)?'checked':''} style="margin-top:4px"><div class="grow"><div class="t1">${esc(label)}</div><div class="t2 wrap">${esc(sub)}</div>${picked.has(id)?`<input class="in agw" data-id="${esc(id)}" style="margin-top:6px" placeholder="In your own words: what you will do" value="${esc(ag.words[id]||'')}">`:''}</div></label>`;
  const tg=(typeof TARGETS!=='undefined'?TARGETS:[]).slice(0,8);
  return `<div class="card sm">Build your agenda from the menu below. Everything on it comes from NDP IV, the Tenfold Growth (ATMS) engines or ${esc(CNF)}'s own plan, so your work lines up with the district from day one. Pick up to ${AGENDA_MAX}, then say in your own words what you will do. That is where your leadership style shows.</div>
  <div class="sec">Growth engines (ATMS)</div><div class="card" style="padding:2px 12px">${Object.entries(ATMS).map(([k,a])=>opt('atms:'+k,a.n+' engine','Tenfold Growth Strategy')).join('')}</div>
  ${tg.length?`<div class="sec">${esc(PLAN_LABEL)} targets</div><div class="card" style="padding:2px 12px">${tg.map(t=>opt('tgt:'+t.id,t.n,`From ${fmtN(t.b)} to ${fmtN(t.t)} ${t.u} by 2029/30`)).join('')}</div>`:''}
  ${CLUSTERS.map(c=>`<div class="sec">NDP IV · ${esc(c)}</div><div class="card" style="padding:2px 12px">${PROGS.filter(p=>p.c===c).map(p=>opt('prog:'+p.id,p.n,'NDP IV programme')).join('')}</div>`).join('')}
  <div class="card"><b class="sm">One local priority (optional)</b><p class="xs mut" style="margin:2px 0 0">For something important here that is not in the plans. It is marked as local, so the district can see where its plan may need updating.</p><input class="in" id="agl" value="${esc(ag.local||'')}" placeholder="e.g. Street lighting at the trading centre"></div>
  <button class="btn y" data-a="agSave">Save My Agenda</button>${ag.ts?`<p class="xs mut">Last saved ${ago(ag.ts)}. Review it each year, or when the district revises its plan.</p>`:''}`}
const agLabel=id=>{const [k,v]=id.split(':');return k==='atms'?(ATMS[v]||{}).n+' engine':k==='tgt'?((TG||{})[v]||{}).n||v:progName(v)};

function initsSheet(){const mine=XD('inits',[]).filter(x=>x.uk===myUK()),shared=allInits().filter(x=>x.shared&&x.uk!==myUK());
  const row=x=>itemBtn('init:'+x.id,'🌱',esc(x.t),`${esc(progName(x.prog))}${x.local?' · local priority':''} · ${x.shared?'Shared':'Private'}${x.sample?' · SAMPLE':''}`,x.shared?'<span class="chip c-ok">Shared</span>':'<span class="chip c-blue">Private</span>');
  return `<div class="card sm">Record anything you have started yourself. CivicTrack suggests which NDP IV programme it belongs to, so it is tracked and counted like any other action. It stays private until you choose to share it. Shared initiatives can be picked up by other leaders, and Mission 86 can spread them, always with your name on them.</div>
  <button class="btn y" data-a="open" data-v="initNew">＋ Record an Initiative</button>
  ${mine.length?`<div class="sec">Mine (${mine.length})</div><div class="card" style="padding:2px 12px">${mine.map(row).join('')}</div>`:''}
  ${shared.length?`<div class="sec">Shared by other leaders (${shared.length})</div><div class="card" style="padding:2px 12px">${shared.map(row).join('')}</div>`:''}`}
function initNewSheet(){const dr=V.initDraft||{},sug=dr.sug||[];
  return `<div class="card"><label class="f">Name of the initiative</label><input class="in" id="it" value="${esc(dr.t||'')}" placeholder="e.g. Women's catering group for village events">
  <label class="f">What it is, in your own words</label><textarea class="in" id="id" rows="3" placeholder="What you are doing, with whom, and what you hope will change">${esc(dr.d||'')}</textarea>
  <button class="btn ghost sm" style="margin-top:8px" data-a="initSuggest">Suggest where it belongs</button>
  ${sug.length?`<label class="f">Main programme (where it is counted)</label><select class="in" id="ip">${[...sug,...PROGS.map(p=>p.id).filter(p=>!sug.includes(p))].map((p,i)=>`<option value="${p}" ${i===0?'selected':''}>${esc(progName(p))}${i<sug.length?' (suggested)':''}</option>`).join('')}<option value="local">Other / local priority (not in the plans)</option></select>
  <p class="xs mut" style="margin:4px 0 0">${sug.length>1?'Also touches: '+sug.slice(1).map(progName).join(', ')+'. These are shown as links, so it is never counted twice.':'Change it if the suggestion is wrong.'}</p>
  <label class="f">Target (what will show it worked)</label><input class="in" id="ig" placeholder="e.g. 20 women earning from catering by June">
  <label class="f">Support you are getting (cash, labour, land, expertise…)</label><input class="in" id="is" placeholder="optional">
  <label style="display:flex;gap:8px;margin-top:10px" class="sm"><input type="checkbox" id="ish"> Share now with other leaders and Mission 86 (you can share later)</label>
  <button class="btn y" style="margin-top:12px" data-a="initSave">Save the Initiative</button>`:''}</div>`}
function initSheet(id){const x=allInits().find(y=>y.id===id);if(!x)return '<div class="card sm">Not found.</div>';const mine=x.uk===myUK();
  return `<div class="card"><div class="xs mut">${x.shared?'SHARED INITIATIVE':'PRIVATE INITIATIVE'}${x.sample?' · SAMPLE':''}</div><h3 style="margin:4px 0">${esc(x.t)}</h3><p class="sm" style="margin:4px 0">${esc(x.d||'')}</p>
   <div class="sm"><b>Counted under:</b> ${esc(progName(x.prog))}${(x.links||[]).length?` · <span class="mut">also touches ${x.links.map(progName).map(esc).join(', ')}</span>`:''}</div>
   ${x.target?`<div class="sm"><b>Target:</b> ${esc(x.target)}</div>`:''}${x.support?`<div class="sm"><b>Support:</b> ${esc(x.support)}</div>`:''}
   <div class="xs mut" style="margin-top:6px">Started by ${esc(x.by)} · ${ago(x.ts)}${x.spread?' · Mission 86 has shared it with other leaders, credited to you':''}</div></div>
   ${mine?`<div class="card"><label class="f">Progress update</label><input class="in" id="iu" placeholder="What happened since last time"><div class="btns" style="margin-top:10px"><button class="btn y sm" data-a="initUpd" data-v="${esc(id)}">Add Update</button>${x.shared?'':`<button class="btn ghost sm" data-a="initShare" data-v="${esc(id)}">Share with Other Leaders</button>`}</div></div>`:''}
   ${(x.updates||[]).length?`<div class="card"><div class="timeline">${x.updates.map(u=>`<div class="ev"><div class="sm">${esc(u.t)}</div><div class="xs mut">${ago(u.ts)}</div></div>`).join('')}</div></div>`:''}`}

function visitsSheet(){const me=myUK(),sc=scope(),all=visitStructures(sc,me),mine=visitsThisQ(me),cnt={};visitsThisQ().forEach(v=>cnt[v.fac]=(cnt[v.fac]||0)+1);
  const done=new Set(mine.map(v=>v.fac)),next=all.filter(s=>!done.has(s.id)).sort((a,b)=>(cnt[a.id]||0)-(cnt[b.id]||0)).slice(0,Math.max(0,VISITS_PER_Q-mine.length));
  const wide=['lc5','mp','rdc'].includes(role());
  return `<div class="card"><div class="xs mut">${esc(qLabel())} · ${esc(ROLE_NAMES[role()]||role())}</div><div class="stat"><div><b>${mine.length} of ${VISITS_PER_Q}</b><span class="xs mut">visits this quarter</span></div><div><b>${all.length}</b><span class="xs mut">structures in your area</span></div></div>
   <p class="sm" style="margin:6px 0 0">Visit ${VISITS_PER_Q} structures each quarter: schools, health centres, water points, markets, stores. ${wide?'Your rotation covers your whole area, and never sends you to the same place twice in a quarter.':'Each visit is a short check that also tracks whether what was built is being used.'} Places nobody has visited yet this quarter, by any leader, come first.</p></div>
   ${next.length?`<div class="sec">Suggested next</div><div class="card" style="padding:2px 12px">${next.map(s=>itemBtn('visit:'+s.id,s.type==='Health'?'🏥':s.type==='School'||s.type==='Skills'?'🏫':s.type==='Water'?'🚰':'🏗️',esc(s.n),`${esc(subName(s.sub))} · ${cnt[s.id]?cnt[s.id]+' visit(s) by other leaders this quarter':'Not visited yet this quarter'}`)).join('')}</div>`:''}
   <div class="card"><b class="sm">A structure is missing?</b><p class="xs mut" style="margin:2px 0 0">Many villages have no school or health centre. Add the water source, road, market or store you will check.</p><input class="in" id="vfn" placeholder="e.g. Kigulu protected spring"><select class="in" id="vft" style="margin-top:6px"><option>Water</option><option>School</option><option>Health</option><option>Market</option><option>Road</option><option>Store</option></select><button class="btn ghost sm" style="margin-top:8px" data-a="visAdd">Add Structure</button></div>
   ${mine.length?`<div class="sec">Done this quarter</div><div class="card" style="padding:2px 12px">${mine.map(v=>`<div class="list-item"><div class="grow"><div class="t1">${esc(v.n)}</div><div class="t2 wrap">${esc(obsStatus(v,v.kind||'other').label)}${v.need?' · Needs: '+esc(v.need):''} · ${ago(v.ts)}</div></div></div>`).join('')}</div>`:''}`}
function visitSheet(id){const s=visitStructures(scope(),myUK()).find(x=>x.id===id);if(!s)return '<div class="card sm">Not found.</div>';const k=outKind(s),set=OUTCOME_SETS[k],last=obsOf(id)[0];
  const rad=(i)=>`<div class="btns" style="margin-top:4px">${[['y','Yes'],['n','No'],['u','Not sure']].map(([v,l])=>`<label class="chip" style="cursor:pointer"><input type="radio" name="oq${i}" value="${v}" style="margin-right:4px">${l}</label>`).join('')}</div>`;
  return `<div class="card"><div class="xs mut">OUTCOME CHECK · ${esc(set.n.toUpperCase())} · ${esc(qLabel())}</div><h3 style="margin:4px 0">${esc(s.n)}</h3><div class="xs mut">${esc(subName(s.sub))}${last?' · last checked '+ago(last.ts)+' by '+esc(last.by):' · not checked yet'}</div>
   <p class="xs mut" style="margin:6px 0 0">Building it was the output. These questions check the outcome: is it being used, and is it working for people?</p></div>
   <div class="card">${set.checks.map((c,i)=>`<div style="margin-top:${i?10:0}px"><div class="sm"><b>${esc(c[0])}</b></div>${rad(i)}</div>`).join('')}
   ${set.num?`<label class="f">${esc(set.num[0])}</label><input class="in" id="onum" type="number" inputmode="numeric" placeholder="${esc(set.num[1])}">`:''}</div>
   <div class="card"><b class="sm">How is government working here?</b><p class="xs mut" style="margin:2px 0 0">Ask the people you meet, quietly. Collected as a pattern, never as an accusation.</p><div class="btns" style="margin-top:6px">${GOV_PULSE.map(([v,l])=>`<label class="chip" style="cursor:pointer"><input type="radio" name="ogov" value="${v}" style="margin-right:4px">${l}</label>`).join('')}</div>
   <label class="f">What do they need?</label><input class="in" id="vneed" placeholder="Ask the head teacher, in-charge or committee: what would help most?"><label class="f">Note</label><textarea class="in" id="vnote" rows="2" placeholder="Who you met, what you saw"></textarea>
   <button class="btn y" style="margin-top:12px" data-a="visSave" data-v="${esc(id)}">Save the Check</button><p class="xs mut">End with "What do you need?", not only "What is wrong?" Your check is visible to other leaders responsible for this area and to Mission 86.</p></div>`}

function obsSheet(){const all=visitStructures(scope(),myUK()),f=V.obsF||'all',rows=all.map(s=>{const k=outKind(s),L=obsOf(s.id);return {s,k,L,st:obsStatus(L[0],k)}}),cnt=c=>rows.filter(r=>r.st.code===c).length;
  const shown=rows.filter(r=>f==='all'||r.st.code===f).sort((a,b)=>['off','part','none','on'].indexOf(a.st.code)-['off','part','none','on'].indexOf(b.st.code));
  return `<div class="card sm">Every school, health centre, dam, road, market or store is an <b>output</b>. Whether it is used and working for people is the <b>outcome</b>. Any leader responsible for the area can add a check; everyone responsible sees the result.</div>
   <div class="btns">${[['all','All '+rows.length],['off','Off track '+cnt('off')],['part','Partly '+cnt('part')],['none','Not checked '+cnt('none')],['on','On track '+cnt('on')]].map(([v,l])=>`<button class="btn ${f===v?'y':'ghost'} sm" data-a="obsF" data-v="${v}">${l}</button>`).join('')}</div>
   <div class="card" style="padding:2px 12px">${shown.map(r=>itemBtn('ob:'+r.s.id,{school:'🏫',health:'🏥',water:'🚰',road:'🛣️',market:'🛒',agro:'🏭',energy:'⚡',other:'🏗️'}[r.k],esc(r.s.n),`${esc(OUTCOME_SETS[r.k].n)} · ${esc(subName(r.s.sub))} · ${r.L.length?r.L.length+' check(s), last '+ago(r.L[0].ts):'no checks yet'}`,`<span class="chip ${r.st.cls}">${esc(r.st.label)}</span>`)).join('')||'<p class="sm mut">Nothing in this filter.</p>'}</div>`}
function obSheet(id){const s=visitStructures(scope(),myUK()).find(x=>x.id===id);if(!s)return '<div class="card sm">Not found.</div>';const k=outKind(s),set=OUTCOME_SETS[k],L=obsOf(id),st=obsStatus(L[0],k),pr=L[1]?obsStatus(L[1],k):null;
  return `<div class="card"><div class="xs mut">${esc(set.n.toUpperCase())} · ${esc(subName(s.sub))}</div><h3 style="margin:4px 0">${esc(s.n)}</h3><span class="chip ${st.cls}">${esc(st.label)}</span>${pr&&st.p!=null&&pr.p!=null?` <span class="xs mut">${st.p>pr.p?'better than':st.p<pr.p?'worse than':'same as'} the check before</span>`:''}</div>
   ${L.length?L.map(v=>{const vs=obsStatus(v,k);return `<div class="card sm"><div style="display:flex;gap:6px;align-items:center"><span class="chip ${vs.cls}">${esc(vs.label)}</span><span class="xs mut">${esc(v.by)} · ${ago(v.ts)}</span></div>
     ${v.ans?set.checks.map((c,i)=>v.ans[i]&&v.ans[i]!=='u'?`<div class="xs">${v.ans[i]===c[1]?'✓':'✗'} ${esc(c[0])}: ${v.ans[i]==='y'?'Yes':'No'}</div>`:'').join(''):''}
     ${v.num!=null&&set.num?`<div class="xs"><b>${Number(v.num).toLocaleString()}</b> ${esc(set.num[1])}</div>`:''}${v.gov?`<div class="xs">Government working here: ${esc((GOV_PULSE.find(g=>g[0]===v.gov)||[])[1]||'')}</div>`:''}${v.need?`<div class="xs"><b>Needs:</b> ${esc(v.need)}</div>`:''}${v.note?`<div class="xs mut">${esc(v.note)}</div>`:''}</div>`}).join(''):'<div class="card sm">No checks yet. Be the first.</div>'}
   <button class="btn y" data-a="open" data-v="visit:${esc(id)}">＋ Add an Outcome Check</button>`}

function moneySheet(){const r=role(),sc=scope(),t=meRoll(sc),vil=(S.user&&S.user.village)||'',mine=meLatest().find(x=>x.uk===myUK()),cen=sc.map(cenFor).filter(Boolean),ch=cen.reduce((a,c)=>a+c.hh,0),cs=cen.reduce((a,c)=>a+c.subsist,0);
  const rows=meLatest().filter(x=>sc.includes(x.sub)).sort((a,b)=>(a.money/a.total)-(b.money/b.total));
  return `<div class="card sm"><b>What counts:</b> a household is in the <b>money economy</b> when it regularly sells something: crops, animals, eggs, milk, products, services or labour. Size does not decide it: a household selling a few trays of eggs every month has left subsistence. How much they sell is recorded separately, as a size band. Only totals are recorded, never names.</div>
   <div class="card"><div class="xs mut">${esc(r==='lc1'?'YOUR VILLAGE AND SUB-COUNTY':'YOUR AREA')} · LATEST COUNTS</div><div class="stat"><div><b>${t.total?pc0(t.money,t.total):'—'}</b><span class="xs mut">of counted households in the money economy</span></div><div><b>${t.newly.toLocaleString()}</b><span class="xs mut">joined since the previous count</span></div><div><b>${t.villages}</b><span class="xs mut">villages counted</span></div></div>
   ${ch?`<p class="xs mut" style="margin:6px 0 0">Census 2024 baseline for your area: ${pc0(ch-cs,ch)} of households outside the subsistence economy (UBOS). The census and village counts may not be measured the same way: compare the trend, not the exact numbers.</p>`:''}
   ${t.total?`<div class="xs" style="margin-top:6px">Size bands: ${ME_BANDS.map(([k,l])=>`${l} <b>${t[k].toLocaleString()}</b>`).join(' · ')}</div>`:''}</div>
   ${r==='lc1'?`<div class="card"><b class="sm">Count for ${esc(vil||'your village')}</b><p class="xs mut" style="margin:2px 0 0">Do this once a quarter, from the village register or a village meeting. ${mine?'Last count: '+ago(mine.ts)+'.':''}</p>
     <label class="f">Households in the village</label><input class="in" id="met" type="number" inputmode="numeric" value="${mine?mine.total:''}">
     <label class="f">Of these, households that regularly sell something</label><input class="in" id="mem" type="number" inputmode="numeric" value="${mine?mine.money:''}">
     <label class="f">Households that started selling since the last count</label><input class="in" id="men" type="number" inputmode="numeric">
     <div class="xs mut" style="margin-top:8px">Size bands (optional, among those that sell)</div>${ME_BANDS.map(([k,l])=>`<label class="f">${l}</label><input class="in meb" data-k="${k}" type="number" inputmode="numeric">`).join('')}
     <button class="btn y" style="margin-top:12px" data-a="meSave">Save the Count</button></div>`:''}
   ${rows.length?`<div class="sec">Village counts (${rows.length})</div><div class="card" style="padding:6px 12px"><table class="sm" style="width:100%"><tr><th style="text-align:left">Village</th><th>Households</th><th>In money economy</th><th>New</th></tr>${rows.map(x=>`<tr><td>${esc(x.village)}${x.sample?' <span class="xs mut">SAMPLE</span>':''}<div class="xs mut">${esc(subName(x.sub))} · ${ago(x.ts)}</div></td><td style="text-align:center">${x.total}</td><td style="text-align:center">${x.money} · ${pc0(x.money,x.total)}${x.prev?`<div class="xs mut">was ${pc0(x.prev.money,x.prev.total)}</div>`:''}</td><td style="text-align:center">${x.newly||0}</td></tr>`).join('')}</table></div>`:''}
   <div class="src">The parish is where this effort is checked: ${esc(IDEA_SRC.parish.s)}.</div>`}

function supportSheet(){const mine=XD('support',[]).filter(x=>x.uk===myUK()).sort((a,b)=>(b.prog&&b.prog!=='local'?1:0)-(a.prog&&a.prog!=='local'?1:0)||b.ts-a.ts),del=mine.filter(s=>s.status==='Delivered');
  return `<div class="card"><div class="stat"><div><b>${ugxN(del.reduce((a,s)=>a+supVal(s),0))}</b><span class="xs mut">delivered (standard rates)</span></div><div><b>${ugxN(mine.filter(s=>s.status==='Pledged').reduce((a,s)=>a+supVal(s),0))}</b><span class="xs mut">pledged, not yet delivered</span></div></div>
   <p class="sm" style="margin:6px 0 0">Outside support is not only money. Labour, land, materials and expertise count too. Each is valued at a standard rate so nobody inflates it, and only what actually arrived counts as delivered. Support linked to an NDP IV programme or a growth engine is listed first.</p></div>
   <div class="card"><b class="sm">Record support</b><label class="f">Type</label><select class="in" id="sty">${SUPPORT_TYPES.map(t=>`<option value="${t[0]}">${t[1]} (${t[2]}) · ${ugxN(t[3])} each</option>`).join('')}</select>
   <label class="f">How much</label><input class="in" id="sq" type="number" inputmode="numeric" placeholder="e.g. 40"><label class="f">From whom</label><input class="in" id="sfrom" placeholder="e.g. Church youth group, a retired engineer">
   <label style="display:flex;gap:8px;margin-top:8px" class="sm"><input type="checkbox" id="scons"> They agreed to be named</label>
   <label class="f">For which programme</label><select class="in" id="sprog">${PROGS.map(p=>`<option value="${p.id}">${esc(p.n)}</option>`).join('')}<option value="local">Local priority</option></select>
   <label class="f">Status</label><select class="in" id="sst"><option>Pledged</option><option>Delivered</option></select>
   <button class="btn y" style="margin-top:12px" data-a="supSave">Save</button></div>
   ${mine.length?`<div class="sec">Recorded (${mine.length})</div><div class="card" style="padding:2px 12px">${mine.map(s=>{const t=SUPPORT_TYPES.find(x=>x[0]===s.type);return `<div class="list-item"><div class="grow"><div class="t1">${s.qty} ${esc(t?t[2]:'')} · ${ugxN(supVal(s))}</div><div class="t2 wrap">${esc(s.named?s.from:'Contributor not named')} · ${esc(progName(s.prog))}</div></div><span class="chip ${s.status==='Delivered'?'c-ok':'c-warn'}">${esc(s.status)}</span>${s.status==='Pledged'?`<button class="btn ghost sm" data-a="supDel" data-v="${esc(s.id)}">Delivered</button>`:''}</div>`}).join('')}</div>`:''}
   <div class="src">Rates are DEMO figures. In real use the district sets the standard rates.</div>`}

function treatiesSheet(){const L=treatiesHere(),low=lowSeat(),secs=[...new Set(L.map(t=>t[0]))];
  return `<div class="card sm">${low?'Before agreeing a village priority, ask these questions. They come from agreements Uganda has signed, so every plan, even a small one, helps keep those promises.':'Uganda is party to these agreements. Each line says what it commits Uganda to, and the plain question village leaders are asked when they set priorities.'}${EXTRACTIVE_COUNCILS.includes(CID)?' Mining and oil questions appear because extraction happens in '+esc(CNF)+'.':''}</div>
   ${secs.map(s=>`<div class="sec">${esc(s)}</div><div class="card" style="padding:2px 12px">${L.filter(t=>t[0]===s).map(t=>`<div class="list-item" style="display:block">${low?`<div class="t1">${esc(t[3])}</div>`:`<div class="t1">${esc(t[1])}</div><div class="t2 wrap">${esc(t[2])}</div><div class="xs" style="margin-top:4px">Question for village plans: <i>${esc(t[3])}</i></div>`}</div>`).join('')}</div>`).join('')}
   ${low?'':'<div class="src">Check the Ministry of Foreign Affairs treaty register before quoting any of these in an official document.</div>'}`}

function vqSheet(){const L=myVQ(),r=role(),canV=VQ_VERIFIERS.includes(r);
  return `<div class="card sm">When a figure is far outside the usual range (more households than the census counted, or several times what other leaders report), it waits here before it counts in Priority Action totals. It is <b>please confirm</b>, not suspicion: real good news gets flagged too. A CIMIC officer checks first, then the RDC, then the OWC Regional Coordinator. If nobody acts within ${VQ_DAYS} days, the figure counts, marked "unverified". Nobody verifies their own figure.</div>
   ${L.length?`<div class="card" style="padding:2px 12px">${L.map(it=>{const s=vqState(it);return itemBtn('vqi:'+encodeURIComponent(it.key),'⚖️',`${esc(it.label)}: ${Number(it.value).toLocaleString()} ${esc(it.unit)}`,`${esc(it.by)} · ${ago(it.ts)}${s.code==='awaiting'?' · now with '+esc(s.withWho):''}${it.sample?' · SAMPLE':''}`,`<span class="chip ${s.cls}">${esc(s.label)}</span>`)}).join('')}</div>`:'<div class="card sm">No figures waiting.</div>'}
   ${canV?'':'<p class="xs mut">You can see your own figures here. CIMIC officers and the RDC verify.</p>'}`}
function vqiSheet(key){const it=vqItems().find(x=>x.key===key);if(!it)return '<div class="card sm">Not found.</div>';const s=vqState(it),can=vqCanVerify(it,role(),myUK())&&!it.sample;
  return `<div class="card"><div class="xs mut">FIGURE ${s.code==='awaiting'?'AWAITING VERIFICATION':'CHECKED'}</div><h3 style="margin:4px 0">${Number(it.value).toLocaleString()} ${esc(it.unit)}</h3><div class="sm">${esc(it.label)}</div><div class="xs mut">${esc(it.by)} · ${esc(subName(it.sub))} · ${ago(it.ts)}</div></div>
   <div class="card" style="border-left:5px solid var(--warn)"><b class="sm">Please confirm</b><p class="sm" style="margin:4px 0 0">${esc(it.reason)}.</p>${s.code==='awaiting'?`<p class="xs mut" style="margin:4px 0 0">Now with: ${esc(s.withWho)}. Counts as unverified in ${s.daysLeft} day(s) if nobody acts.</p>`:''}</div>
   ${s.dec?`<div class="card" style="background:var(--info-bg)"><b class="sm">${esc(s.label)}</b>${s.dec.value!=null?`<div class="sm">Corrected figure: <b>${Number(s.dec.value).toLocaleString()}</b> (the original stays on record)</div>`:''}<p class="sm" style="margin:4px 0 0">${esc(s.dec.note||'')}</p><div class="xs mut">${esc(s.dec.by)} · ${ago(s.dec.ts)}</div></div>`:''}
   ${can&&s.code==='awaiting'?`<div class="card"><b class="sm">Verify</b><label class="f">How did you check?</label><input class="in" id="vqn" placeholder="e.g. Visited, saw the farmer list, spoke to the LC2"><label class="f">Corrected figure (only if wrong)</label><input class="in" id="vqv" type="number" inputmode="numeric">
     <div class="btns" style="margin-top:10px"><button class="btn y sm" data-a="vqDo" data-v="verified|${esc(key)}">Confirm as Reported</button><button class="btn ghost sm" data-a="vqDo" data-v="corrected|${esc(key)}">Save Correction</button><button class="btn ghost sm" data-a="vqDo" data-v="returned|${esc(key)}">Send Back to the Leader</button></div></div>`:''}
   ${it.uk===myUK()&&s.code==='awaiting'?'<p class="xs mut">This is your figure. A verifier will check it; you will see the result here and in the priority action.</p>':''}`}

function yearSheet(){const me=myUK(),yr=new Date().getFullYear(),from=new Date(yr,0,1).getTime(),by={};
  const add=(p,k,n=1)=>{p=p||'dpi';(by[p]=by[p]||{a:0,r:0,d:0,i:0,v:0,s:0})[k]+=n};
  allActions(D).filter(a=>a.uk===me&&a.ts>=from).forEach(a=>add(progOf(a)||(a.atms==='A'?'agro':''),'a'));
  allReports(D).filter(r=>r.uk===me&&r.ts>=from).forEach(r=>add(progOf(r),'r'));
  allDirectives(D).forEach(d=>{const m=(D.dirResp[d.id]||[]).find(r=>r.uk===me);if(m&&m.ts>=from&&m.status==='Done')add(d.prog||(d.atms==='A'?'agro':''),'d')});
  XD('inits',[]).filter(x=>x.uk===me).forEach(x=>add(x.prog==='local'?'':x.prog,'i'));
  XD('support',[]).filter(s=>s.uk===me&&s.status==='Delivered').forEach(s=>add(s.prog==='local'?'':s.prog,'s',supVal(s)));
  const rows=Object.entries(by),tot=k=>rows.reduce((a,[,v])=>a+v[k],0);
  return `<div class="card"><div class="xs mut">${yr} SO FAR · ${esc(byLine())}</div><div class="stat"><div><b>${tot('a')+tot('r')}</b><span class="xs mut">actions and reports</span></div><div><b>${tot('d')}</b><span class="xs mut">priority actions completed</span></div><div><b>${ugxN(tot('s'))}</b><span class="xs mut">outside support delivered</span></div><div><b>${XD('visits',[]).filter(v=>v.uk===me&&v.ts>=from).length}</b><span class="xs mut">monitoring visits</span></div></div>
   <p class="sm" style="margin:6px 0 0">This is <b>your contribution</b>: your piece of the puzzle. It does not claim your work alone moved a national figure. It shows what you did, under which NDP IV programme, next to where ${esc(CNF)} stands on its own plan.</p></div>
   ${rows.length?`<div class="card" style="padding:6px 12px"><table class="sm" style="width:100%"><tr><th style="text-align:left">Programme</th><th>Actions</th><th>Reports</th><th>Priority actions done</th><th>Initiatives</th></tr>${rows.map(([p,v])=>`<tr><td>${esc(progName(p))}</td><td style="text-align:center">${v.a}</td><td style="text-align:center">${v.r}</td><td style="text-align:center">${v.d}</td><td style="text-align:center">${v.i}</td></tr>`).join('')}</table></div>`:'<div class="card sm">Nothing recorded yet this year. Everything you log under Messages, Reports and My Leadership is counted here.</div>'}
   <div class="btns"><button class="btn ghost sm" data-a="open" data-v="targets">Where ${esc(CN)} stands on its plan targets</button></div>
   <p class="xs mut">A running version is kept all year, so the December report holds no surprises.</p>`}

function fbCard(d){const st=fbStats(d),me=(D.dirResp[d.id]||[]).find(r=>r.uk===myUK()),note=noteFor(d),mine=me?vqItems().find(it=>it.key==='dr:'+me.id):null;
  const ok=st.replied>=NOTE_MIN;
  return `<div class="card sm"><div class="xs mut" style="font-weight:800;letter-spacing:.04em">WHAT OTHER LEADERS REPORTED</div>
   ${me?`<div style="margin-top:4px"><b>You said:</b> ${esc(me.status||'')}${me.n!=null?` · ${Number(me.n).toLocaleString()} ${esc(d.unit||'')}`:''}${me.note?` · “${esc(me.note)}”`:''}</div>`:''}
   ${mine?`<div style="margin-top:4px">${(s=>`<span class="chip ${s.cls}">${esc(s.label)}</span> `)(vqState(mine))}Your figure ${vqState(mine).held?'is held out of the totals until it is checked':'counts in the totals'}. <button class="btn ghost sm" data-a="open" data-v="vqi:${encodeURIComponent(mine.key)}">See why</button></div>`:''}
   ${ok?`<div style="margin-top:6px"><b>Across ${st.total.toLocaleString()} leaders asked in ${esc(CN)}:</b> ${pc0(st.met,st.total)} met the target · ${pc0(st.acting,st.total)} acting · ${pc0(st.readNoAction,st.total)} read it, no action yet · ${pc0(st.notReached,st.total)} not reached yet (no airtime, phone or network).</div><div class="xs mut">Counts: ${st.met} met, ${st.acting} acting, ${st.readNoAction} read only, ${st.notReached} not reached. Includes simulated demo leaders.</div>`:`<div style="margin-top:6px">Only ${st.replied} leader(s) have replied so far: too few to compare fairly. This fills in once ${NOTE_MIN} have replied.</div>`}
   ${note&&note.status==='approved'?`<div style="margin-top:8px;padding:8px;background:var(--info-bg);border-radius:8px"><b>Next step:</b> ${esc(note.text)}<div class="xs mut">Drafted by ${esc(note.by)} · approved by ${esc(note.appBy)} · ${ago(note.appTs)}</div></div>`:'<div class="xs mut" style="margin-top:6px">When Mission 86 has looked at all the replies, the agreed next step appears here.</div>'}</div>`}

const _sh16=sheetHTML;
sheetHTML=function(key){const i=key.indexOf(':'),k=i<0?key:key.slice(0,i),id=i<0?'':key.slice(i+1);let t,b;
  const wrap=()=>`<div class="sheet" data-key="${esc(key)}"><div class="sh-hdr"><button class="ibtn" data-a="back" aria-label="Back">←</button><h2>${esc(t)}</h2></div><div class="sh-body">${b}</div></div>`;
  const S16={lead:['My Leadership',()=>leadMenu()],agenda:['My Agenda',agendaSheet],inits:['My Initiatives',initsSheet],initNew:['Record an Initiative',initNewSheet],init:['Initiative',()=>initSheet(id)],visits:['Monitoring Visits',visitsSheet],visit:['Monitoring Visit',()=>visitSheet(id)],support:['Outside Support',supportSheet],treaties:[lowSeat()?'Questions for Every Plan':'Agreements Uganda Is Party To',treatiesSheet],vq:['Verification Tray',vqSheet],vqi:['Verify a Figure',()=>vqiSheet(decodeURIComponent(id))],year:['My Year',yearSheet],obs:['Outputs & Outcomes',obsSheet],ob:['Outcome Checks',()=>obSheet(id)],money:['Households in the Money Economy',moneySheet]};
  if(S16[k]&&S.user){t=S16[k][0];b=S16[k][1]();return wrap()}
  let h=_sh16(key);if(typeof h!=='string'||!h)return h;
  if(k==='dir'){const d=allDirectives(D).find(x=>x.id===id);if(d)h=h.replace(/<\/div><\/div>\s*$/,fbCard(d)+basisCard(d)+'</div></div>')}
  if(k==='tools')h=h.replace(/<div class="sec">Opportunities<\/div>/,m=>leadMenu()+m);
  if(k==='library')h=h.replace('<div class="sh-body">','<div class="sh-body">'+libraryHTML());
  return h};

EXT.agSave=()=>{const picks=[...document.querySelectorAll('.agp:checked')].map(x=>x.value);if(picks.length>AGENDA_MAX){toast('Pick at most '+AGENDA_MAX);return}
  const old=agendaOf(myUK()),words={...old.words};document.querySelectorAll('.agw').forEach(x=>words[x.dataset.id]=x.value.trim());
  XD('agenda',{})[myUK()]={picks,words,local:($('#agl')?.value||'').trim(),ts:Date.now(),by:byLine()};save();refreshTop();toast(picks.length?'Agenda saved ✓ add your own words under each pick':'Agenda saved')};
document.addEventListener('change',e=>{if(e.target.classList&&e.target.classList.contains('agp')){const n=document.querySelectorAll('.agp:checked').length;if(n>AGENDA_MAX){e.target.checked=false;toast('Pick at most '+AGENDA_MAX);return}
  const ag=agendaOf(myUK()),words={...ag.words};document.querySelectorAll('.agw').forEach(x=>words[x.dataset.id]=x.value.trim());XD('agenda',{})[myUK()]={...ag,picks:[...document.querySelectorAll('.agp:checked')].map(x=>x.value),words,local:($('#agl')?.value||'').trim()};DB.save(D);refreshTop()}});
EXT.initSuggest=()=>{const tt=$('#it').value.trim(),dd=$('#id').value.trim();if(!tt){toast('Give it a name first');return}V.initDraft={t:tt,d:dd,sug:initSuggest(tt+' '+dd)};refreshTop()};
EXT.initSave=()=>{const dr=V.initDraft||{},tt=$('#it').value.trim(),dd=$('#id').value.trim(),p=$('#ip').value;if(!tt){toast('Give it a name');return}
  const sug=initSuggest(tt+' '+dd);XD('inits',[]).unshift({id:'in'+Date.now(),uk:myUK(),by:byLine(),role:role(),sub:scope()[0],t:tt,d:dd,prog:p==='local'?'local':p,local:p==='local',links:sug.filter(x=>x!==p),target:$('#ig').value.trim(),support:$('#is').value.trim(),shared:$('#ish').checked,updates:[],ts:Date.now()});
  V.initDraft=null;save();goBack();refreshTop();toast($('#ish')?.checked?'Saved and shared ✓':'Saved ✓ private until you share it')};
EXT.initUpd=v=>{const x=XD('inits',[]).find(y=>y.id===v),u=$('#iu').value.trim();if(!x||!u){toast('Write the update');return}(x.updates=x.updates||[]).unshift({t:u,ts:Date.now()});save();refreshTop();toast('Update added ✓')};
EXT.initShare=v=>{const x=XD('inits',[]).find(y=>y.id===v);if(!x)return;x.shared=true;x.sharedTs=Date.now();save();refreshTop();toast('Shared ✓ other leaders and Mission 86 can see it, with your name')};
EXT.visAdd=()=>{const n=$('#vfn').value.trim();if(!n){toast('Name the structure');return}const m=XD('myFac',{});(m[myUK()]=m[myUK()]||[]).push({id:'mf'+Date.now(),n,type:$('#vft').value,sub:scope()[0]});save();refreshTop();toast('Added ✓')};
EXT.visSave=v=>{const s=visitStructures(scope(),myUK()).find(x=>x.id===v);if(!s)return;const k=outKind(s),set=OUTCOME_SETS[k],ans={};let n=0;
  set.checks.forEach((c,i)=>{const r=document.querySelector(`input[name=oq${i}]:checked`);if(r){ans[i]=r.value;n++}});if(!n){toast('Answer at least one question');return}
  const num=$('#onum')&&$('#onum').value!==''?+$('#onum').value:null,gov=(document.querySelector('input[name=ogov]:checked')||{}).value||'';
  XD('visits',[]).unshift({id:'vi'+Date.now(),uk:myUK(),by:byLine(),role:role(),fac:v,n:s.n,sub:s.sub,kind:k,ans,num,gov,ok:set.checks.map((c,i)=>ans[i]===c[1]?i:-1).filter(i=>i>=0),need:$('#vneed').value.trim(),note:$('#vnote').value.trim(),ts:Date.now()});
  save();goBack();refreshTop();toast(`Check saved ✓ ${visitsThisQ(myUK()).length} of ${VISITS_PER_Q} visits this quarter`)};
EXT.obsF=v=>{V.obsF=v;refreshTop()};
EXT.meSave=()=>{const g=id=>$(id)&&$(id).value!==''?+$(id).value:null,t=g('#met'),m=g('#mem'),nw=g('#men')||0;
  if(!t){toast('Enter the number of households');return}if(m==null){toast('Enter how many regularly sell something');return}if(m>t){toast('Households selling cannot be more than all households');return}if(nw>m){toast('New ones cannot be more than those selling');return}
  const bands={};document.querySelectorAll('.meb').forEach(x=>{if(x.value!=='')bands[x.dataset.k]=+x.value});const bs=Object.values(bands).reduce((a,b)=>a+b,0);if(bs>m){toast('Size bands add up to more than the households selling');return}
  XD('moneyEco',[]).unshift({id:'me'+Date.now(),uk:myUK(),by:byLine(),role:role(),sub:scope()[0],village:(S.user&&S.user.village)||byLine(),total:t,money:m,newly:nw,bands,ts:Date.now()});save();refreshTop();toast('Count saved ✓')};
EXT.supSave=()=>{const q=+$('#sq').value,from=$('#sfrom').value.trim();if(!q){toast('Enter how much');return}if(!from){toast('Say who it is from');return}
  XD('support',[]).unshift({id:'su'+Date.now(),uk:myUK(),by:byLine(),role:role(),sub:scope()[0],type:$('#sty').value,qty:q,from,named:$('#scons').checked,prog:$('#sprog').value,status:$('#sst').value,ts:Date.now()});save();refreshTop();toast('Recorded ✓')};
EXT.supDel=v=>{const s=XD('support',[]).find(x=>x.id===v);if(!s)return;s.status='Delivered';s.delTs=Date.now();save();refreshTop();toast('Marked as delivered ✓')};
EXT.vqDo=v=>{const j=v.indexOf('|'),st=v.slice(0,j),key=v.slice(j+1),note=($('#vqn')?.value||'').trim(),val=($('#vqv')?.value||'').trim();
  if(!note){toast('Say how you checked');return}if(st==='corrected'&&!val){toast('Enter the corrected figure');return}
  vqDecide(key,st,note,st==='corrected'?+val:'',{by:byLine(),role:role(),uk:myUK()});refreshTop();toast(st==='verified'?'Confirmed ✓ it now counts':st==='corrected'?'Correction saved ✓ the original stays on record':'Sent back ✓ the leader will see why')};

// "My Leadership" also sits at the top of the ☰ menu
document.addEventListener('click',()=>setTimeout(()=>{const m=document.querySelector('.menu');if(m&&S.user&&!m.querySelector('[data-v="lead"]'))m.insertAdjacentHTML('afterbegin','<button data-a="open" data-v="lead">🎯 My Leadership</button>')},0));
// render() is now called by field17.js, which loads last.

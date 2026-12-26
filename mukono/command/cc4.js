/* Mission 86 · part 4: oversight of the referral network (no approval step), outputs & outcomes
   by engine and area, and contribution details on leader actions. Loaded last. */
NAV.splice(NAV.findIndex(n=>n[0]==='ndp')+1,0,['outcomes','📈','Outputs & Outcomes']);
NAV.splice(NAV.findIndex(n=>n[0]==='requests'),0,['network','🤝','Referrals & Network']);

// ---------- Referrals & network: visibility, not a bottleneck ----------
let NF='all';
SECTIONS.network=function(){const R=D.refs||[],F=R.filter(r=>NF==='all'||r.type===NF);const open=R.filter(r=>!['Done','Declined'].includes(r.status));
  const byType=REF_TYPES.map(([k,n])=>[n,R.filter(r=>r.type===k).length,'var(--g2)']);
  return head('Referrals & Network','Who is recommending, referring, sharing and asking whom. Leaders contact each other and offices directly; Mission 86 sees the network but does not approve it.')+
  `<div class="grid g4">${kpi(R.length,'referrals and requests')}${kpi(open.length,'referrals still open')}${kpi(R.filter(r=>r.to.inApp).length,'referrals between leaders in the app')}${kpi(R.filter(r=>!r.to.inApp).length,'referrals to offices not yet connected (DEMO)')}</div>
  <div class="grid g2" style="align-items:start"><div class="card"><h3>By Type</h3>${hbars(byType)}<h3 style="margin-top:12px">By Engine</h3>${hbars([...Object.entries(ATMS).map(([L,a])=>[a.n,R.filter(r=>r.atms===L).length,a.c]),['Enablers',R.filter(r=>r.atms==='E').length,'var(--n-600)'],['Not linked',R.filter(r=>!r.atms).length,'var(--n-400)']])}</div>
   <div class="card"><h3>Also in the Network</h3><div class="sm">Job information shared for project sites: <b>${allActions(D).filter(a=>a.a==='jobinfo'||a.a==='recommend').length}</b> · People referred to opportunities: <b>${allActions(D).filter(a=>a.a==='refer').length}</b></div><p class="xs mut">These are logged as leader actions and appear under Leader Actions and Local Jobs.</p></div></div>
  <div class="filters"><button class="btn ${NF==='all'?'':'ghost'}" data-a="nf" data-v="all">All</button>${REF_TYPES.map(([k,n])=>`<button class="btn ${NF===k?'':'ghost'}" data-a="nf" data-v="${k}">${n}</button>`).join('')}</div>
  <div class="card" style="padding:6px 14px">${F.length?`<table><tr><th>Subject</th><th>Type</th><th>From</th><th>To</th><th>Status</th><th>Latest</th><th></th></tr>${F.map(r=>{const last=(r.replies||[]).slice(-1)[0];return `<tr><td><b>${esc(r.subject)}</b><div class="xs mut">${esc(r.details||'')}</div></td><td class="sm">${esc(REF_TYPES.find(x=>x[0]===r.type)?.[1]||'')}</td><td class="sm">${esc(r.from.by)}</td><td class="sm">${esc(r.to.n)}<div class="xs mut">${esc(r.to.t)}</div>${r.to.inApp?'':'<span class="chip c-demo">DEMO</span>'}</td><td><span class="chip ${REF_STATUS.find(s=>s[0]===r.status)?.[1]||''}">${esc(r.status)}</span></td><td class="xs">${last?`${esc(last.by)}: ${esc(last.note||last.status)}`:ago(r.ts)}</td><td>${r.to.inApp?'':`<button class="btn ghost" data-a="refRec" data-v="${r.id}">Record reply (DEMO)</button>`}</td></tr>`}).join('')}</table>`:'<p class="sm mut" style="padding:10px 0">Nothing yet. Leaders send referrals from Contacts in the field app.</p>'}</div>`};
CX.nf=v=>{NF=v;render()};
CX.refRec=v=>{const r=D.refs.find(x=>x.id===v);const st=prompt('Reply status (Accepted, In progress, Done or Declined):','Accepted');if(!st)return;const note=prompt('Short note:','')||'';r.status=['Accepted','In progress','Done','Declined'].includes(st)?st:'Accepted';r.replies.push({by:r.to.n+' (recorded by Mission 86, DEMO)',status:r.status,note,ts:Date.now()});save();render()};

// ---------- Outputs & outcomes: what is delivered, contributed, pending, unverified ----------
let OE='A';
SECTIONS.outcomes=function(){const L=OE,R=RESULTS[L],name=L==='E'?'Enablers':ATMS[L].n;
  const atmsOfAct=a=>a.atms||IND[a.ind]?.atms||(a.pj&&PROG[PJ[a.pj]?.prog]?.atms)||'';
  const Ac=allActions(D).filter(a=>L==='E'?(a.pj&&PROG[PJ[a.pj]?.prog]?.c==='Enablers'||['G1','G2','G3'].includes(a.ind)):atmsOfAct(a)===L);
  const res=a=>D.followups[a.id]||a.res;const ach=Ac.filter(a=>res(a)&&res(a).v!=='No'),pend=Ac.filter(a=>a.expect&&!res(a)),failed=Ac.filter(a=>res(a)&&res(a).v==='No');
  const reps=allReports(D).filter(r=>(L==='E'?PROG[progOf(r)]?.c==='Enablers':atmsOf(r)===L)),unv=reps.filter(r=>!D.verif[r.id]);
  const offices=[...new Set(Ac.map(a=>a.role))];const deps=Ac.filter(a=>a.dep),cons=Ac.filter(a=>a.con);
  const kindN=k=>Ac.filter(a=>a.contrib===k).length;
  return head('Outputs & Outcomes','National outcomes are reached by many offices together. Here: what each office delivered, what it contributed to, what is pending or unverified, and what is holding things back. No single office is scored on a national outcome.')+
  `<div class="filters">${['A','T','M','S','E'].map(k=>`<button class="btn ${OE===k?'':'ghost'}" data-a="oe" data-v="${k}">${k==='E'?'Enablers':ATMS[k].n}</button>`).join('')}</div>
  <div class="grid g2" style="align-items:start"><div class="card"><h3>Results Chain · ${esc(name)}</h3>
   <div class="rc"><div class="rl nat"><span class="xs">NATIONAL OUTCOME · ${esc(R.nat[1])}</span><b>${esc(R.nat[0])}</b></div>${R.mid.map(m=>`<div class="rl"><span class="xs">${esc(m[1].toUpperCase())}${m[2]==='interp'?' · INTERPRETATION':''}</span>${esc(m[0])}</div>`).join('')}
   <div class="rl"><span class="xs">LOCAL OUTPUTS (LEADING INDICATORS)</span>${R.ind.map(x=>{const i=IND[x];if(!i)return '';const s=indCC(x);return `<div class="sm">${esc(i.n)}: <b>${s.done.toLocaleString()}</b> achieved${s.com?` of ${s.com.toLocaleString()} committed`:''}</div>`}).join('')||'<span class="sm mut">None defined yet</span>'}</div></div>
   <div class="src">National outcomes: NDP IV and the Tenfold Growth Strategy. District targets: Mukono District Development Plan IV. Intermediate outcomes marked INTERPRETATION are CivicTrack's wording, not official targets. PIAP detail for Mukono is not yet loaded.</div></div>
   <div class="card"><h3>Contributions</h3><div class="grid g3" style="gap:8px">${kpi(ach.length,'results achieved (reported by leaders)')}${kpi(pend.length,'actions pending follow-up')}${kpi(unv.length,'reports not yet verified')}</div>
    <div class="sm" style="margin-top:10px"><b>${offices.length}</b> office type${offices.length===1?'':'s'} contributing: ${offices.map(r=>ROLE_NAMES[r]||r).join(', ')||'none yet'}.</div>
    <div class="sm" style="margin-top:6px">Kinds of result recorded: outputs <b>${kindN('output')}</b> · contributions to shared results <b>${kindN('shared')}</b> · enabling steps <b>${kindN('enable')}</b> · not classified <b>${Ac.filter(a=>!a.contrib).length}</b>${failed.length?` · did not work <b>${failed.length}</b>`:''}</div>
    <h3 style="margin-top:14px">Dependencies and Constraints</h3>${deps.map(a=>`<div class="bul sm"><b>${esc(a.t)}</b> depends on: ${esc(a.dep)}</div>`).join('')}${cons.map(a=>`<div class="bul sm"><b>${esc(a.t)}</b> held back by: ${esc(a.con)}</div>`).join('')||(!deps.length?'<p class="sm mut">None recorded yet. Leaders can add them when logging an action.</p>':'')}</div></div>
  <div class="card" style="padding:6px 14px"><h3 style="margin-top:8px">By Area</h3><table><tr><th>Sub-county</th><th class="n">Actions</th><th class="n">Achieved</th><th class="n">Pending</th><th class="n">Reports unverified</th><th>Offices involved</th></tr>${SUBS.map(s=>{const a=Ac.filter(x=>x.sub===s.id),r=reps.filter(x=>x.sub===s.id&&!D.verif[x.id]);if(!a.length&&!r.length)return '';return `<tr><td>${s.n}</td><td class="n">${a.length}</td><td class="n">${a.filter(x=>res(x)&&res(x).v!=='No').length}</td><td class="n">${a.filter(x=>x.expect&&!res(x)).length}</td><td class="n">${r.length}</td><td class="sm">${[...new Set(a.map(x=>ROLE_NAMES[x.role]||x.role))].join(', ')}</td></tr>`}).join('')||'<tr><td colspan="6" class="mut">Nothing recorded for this engine yet.</td></tr>'}</table></div>`};
CX.oe=v=>{OE=v;render()};

// ---------- Leader actions: show kind of result, dependency, constraint ----------
const _act4=SECTIONS.actions;SECTIONS.actions=function(){let h=_act4();
  allActions(D).forEach(a=>{if(!(a.contrib||a.dep||a.con))return;const tag=`<b>${esc(a.t)}</b></td>`;h=h.replace(tag,`<b>${esc(a.t)}</b>${a.contrib?`<div class="xs"><span class="chip c-blue">${esc(CONTRIB.find(c=>c[0]===a.contrib)?.[1]||'')}</span></div>`:''}${a.dep?`<div class="xs mut">Depends on: ${esc(a.dep)}</div>`:''}${a.con?`<div class="xs mut">Held back by: ${esc(a.con)}</div>`:''}</td>`)});
  return h.replace("What leaders did: meetings convened, farm and site visits, job information shared, follow-ups.","What leaders did, the kind of result (output, contribution to a shared result, or enabling step), and what each depends on.")};
// ATMS heading gets a short note on scoring
const _atms4=SECTIONS.atms;SECTIONS.atms=function(){return _atms4().replace('drive the Tenfold Growth Strategy. For each engine:','drive the Tenfold Growth Strategy. Progress rings show how far current requests are towards their own targets; they do not measure national outcomes. For each engine:')};
// render in cc5

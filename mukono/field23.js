/* CivicTrack field app · part 23 (v18): the NDP IV feed.
   The NDP IV tab opens with what the plan holds for this area: projects being built here (monitor them), projects nearby
   (prepare people, report on access, advocate for local labour), plans for every council, and opportunities.
   The earlier NDP IV cards follow under "More about NDP IV". LC1 and LC2 reach the feed from their More tab. */

const NF_ROLE_TXT={host:['📍 Being built in your area','c-blue'],catch:['🧭 Nearby: your people can benefit','c-ok'],all:['🇺🇬 Planned for every council','c-demo'],lg:['🏛️ Your council delivers this','c-demo'],opp:['💼 Opportunity','c-ok']};
const nfProg=p=>(PROG[p]||{}).n||'';
function nfRow(it,role){const id=it.id||('lg_'+it[0]),t=it.n||it.t||it[1],R=NF_ROLE_TXT[role];
  const sub=role==='host'||role==='catch'?(it.where||'')+(role==='catch'&&it.role&&it.role.why?' · '+it.role.why:''):role==='lg'?'PIAP output '+it[0]+' · '+nfProg(it[2]):role==='all'?nfProg(it.prog):'';
  const st=role==='host'||role==='catch'?`<span class="chip">${esc(NF_STATUS[it.status||'planned'])}</span>`:'';
  return `<button class="list-item" data-a="open" data-v="nf:${esc(id)}"><div class="av soft" style="font-size:20px">${role==='host'?'📍':role==='catch'?'🧭':role==='lg'?'🏛️':role==='opp'?'💼':'🇺🇬'}</div><div class="grow"><div class="t1">${esc(t)}</div><div class="t2">${esc(sub)}</div><div style="margin-top:3px">${st}</div></div><span class="chev">›</span></button>`}
function nfFeedHTML(full){const F=nfFeed(),sec=(h,s)=>`<div class="sec">${h}</div>${s}`,card=x=>`<div class="card" style="padding:2px 12px">${x}</div>`;
  let h=`<div class="card" style="border-left:5px solid var(--g)"><b>What NDP IV holds for ${esc(CNF)}</b><p class="sm" style="margin:4px 0 0">Projects being built here are yours to monitor. Projects nearby are a chance for your people: share information, report whether people can reach them, and push for local labour and local firms. "Planned" means in the plan, not yet promised or funded.</p></div>`;
  h+=sec('📍 Being built in your area · monitor',F.host.length?card(F.host.map(i=>nfRow(i,'host')).join('')):`<div class="card"><p class="sm" style="margin:0"><b>No NDP IV project is named in ${esc(CNF)} in this demo.</b> That is not the end of it: take your area's most pressing need to the council budget conference with evidence (numbers, photos, people affected), and check the plans for every council below.</p><button class="btn ghost sm" style="margin-top:8px" data-a="open" data-v="nf:case">How to make the case</button></div>`);
  if(F.catch.length)h+=sec('🧭 Nearby · prepare your people',card(F.catch.map(i=>nfRow(i,'catch')).join('')));
  h+=sec('🇺🇬 Planned for every council · check your area is on the list',card(F.all.map(i=>nfRow(i,'all')).join('')));
  h+=sec('💼 Opportunities and rules to use',card(F.opp.map(i=>nfRow(i,'opp')).join('')));
  h+=full?sec('🏛️ What your council delivers every year (PIAP outputs)',card(F.lg.map(i=>nfRow(i,'lg')).join(''))):`<button class="btn ghost" style="width:100%;margin:8px 0" data-a="open" data-v="nffeed">🏛️ What your council delivers every year (${F.lg.length})</button>`;
  return h}
// The NDP IV tab: the feed first, the earlier cards after
const _nv23=ndpView;ndpView=function(){const base=_nv23();if(simpleSeat())return base;return `<div style="padding:12px 12px 0">${nfFeedHTML(false)}</div><div class="sec" style="padding:0 14px">More about NDP IV</div>${base}`};
// LC1 and LC2: one tile in More
const _mv23=moreView;moreView=function(){return _mv23().replace('<div class="card" style="padding:2px 12px">',`<div class="card" style="padding:2px 12px">${itemBtn('nffeed','📘','NDP IV near you','What is being built here and nearby, and how your people can benefit')}`)};
function nfDo(role,it){const n=it.n||it.t||'';if(role==='host')return [['Find out the stage','Ask the implementing ministry or the District Engineer or Planner what stage it is at, and when work starts.'],['Visit and photograph','If work has started, visit the site and take photos with CivicTrack (time and place are stamped).'],['Count local jobs','Ask the contractor how many workers are from your area, especially for unskilled work.'],['Report it','Send what you find, so Mission 86 and the council can follow up.']];
  if(role==='catch')return [['Share information','Tell your people what is planned, where, and what stage it is at. Say clearly whether it is planned, funded or under way.'],['Prepare young people','Tell them which skills the project needs (below) and where to get trained.'],['Advocate for local labour','Through the council, the MP and the contractor, ask that unskilled work goes to people from the area, and that local firms get subcontracts.'],['Report on access','Report whether people from your area can actually reach and use it, or get work on it.']];
  return []}
const _sh23=sheetHTML;sheetHTML=function(key){
  if(S.user&&key==='nffeed')return mSheet(key,'NDP IV Near You',nfFeedHTML(true));
  if(S.user&&key==='nf:case')return mSheet(key,'Making the Case',`<div class="card"><p class="sm" style="margin-top:0">When a need is not in NDP IV or the council plan, the way in is the council's planning and budget cycle.</p><ol class="sm" style="padding-left:20px;margin:6px 0">
    <li>Pick one need that affects many people, such as a road, a water point or a school.</li><li>Gather evidence: how many people, how far they travel, photos (CivicTrack stamps the time and place).</li><li>Raise it at the parish and sub-county planning meetings, then at the council budget conference.</li><li>Ask your councillor and MP to support it, and follow up in council.</li><li>Report what you did in CivicTrack, so Mission 86 can see where needs are going unmet.</li></ol>
    <button class="btn y" style="width:100%" data-a="nfRep" data-v="action|case|Raised an unmet need for the plan">Log What I Did</button></div>`);
  if(S.user&&key.startsWith('nf:')){const id=key.slice(3),it=nfById(id);if(!it)return mSheet(key,'NDP IV','<p class="sm">This item is no longer in the feed.</p>');
    if(id.startsWith('lg_')){const [code,n,prog,what,q,act]=it;return mSheet(key,'What Your Council Delivers',`<div class="card"><span class="chip c-demo">PIAP output ${esc(code)}</span> <span class="chip">${esc(nfProg(prog))}</span>
      <h3 style="margin:8px 0 4px">${esc(n)}</h3><div class="pexl">In plain words</div><p class="sm" style="margin:2px 0 0">${esc(what)}</p><div class="pexl">Check</div><p class="sm" style="margin:2px 0 0">${esc(q)}</p><div class="pexl">What you can do</div><p class="sm" style="margin:2px 0 0">${esc(act)}</p>
      <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button class="btn y" data-a="nfRep" data-v="issue|${esc(id)}|${esc(n.slice(0,60))}">📷 Report What You See</button><button class="btn ghost" data-a="nfRep" data-v="action|${esc(id)}|${esc(n.slice(0,60))}">✊🏾 Log an Action</button></div>
      <p class="xs mut" style="margin:8px 0 0">Source: ${esc(NF_LGSRC[0])}. Every council plans and reports on its PIAP outputs each quarter.</p></div>`)}
    if(id.startsWith('o_'))return mSheet(key,'Opportunity',`<div class="card"><h3 style="margin:0 0 6px">${esc(it.t)}</h3><p class="sm">${esc(it.b)}</p><div class="pexl">What you can do</div><p class="sm" style="margin:2px 0 0">${esc(it.do)}</p>
      <button class="btn y" style="width:100%;margin-top:10px" data-a="nfRep" data-v="action|${esc(id)}|${esc(it.t.slice(0,60))}">Log What I Did</button><p class="xs mut" style="margin:8px 0 0">Source: ${esc(it.src[0])}</p></div>`);
    const R=nfRole(it,CID),role=id.startsWith('a_')?'all':R.r==='host'?'host':R.r==='catch'?'catch':'all',RT=NF_ROLE_TXT[role],sk=NF_SKILLS[it.kind]||[];
    const steps=nfDo(role,it);
    return mSheet(key,'NDP IV',`<div class="card"><span class="chip ${RT[1]}">${RT[0]}</span> ${role!=='all'?`<span class="chip">${esc(NF_STATUS[it.status||'planned'])}</span>`:''} <span class="chip">${esc(nfProg(it.prog))}</span>
      <h3 style="margin:8px 0 4px">${esc(it.n)}</h3>${it.where?`<p class="sm mut" style="margin:0">${esc(it.where)}</p>`:''}
      ${role==='catch'&&R.why?`<div class="pexl">Why you see it</div><p class="sm" style="margin:2px 0 0">${esc(R.why)}. People from your area may find work, supply goods or use it.</p>`:''}
      ${role==='host'?`<div class="pexl">Why you see it</div><p class="sm" style="margin:2px 0 0">It is planned in your area, so following its progress falls to leaders here.</p>`:''}
      ${it.ask?`<div class="pexl">Check</div><p class="sm" style="margin:2px 0 0">${esc(it.ask)}</p>`:''}
      ${it.mda||it.cost||it.period?`<div class="pexl">Details</div><p class="xs" style="margin:2px 0 0">${it.mda?'<b>Responsible:</b> '+esc(it.mda)+'<br>':''}${it.cost?'<b>Cost:</b> '+esc(it.cost)+'<br>':''}${it.period?'<b>Period:</b> '+esc(it.period):''}</p>`:''}</div>
      ${steps.length?`<div class="card"><b>What you can do</b><ol class="sm" style="padding-left:20px;margin:6px 0">${steps.map(s=>`<li><b>${esc(s[0])}.</b> ${esc(s[1])}</li>`).join('')}</ol>
        <div style="display:flex;gap:8px;flex-wrap:wrap">${role==='host'?`<button class="btn y" data-a="nfRep" data-v="action|${esc(id)}|Followed up: ${esc(it.n.slice(0,50))}">📷 Report Progress</button>`:`<button class="btn y" data-a="nfRep" data-v="issue|${esc(id)}|Access to ${esc(it.n.slice(0,50))}">Report on Access</button><button class="btn ghost" data-a="nfRep" data-v="action|${esc(id)}|Raised local labour for ${esc(it.n.slice(0,40))}">Log Advocacy</button>`}</div></div>`
       :`<div class="card"><button class="btn y" style="width:100%" data-a="nfRep" data-v="action|${esc(id)}|Checked: ${esc(it.n.slice(0,50))}">Log What I Found Out</button></div>`}
      ${sk.length?`<div class="card"><b>Skills it needs</b><ul class="sm" style="padding-left:20px;margin:6px 0">${sk.map(s=>'<li>'+esc(s)+'</li>').join('')}</ul><p class="xs mut" style="margin:0">A typical guide for this kind of project, not a hiring list. Young people can prepare through vocational institutes, apprenticeships and the contractor's recruitment desk.</p></div>`:''}
      ${role!=='all'?`<div class="card"><b>Local labour and local firms</b><p class="sm" style="margin:6px 0">${esc(NF_LABOUR_NOTE)}</p>${NF_OPP.slice(0,3).map(o=>`<button class="linkbtn sm" data-a="open" data-v="nf:${o.id}" style="display:block;margin:4px 0">› ${esc(o.t)}</button>`).join('')}</div>`:''}
      <p class="xs mut" style="padding:0 4px">Source: ${it.named?'NDP IV, as named for this council':esc(NF_NDP[0])}. Status shows what is known; check the current stage with the implementing body.</p>`)}
  return _sh23(key)};
EXT.nfRep=v=>{const [k,id,...t]=v.split('|');V.draft=newDraft(k);V.draft.rt=t.join('|');V.draft.nf=id;openSheet('new')};
const _sub23=submitReport;submitReport=async function(){const nf=V.draft&&V.draft.nf,before=D.reports[0]&&D.reports[0].id;await _sub23();const r=D.reports[0];if(nf&&r&&r.id!==before){r.nf=nf;save()}};

render();

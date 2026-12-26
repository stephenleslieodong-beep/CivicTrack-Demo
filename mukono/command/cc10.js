/* CivicTrack Mission 86 · part 10: the 24 December 2026 decisions, for the hub.
   Sign-in is for the national oversight level and OWC's Chief Coordinator and Deputy. All other OWC staff, CIMIC
   and RDCs work from the field app. Analysts at the centre draft next-step notes; the OWC Deputy approves them.
   New sections: tips for area challenges, agricultural zones, and the country's calendar. Messages carry a type
   (task, suggestion, formal instruction) and a budget line. Ideas from the field come from leaders' replies.
   Loaded last: calls render(). */

HUB_ROLES.splice(0,HUB_ROLES.length,
 {id:'owcl',ic:'⭐',n:'OWC Chief Coordinator',d:'Operation Wealth Creation · national',scope:'national',title:'OWC Chief Coordinator'},
 {id:'owcd',ic:'⭐',n:'OWC Deputy Chief Coordinator',d:'Approves next-step notes · national',scope:'national',title:'OWC Deputy Chief Coordinator'},
 {id:'op',ic:'🏛️',n:'Office of the President / Presidency',d:'National oversight',scope:'national',title:'Office of the President'},
 {id:'opm',ic:'🏛️',n:'Office of the Prime Minister',d:'National oversight',scope:'national',title:'Office of the Prime Minister'},
 {id:'npa',ic:'📐',n:'National Planning Authority',d:'National oversight',scope:'national',title:'National Planning Authority'},
 {id:'mof',ic:'💼',n:'Ministry of Finance',d:'National oversight',scope:'national',title:'Ministry of Finance'},
 {id:'owca',ic:'📊',n:'Analyst (centre of government)',d:'Data, reports and draft next steps · national',scope:'national',title:'Analyst'});
Object.assign(RNAME,{owcl:'OWC Chief Coordinator',owcd:'OWC Deputy Chief Coordinator',op:'Office of the President',opm:'Office of the Prime Minister',npa:'National Planning Authority',mof:'Ministry of Finance',owca:'Analyst'});

// ---------- Next-step notes: Analysts draft, the OWC Deputy approves ----------
const _notes10=SECTIONS.notes;SECTIONS.notes=function(){const r=A.role;let h;if(r==='owcd'){A.role='owcr';try{h=_notes10()}finally{A.role=r}}else if(r==='owcr'){A.role='__';try{h=_notes10()}finally{A.role=r}}else h=_notes10();
  return h.replace(/the Regional Coordinator approves it/g,'the OWC Deputy Chief Coordinator approves it').replace('Analysts draft; Regional Coordinators approve.','Analysts draft; the OWC Deputy Chief Coordinator approves.').replace(/Approve for the region/g,'Approve')};
const _napp10=CX.noteApp;CX.noteApp=v=>{if(A.role!=='owcd'){toast('Only the OWC Deputy Chief Coordinator approves next steps');return}_napp10(v)};
const _ndr10=CX.noteDraft;CX.noteDraft=v=>{_ndr10(v);const n=XD('notes',{})[v];if(n&&n.status==='draft')toast('Draft saved: the OWC Deputy Chief Coordinator approves it')};

// ---------- Ideas from the field: from leaders' replies ----------
SECTIONS.ideas=function(){const L=allIdeas(),can=['owcl','owcd','owca'].includes(A.role);
  return head('Ideas from the Field · '+esc(CN),'When a leader finds a better way, they mark it in their reply. Mission 86 can share it with other areas as a suggestion, with the leader\'s name on it.')+
  `<div class="card"><table class="sm" style="width:100%"><tr><th style="text-align:left">Idea</th><th style="text-align:left">From</th><th>Programme</th><th></th></tr>${L.map(x=>`<tr><td><b>${esc(x.t)}</b>${x.sample?' <span class="chip c-demo">SAMPLE</span>':''}</td><td>${esc(x.by||'')}</td><td>${esc((PROG[x.prog]||{}).n||'')}</td>
   <td>${x.spread?'<span class="chip c-ok">Shared</span>':can?`<button class="btn ghost" data-a="ideaShare" data-v="${esc(x.id)}">Share as a suggestion</button>`:''}</td></tr>`).join('')||'<tr><td colspan="4" class="mut">No ideas marked yet.</td></tr>'}</table></div>`};
CX.ideaShare=v=>{const x=allIdeas().find(y=>y.id===v);if(!x)return;
  D.directives.unshift({id:'d'+Date.now(),title:'Idea from the field: '+x.t,short:x.t,body:x.d+' Try it where it fits your area, and report what happened.',why:'Found by '+x.by+', who marked it as a better way.',roles:['lc1','lc2','lc3'],subs:'all',atms:(PROG[x.prog]||{}).atms||'',prog:x.prog,priority:'Medium',kind:'single',mode:'suggestion',due:'',by:(A.title||'Mission 86')+' · '+A.user,ts:Date.now(),credit:x.by,budget:{has:false,txt:'No budget: done with existing means and community effort'}});
  XD('ideaSpread',{})[v]=Date.now();save();render();toast('Shared as a suggestion, credited to '+x.by)};

// ---------- Tips for area challenges ----------
const m86Councils=()=>{const sc=typeof scopeOf==='function'?scopeOf():'national';return sc==='national'?COUNCILS:COUNCILS.filter(c=>c.id===CID)};
SECTIONS.tips=function(){const rows=m86Councils().map(c=>({c,L:tipsFor(c.id)}));const byTip={};rows.forEach(r=>r.L.forEach(t=>(byTip[t.id]=byTip[t.id]||[]).push(r.c)));
  return head('Tips for Area Challenges','Tips come up where an area faces a challenge: the season, wetlands, harvest losses, subsistence. Each is an idea that has worked elsewhere, with its source. Send it as a suggestion to the leaders of the areas where it applies.')+
  TIPS.map(t=>{const cs=byTip[t.id]||[],src=IDEA_SRC[t.idea],sent=XD('tipSent',{})[t.id];return `<div class="card"><div style="display:flex;gap:8px;align-items:center"><b style="flex:1">${esc(t.t)}</b><span class="chip ${cs.length?'c-warn':'c-ok'}">${cs.length} of ${m86Councils().length} areas</span></div>
   <div class="sm" style="margin-top:4px">${esc(t.why)}. <span class="mut">${esc((PROG[t.prog]||{}).n||'')} · ${esc((PROG[t.prog]||{}).c||'')}</span></div>
   ${cs.length?`<div class="xs mut" style="margin-top:4px">Triggered in: ${cs.map(c=>esc(CNAME(c.short))).join(', ')}</div>`:''}
   ${src?`<div class="xs mut" style="margin-top:2px">Idea source: ${esc(src.s)} · <a href="${src.u}" target="_blank" rel="noopener">source</a></div>`:''}
   ${cs.length?(sent?`<div class="xs" style="margin-top:6px"><span class="chip c-ok">Sent</span> ${ago(sent)}</div>`:`<button class="btn ghost" style="margin-top:8px" data-a="tipSend" data-v="${t.id}">Send as a suggestion to these areas</button>`):''}</div>`}).join('')};
CX.tipSend=v=>{const t=TIPS.find(x=>x.id===v);if(!t)return;const src=IDEA_SRC[t.idea];
  D.directives.unshift({id:'d'+Date.now(),title:t.t,short:t.t,body:t.why+'. '+(src?src.t+'.':'')+' Follow the steps and report with evidence.',why:t.why,roles:['lc1','lc2','lc3'],subs:'all',atms:(PROG[t.prog]||{}).atms||'',prog:t.prog,priority:'Medium',kind:'single',count:1,unit:'households',mode:'suggestion',due:'',by:(A.title||'Mission 86')+' · '+A.user,ts:Date.now(),tip:t.id,idea:t.idea,budget:{has:false,txt:'No budget: done with existing means and community effort'}});
  XD('tipSent',{})[v]=Date.now();save();render();toast('Sent: leaders see it in their messages, with steps and evidence')};

// ---------- Agricultural zones ----------
SECTIONS.zones=function(){return head('Agricultural Zones','Each area\'s zone and the enterprises chosen for it. Leaders encourage these alongside food crops, for the money economy.')+
  `<div class="card"><table class="sm" style="width:100%"><tr><th style="text-align:left">Council</th><th style="text-align:left">Zone</th><th style="text-align:left">Crops</th><th style="text-align:left">Livestock and other</th></tr>${COUNCILS.map(c=>{const z=agzOf(c.id);return z?`<tr><td>${esc(CNAME(c.short))}</td><td>${esc(z.n)}</td><td>${z.crops.slice(0,6).map(esc).join(', ')}${z.crops.length>6?'…':''}</td><td>${z.stock.map(esc).join(', ')}</td></tr>`:''}).join('')}</table>
  <p class="xs mut" style="margin:8px 0 0">Source: ${esc(AGZ_SRC.t)} <a href="${AGZ_SRC.u}" target="_blank" rel="noopener">source</a>. Teso and Karamoja share one list in the source. Check with the zonal research institutes (ZARDIs) and District Production Offices before large plans.</p></div>`};

// ---------- The country's calendar ----------
SECTIONS.cal=function(){const ev=calendarFor(CID),fmt=s=>new Date(s).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
  return head('Country Calendar · '+esc(CN),'The rhythm of the year: seasons, school terms, the budget timetable and releases. Use it to support leaders ahead of each moment.')+
  `<div class="card"><table class="sm" style="width:100%"><tr><th style="text-align:left">When</th><th style="text-align:left">What</th><th style="text-align:left">What leaders do</th><th></th></tr>${ev.map(e=>`<tr><td>${fmt(e.from)}${e.to!==e.from?' – '+fmt(e.to):''}</td><td><b>${esc(e.t)}</b><div class="xs mut">${esc(e.src||'')}</div></td><td>${esc(e.what)}</td><td><span class="chip ${e.st==='real'?'c-real':'c-warn'}">${e.st==='real'?'REAL':'ESTIMATE'}</span></td></tr>`).join('')}</table></div>`};

NAV.push(['tips','💡','Tips for Area Challenges'],['zones','🌾','Agricultural Zones'],['cal','📅','Country Calendar']);
(function(){const add=(q,ids)=>{const g=NAV_GROUPS.find(x=>x[0]===q);if(g)ids.split(' ').forEach(i=>{if(!g[1].split(' ').includes(i))g[1]+=' '+i})};
  add('What needs coordination?','tips cal');add('Who and what is involved?','zones');
  ['tips','cal','zones'].forEach(id=>{const i=NAV.findIndex(n=>n[0]===id);if(i<0)return;const it=NAV.splice(i,1)[0],g=NAV_GROUPS.find(x=>x[1].split(' ').includes(id));if(!g){NAV.push(it);return}
    const mates=g[1].split(' ').filter(k=>k!==id&&NAV.some(n=>n[0]===k));let at=-1;mates.forEach(k=>{const j=NAV.findIndex(n=>n[0]===k);if(j>at)at=j});NAV.splice(at<0?NAV.length:at+1,0,it)})})();

// ---------- Budget line on new messages ----------
let BUD_PICK='no',BUD_AMT='';
const _dir10=SECTIONS.directives;SECTIONS.directives=function(){return _dir10().replace('<button class="btn y" data-a="issue">',`<label class="sm" style="display:flex;gap:6px;align-items:center">Budget <select class="in" id="dfBud" style="width:auto"><option value="no" ${BUD_PICK==='no'?'selected':''}>No budget</option><option value="yes" ${BUD_PICK==='yes'?'selected':''}>Has a budget</option></select><input class="in" id="dfBudAmt" style="width:160px" placeholder="UGX amount and source" value="${esc(BUD_AMT)}"></label><button class="btn y" data-a="issue">`)};
document.addEventListener('change',e=>{if(e.target&&e.target.id==='dfBud')BUD_PICK=e.target.value;if(e.target&&e.target.id==='dfBudAmt')BUD_AMT=e.target.value});
document.addEventListener('input',e=>{if(e.target&&e.target.id==='dfBudAmt')BUD_AMT=e.target.value});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-a="issue"]');if(!b)return;const n=D.directives.length;setTimeout(()=>{if(D.directives.length>n){
  D.directives[0].budget=BUD_PICK==='yes'?{has:true,txt:'Has a budget'+(BUD_AMT.trim()?': '+BUD_AMT.trim():'')}:{has:false,txt:'No budget: done with existing means and community effort'};BUD_PICK='no';BUD_AMT='';save()}},60)},true);

// ---------- Sign-in: organisation tiles, then the post ----------
const HUB_ORGS=[{id:'owc',ic:'⭐',n:'Operation Wealth Creation',posts:[['owcl','Chief Coordinator'],['owcd','Deputy Chief Coordinator']]},
 {id:'op',ic:'🏛️',n:'Office of the President',posts:[['op','Senior official'],['owca','Analyst']]},
 {id:'opm',ic:'🏛️',n:'Office of the Prime Minister',posts:[['opm','Senior official'],['owca','Analyst']]},
 {id:'npa',ic:'📐',n:'National Planning Authority',posts:[['npa','Senior official'],['owca','Analyst']]},
 {id:'mof',ic:'💼',n:'Ministry of Finance',posts:[['mof','Senior official'],['owca','Analyst']]}];
const HUB_ORG_OF={owcl:'owc',owcd:'owc',op:'op',opm:'opm',npa:'npa',mof:'mof',owca:'op'};
const hubOrg=()=>{try{return sessionStorage.getItem('ctHubOrg')||''}catch(e){return ''}};
CX.horg=v=>{try{v?sessionStorage.setItem('ctHubOrg',v):sessionStorage.removeItem('ctHubOrg')}catch(e){}L={step:0};render()};
const hubTileCSS=`<style>.htiles{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin:8px 0}.htile{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:14px;border:2px solid #e6e6e6;border-radius:14px;background:#fff;text-align:left;cursor:pointer;min-height:92px}.htile:hover{border-color:var(--g)}.htile .ic{font-size:26px}</style>`;
const _lv10=loginView;loginView=function(){let h=_lv10();if(!(L.step===0&&!L.role))return h;
  const a=h.indexOf('<h3 style="margin:14px 0 8px">Select Your Position</h3>'),b=h.indexOf('<p class="xs mut" style="margin-top:10px">Access is by approval only.');if(a<0||b<a)return h;
  const o=HUB_ORGS.find(x=>x.id===hubOrg());
  const mid=!o?`<h3 style="margin:14px 0 8px">Choose Your Organisation</h3><div class="htiles">${HUB_ORGS.map(x=>`<button class="htile" data-a="horg" data-v="${x.id}"><span class="ic">${x.ic}</span><b>${esc(x.n)}</b><span class="xs mut">${x.posts.map(p=>p[1]).join(' · ')}</span></button>`).join('')}</div>`
   :`<button class="sm" data-a="horg" data-v="" style="color:var(--g);font-weight:700;padding:8px 0;background:none;border:0;cursor:pointer">‹ Change organisation</button><h3 style="margin:4px 0 8px">${o.ic} ${esc(o.n)}: Your Post</h3><div class="htiles">${o.posts.map(([r,n])=>`<button class="htile" data-a="hrole" data-v="${r}"><span class="ic">${r==='owca'?'📊':o.ic}</span><b>${esc(n)}</b><span class="xs mut">${r==='owcd'?'Approves next-step notes':r==='owca'?'Data, reports and draft next steps':'National view of every council'}</span></button>`).join('')}</div>`;
  return hubTileCSS+h.slice(0,a)+mid+h.slice(b)};
const _rd10=render;render=function(){if(typeof A!=='undefined'&&A&&['owca','op','opm','npa','mof'].includes(A.role)){const o=HUB_ORGS.find(x=>x.id===(hubOrg()||HUB_ORG_OF[A.role]));if(o)A.title=A.role==='owca'?'Analyst · '+o.n:'Senior official · '+o.n}return _rd10.apply(this,arguments)};

// ================= This Week: the opening page for Mission 86 =================
const lastByLeader=id=>{const m={};dirResponses(D,id).forEach(r=>{if(!m[r.uk]||r.ts>m[r.uk].ts)m[r.uk]=r});return Object.values(m)};
const bar=(v,max,col)=>`<div style="background:#eee;border-radius:6px;height:10px;min-width:80px"><div style="width:${max?Math.round(100*v/max):0}%;background:${col};height:10px;border-radius:6px"></div></div>`;
SECTIONS.week=function(){const Ds=allDirectives(D),since=Date.now()-30*DAY;
  const rows=Ds.map(d=>{const f=dirFunnel(D,d),L=lastByLeader(d.id),stuck=L.filter(r=>r.status==='Stuck'),done=L.filter(r=>r.status==='Done').length;return {d,f,stuck,done,replied:L.length}});
  const tot=k=>rows.reduce((a,r)=>a+(k(r)||0),0),reached=tot(r=>r.f.delivered),read=tot(r=>r.f.read),replied=tot(r=>r.replied),done=tot(r=>r.done),stuckN=tot(r=>r.stuck.length);
  const notes=Object.entries(XD('notes',{})).filter(([,n])=>n.status==='draft'),vqOld=(typeof vqItems==='function'?vqItems():[]).filter(it=>vqState(it).code==='awaiting'&&(Date.now()-it.ts)/DAY>10),esc=(D.esc||[]).filter(e=>e.status==='Open');
  const why={};rows.forEach(r=>r.stuck.forEach(x=>{const w=(x.note||'Not said').split(':')[0];why[w]=(why[w]||0)+1}));const whyMax=Math.max(1,...Object.values(why));
  const subs={};rows.forEach(r=>lastByLeader(r.d.id).forEach(x=>{const k=x.sub||'?';subs[k]=subs[k]||{rep:0,done:0,stuck:0};subs[k].rep++;if(x.status==='Done')subs[k].done++;if(x.status==='Stuck')subs[k].stuck++}));
  const decide=[notes.length?`<div class="list-item"><div class="grow"><b>${notes.length} next-step note${notes.length===1?'':'s'} waiting for approval</b><div class="xs mut">The OWC Deputy Chief Coordinator approves them</div></div><button class="btn ghost" data-a="go" data-v="notes">Open</button></div>`:'',
    vqOld.length?`<div class="list-item"><div class="grow"><b>${vqOld.length} figure${vqOld.length===1?'':'s'} unchecked for more than 10 days</b><div class="xs mut">CIMIC, then the RDC, then the OWC Regional Coordinator</div></div><button class="btn ghost" data-a="go" data-v="vq">Open</button></div>`:'',
    esc.length?`<div class="list-item"><div class="grow"><b>${esc.length} escalation${esc.length===1?'':'s'} waiting</b><div class="xs mut">Leaders asked for help</div></div><button class="btn ghost" data-a="go" data-v="escalations">Open</button></div>`:'',
    stuckN?`<div class="list-item"><div class="grow"><b>${stuckN} leader${stuckN===1?' is':'s are'} stuck</b><div class="xs mut">See what holds them back, below</div></div></div>`:''].filter(Boolean).join('');
  return head('This Week · '+esc_(CN),'What is on track, what is stuck, and what needs your decision.')+
  `<div class="grid g4">${kpi(reached.toLocaleString(),'leaders reached by messages')}${kpi(read.toLocaleString(),'read them')}${kpi(done.toLocaleString(),'reported done')}${kpi(stuckN.toLocaleString(),'stuck','warn')}</div>
   <div class="card"><h3 style="margin:0 0 6px">Needs your decision</h3>${decide||'<p class="sm mut">Nothing waiting for a decision.</p>'}</div>
   <div class="card"><h3 style="margin:0 0 6px">How each message is performing</h3><table class="sm" style="width:100%"><tr><th style="text-align:left">Message</th><th>Type</th><th>Reached</th><th>Read</th><th>Started</th><th>Done</th><th>Stuck</th><th style="width:22%">Progress</th></tr>
   ${rows.map(r=>`<tr><td><b>${esc_(r.d.short||r.d.title)}</b><div class="xs mut">${esc_(progLabel(r.d))}</div></td><td><span class="chip ${modeOf(r.d)[1]}">${esc_(modeOf(r.d)[0])}</span></td><td class="n">${r.f.delivered}</td><td class="n">${r.f.read}</td><td class="n">${r.f.started}</td><td class="n">${r.f.met+r.done}</td><td class="n">${r.stuck.length}</td><td>${bar(r.f.started,r.f.total,'var(--g)')}</td></tr>`).join('')}</table>
   <p class="xs mut" style="margin:6px 0 0">Includes simulated demo leaders. "Progress" is the share of leaders asked who have started.</p></div>
   <div class="grid g2"><div class="card"><h3 style="margin:0 0 6px">What holds leaders back</h3>${Object.keys(why).length?Object.entries(why).sort((a,b)=>b[1]-a[1]).map(([w,n])=>`<div class="sm" style="margin:6px 0">${esc_(w)} · <b>${n}</b>${bar(n,whyMax,'var(--warn,#e8a317)')}</div>`).join(''):'<p class="sm mut">No one has reported being stuck.</p>'}</div>
   <div class="card"><h3 style="margin:0 0 6px">By sub-county</h3>${Object.keys(subs).length?Object.entries(subs).sort((a,b)=>b[1].rep-a[1].rep).slice(0,10).map(([k,v])=>`<div class="sm" style="margin:6px 0">${esc_((SUB[k]||{}).n||k)} · ${v.rep} replies, ${v.done} done${v.stuck?`, <b>${v.stuck} stuck</b>`:''}${bar(v.done,v.rep,'var(--g)')}</div>`).join(''):'<p class="sm mut">No replies yet.</p>'}</div></div>`};
const esc_=esc;
CX.go=v=>{sec=v;render()};

// ================= Ground data for planners: granular, dated, sourced =================
function groundRows(){const R=[],pn=p=>(PROG[p]||{}).n||'',pc=p=>(PROG[p]||{}).c||'';
  allDirectives(D).forEach(d=>dirResponses(D,d.id).forEach(r=>R.push({date:new Date(r.ts).toISOString().slice(0,10),council:CN,sub:(SUB[r.sub]||{}).n||r.sub||'',seat:r.role||'',kind:'Reply to '+modeOf(d)[0].toLowerCase(),item:d.short||d.title,programme:pn(d.prog),cluster:pc(d.prog),value:r.n??'',unit:d.unit||'',status:r.status||'',proof:'',sample:r.sample?'yes':''})));
  Object.entries(XD('steps',{})).forEach(([k,st])=>{const [did]=k.split('|'),d=allDirectives(D).find(x=>x.id===did)||{title:did,prog:'agro'};Object.entries(st).forEach(([i,x])=>{if(i[0]==='_'||!x||typeof x!=='object')return;const steps=stepsOf(d),s=steps[+i];if(!s)return;
    R.push({date:new Date(x.ts||Date.now()).toISOString().slice(0,10),council:CN,sub:(SUB[st._sub]||{}).n||st._sub||'',seat:(st._uk||'').split(':')[0],kind:'Step',item:(d.short||d.title)+': '+s[0],programme:pn(d.prog),cluster:pc(d.prog),value:x.seen!=null?((+x.seen||0)+(+x.council||0)):(x.n??''),unit:x.seen!=null?'households (seen + reported by council)':'',status:x.st||'done',proof:(x.meta||[]).length?((x.meta||[]).filter(m=>m.src==='cam').length+' stamped photo(s)'):(x.note?'note':''),sample:''})})});
  XD('visits',[]).forEach(v=>R.push({date:new Date(v.ts).toISOString().slice(0,10),council:CN,sub:(SUB[v.sub]||{}).n||v.sub||'',seat:v.role||'',kind:'Facility check',item:v.n,programme:v.kind==='school'||v.kind==='health'?'Human Capital Development':v.kind==='road'?'Integrated Transport Infrastructure & Services':v.kind==='water'?'Natural Resources, Environment, Climate Change, Land & Water':'',cluster:'',value:(v.ok||[]).length+' of '+Object.keys(v.ans||{}).length,unit:'checks on track',status:obsStatus(v,v.kind||'other').label,proof:'',sample:''}));
  XD('quality',[]).forEach(q=>R.push({date:new Date(q.ts).toISOString().slice(0,10),council:CN,sub:(SUB[q.sub]||{}).n||q.sub||'',seat:q.role||'',kind:'How produce is sold',item:(q.ent||[]).join(', '),programme:'Agro-Industrialisation',cluster:'Production & Value Addition',value:q.how||'',unit:'main way of selling',status:q.blk||'',proof:'',sample:''}));
  return R}
SECTIONS.data=function(){const R=groundRows(),live=R,smp=R.filter(r=>r.sample).length,by=k=>{const m={};live.forEach(r=>{const v=r[k]||'Not set';m[v]=(m[v]||0)+1});return m},subs=new Set(live.map(r=>r.sub).filter(Boolean)).size;
  const prog=by('programme'),kinds=by('kind');
  return head('Ground Data for Planners · '+esc(CN),'Every reply, step, facility check and market note, dated and placed, so planners (NPA, the Ministry of Finance, OPM) have ground-level evidence at the mid-term review and any time before it, not only at the end.')+
  `<div class="grid g4">${kpi(live.length.toLocaleString(),'ground records'+(smp?' ('+smp+' SAMPLE)':''))}${kpi(subs+' of '+SUBS.length,'sub-counties reporting')}${kpi(live.filter(r=>/photo/.test(r.proof)).length.toLocaleString(),'with stamped photos')}${kpi(Object.keys(prog).length,'NDP IV programmes covered')}</div>
   <div class="grid g2"><div class="card"><h3 style="margin:0 0 6px">Records by NDP IV programme</h3>${Object.entries(prog).sort((a,b)=>b[1]-a[1]).map(([k,n])=>`<div class="sm" style="margin:6px 0">${esc(k)} · <b>${n}</b>${bar(n,live.length,'var(--g)')}</div>`).join('')||'<p class="sm mut">No records yet.</p>'}</div>
   <div class="card"><h3 style="margin:0 0 6px">Records by kind</h3>${Object.entries(kinds).map(([k,n])=>`<div class="sm" style="margin:6px 0">${esc(k)} · <b>${n}</b>${bar(n,live.length,'var(--b,#2f6fb3)')}</div>`).join('')||'<p class="sm mut">No records yet.</p>'}</div></div>
   <div class="card"><div style="display:flex;gap:8px;align-items:center"><h3 style="margin:0;flex:1">Latest records</h3><button class="btn y" data-a="dataCSV">Download all as CSV</button></div>
   <table class="sm" style="width:100%;margin-top:6px"><tr><th style="text-align:left">Date</th><th style="text-align:left">Where</th><th style="text-align:left">What</th><th style="text-align:left">Programme</th><th>Value</th><th>Evidence</th></tr>${live.sort((a,b)=>b.date.localeCompare(a.date)).slice(0,15).map(r=>`<tr><td>${r.date}</td><td>${esc(r.sub)}</td><td>${esc(r.kind)}: ${esc(r.item)}</td><td>${esc(r.programme)}</td><td class="n">${esc(String(r.value))} ${esc(r.unit)}</td><td>${esc(r.proof)}${r.sample?' <span class="chip c-demo">SAMPLE</span>':''}</td></tr>`).join('')}</table>
   <p class="xs mut" style="margin:6px 0 0">Totals only: no household names. Records marked SAMPLE are illustrative demo replies; every row in the CSV says whether it is a sample.</p></div>`};
CX.dataCSV=()=>{const R=groundRows(),cols=['date','council','sub','seat','kind','item','programme','cluster','value','unit','status','proof','sample'],q=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
  const csv=[cols.join(','),...R.map(r=>cols.map(c=>q(r[c])).join(','))].join('\n'),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='civictrack-ground-data-'+CID+'.csv';document.body.appendChild(a);a.click();a.remove();toast('CSV downloaded')};

NAV.unshift(['week','🗓️','This Week']);if(!NAV_GROUPS[0][1].split(' ').includes('week'))NAV_GROUPS[0][1]='week '+NAV_GROUPS[0][1];
NAV.push(['data','🧾','Ground Data for Planners']);
(function(){const g=NAV_GROUPS.find(x=>x[0]==='Are we making progress?');if(g&&!g[1].split(' ').includes('data'))g[1]+=' data';const i=NAV.findIndex(n=>n[0]==='data');if(i>=0&&g){const it=NAV.splice(i,1)[0],mates=g[1].split(' ').filter(k=>k!=='data'&&NAV.some(n=>n[0]===k));let at=-1;mates.forEach(k=>{const j=NAV.findIndex(n=>n[0]===k);if(j>at)at=j});NAV.splice(at+1,0,it)}})();
const _rdW=render;render=function(){const r=_rdW.apply(this,arguments);try{if(typeof A!=='undefined'&&A&&A.role&&!sessionStorage.getItem('ctWeekShown')&&(sec==='national'||sec==='overview')){sessionStorage.setItem('ctWeekShown','1');sec='week';return _rdW.apply(this,arguments)}}catch(e){}return r};

// ---------- Money economy: Mission 86 follows the quality of selling; PDMIS keeps household and enterprise records ----------
SECTIONS.meco=function(){const Q=XD('quality',[]),latest={};Q.forEach(q=>{if(!latest[q.uk]||q.ts>latest[q.uk].ts)latest[q.uk]=q});const L=Object.values(latest),n=L.length;
  const cnt=(k,lab)=>{const m={};L.forEach(q=>{const v=q[k]||'Not said';m[v]=(m[v]||0)+1});return m},how=cnt('how'),blk=cnt('blk'),ent={};L.forEach(q=>(q.ent||[]).forEach(e=>ent[e]=(ent[e]||0)+1));
  const HOWL={raw:'Sold raw, at the farm gate',sorted:'Sorted, dried or graded first',processed:'Processed or packed',group:'Sold through a group or contract'};
  const list=(m,lab=x=>x)=>Object.entries(m).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div class="sm" style="margin:6px 0">${esc(lab(k))} · <b>${v}</b>${bar(v,n,'var(--g)')}</div>`).join('')||'<p class="sm mut">No notes yet.</p>';
  return head('How Produce Is Sold · '+esc(CN),'The quality of each area\'s contribution to the money economy: what is sold, how, and what holds it back. PDMIS remains the official record of households, enterprises and PDM funds; CivicTrack does not copy it.')+
  `<div class="grid g4">${kpi(n,'leaders who noted how produce is sold')}${kpi(L.filter(q=>q.how&&q.how!=='raw').length,'areas adding value before selling')}${kpi(L.filter(q=>q.how==='group').length,'areas selling through groups')}${kpi((Object.entries(blk).sort((a,b)=>b[1]-a[1])[0]||['—'])[0],'biggest barrier')}</div>
   <div class="grid g3"><div class="card"><h3 style="margin:0 0 6px">How it is sold</h3>${list(how,k=>HOWL[k]||k)}</div><div class="card"><h3 style="margin:0 0 6px">What holds it back</h3>${list(blk)}</div><div class="card"><h3 style="margin:0 0 6px">What is sold</h3>${list(ent)}</div></div>`};
{const m=NAV.find(n=>n[0]==='meco');if(m)m[2]='How Produce Is Sold'}

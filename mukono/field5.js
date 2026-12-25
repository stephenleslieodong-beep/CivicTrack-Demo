/* CivicTrack field app · part 5: tiles instead of long pages, engine detail views (role- and
   area-specific), ⓘ explainers with sources, contacts and direct referrals, contribution
   records (outputs vs outcomes), and the desktop master-detail workspace. Loaded last. */

// ---------- ⓘ explainers: open in a panel over the current screen ----------
const exI=(k,lbl)=>EXPLAIN[k]?`<span class="exi" data-a="ex" data-v="${k}" role="button" tabindex="0" aria-label="Explain ${esc(lbl||EXPLAIN[k].t)}">ⓘ</span>`:'';
EXT.ex=v=>{const x=EXPLAIN[v];if(!x)return;const r=S.user?role():null;document.querySelector('.exmodal')?.remove();
  document.body.insertAdjacentHTML('beforeend',`<div class="exmodal" data-a="exX"><div class="exbox" role="dialog" aria-label="${esc(x.t)}"><div class="row"><b class="grow" style="font-size:17px">${esc(x.t)}</b><button class="ibtn" data-a="exX" aria-label="Close">✕</button></div>
   <span class="chip ${x.official?'c-real':'c-demo'}" style="margin-top:4px">${x.official?'Based on official documents':'Plain-language interpretation'}</span>
   <div class="exq">What does it mean?</div><p>${esc(x.what)}</p><div class="exq">Why is it important?</div><p>${esc(x.why)}</p>
   <details><summary>More: NDP IV, your office, what you can do, sources</summary><div class="exq">How it relates to NDP IV and tenfold growth</div><p>${esc(x.link)}</p>
   <div class="exq">What it means in practice</div><p>${esc(x.practical)}</p>${r?`<div class="exq">Your office <span class="chip c-demo">interpretation</span></div><p>${esc(ROLE_EX[r]||'')}</p>`:''}
   ${['A','T','M','S','E'].includes(v)&&r?`<div class="exq">What you can do within your mandate <span class="chip c-demo">suggestion</span></div>${ENGINE_ROLE[v][MANDATE[r].group].can.map(c=>`<div class="bul">${esc(c)}</div>`).join('')}`:''}
   <div class="exq">Where to read more</div>${x.src.map(srcRow).join('')||'<p class="xs mut">No single source document. This is CivicTrack\'s explanation.</p>'}<p class="xs mut" style="margin-top:8px">Explainers summarise; they do not quote documents or set responsibilities. Where a source does not establish a responsibility, CivicTrack does not assume one.</p></details></div></div>`)};
EXT.exX=(v,el)=>{if(el.classList.contains('exmodal')||el.classList.contains('ibtn'))document.querySelector('.exmodal')?.remove()};

// ---------- Blocks: every long tab becomes a grid of tiles ----------
function chunks(html){const parts=html.split('<div class="sec">');const pre=parts.shift();const out=[];
  parts.forEach(p=>{const end=p.indexOf('</div>');let title=p.slice(0,end).replace(/<span class="layer">[^<]*<\/span>/,'').replace(/<[^>]+>/g,'').trim();const body=p.slice(end+6);
    if(CLUSTERS.includes(title)&&out.length){out[out.length-1].body+=`<div class="sec">${title}</div>`+body;return}out.push({title,body})});
  return {pre,list:out}}
const TILE_IC={'National Picture':'🇺🇬',"Mukono's Share of the Target":'📈','My Commitments':'🎯','Village Data · Money Economy':'🏘️','Jobs & Skills':'💼',"This Year's Budget":'💵','NDP IV at a Glance · FY2025/26–FY2029/30':'📘',"Mukono's Own Targets · Are They Realistic?":'🔍','Money In & Out · Mukono District':'💰','Last Full Year · FY2025/26 (REAL)':'📒','Weekly Revenue Check-ins':'🧾','Spending on the Ground · Paid vs Seen':'🚧','Salaries & Attendance Checks':'👥'};
const TILE_EX={'National Picture':'tenfold',"Mukono's Share of the Target":'tenfold','NDP IV at a Glance · FY2025/26–FY2029/30':'ndp4',"Mukono's Own Targets · Are They Realistic?":'ddp','Village Data · Money Economy':'money'};
function blocksFor(tab){const t=tabList()[tab];if(!t)return [];const B=[];
  if(t.n==='ATMS'){const ar=S.user.scope;
    B.push({key:'tenfold',ic:'🇺🇬',t:'Tenfold Growth Strategy',sub:'US$50bn (2023) → US$500bn by 2040 · now about Shs288trn · Mukono\'s share',ex:'tenfold'});
    Object.entries(ATMS).forEach(([L,a])=>{const rv=relevance(L,ar);B.push({key:'eng:'+L,ic:L,c:a.c,t:a.n,sub:rv[0],chip:rv[1],ex:L})});
    {const rv=relevance('E',ar);B.push({key:'eng:E',ic:'🛣️',c:'var(--n-600)',t:'Enablers',sub:'Roads, power, water, digital · '+rv[0].split(':')[0].toLowerCase(),chip:rv[1],ex:'E'})}
    B.push({key:'myrole',ic:'🧭',t:'My Role & Area',sub:`${S.user.title} · ${S.user.area}`});
    B.push({key:'engines',ic:'📊',t:'Contribution by Engine',sub:'Baselines and Mukono\'s share'});
    chunks(_tfBase()).list.forEach((c,i)=>{if(/National Picture|Share of the Target|Four ATMS Engines/.test(c.title))return;B.push({key:`blk:1:${i}`,ic:TILE_IC[c.title.split(' · ')[0]]||TILE_IC[c.title]||'▫️',t:c.title.split(' · ')[0],sub:c.title.split(' · ')[1]||'',ex:TILE_EX[c.title]})})}
  else if(t.n==='NDP IV'||t.n==='Money'){const ch=chunks(t.n==='NDP IV'?_ndpBase():moneyView());if(t.n==='NDP IV')B.push({key:'assets',ic:'🏗️',t:'Assets from NDP I–III',sub:'Are local facilities working?'});
    ch.list.forEach((c,i)=>B.push({key:`blk:${tab}:${i}`,ic:TILE_IC[c.title]||(c.title.startsWith('In ')?'📍':'▫️'),t:c.title.replace(/ · FY2025\/26–FY2029\/30/,''),sub:c.title.startsWith('In ')?'18 programmes, projects near you':'',ex:TILE_EX[c.title]}))}
  return B}
const tileHTML=b=>`<button class="tile ${V.sel===b.key?'on':''}" data-a="open" data-v="${b.key}"><div class="tic" style="${b.c?`background:${b.c};color:#fff`:''}">${b.ic}</div><div class="tt">${esc(b.t)} ${b.ex?exI(b.ex,b.t):''}</div>${b.sub?`<div class="ts">${b.chip?`<span class="chip ${b.chip}">${esc(b.sub)}</span>`:esc(b.sub)}</div>`:''}</button>`;
const ctxBar=()=>`<div class="ctx"><span>👤 <b>${esc(S.user.title)}</b></span><span>📍 ${esc(S.user.area)}</span>${MANDATE[role()]?`<span>${MANDATE[role()].budget?'💵 '+esc(MANDATE[role()].budgetTxt||'Has a budget'):'No direct development budget'}</span>`:''}</div>`;
// keep the old full views available for chunks
var _tfBase=tenfoldView,_ndpBase=ndpView;
tenfoldView=function(){const todo=threads().filter(t=>!t.st.done).length;
  return `${ctxBar()}<div class="card" style="border-left:5px solid var(--y);margin-top:8px"><div class="xs" style="font-weight:800;letter-spacing:.06em">ALL HANDS ON DECK ${exI('atms','ATMS')}</div><div class="sm" style="margin-top:4px">Four engines drive tenfold growth. Tap one to see what it means here and what you can do. You don't need to master the plan to help.</div>${todo?`<button class="btn y sm" style="margin-top:8px" data-a="tab" data-v="0">💬 ${todo} message${todo===1?'':'s'} need${todo===1?'s':''} your action</button>`:''}</div><div class="tiles">${blocksFor(1).map(tileHTML).join('')}</div>`};
ndpView=function(){return `${ctxBar()}<div class="tiles" style="margin-top:8px">${blocksFor(2).map(tileHTML).join('')}</div><p class="xs mut" style="padding:0 14px">NDP IV ${exI('ndp4','NDP IV')} · PIAPs ${exI('piap','PIAP')} · Outputs and outcomes ${exI('outcomes','outputs and outcomes')}</p>`};
const _money=moneyView;moneyView=function(){return `${ctxBar()}<div class="tiles" style="margin-top:8px">${blocksFor(3).map(tileHTML).join('')}</div>`};
var _moneyBase=_money;
// blocksFor(Money) must read the original page
const _bf=blocksFor;blocksFor=function(tab){if(tabList()[tab]?.n==='Money'){const save_=moneyView;moneyView=_moneyBase;const r=_bf(tab);moneyView=save_;return r}return _bf(tab)};

// ---------- Engine detail, role & area view, block view, contacts, referrals ----------
const _sh6=sheetHTML;
sheetHTML=function(key){const i=key.indexOf(':'),k=i<0?key:key.slice(0,i),id=i<0?'':key.slice(i+1);let t,b;
  const wrap=()=>`<div class="sheet" data-key="${esc(key)}"><div class="sh-hdr"><button class="ibtn" data-a="back" aria-label="Back">←</button><h2>${esc(t)}</h2></div><div class="sh-body">${b}</div></div>`;
  if(k==='blk'){const [tab,ix]=id.split(':').map(Number);const base=tabList()[tab].n==='ATMS'?_tfBase():tabList()[tab].n==='NDP IV'?_ndpBase():_moneyBase();const c=chunks(base).list[ix];if(!c)return '';t=c.title.split(' · ')[0];b=c.body;return wrap()}
  if(k==='tenfold'){t='Tenfold Growth Strategy';const ch=chunks(_tfBase()).list.filter(c=>/National Picture|Share of the Target/.test(c.title));b=`<div class="row" style="margin:0 2px 8px"><span class="grow sm mut">The national goal and Mukono's estimated share</span>${exI('tenfold')}</div>`+ch.map(c=>`<div class="sec">${esc(c.title)}</div>${c.body}`).join('');return wrap()}
  if(k==='myrole'){t='My Role & Area';const r=role(),M=MANDATE[r],g=ROLE_GUIDE[r];
    b=`<div class="card"><b>${esc(S.user.title)}</b><div class="xs mut">${esc(S.user.area)}</div><p class="sm">${esc(ROLE_EX[r]||'')} <span class="chip c-demo">interpretation</span></p><div class="sm"><b>Budget:</b> ${M.budget?esc(M.budgetTxt||'Yes'):esc(M.budgetTxt||'No direct development budget. You still contribute through the ways below.')}</div>
     <div class="chips" style="margin-top:8px">${M.modes.map(m=>`<span class="chip c-blue">${MODES_C[m]}</span>`).join('')}</div>${srcRow('lga')}</div>
    <div class="sec">How Each Engine Shows Up Here</div><div class="card" style="padding:2px 12px">${['A','T','M','S','E'].map(L=>{const rv=relevance(L,S.user.scope),n=engineEvidence(L,S.user.scope).length;return `<button class="list-item" data-a="open" data-v="eng:${L}"><div class="av soft" style="font-weight:900">${L}</div><div class="grow"><div class="t1">${esc(L==='E'?'Enablers':ATMS[L].n)}</div><div class="t2">${n} local item${n===1?'':'s'} on record</div></div><span class="chip ${rv[1]}">${esc(rv[0].split(':')[0])}</span></button>`}).join('')}</div>
    ${g?`<div class="card sm"><b>What to report</b><div class="mut">${g.report.map(esc).join(' · ')}</div><b style="display:block;margin-top:6px">Work with</b><div class="mut">${g.with.map(esc).join(' · ')}</div></div>`:''}`;return wrap()}
  if(k==='eng'){const L=id,a=L==='E'?{n:'Enablers',c:'var(--n-600)'}:ATMS[L],E=EXPLAIN[L],r=role(),grp=MANDATE[r].group,er=ENGINE_ROLE[L][grp],ev=engineEvidence(L,S.user.scope),rv=relevance(L,S.user.scope),R=RESULTS[L];t=a.n;
    const acts=allActions(D).filter(x=>(x.atms||IND[x.ind]?.atms||(x.pj&&PROG[PJ[x.pj]?.prog]?.atms))===L||(L==='E'&&x.pj&&PROG[PJ[x.pj]?.prog]?.c==='Enablers'));const mine=acts.filter(x=>x.uk===uKey());
    const offices=[...new Set(acts.map(x=>ROLE_NAMES[x.role]||x.role))];const achieved=acts.filter(x=>actRes(x)&&actRes(x).v!=='No').length,pending=acts.filter(x=>x.expect&&!actRes(x)).length,unver=allReports(D).filter(x=>atmsOf(x)===L&&!D.verif[x.id]).length;
    const eng=L!=='E'?ENGINE[L]:null;
    b=`<div class="card" style="border-top:5px solid ${a.c}"><div class="row"><div class="tic" style="background:${a.c};color:#fff;width:44px;height:44px;font-size:22px">${L==='E'?'🛣️':L}</div><div class="grow"><b style="font-size:17px">${esc(a.n)}</b> ${exI(L)}<div class="xs mut">${esc(E.what)}</div></div></div>
     <div class="sm" style="margin-top:8px"><b>Why it matters:</b> ${esc(E.why)}${eng?` Nationally: ${esc(eng.targetTxt)}.`:''}</div></div>
    <div class="sec">In Your Area <span class="chip ${rv[1]}">${esc(rv[0])}</span></div><div class="card" style="padding:2px 12px">${ev.slice(0,8).map(([k2,ic,n,d])=>k2?`<button class="list-item" data-a="open" data-v="${k2}"><div class="av soft">${ic}</div><div class="grow"><div class="t1">${esc(n)}</div><div class="t2">${esc(d)}</div></div></button>`:`<div class="list-item"><div class="av soft">${ic}</div><div class="grow"><div class="t1">${esc(n)}</div><div class="t2">${esc(d)}</div></div></div>`).join('')||`<p class="sm mut">Nothing documented for ${esc(S.user.area)} yet. That is useful to know: report what exists, or focus on the engines with stronger local relevance.</p>`}${ev.length>8?`<p class="xs mut">and ${ev.length-8} more</p>`:''}</div>
    <div class="sec">What You Can Do <span class="chip c-demo">suggestions within your mandate</span></div><div class="card">${er.can.map(c=>`<div class="bul sm">${esc(c)}</div>`).join('')}<div class="btns" style="margin-top:10px"><button class="btn y sm" data-a="newReport" data-v="action">✊🏾 Log an Action</button><button class="btn ghost sm" data-a="newReport" data-v="${L==='A'?'farm':'project'}">📷 Report What You See</button>${L==='S'?'<button class="btn ghost sm" data-a="newReport" data-v="innov">💡 Record an Innovation</button>':''}${L==='A'?'<button class="btn ghost sm" data-a="open" data-v="irr">💧 Bottle-Drip Costs</button>':''}</div></div>
    <details class="card" open><summary class="sm" style="font-weight:800;cursor:pointer">Needs Another Office</summary>${er.coord.map(c=>`<div class="bul sm">${esc(c)}</div>`).join('')}<div class="sm" style="margin-top:6px"><b>Refer or escalate:</b> ${er.refer.map(esc).join('; ')}</div><div class="btns" style="margin-top:8px"><button class="btn ghost sm" data-a="open" data-v="contacts">📇 Find a Contact & Refer</button></div></details>
    <details class="card"><summary class="sm" style="font-weight:800;cursor:pointer">Outputs and Outcomes ${exI('outcomes')}</summary>
     <div class="chain"><div class="lv"><span class="xs mut">NATIONAL OUTCOME · ${esc(R.nat[1])}</span><br><b>${esc(R.nat[0])}</b></div>${R.mid.map(m=>`<div class="lv"><span class="xs mut">${esc(m[1].toUpperCase())} ${m[2]==='interp'?'<span class="chip c-demo">interpretation</span>':''}</span><br>${esc(m[0])}</div>`).join('')}
     <div class="lv"><span class="xs mut">LOCAL OUTPUTS LEADERS CAN MOVE</span>${R.ind.map(x=>IND[x]).filter(Boolean).map(x=>`<div class="sm">• ${esc(x.n)}</div>`).join('')||'<div class="sm mut">None defined yet.</div>'}</div></div>
     <div class="stat" style="margin-top:8px"><div><b>${achieved}</b><span class="xs mut">results achieved</span></div><div><b>${pending}</b><span class="xs mut">pending follow-up</span></div><div><b>${unver}</b><span class="xs mut">reports not yet verified</span></div></div>
     <p class="xs mut">${offices.length} office type${offices.length===1?'':'s'} contributing${offices.length?': '+offices.map(esc).join(', '):''}. You contribute; you are not expected to prove a district-wide change on your own. Your actions here: ${mine.length}.</p></details>
    <details class="card"><summary class="sm" style="font-weight:800;cursor:pointer">Sources and Full Detail</summary>${E.src.map(srcRow).join('')}${L!=='E'?`<div class="btns" style="margin-top:8px"><button class="btn ghost sm" data-a="open" data-v="atms:${L}">Full engine page (value chains, sites, firms)</button></div>`:''}</details>`;return wrap()}
  if(k==='contacts'){t='Contacts';const q=(V.cq||'').toLowerCase(),f=V.cf||'all',L=contactsList().filter(c=>(f==='all'||c.kind===f)&&(!q||(c.n+' '+c.t+' '+c.area).toLowerCase().includes(q)));
    b=`<div class="card sm">Find a leader, office or institution and contact them directly: recommend workers or professionals, propose a project, share information or ask for help. Mission 86 can see the network but does not need to approve.</div>
    <input class="in" id="cq" placeholder="Search by name, office or area" value="${esc(V.cq||'')}" data-a="noop"><div class="mchips" style="position:static;padding:8px 0">${[['all','All'],['leader','Leaders'],['staff','District staff'],['inst','Institutions'],['contractor','Project sites']].map(([k2,n])=>`<button class="mchip ${f===k2?'on':''}" data-a="cf" data-v="${k2}">${n}</button>`).join('')}</div>
    <div class="card" style="padding:2px 12px">${L.slice(0,40).map(c=>`<button class="list-item" data-a="open" data-v="ct:${esc(c.id)}"><div class="av" style="font-size:13px">${initials(c.n)}</div><div class="grow"><div class="t1">${esc(c.n)}</div><div class="t2 wrap">${esc(c.t)} · ${esc(c.area)}</div></div><span class="chip ${c.inApp?'c-ok':'c-demo'}">${c.inApp?'in app':'DEMO'}</span></button>`).join('')||'<p class="sm mut">No match.</p>'}${L.length>40?`<p class="xs mut">${L.length-40} more: refine the search.</p>`:''}</div>
    <p class="xs mut">“In app” contacts receive your message in their CivicTrack Messages. DEMO contacts (staff, institutions, site offices) are not yet connected; your message is recorded and visible to Mission 86. Names are placeholders unless confirmed.</p>
    ${myRefs().length?`<div class="sec">My Referrals & Recommendations</div><div class="card" style="padding:2px 12px">${myRefs().map(refRow).join('')}</div>`:''}`;return wrap()}
  if(k==='ct'){const c=contactsList().find(x=>x.id===id);if(!c)return '';t=c.n;
    b=`<div class="card"><div class="row"><div class="av" style="font-size:15px">${initials(c.n)}</div><div class="grow"><b>${esc(c.n)}</b><div class="xs mut">${esc(c.t)} · ${esc(c.area)}</div></div><span class="chip ${c.inApp?'c-ok':'c-demo'}">${c.inApp?'in app':'DEMO'}</span></div></div>
    <div class="sec">What Do You Want to Do?</div><div class="card" style="padding:2px 12px">${REF_TYPES.map(([ty,n,d])=>`<button class="list-item" data-a="open" data-v="ref:${esc(id)}|${ty}"><div class="grow"><div class="t1">${n}</div><div class="t2 wrap">${d}</div></div><span class="mut">›</span></button>`).join('')}</div>
    ${D.refs.filter(r=>r.to.id===id).length?`<div class="sec">History</div><div class="card" style="padding:2px 12px">${D.refs.filter(r=>r.to.id===id).map(refRow).join('')}</div>`:''}`;return wrap()}
  if(k==='ref'){const [cid,ty]=id.split('|'),c=contactsList().find(x=>x.id===cid),T=REF_TYPES.find(x=>x[0]===ty);t=T[1];
    b=`<div class="card sm">To <b>${esc(c.n)}</b> · ${esc(c.t)}${c.inApp?'':' <span class="chip c-demo">DEMO delivery</span>'}</div>
    <label class="f">Subject</label><input class="in" id="rfs" placeholder="${esc(T[2])}">${ty==='worker'||ty==='pro'?`<label class="f">How many people?</label><input class="in" id="rfn" type="number" inputmode="numeric">`:''}
    <label class="f">Details</label><textarea class="in" id="rfd" placeholder="Who, where, when, and what you are asking for"></textarea>
    ${ty==='worker'||ty==='pro'?`<label class="checks" style="display:block;margin-top:10px"><label><input type="checkbox" id="rfc">Everyone named agreed to be recommended</label></label>`:''}
    <label class="f">Link to an engine (optional)</label><select class="in" id="rfe"><option value="">—</option>${Object.entries(ATMS).map(([L,a])=>`<option value="${L}">${esc(a.n)}</option>`).join('')}<option value="E">Enablers</option></select>
    <button class="btn y" style="margin-top:14px" data-a="refSend" data-v="${esc(id)}">Send</button>`;return wrap()}
  if(k==='refv'){const r=D.refs.find(x=>x.id===id);if(!r)return '';const incoming=refForMe(r);t=incoming?'Received':'Sent';
    const bub=(txt,me,ts,who)=>`<div class="bubble ${me?'me':''}">${who?`<div class="xs" style="font-weight:800;color:var(--info)">${esc(who)}</div>`:''}<div class="sm">${txt}</div><div class="xs mut" style="text-align:right">${timeLbl(ts)}</div></div>`;
    b=`<div class="xs mut" style="margin:0 4px 6px">${esc(REF_TYPES.find(x=>x[0]===r.type)?.[1]||'')} · ${r.atms?esc(r.atms==='E'?'Enablers':ATMS[r.atms].n):'General'}</div>
    ${bub(`<b>${esc(r.subject)}</b>${r.n?` · ${r.n} people`:''}<br>${esc(r.details)}`,!incoming,r.ts,incoming?r.from.by:'')}
    ${(r.replies||[]).map(x=>bub(`<span class="chip ${REF_STATUS.find(s=>s[0]===x.status)?.[1]||''}">${esc(x.status)}</span> ${esc(x.note||'')}`,x.by===byLine(),x.ts,x.by===byLine()?'':x.by)).join('')}
    <div class="card sm">To: <b>${esc(r.to.n)}</b> · ${esc(r.to.t)} · status <span class="chip ${REF_STATUS.find(s=>s[0]===r.status)?.[1]||''}">${esc(r.status)}</span>${r.to.inApp?'':'<div class="xs mut" style="margin-top:4px">DEMO: this contact is not yet connected to CivicTrack. A reply can be recorded in Mission 86 on their behalf.</div>'}</div>
    ${incoming?`<div class="card"><b class="sm">Reply</b><select class="in" id="rrs">${REF_STATUS.slice(2).map(s=>`<option>${s[0]}</option>`).join('')}</select><input class="in" id="rrn" placeholder="Short note" style="margin-top:8px"><button class="btn y" style="margin-top:10px" data-a="refReply" data-v="${r.id}">Send Reply</button></div>`:''}`;return wrap()}
  let h=_sh6(key);
  // add ⓘ beside titles on older pages
  if(k==='atms')h=h.replace('</h2>',` ${exI(id)}</h2>`);
  if(k==='tgt')h=h.replace('<h2>District Plan Target</h2>',`<h2>District Plan Target ${exI('ddp')}</h2>`);
  return h};
function myRefs(){return D.refs.filter(r=>r.from.uk===uKey())}
function refForMe(r){if(!S.user||!r.to.inApp)return false;const c=r.to;return c.role===role()&&(c.sub==='all'||scope().includes(c.sub))&&(!c.parish||!S.user.parish||c.parish===S.user.parish)&&r.from.uk!==uKey()}
const refRow=r=>`<button class="list-item" data-a="open" data-v="refv:${r.id}"><div class="grow"><div class="t1">${esc(r.subject)}</div><div class="t2">${r.from.uk===uKey()?'To '+esc(r.to.n):'From '+esc(r.from.by)} · ${ago(r.ts)}</div></div><span class="chip ${REF_STATUS.find(s=>s[0]===r.status)?.[1]||''}">${esc(r.status)}</span></button>`;
EXT.cf=v=>{V.cf=v;refreshTop()};
document.addEventListener('input',e=>{if(e.target.id==='cq'){V.cq=e.target.value;clearTimeout(V.cqT);V.cqT=setTimeout(()=>{refreshTop();const q=$('#cq');if(q){q.focus();q.setSelectionRange(q.value.length,q.value.length)}},250)}});
EXT.refSend=v=>{const [cid,ty]=v.split('|'),c=contactsList().find(x=>x.id===cid),s2=$('#rfs').value.trim(),d=$('#rfd').value.trim();if(!s2){toast('Add a subject');return}if($('#rfc')&&!$('#rfc').checked){toast('Confirm everyone agreed');return}
  D.refs.unshift({id:'rf'+Date.now(),type:ty,subject:s2,details:d,n:+($('#rfn')?.value||0)||null,atms:$('#rfe').value,to:{id:c.id,n:c.n,t:c.t,kind:c.kind,role:c.role,sub:c.sub,parish:c.parish,inApp:c.inApp},from:{uk:uKey(),by:byLine(),role:role(),sub:scope()[0]},status:'Sent',replies:[],ts:Date.now()});
  save();closeAll();V.tab=0;render();toast(c.inApp?'Sent ✓ it is in their Messages':'Recorded ✓ (DEMO: this contact is not yet connected)')};
EXT.refReply=v=>{const r=D.refs.find(x=>x.id===v);const st=$('#rrs').value;r.status=st;r.replies.push({by:byLine(),status:st,note:$('#rrn').value.trim(),ts:Date.now()});save();refreshTop();toast('Reply sent ✓')};
EXT.noop=()=>{};

// ---------- Messages: referrals in and out ----------
const _thr5=threads;
threads=function(){const T=_thr5();if(!S.user)return T;
  D.refs.forEach(r=>{const out=r.from.uk===uKey(),inc=refForMe(r);if(!out&&!inc)return;const last=(r.replies||[]).slice(-1)[0],done=['Done','Declined'].includes(r.status);
    T.push({key:'refv:'+r.id,ic:out?'📤':'📥',c:'var(--g2)',title:(out?'To '+r.to.n:'From '+r.from.by)+': '+r.subject,sub:r.atms==='E'?'Cluster 2 · Enablers':r.atms?progLine(r.atms,''):'Referral · '+(REF_TYPES.find(x=>x[0]===r.type)?.[1]||''),ts:last?.ts||r.ts,
      snip:last?`${last.by===byLine()?'You':last.by}: ${last.status}${last.note?' · '+last.note:''}`:out?`Sent · Next: wait for ${r.to.inApp?'their reply':'a reply (DEMO contact)'}`:r.details,
      st:done?{done:true,label:r.status,cls:'c-ok'}:{done:false,label:r.status,cls:REF_STATUS.find(s=>s[0]===r.status)?.[1]||'c-blue'},unread:inc&&r.status==='Sent'&&!(S.seenRef||[]).includes(r.id)||out&&!!last&&last.ts>((S.seenRefTs||{})[r.id]||0)})});
  return T.sort((a,b)=>b.ts-a.ts)};
const _thrClick5=EXT.thr;EXT.thr=(v,el)=>{if(v.startsWith('refv:')){const id=v.slice(5),r=D.refs.find(x=>x.id===id);S.seenRef=[...new Set([...(S.seenRef||[]),id])];S.seenRefTs={...(S.seenRefTs||{}),[id]:Date.now()};if(r&&refForMe(r)&&r.status==='Sent'){r.status='Seen';DB.save(D)}}_thrClick5(v,el)};

// ---------- Action records: output, contribution or enabling step; dependencies; constraints ----------
const _comp5=composerHTML;
composerHTML=function(){let h=_comp5();if(V.draft.k!=='action')return h;const d=V.draft;
  const ins=`<label class="f">What kind of result is this? ${exI('outcomes')}</label><select class="in" id="acontrib">${CONTRIB.map(([k2,n])=>`<option value="${k2}" ${d.acontrib===k2?'selected':''}>${n}</option>`).join('')}</select>
   <label class="f">Does it depend on another office? (optional)</label><input class="in" id="adep" value="${esc(d.adep||'')}" placeholder="e.g. District Engineer to supply culverts">
   <label class="f">Anything beyond your control holding it back? (optional)</label><input class="in" id="acon" value="${esc(d.acon||'')}" placeholder="e.g. rains delayed; no bottles yet">`;
  const at=h.lastIndexOf('<button class="btn y"');return at>0?h.slice(0,at)+ins+h.slice(at):h+ins};
const _sub5=submitReport;submitReport=async function(){const d=V.draft;const extra=d&&d.k==='action'?{contrib:$('#acontrib')?.value,dep:($('#adep')?.value||'').trim(),con:($('#acon')?.value||'').trim()}:null;const before=D.actions[0]?.id;await _sub5();if(extra&&D.actions[0]&&D.actions[0].id!==before){Object.assign(D.actions[0],extra);DB.save(D);refreshMsgs()}};
const _sh7=sheetHTML;sheetHTML=function(key){let h=_sh7(key);if(!key.startsWith('act:'))return h;const a=allActions(D).find(x=>x.id===key.slice(4));if(!a||!(a.contrib||a.dep||a.con))return h;
  return h.replace('<dl class="kv">',`<dl class="kv">${a.contrib?`<dt>Kind of result</dt><dd>${esc(CONTRIB.find(c=>c[0]===a.contrib)?.[1]||'')}</dd>`:''}${a.dep?`<dt>Depends on</dt><dd>${esc(a.dep)}</dd>`:''}${a.con?`<dt>Beyond my control</dt><dd>${esc(a.con)}</dd>`:''}`)};

// ---------- Menu: contacts first-class ----------
// (the ⋮ menu already lists Contacts via the Information Hub; add a direct entry)
document.addEventListener('click',e=>{const m=e.target.closest('[data-a="menu"]');if(!m)return;setTimeout(()=>{const menu=document.querySelector('.menu');if(menu&&!menu.querySelector('[data-v="contacts"]'))menu.insertAdjacentHTML('afterbegin','<button data-a="open" data-v="contacts">📇 Contacts & Referrals</button>')},0)});

// ---------- Desktop: compact list on the left, detail on the right ----------
if(WEB){
  const leftList=()=>{const t=tabList()[V.tab];if(t.n==='Messages')return messagesView();if(t.n==='Reports')return reportsView();
    return `<div class="llist">${blocksFor(V.tab).map(b=>`<button class="lrow ${V.sel===b.key?'on':''}" data-a="open" data-v="${b.key}"><span class="lic" style="${b.c?`background:${b.c};color:#fff`:''}">${b.ic}</span><span class="grow"><b>${esc(b.t)}</b>${b.sub?`<br><span class="xs mut">${esc(b.sub)}</span>`:''}</span></button>`).join('')}</div>`};
  homePanel=function(){if(!S.user)return '';const t=tabList()[V.tab];
    if(t.n==='Messages')return `<div class="wide"><div class="empty"><div style="font-size:46px">💬</div><h2>Select a message</h2><p class="mut">Every request, alert and update for ${esc(S.user.title)} is listed on the left, newest first.</p></div></div>`;
    if(t.n==='Reports')return `<div class="wide"><div class="empty"><div style="font-size:46px">📝</div><h2>Select a report or action</h2><p class="mut">Or start a new one.</p><button class="btn y" data-a="open" data-v="newmenu">＋ New Report or Action</button></div></div>`;
    return `<div class="wide"><div class="whead"><h1>${esc(t.n==='ATMS'?'ATMS · Tenfold Growth':t.n)}</h1></div>${ctxBar()}<div class="tiles big">${blocksFor(V.tab).map(tileHTML).join('')}</div></div>`};
  const paintLeft=()=>{const pg=$('#pages');if(pg){const st=pg.querySelector('.page')?.scrollTop||0;pg.innerHTML=`<section class="page">${leftList()}</section>`;pg.querySelector('.page').scrollTop=st}document.querySelectorAll('.tab').forEach((b2,j)=>b2.classList.toggle('on',j===V.tab));const t0=document.querySelector('.tab');if(t0){const n=unreadN();t0.innerHTML='Messages'+(n?`<span class="tbadge">${n}</span>`:'')}};
  refreshMsgs=paintLeft;refreshLeft=paintLeft;
  const _r5=render;render=function(){_r5();if(S.user)paintLeft()};
  // open: remember the selected item so it stays highlighted; keep the tab and list in place
  const _open=openSheet;openSheet=function(key,fromDetail){if(!fromDetail){V.sel=key}_open(key,fromDetail);paintLeft();document.querySelectorAll('#detail .tile').forEach(x=>x.classList.toggle('on',x.dataset.v===V.sel))};
  const _gb=goBack;goBack=function(){_gb();if(!V.stack.length){V.sel=null;paintLeft()}};
  document.addEventListener('click',e=>{const el=e.target.closest('[data-a="tab"]');if(!el||!S.user)return;e.stopPropagation();e.preventDefault();V.tab=+el.dataset.v;V.sel=null;V.stack=[];document.querySelectorAll('#detail .sheet').forEach(x=>x.remove());const h=$('#detail .home');if(h){h.innerHTML=homePanel();h.scrollTop=0}paintLeft()},true);
  // threads open with fromDetail=false; tiles inside the right panel open in place
  document.addEventListener('click',e=>{if(e.target.closest('[data-a="ex"]'))return;const el=e.target.closest('#detail .home [data-a="open"]');if(!el)return;e.stopPropagation();e.preventDefault();openSheet(el.dataset.v,false)},true);
}
// render in field6

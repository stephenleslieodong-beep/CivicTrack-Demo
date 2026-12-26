/* CivicTrack field app · Understand · Act · Account */
const BASE=(window.CT&&window.CT.base)||'',WEB=(window.CT&&window.CT.mode)==='web',LOGO=BASE+'assets/nice-ug-logo.png';
const ROLES=[
  {id:'mp',ic:'🏛️',n:'Member of Parliament',d:'Mukono MPs · 12th Parliament'},
  {id:'lc5',ic:'🏢',n:'LC5 · District Chairperson',d:'Mukono District Local Government'},
  {id:'rdc',ic:'🇺🇬',n:'Resident District Commissioner',d:'Monitoring government programmes'},
  {id:'lc3',ic:'🏘️',n:'LC3 · Sub-county / Division / Town Council',d:'Choose your sub-county'},
  {id:'lc2',ic:'🏠',n:'LC2 · Parish / Ward Chairperson',d:'Choose sub-county & parish'},
  {id:'lc1',ic:'🌱',n:'LC1 · Village Chairperson',d:`${Object.values(VILLAGES).reduce((a,s)=>a+Object.values(s).flat().length,0)} villages listed · or type yours`},
  {id:'cimic',ic:'🎖️',n:'CIMIC Officer · UPDF',d:'Civil-Military Cooperation'},
  {id:'owc',ic:'🌾',n:'Operation Wealth Creation',d:'OWC coordinators & focal officers'}
];
let D=DB.load();
let S=(()=>{try{return JSON.parse(sessionStorage.getItem('ctUser3'))}catch(e){return null}})()||{user:null,calc:{wp:50,we:35,wl:15,es:3.0,ls:1.2},irr:{acres:1,trees:450,bottle:200,inst:150,litres:1.5,fills:3,jc:300,kit:9000000,sub:75},readAlerts:[]};
let V={tab:0,stack:[],login:{step:0},draft:null,filter:'all',progFilter:'mine',alertTimers:[],watch:null,simTimer:null,fired:[]};
const $=s=>document.querySelector(s);
function save(){sessionStorage.setItem('ctUser3',JSON.stringify(S));if(!DB.save(D))toast('Storage full: remove some photos')}
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),2400)}
const role=()=>S.user?.role, isLow=()=>['lc1','lc2'].includes(role());
const canVerify=()=>!isLow();
function scope(){const u=S.user;if(!u||u.scope==='all')return SUBS.map(s=>s.id);return Array.isArray(u.scope)?u.scope:[u.scope]}
const inScope=sub=>sub==='district'||!sub||scope().includes(sub);
const byLine=()=>`${S.user.title} · ${S.user.area.split(',')[0]}`;
const tagSrc=s=>s==='real'?'<span class="chip c-real">REAL · public record</span>':'<span class="chip c-demo">SAMPLE</span>';
function share(){const c=S.calc,ps=MUK.pop/NAT.pop*100,t=c.wp+c.we+c.wl||1;return (c.wp*ps+c.we*c.es+c.wl*c.ls)/t}
const jobsMukono=()=>Math.round(NAT.jobs*share()/100);
const ugx=v=>'UGX '+Math.round(v).toLocaleString();

// ---------- RENDER ----------
function render(){
  const app=$('#app');
  app.className=S.user?'auth':'noauth';
  if(!S.user){app.innerHTML=loginView();return}
  const tabs=tabList();
  const left=`<div class="ribbon">DEMO · Mukono · REAL = public record · SAMPLE = illustrative</div>
  <div class="hdr"><div class="hdr-top"><div class="brand"><span class="mark"><i></i></span>CivicTrack ${D.onDuty[uKey()]?'<span class="duty-pill">● ON DUTY</span>':''}</div>
   <button class="ibtn" data-a="open" data-v="alerts" aria-label="Alerts">🔔${unread()?'<span class="dot"></span>':''}</button>
   <button class="ibtn" data-a="open" data-v="me" aria-label="My account">👤</button>
   <button class="ibtn" data-a="menu" aria-label="Menu">⋮</button></div>
   <div class="who">${esc(S.user.name)} · ${esc(S.user.title)} · ${esc(S.user.area)}</div>
   <div class="tabs">${tabs.map((t,i)=>`<button class="tab ${i===V.tab?'on':''}" data-a="tab" data-v="${i}">${t.n}</button>`).join('')}</div></div>
  <div class="pages" id="pages">${tabs.map(t=>`<section class="page">${t.r()}</section>`).join('')}</div>
  <button class="fab" data-a="open" data-v="newmenu" aria-label="New">＋</button>`;
  app.innerHTML=WEB?`<div class="left">${left}</div><div id="detail"><div class="home">${homePanel()}</div></div>`:left;
  const pg=$('#pages');pg.scrollLeft=V.tab*pg.clientWidth;
  pg.addEventListener('scroll',()=>{const i=Math.round(pg.scrollLeft/pg.clientWidth);if(i!==V.tab){V.tab=i;document.querySelectorAll('.tab').forEach((b,j)=>b.classList.toggle('on',j===i))}},{passive:true});
  V.stack.forEach(s=>host().insertAdjacentHTML('beforeend',sheetHTML(s)));
  checkDirectives();
}
const host=()=>WEB?$('#detail'):$('#app');
const menuHost=()=>WEB?$('.left'):$('#app');
function goBack(){if(WEB){V.stack.pop();[...document.querySelectorAll('#detail .sheet')].pop()?.remove();if(!V.stack.length)refreshHome()}else history.back()}
function closeAll(){const n=V.stack.length;V.stack=[];if(WEB){document.querySelectorAll('#detail .sheet').forEach(e=>e.remove())}else{document.querySelectorAll('.sheet').forEach(e=>e.remove());V.inert=(V.inert||0)+n}}
function refreshHome(){const h=$('#detail .home');if(h)h.innerHTML=homePanel()}
const tabList=()=>[{n:'Messages',r:messagesView},{n:'ATMS',r:tenfoldView},{n:'NDP IV',r:ndpView},{n:'Money',r:moneyView},{n:'Reports',r:reportsView}];
const unread=()=>ALERTS.filter(a=>V.fired.includes(a.id)&&!S.readAlerts.includes(a.id)).length+myDirectives().filter(d=>!(S.seenDir||[]).includes(d.id)).length;
const uKey=()=>S.user?(S.user.role+':'+S.user.area):'';

// ---------- LOGIN ----------
function loginView(){
  const L=V.login,r=ROLES.find(x=>x.id===L.role);let b='';
  if(L.step===0){b=`<h2 style="margin:0 0 4px">Select Your Position</h2><p class="mut sm" style="margin:0 0 14px">Choose the office you hold, then sign in.</p>
    ${ROLES.map(x=>`<button class="role" data-a="pickRole" data-v="${x.id}"><span class="ic">${x.ic}</span><span class="grow"><b>${x.n}</b><br><span class="sm mut">${x.d}</span></span><span class="mut">›</span></button>`).join('')}`}
  else if(L.step===1){b=`<button class="sm" data-a="lback" style="color:var(--g);font-weight:700;padding:0 0 10px">‹ Change position</button><h2 style="margin:0 0 12px">${r.ic} ${r.n}</h2>${positionFields(L.role)}<button class="btn" style="margin-top:18px" data-a="toSignin">Continue</button>`}
  else {b=`<button class="sm" data-a="lback" style="color:var(--g);font-weight:700;padding:0 0 10px">‹ Back</button><h2 style="margin:0 0 4px">Sign In</h2>
    <p class="mut sm" style="margin:0">Signing in as <b>${esc(L.name)}</b><br>${esc(L.title)} · ${esc(L.area)}</p>
    <label class="f">Your registered phone number</label><input class="in" id="lphone" inputmode="tel" placeholder="07XX XXX XXX" value="${esc(L.phone||'')}">
    <div class="card" style="background:var(--y-bg);font-size:13px;margin-top:12px">🔐 We send a one-time code to this number. <b>Demo:</b> any number works and the code appears on screen.</div>
    <button class="btn y" style="margin-top:14px" data-a="sendCode">Send Code</button>`}
  if(L.step===3){b=`<button class="sm" data-a="lback" style="color:var(--g);font-weight:700;padding:0 0 10px">‹ Back</button><h2 style="margin:0 0 4px">Enter the Code</h2>
    <p class="mut sm" style="margin:0">Sent by SMS to <b>${esc(L.phone)}</b></p><input class="in otp" id="lotp" maxlength="6" inputmode="numeric" placeholder="••••••">
    <div class="sms">📱 <b>Demo SMS</b><br>CivicTrack code: <b>${L.code}</b>. Valid 10 minutes. Do not share it.</div>
    <button class="btn y" style="margin-top:14px" data-a="signin">Verify & Sign In</button>
    <p class="xs mut" style="margin-top:12px">No smartphone? Requests still reach you by SMS. To reply, sign in on any smartphone (a family member's, the parish chief's) with this code. For safety you are signed out after ${IDLE_H} hours without use.</p>`}
  return `<div class="ribbon">WORKING DEMO · MUKONO DISTRICT</div><div class="login">
  <div class="cover"><div class="logo"><span class="mark"><i></i></span>CivicTrack</div><img class="nice" src="${LOGO}" alt="NICE-UG logo"></div>
  <div class="mut sm" style="margin-top:6px">Understand · Act · Account: from the national plan to village action</div>
  <div class="steps"><i class="on"></i><i class="${L.step>=1?'on':''}"></i><i class="${L.step>=2?'on':''}"></i><i class="${L.step>=3?'on':''}"></i></div>${b}
  <div style="text-align:center;margin-top:22px;font-size:13px">${WEB?`📱 On a phone? <a href="../">Open the phone app</a>`:`💻 On a computer? <a href="web/">Open CivicTrack Web</a>`}</div></div>`;
}
const subOptions=sel=>[...new Set(SUBS.map(s=>s.co))].map(co=>`<optgroup label="${co}">${SUBS.filter(s=>s.co===co).map(s=>`<option value="${s.id}" ${s.id===sel?'selected':''}>${s.n}</option>`).join('')}</optgroup>`).join('');
const parishesOf=sub=>Object.keys(VILLAGES[sub]||{});
const villagesOf=(sub,par)=>(VILLAGES[sub]||{})[par]||[];
function positionFields(rl){
  const sub=V.login.sub||(SUB.kasawo?'kasawo':SUBS[0].id);
  if(rl==='mp')return `<label class="f">Constituency</label>${MPS.map((m,i)=>`<label class="role" style="cursor:pointer"><input type="radio" name="mp" value="${i}" ${i===0?'checked':''} style="width:20px;height:20px;accent-color:var(--g)"><span class="grow"><b>${m.n}</b><br><span class="sm mut">${m.seat}</span></span></label>`).join('')}<p class="xs mut">Parliament of Uganda Hansard, 13 May 2026.</p>`;
  if(rl==='lc5')return `<div class="card"><b>${LC5.n}</b> <span class="chip ${LC5.ph?'c-demo':'c-real'}">${LC5.ph?'placeholder':'REAL'}</span><div class="sm mut">LC5 Chairperson · whole district</div><p class="xs mut">${LC5.note}</p></div>`;
  if(rl==='rdc')return `<div class="card"><b>${RDC.n}</b> <span class="chip ${RDC.ph?'c-demo':'c-real'}">${RDC.ph?'placeholder':'REAL'}</span><div class="sm mut">Resident District Commissioner · whole district</div><p class="xs mut">Sees all district reports, can verify, flag and follow up. Analysis stays with the Mission 86.</p></div>`;
  if(rl==='cimic')return `<label class="f">Assignment</label><select class="in" id="pcimic"><option value="all">CIMIC Officer · Mukono District</option>${[...new Set(SUBS.map(s=>s.co))].map(c=>`<option>${esc(c)}</option>`).join('')}</select><p class="xs mut">Assignment types are a demo assumption pending the CIMIC deployment model.</p>`;
  if(rl==='owc')return `<label class="f">Post</label><select class="in" id="powc"><option value="all">OWC District Coordinator</option><option value="sub">OWC Sub-county Focal Officer</option></select><label class="f">Sub-county (focal officers)</label><select class="in" id="psub">${subOptions(sub)}</select>`;
  let x=`<label class="f">Sub-county / division / town council</label><select class="in" id="psub" data-a="psubChange">${subOptions(sub)}</select>`;
  if(rl==='lc2'||rl==='lc1'){const ps=parishesOf(sub);x+=`<label class="f">Parish / ward</label>${ps.length?`<select class="in" id="ppar" data-a="pparChange">${ps.map(p=>`<option ${p===V.login.par?'selected':''}>${esc(p)}</option>`).join('')}</select>`:'<input class="in" id="ppar" placeholder="Type your parish">'}`}
  if(rl==='lc1'){const vs=villagesOf(sub,V.login.par||parishesOf(sub)[0]);x+=`<label class="f">Village · type yours${vs.length?` or pick from ${vs.length} listed`:''}</label><input class="in" id="pvil" list="vlist" placeholder="Type your village name"><datalist id="vlist">${vs.map(v=>`<option value="${esc(v)}">`).join('')}</datalist><p class="xs mut">Suggestions come from Mukono District Local Government\'s official list of administrative units (2019).</p>`}
  if(rl==='lc3')x+=`<p class="xs mut">Chairperson names are placeholders unless confirmed. Ntenjeru-Kisoga TC shows Mike Kaggwa, whose election the court upheld.</p>`;
  return x;
}
function readPosition(){
  const L=V.login,rl=L.role;let title,area,sc,name;
  if(rl==='mp'){const m=MPS[+document.querySelector('input[name=mp]:checked').value];name=m.n;title='Member of Parliament';area=m.seat;sc=m.scope}
  else if(rl==='lc5'){name=LC5.n;title='LC5 Chairperson';area='Mukono District';sc='all'}
  else if(rl==='rdc'){name=RDC.n;title='Resident District Commissioner';area='Mukono District';sc='all'}
  else if(rl==='cimic'){const v=$('#pcimic').value;name='Maj. '+ph(5);title='CIMIC Officer (UPDF)';area=v==='all'?'Mukono District':v;sc=v==='all'?'all':SUBS.filter(s=>s.co===v).map(s=>s.id)}
  else if(rl==='owc'){const v=$('#powc').value,s=$('#psub').value;name=ph(9);if(v==='all'){title='OWC District Coordinator';area='Mukono District';sc='all'}else{title='OWC Sub-county Focal Officer';area=SUB[s].n;sc=[s]}}
  else{const s=$('#psub').value,par=($('#ppar')?.value||'').trim(),vil=($('#pvil')?.value||'').trim();
    if(rl==='lc1'&&!vil){toast('Type or pick your village');return false}
    title={lc3:'LC3 Chairperson',lc2:'LC2 Chairperson',lc1:'LC1 Chairperson'}[rl];
    area=rl==='lc3'?SUB[s].n:rl==='lc2'?`${par||'Parish'}, ${SUB[s].n}`:`${vil}, ${par}, ${SUB[s].n}`;
    name=rl==='lc3'?SUB[s].chair:ph((vil+par).length);sc=[s];L.village=vil}
  Object.assign(L,{title,area,sc,name});return true;
}

// ---------- TENFOLD (Understand) ----------
function tenfoldView(){
  const sh=share(), logged=allReports(D).filter(r=>r.k==='jobs').reduce((a,r)=>a+(+r.jobs||0),0);
  const nd=myDirectives().filter(d=>!(S.seenDir||[]).includes(d.id));
  return `<div class="sec"><span class="layer">UNDERSTAND</span> National Picture</div>
  <div class="card hero"><div class="xs" style="font-weight:700;letter-spacing:.06em">TENFOLD GROWTH STRATEGY</div>
   <div class="big">US$${NAT.gdpNow}bn → US$${NAT.tenfold}bn</div><div class="sm" style="opacity:.9">Size of Uganda's economy in ${NAT.gdpNowYr} (${NAT.gdpNowShs}) and the target for ${NAT.tenfoldYr}.</div>
   <div class="row xs" style="margin:12px 0 4px"><span class="grow">Now: US$${NAT.gdpNow}bn</span><span>2030: US$${NAT.ndp4Target}bn</span><span style="margin-left:10px">2040: US$${NAT.tenfold}bn</span></div>
   <div class="bar"><i style="width:${NAT.gdpNow/NAT.tenfold*100}%"></i></div>
   <div class="stat"><div><b>${(NAT.ndp4Target/NAT.gdpNow).toFixed(1)}×</b><span class="xs">growth needed by FY2029/30</span></div><div><b>${(NAT.tenfold/NAT.gdpNow).toFixed(1)}×</b><span class="xs">growth needed by 2040</span></div><div><b>${NAT.outsideMoney}%</b><span class="xs">still outside the money economy</span></div></div>
   <div class="src">${NAT.gdpSrc} · ${NAT.ndp4Src} · ${NAT.tenfoldSrc} · ${NAT.outsideSrc}. ${NAT.rebased}</div></div>
  <div class="sec">Mukono's Share of the Target</div>
  <button class="card est" style="width:100%;text-align:left" data-a="open" data-v="calc"><div class="row"><div class="grow"><div class="xs mut"><span class="chip c-demo">ESTIMATE · not official</span> MUKONO'S REQUIRED CONTRIBUTION</div><div style="font-size:22px;font-weight:900">≈ US$${(NAT.tenfold*sh/100).toFixed(1)}bn by 2040</div><div class="sm mut">≈ US$${(NAT.ndp4Target*sh/100).toFixed(1)}bn by FY2029/30 · ${sh.toFixed(2)}% of the national economy</div></div><span class="chip c-blue">Formula ›</span></div>
   <div class="src">Uganda publishes no district GDP. The estimate weighs Mukono's population share (${MUK.popSrc}: ${MUK.pop.toLocaleString()} people) with economic activity and land potential.</div></button>
  <div class="sec">The Four ATMS Engines in Mukono</div>
  <div class="atms">${Object.entries(ATMS).map(([L,a])=>{const e=ENGINE[L];return `<button class="atm" style="--c:${a.c}" data-a="open" data-v="atms:${L}"><div class="L">${L}</div><b>${a.n}</b><div class="sm"><b style="display:inline;font-size:14px">${e.base[0][0]}</b> <span class="mut xs">${e.base[0][1]}</span></div><div class="xs mut" style="margin-top:4px">Mukono 2040 share ≈ US$${engineMuk(L).toFixed(2)}bn a year</div></button>`}).join('')}</div>
  <button class="btn ghost sm" style="margin-top:8px" data-a="open" data-v="engines">📊 Mukono's Contribution by Engine</button>
  <div class="sec">My Commitments · ${SEASON}</div>${commitCard()}
  <div class="sec">Village Data · Money Economy</div>
  <div class="card">${surveySummary()}<button class="btn ghost sm" style="margin-top:10px" data-a="newReport" data-v="survey">📋 Run a Village Survey</button></div>
  <div class="sec">Jobs & Skills</div>
  <button class="card" style="width:100%;text-align:left" data-a="open" data-v="jobs"><div class="row"><div class="grow"><b>${NAT.jobs.toLocaleString()} jobs a year</b> <span class="mut sm">national NDP IV target</span><div class="sm">Mukono's fair share ≈ <b>${jobsMukono().toLocaleString()} a year</b> · district plan target: <b>5,000 a year</b> · logged here: <b>${logged}</b></div></div><span class="mut">›</span></div><div class="src">${NAT.jobsSrc}; ${DDP}. The gap between the fair share and the district's own target is where leaders can push.</div></button>`;
}
function surveySummary(){
  const sv=allReports(D).filter(r=>r.k==='survey'&&inScope(r.sub));if(!sv.length)return '<p class="sm mut" style="margin:0">0 village surveys in your area yet.</p>';
  const s=k=>sv.reduce((a,r)=>a+(+r.sv[k]||0),0),hh=s('hh')||1;
  return `<div class="sm"><b>${sv.length} village survey${sv.length>1?'s':''}</b> · ${hh.toLocaleString()} households</div><table class="tbl"><tr><td>Households keeping cattle (incl. 1–2 cows)</td><td>${s('cattle')}</td></tr><tr><td>…milking / selling surplus milk</td><td>${s('milking')} / ${s('selling')}</td></tr><tr><td>Households growing coffee</td><td>${s('coffee')}</td></tr><tr><td>In Emyooga · YLP · UWEP</td><td>${s('emyooga')} · ${s('ylp')} · ${s('uwep')}</td></tr><tr><td>Households with regular cash income</td><td>${pct(s('money'),hh)}%</td></tr></table><div class="src">Village totals only: no household names are collected.</div>`;
}

// ---------- NDP IV ----------
function ndpView(){
  const ids=V.progFilter==='mine'?scope():SUBS.map(s=>s.id),inF=p=>p.sub==='district'||ids.includes(p.sub);
  const pjs=PROJECTS.filter(inF),reps=allReports(D).filter(r=>ids.includes(r.sub)),flagged=pjs.filter(p=>['delayed','stalled','idle'].includes(p.status));
  return `<div class="sec"><span class="layer">UNDERSTAND</span> This Year's Budget</div>
  <div class="card" style="border-left:5px solid var(--y)"><div class="xs mut">BUDGET THEME · ${NAT.budget.yr}</div><div style="font-weight:800;font-size:15px;margin:4px 0">“${NAT.budget.theme}”</div><div class="stat"><div><b>${NAT.budget.size}</b><span class="xs mut">national budget</span></div><div><b>${NAT.budget.growth}%</b><span class="xs mut">economic growth projected</span></div></div><div class="src">${NAT.budget.src}</div></div>
  <div class="sec">NDP IV at a Glance · FY2025/26–FY2029/30</div>
  <div class="card hero"><div class="xs" style="font-weight:700">THEME</div><div style="font-weight:800;margin:2px 0 8px">${NAT.theme}</div>
   <div class="xs" style="font-weight:700">GOAL</div><div class="sm">${NAT.goal}</div>
   <div class="stat"><div><b>US$${NAT.gdpNow}bn</b><span class="xs">economy, FY2025/26</span></div><div><b>US$${NAT.ndp4Target}bn</b><span class="xs">target, ${NAT.ndp4Yr}</span></div><div><b>${NAT.growth}%</b><span class="xs">average yearly growth planned</span></div></div>
   <div class="stat"><div><b>US$${NAT.pcNow.toLocaleString()} → US$${NAT.pcTarget.toLocaleString()}</b><span class="xs">income per person, now → FY2029/30</span></div><div><b>${(NAT.jobs/1000).toFixed(0)}k</b><span class="xs">jobs a year</span></div></div>
   <div class="src">NDP IV Strategic Direction (NPA); MoFPED; Budget Speech 2026. NDP IV is the first of three five-year plans towards tenfold growth.</div></div>
  <div class="sec">Mukono's Own Targets · Are They Realistic?</div><div class="card" style="padding:4px 12px">${TARGETS.slice(0,6).map(tgtRow).join('')}<button class="list-item" data-a="open" data-v="targets"><div class="av soft">＋</div><div class="grow t1">All ${TARGETS.length} district targets</div><span class="mut">›</span></button></div><div class="src" style="margin:-4px 4px 10px">${DDP_SRC}</div>
  <div class="card"><b class="sm">Five Strategic Objectives</b>${NAT.objectives.map((o,i)=>`<div class="bul"><b>${i+1}.</b> ${o}</div>`).join('')}</div>
  <div class="sec"><span class="layer">ACT</span> In ${V.progFilter==='mine'?'Your Area':'All Mukono'}</div>
  <div class="seg"><button class="${V.progFilter==='mine'?'on':''}" data-a="pf" data-v="mine">My Area</button><button class="${V.progFilter==='all'?'on':''}" data-a="pf" data-v="all">All Mukono</button></div>
  <div class="card"><div class="stat"><div><b>${pjs.length}</b><span class="xs mut">projects</span></div><div><b>${pjs.filter(p=>p.src==='real').length}</b><span class="xs mut">projects from public records</span></div><div><b style="color:var(--bad)">${flagged.length}</b><span class="xs mut">projects need attention</span></div><div><b>${reps.length}</b><span class="xs mut">reports</span></div></div></div>
  ${typeof projCats==='function'?projCats(pjs,ids):''}
  ${flagged.length?`<div class="card"><b class="sm">Needs Your Attention</b>${flagged.map(projRow).join('')}</div>`:''}
  ${CLUSTERS.map(c=>`<div class="sec">${c}</div><div class="card" style="padding:4px 12px">${PROGS.filter(p=>p.c===c).map(p=>{const n=pjs.filter(x=>x.prog===p.id).length+reps.filter(r=>progOf(r)===p.id&&!r.pj).length;return `<button class="prog" data-a="open" data-v="prog:${p.id}"><span class="num ${n?'':'z'}">${n}</span><span class="grow sm ${n?'':'zero'}" style="font-weight:600">${p.n}</span>${p.atms?`<span class="chip" style="background:${ATMS[p.atms].c}22;color:${ATMS[p.atms].c}">${p.atms}</span>`:''}<span class="mut">›</span></button>`}).join('')}</div>`).join('')}
  <p class="xs mut" style="text-align:center">18 programmes · 4 clusters · 0 means nothing recorded yet</p>`;
}
function projRow(p){const s=ST[p.status];return `<button class="list-item" data-a="open" data-v="proj:${p.id}"><div class="av" style="background:${['idle','stalled'].includes(p.status)?'var(--r)':p.status==='delayed'?'var(--warn)':'var(--g2)'}">${{road:'🛣️',facility:'🏥',enterprise:'🌱',water:'💧'}[p.type]||'📍'}</div><div class="grow"><div class="t1">${esc(p.n)}</div><div class="t2">${subName(p.sub)} · ${p.paid?'UGX '+(p.paid/1000).toFixed(2)+'bn paid':p.src==='real'?'public record':'sample'}</div></div><span class="chip ${s[1]}">${s[0]}</span></button>`}

// ---------- MONEY (Account) ----------
function moneyView(){
  const R=QPR,t=R.total,central=R.receipts.filter(x=>x[4]==='central'),cB=central.reduce((a,x)=>a+x[1],0),cR=central.reduce((a,x)=>a+x[3],0);
  const qrow=(lbl,p,real)=>`<div class="row xs" style="margin:7px 0 3px"><span class="grow">${lbl}</span><b>${p==null?'report pending':p+'% received'}</b></div><div class="bar ${real?'':'ghost'}"><i style="width:${p||0}%"></i></div>`;
  let h=`<div class="sec"><span class="layer">ACCOUNT</span> Money In & Out · Mukono District</div>
  <div class="card hero"><div class="xs" style="font-weight:700">CURRENT YEAR · ${CUR.yr}</div><div class="big">UGX ${CUR.district}bn</div><div class="sm">District budget as stated by the CAO (May 2026), plus UGX ${CUR.mc}bn for Mukono Municipal Council</div><div class="xs" style="margin-top:6px;opacity:.9">Other figures for the same year: UGX 183.1bn in the plan presented to council (March 2026); UGX 117.3bn in the Budget Speech annex. They count different things and not all of it is funded.</div><div class="src">${CUR.districtSrc}. ${CUR.mcSrc}.</div></div>
  <div class="card"><b class="sm">Money Received Through the Year (cumulative)</b>
   <div class="xs mut" style="margin-top:8px;font-weight:700">FY2025/26 · REAL</div>${qrow('By end of Q3 (Mar 2026)',pct(t[1],t[0]),1)}${qrow('By end of Q4 (Jun 2026)',pct(t[2],t[0]),1)}
   <div class="xs mut" style="margin-top:10px;font-weight:700">FY2026/27 · THIS YEAR</div>${qrow('Q1 (Jul–Sep 2026)',null)}${qrow('Q2 (Oct–Dec 2026)',null)}
   <p class="xs mut" style="margin:8px 0 0">When this year's reports are published they appear next to last year's, so slow releases show up early.</p>
   <button class="btn ghost sm" style="margin-top:10px" data-a="reqInfo" data-v="Q1 FY2026/27 receipts and expenditure|Chief Finance Officer">📨 Request This Year's Figures</button></div>
  <div class="sec">Last Full Year · FY2025/26 (REAL)</div>
  <div class="card"><div class="row"><div class="grow"><div class="xs mut">RECEIVED VS BUDGET</div><div style="font-size:21px;font-weight:900">UGX ${bn(t[2])}bn <span class="sm mut">of UGX ${bn(t[0])}bn</span></div></div><b style="font-size:20px">${pct(t[2],t[0])}%</b></div><div class="bar warn" style="margin:6px 0 10px"><i style="width:${pct(t[2],t[0])}%"></i></div>
   <div class="sm"><b>From central government (Consolidated Fund):</b> UGX ${bn(cR)}bn received of UGX ${bn(cB)}bn (${pct(cR,cB)}%)</div>
   <table class="tbl" style="margin-top:6px"><tr><th>Source</th><th>Budget (UGX bn)</th><th>Received (UGX bn)</th><th>%</th></tr>${R.receipts.map(x=>`<tr><td>${x[0]}</td><td>${bn(x[1])}</td><td>${bn(x[3])}</td><td style="color:${pct(x[3],x[1])<60?'var(--bad)':'inherit'}"><b>${pct(x[3],x[1])}</b></td></tr>`).join('')}</table>
   <div class="xs mut" style="margin-top:6px">Spent: UGX ${bn(R.spent)}bn (${pct(R.spent,t[0])}% of the budget).</div><div class="src">${R.src}</div></div>
  <div class="card"><b class="sm">Spending by Type</b><table class="tbl"><tr><th></th><th>Budget (UGX bn)</th><th>Spent (UGX bn)</th><th>%</th></tr>${R.bytype.map(x=>`<tr><td>${x[0]}</td><td>${bn(x[1])}</td><td>${bn(x[2])}</td><td><b style="color:${pct(x[2],x[1])<50?'var(--bad)':'inherit'}">${pct(x[2],x[1])}</b></td></tr>`).join('')}</table>
   <div class="sm" style="margin-top:8px"><b>Salaries</b></div>${R.notes.map(n=>`<div class="xs" style="padding:2px 0">• ${n}</div>`).join('')}</div>`;
  if(!isLow())h+=`<div class="card"><b class="sm">By Department · FY2025/26</b><table class="tbl"><tr><th></th><th>Budget (UGX bn)</th><th>Spent (UGX bn)</th><th>%</th></tr>${R.depts.map(x=>`<tr><td>${x[0]}</td><td>${bn(x[1])}</td><td>${bn(x[2])}</td><td><b style="color:${pct(x[2],x[1])<50?'var(--bad)':'inherit'}">${pct(x[2],x[1])}</b></td></tr>`).join('')}</table><p class="xs mut">Roads & Engineering spent 21% of UGX 102.3bn, mostly road money (other government transfers) that arrived late. These projects need watching.</p></div>
  <div class="card"><b class="sm">Local Revenue by Source · FY2025/26</b><table class="tbl"><tr><th></th><th>Target (UGX m)</th><th>Collected (UGX m)</th><th>%</th></tr>${R.lrr.map(x=>`<tr><td>${x[0]}</td><td>${(x[1]/1000).toFixed(0)}</td><td>${(x[2]/1000).toFixed(0)}</td><td><b style="color:${pct(x[2],x[1])<60?'var(--bad)':'var(--ok)'}">${pct(x[2],x[1])}</b></td></tr>`).join('')}</table><div class="src">${R.src}</div></div>`;
  h+=`<div class="sec"><span class="layer">ACT</span> Weekly Revenue Check-ins</div>
  <div class="card" style="padding:4px 12px">${allRev(D).filter(v=>!isLow()||inScope(v.unit)).map(revRow).join('')||'<p class="sm mut">None in your area yet.</p>'}</div>
  <p class="xs mut">${bars(1)} Reported · ${bars(2)} Corroborated (2 independent sources) · ${bars(3)} Strong (3 or more) · ${bars(4)} Confirmed (matches the official record). Sources that disagree mark an item <b>Disputed</b>.</p>
  <div class="sec">Spending on the Ground · Paid vs Seen</div>
  <div class="card">${PROJECTS.filter(p=>p.src==='real'&&(p.paid||p.recv)&&(!isLow()||inScope(p.sub))).map(projRow).join('')}</div>
  <div class="sec">Salaries & Attendance Checks</div>
  <div class="card" style="padding:4px 12px">${allSal(D).filter(w=>!isLow()||inScope(w.sub)).map(salRow).join('')}</div>
  <div class="btns"><button class="btn y sm" data-a="newReport" data-v="revenue">＋ Revenue</button><button class="btn ghost sm" data-a="newReport" data-v="salary">＋ Salary Check</button></div>`;
  return h;
}
function revRow(v){const c=confidence(v.confs,v.official),amt=v.official??v.confs[0]?.amt;return `<button class="list-item" data-a="open" data-v="rev:${v.id}"><div class="av" style="background:var(--info-bg);color:var(--blue);font-size:11px">UGX</div><div class="grow"><div class="t1">${esc(subName(v.unit))} · ${esc(v.src)}</div><div class="t2">${esc(v.wk)} · ${v.confs.length} source${v.confs.length===1?'':'s'}${v.sample?' · demo':''}</div></div><div style="text-align:right"><b>${amt!=null?'UGX '+amt.toFixed(2)+'m':'—'}</b><br>${bars(c[2])} <span class="chip ${c[1]}">${c[0]}</span></div></button>`}
function salRow(w){const c=salConf(w.confs);return `<button class="list-item" data-a="open" data-v="sal:${w.id}"><div class="av soft">👩🏾‍⚕️</div><div class="grow"><div class="t1">${esc(w.fac)}</div><div class="t2">${esc(w.q)} · ${subName(w.sub)}</div></div><div style="text-align:right">${bars(c[2])}<br><span class="chip ${c[1]}">${c[0]}</span></div></button>`}

// ---------- REPORTS ----------
function reportsView(){
  const f=V.filter;let list;
  if(f==='actions')list=allActions(D).filter(a=>inScope(a.sub)||!isLow()).map(actRow);
  else{let reps=allReports(D);if(f==='area')reps=reps.filter(r=>inScope(r.sub));if(f==='mine')reps=reps.filter(r=>r.uk===uKey());if(f==='verify')reps=reps.filter(r=>!D.verif[r.id]);if(isLow()&&f==='all')reps=reps.filter(r=>inScope(r.sub)||r.k==='project');list=reps.map(repRow)}
  const mine=D.reqs.filter(q=>q.uk===uKey());
  const due=D.actions.filter(a=>a.uk===uKey()&&a.expect&&!D.followups[a.id]&&a.followAt<=Date.now());
  return `${due.length?`<div class="sec" style="color:var(--g)">⏰ Follow-ups Due: Did It Work?</div><div class="card" style="padding:2px 12px;border-left:5px solid var(--g)">${due.map(a=>`<button class="list-item" data-a="open" data-v="fup:${a.id}"><div class="av soft">⏰</div><div class="grow"><div class="t1">${esc(a.t)}</div><div class="t2">Expected: ${esc(a.expect)}</div></div></button>`).join('')}</div>`:''}<div class="sec"><span class="layer">ACT</span> Reports & Actions</div>
  <div class="seg">${[['all','All'],['area','My Area'],['mine','Mine'],['actions','Actions'],['verify','Unverified']].map(([k,n])=>`<button class="${f===k?'on':''}" data-a="rf" data-v="${k}">${n}</button>`).join('')}</div>
  <div class="card" style="padding:2px 12px">${list.length?list.join(''):'<div style="padding:30px 0;text-align:center" class="mut">Nothing here yet.</div>'}</div>
  ${mine.length?`<div class="sec">My Information Requests</div><div class="card" style="padding:2px 12px">${mine.map(reqRow).join('')}</div>`:''}`;
}
const KIND={project:'',survey:'📋 ',jobs:'💼 ',farm:'🌱 ',issue:'⚠️ '};
function repRow(r){const p=PJ[r.pj],v=D.verif[r.id],st=RSTAT.find(x=>x[0]===r.st);
  return `<button class="list-item" data-a="open" data-v="rep:${r.id}"><div class="av">${r.photos?.[0]?`<img src="${r.photos[0]}" alt="">`:initials(r.by)}</div><div class="grow"><div class="row"><span class="t1 grow">${KIND[r.k]||''}${esc(r.t)}</span><span class="xs mut">${ago(r.ts)}</span></div><div class="t2">${esc(p?p.n:r.village||subName(r.sub))} · ${esc(r.by)}</div>
  <div class="row" style="gap:4px;margin-top:3px">${r.sample?'<span class="chip c-demo">sample</span>':'<span class="chip c-blue">live</span>'}${st?`<span class="chip ${['idle','stalled'].includes(r.st)?'c-bad':r.st==='delayed'?'c-warn':'c-ok'}">${esc(st[1].split(' (')[0])}</span>`:''}${v?`<span class="chip ${v==='ok'?'c-ok':'c-bad'}">${v==='ok'?'✓ verified':'⚑ flagged'}</span>`:''}</div></div></button>`}
function actRes(a){return D.followups[a.id]||a.res||null}
function actRow(a){const lbl=ACTIONS.find(x=>x[0]===a.a)?.[1]||(a.a==='adopt'?'Copied an innovation':'Action');const resp=a.resp||D.recResp[a.id];const r=actRes(a);return `<button class="list-item" data-a="open" data-v="act:${a.id}"><div class="av" style="background:var(--y-bg);color:var(--warn-ink)">✊🏾</div><div class="grow"><div class="row"><span class="t1 grow">${esc(a.t)}</span><span class="xs mut">${ago(a.ts)}</span></div><div class="t2">${lbl} · ${esc(a.by)}</div><div class="row" style="gap:4px;margin-top:3px">${a.sample?'<span class="chip c-demo">sample</span>':'<span class="chip c-blue">live</span>'}${a.ind?`<span class="chip c-blue">${a.ind}</span>`:''}${r?`<span class="chip ${r.v==='Yes'?'c-ok':r.v==='No'?'c-bad':'c-warn'}">result: ${r.n??''} of ${a.expectN||'?'}</span>`:a.expect?'<span class="chip">awaiting result</span>':''}${resp?`<span class="chip c-ok">${esc(resp)}</span>`:''}</div></div></button>`}
function reqRow(q){const st=reqStatus(q);return `<div class="list-item"><div class="av" style="background:var(--info-bg);color:var(--blue)">📨</div><div class="grow"><div class="t1">${esc(q.what)}</div><div class="t2">${esc(q.who)} · ${esc(q.how)}${q.date?' · '+esc(q.date):''}</div></div><span class="chip ${st[1]}">${st[0]}</span></div>`}
function reqStatus(q){if(D.reqAns[q.id])return['Answered','c-ok'];return (Date.now()-q.ts)/1000<30?['Sent','c-warn']:['Acknowledged (simulated)','c-blue']}

// ---------- FIXED-PATTERN BLOCKS ----------
const pat=(t)=>`<div class="pat">${t}</div>`;
const doneBlock=(filter)=>{const a=allActions(D).filter(filter.a||(()=>false)),r=allReports(D).filter(filter.r||(()=>false));const items=[...a.map(x=>({...x,_a:1})),...r].sort((x,y)=>y.ts-x.ts);
  return `${pat('4 · What\'s Been Done')}<div class="card" style="padding:2px 12px">${items.length?items.map(x=>x._a?actRow(x):repRow(x)).join(''):'<p class="sm mut">Nothing logged yet. Be the first.</p>'}</div>`};
const bulletCard=arr=>`<div class="card">${arr.map(x=>`<div class="bul">${x}</div>`).join('')}</div>`;
const doButtons=arr=>`<div class="card"><div class="btns">${arr.map(([lbl,a,v,cls])=>`<button class="btn sm ${cls||'ghost'}" data-a="${a}" data-v="${esc(v)}">${lbl}</button>`).join('')}</div></div>`;

// ---------- SHEETS ----------
function sheetHTML(key){
  const i=key.indexOf(':'),k=i<0?key:key.slice(0,i),id=i<0?'':key.slice(i+1);let t='',b='',act='';
  if(k==='atms'){const a=ATMS[id];t=`${id} · ${a.n}`;b=atmsSheet(id)}
  else if(k==='chain'){const c=CHAINS[id];t=c.n;
    b=`<div class="card" style="border-top:4px solid ${ATMS.A.c}"><div class="xs mut">AGRO-INDUSTRIALISATION BEGINS AT THE FARM</div><div class="sm" style="margin-top:4px"><b>Where:</b> ${esc(c.where)}</div></div>
    ${pat('1 · What Mukono Has')}<div class="card">${c.stages.map(([s,d])=>`<div class="stage"><b>${s}</b><span class="sm">${esc(d)}</span></div>`).join('')}<div class="src">${esc(c.src)}</div></div>
    ${pat('2 · What\'s Missing')}${bulletCard(c.missing.map(esc))}
    ${pat('3 · What You Can Do')}${doButtons([['🌱 Farm Visit','newReport','farm:'+id,'y'],['💧 Irrigation Costs','open','irr'],['👥 Convene Farmers','newReport','action:meeting:chain:'+id],['📨 Ask for Extension Visit','reqInfo',`Extension visit for ${c.n} farmers|District Agricultural Officer`]])}
    ${doneBlock({a:x=>x.chain===id,r:x=>x.chain===id})}`}
  else if(k==='site'){const s=SITES.find(x=>x.id===id);t=s.n;
    b=`<div class="card" style="border-top:4px solid ${ATMS.T.c}"><div class="sm">${subName(s.sub)} · ${SUB[s.sub].co}</div><div class="xs mut" style="margin-top:4px">Tenfold growth builds on the tourism assets we already have.</div></div>
    ${pat('1 · What Mukono Has')}${bulletCard(s.has.map(esc))}${pat('2 · What\'s Missing')}${bulletCard(s.missing.map(esc))}<div class="src" style="margin:-4px 4px 0">${esc(s.src)}</div>
    ${pat('3 · What You Can Do')}${doButtons([['👥 Convene Site Meeting','newReport','action:meeting:site:'+id,'y'],['📍 Site Visit','newReport','action:site:site:'+id],['🧹 Clean-up / Restoration','newReport','action:cleanup:site:'+id],['📨 Ask the Tourism Officer','reqInfo',`Visitor numbers and plans for ${s.n}|District Tourism Officer`]])}
    ${doneBlock({a:x=>x.site===id})}`}
  else if(k==='namanve'){t='Namanve Industrial Park';
    const cats=[...new Set(NAMANVE.firms.map(f=>f[0]))];
    b=`<div class="card hero"><div class="xs" style="font-weight:700">KAMPALA INDUSTRIAL & BUSINESS PARK, NAMANVE</div><div class="stat">${NAMANVE.facts.map(([v,l])=>`<div><b>${v}</b><span class="xs">${l}</span></div>`).join('')}</div><div class="src">${NAMANVE.src}</div></div>
    ${pat('1 · What Mukono Has')}${cats.map(c=>`<div class="card" style="padding:4px 12px"><div class="xs mut" style="font-weight:800;padding-top:8px">${c.toUpperCase()}</div>${NAMANVE.firms.filter(f=>f[0]===c).map(f=>`<div class="list-item"><div class="av soft">🏭</div><div class="grow"><div class="t1">${esc(f[1])}</div><div class="t2 wrap">${esc(f[2])}</div></div>${f[3]?`<span class="chip c-real">${esc(f[3])}</span>`:'<span class="chip c-warn">unconfirmed</span>'}</div>`).join('')}</div>`).join('')}
    <div class="card sm">Namataba industrial area (Namataba TC): <span class="zero">0 firms recorded yet.</span></div>
    ${pat('2 · What\'s Missing')}${bulletCard([...NAMANVE.issues,'Jobs per factory are not published. Leaders can log local hires here.'].map(esc))}
    ${pat('3 · What You Can Do')}${doButtons([['💼 Log Local Jobs','newReport','jobs','y'],['⚠️ Report an Issue','newReport','issue'],['🏭 Add a Missing Firm','newReport','action:site:m:namanve'],['📨 Ask UIA / Commercial Officer','reqInfo','Factories and jobs in Namanve by category|District Commercial Officer']])}
    ${doneBlock({a:x=>x.atms==='M',r:x=>x.k==='jobs'||(x.k==='issue'&&x.sub==='goma')})}`}
  else if(k==='prog'){const p=PROG[id];t=p.n;const pj=PROJECTS.filter(x=>x.prog===id);
    b=`<div class="card"><div class="xs mut">${p.c}${p.atms?' · drives '+ATMS[p.atms].n:''}</div></div>
    ${pat('1 · What Mukono Has')}<div class="card">${pj.map(projRow).join('')||'<p class="sm zero" style="margin:0">0 projects recorded for this programme in Mukono.</p>'}</div>
    ${pat('2 · What\'s Missing')}${bulletCard(pj.filter(x=>['delayed','stalled','idle'].includes(x.status)).map(x=>esc(x.n)+' · '+ST[x.status][0]).concat(pj.length?[]:['No data loaded yet: ask the district what is planned.']).slice(0,5).concat(pj.length&&!pj.some(x=>['delayed','stalled','idle'].includes(x.status))?['No problems reported yet: confirm on the ground.']:[]))}
    ${pat('3 · What You Can Do')}${doButtons([['📷 Report','newReport','project','y'],['⚠️ Community Issue','newReport','issue'],['✊🏾 Log an Action','newReport','action'],['📨 Request Information','reqInfo',`Planned activities under ${p.n}|District Planner`]])}
    ${doneBlock({a:x=>PROG[x.prog]?.id===id||PJ[x.pj]?.prog===id,r:x=>progOf(x)===id})}`}
  else if(k==='proj'){const p=PJ[id],s=ST[p.status],reps=allReports(D).filter(r=>r.pj===id);t=p.n;const oc=reps.flatMap(r=>r.oc||[]);
    const seenRoles=new Set(reps.map(r=>r.role)).size,recs=allActions(D).filter(a=>(a.a==='jobinfo'||a.a==='recommend')&&a.pj===id);
    const hired=recs.reduce((a,r)=>a+(parseInt(r.resp||D.recResp[r.id])||0),0)+reps.filter(r=>r.k==='jobs'&&r.pj===id).reduce((a,r)=>a+(+r.jobs||0),0);
    b=`<div class="card"><div class="row" style="margin-bottom:8px;gap:6px"><span class="chip ${s[1]}">${s[0]}</span>${tagSrc(p.src)}</div>
     <dl class="kv"><dt>Programme</dt><dd>${PROG[p.prog].n}</dd><dt>Location</dt><dd>${p.sub==='district'?'Several locations':SUB[p.sub].n+', '+SUB[p.sub].co}</dd><dt>Implementer</dt><dd>${esc(p.impl)}</dd><dt>Funding</dt><dd>${esc(p.fund)}</dd>${p.recv?`<dt>Received</dt><dd>UGX ${(p.recv/1000).toFixed(2)}bn</dd>`:''}<dt>Paid so far</dt><dd>${p.paid?'UGX '+(p.paid/1000).toFixed(2)+'bn':p.paid===0?'UGX 0':'<span class="mut">not stated</span>'}</dd></dl>
     ${p.note?`<p class="xs mut" style="margin:8px 0 0">${esc(p.note)}</p>`:''}${p.src==='real'?`<div class="src">${QPR.src}</div>`:''}</div>
    <div class="card"><div class="row"><b class="sm grow">On-the-ground confirmation</b>${bars(Math.min(4,seenRoles))}</div><p class="xs mut" style="margin:4px 0 0">${reps.length} field report${reps.length===1?'':'s'} from ${seenRoles} kind${seenRoles===1?'':'s'} of leader. Payment records arrive months later, so field reports show whether money is turning into work now.</p></div>
    ${p.casual?`<div class="sec">Local Jobs on This Project</div><div class="card"><div class="stat"><div><b>~${p.casual}</b><span class="xs mut">casual workers at peak (demo estimate)</span></div><div><b>${recs.length}</b><span class="xs mut">times job information shared</span></div><div><b>${hired}</b><span class="xs mut">local hires reported</span></div></div>
     <p class="sm" style="margin:8px 0 0">Leaders share what the work is and where to apply. People apply themselves, at the firm's site office.</p><button class="btn y sm" style="margin-top:10px" data-a="newReport" data-v="jobinfo:${id}">📣 Share Job Information</button><div class="src">${LOCAL_RULE} Estimate to be replaced with the contractor's labour plan.</div></div>`:''}
    ${p.outcome?`<div class="sec">Outcomes, Not Just Outputs</div><div class="card">${OUTCOMES.map((o,i)=>{const n=oc.filter(x=>x===i).length;return `<div class="row sm" style="padding:3px 0"><span>${n?(i===5?'⚠️':'✅'):'▫️'}</span><span class="grow ${n?'':'zero'}">${o}</span><b>${n}</b></div>`}).join('')}</div>`:''}
    <div class="sec">Report History (${reps.length})</div><div class="card">${reps.length?`<div class="timeline">${reps.map(r=>`<div class="ev"><div class="sm"><b>${esc(r.t)}</b></div><div class="xs mut">${esc(r.by)} · ${ago(r.ts)}</div><div class="sm">${esc(r.d||'')}</div></div>`).join('')}</div>`:'<p class="sm mut" style="margin:0">No field reports yet.</p>'}</div>
    <button class="btn y" data-a="newReport" data-v="project:${id}">📷 Report on This Project</button>
    <button class="btn ghost" data-a="reqInfo" data-v="Status, contract & payments: ${esc(p.n)}|${p.impl.includes('Roads')?'District Engineer':p.impl.includes('Health')?'District Health Officer':p.impl.includes('Education')?'District Education Officer':'District Planner'}">📨 Request Information</button>`}
  else if(k==='rep'){const r=allReports(D).find(x=>x.id===id);if(!r)return '';const p=PJ[r.pj];t='Report';const v=D.verif[r.id],st=RSTAT.find(x=>x[0]===r.st);
    b=`<div class="card"><div class="row" style="gap:4px;margin-bottom:6px;flex-wrap:wrap">${r.sample?'<span class="chip c-demo">sample</span>':'<span class="chip c-blue">live</span>'}${st?`<span class="chip">${esc(st[1])}</span>`:''}${v?`<span class="chip ${v==='ok'?'c-ok':'c-bad'}">${v==='ok'?'✓ verified':'⚑ flagged'}</span>`:'<span class="chip c-warn">awaiting verification</span>'}</div>
     <h3>${esc(r.t)}</h3><div class="xs mut">${esc(r.by)} · ${new Date(r.ts).toLocaleString()}</div>${r.d?`<p class="sm">${esc(r.d)}</p>`:''}
     ${r.k==='survey'?`<table class="tbl">${[['Households','hh'],['Keeping cattle','cattle'],['Milking','milking'],['Selling milk','selling'],['Growing coffee','coffee'],['In Emyooga','emyooga'],['In YLP','ylp'],['In UWEP','uwep'],['Regular cash income','money']].map(([l,k2])=>`<tr><td>${l}</td><td>${r.sv[k2]??0}</td></tr>`).join('')}</table>`:''}
     ${r.k==='farm'?`<table class="tbl"><tr><td>Crop</td><td>${esc(CHAINS[r.chain]?.n||'')}</td></tr><tr><td>Size</td><td>${r.fv.acres} acre(s)</td></tr><tr><td>Trees</td><td>${r.fv.trees}</td></tr><tr><td>Dead or drought-stressed</td><td>${r.fv.dead} (${pct(r.fv.dead,r.fv.trees)}%)</td></tr><tr><td>Water source</td><td>${esc(r.fv.water)}</td></tr></table>`:''}
     ${r.k==='jobs'?`<div style="font-size:24px;font-weight:900">${r.jobs} local jobs</div>`:''}
     ${r.photos?.length?`<div class="photos">${r.photos.map(x=>`<img src="${x}" alt="report photo">`).join('')}</div>`:''}${typeof photoMetaList==='function'?photoMetaList(r):''}
     <dl class="kv" style="margin-top:10px">${p?`<dt>Project</dt><dd><a href="#" data-a="open" data-v="proj:${p.id}">${esc(p.n)}</a></dd>`:''}${progOf(r)?`<dt>Programme</dt><dd>${PROG[progOf(r)].n}</dd>`:''}<dt>Location</dt><dd>${esc(r.village?r.village+', ':'')}${esc(subName(r.sub))}${r.gps?' · '+r.gps:''}</dd></dl></div>
    ${(r.oc||[]).length?`<div class="card">${r.oc.map(x=>`<div class="sm" style="padding:3px 0">${x===5?'⚠️':'✅'} ${OUTCOMES[x]}</div>`).join('')}</div>`:''}
    ${r.k==='farm'?`<button class="btn ghost" data-a="open" data-v="irr">💧 Compare Irrigation Costs for This Farm</button>`:''}
    ${canVerify()?`<div class="btns" style="margin-top:8px"><button class="btn" data-a="verify" data-v="${r.id}:ok">✓ Verify</button><button class="btn red" data-a="verify" data-v="${r.id}:flag">⚑ Flag</button></div><p class="xs mut">Verify only with a second source: your own visit, the responsible office, or photos.</p>`:''}`}
  else if(k==='act'){const a=allActions(D).find(x=>x.id===id);if(!a)return '';t='Action';const resp=a.resp||D.recResp[a.id];
    b=`<div class="card"><div class="row" style="gap:4px;margin-bottom:6px">${a.sample?'<span class="chip c-demo">sample</span>':'<span class="chip c-blue">live</span>'}<span class="chip">${ACTIONS.find(x=>x[0]===a.a)?.[1]||''}</span></div><h3>${esc(a.t)}</h3><div class="xs mut">${esc(a.by)} · ${new Date(a.ts).toLocaleString()}</div><p class="sm">${esc(a.d||'')}</p>
     <dl class="kv">${a.n?`<dt>People involved</dt><dd>${a.n}</dd>`:''}${a.pj?`<dt>Project</dt><dd>${esc(PJ[a.pj].n)}</dd>`:''}${a.chain?`<dt>Value chain</dt><dd>${esc(CHAINS[a.chain].n)}</dd>`:''}${a.site?`<dt>Site</dt><dd>${esc(SITES.find(s=>s.id===a.site)?.n||a.site)}</dd>`:''}${a.a==='recommend'?`<dt>Contractor response</dt><dd>${esc(resp||'Awaiting response')}</dd>`:''}${a.ind?`<dt>Goal</dt><dd>${esc(IND[a.ind]?.n)}</dd><dt>Expected</dt><dd>${esc(a.expect||'')}${a.expectN?' ('+a.expectN+')':''}</dd><dt>Result</dt><dd>${actRes(a)?`${esc(actRes(a).v)} · ${actRes(a).n??''} achieved${actRes(a).note?' · '+esc(actRes(a).note):''}`:'<span class="mut">Not yet checked</span>'}</dd>`:''}</dl>
     ${a.photos?.length?`<div class="photos" style="margin-top:8px">${a.photos.map(x=>`<img src="${x}" alt="">`).join('')}</div>`:''}</div>${a.uk===uKey()&&a.expect&&!actRes(a)?`<button class="btn y" data-a="open" data-v="fup:${a.id}">⏰ Record the Result</button>`:''}`}
  else if(k==='rev'){const v=allRev(D).find(x=>x.id===id);t='Revenue Check-in';const c=confidence(v.confs,v.official);
    b=`<div class="card"><div class="xs mut">${esc(v.wk)}</div><h3>${esc(subName(v.unit))} · ${esc(v.src)}</h3><div class="row">${bars(c[2])}<span class="chip ${c[1]}">${c[0]}</span>${v.sample?'<span class="chip c-demo">demo</span>':''}</div>
     <table class="tbl" style="margin-top:10px"><tr><th>Source</th><th>Amount (UGX m)</th></tr>${v.confs.map(x=>`<tr><td>${esc(x.by)}</td><td>${x.amt?.toFixed(2)}</td></tr>`).join('')}${v.official!=null?`<tr><td><b>Official record (IRAS / quarterly report)</b></td><td><b>${v.official.toFixed(2)}</b></td></tr>`:''}</table>
     <p class="xs mut">Weekly figures don't replace IRAS or the quarterly report. They are matched to those records when they come out.</p></div>
    <div class="card"><b class="sm">Do you know this figure?</b><label class="f">Amount you saw or were told (UGX millions)</label><input class="in" id="camt" type="number" step="0.01" inputmode="decimal"><button class="btn" style="margin-top:10px" data-a="confirmRev" data-v="${v.id}">Add My Confirmation</button></div>
    <button class="btn ghost" data-a="reqInfo" data-v="Official weekly figure: ${esc(v.src)} (${esc(subName(v.unit))})|${['central','goma'].includes(v.unit)?'Town Clerk':'Senior Assistant Secretary'}">📨 Request the Official Figure</button>`}
  else if(k==='sal'){const w=allSal(D).find(x=>x.id===id);t='Salary & Attendance';const c=salConf(w.confs);
    b=`<div class="card"><h3>${esc(w.fac)}</h3><div class="sm mut">${esc(w.q)} · ${subName(w.sub)}</div><div class="row" style="margin-top:6px">${bars(c[2])}<span class="chip ${c[1]}">${c[0]}</span>${w.sample?'<span class="chip c-demo">demo</span>':''}</div>
     ${w.confs.map(x=>`<div class="bul">${x.ok?'✅':'⚠️'} <b>${esc(x.by)}</b>${x.note?' · '+esc(x.note):''}</div>`).join('')}</div>
    <div class="btns"><button class="btn" data-a="confirmSal" data-v="${w.id}:1">✅ All Fine</button><button class="btn red" data-a="confirmSal" data-v="${w.id}:0">⚠️ Problem</button></div>`}
  else if(k==='calc'){t='Mukono Contribution Formula';const c=S.calc,ps=MUK.pop/NAT.pop*100;
    b=`<div class="card"><b>How the District Target Is Worked Out</b><p class="sm" style="font-family:ui-monospace,monospace;background:var(--n-50);padding:10px;border-radius:8px">Mukono share = (Wp × population share + We × economic activity share + Wl × land & farm potential share) ÷ (Wp + We + Wl)<br><br>Mukono target = national target × Mukono share</p>
     <table class="tbl"><tr><th>Input</th><th>Value</th><th>Source</th></tr><tr><td>Population share</td><td>${ps.toFixed(2)}%</td><td><span class="chip c-real">REAL</span></td></tr><tr><td>Economic activity share</td><td>${c.es.toFixed(1)}%</td><td><span class="chip c-demo">assumption</span></td></tr><tr><td>Land & farm potential share</td><td>${c.ls.toFixed(1)}%</td><td><span class="chip c-demo">assumption</span></td></tr></table>
     <p class="xs mut">Population: ${MUK.popSrc} (${MUK.pop.toLocaleString()} of ${NAT.pop.toLocaleString()}). The two assumptions get replaced by UBOS business and agriculture data plus LC1 village surveys.</p></div>
    <div class="card">${[['wp','Weight: population',0,100,1],['we','Weight: economic activity',0,100,1],['wl','Weight: land & farm potential',0,100,1],['es','Economic activity share (%)',.5,8,.1],['ls','Land & farm potential share (%)',.2,4,.1]].map(([k2,l,mi,ma,st])=>`<label class="f">${l}: <b id="v_${k2}">${c[k2]}</b></label><input type="range" min="${mi}" max="${ma}" step="${st}" value="${c[k2]}" data-a="calcIn" data-k="${k2}">`).join('')}</div>
    <div class="card hero" id="calcOut">${calcOut()}</div>`}
  else if(k==='irr'){t='Irrigation Cost Comparison';b=irrHTML()}
  else if(k==='jobs'){t='Jobs & Skills';const logged=allReports(D).filter(r=>r.k==='jobs');
    b=`<div class="card"><div class="stat"><div><b>${(NAT.jobs/1000).toFixed(0)}k</b><span class="xs mut">jobs a year (national)</span></div><div><b>${jobsMukono().toLocaleString()}</b><span class="xs mut">jobs a year (Mukono share)</span></div><div><b>${logged.reduce((a,r)=>a+(+r.jobs||0),0)}</b><span class="xs mut">local jobs logged</span></div></div><div class="src">${NAT.jobsSrc}. LC3s and the LC5 log jobs; CIMIC and OWC corroborate.</div>
     ${!isLow()?'<button class="btn y sm" style="margin-top:10px" data-a="newReport" data-v="jobs">＋ Log Jobs Created</button>':''}</div>
    <div class="sec">Where to Get Skills (REAL)</div><div class="card" style="padding:2px 12px">${INSTITUTES.map(([n,d])=>`<div class="list-item"><div class="av" style="background:var(--info-bg);color:var(--blue)">🎓</div><div class="grow"><div class="t1">${n}</div><div class="t2 wrap">${d}</div></div></div>`).join('')}</div>
    <div class="src">Ministry of Education; Directorate of Industrial Training registers; Mukono DLG.</div>
    <div class="sec">Projects Needing Casual Workers</div><div class="card">${PROJECTS.filter(p=>p.casual&&inScope(p.sub)).map(projRow).join('')||'<p class="sm mut">None in your area.</p>'}</div>`}
  else if(k==='alerts'){t='Alerts';const fired=ALERTS.filter(a=>V.fired.includes(a.id));
    b=`${dirCard()}<div class="sec">Activity Alerts</div><div class="card" style="padding:2px 12px">${fired.length?fired.map(a=>`<button class="list-item" data-a="alertGo" data-v="${a.id}"><div class="av" style="background:var(--y);color:#000">🔔</div><div class="grow"><div class="t1">${a.t}</div><div class="t2 wrap">${a.b}</div></div></button>`).join(''):'<p class="mut sm">No alerts yet. They arrive while you use the app.</p>'}</div>`;S.readAlerts=fired.map(a=>a.id);save()}
  else if(k==='contacts'){t='Contacts & Escalation';
    b=`<div class="card sm" style="background:var(--y-bg)">Names are real where the office holder is confirmed, otherwise placeholders. Phone numbers load from the approved directory in the full product.</div>
    <div class="sec">Members of Parliament</div><div class="card" style="padding:2px 12px">${MPS.map(m=>contactRow(m.n,m.seat)).join('')}</div>
    <div class="sec">District Leadership & Technical Staff</div><div class="card" style="padding:2px 12px">${contactRow(LC5.n,'LC5 Chairperson'+(LC5.ph?' · placeholder':''))}${contactRow(RDC.n,'Resident District Commissioner'+(RDC.ph?' · placeholder':''))}${TECH.map(x=>contactRow(x.n,x.role+' · '+x.dept+(x.real?'':' · placeholder'))).join('')}</div>
    <div class="sec">Sub-county / Town Council Chairpersons</div><div class="card" style="padding:2px 12px">${SUBS.map(s=>contactRow(s.chair,'LC3 · '+s.n+(s.chairReal?'':' · placeholder'))).join('')}</div>`}
  else if(k==='library'){t='Information Library';
    b=`<div class="card" style="text-align:center"><img src="${LOGO}" alt="NICE-UG logo" style="width:120px"></div><div class="card" style="padding:2px 12px">${[['NDP IV (FY2025/26–FY2029/30)','National Planning Authority','https://ncs.go.ug/files/NATIONAL%20DEVELOPMENT%20PLAN%20IV.pdf'],['Tenfold Growth Strategy (Jun 2025)','MoFPED','https://create.finance.go.ug/sites/default/files/2025-06/TENFOLD%20GROWTH%20STRATEGY.pdf'],['Mukono Q4 FY2025/26 Performance Report','Mukono DLG · Vote 899','https://mukono.go.ug/uploads/publications/6713411764409.pdf'],['Mukono Q3 FY2025/26 Performance Report','Mukono DLG · Vote 899','https://mukono.go.ug/uploads/publications/7316581314736.pdf'],['Mukono Municipal Council Budget FY2026/27','MoFPED budget portal · Vote 724','https://budget.finance.go.ug/sites/default/files/Indivisual%20LG%20Budgets/Mukono%20Mc_15.pdf'],['Robusta Coffee Handbook','UCDA','https://www.ugandacoffee.go.ug/file-download/download/public/42'],['Micro-scale Irrigation (UgIFT) Farmers Brochure','MAAIF','https://www.agriculture.go.ug/wp-content/uploads/2020/11/UgIFT-%E2%80%93-Micro-scale-Irrigation-Program-%E2%80%93-Farmers-Brochure-Part-1-Aug2020.pdf']].map(([n,s,u])=>`<a class="list-item" href="${u}" target="_blank" rel="noopener" style="color:inherit;text-decoration:none"><div class="av" style="background:var(--info-bg);color:var(--blue)">📄</div><div class="grow"><div class="t1">${n}</div><div class="t2">${s}</div></div><span>⬇︎</span></a>`).join('')}</div>`}
  else if(k==='duty'){t='Duty Log';const mine=D.dutyLog.filter(l=>l.uk===uKey());
    b=`<div class="card"><div class="row"><div class="grow"><b>On-duty Location</b><div class="xs mut">Off by default. Only while on official duty.</div></div><button class="switch ${D.onDuty[uKey()]?'on':''}" data-a="duty"><i></i></button></div></div>
    <div class="card">${mine.length?`<div class="timeline">${mine.slice().reverse().map(l=>`<div class="ev"><div class="sm"><b>${esc(l.t)}</b></div><div class="xs mut">${new Date(l.ts).toLocaleTimeString()} · ${esc(l.src)}</div>${l.pj?`<button class="sm" style="color:var(--g);font-weight:700;padding:4px 0" data-a="newReport" data-v="project:${l.pj}">＋ Add report for this visit</button>`:''}</div>`).join('')}</div>`:'<p class="sm mut" style="margin:0">No visits logged yet.</p>'}</div>`}
  else if(k==='me'){t='My Account';const myR=allReports(D).filter(r=>r.uk===uKey()).length,myA=D.actions.filter(a=>a.uk===uKey()).length;
    b=`<div class="card"><div class="row"><div class="av" style="width:56px;height:56px;flex-basis:56px">${initials(S.user.name)}</div><div class="grow"><b>${esc(S.user.name)}</b><div class="sm mut">${esc(S.user.title)}</div><div class="sm mut">${esc(S.user.area)}</div></div>${scoreHTML(S.user.name)}</div>
     <div class="stat"><div><b>${myR}</b><span class="xs mut">reports</span></div><div><b>${myA}</b><span class="xs mut">actions</span></div><div><b>${D.reqs.filter(q=>q.uk===uKey()).length}</b><span class="xs mut">requests</span></div></div></div>
    <div class="sec">My Commitments · ${SEASON}</div>${commitCard()}
    <div class="card"><div class="row"><div class="grow"><b>On-duty Location</b><div class="xs mut">Logs site visits even if you forget to take photos.</div></div><button class="switch ${D.onDuty[uKey()]?'on':''}" data-a="duty"><i></i></button></div></div>
    <div class="card" style="padding:2px 12px">${[['contacts','📇','Contacts & Escalation'],['library','📚','Information Library'],['duty','📍','Duty Log'],['jobs','💼','Jobs & Skills']].map(([v,i2,n])=>`<button class="list-item" data-a="open" data-v="${v}"><div class="av soft">${i2}</div><div class="grow t1">${n}</div><span class="mut">›</span></button>`).join('')}</div>
    <button class="btn red" data-a="logout">Log Out</button><p class="xs mut" style="text-align:center">Your reports stay in the demo so Mission 86 can review them.</p>
    <img class="nice-lg" src="${LOGO}" alt="NICE-UG logo">`}
  else if(k==='newmenu'){t='What Would You Like to Do?';
    const opts=[['project','📷','Project report','What you saw on site: progress, outputs, outcomes'],['farm','🌱','Farm visit','Coffee, tea, vanilla, cocoa, dairy… condition, water, losses'],['action','✊🏾','Log an action','A meeting you convened, a visit, a follow-up, mobilising a group'],['innov','💡','Record an innovation','Someone solving a local problem in a new way'],['issue','⚠️','Community issue','Drainage, sanitation, waste, broken water point, road damage'],['connect','📶','Phone signal & data check','Network, data prices and smartphones in your village'],['revenue','💰','Weekly revenue','Markets, licences, landing sites, town council collections'],['salary','👩🏾‍⚕️','Salary & attendance','Were staff paid? Are they present?'],['survey','📋','Village survey','Households, cattle, milk, coffee, Emyooga, YLP, UWEP'],['jobs','💼','Jobs created','New local jobs you can vouch for']].filter(o=>!(o[0]==='jobs'&&isLow()));
    b=`<div class="card" style="padding:2px 12px">${opts.map(([v,i2,n,d])=>`<button class="list-item" data-a="newReport" data-v="${v}"><div class="av" style="background:var(--y-bg);font-size:18px">${i2}</div><div class="grow"><div class="t1">${n}</div><div class="t2 wrap">${d}</div></div></button>`).join('')}</div>`}
  else if(k==='req'){t='Request Information';const d=V.req;
    b=`<div class="card"><label class="f">What do you need?</label><input class="in" id="qwhat" value="${esc(d.what)}">
     <label class="f">Who holds it?</label><select class="in" id="qwho">${[d.who,...TECH.map(x=>x.role),'Town Clerk','Senior Assistant Secretary','LC5 Chairperson','Resident District Commissioner',...MPS.map(m=>m.n)].filter((v,i2,a)=>v&&a.indexOf(v)===i2).map(x=>`<option>${esc(x)}</option>`).join('')}</select>
     <label class="f">How?</label><select class="in" id="qhow"><option>Send by phone / WhatsApp</option><option>Phone call</option><option>Visit the office</option><option>Schedule a meeting</option></select>
     <label class="f">Preferred date (visits & meetings)</label><input class="in" id="qdate" type="date">
     <button class="btn y" style="margin-top:14px" data-a="sendReq">Send Request</button><p class="xs mut">Requests are logged, so it's visible who asked, who answered, and how fast.</p></div>`}
  else if(k==='targets'){t='District Targets';
    b=`<div class="card sm">These are Mukono's own 2029/30 targets, shown exactly as published in the district plan, including apparent typos. Each one gets an automatic reality check, and every leader can say whether it is realistic. Questions go to the District Planner and the Mission 86.</div>
    <div class="card" style="padding:4px 12px">${TARGETS.map(tgtRow).join('')}</div><div class="src">${DDP_SRC}</div>`}
  else if(k==='tgt'){const x=TG[id];t='Is This Target Realistic?';const rc=realityCheck(x),ops=targetOpinions(D,id),resp=(D.tqResp||{})[id];
    const tally=OPINIONS.map(o=>[o,ops.filter(z=>z.v===o).length]).filter(z=>z[1]);
    b=`<div class="card"><div class="xs mut">DISTRICT PLAN TARGET · FY2029/30</div><h3>${esc(x.n)}</h3><div class="stat"><div><b>${fmtN(x.b)}</b><span class="xs mut">baseline (${esc(x.u)})</span></div><div><b>${fmtN(x.t)}</b><span class="xs mut">target (${esc(x.u)})</span></div></div>${x.path?`<div class="sm" style="margin-top:8px"><b>Yearly path as published:</b> ${esc(x.path)}</div>`:''}<div class="src">${DDP_SRC}</div></div>
    <div class="card" style="border-left:5px solid ${rc[1]==='c-ok'?'var(--ok)':rc[1]==='c-warn'?'var(--warn)':'var(--bad)'}"><div class="row"><b class="grow sm">Automatic reality check</b><span class="chip ${rc[1]}">${rc[0]}</span></div><p class="sm" style="margin:6px 0 0">${rc[2]}${x.note?' '+esc(x.note):''}</p></div>
    ${resp?`<div class="card" style="background:var(--info-bg)"><b class="sm">Response from the district</b><p class="sm" style="margin:4px 0 0">${esc(resp)}</p></div>`:''}
    <div class="card"><b class="sm">What leaders think (${ops.length})</b>${tally.length?`<div class="row" style="gap:4px;flex-wrap:wrap;margin:6px 0">${tally.map(([o,n])=>`<span class="chip">${o}: ${n}</span>`).join('')}</div>`:''}${ops.map(o=>`<div class="bul"><b>${esc(o.v)}</b> · ${esc(o.by)}${o.sample?' <span class="chip c-demo">sample</span>':''}<div class="xs">${esc(o.reason||'')}</div></div>`).join('')||'<p class="sm mut">No opinions yet.</p>'}</div>
    <div class="card"><b class="sm">Your view</b><label class="f">Is this target realistic?</label><select class="in" id="tqv">${OPINIONS.map(o=>`<option>${o}</option>`).join('')}</select><label class="f">Why? What do you see on the ground?</label><textarea class="in" id="tqr" placeholder="e.g. Katosi landing alone handles more than 3 tonnes a week"></textarea><button class="btn y" style="margin-top:10px" data-a="tqSend" data-v="${id}">Send My View</button></div>
    <button class="btn ghost" data-a="reqInfo" data-v="How the target '${esc(x.n)}' (${fmtN(x.b)} → ${fmtN(x.t)} ${esc(x.u)}) was set|District Planner">📨 Ask the District Planner How It Was Set</button>`}
  else if(k==='engines'){t='Contribution by Engine';const tot=Object.keys(ATMS).reduce((a,L)=>a+engineMuk(L),0);
    b=`<div class="card sm">Each ATMS engine has its own national 2040 target in the Tenfold Growth Strategy. Mukono's share of each depends on where its strengths are, not an even split.</div>
    ${Object.entries(ATMS).map(([L,a])=>{const e=ENGINE[L];return `<div class="card" style="border-left:5px solid ${a.c}"><div class="row"><b class="grow">${L} · ${a.n}</b><b>US$${engineMuk(L).toFixed(2)}bn</b></div><div class="xs mut">${e.targetTxt} × ${e.share}% (${esc(e.basis)})</div>${e.real?'':`<label class="f">Adjust share (%) for ${L}</label><input class="in eshare" type="number" step="0.1" data-k="${L}" value="${e.share}">`}<button class="btn ghost sm" style="margin-top:8px" data-a="open" data-v="atms:${L}">Open ${a.n}</button></div>`}).join('')}
    <div class="card hero"><div class="xs" style="font-weight:700">MUKONO'S ATMS CONTRIBUTION BY 2040</div><div class="big" id="engTot">≈ US$${tot.toFixed(2)}bn a year</div><div class="src">Targets: Tenfold Growth Strategy (MoFPED, Jun 2025). Sector targets measure different things (earnings, exports, GDP contribution), so treat the total as a guide, not a forecast.</div></div>`}
  else if(k==='innovs'){t='Solutions Bank';const q=(V.iq||'').toLowerCase(),f=V.il||'';const list=allInnov(D).filter(x=>(!f||x.link===f)&&(!q||(x.title+x.problem+x.solution).toLowerCase().includes(q)));
    b=`<div class="card sm">Ideas from ordinary people solving local problems, recorded by leaders and checked on the ground. Find what worked elsewhere and copy it.</div>
    <input class="in" id="iq" placeholder="Search e.g. drying, water, fish" value="${esc(V.iq||'')}"><div class="seg" style="margin-top:8px"><button class="${!f?'on':''}" data-a="il" data-v="">All</button>${LINKS.map(l=>`<button class="${f===l?'on':''}" data-a="il" data-v="${esc(l)}">${esc(l)}</button>`).join('')}</div>
    <div class="card" style="padding:2px 12px">${list.map(innovRow).join('')||'<p class="mut sm">Nothing matches yet.</p>'}</div>
    <button class="btn y" data-a="newReport" data-v="innov">💡 Record an Innovation</button>`}
  else if(k==='innov'){const x=allInnov(D).find(y=>y.id===id);if(!x)return '';t='Innovation';const sc=innovScore(x);
    b=`<div class="card"><div class="row" style="gap:6px;flex-wrap:wrap">${x.sample?'<span class="chip c-demo">sample</span>':'<span class="chip c-blue">live</span>'}<span class="chip c-blue">${esc(x.stage)}</span><span class="chip">${esc(x.link)}</span>${x.verif?`<span class="chip ${x.verif.ok?'c-ok':'c-bad'}">${x.verif.ok?'✓ verified on the ground':'⚑ did not work as described'}</span>`:'<span class="chip c-warn">not yet verified</span>'}${sc!=null?`<span class="chip c-ok">score ${sc}/100</span>`:''}</div>
     <h3 style="margin-top:8px">${esc(x.title)}</h3><div class="xs mut">${esc(x.innovator)} · ${esc(x.village?x.village+', ':'')}${subName(x.sub)} · recorded by ${esc(x.by)}</div>
     <dl class="kv" style="margin-top:10px"><dt>Problem</dt><dd>${esc(x.problem)}</dd><dt>Solution</dt><dd>${x.consent?esc(x.solution):'<span class="mut">Summary only. The innovator has not agreed to share details.</span>'}</dd><dt>Cost</dt><dd>${esc(x.cost||'—')}</dd><dt>Copied</dt><dd>${x.adopt.length} time${x.adopt.length===1?'':'s'}</dd>${x.routes.length?`<dt>Sent to</dt><dd>${x.routes.map(esc).join(', ')}</dd>`:''}</dl>
     ${x.photos?.length?`<div class="photos" style="margin-top:8px">${x.photos.map(p=>`<img src="${p}" alt="">`).join('')}</div>`:''}
     <div class="src">The idea belongs to the innovator. Details are shown only with their agreement.</div></div>
    ${canVerify()&&!x.verif?`<div class="btns"><button class="btn" data-a="innovVerif" data-v="${x.id}:1">✓ I Visited: It Works</button><button class="btn red" data-a="innovVerif" data-v="${x.id}:0">⚑ Not as Described</button></div>`:''}
    <button class="btn y" style="margin-top:8px" data-a="innovAdopt" data-v="${x.id}">🔁 We Copied This in Our Area</button>`}
  else if(k==='fup'){const a=allActions(D).find(y=>y.id===id);if(!a)return '';t='Did It Work?';const i=IND[a.ind];
    b=`<div class="card"><div class="xs mut">FOLLOW-UP ON YOUR ACTION</div><h3>${esc(a.t)}</h3><div class="sm"><b>Goal:</b> ${esc(i?.n||'')}</div><div class="sm"><b>You expected:</b> ${esc(a.expect||'')}${a.expectN?` (${a.expectN.toLocaleString()} ${i?.unit||''})`:''}</div></div>
    <div class="card"><label class="f">Did it work?</label><select class="in" id="fv"><option>Yes</option><option>Partly</option><option>No</option></select><label class="f">What was achieved (${esc(i?.unit||'number')})</label><input class="in" id="fn" type="number" inputmode="numeric"><label class="f">What happened / what you learned</label><textarea class="in" id="fnote"></textarea><button class="btn y" style="margin-top:12px" data-a="fupSend" data-v="${a.id}">Save Result</button></div>`}
  else if(k==='commit'){t='My Commitments';const c=myCommit();
    b=`<div class="card sm">Pick up to three things you want to change for people this season, and by how much. Update your progress as you go: Mission 86 sees what was promised and what was done.</div>
    <div class="card"><b class="sm">${SEASON}</b>${[0,1,2].map(i=>{const it=c.items[i]||{};return `<label class="f">Commitment ${i+1}</label><select class="in cind"><option value="">—</option>${INDICATORS.map(x=>`<option value="${x.id}" ${it.ind===x.id?'selected':''}>${x.atms?x.atms+' · ':''}${x.n}</option>`).join('')}</select><div class="row" style="margin-top:6px"><input class="in ctar" type="number" placeholder="Target" value="${it.target||''}"><input class="in cprog" type="number" placeholder="Progress so far" value="${it.progress||''}"></div>`}).join('')}
    <button class="btn y" style="margin-top:12px" data-a="commitSave">Save Commitments</button></div>`}
  else if(k==='dir'){const d=allDirectives(D).find(x=>x.id===id);if(!d)return '';t='Request';S.seenDir=[...new Set([...(S.seenDir||[]),id])];save();
    const rs=dirResponses(D,id),mine=rs.find(r=>r.uk===uKey()),area=rs.filter(r=>scope().includes(r.sub)),lat=latestByLeader(rs);const tot=i2=>lat.reduce((a,r)=>a+(+r.m?.[i2]||0),0);
    b=`<div class="card" style="border-left:5px solid var(--r)"><div class="row" style="gap:6px;flex-wrap:wrap"><span class="chip ${d.priority==='High'?'c-bad':'c-warn'}">${esc(d.priority)} priority</span>${d.sample?'<span class="chip c-demo">sample</span>':'<span class="chip c-blue">live</span>'}${d.due?`<span class="chip">Due ${esc(d.due)}</span>`:''}</div>
     <h3 style="margin-top:8px">${esc(d.title)}</h3><div class="xs mut">From ${esc(d.by)} · ${ago(d.ts)} · to ${d.roles.map(r=>ROLE_NAMES[r]).join(', ')} in ${d.subs==='all'?'all Mukono':d.subs.map(subName).join(', ')}</div><p class="sm">${esc(d.body)}</p>
     ${d.chain?`<button class="btn ghost sm" data-a="open" data-v="chain:${d.chain}">Open the ${esc(CHAINS[d.chain].n)} page</button>`:''}${d.chain==='coffee'?'<button class="btn ghost sm" data-a="open" data-v="irr">💧 Bottle-drip cost calculator</button>':''}</div>
    <div class="card"><b class="sm">Progress so far (all areas)</b><div class="stat">${d.metrics.map((m,i2)=>`<div><b>${tot(i2).toLocaleString()}</b><span class="xs mut">${esc(m)}</span></div>`).join('')}</div><div class="xs mut" style="margin-top:6px">${lat.length} leader${lat.length===1?'':'s'} responded · ${area.length} update${area.length===1?'':'s'} from your area</div></div>
    <div class="card"><b class="sm">${mine?'Update your response':'Your response'}</b>${mine?`<div class="xs mut">Last: ${esc(mine.status)} · ${ago(mine.ts)}</div>`:''}
     <label class="f">Status</label><select class="in" id="dstat">${DSTAT.map(([x])=>`<option ${mine?.status===x?'selected':''}>${x}</option>`).join('')}</select>
     ${d.metrics.map((m,i2)=>`<label class="f">${esc(m)} (in your area, so far)</label><input class="in dm" type="number" inputmode="numeric" min="0" value="${mine?.m?.[i2]||''}">`).join('')}
     <label class="f">Note</label><textarea class="in" id="dnote" placeholder="What you did, who you worked with, what you need"></textarea>
     <button class="btn y" style="margin-top:12px" data-a="dirSend" data-v="${id}">Send Update</button></div>
    ${rs.length?`<div class="sec">Updates</div><div class="card"><div class="timeline">${rs.slice(0,12).map(r=>`<div class="ev"><div class="sm"><b>${esc(r.by)}</b> · <span class="chip ${DSTAT.find(x=>x[0]===r.status)?.[1]||''}">${esc(r.status)}</span></div><div class="xs mut">${subName(r.sub)} · ${ago(r.ts)} · ${d.metrics.map((m,i2)=>(r.m?.[i2]||0)+' '+m.toLowerCase()).join(' · ')}</div>${r.note?`<div class="sm">${esc(r.note)}</div>`:''}</div>`).join('')}</div></div>`:''}`}
  else if(k==='new'){t={innov:'Record an Innovation',project:'Project Report',farm:'Farm Visit',action:'Log an Action',recommend:'Share Job Information',jobinfo:'Share Job Information',issue:'Community Issue',revenue:'Weekly Revenue',salary:'Salary & Attendance',survey:'Village Survey',jobs:'Jobs Created',connect:'Phone Signal & Data Check'}[V.draft.k];b=composerHTML();act=`<button class="ibtn" data-a="submit" style="font-size:13px;font-weight:800;width:auto;padding:0 10px;border-radius:10px;background:var(--y);color:#000">SEND</button>`}
  return `<div class="sheet" data-key="${esc(key)}"><div class="sh-hdr"><button class="ibtn" data-a="back" aria-label="Back">←</button><h2>${esc(t)}</h2>${act}</div><div class="sh-body">${b}</div></div>`;
}
function atmsSheet(L){
  const a=ATMS[L];let has='',missing=[],dos=[],done={};
  if(L==='A'){has=`<div class="card" style="padding:2px 12px">${Object.entries(CHAINS).map(([id,c])=>`<button class="list-item" data-a="open" data-v="chain:${id}"><div class="av soft">${c.ic}</div><div class="grow"><div class="t1">${c.n}</div><div class="t2">${esc(c.where)}</div></div><span class="mut">›</span></button>`).join('')}<button class="list-item" data-a="open" data-v="namanve"><div class="av soft">🏭</div><div class="grow"><div class="t1">Agro-processors in Namanve</div><div class="t2">Coffee, tea, seeds, beverages</div></div><span class="mut">›</span></button></div>`;
    missing=['Drought is killing young coffee trees on farms with no water plan','Post-harvest stores idle at harvest time','Processing of vanilla, cocoa and dairy not yet mapped'];
    dos=[['🌱 Farm Visit','newReport','farm','y'],['💧 Irrigation Costs','open','irr'],['👥 Convene Farmers','newReport','action:meeting'],['📋 Village Survey','newReport','survey']];done={a:x=>x.atms==='A'||!!x.chain,r:x=>x.k==='farm'||x.k==='survey'||atmsOf(x)==='A'}}
  if(L==='T'){has=`<div class="card" style="padding:2px 12px">${SITES.map(s=>`<button class="list-item" data-a="open" data-v="site:${s.id}"><div class="av soft">🏞️</div><div class="grow"><div class="t1">${s.n}</div><div class="t2">${subName(s.sub)}</div></div><span class="mut">›</span></button>`).join('')}</div>`;
    has+=`<div class="card"><b class="sm">On the district's tourism list</b>${TOURISM_LIST.map(x=>`<div class="bul">${x}</div>`).join('')}<div class="src">${DDP}</div></div>`;
    missing=['Visitor numbers are not reported to the district','Existing sites need care before new ones are built','Other potential sites not yet listed'];
    dos=[['👥 Convene Site Meeting','newReport','action:meeting','y'],['🏞️ Suggest a Potential Site','newReport','action:site'],['🧹 Organise a Clean-up','newReport','action:cleanup'],['📨 Ask the Tourism Officer','reqInfo','Tourism sites and visitor numbers in Mukono|District Tourism Officer']];done={a:x=>x.atms==='T'||!!x.site,r:x=>atmsOf(x)==='T'}}
  if(L==='M'){has=`<div class="card" style="padding:2px 12px"><button class="list-item" data-a="open" data-v="namanve"><div class="av soft">🏭</div><div class="grow"><div class="t1">Namanve Industrial Park</div><div class="t2">Agro-processing · steel · manufacturing · ${NAMANVE.facts[1][0]} investors</div></div><span class="mut">›</span></button><div class="list-item"><div class="av soft">🏗️</div><div class="grow"><div class="t1">Namataba industrial area</div><div class="t2 zero">0 firms recorded yet</div></div></div></div>`;
    has+=`<div class="card"><b class="sm">Sand, clay and stone extraction</b>${EXTRACTION.map(x=>`<div class="bul">${x}</div>`).join('')}<div class="src">${DDP}; NEMA</div></div>`;
    missing=NAMANVE.issues.concat(['Local jobs per factory and quarry are not published','Unlicensed sand mining harms the lakeshore']);
    dos=[['💼 Log Local Jobs','newReport','jobs','y'],['⚠️ Report an Issue','newReport','issue'],['📣 Share Job Information','open','jobs'],['📨 Ask for Factory List','reqInfo','Factories and jobs in Namanve by category|District Commercial Officer']];done={a:x=>x.atms==='M',r:x=>x.k==='jobs'||atmsOf(x)==='M'}}
  if(L==='S'){has=`<div class="card" style="padding:2px 12px">${INSTITUTES.slice(0,4).map(([n,d])=>`<div class="list-item"><div class="av" style="background:var(--info-bg);color:var(--blue)">🎓</div><div class="grow"><div class="t1">${n}</div><div class="t2">${d}</div></div></div>`).join('')}<button class="list-item" data-a="open" data-v="jobs"><div class="av soft">＋</div><div class="grow t1">All ${INSTITUTES.length} skilling institutions</div><span class="mut">›</span></button></div>`;
    has+=`<div class="card" style="padding:4px 12px"><div class="row" style="padding-top:8px"><b class="sm grow">Community Innovation Register</b><button class="chip c-blue" data-a="open" data-v="innovs">Solutions bank ›</button></div>${allInnov(D).slice(0,3).map(innovRow).join('')}</div>`;
    missing=['How many local youth are enrolled or placed is not known',"Ordinary people's innovations are not recorded anywhere, so good ideas don't spread",'Connectivity gaps in schools and health centres not mapped'];
    dos=[['💡 Record an Innovation','newReport','innov','y'],['👥 Mobilise Youth for Skilling','newReport','action:mobilise'],['⚠️ Report Connectivity Gap','newReport','issue'],['📚 Solutions Bank','open','innovs']];done={a:x=>x.atms==='S',r:x=>atmsOf(x)==='S'}}
  const e=ENGINE[L];
  return `<div class="card" style="border-top:4px solid ${a.c}"><div class="xs mut">TENFOLD GROWTH ENGINE · ${a.n.toUpperCase()}</div><div class="sm" style="margin-top:4px">Each engine follows the same steps: starting point, what Mukono has, what's missing, what you can do, and what's been done.</div></div>
  ${pat('0 · Starting Point')}<div class="card"><div class="stat">${e.base.map(([v,l])=>`<div><b>${v}</b><span class="xs mut">${l}</span></div>`).join('')}</div>
   <div class="out sm"><b>National 2040 target:</b> ${e.targetTxt}<br><b>Mukono's share:</b> ${e.share}% (${esc(e.basis)}) ≈ <b>US$${engineMuk(L).toFixed(2)}bn a year</b> ${e.real?'<span class="chip c-real">REAL basis</span>':'<span class="chip c-demo">assumption</span>'}</div>
   ${L==='A'?`<details style="margin-top:8px"><summary class="sm" style="font-weight:700;cursor:pointer">What Mukono households live on</summary><table class="tbl">${LIVELI.map(([n,v])=>`<tr><td>${n}</td><td>${v}%</td></tr>`).join('')}</table></details>`:''}
   <div class="src">${esc(e.src)}</div></div>
  ${pat('Indicators You Can Move')}<div class="card" style="padding:4px 12px">${INDICATORS.filter(i=>i.atms===L).map(i=>{const st=indStats(i.id);return `<div class="list-item"><div class="av soft" style="font-size:12px">${i.id}</div><div class="grow"><div class="t1 wrap">${i.n}</div><div class="t2">${st.acts} action${st.acts===1?'':'s'} · ${st.done.toLocaleString()} ${i.unit} achieved · ${st.committed.toLocaleString()} committed</div></div></div>`}).join('')}</div>
  ${pat('1 · What Mukono Has')}${has}${pat('2 · What\'s Missing')}${bulletCard(missing.map(esc))}${pat('3 · What You Can Do')}${doButtons(dos)}${doneBlock(done)}`;
}
function irrHTML(){const r=S.irr,trees=r.acres*r.trees;
  const bottleSetup=trees*(r.bottle+r.inst),weeklyL=trees*r.litres*r.fills,weekly=weeklyL/20*r.jc,kit=r.acres*r.kit,subsidy=Math.min(kit*r.sub/100,7200000*r.acres),farmer=kit-subsidy;
  return `<div class="card sm"><b>Compare a low-cost bottle drip with a drip kit for coffee.</b> Change any number to match local prices.</div>
  <div class="card">${[['acres','Farm size (acres)',.25],['trees','Trees per acre (UCDA Robusta spacing: 450)',1],['bottle','Bottle cost per tree (UGX; 0 if collected)',50],['inst','Labour to set up, per tree (UGX)',50],['litres','Water per tree per refill (litres)',.5],['fills','Refills per week in dry spells',1],['jc','Cost of a 20-litre jerrycan delivered (UGX)',50],['kit','Drip kit, installed, per acre (UGX)',500000],['sub','Government (UgIFT) share of kit cost (%)',5]].map(([k2,l,st])=>`<label class="f">${l}</label><input class="in irr" type="number" step="${st}" data-k="${k2}" value="${r[k2]}">`).join('')}</div>
  <div class="card" id="irrOut"><div class="row"><b class="grow">Bottle drip</b><span class="chip c-ok">low cost</span></div>
   <div class="out"><div class="row sm"><span class="grow">Set-up for ${trees.toLocaleString()} trees</span><b>${ugx(bottleSetup)}</b></div><div class="row sm"><span class="grow">Water per dry-spell week (${Math.round(weeklyL).toLocaleString()} litres)</span><b>${ugx(weekly)}</b></div></div>
   <div class="row" style="margin-top:12px"><b class="grow">Drip kit (pipes, tank, emitters)</b><span class="chip c-blue">engineered</span></div>
   <div class="out"><div class="row sm"><span class="grow">Kit cost</span><b>${ugx(kit)}</b></div><div class="row sm"><span class="grow">Government share (capped at UGX 7.2m/acre)</span><b>− ${ugx(subsidy)}</b></div><div class="row sm"><span class="grow"><b>Farmer pays</b></span><b>${ugx(farmer)}</b></div></div>
   <p class="xs mut" style="margin:10px 0 0">Bottle drip suits young trees and getting through dry spells, but needs regular refilling. A drip kit costs more up front, saves labour, and can be part-funded through UgIFT. Confirm with your Agricultural Officer before investing.</p>
   <div class="src">${IRR.src}</div></div>
  <button class="btn ghost" data-a="reqInfo" data-v="Bottle-drip / drip demonstration for coffee farmers|District Agricultural Officer">📨 Ask for a Demonstration</button>`}
function calcOut(){const sh=share();return `<div class="xs" style="font-weight:700">RESULT</div><div class="big">${sh.toFixed(2)}% of the national economy</div><div class="xs" style="opacity:.85">Estimate, not an official figure</div><div class="stat"><div><b>US$${(NAT.ndp4Target*sh/100).toFixed(1)}bn</b><span class="xs">a year by ${NAT.ndp4Yr}</span></div><div><b>US$${(NAT.tenfold*sh/100).toFixed(1)}bn</b><span class="xs">a year by 2040</span></div><div><b>${jobsMukono().toLocaleString()}</b><span class="xs">jobs a year</span></div></div>`}
function contactRow(n,d){return `<div class="list-item"><div class="av" style="font-size:13px">${initials(n)}</div><div class="grow"><div class="t1">${esc(n)}</div><div class="t2 wrap">${esc(d)}</div></div><button class="ibtn" data-a="reqInfo" data-v="|${esc(n)}" style="color:var(--g)" aria-label="Request">📨</button><button class="ibtn" data-a="toast" data-v="Demo: numbers load from the approved directory" style="color:var(--g)">📞</button></div>`}

// ---------- COMPOSER ----------
function composerHTML(){
  const d=V.draft,ids=scope();
  const loc=`<label class="f">Sub-county or division</label><select class="in" id="rsub">${ids.map(x=>`<option value="${x}" ${x===d.sub?'selected':''}>${SUB[x].n}</option>`).join('')}</select>`;
  const photos=`<label class="f">Photos (${d.photos.length}/6)</label><div class="photos">${d.photos.map((p,i2)=>`<img src="${p}" alt="" data-a="rmPhoto" data-v="${i2}">`).join('')}${d.photos.length<6?`<label class="addph">📷<br>Take photo<input type="file" accept="image/*" capture="environment" hidden data-a="addPhoto" data-src="cam"></label><label class="addph up">🖼️<br>Upload<input type="file" accept="image/*" multiple hidden data-a="addPhoto" data-src="file"></label>`:''}</div>${typeof photoMetaHTML==='function'?photoMetaHTML(d):''}`;
  const vil=`<label class="f">Village</label><input class="in" id="rvil" value="${esc(d.rvil||S.user.village||'')}" list="vl2"><datalist id="vl2">${Object.values(VILLAGES[d.sub]||{}).flat().map(v=>`<option value="${esc(v)}">`).join('')}</datalist>`;
  let x='';
  if(d.k==='project'){const pjs=PROJECTS.filter(p=>inScope(p.sub)||p.id===d.pj);
    x=`<label class="f">Project</label><select class="in" id="rpj" data-a="draftPj"><option value="">General (not a listed project)</option>${pjs.map(p=>`<option value="${p.id}" ${p.id===d.pj?'selected':''}>${esc(p.n)}</option>`).join('')}</select>${d.pj?'':`<label class="f">NDP IV programme</label><select class="in" id="rprog">${PROGS.map(p=>`<option value="${p.id}">${p.n}</option>`).join('')}</select>`}${loc}
    <label class="f">What did you find?</label><select class="in" id="rst">${RSTAT.map(([k2,n])=>`<option value="${k2}">${n}</option>`).join('')}</select>
    <label class="f">Subject</label><input class="in" id="rt" maxlength="80" placeholder="e.g. Culverts installed on 2 km"><label class="f">Details</label><textarea class="in" id="rd" placeholder="What you saw, who you spoke to, what is needed"></textarea>${photos}
    <label class="f">What did you see? (tap all that apply)</label><div class="checks">${OUTCOMES.map((o,i2)=>`<label><input type="checkbox" value="${i2}" class="roc">${o}</label>`).join('')}</div>`}
  else if(d.k==='farm'){x=`<label class="f">Farmer's name (only if they agree)</label><input class="in" id="fname" placeholder="e.g. Nakato Sarah"><label class="f">Farmer's phone (optional)</label><input class="in" id="fphone" inputmode="tel" placeholder="07XX XXX XXX">
    <label class="checks" style="display:block;margin-top:8px"><label><input type="checkbox" id="fconsent">The farmer agrees to have their name and phone recorded</label></label>
    <label class="f">Main crop or animals</label><select class="in" id="rchain">${Object.entries(CHAINS).map(([id,c])=>`<option value="${id}" ${id===d.chain?'selected':''}>${c.n}</option>`).join('')}</select>${loc}${vil}<label class="f">Nearest landmark</label><input class="in" id="floc" placeholder="e.g. behind Kiyunga primary school">
    <label class="f">Farm size (acres)</label><input class="in" id="facres" type="number" step="0.25" inputmode="decimal"><label class="f">How many trees, plants or cows?</label><input class="in" id="ftrees" type="number" inputmode="numeric"><label class="f">How many are dead or dying from drought?</label><input class="in" id="fdead" type="number" inputmode="numeric">
    <label class="f">Water source</label><select class="in" id="fwater"><option>None</option><option>Rain only</option><option>Watering with bottles or buckets</option><option>Drip kit</option><option>Valley tank or pond</option><option>Borehole or tap</option></select>
    <label class="f">Subject</label><input class="in" id="rt" placeholder="e.g. 2-acre coffee farm, young trees drying"><label class="f">What advice did you give?</label><textarea class="in" id="rd"></textarea>${photos}
    <details class="more"><summary>More questions (optional: if there is time, or for a full survey)</summary>
     <label class="f">Variety</label><input class="in" id="fvar" placeholder="e.g. clonal Robusta">
     <label class="f">Age of trees or plants (years)</label><input class="in" id="fage" type="number" inputmode="decimal">
     <label class="f">Inputs used this season</label><select class="in" id="finp"><option>None</option><option>Manure</option><option>Fertiliser</option><option>Pesticide</option><option>Several of these</option></select>
     <label class="f">Who buys the produce?</label><select class="in" id="fbuy"><option>Middlemen at the farm</option><option>Local trader or market</option><option>Cooperative or group</option><option>Processor or exporter</option><option>Not selling yet</option></select>
     <label class="f">Last price received (UGX per kg or litre)</label><input class="in" id="fprice" type="number" inputmode="numeric">
     <label class="f">Group membership</label><select class="in" id="fgrp"><option>None</option><option>Cooperative</option><option>Emyooga SACCO</option><option>Farmer group</option></select>
     <label class="f">Extension visits in the last 6 months</label><input class="in" id="fext" type="number" inputmode="numeric">
     <label class="f">Workers employed (including family)</label><input class="in" id="fwork" type="number" inputmode="numeric">
     <label class="f">Biggest challenge</label><select class="in" id="fchal"><option>Water / dry spells</option><option>Pests and diseases</option><option>Low prices</option><option>Poor seed or seedlings</option><option>No credit</option><option>Theft</option><option>Other</option></select>
     <label class="f">Interested in bottle drip or other irrigation?</label><select class="in" id="fdrip"><option>Yes</option><option>Maybe</option><option>No</option></select></details>`}
  else if(d.k==='action'){x=`<label class="f">What did you do?</label><select class="in" id="aa">${ACTIONS.filter(a=>a[0]!=='recommend'&&a[0]!=='jobinfo').map(([k2,n])=>`<option value="${k2}" ${k2===d.a?'selected':''}>${n}</option>`).join('')}</select>
    <label class="f">What is it about?</label><select class="in" id="alink"><option value="">General (not one place or programme)</option><optgroup label="ATMS">${Object.entries(ATMS).map(([L,a])=>`<option value="atms:${L}" ${d.link==='atms:'+L?'selected':''}>${L} · ${a.n}</option>`).join('')}</optgroup><optgroup label="Value chains">${Object.entries(CHAINS).map(([id,c])=>`<option value="chain:${id}" ${d.link==='chain:'+id?'selected':''}>${c.n}</option>`).join('')}</optgroup><optgroup label="Tourism sites">${SITES.map(s=>`<option value="site:${s.id}" ${d.link==='site:'+s.id?'selected':''}>${s.n}</option>`).join('')}</optgroup><optgroup label="Projects">${PROJECTS.filter(p=>inScope(p.sub)).map(p=>`<option value="pj:${p.id}" ${d.link==='pj:'+p.id?'selected':''}>${esc(p.n)}</option>`).join('')}</optgroup></select>${loc}
    <label class="f">Subject</label><input class="in" id="rt" placeholder="e.g. Met 40 coffee farmers on drought response"><label class="f">What happened, and what was agreed?</label><textarea class="in" id="rd"></textarea><label class="f">About how many people took part?</label><input class="in" id="an" type="number" inputmode="numeric">
    <div class="card" style="margin-top:12px;border-left:5px solid var(--g)"><b class="sm">What should this change for people?</b><label class="f">Pick the closest one</label><select class="in" id="aind"><option value="">Choose one…</option>${INDICATORS.map(x=>`<option value="${x.id}" ${d.aind===x.id?'selected':''}>${x.atms?x.atms+' · ':''}${x.n}</option>`).join('')}</select>
    <label class="f">What do you expect to happen?</label><input class="in" id="aexp" placeholder="e.g. 300 young trees survive the dry spell"><label class="f">About how many people or things? (a rough number)</label><input class="in" id="aexpn" type="number" inputmode="numeric"><label class="f">When should we remind you to check?</label><select class="in" id="afol"><option value="0">Today (demo)</option><option value="14">2 weeks</option><option value="30" selected>1 month</option><option value="90">3 months</option></select></div>${photos}`}
  else if(d.k==='recommend'||d.k==='jobinfo'){const p=PJ[d.pj];x=`<div class="card sm"><b>${esc(p.n)}</b><div class="mut">~${p.casual} casual workers at peak (demo estimate). The firm hires at its site office.</div></div>
    <label class="f">Where did you share it?</label><select class="in" id="rto">${JOBINFO_WHERE.map(w=>`<option>${w}</option>`).join('')}</select>
    <label class="f">About how many people heard it?</label><select class="in" id="rjr">${JOBINFO_REACH.map((w,i)=>`<option value="${i}">${w}</option>`).join('')}</select>
    <label class="f">What did you share?</label><div class="checks">${JOBINFO_WHAT.map((w,i)=>`<label><input type="checkbox" value="${i}" class="rjw">${w}</label>`).join('')}</div>
    <label class="f">Note (optional)</label><input class="in" id="rt" placeholder="e.g. site office at Mpatta trading centre, hiring on Mondays"><p class="xs mut">Leaders inform; they do not recommend or place workers. ${LOCAL_RULE}</p>`}
  else if(d.k==='innov'){x=`<label class="f">Name of the innovation</label><input class="in" id="rt" placeholder="e.g. Bottle drip from recycled bottles"><label class="f">Innovator (name and who they are)</label><input class="in" id="ivn" placeholder="e.g. Ssali Ssali, farmer group leader">${loc}${vil}
    <label class="f">What problem does it solve?</label><textarea class="in" id="ivp"></textarea><label class="f">How does it work?</label><textarea class="in" id="rd"></textarea>
    <label class="f">Stage</label><select class="in" id="ivs">${STAGES.map(x=>`<option>${x}</option>`).join('')}</select><label class="f">Which link does it improve?</label><select class="in" id="ivl">${LINKS.map(x=>`<option>${x}</option>`).join('')}</select>
    <label class="f">ATMS engine</label><select class="in" id="iva">${Object.entries(ATMS).map(([L,a])=>`<option value="${L}" ${L==='S'?'selected':''}>${L} · ${a.n}</option>`).join('')}</select><label class="f">Rough cost</label><input class="in" id="ivc" placeholder="e.g. UGX 200 per tree">${photos}
    <label class="checks" style="display:block;margin-top:10px"><label><input type="checkbox" id="ivok">The innovator agrees to share how it works</label></label><p class="xs mut">Without agreement, only the name and problem are shown. The idea belongs to the innovator.</p>`}
  else if(d.k==='issue'){x=`<label class="f">Issue</label><select class="in" id="ri">${ISSUES.map(([k2,n])=>`<option value="${k2}">${n}</option>`).join('')}</select>${loc}${vil}<label class="f">Subject</label><input class="in" id="rt" placeholder="e.g. Blocked drainage floods Ntawo market"><label class="f">Details</label><textarea class="in" id="rd"></textarea>${photos}`}
  else if(d.k==='revenue'){x=`${loc}<label class="f">Revenue source</label><select class="in" id="rsrc"><option>Market dues</option><option>Business / trading licences</option><option>Fish landing dues</option><option>Produce cess</option><option>Parking & loading</option><option>Local service tax</option><option>Property rates</option><option>Other</option></select>
    <label class="f">Week</label><input class="in" id="rwk" value="Week 51 · 14–20 Dec 2026"><label class="f">Amount collected (UGX millions)</label><input class="in" id="ramt" type="number" step="0.01" inputmode="decimal" placeholder="e.g. 3.25"><label class="f">How do you know?</label><select class="in" id="rhow"><option>Saw the collection records</option><option>Told by the collector / town clerk</option><option>Counted at the market</option></select>
    <p class="xs mut">No receipts needed. A figure gets stronger as other leaders confirm it, and is Confirmed when it matches the official record.</p>`}
  else if(d.k==='salary'){x=`${loc}<label class="f">Facility</label><input class="in" id="rfac" placeholder="e.g. Kojja HC IV, Nagojje P/S"><label class="f">Check</label><select class="in" id="rq"><option>Staff paid this month & present</option><option>Teachers paid & present</option><option>Health workers on duty</option></select><label class="f">What did you find?</label><select class="in" id="rok"><option value="1">All fine</option><option value="0">Problem (unpaid / absent)</option></select><label class="f">Note</label><input class="in" id="rnote" placeholder="e.g. 2 of 9 nurses absent">`}
  else if(d.k==='survey'){x=`${loc}${vil}${[['hh','Households in the village'],['cattle','Households keeping cattle (incl. 1–2 cows)'],['milking','…of which milking'],['selling','…of which selling surplus milk'],['coffee','Households growing coffee'],['emyooga','Members in Emyooga SACCOs'],['ylp','Youth Livelihood Programme beneficiaries'],['uwep','UWEP beneficiaries'],['money','Households with regular cash income']].map(([k2,l])=>`<label class="f">${l}</label><input class="in sv" data-k="${k2}" type="number" inputmode="numeric" min="0">`).join('')}<p class="xs mut">Village totals only. No household names. Individual records stay with the Parish Chief.</p>`}
  else if(d.k==='jobs'){const pjs=PROJECTS.filter(p=>p.casual&&inScope(p.sub));x=`${loc}<label class="f">Employer / project</label><select class="in" id="rjpj"><option value="">Factory / private employer</option>${pjs.map(p=>`<option value="${p.id}" ${p.id===d.pj?'selected':''}>${esc(p.n)}</option>`).join('')}</select><label class="f">Employer name</label><input class="in" id="rt" placeholder="e.g. Factory in Namanve"><label class="f">Local people hired</label><input class="in" id="rjobs" type="number" inputmode="numeric"><label class="f">Evidence</label><textarea class="in" id="rd" placeholder="e.g. saw the HR list, spoke to workers"></textarea>`}
  return x+`<label class="checks" style="display:block;margin-top:10px"><label><input type="checkbox" id="rgps" ${D.onDuty[uKey()]?'checked':''}>Attach my current location</label></label><button class="btn y" style="margin-top:14px" data-a="submit">Send</button>`;
}
const FIELDS=['fname','fphone','floc','fvar','fage','finp','fbuy','fprice','fgrp','fext','fwork','fchal','fdrip','aind','aexp','aexpn','afol','ivn','ivp','ivs','ivl','iva','ivc','rt','rd','rst','rsub','rsrc','rwk','ramt','rfac','rq','rok','rnote','rvil','rjobs','rhow','rprog','rchain','facres','ftrees','fdead','fwater','aa','alink','an','ri','rto','rjpj'];
function keepForm(){const d=V.draft;if(!d)return;FIELDS.forEach(id=>{const e=document.getElementById(id);if(e)d[id]=e.value});d.fconsent=$('#fconsent')?.checked;d.oc=[...document.querySelectorAll('.roc:checked')].map(x=>+x.value);d.sv={};document.querySelectorAll('.sv').forEach(i=>d.sv[i.dataset.k]=+i.value||0);d.consent=$('#rconsent')?.checked;d.ivok=$('#ivok')?.checked;if(d.rsub)d.sub=d.rsub}
function restoreForm(){const d=V.draft;if(!d)return;FIELDS.forEach(id=>{const e=document.getElementById(id);if(e&&d[id]!=null&&id!=='rsub')e.value=d[id]});(d.oc||[]).forEach(v=>{const c=document.querySelector(`.roc[value="${v}"]`);if(c)c.checked=true})}
async function submitReport(){
  keepForm();const d=V.draft,u=S.user,by=byLine(),base={id:'r'+Date.now(),uk:uKey(),by,role:u.role,ts:Date.now(),sub:d.sub,photos:d.photos||[],photoMeta:d.photoMeta||[]};
  if(document.getElementById('rgps')?.checked){const p=await getPos().catch(()=>null);base.gps=p?`${p.lat.toFixed(4)}, ${p.lng.toFixed(4)}`:'location unavailable'}
  const need=(v,m)=>{if(!v){toast(m);return true}return false};
  if(d.k==='project'){if(need((d.rt||'').trim(),'Add a subject'))return;D.reports.unshift({...base,k:'project',pj:d.pj,prog:d.pj?PJ[d.pj].prog:d.rprog,st:d.rst,t:d.rt.trim(),d:(d.rd||'').trim(),oc:d.oc})}
  else if(d.k==='farm'){const tr=+d.ftrees||0;if(need((d.fname||'').trim(),"Enter the farmer's name"))return;if(need(d.fconsent,'Confirm the farmer agreed to be recorded'))return;if(need(tr,'Say how many trees, plants or cows'))return;const fm=(d.fname||'').trim();D.reports.unshift({...base,k:'farm',chain:d.rchain,prog:'agro',village:d.rvil,t:(d.rt||'').trim()||`Farm visit · ${fm} · ${CHAINS[d.rchain].n}`,d:(d.rd||'').trim(),farmer:{name:fm,phone:(d.fphone||'').trim(),loc:(d.floc||'').trim()},fv:{acres:+d.facres||0,trees:tr,dead:+d.fdead||0,water:d.fwater,variety:d.fvar||'',age:+d.fage||0,inputs:d.finp,buyer:d.fbuy,price:+d.fprice||0,group:d.fgrp,ext:+d.fext||0,workers:+d.fwork||0,challenge:d.fchal,drip:d.fdrip}})}
  else if(d.k==='action'){if(need((d.rt||'').trim(),'Add a subject'))return;if(need(d.aind,'Pick what this should change for people'))return;if(need((d.aexp||'').trim(),'Say what you expect to happen'))return;const [lt,lv]=(d.alink||':').split(':');const a={...base,a:d.aa,t:d.rt.trim(),d:(d.rd||'').trim(),n:+d.an||0,ind:d.aind,expect:d.aexp.trim(),expectN:+d.aexpn||0,followAt:Date.now()+(+d.afol||0)*864e5};if(!lt&&IND[d.aind].atms)a.atms=IND[d.aind].atms;if(lt==='atms')a.atms=lv;if(lt==='chain'){a.chain=lv;a.atms='A'}if(lt==='site'){a.site=lv;a.atms='T'}if(lt==='pj'){a.pj=lv;a.prog=PJ[lv].prog;a.atms=PROG[PJ[lv].prog].atms}D.actions.unshift(a)}
  else if(d.k==='recommend'||d.k==='jobinfo'){const what=[...document.querySelectorAll('.rjw:checked')].map(x=>JOBINFO_WHAT[+x.value]);if(need(what.length,'Tick what you shared'))return;const r=JOBINFO_REACH[+($('#rjr')?.value||0)];D.actions.unshift({...base,a:'jobinfo',pj:d.pj,prog:PJ[d.pj].prog,t:`Shared job information on ${PJ[d.pj].n}`,d:`${d.rto} · about ${r} people · ${what.join(', ')}${d.rt?' · '+d.rt:''}`,n:parseInt(r)||0,reach:r,ind:'M1',expect:'People from the area apply at the site office',followAt:Date.now()+30*864e5})}
  else if(d.k==='innov'){if(need((d.rt||'').trim(),'Name the innovation'))return;if(need((d.ivp||'').trim(),'Describe the problem'))return;(D.innov=D.innov||[]).unshift({...base,id:'iv'+Date.now(),title:d.rt.trim(),innovator:(d.ivn||'').trim()||'Not given',village:d.rvil,problem:d.ivp.trim(),solution:(d.rd||'').trim(),stage:d.ivs,link:d.ivl,atms:d.iva,cost:d.ivc,consent:!!d.ivok,routes:[]})}
  else if(d.k==='issue'){if(need((d.rt||'').trim(),'Add a subject'))return;const is=ISSUES.find(x=>x[0]===d.ri);D.reports.unshift({...base,k:'issue',issue:d.ri,prog:is[2],village:d.rvil,t:d.rt.trim(),d:(d.rd||'').trim(),st:'issue'})}
  else if(d.k==='revenue'){const a=parseFloat(d.ramt);if(need(a,'Enter the amount'))return;D.rev.unshift({id:'u'+Date.now(),uk:uKey(),unit:d.sub,src:d.rsrc,wk:d.rwk,confs:[{by,role:u.role,amt:a}],official:null})}
  else if(d.k==='salary'){if(need((d.rfac||'').trim(),'Name the facility'))return;D.sal.unshift({id:'w'+Date.now(),uk:uKey(),fac:d.rfac.trim(),sub:d.sub,q:d.rq,confs:[{by,role:u.role,ok:d.rok==='1',note:d.rnote}]})}
  else if(d.k==='survey'){if(need(d.sv.hh,'Enter the number of households'))return;D.reports.unshift({...base,k:'survey',prog:'agro',village:d.rvil,t:'Village survey · '+(d.rvil||SUB[d.sub].n),sv:d.sv})}
  else if(d.k==='jobs'){const j=parseInt(d.rjobs);if(need(j,'Enter number of jobs'))return;D.reports.unshift({...base,k:'jobs',pj:d.rjpj||'',prog:d.rjpj?PJ[d.rjpj].prog:'manu',t:'Jobs logged · '+(d.rt||SUB[d.sub].n),jobs:j,d:d.rd})}
  save();V.draft=null;closeAll();
  V.tab=tabList().findIndex(t=>t.n===({revenue:'Money',salary:'Money',survey:'ATMS',innov:'ATMS'}[d.k]||'Reports'));V.filter=['action','recommend','jobinfo'].includes(d.k)?'actions':'mine';if(d.k==='innov'){render();setTimeout(()=>openSheet('innovs'),WEB?0:350);toast('Innovation recorded ✓');return}
  render();toast('Sent ✓ verifiers and Mission 86 can see it');
}
function compress(file){return new Promise(res=>{const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(1,800/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.62))};im.onerror=()=>res(null);im.src=fr.result};fr.onerror=()=>res(null);fr.readAsDataURL(file)})}

// ---------- DUTY ----------
function getPos(){return new Promise((res,rej)=>{if(!navigator.geolocation)return rej();navigator.geolocation.getCurrentPosition(p=>res({lat:p.coords.latitude,lng:p.coords.longitude}),rej,{timeout:6000,maximumAge:60000})})}
function nearest(lat,lng){let best=null,bd=1e9;PROJECTS.filter(p=>p.sub!=='district').forEach(p=>{const s=SUB[p.sub],dd=Math.hypot(s.lat-lat,s.lng-lng);if(dd<bd){bd=dd;best=p}});return {p:best,km:bd*111}}
function logDuty(t,src,pj){D.dutyLog.push({uk:uKey(),by:byLine(),t,src,pj,ts:Date.now()});if(D.onDuty[uKey()])D.onDuty[uKey()].last=t;save()}
function startDuty(){D.onDuty[uKey()]={by:byLine(),name:S.user.name,since:Date.now(),last:'Duty started'};logDuty('Duty started','manual');
  if(navigator.geolocation){V.watch=navigator.geolocation.watchPosition(pos=>{V.gps=true;const {p,km}=nearest(pos.coords.latitude,pos.coords.longitude);const last=D.dutyLog.filter(l=>l.uk===uKey()).pop();if(km<3&&last?.pj!==p.id){logDuty('Near '+p.n,'GPS · '+km.toFixed(1)+' km',p.id);toast('📍 Visit logged: '+p.n)}},()=>{V.gps=false;simDuty()},{enableHighAccuracy:true,maximumAge:30000})}else simDuty();toast('On duty · location logging ON')}
function simDuty(){if(V.simTimer)return;const pool=PROJECTS.filter(p=>p.sub!=='district'&&inScope(p.sub));let i=0;V.simTimer=setInterval(()=>{if(!D.onDuty[uKey()]||!pool.length)return;const p=pool[i++%pool.length];logDuty('Passed near '+p.n,'simulated route',p.id);toast('📍 Visit logged: '+p.n)},15000)}
function stopDuty(){if(!D.onDuty[uKey()])return;logDuty('Duty ended','manual');delete D.onDuty[uKey()];save();if(V.watch!=null)navigator.geolocation.clearWatch(V.watch);V.watch=null;clearInterval(V.simTimer);V.simTimer=null;toast('Location logging OFF')}

// ---------- ALERTS ----------
function scheduleAlerts(){V.alertTimers.forEach(clearTimeout);V.alertTimers=ALERTS.filter(a=>!V.fired.includes(a.id)).map(a=>setTimeout(()=>showAlert(a),a.at*1000))}
function showAlert(a){V.fired.push(a.id);if(!S.user)return;const app=$('#app');app.querySelector('.pop')?.remove();
  app.insertAdjacentHTML('beforeend',`<div class="pop"><div class="row"><b class="grow">🔔 ${a.t}</b><button data-a="popX" class="mut">✕</button></div><div class="sm" style="margin:6px 0 10px">${a.b}</div><div class="btns"><button class="btn" data-a="alertGo" data-v="${a.id}">${a.k} Now</button><button class="btn ghost" data-a="popX">Later</button></div></div>`);
  const bell=$('.hdr .ibtn');if(bell&&!bell.querySelector('.dot'))bell.insertAdjacentHTML('beforeend','<span class="dot"></span>');setTimeout(()=>app.querySelector('.pop')?.remove(),14000)}

// ---------- NAV ----------
function openSheet(key,fromDetail){if(WEB&&!fromDetail){V.stack=[];document.querySelectorAll('#detail .sheet').forEach(e=>e.remove())}V.stack.push(key);if(!WEB)history.pushState({ct:'sheet',d:V.stack.length},'');host().insertAdjacentHTML('beforeend',sheetHTML(key));$('.menu')?.remove();$('.scrim')?.remove();if(key==='new')restoreForm()}
function refreshTop(){const top=V.stack[V.stack.length-1];if(!top)return render();const el=[...document.querySelectorAll('.sheet')].pop();if(el){const sc=el.querySelector('.sh-body')?.scrollTop||0;el.outerHTML=sheetHTML(top);if(top==='new')restoreForm();const nb=[...document.querySelectorAll('.sheet')].pop()?.querySelector('.sh-body');if(nb)nb.scrollTop=sc}}
window.addEventListener('popstate',()=>{if(WEB)return;
  if(V.stack.length){V.stack.pop();[...document.querySelectorAll('.sheet')].pop()?.remove();if(!V.stack.length)render();return}
  // Entries left by sheets that were closed after an action: Back stays inside the app and returns to Messages.
  if(V.inert>0){V.inert--;if(S.user&&V.tab!==0){V.tab=0;render()}if(!V.inert&&S.user)toast('Back again leaves CivicTrack. You stay signed in.')}});
function ensureGuard(){}
window.addEventListener('storage',e=>{if(e.key===DBKEY){D=DB.load();if(!S.user)return;if(V.stack.length){if(!['new','dir','asset:'].some(x=>V.stack[V.stack.length-1].startsWith(x)))refreshTop();refreshHome();checkDirectives()}else render()}});
function newDraft(v){const p=(v||'project').split(':'),k=p[0],d={k,photos:[],oc:[],sub:scope()[0]};
  if(k==='project'||k==='recommend'||k==='jobinfo'||k==='jobs'){d.pj=p[1]||'';if(d.pj&&PJ[d.pj].sub!=='district')d.sub=PJ[d.pj].sub}
  if(k==='farm'){d.chain=p[1]||'coffee';const cs=CHAINS[d.chain].subs.find(s=>scope().includes(s));if(cs)d.sub=cs}
  if(k==='action'){d.a=p[1]||'meeting';if(p[2]==='chain')d.link='chain:'+p[3];if(p[2]==='site'){d.link='site:'+p[3];const s=SITES.find(x=>x.id===p[3]);if(s&&scope().includes(s.sub))d.sub=s.sub}if(p[2]==='m')d.link='atms:M'}
  return d}

// ---------- BASELINES, INDICATORS, INNOVATIONS, COMMITMENTS ----------
function engineMuk(L){const e=ENGINE[L],sh=(S.eshare&&S.eshare[L]!=null)?S.eshare[L]:e.share;return e.target*sh/100}
function indStats(id){const acts=allActions(D).filter(a=>a.ind===id);const done=acts.reduce((x,a)=>x+(+(actRes(a)?.n)||0),0);const cm=allCommits(D).flatMap(c=>c.items).filter(i=>i.ind===id);return {acts:acts.length,done,committed:cm.reduce((x,i)=>x+(+i.target||0),0)}}
function innovRow(x){const sc=innovScore(x);return `<button class="list-item" data-a="open" data-v="innov:${x.id}"><div class="av" style="background:var(--y-bg);font-size:18px">💡</div><div class="grow"><div class="t1">${esc(x.title)}</div><div class="t2">${esc(x.stage)} · ${esc(x.link)} · ${subName(x.sub)}</div><div class="row" style="gap:4px;margin-top:3px">${x.sample?'<span class="chip c-demo">sample</span>':'<span class="chip c-blue">live</span>'}${x.verif?`<span class="chip ${x.verif.ok?'c-ok':'c-bad'}">${x.verif.ok?'✓ verified':'⚑ disputed'}</span>`:''}${sc!=null?`<span class="chip c-ok">${sc}/100</span>`:''}${x.adopt.length?`<span class="chip">copied ${x.adopt.length}×</span>`:''}</div></div></button>`}
function myCommit(){return D.commits[uKey()]||{items:[]}}
function commitCard(){const c=myCommit();if(!c.items.length)return `<div class="card"><p class="sm mut" style="margin:0 0 8px">Set up to three things you will move this season, and track them.</p><button class="btn y sm" data-a="open" data-v="commit">＋ Set My Commitments</button></div>`;
  return `<button class="card" style="width:100%;text-align:left" data-a="open" data-v="commit">${c.items.map(i=>{const x=IND[i.ind],p=pct(+i.progress||0,+i.target||1);return `<div style="margin:6px 0"><div class="row sm"><span class="grow">${x?.n}</span><b>${(+i.progress||0).toLocaleString()} / ${(+i.target||0).toLocaleString()} ${x?.unit}</b></div><div class="bar"><i style="width:${Math.min(100,p)}%"></i></div></div>`}).join('')}<div class="xs mut" style="margin-top:6px">Tap to update progress</div></button>`}

function tgtRow(x){const rc=realityCheck(x),ops=targetOpinions(D,x.id);return `<button class="list-item" data-a="open" data-v="tgt:${x.id}"><div class="grow"><div class="t1 wrap">${esc(x.n)}</div><div class="t2">${fmtN(x.b)} → <b>${fmtN(x.t)}</b> ${esc(x.u)}${ops.length?` · ${ops.length} opinion${ops.length===1?'':'s'}`:''}</div></div><span class="chip ${rc[1]}">${rc[0]}</span></button>`}

// ---------- DIRECTIVES ----------
function myDirectives(){return S.user?allDirectives(D).filter(d=>dirTargets(d,role(),scope())):[]}
function dirCard(){const ds=myDirectives();if(!ds.length)return '';
  return `<div class="sec" style="color:var(--r)">📢 Requests for Your Office</div><div class="card" style="padding:2px 12px;border-left:5px solid var(--r)">${ds.map(d=>{const mine=dirResponses(D,d.id).find(r=>r.uk===uKey()),seen=(S.seenDir||[]).includes(d.id);const st=mine?DSTAT.find(x=>x[0]===mine.status):null;
   return `<button class="list-item" data-a="open" data-v="dir:${d.id}"><div class="av" style="background:var(--r)">📢</div><div class="grow"><div class="t1">${esc(d.title)}</div><div class="t2">${esc(d.priority)} priority${d.due?' · due '+esc(d.due):''} · ${ago(d.ts)}</div></div>${st?`<span class="chip ${st[1]}">${st[0]}</span>`:seen?'<span class="chip c-warn">Not started</span>':'<span class="chip c-bad">NEW</span>'}</button>`}).join('')}</div>`}
function checkDirectives(){if(!S.user)return;const nd=myDirectives().filter(d=>!(S.seenDir||[]).includes(d.id)&&!(V.popped||[]).includes(d.id));if(!nd.length)return;const d=nd[0];V.popped=[...(V.popped||[]),d.id];
  setTimeout(()=>{if(!S.user)return;const app=$('#app');app.querySelector('.pop')?.remove();app.insertAdjacentHTML('beforeend',`<div class="pop" style="border-left-color:var(--r)"><div class="row"><b class="grow">📢 New request</b><button data-a="popX" class="mut">✕</button></div><div class="sm" style="margin:6px 0 10px"><b>${esc(d.title)}</b><br>${esc(d.body.slice(0,140))}…</div><div class="btns"><button class="btn red" data-a="dirOpen" data-v="${d.id}">Read & Respond</button><button class="btn ghost" data-a="popX">Later</button></div></div>`);const bell=$('.hdr .ibtn');if(bell&&!bell.querySelector('.dot'))bell.insertAdjacentHTML('beforeend','<span class="dot"></span>')},1500)}
function sendDirResp(id){const d=allDirectives(D).find(x=>x.id===id);const m=[...document.querySelectorAll('.dm')].map(i=>+i.value||0);
  (D.dirResp[id]=D.dirResp[id]||[]).unshift({id:'dr'+Date.now(),uk:uKey(),by:byLine(),role:role(),sub:scope().find(s=>d.subs==='all'||d.subs.includes(s))||scope()[0],status:$('#dstat').value,m,note:$('#dnote').value.trim(),ts:Date.now()});
  save();toast('Update sent');refreshTop();refreshHome()}
function homePanel(){if(!S.user)return '';const ids=scope(),R=allReports(D).filter(r=>inScope(r.sub)).slice(0,6),A=allActions(D).filter(a=>inScope(a.sub));
  return `<div class="row" style="align-items:flex-start"><div class="grow"><div class="xs mut" style="font-weight:800;letter-spacing:.06em">CIVICTRACK WEB</div><h1 style="margin:4px 0">Welcome, ${esc(S.user.name)}</h1><div class="mut">${esc(S.user.title)} · ${esc(S.user.area)}</div></div><img src="${LOGO}" alt="NICE-UG logo" style="height:84px;border-radius:8px;background:#fff"></div>
  ${dirCard()}
  <div class="sec">Your Area at a Glance</div><div class="card"><div class="stat"><div><b>${PROJECTS.filter(p=>inScope(p.sub)).length}</b><span class="xs mut">projects</span></div><div><b>${allReports(D).filter(r=>inScope(r.sub)).length}</b><span class="xs mut">reports</span></div><div><b>${A.length}</b><span class="xs mut">actions</span></div><div><b>${PROJECTS.filter(p=>inScope(p.sub)&&['delayed','stalled','idle'].includes(p.status)).length}</b><span class="xs mut">projects need attention</span></div></div></div>
  <div class="sec">Latest in Your Area</div><div class="card" style="padding:2px 12px">${R.map(repRow).join('')||'<p class="mut sm">Nothing yet.</p>'}</div>
  <div class="btns" style="max-width:640px"><button class="btn y sm" data-a="open" data-v="newmenu">＋ New Report or Action</button><button class="btn ghost sm" data-a="open" data-v="contacts">📇 Contacts</button><button class="btn ghost sm" data-a="open" data-v="library">📚 Information Hub</button></div>
  <p class="xs mut" style="margin-top:18px">Pick anything on the left and it opens here, like WhatsApp Web.</p>`}

// ---------- EVENTS ----------
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-a]');if(!el)return;const a=el.dataset.a,v=el.dataset.v;
  if(el.tagName==='A')e.preventDefault();if(['INPUT','SELECT'].includes(el.tagName))return;
  switch(a){
    case 'pickRole':V.login={step:1,role:v,sub:SUB.kasawo?'kasawo':SUBS[0].id};render();break;
    case 'lback':V.login.step--;render();break;
    case 'toSignin':if(readPosition()){V.login.step=2;render()}break;
    case 'sendCode':{const ph2=($('#lphone')?.value||'').trim();if(ph2.replace(/\D/g,'').length<9){toast('Enter your phone number');break}V.login.phone=ph2;V.login.code=String(100000+Math.floor(Math.random()*900000));V.login.step=3;render();break}
    case 'signin':{const L=V.login;S.fired=[];V.fired=S.fired;S.firedAt={};V.loginAt=Date.now();if(($('#lotp')?.value||'').trim()!==L.code){toast('Incorrect code');break}S.lastActive=Date.now();S.signedAt=Date.now();S.shared=document.querySelector('input[name=dev]:checked')?.value==='shared';S.user={role:L.role,title:L.title,area:L.area,scope:L.sc,name:L.name,village:L.village};V.tab=0;save();render();scheduleAlerts();toast(WEB?'Welcome.':'Welcome. Swipe between tabs.');break}
    case 'tab':{const pg=$('#pages');V.tab=+v;pg.scrollTo({left:V.tab*pg.clientWidth,behavior:'smooth'});document.querySelectorAll('.tab').forEach((b,j)=>b.classList.toggle('on',j===V.tab));break}
    case 'open':if(v==='alerts')$('.dot')?.remove();openSheet(v,!!el.closest('#detail'));break;
    case 'back':goBack();break;
    case 'menu':menuHost().insertAdjacentHTML('beforeend',`<div class="scrim" data-a="closeMenu"></div><div class="menu">${[['me','👤 My Account'],['assets','🏗️ Asset Register'],['contacts','📇 Contacts & Escalation'],['library','📚 Information Hub'],['jobs','💼 Jobs & Skills'],['tools','🧰 Tools & Opportunities'],['duty','📍 Duty Log'],['alerts','🔔 Alerts']].map(([k2,n])=>`<button data-a="open" data-v="${k2}">${n}</button>`).join('')}<button data-a="logout" style="color:var(--r)">⏻ Log Out</button></div>`);break;
    case 'closeMenu':$('.menu')?.remove();$('.scrim')?.remove();break;
    case 'pf':V.progFilter=v;render();break;
    case 'rf':V.filter=v;render();break;
    case 'newReport':{V.draft=newDraft(v);if(V.stack[V.stack.length-1]==='newmenu'){V.stack[V.stack.length-1]='new';refreshTop()}else openSheet('new',!!el.closest('#detail'));break}
    case 'rmPhoto':keepForm();V.draft.photos.splice(+v,1);(V.draft.photoMeta||[]).splice(+v,1);refreshTop();break;
    case 'submit':submitReport();break;
    case 'verify':{const [id,s]=v.split(':');D.verif[id]=s;save();refreshTop();toast(s==='ok'?'Marked verified':'Flagged for follow-up');break}
    case 'confirmRev':{const amt=parseFloat($('#camt').value);if(!amt){toast('Enter an amount');break}(D.revConf[v]=D.revConf[v]||[]).push({by:byLine(),role:S.user.role,amt});save();refreshTop();toast('Confirmation added');break}
    case 'confirmSal':{const [id,ok]=v.split(':');(D.salConf[id]=D.salConf[id]||[]).push({by:byLine(),role:S.user.role,ok:ok==='1'});save();refreshTop();toast('Recorded');break}
    case 'reqInfo':{const [what,who]=(v||'|').split('|');V.req={what:what||'',who:who||''};openSheet('req');break}
    case 'sendReq':{const w=$('#qwhat').value.trim();if(!w){toast('Say what you need');break}D.reqs.unshift({id:'q'+Date.now(),uk:uKey(),by:byLine(),what:w,who:$('#qwho').value,how:$('#qhow').value,date:$('#qdate').value,ts:Date.now()});save();goBack();toast('Request sent. Track it under Reports.');refreshHome();break}
    case 'duty':D.onDuty[uKey()]?stopDuty():startDuty();if(V.stack.length)refreshTop();else render();break;
    case 'toast':toast(v);break;
    case 'alertGo':{$('.pop')?.remove();const al=ALERTS.find(x=>x.id===v);V.draft=newDraft('project:'+al.pj);openSheet('new');break}
    case 'innovVerif':{const [id,ok]=v.split(':');D.innovVerif[id]={by:byLine(),ok:ok==='1',ts:Date.now()};save();refreshTop();toast('Recorded');break}
    case 'innovAdopt':{const x=allInnov(D).find(y=>y.id===v);(D.innovAdopt[v]=D.innovAdopt[v]||[]).push({by:byLine(),sub:scope()[0],ts:Date.now()});D.actions.unshift({id:'r'+Date.now(),uk:uKey(),by:byLine(),role:role(),ts:Date.now(),sub:scope()[0],a:'adopt',atms:'S',innov:v,t:'Copied: '+x.title,d:'Started using this solution in our area.',ind:'S2',expect:'Solution working in our area',expectN:1,followAt:Date.now()+30*864e5});save();refreshTop();toast('Logged as an action. Follow up in a month.');break}
    case 'il':V.il=v;refreshTop();break;
    case 'fupSend':{D.followups[v]={v:$('#fv').value,n:+$('#fn').value||0,note:$('#fnote').value.trim(),ts:Date.now()};save();goBack();toast('Result saved');if(!WEB)setTimeout(render,50);else{render()}break}
    case 'commitSave':{const inds=[...document.querySelectorAll('.cind')],t=[...document.querySelectorAll('.ctar')],pr=[...document.querySelectorAll('.cprog')];const items=inds.map((s2,i)=>({ind:s2.value,target:+t[i].value||0,progress:+pr[i].value||0})).filter(i=>i.ind&&i.target);
      D.commits[uKey()]={by:byLine(),role:role(),sub:scope()[0],items};save();goBack();toast('Commitments saved');if(WEB)render();else setTimeout(render,50);break}
    case 'tqSend':{const r=$('#tqr').value.trim();if(!r){toast('Say why');break}(D.tq[v]=D.tq[v]||[]).unshift({by:byLine(),role:role(),v:$('#tqv').value,reason:r,ts:Date.now()});save();refreshTop();toast('Your view was sent to the District Planner and the Mission 86');break}
    case 'dirOpen':{$('.pop')?.remove();openSheet('dir:'+v);break}
    case 'dirSend':{sendDirResp(v);break}
    case 'popX':$('.pop')?.remove();break;
    default:if(typeof EXT!=='undefined'&&EXT[a])EXT[a](v,el);break;
    case 'logout':$('.menu')?.remove();$('.scrim')?.remove();document.querySelector('.lomodal')?.remove();document.body.insertAdjacentHTML('beforeend',`<div class="lomodal" data-a="loNo"><div class="lobox" role="dialog" aria-modal="true"><b>Log out of CivicTrack?</b><p class="sm" style="margin:8px 0 14px">Your reports stay in the demo for Mission 86 to review.</p><div class="btns"><button class="btn" data-a="loNo">Stay signed in</button><button class="btn red" data-a="loYes">Log out</button></div></div></div>`);break;
    case 'loNo':if(e.target.closest('.lobox')&&!e.target.closest('[data-a="loNo"]'))break;document.querySelector('.lomodal')?.remove();break;
    case 'loYes':{document.querySelector('.lomodal')?.remove();stopDuty();V.alertTimers.forEach(clearTimeout);S.user=null;S.fired=[];S.seenDir=[];S.toasted=[];save();V.stack=[];V.fired=S.fired;V.login={step:0};history.replaceState(null,'',location.pathname);render();break}
  }
});
document.addEventListener('change',async e=>{const a=e.target.dataset.a;if(!a)return;
  if(a==='psubChange'){V.login.sub=e.target.value;V.login.par=parishesOf(V.login.sub)[0];render()}
  if(a==='pparChange'){V.login.par=e.target.value;render()}
  if(a==='draftPj'){keepForm();V.draft.pj=e.target.value;if(V.draft.pj&&PJ[V.draft.pj].sub!=='district')V.draft.sub=PJ[V.draft.pj].sub;refreshTop()}
  if(a==='addPhoto'){keepForm();const files=[...e.target.files].slice(0,6-V.draft.photos.length);const want=e.target.dataset.src||'file';toast('Processing photos…');V.draft.photoMeta=V.draft.photoMeta||[];for(const f of files){const d=await compress(f);if(d){V.draft.photos.push(d);V.draft.photoMeta.push(typeof photoMeta==='function'?await photoMeta(f,want):{src:'file'})}}refreshTop()}
});
document.addEventListener('input',e=>{
  if(e.target.dataset.a==='calcIn'){const k=e.target.dataset.k;S.calc[k]=+e.target.value;$('#v_'+k).textContent=S.calc[k];$('#calcOut').innerHTML=calcOut();save()}
  if(e.target.id==='iq'){V.iq=e.target.value;clearTimeout(V._iq);V._iq=setTimeout(()=>{refreshTop();const i=$('#iq');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}},350)}
  if(e.target.classList.contains('eshare')){S.eshare=S.eshare||{};S.eshare[e.target.dataset.k]=+e.target.value||0;save();const tot=Object.keys(ATMS).reduce((a,L)=>a+engineMuk(L),0);$('#engTot').textContent='≈ US$'+tot.toFixed(2)+'bn a year'}
  if(e.target.classList.contains('irr')){S.irr[e.target.dataset.k]=+e.target.value||0;save();const tmp=document.createElement('div');tmp.innerHTML=irrHTML();$('#irrOut').innerHTML=tmp.querySelector('#irrOut').innerHTML}
});

/* init moved to field2.js */

/* Mission 86 · part 7: national, regional and council views across the 13 councils.
   Scope by role: OWC Leadership and Analysts see Uganda; a Regional Coordinator sees one region;
   an RDC or Technical Specialist is locked to one council. Every figure comes from that council's
   own data, computed by the same code that runs when the council is opened. Loaded last. */
const SUMMARY_MODE=new URLSearchParams(location.search).get('summary')==='1';
const SUMKEY=id=>'ctHubSum3:'+id;
if(!DIR_TEMPLATES.drip)DF={...DIR_TEMPLATES[ENGINE_TPL.A]||Object.values(DIR_TEMPLATES)[0],due:''};

// ---------- One council's summary (runs inside that council's page) ----------
function councilSummary(){
  const ds=allDirectives(D),now=nowSim(D);
  const dirs=ds.map(d=>{const f=dirFunnel(D,d);return {id:d.id,t:d.short||d.title,atms:d.atms||'',prog:d.prog||'',due:d.due||'',sample:!!d.sample,total:f.total,delivered:f.delivered,started:f.started,stalled:Math.max(0,f.delivered-f.started),reported:f.reported,met:f.met,
    overdue:!!(d.due&&Date.parse(d.due)<now&&f.met<f.total)}});
  const R=allReports(D),live=R.filter(r=>!r.sample),ver=R.filter(r=>D.verif[r.id]==='ok').length,flag=R.filter(r=>D.verif[r.id]==='flag').length;
  const esc_=(D.esc||[]),stCount={};ASSETS.forEach(a=>{const u=(D.assetUpd||{})[a.id];const s=(u&&u.status)||a.status;stCount[s]=(stCount[s]||0)+1});
  const sum=k=>dirs.reduce((a,x)=>a+x[k],0);
  return {id:CID,at:Date.now(),roster:ROSTER.length,leaders:{lc1:ROSTER.filter(r=>r.role==='lc1').length,lc2:ROSTER.filter(r=>r.role==='lc2').length,lc3:ROSTER.filter(r=>r.role==='lc3').length},
    dirs,assigned:sum('total'),reported:sum('reported'),met:sum('met'),delivered:sum('delivered'),overdue:dirs.filter(x=>x.overdue).length,
    reports:R.length,liveReports:live.length,verified:ver,flagged:flag,unverified:R.filter(r=>!D.verif[r.id]).length,
    actions:allActions(D).length,escOpen:esc_.filter(e=>e.status!=='Resolved').length,escTotal:esc_.length,reqOpen:(D.reqs||[]).filter(q=>!D.reqAns[q.id]).length,
    assets:stCount,projects:PROJECTS_ALL.map(p=>({n:p.n,status:p.status,note:p.note||''})),
    money:LGB.none?null:{fy:LGB.fy,total:LGB.total,lrr:(LGB.bySource||[]).find(x=>/Locally raised/.test(x[0]))?.[1]??null},q1:Q1LIM.district?Q1LIM.district.total:null,
    gaps:[LGB.none?'Approved budget not loaded':'',TARGETS.length?'':'District plan (DDP IV) targets not loaded',(LC5.ph||RDC.ph)?'Some leader names not yet confirmed':''].filter(Boolean)}}
function storeSummary(){try{const s=councilSummary();localStorage.setItem(SUMKEY(CID),JSON.stringify(s));return s}catch(e){return null}}
if(SUMMARY_MODE){const s=storeSummary();try{parent.postMessage({ctSummary:CID,ok:!!s},'*')}catch(e){}}

// ---------- Scope: who sees what ----------
const scopeOf=()=>A?(A.scope7||'national'):'national';
const scopeCouncils=()=>{const sc=scopeOf();return COUNCILS.filter(c=>sc==='national'||(sc==='region'&&c.region===A.region)||(sc==='council'&&c.id===A.lock))};
const canSee=id=>scopeCouncils().some(c=>c.id===id);
function getSummary(id){try{return JSON.parse(localStorage.getItem(SUMKEY(id))||'null')}catch(e){return null}}
let SUMQ=[],SUMBUSY=false;
function refreshSummaries(force){const need=scopeCouncils().filter(c=>c.id!==CID&&(force||!getSummary(c.id)));need.forEach(c=>{if(!SUMQ.includes(c.id))SUMQ.push(c.id)});pumpSummaries()}
function pumpSummaries(){if(SUMBUSY||!SUMQ.length)return;SUMBUSY=true;const id=SUMQ.shift();const f=document.createElement('iframe');f.style.cssText='position:absolute;width:1px;height:1px;left:-9999px;border:0';f.setAttribute('aria-hidden','true');
  f.src=location.pathname+'?summary=1&c='+id;const done=()=>{f.remove();SUMBUSY=false;if(sec==='national')render();pumpSummaries()};const t=setTimeout(done,8000);
  window.addEventListener('message',function h(e){if(e.data&&e.data.ctSummary===id){clearTimeout(t);window.removeEventListener('message',h);done()}});document.body.appendChild(f)}

// ---------- Sign-in: choose region or council for scoped roles ----------
const _lv7=loginView;
loginView=function(){let h=_lv7();if(!L.role||L.step!==0)return h;
  const opts=L.role==='owcr'?REGIONS4.map(r=>`<option value="${r}" ${L.scopeSel===r?'selected':''}>${r} Region (${COUNCILS.filter(c=>c.region===r).length} councils)</option>`).join('')
    :['rdc','spec'].includes(L.role)?REGIONS4.map(r=>`<optgroup label="${r} Region">${COUNCILS.filter(c=>c.region===r).map(c=>`<option value="${c.id}" ${L.scopeSel===c.id?'selected':''}>${esc(CNAME(c.n))}</option>`).join('')}</optgroup>`).join(''):'';
  if(!opts)return h;
  if(!L.scopeSel)L.scopeSel=L.role==='owcr'?'Central':CID;
  return h.replace('<label>Username</label>',`<label>${L.role==='owcr'?'Your region':'Your district or city'}</label><select class="in" id="hscope">${opts}</select><p class="xs mut" style="margin:4px 0 8px">${L.role==='owcr'?'You will see the councils in this region.':'You will see this council only.'}</p><label>Username</label>`)};
document.addEventListener('change',e=>{if(e.target.id==='hscope')L.scopeSel=e.target.value});

// ---------- Render: apply scope, labels, national section, Mukono-only clean-up ----------
NAV.unshift(['national','🇺🇬','Uganda & Regions']);
let NAT_F={region:'all',sub:'all',atms:'all'};
const _render7=render;
render=function(){
  if(SUMMARY_MODE)return;
  if(A&&!A.scope7){const r=A.role;
    if(r==='owcr'){A.scope7='region';A.region=L.scopeSel||'Central';A.title='OWC Regional Coordinator · '+A.region}
    else if(r==='rdc'||r==='spec'){A.scope7='council';A.lock=L.scopeSel||CID;const c=COUNCIL[A.lock];A.title=(r==='rdc'?'RDC · ':'Technical Specialist · ')+c.short}
    else A.scope7='national';
    sessionStorage.setItem('ctCmd3',JSON.stringify(A));
    const target=A.scope7==='council'?A.lock:A.scope7==='region'&&COUNCIL[CID].region!==A.region?COUNCILS.find(c=>c.region===A.region).id:CID;
    try{localStorage.setItem('ctHubCouncil',target);if(A.scope7!=='council')localStorage.setItem('ctHubGoto',JSON.stringify({sec:'national'}))}catch(e){}
    if(target!==CID){location.reload();return}
    if(A.scope7!=='council')sec='national'}
  if(A&&!canSee(CID)){const t=scopeCouncils()[0];if(t){localStorage.setItem('ctHubCouncil',t.id);location.reload();return}}
  if(A&&scopeOf()==='council'&&sec==='national')sec='overview';
  _render7();
  if(!A)return;
  const sc=scopeOf(),c=CC;
  const lock=document.querySelector('.top .sm');if(lock)lock.textContent=`🔒 ${A.title||''} · ${A.user} · ${sc==='council'?CNF+' only':sc==='region'?A.region+' Region ('+scopeCouncils().length+' councils)':'All 13 councils'}`;
  const scope=document.querySelector('.side .scope');
  if(scope)scope.innerHTML=`SCOPE: ${sc==='council'?'':'UGANDA › '}${esc(c.region.toUpperCase())} › ${c.region==='Northern'?esc(c.sub.toUpperCase())+' › ':''}${esc(CNF.toUpperCase())}`+
    (sc==='council'?'':`<select class="in" id="hcouncil" style="margin-top:6px;font-size:12px;padding:6px">${REGIONS4.filter(r=>sc==='national'||r===A.region).map(r=>`<optgroup label="${r}">${COUNCILS.filter(x=>x.region===r).map(x=>`<option value="${x.id}" ${x.id===CID?'selected':''}>${esc(CNAME(x.n))}</option>`).join('')}</optgroup>`).join('')}</select>`);
  if(sc==='council')document.querySelector('.side [data-v="national"]')?.remove();
  if(!IS_MUKONO){document.querySelectorAll('[data-a="dfBelt"]').forEach(b=>b.remove());
    const main=document.querySelector('main');if(main&&typeof SCRUB_RE!=='undefined'){/* field-only */}
    if(main)hubScrub(main)}
  if(sec==='national')refreshSummaries(false);
};
const HUB_SCRUB=/mukono\.go\.ug|Mukono%20|Vote 899|vote 899|Namanve|Namataba|MuZARDI|Ntawo|Kyagalanyi|Ssezibwa|Katosi|Koome|Kasuulo|Kyaggwe|Kabanga|Ntenjeru|Kigombya|Kyetume|Nambooze|Ddamba|Saran Agro|Roofings|Tian Tang|Kasenge/;
function hubScrub(root){for(let n=0;n<6;n++){const els=[...root.querySelectorAll('.fi,tr,li,.bul,.exsrc,.src,p,a,button,.chip,option,.list-item,.card')].filter(e=>HUB_SCRUB.test(e.outerHTML));if(!els.length)break;els.filter(e=>!els.some(o=>o!==e&&e.contains(o))).forEach(e=>e.remove())}}
document.addEventListener('change',e=>{if(e.target.id==='hcouncil'){const v=e.target.value;if(!canSee(v))return;localStorage.setItem('ctHubCouncil',v);localStorage.setItem('ctHubGoto',JSON.stringify({sec:sec==='national'?'overview':sec}));storeSummary();location.reload()}});

// ---------- In-app confirm for "Reset demo data" (no browser pop-ups) ----------
document.addEventListener('click',e=>{const el=e.target.closest('[data-a="reset"]');if(!el)return;e.stopImmediatePropagation();e.preventDefault();
  document.body.insertAdjacentHTML('beforeend',`<div class="scrim7" style="position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:90;display:flex;align-items:center;justify-content:center"><div class="card" style="max-width:380px;margin:16px"><h3 style="margin-top:0">Clear live demo data?</h3><p class="sm">This clears reports, actions, requests and photos for <b>${esc(CNF)}</b> in the shared demo, for <b>everyone</b> using it. Sample records stay. Sample records stay.</p><div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn ghost" data-a="reset7no">Keep data</button><button class="btn" data-a="reset7yes">Clear</button></div></div></div>`)},true);
CX.reset7no=()=>document.querySelector('.scrim7')?.remove();
CX.reset7yes=()=>{document.querySelector('.scrim7')?.remove();DB.reset();D=DB.load();storeSummary();render();toast('Demo data cleared')};

// ---------- Uganda & Regions: compare, monitor, drill down ----------
const fmtBn=k=>k==null?'—':'UGX '+(k/1e6).toFixed(1)+'bn';
const pc=(a,b)=>b?Math.round(a/b*100):null;
function natRows(){return scopeCouncils().filter(c=>(NAT_F.region==='all'||c.region===NAT_F.region)&&(NAT_F.sub==='all'||c.sub===NAT_F.sub)).map(c=>{const s=c.id===CID?councilSummary():getSummary(c.id);return {c,s}})}
function aggregate(rows){const z={pop:0,councils:rows.length,assigned:0,reported:0,met:0,overdue:0,reports:0,unverified:0,escOpen:0,q1:0,loaded:0};
  rows.forEach(({c,s})=>{z.pop+=c.pop;if(s){z.loaded++;z.assigned+=s.assigned;z.reported+=s.reported;z.met+=s.met;z.overdue+=s.overdue;z.reports+=s.reports;z.unverified+=s.unverified;z.escOpen+=s.escOpen;z.q1+=s.q1||0}});return z}
SECTIONS.national=function(){
  const sc=scopeOf(),rows=natRows(),Z=aggregate(rows),pending=rows.filter(r=>!r.s).length;
  const chip=(k,v,l)=>`<button class="btn ${NAT_F[k]===v?'':'ghost'}" style="padding:4px 10px;font-size:12px" data-a="natF" data-v="${k}:${v}">${l}</button>`;
  const regs=sc==='national'?REGIONS4:[A.region];
  const filters=`<div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0">${sc==='national'?chip('region','all','All regions'):''}${regs.map(r=>chip('region',r,r)).join('')}
    ${(NAT_F.region==='Northern'||(sc==='region'&&A.region==='Northern'))?`<span class="sm mut" style="align-self:center;margin-left:8px">Subregion:</span>${chip('sub','all','All Northern')}${SUBREGION_FILTERS.Northern.map(s=>chip('sub',s,s)).join('')}`:''}</div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin:0 0 10px"><span class="sm mut" style="align-self:center">Engine:</span>${chip('atms','all','All')}${Object.entries(ATMS).map(([k,a])=>chip('atms',k,k+' · '+a.n.split(' ')[0].replace(/,$/,''))).join('')}</div>`;
  // region cards (each council counted once, in its own region)
  const regCards=sc==='national'&&NAT_F.region==='all'?`<div class="grid g4">${REGIONS4.map(r=>{const z=aggregate(rows.filter(x=>x.c.region===r));return `<button class="card" style="text-align:left;cursor:pointer" data-a="natF" data-v="region:${r}"><div class="xs mut" style="font-weight:800">${r.toUpperCase()} REGION</div><div style="font-size:20px;font-weight:900">${z.councils} councils</div><div class="sm mut">${z.pop.toLocaleString()} people · ${z.loaded<z.councils?'loading…':pc(z.reported,z.assigned)+'% of assigned leaders reported (demo)'}</div>${r==='Northern'?`<div class="xs mut" style="margin-top:4px">West Nile ${rows.filter(x=>x.c.sub==='West Nile').length} · Karamoja ${rows.filter(x=>x.c.sub==='Karamoja').length}</div>`:''}</button>`}).join('')}</div>`:'';
  const kpis=`<div class="grid g4">${kpi(Z.councils,'councils in this view')}${kpi(Z.pop.toLocaleString(),'people (Census 2024)')}${kpi(Z.q1?'UGX '+(Z.q1/1e9).toFixed(1)+'bn':'—','Q1 FY2026/27 spending limits (MoFPED, real)')}${kpi(Z.assigned?pc(Z.reported,Z.assigned)+'%':'—','of assigned leaders reported (demo)')}</div>
    <div class="grid g4">${kpi(Z.overdue,'priority actions past due, target not met')}${kpi(Z.unverified,'reports not yet verified')}${kpi(Z.escOpen,'escalations open')}${kpi(Z.reports,'field reports (sample + live)')}</div>`;
  // comparison table: only measures counted the same way in every council
  const rowsHTML=rows.map(({c,s})=>{const dirs=s?(NAT_F.atms==='all'?s.dirs:s.dirs.filter(d=>d.atms===NAT_F.atms)):[];const as=dirs.reduce((a,d)=>a+d.total,0),rp=dirs.reduce((a,d)=>a+d.reported,0),mt=dirs.reduce((a,d)=>a+d.met,0);
    return `<tr><td><b>${esc(CNAME(c.n))}</b><div class="xs mut">${c.region}${c.region==='Northern'?' · '+c.sub:''}${c.type==='city'?' · city':''}</div></td><td class="n">${c.pop.toLocaleString()}</td>
     <td class="n">${s&&s.q1?'UGX '+(s.q1/1e9).toFixed(2)+'bn':'—'}<div class="xs mut">${s&&s.q1?'UGX '+Math.round(s.q1/c.pop).toLocaleString()+' a person':''}</div></td>
     <td class="n">${s&&s.money?fmtBn(s.money.total):'<span class="mut">not loaded</span>'}<div class="xs mut">${s&&s.money?'FY'+s.money.fy:''}</div></td>
     <td class="n">${s?(as?pc(rp,as)+'%':'—'):'…'}<div class="xs mut">${s&&as?rp+' of '+as:''}</div></td><td class="n">${s?(as?pc(mt,as)+'%':'—'):'…'}</td>
     <td class="n">${s?s.verified+' / '+s.reports:'…'}</td><td class="n">${s?(s.overdue?`<span class="chip c-bad">${s.overdue}</span>`:'0'):'…'}</td>
     <td><button class="btn ghost" style="padding:3px 10px;font-size:12px" data-a="natOpen" data-v="${c.id}">Open ›</button></td></tr>`}).join('');
  const table=`<div class="card"><h3>Councils Compared</h3><p class="xs mut" style="margin:0 0 6px">Population and spending limits are official. Reporting figures are DEMO: simulated leaders plus anything entered live on this browser, counted the same way in every council. Budgets are not ranked: years differ and some are not yet published.</p>
    <div style="overflow-x:auto"><table><tr><th>Council</th><th class="n">People</th><th class="n">Q1 limit FY2026/27</th><th class="n">Approved budget</th><th class="n">Leaders reported</th><th class="n">Target met</th><th class="n">Verified / reports</th><th class="n">Past due</th><th></th></tr>${rowsHTML}</table></div>${pending?`<p class="xs mut">Loading ${pending} council${pending>1?'s':''}…</p>`:''}</div>`;
  // monitoring: what needs attention, drawn from each council's own records
  const att=[];rows.forEach(({c,s})=>{if(!s)return;
    s.dirs.filter(d=>d.overdue&&(NAT_F.atms==='all'||d.atms===NAT_F.atms)).forEach(d=>att.push([c,'⏰',`${d.t}: past due, ${d.met} of ${d.total} leaders met the target`,'activity',d.id]));
    s.dirs.filter(d=>!d.overdue&&d.delivered>=4&&d.stalled/d.delivered>.4&&(NAT_F.atms==='all'||d.atms===NAT_F.atms)).forEach(d=>att.push([c,'🐢',`${d.t}: ${d.stalled} of ${d.delivered} leaders who received it have not started`,'activity',d.id]));
    s.projects.filter(p=>['idle','planned','ongoing'].includes(p.status)).forEach(p=>att.push([c,p.status==='idle'?'⚠️':'🏗️',`${p.n}: ${(ST[p.status]||[p.status])[0]}${p.note&&p.note!=='—'?' · '+p.note:''}`,'assets','']));
    if(s.escOpen)att.push([c,'🚨',`${s.escOpen} escalation${s.escOpen>1?'s':''} waiting for Mission 86`,'escalations','']);
    s.gaps.forEach(g=>att.push([c,'📭','Data gap: '+g,'overview','']))});
  const W={'⚠️':0,'⏰':1,'🚨':2,'🐢':3,'🏗️':4,'📭':5};att.sort((x,y)=>W[x[1]]-W[y[1]]);
  const attHTML=`<div class="card"><h3>Needs Attention</h3>${att.length?att.slice(0,40).map(([c,ic,t,s2,id])=>`<div class="fi click" style="cursor:pointer" data-a="natGo" data-v="${c.id}|${s2}|${id}"><div class="av">${ic}</div><div style="flex:1"><b class="sm">${esc(t)}</b><div class="xs mut">${esc(c.n)} · open ›</div></div></div>`).join(''):'<p class="sm mut">Nothing flagged in this view.</p>'}</div>`;
  const out=head(sc==='region'?A.region+' Region':'Uganda & Regions',`${sc==='region'?'The councils in your region':'All 13 councils in the demo: 10 districts and 3 cities'}. Pick a region, subregion or engine to filter; open a council to see its priority actions, reports and evidence.`)+filters+regCards+kpis+table+attHTML+
   `<p class="xs mut">Each council's figures are worked out by the same code that runs when you open it, then kept on this browser. <button class="btn ghost" style="padding:2px 8px;font-size:11px" data-a="natRefresh">Refresh all</button></p>`;
  // keep other councils' own names as they are (the page swaps "Mukono" for the focused council elsewhere)
  return IS_MUKONO?out:out.replace(/Mukono/g,'Muk\u2060ono').replace(/MUKONO/g,'MUK\u2060ONO')};
CX.natF=v=>{const [k,x]=v.split(':');NAT_F[k]=x;if(k==='region')NAT_F.sub='all';render()};
CX.natRefresh=()=>{storeSummary();refreshSummaries(true);render()};
CX.natOpen=v=>{if(!canSee(v))return;storeSummary();localStorage.setItem('ctHubCouncil',v);localStorage.setItem('ctHubGoto',JSON.stringify({sec:'overview'}));if(v===CID){sec='overview';render();window.scrollTo(0,0)}else location.reload()};
CX.natGo=v=>{const [id,s2,av]=v.split('|');if(!canSee(id))return;storeSummary();localStorage.setItem('ctHubCouncil',id);localStorage.setItem('ctHubGoto',JSON.stringify({sec:s2,av}));if(id===CID){sec=s2;if(av&&typeof AV!=='undefined')AV=av;render();window.scrollTo(0,0)}else location.reload()};

// ---------- Council overview heading: this council, not "national" ----------
const _ov7=overview;overview=function(){let h=_ov7();
  h=h.replace('National Overview',esc(CNF)+' Overview').replace(/Tenfold growth and NDP IV delivery, live from the field\.[^<]*/,`Tenfold growth and NDP IV delivery in ${esc(CNF)}, live from the field. ${scopeOf()==='council'?'':'Use “Uganda & Regions” to compare councils.'}`);
  h=h.replace(/<h3>District Coverage<\/h3>[\s\S]*?<\/div><\/div>\s*<div class="card"><h3>Budget/,`<h3>Councils in the Demo</h3><div style="font-size:24px;font-weight:900">${COUNCILS.length} <span class="sm mut">of ${NAT.lgs} local governments</span></div><div class="bar" style="margin-top:8px"><i style="width:${COUNCILS.length/NAT.lgs*100}%"></i></div><div class="sm" style="margin-top:8px"><span class="chip c-ok">THIS VIEW</span> ${esc(CNF)} · ${esc(CC.region)} Region${CC.region==='Northern'?' · '+esc(CC.sub):''}</div></div>\n   <div class="card"><h3>Budget`);
  return h};

// ---------- Arrive where a drill-down asked to go ----------
(function(){if(SUMMARY_MODE)return;try{const g=JSON.parse(localStorage.getItem('ctHubGoto')||'null');if(g){localStorage.removeItem('ctHubGoto');if(g.sec&&(g.sec!=='national'||scopeOf()!=='council'))sec=g.sec;if(g.av&&typeof AV!=='undefined')AV=g.av}}catch(e){}})();
window.addEventListener('beforeunload',()=>{if(A&&!SUMMARY_MODE)storeSummary()});

/* CivicTrack field app · part 24 (v19).
   1. Report subjects fill themselves in from what the leader picks (project, kind of problem, place, action). The leader can still change them.
   2. Revenue plan: when the trader register or the rates are "In place", ask for estimates in ranges: number of traders and dues per trader.
   3. Asset register: a proposed inspection schedule, with each type of asset spread over four quarters and grouped by sub-county,
      so no one feels they must be everywhere at once. */

// ---------- 1. Subjects filled in from the form ----------
const AH_KINDS=['project','issue','action','farm'];
function ahVal(id){const e=document.getElementById(id);return e?e.value:''}
function ahText(id){const e=document.getElementById(id);return e&&e.selectedIndex>=0&&e.options?e.options[e.selectedIndex].text:''}
function ahPlace(){const v=ahVal('rvil').trim(),s=ahVal('rsub');return v||(s&&SUB[s]?SUB[s].n:'')}
function autoHead(){const d=V.draft;if(!d)return '';const place=ahPlace();
  if(d.k==='project'){const pj=ahVal('rpj'),n=pj&&PJ[pj]?PJ[pj].n:(ahText('rprog')?ahText('rprog')+' project':'Project');return `Project monitoring: ${n} · ${ahText('rst')}`}
  if(d.k==='issue'){const a=ahVal('riasset'),an=a?ahText('riasset'):'',kind=ahText('ri');return an?`${kind}: ${an}`:`${kind}${place?' · '+place:''}`}
  if(d.k==='action'){const l=ahVal('alink'),ln=l?ahText('alink'):'';return `${ahText('aa')}${ln?': '+ln:place?' · '+place:''}`}
  if(d.k==='farm'){return `Farm visit: ${ahText('rchain')}${place?' · '+place:''}`}
  return ''}
function ahApply(){const d=V.draft,rt=document.getElementById('rt');if(!d||!rt||!AH_KINDS.includes(d.k))return;
  if(d.rtAuto===undefined)d.rtAuto=!(d.rt||rt.value.trim());if(!d.rtAuto)return;const t=autoHead().replace(/\s+/g,' ').trim().slice(0,80);if(!t)return;rt.value=t;d.rt=t}
function ahLabel(){const d=V.draft,rt=document.getElementById('rt');if(!d||!rt||!AH_KINDS.includes(d.k))return;const l=rt.previousElementSibling;
  if(l&&l.tagName==='LABEL'&&!l.dataset.ah){l.dataset.ah='1';l.innerHTML='Subject <span class="xs mut" style="font-weight:400">(filled in from your choices; you can change it)</span>'}}
document.addEventListener('change',e=>{const t=e.target;if(!t||!t.closest||!t.closest('.sheet')||t.id==='rt')return;ahApply()},false);
document.addEventListener('input',e=>{const t=e.target;if(t&&t.id==='rt'){if(V.draft)V.draft.rtAuto=false}else if(t&&t.id==='rvil')ahApply()},true);
const _rt24=refreshTop;refreshTop=function(){const r=_rt24.apply(this,arguments);if(V.draft&&document.getElementById('rt'))setTimeout(()=>{ahLabel();ahApply()},0);return r};
const _op24=openSheet;openSheet=function(k){const r=_op24.apply(this,arguments);if(k==='new')setTimeout(()=>{ahLabel();ahApply()},80);return r};

// ---------- 2. Revenue plan: estimates in ranges ----------
const RV_TR=[['Under 20',1,19],['20–50',20,50],['51–100',51,100],['101–200',101,200],['201–500',201,500],['Over 500',501,800]];
const RV_DUE=[['Under UGX 1,000',200,999],['UGX 1,000–2,000',1000,2000],['UGX 2,001–5,000',2001,5000],['UGX 5,001–10,000',5001,10000],['Over UGX 10,000',10001,20000]];
const RV_PER=['a day','a week','a month'];
const rvShow=en=>en.reg==='In place'||en.rates==='In place';
function rvRange(e){if(!e)return null;const tr=e.tr==='o'?[+e.trN,+e.trN]:RV_TR[+e.tr]?RV_TR[+e.tr].slice(1):null,du=e.du==='o'?[+e.duN,+e.duN]:RV_DUE[+e.du]?RV_DUE[+e.du].slice(1):null;
  if(!tr||!du||!tr[0]||!du[0])return null;return [tr[0]*du[0],tr[1]*du[1]]}
const rvM=x=>x>=1e6?'UGX '+(x/1e6).toFixed(x>=1e7?0:1)+'m':'UGX '+Math.round(x/1000)+',000';
function rvSummary(e){const r=rvRange(e);if(!r)return '';return `About ${rvM(r[0])}${r[1]!==r[0]?' to '+rvM(r[1]):''} ${RV_PER[+e.per||0]} if every trader pays. <span class="chip c-warn">ESTIMATE</span>`}
function rvBox(sub,p,mine){const e=(p&&p.est)||{},en=(p&&p.en)||{};
  const tr=e.tr!=null?String(e.tr):'',du=e.du!=null?String(e.du):'';
  if(!mine){const s=rvSummary(e);return s?`<div class="card sm" style="background:var(--y-bg)"><b>Traders and dues (estimate)</b><div>${e.tr==='o'?esc(e.trN)+' traders':esc((RV_TR[+e.tr]||[''])[0])+' traders'} · dues ${e.du==='o'?'UGX '+esc(e.duN):esc((RV_DUE[+e.du]||[''])[0])} ${RV_PER[+e.per||0]}</div><div class="xs">${s}</div></div>`:''}
  return `<div class="card" id="rvEst" style="background:var(--y-bg);display:${rvShow(en)?'block':'none'}"><b class="sm">Traders and dues: your best estimate</b>
    <p class="xs mut" style="margin:2px 0 6px">The register or rates are in place, so give a rough figure. Ranges are fine.</p>
    <label class="f">About how many traders?</label><select class="in" id="rvTr"><option value="">Choose a range…</option>${RV_TR.map((x,i)=>`<option value="${i}" ${tr===String(i)?'selected':''}>${x[0]}</option>`).join('')}<option value="o" ${tr==='o'?'selected':''}>Other (type a number)</option></select>
    <input class="in" id="rvTrN" type="number" inputmode="numeric" min="1" placeholder="Number of traders" value="${esc(e.trN||'')}" style="margin-top:6px;display:${tr==='o'?'block':'none'}">
    <label class="f">Dues per trader</label><select class="in" id="rvDu"><option value="">Choose a range…</option>${RV_DUE.map((x,i)=>`<option value="${i}" ${du===String(i)?'selected':''}>${x[0]}</option>`).join('')}<option value="o" ${du==='o'?'selected':''}>Other (type an amount)</option></select>
    <input class="in" id="rvDuN" type="number" inputmode="numeric" min="1" placeholder="Amount in UGX" value="${esc(e.duN||'')}" style="margin-top:6px;display:${du==='o'?'block':'none'}">
    <label class="f">Paid</label><select class="in" id="rvPer">${RV_PER.map((x,i)=>`<option value="${i}" ${String(e.per||0)===String(i)?'selected':''}>${x}</option>`).join('')}</select>
    <div class="xs" id="rvSum" style="margin-top:8px">${rvSummary(e)}</div></div>`}
function rvRead(){const g=id=>{const x=document.getElementById(id);return x?x.value:''};return {tr:g('rvTr'),trN:g('rvTrN'),du:g('rvDu'),duN:g('rvDuN'),per:g('rvPer')||'0'}}
document.addEventListener('change',e=>{const t=e.target;if(!t)return;
  if(t.classList&&t.classList.contains('ensel')){const en={};document.querySelectorAll('.ensel').forEach(s=>en[s.dataset.en]=s.value);const b=document.getElementById('rvEst');if(b)b.style.display=rvShow(en)?'block':'none'}
  if(['rvTr','rvDu','rvPer'].includes(t.id)){const tn=document.getElementById('rvTrN'),dn=document.getElementById('rvDuN');if(tn)tn.style.display=document.getElementById('rvTr').value==='o'?'block':'none';if(dn)dn.style.display=document.getElementById('rvDu').value==='o'?'block':'none'}
  if(['rvTr','rvDu','rvPer','rvTrN','rvDuN'].includes(t.id)){const s=document.getElementById('rvSum');if(s)s.innerHTML=rvSummary(rvRead())}},true);
const _sh24=sheetHTML;sheetHTML=function(key){let h=_sh24(key);
  if(S.user&&typeof h==='string'&&key.startsWith('revplan')){const sub=key.split(':')[1]||scope()[0],p=revPlan(D,sub),mine=role()==='lc3'&&scope().includes(sub);
    const box=rvBox(sub,p,mine);if(box){const at=h.indexOf('<div class="sec" style="padding-left:0">'+REV_EN_GRP.inc);h=at>0?h.slice(0,at)+box+h.slice(at):h}}
  if(S.user&&key==='regplan')return mSheet(key,'Inspection Schedule',inspSheet());
  return h};
const _en24=EXT.enSave;EXT.enSave=v=>{const e=document.getElementById('rvEst')?rvRead():null;_en24(v);const p=D.revPlans[v];if(p&&e&&(e.tr||e.du)){p.est=e;save()}};

// ---------- 3. Asset register: inspection schedule ----------
const INSP_WIDE=['lc5','mp','rdc','cimic','owc','lc5v'];
function inspQuarters(){const Q=[];let t=Date.now(),f=FYQ(t);if((f.e-t)/864e5<21)t=f.e.getTime()+864e5;
  for(let i=0;i<4;i++){const q=FYQ(t);Q.push(q);t=q.e.getTime()+864e5}return Q}
function inspDone(it,q){const c=(regChecks()[it.id]||[])[0];return !!(c&&c.ts>=q.s.getTime()&&c.ts<=q.e.getTime()+864e5)}
function inspPlan(){const all=regMine(),Q=inspQuarters(),wide=INSP_WIDE.includes(role()),plan={};
  Object.keys(REG_TYPES).forEach(k=>{const L=all.filter(i=>i.k===k);if(!L.length)return;
    const att=L.filter(i=>['Not working','Partly working'].includes(regStatus(i))),rest=L.filter(i=>!att.includes(i))
      .sort((a,b)=>(subName(a.sub)||'~').localeCompare(subName(b.sub)||'~')||(regStatus(a)==='Status not known'?-1:0)-(regStatus(b)==='Status not known'?-1:0));
    const order=[...att,...rest],per=Math.ceil(order.length/4),qs=[0,1,2,3].map(i=>order.slice(i*per,(i+1)*per));
    plan[k]={total:L.length,qs,mine:wide?qs.map(x=>x.slice(0,3)):qs}});
  return {Q,plan,wide}}
function inspCard(){const {Q,plan,wide}=inspPlan(),ks=Object.keys(plan);if(!ks.length)return '';
  const now=ks.reduce((a,k)=>a+plan[k].mine[0].length,0),done=ks.reduce((a,k)=>a+plan[k].mine[0].filter(i=>inspDone(i,Q[0])).length,0);
  return `<div class="card"><div class="row"><b class="grow">🗓️ Inspection schedule</b><span class="chip c-demo">PROPOSED</span></div>
    <p class="sm" style="margin:4px 0 8px">Your area's assets, spread over the next four quarters and grouped by sub-county, so you can plan visits instead of trying to be everywhere at once. Places that need attention come first.</p>
    <div style="overflow-x:auto"><table class="sm" style="width:100%;border-collapse:collapse"><tr><th style="text-align:left">Type</th><th>All</th>${Q.map(q=>`<th>${esc(q.label.split(' ')[0])}<div class="xs mut" style="font-weight:400">${q.s.toLocaleDateString('en-GB',{month:'short'})}–${q.e.toLocaleDateString('en-GB',{month:'short'})}</div></th>`).join('')}</tr>
    ${ks.map(k=>`<tr><td>${REG_TYPES[k].ic} ${esc(REG_TYPES[k].n)}</td><td style="text-align:center">${plan[k].total}</td>${plan[k].mine.map(x=>`<td style="text-align:center"><b>${x.length}</b></td>`).join('')}</tr>`).join('')}</table></div>
    <p class="xs mut" style="margin:6px 0 0">${wide?'Your seat covers the whole council, so the plan gives you a sample of up to 3 of each type a quarter. LC3s and LC1s check the places in their own areas.':'Numbers are visits for your seat each quarter.'} Quarters follow the government financial year (July to June).</p>
    <button class="btn y" style="width:100%;margin-top:10px;min-height:48px" data-a="open" data-v="regplan">This quarter: ${done} of ${now} checked · see the list</button></div>`}
function inspSheet(){const {Q,plan,wide}=inspPlan(),ks=Object.keys(plan);
  return `<div class="card sm" style="margin-top:0">A proposed plan: change the order as you need. Checking a place from this list counts as a visit. ${wide?'For your seat this is a sample; the full lists for each quarter are under "Whole area".':''}</div>
   ${Q.map((q,i)=>{const L=ks.flatMap(k=>plan[k].mine[i]);const full=wide?ks.flatMap(k=>plan[k].qs[i]):[];const d=L.filter(it=>inspDone(it,q)).length;
     return `<div class="sec">${i===0?'This quarter':'Then'} · ${esc(q.label)} (${q.s.toLocaleDateString('en-GB',{month:'short',year:'numeric'})} – ${q.e.toLocaleDateString('en-GB',{month:'short',year:'numeric'})}) · ${L.length} to check${i===0?`, ${d} done`:''}</div>
      <div class="card" style="padding:2px 12px">${L.length?L.map(regRow).join(''):'<p class="sm mut">Nothing planned.</p>'}</div>
      ${full.length>L.length?`<details class="card"><summary style="font-weight:700;cursor:pointer">Whole area this quarter (${full.length})</summary>${full.slice(0,120).map(regRow).join('')}</details>`:''}`}).join('')}`}
const _rs24=registerSheet;registerSheet=function(){const h=_rs24(),c=inspCard();if(!c)return h;const at=h.indexOf('<div class="mchips"');return at>0?h.slice(0,at)+c+h.slice(at):h+c};

render();

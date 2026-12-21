/* Mission 86 · part 6: Activities & Responsibilities.
   Who is responsible for each activity, who is expected to take part, the target set when it was commissioned,
   progress, evidence, barriers and follow-up. Self-driven chains have no target until Mission 86 commissions them. */
const RS6={lc1:'LC1',lc2:'LC2',lc3:'LC3',lc5:'LC5',mp:'MP',rdc:'RDC',owc:'OWC',cimic:'CIMIC'};
NAV.splice(NAV.findIndex(n=>n[0]==='directives')+1,0,['activity','🧭','Activities & Responsibilities']);
let AV=null;
const tgtTxt=d=>d.kind==='scale'?`${d.thr}% of ${d.baseLabel}`:d.kind==='finite'?`${d.count} ${d.unit}`:'One activity, done and reported';
function actRow(d){const f=dirFunnel(D,d),R=(D.dirResp[d.id]||[]),ev=R.filter(r=>r.note||r.n!=null).length,nesc=(D.esc||[]).filter(e=>e.instr===d.id&&e.status!=='Resolved').length;
  const stuck=Math.max(0,f.started-f.reported),notIn=f.notDelivered,pct=f.total?Math.round(f.met/f.total*100):0;
  const fu=[notIn?`${notIn} not reached: resend by SMS`:'',stuck?`${stuck} started, no report yet`:'',nesc?`${nesc} escalation${nesc>1?'s':''} open`:''].filter(Boolean);
  return {d,f,ev,nesc,stuck,notIn,pct,fu}}
function activityDetail(x){const d=x.d,by={};x.f.all.forEach(a=>{const r=a.L.role;(by[r]=by[r]||{n:0,rec:0,start:0,rep:0,met:0});const o=by[r];o.n++;if(a.stage>=2)o.rec++;if(a.stage>=4)o.start++;if(a.stage>=5)o.rep++;if(a.stage>=6)o.met++});
  const notes=(D.dirResp[d.id]||[]).filter(r=>r.note).slice(0,6);
  return `<div class="card" style="border-left:4px solid var(--flag-yellow)"><div class="row"><h3 class="grow" style="margin:0">${esc(d.title)}</h3><button class="btn ghost" data-a="avClose">Close</button></div>
   <div class="sm mut" style="margin:4px 0 10px">${esc(d.by)} · ${d.subs==='all'?'All Mukono':d.subs.map(subName).join(', ')} · Target set when commissioned: <b>${esc(tgtTxt(d))}</b>${d.due?` · due ${esc(d.due)}`:''}</div>
   <table><tr><th>Office</th><th>Responsibility</th><th class="n">Expected</th><th class="n">Received</th><th class="n">Started</th><th class="n">Reported</th><th class="n">Met target</th></tr>
   ${Object.entries(by).map(([r,o])=>{const lv=(RESP[r]||{}).dir?RLEVEL[RESP[r].dir[0]]:RLEVEL.lead;return `<tr><td><b>${RS6[r]||r}</b></td><td><span class="chip ${lv[2]}">${lv[3]} ${lv[0]}</span></td><td class="n">${o.n}</td><td class="n">${o.rec}</td><td class="n">${o.start}</td><td class="n">${o.rep}</td><td class="n"><b>${o.met}</b></td></tr>`}).join('')}</table>
   <h4 style="margin:14px 0 6px">Evidence from leaders</h4>${notes.length?notes.map(r=>`<div class="sm" style="padding:6px 0;border-bottom:1px solid var(--border)"><b>${esc(r.by)}</b> · ${esc(r.status)}${r.n!=null?` · ${r.n}${r.est?' of '+r.est:''}`:''}<br>${esc(r.note)}</div>`).join(''):'<p class="sm mut">No written evidence yet. Simulated leaders report counts only.</p>'}
   <h4 style="margin:14px 0 6px">Barriers and follow-up</h4>${x.fu.length?x.fu.map(t=>`<div class="sm">• ${esc(t)}</div>`).join(''):'<p class="sm mut">Nothing outstanding.</p>'}
   <p class="xs mut" style="margin-top:10px">Mission 86 sees progress and follows up where it stalls. It does not approve each step: leaders act and report directly.</p></div>`}
function chainBlock(L){const acts=allActions(D).filter(a=>a.t===L.n);
  return `<div class="card"><div class="row"><div class="grow"><h3 style="margin:0">${esc(L.n)}</h3><div class="xs mut">${esc(L.cl)} · in season: ${L.when.map(w=>(SEASONS.find(s=>s.id===w)||{n:w}).n.split(' · ')[0]).join(', ')}</div></div><span class="chip c-demo">No target yet · self-driven</span></div>
   <table style="margin-top:8px"><tr><th>Office</th><th>Responsibility</th><th>What their part is</th><th class="n">Logged</th></tr>
   ${Object.entries(L.steps).filter(([,v])=>v[0]!=='view').map(([r,v])=>{const lv=RLEVEL[v[0]],n=acts.filter(a=>a.role===r).length;return `<tr><td><b>${RS6[r]}</b></td><td><span class="chip ${lv[2]}">${lv[3]} ${lv[0]}</span></td><td class="sm">${esc(v[1])}${v[2]?'':' <span class="xs mut">(needs budget)</span>'}</td><td class="n">${n}</td></tr>`}).join('')}</table>
   <div class="row" style="margin-top:8px;gap:8px"><span class="xs mut grow">Targets are set only when this is commissioned, and only for offices that lead it.</span><button class="btn" data-a="layerCommission" data-v="${L.id}">Commission as Priority Action</button></div></div>`}
SECTIONS.activity=function(){const ds=allDirectives(D).filter(d=>!d.closed),X=ds.map(actRow).sort((a,b)=>(b.fu.length-a.fu.length)||(a.pct-b.pct)),sel=AV&&X.find(x=>x.d.id===AV);
  const tot=X.reduce((a,x)=>a+x.f.total,0),met=X.reduce((a,x)=>a+x.f.met,0);
  return `<h1>Activities & Responsibilities</h1><p class="mut">Each activity goes only to the offices that lead or support it. Targets are fixed when an activity is commissioned and the conversation closes when the target is met.</p>
   <div class="grid g4"><div class="card kpi"><b>${X.length}</b><span>activities with targets</span></div><div class="card kpi"><b>${tot.toLocaleString()}</b><span>leaders expected to take part</span></div><div class="card kpi"><b>${tot?Math.round(met/tot*100):0}%</b><span>of assigned leaders met their target</span></div><div class="card kpi"><b>${X.filter(x=>x.fu.length).length}</b><span>activities need follow-up</span></div></div>
   ${sel?activityDetail(sel):''}
   <div class="card"><h3>Commissioned Activities</h3><table><tr><th>Activity</th><th>Responsible offices</th><th>Where</th><th>Target</th><th class="n">Expected</th><th>Progress</th><th class="n">Evidence</th><th>Follow-up</th><th></th></tr>
   ${X.map(x=>`<tr class="${AV===x.d.id?'sel':''}"><td><b>${esc(x.d.short||x.d.title)}</b>${x.d.sample?' <span class="chip c-demo">sample</span>':''}</td><td>${x.d.roles.map(r=>RS6[r]||r).join(', ')}</td><td class="sm">${x.d.subs==='all'?'All Mukono':x.d.subs.length+' sub-count'+(x.d.subs.length>1?'ies':'y')}</td><td class="sm">${esc(tgtTxt(x.d))}</td><td class="n">${x.f.total}</td><td style="min-width:120px"><div class="bar ${x.pct<40?'warn':''}"><i style="width:${x.pct}%"></i></div><span class="xs">${x.f.reported} reported · ${x.f.met} met (${x.pct}%)</span></td><td class="n">${x.ev}</td><td class="sm">${x.fu.length?x.fu.map(esc).join('<br>'):'<span class="mut">None</span>'}</td><td><button class="btn ghost" data-a="avOpen" data-v="${x.d.id}">Details</button></td></tr>`).join('')}</table></div>
   <h2 style="margin-top:20px">Self-driven Work by Office</h2><p class="mut">Steps each office can take without new government money, layered by where its impact is strongest. Leaders log what they did; Mission 86 watches participation.</p>
   ${LAYERS.map(chainBlock).join('')}`};
CX.avOpen=v=>{AV=v;render();window.scrollTo(0,0)};
CX.avClose=()=>{AV=null;render()};
CX.layerCommission=v=>{const L=LAYERS.find(x=>x.id===v);if(!L)return;const leads=Object.entries(L.steps).filter(([,s])=>s[0]==='lead').map(([r])=>r).filter(r=>['lc1','lc2','lc3','lc5','mp','rdc'].includes(r));
  DF={mode:'request',why:L.why,title:L.n,short:L.n.split(':')[0],body:leads.map(r=>`${RS6[r]}: ${L.steps[r][1]}`).join('\n'),roles:leads,subs:'all',atms:L.atms||'',prog:'',chain:'',priority:'Medium',kind:'finite',count:1,unit:'activities',baseLabel:'',thr:30,due:''};
  sec='directives';PANEL=null;render();window.scrollTo(0,0);toast('Draft ready for the offices that lead this. Set the target, then issue it.')};

// ---------- Navigation grouped by the four oversight questions ----------
const NAV_GROUPS=[['','overview'],['Are we making progress?','atms ndp outcomes targets reports'],['What needs coordination?','directives activity escalations requests network commitments actions'],['What is happening?','rankings assets connect duty'],['Who and what is involved?','leaders money jobs innovations exchange']];
(function(){const by=Object.fromEntries(NAV.map(n=>[n[0],n])),order=NAV_GROUPS.flatMap(g=>g[1].split(' ')).filter(k=>by[k]),rest=NAV.filter(n=>!order.includes(n[0]));NAV.splice(0,NAV.length,...order.map(k=>by[k]),...rest)})();
const _r6=render;render=function(){_r6();if(document.querySelector('[data-a=hrole],#cu,#otp')&&!document.querySelector('.copy')){(document.querySelector('.login')||document.querySelector('#root')).insertAdjacentHTML('beforeend','<div class="copy">CivicTrack \u00a9 2026 Odong Stephen Leslie \u00b7 Ordel. All rights reserved.</div>')}const side=document.querySelector('nav.side');if(!side)return;NAV_GROUPS.forEach(([t,keys])=>{if(!t)return;const b=side.querySelector(`[data-v="${keys.split(' ')[0]}"]`);if(b)b.insertAdjacentHTML('beforebegin',`<div class="navgrp">${t}</div>`)})};
render();

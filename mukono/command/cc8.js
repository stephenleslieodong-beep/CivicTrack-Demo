/* CivicTrack · Mission 86 part 8: figures under query (requests for ascertainment).
   Lists every questionable or missing figure for the council, who asked which office, and the answer.
   Mission 86 can raise a request itself, record an office's reply, or mark one for escalation.
   (render() is called by the last part loaded.) */

NAV.splice(NAV.findIndex(n=>n[0]==='targets')+1,0,['figq','❓','Figures to Ascertain']);
(function(){const g=NAV_GROUPS.find(x=>x[1].split(' ').includes('targets'));if(g&&!g[1].includes('figq'))g[1]=g[1].replace('targets','targets figq')})();

SECTIONS.figq=function(){const Q=figQueries(),rows=Q.map(q=>({q,a:ascOf(q.id)})),st=r=>ascState(r.a);
  const open=rows.filter(r=>r.a&&(!r.a.outcome||r.a.outcome==='pending')),over=open.filter(r=>Date.now()-r.a.ts>ASC_DUE_DAYS*864e5),closed=rows.filter(r=>r.a&&r.a.outcome&&r.a.outcome!=='pending');
  const kind={target:'Plan target',figure:'Conflicting figure',missing:'Not published'};
  return head('Figures to Ascertain · '+esc(CN),'Published figures that fail the automatic check, conflict between sources, or are missing. Leaders ask the responsible office to confirm or correct them and record the answer. Figures stay as published until an office confirms or corrects them; corrections are shown beside the original.')+
  `<div class="grid g4">${kpi(Q.length,'figures under query')}${kpi(rows.filter(r=>!r.a).length,'not yet asked','warn')}${kpi(open.length,'awaiting an answer')}${kpi(over.length,'overdue (over '+ASC_DUE_DAYS+' days)',over.length?'bad':'')}</div>
  <div class="card" style="padding:6px 14px"><table><tr><th>Figure</th><th>As published</th><th>Why questioned</th><th>Request</th><th>Answer</th></tr>${rows.map(({q,a})=>{const s=ascState(a);return `<tr>
   <td><b>${esc(q.label)}</b><div class="xs mut">${kind[q.kind]} · ${esc(q.source)}${q.url?` · <a href="${esc(q.url)}" target="_blank" rel="noopener">source</a>`:''}</div></td>
   <td class="sm">${esc(q.value)}</td><td class="xs">${q.check?`<span class="chip ${q.check[1]}">${esc(q.check[0])}</span> `:''}${esc(q.issue)}</td>
   <td class="sm">${a?`<span class="chip ${s[1]}">${esc(s[0])}</span>${a.sample?' <span class="chip c-demo">SAMPLE</span>':''}<div class="xs">${esc(a.by)} → ${esc(a.to)} · ${ago(a.ts)}</div>${a.q?`<div class="xs mut">“${esc(a.q)}”</div>`:''}`:
     `<div class="xs mut">Office: ${esc(q.office)}</div><button class="btn ghost" style="margin-top:4px" data-a="fqAsk" data-v="${esc(q.id)}">Ask the office</button>`}</td>
   <td class="sm">${a&&a.answer?`${esc(a.answer)}${a.newValue?`<div><b>Corrected:</b> ${esc(a.newValue)}</div>`:''}<div class="xs mut">${esc(a.ansBy||'')}</div>`:''}
     ${a&&(!a.outcome||a.outcome==='pending')&&!a.sample?`<div style="margin-top:4px"><select class="in" style="width:170px" id="fo_${esc(q.id)}"><option value="">Outcome…</option>${ASC_OUTCOMES.map(o=>`<option value="${o[0]}">${o[1]}</option>`).join('')}</select> <input class="in" style="width:120px" id="fv_${esc(q.id)}" placeholder="Corrected figure"> <input class="in" style="width:200px" id="fa_${esc(q.id)}" placeholder="What the office said"> <button class="btn ghost" data-a="fqRec" data-v="${esc(q.id)}">Save</button></div>`:''}</td></tr>`}).join('')}</table>
   <div class="src">Sources: ${esc(DDP_SRC)} Offices are contacted by phone, letter or visit; their answers are recorded here by whoever spoke to them.</div></div>`};

CX.fqAsk=v=>{const q=figQueries().find(x=>x.id===v);if(!q)return;ascRequest(v,{by:'Mission 86 · '+(A.title||''),role:'m86',to:q.office,q:q.kind==='missing'?'Please share: '+q.label+'.':'Please confirm or correct: '+q.label+' ('+q.value+'). '+q.issue,needs:q.need});render();toast('Request recorded: follow up with the office')};
CX.fqRec=v=>{const g=x=>document.getElementById(x+v),o=g('fo_').value;if(!o){toast('Choose the outcome');return}const nv=g('fv_').value.trim(),ans=g('fa_').value.trim();
  if(!ans&&o!=='none'){toast('Type what the office said');return}if(o==='corrected'&&!nv){toast('Enter the corrected figure');return}
  ascAnswer(v,{outcome:o,answer:ans||'No answer received.',newValue:nv,ansBy:'Mission 86 · '+(A.title||''),ansRole:'m86'});render();toast('Answer saved: leaders will see it')};

const _tg8=SECTIONS.targets;SECTIONS.targets=function(){const n=figQueries().filter(q=>q.kind==='target').length;
  return _tg8().replace("Every target in Mukono's District Development Plan IV (the district's own plan under NDP IV)",'Every target in the '+esc(DDP))
   .replace('<div class="grid g4">',`<div class="card sm" style="border-left:5px solid var(--warn)">${n} target${n===1?'':'s'} flagged for ascertainment. <button class="btn ghost" data-a="nav" data-v="figq">Open Figures to Ascertain</button></div><div class="grid g4">`)};

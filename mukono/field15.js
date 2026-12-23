/* CivicTrack field app · part 15: request for ascertainment.
   Wherever a questionable or missing figure shows (plan targets, projects, budgets), leaders can ask the
   responsible office to confirm or correct it, record the answer, and escalate to Mission 86 if none comes.
   (render() is called by the last part loaded.) */

const FQ_ANCHORS={'fig:acomai':'Acomai irrigation scheme','fig:sinak':'Sinak and Kaoyangor','fig:tanks':'54 valley dams'};
const fqById=id=>figQueries().find(q=>q.id===id);
function fqRow(q){const s=ascState(ascOf(q.id));return `<button class="list-item" data-a="open" data-v="fq:${esc(q.id)}"><div class="av soft" style="font-size:16px">${q.kind==='missing'?'📭':q.kind==='target'?'🎯':'🔢'}</div><div class="grow"><div class="t1 wrap">${esc(q.label)}</div><div class="t2 wrap">${esc(q.value)}</div></div><span class="chip ${s[1]}">${esc(s[0])}</span></button>`}
function fqSummaryCard(){const Q=figQueries(),asked=Q.filter(q=>ascOf(q.id)).length;if(!Q.length)return '';
  return `<button class="list-item card" style="display:flex;border-left:5px solid var(--warn)" data-a="open" data-v="figq"><div class="av soft" style="font-size:18px">❓</div><div class="grow"><div class="t1">${Q.length} figure${Q.length===1?'':'s'} to ascertain</div><div class="t2 wrap">Published numbers that look wrong, conflict or are missing · ${asked} already asked</div></div></button>`}


// ---------- Census 2024: your area in numbers (UBOS sub-county tables) ----------
function censusSheet(){const C=(typeof CENSUS_ALL!=='undefined')&&CENSUS_ALL[CID];if(!C)return '<div class="card sm">Census figures are not loaded for this council.</div>';
  const d=C.d,pc=(a,b)=>b?Math.round(a/b*100)+'%':'—',n=v=>Number(v).toLocaleString();
  const mine=(scope()||[]).map(id=>(SUB[id]||{}).n).filter(Boolean).map(x=>x.toUpperCase().replace(' TC',' TOWN COUNCIL'));
  const subs=[...C.subs].sort((a,b)=>(mine.includes(b.n.toUpperCase())?1:0)-(mine.includes(a.n.toUpperCase())?1:0)||b.pop-a.pop);
  return `<div class="card"><div class="xs mut">CENSUS 2024 · ${esc(CNF.toUpperCase())}</div><div class="stat"><div><b>${n(d.pop)}</b><span class="xs mut">people</span></div><div><b>${n(d.hh)}</b><span class="xs mut">households</span></div></div>
    ${[['Households in the subsistence economy',pc(d.subsist,d.hh)],['Households that have benefited from PDM',pc(d.pdm,d.hh)],['Households lighting with grid power or solar',pc(d.grid+d.solar,d.hh)],['Households using an improved water source',pc(d.water,d.hh)],['Households practising open defecation',pc(d.opendef,d.hh)],['People aged 10+ who own a mobile phone',n(d.phones)],['People aged 10+ who used the internet',n(d.internet)]].map(([l,v])=>`<div class="row sm" style="margin-top:6px"><span class="grow">${l}</span><b>${v}</b></div>`).join('')}
    ${(typeof CT_COUNCIL!=='undefined'&&CT_COUNCIL&&CT_COUNCIL.census&&CT_COUNCIL.census.refugee_units)?`<p class="xs mut" style="margin:8px 0 0">Includes ${n(CT_COUNCIL.census.refugee_units)} people counted in Bidi Bidi refugee settlement units.</p>`:''}</div>
  <div class="sec">By ${TITLE.sub==='division'?'division':'sub-county'}</div><div class="card" style="padding:2px 12px">${subs.map(s=>`<div class="list-item" style="display:block"><div class="t1">${esc(s.n)}${mine.includes(s.n.toUpperCase())?' <span class="chip c-blue">Your area</span>':''}</div><div class="t2 wrap">${n(s.pop)} people · ${n(s.hh)} households · subsistence ${pc(s.subsist,s.hh)} · PDM ${pc(s.pdm,s.hh)} · open defecation ${pc(s.opendef,s.hh)}</div></div>`).join('')}</div>
  <div class="src">${esc(CENSUS_SRC[0])} · <a href="${CENSUS_SRC[1]}" target="_blank" rel="noopener">tables</a>. Phone and internet figures are counts of people aged 10 and above.</div>`}

const _sh15=sheetHTML;
sheetHTML=function(key){const i=key.indexOf(':'),k=i<0?key:key.slice(0,i),id=i<0?'':key.slice(i+1);let t,b;
  const wrap=()=>`<div class="sheet" data-key="${esc(key)}"><div class="sh-hdr"><button class="ibtn" data-a="back" aria-label="Back">←</button><h2>${esc(t)}</h2></div><div class="sh-body">${b}</div></div>`;
  if(k==='census'){t='Census 2024: Your Area';b=censusSheet();return wrap()}
  if(k==='figq'){t='Figures to Ascertain';const Q=figQueries(),grp=(n,f)=>{const L=Q.filter(f);return L.length?`<div class="sec">${n} (${L.length})</div><div class="card" style="padding:2px 12px">${L.map(fqRow).join('')}</div>`:''};
    b=`<div class="card sm">These figures come from public documents (district plans, budgets, official statements). Each one looks wrong, conflicts with another source, or has not been published. Ask the responsible office to confirm or correct it. The answer is recorded here for every leader and for Mission 86.</div>
    ${grp('Plan targets that need checking',q=>q.kind==='target')}${grp('Figures that conflict',q=>q.kind==='figure')}${grp('Figures not published',q=>q.kind==='missing')}${Q.length?'':'<div class="card sm">No figures are under query for this council.</div>'}`;return wrap()}
  if(k==='fq'){const q=fqById(id);if(!q)return '';t='Request for Ascertainment';const a=ascOf(id),s=ascState(a),x=q.tid?TG[q.tid]:null;
    const top=`<div class="card"><div class="xs mut">${q.kind==='target'?esc(PLAN_LABEL)+' · TARGET FOR 2029/30':q.kind==='missing'?'FIGURE NOT PUBLISHED':'FIGURE UNDER QUERY'}</div><h3 style="margin:4px 0">${esc(q.label)}</h3>
      <div class="sm"><b>As published:</b> ${esc(q.value)}</div>${a&&a.newValue?`<div class="sm"><b>Corrected by the office:</b> ${esc(a.newValue)} <span class="chip c-blue">Correction</span></div>`:''}<div class="src">${esc(q.source)}${q.url?` · <a href="${esc(q.url)}" target="_blank" rel="noopener">source</a>`:''}</div></div>
      <div class="card" style="border-left:5px solid var(--warn)"><div class="row"><b class="grow sm">Why it is questioned</b>${q.check?`<span class="chip ${q.check[1]}">${esc(q.check[0])}</span>`:''}</div><p class="sm" style="margin:6px 0 0">${esc(q.issue)}</p></div>`;
    let body;
    if(!a){body=`<div class="card"><b class="sm">Ask the office to ascertain this figure</b><p class="xs mut" style="margin:4px 0 0">Offices are contacted by phone, letter or visit, not through CivicTrack. Record the request here, then follow up and record what they say.</p>
      <label class="f">Office responsible</label><input class="in" id="fqTo" value="${esc(q.office)}">
      <label class="f">What is needed?</label><div class="checks">${ASC_NEEDS.map(n=>`<label><input type="checkbox" class="fqneed" value="${esc(n)}" ${q.need.includes(n)?'checked':''}>${esc(n)}</label>`).join('')}</div>
      <label class="f">Your question</label><textarea class="in" id="fqQ" rows="3">${esc(q.kind==='missing'?'Please share: '+q.label+'.':'Is "'+q.value+'" correct for '+q.label.charAt(0).toLowerCase()+q.label.slice(1)+'? '+q.issue)}</textarea>
      <button class="btn y" style="margin-top:12px" data-a="fqSend" data-v="${esc(id)}">📨 Record the Request</button></div>`}
    else{body=`<div class="card"><div class="row"><b class="grow sm">Request</b><span class="chip ${s[1]}">${esc(s[0])}</span>${a.sample?' <span class="chip c-demo">SAMPLE</span>':''}</div>
        <div class="sm" style="margin-top:6px">${esc(a.by)} asked <b>${esc(a.to)}</b> · ${ago(a.ts)}</div>${a.needs&&a.needs.length?`<div class="xs mut">Needed: ${a.needs.map(esc).join(' · ')}</div>`:''}${a.q?`<p class="sm" style="margin:6px 0 0">“${esc(a.q)}”</p>`:''}</div>
      ${a.answer||a.outcome?`<div class="card" style="background:var(--info-bg)"><b class="sm">What the office said</b><p class="sm" style="margin:4px 0 0">${esc(a.answer||'')}</p>${a.newValue?`<div class="sm"><b>Corrected figure:</b> ${esc(a.newValue)}</div>`:''}<div class="xs mut">Recorded by ${esc(a.ansBy||'')}${a.ansTs?' · '+ago(a.ansTs):''}</div></div>`:''}
      ${!a.outcome||a.outcome==='pending'?`<div class="card"><b class="sm">Record the office's answer</b><label class="f">Outcome</label><select class="in" id="fqO"><option value="">Choose…</option>${ASC_OUTCOMES.map(o=>`<option value="${o[0]}">${o[1]}</option>`).join('')}</select>
        <label class="f">Corrected figure (if any)</label><input class="in" id="fqV" placeholder="e.g. 8 million litres"><label class="f">What they said</label><textarea class="in" id="fqA" rows="2" placeholder="Who you spoke to, and what they said"></textarea>
        <button class="btn y sm" style="margin-top:10px" data-a="fqAns" data-v="${esc(id)}">Save the Answer</button></div>`:''}
      ${(!a.outcome||a.outcome==='pending'||a.outcome==='none')&&!a.sample?escBlock('asc',id,q.label,{n:a.to},a.ts):''}`}
    b=top+body+`<p class="xs mut">The figure stays as published until the office confirms or corrects it. A correction is shown beside the original, never in place of it.</p>`;return wrap()}
  let h=_sh15(key);
  if(typeof h!=='string'||!h)return h;
  if(k==='tgt'&&TG[id]){const qid='tgt:'+id,q=fqById(qid),a=ascOf(qid),s=ascState(a);
    const card=`<div class="card sm" style="border-left:5px solid var(--warn)"><b>Is this figure right?</b> ${a?`<span class="chip ${s[1]}">${esc(s[0])}</span>`:''}${a&&a.newValue?`<div><b>Corrected by the office:</b> ${esc(a.newValue)}</div>`:''}<br>${q?'The automatic check flags this target.':'If you think this target is wrong, ask the District Planner to confirm or correct it.'}<div style="margin-top:8px"><button class="btn ${q?'y':'ghost'} sm" data-a="open" data-v="fq:${qid}">${a?'Open the Request':'Request Ascertainment'}</button></div></div>`;
    h=h.replace(/<\/div><\/div>\s*$/,card+'</div></div>')}
  if(k==='targets')h=h.replace('<div class="sh-body">','<div class="sh-body">'+fqSummaryCard());
  if(k==='tools')h=h.replace(/(<div class="sec">Tools<\/div><div class="card" style="padding:2px 12px">)/,`$1<button class="list-item" data-a="open" data-v="figq"><div class="av soft" style="font-size:18px">❓</div><div class="grow"><div class="t1">Figures to ascertain</div><div class="t2 wrap">Ask offices to confirm or correct published numbers</div></div></button><button class="list-item" data-a="open" data-v="census"><div class="av soft" style="font-size:18px">👥</div><div class="grow"><div class="t1">Census 2024: your area</div><div class="t2 wrap">People, households, subsistence, PDM, water and phones by sub-county</div></div></button>`);
  // flag curated figures wherever they appear
  const anchors=Object.entries(FQ_ANCHORS).filter(([qid,txt])=>h.includes(txt)&&fqById(qid));
  if(anchors.length){const tp=document.createElement('template');tp.innerHTML=h;
    anchors.forEach(([qid,txt])=>{const els=[...tp.content.querySelectorAll('.list-item,li,.card')].filter(e=>e.textContent.includes(txt));const el=els.filter(e=>!els.some(o=>o!==e&&e.contains(o)))[0];if(!el)return;
      const s=ascState(ascOf(qid)),d=document.createElement('div');d.innerHTML=`<button class="btn ghost sm" style="margin-top:6px" data-a="open" data-v="fq:${qid}">❓ ${ascOf(qid)?esc(s[0]):'Figure under query · Request ascertainment'}</button>`;el.appendChild(d.firstChild)});
    h=tp.innerHTML}
  return h};

// target rows carry the request status
const _tgtRow15=tgtRow;tgtRow=function(x){const h=_tgtRow15(x),c=ascChip('tgt:'+x.id);return c?h.replace('</div></div>',`</div><div style="margin-top:4px">${c}</div></div>`):h};

EXT.fqSend=v=>{const to=($('#fqTo')?.value||'').trim(),q=($('#fqQ')?.value||'').trim(),needs=[...document.querySelectorAll('.fqneed:checked')].map(x=>x.value);
  if(!to||!q){toast('Fill in the office and your question');return}if(!needs.length){toast('Tick what is needed');return}
  ascRequest(v,{by:byLine(),role:role(),uk:uKey(),to,q,needs,sub:scope()[0]});refreshTop();toast('Request recorded ✓ follow up with the office and record their answer')};
EXT.fqAns=v=>{const o=$('#fqO').value;if(!o){toast('Choose the outcome');return}const ans=($('#fqA')?.value||'').trim(),nv=($('#fqV')?.value||'').trim();
  if(!ans&&o!=='none'){toast('Write what the office said');return}if(o==='corrected'&&!nv){toast('Enter the corrected figure');return}
  const q=fqById(v);ascAnswer(v,{outcome:o,answer:ans||'No answer received.',newValue:nv,ansBy:byLine(),ansRole:role(),office:q?q.office:''});refreshTop();toast('Answer saved ✓ every leader and Mission 86 can see it')};
const _escSend15=EXT.escSend;EXT.escSend=v=>{const [type,refId]=v.split('|');if(type!=='asc')return _escSend15(v);const a=ascOf(refId),q=fqById(refId);
  D.esc.unshift({id:'es'+Date.now(),type:'req',refId,subject:'Ascertain: '+(q?q.label:refId),reason:($('#escR')?.value||'').trim()||'No answer from the office',raisedBy:{uk:uKey(),by:byLine(),role:role(),sub:scope()[0]},against:{n:a?a.to:'',t:'District office',inApp:false},status:'Open',log:[],ts:Date.now()});save();refreshTop();toast('Escalated ✓ Mission 86 will follow up')};

// Messages: the requester (and the LC5, RDC and MPs, who see the whole council) follow each request
const _thr15=threads;threads=function(){const T=_thr15();if(!S.user)return T;const me=uKey(),wide=['lc5','rdc','mp'].includes(role());
  figQueries().forEach(q=>{const a=ascOf(q.id);if(!a||a.sample&&!wide)return;if(a.uk!==me&&!wide)return;const s=ascState(a),done=a.outcome&&a.outcome!=='pending';
    T.push({key:'fq:'+q.id,ic:'❓',c:'var(--warn-ink)',title:'Ascertain: '+q.label,sub:'Cluster 4 · Governance › Development Plan Implementation',ts:a.ansTs||a.ts,snip:a.answer?`${a.to}: ${a.answer}`:`Asked ${a.to} · ${ago(a.ts)}`,st:{done,label:s[0],cls:s[1]},unread:!!a.ansTs&&a.uk===me&&!(S.seenFq||[]).includes(q.id+a.ansTs)})});
  return T.sort((x,y)=>y.ts-x.ts)};
const _thrClick15=EXT.thr;EXT.thr=(v,el)=>{if(v.startsWith('fq:')){const a=ascOf(v.slice(3));if(a&&a.ansTs)S.seenFq=[...new Set([...(S.seenFq||[]),v.slice(3)+a.ansTs])]}_thrClick15(v,el)};

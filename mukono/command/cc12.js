/* Mission 86 hub, v12: smart outcome checks (answers in words and ranges) in the register and the ground data;
   numbers reported as exact figures where leaders gave them, followed by the range. */
const _gr12=groundRows;groundRows=function(){const R=_gr12().filter(r=>!(r.kind==='Facility check'&&r.value==='0 of 0'));
  // replies: exact figure (if any) followed by the range the leader tapped
  const resp={};allDirectives(D).forEach(d=>dirResponses(D,d.id).forEach(r=>{resp[(d.short||d.title)+'|'+new Date(r.ts).toISOString().slice(0,10)+'|'+(r.role||'')]=r}));
  R.forEach(row=>{if(/^Reply to/.test(row.kind)){const r=resp[row.item+'|'+row.date+'|'+row.seat];if(r&&r.nR)row.value=(r.n!=null?r.n+' ':'')+'(range '+r.nR+')'}
    if(row.kind==='Asset outcome check'){/* rebuilt below */}});
  const out=R.filter(r=>r.kind!=='Asset outcome check'),all=[...REG,...XD('regOwn',[])];
  Object.entries(XD('regChecks',{})).forEach(([id,h])=>{const it=all.find(i=>i.id===id)||(typeof ASSETS!=='undefined'?ASSETS.find(a=>a.id===id):null)||(typeof PROJECTS!=='undefined'?PROJECTS.find(p=>p.id===id):null);if(!it)return;
    h.forEach(c=>{const kind=c.kind||smartKind(it),pg={health:'Human Capital Development',school:'Human Capital Development',water:'Human Capital Development',road:'Integrated Transport Infrastructure & Services',secroad:'Governance & Security',livewater:'Natural Resources, Environment, Climate Change, Land & Water',env:'Natural Resources, Environment, Climate Change, Land & Water',market:'Private Sector Development',landing:'Agro-Industrialisation',agro:'Agro-Industrialisation',energy:'Sustainable Energy Development'}[kind]||'';
      out.push({date:new Date(c.ts).toISOString().slice(0,10),council:CN,sub:(SUB[c.sub]||{}).n||c.sub||'',seat:c.role||'',kind:'Asset outcome check',item:it.n,programme:pg,cluster:'',value:c.txt||(c.ans?smartText(kind,c.ans):''),unit:'answers (ranges)',status:c.status,proof:(c.photos||[]).length?c.photos.length+' stamped photo(s)':(c.note?'note':''),sample:''})})});
  return out};
// Register: what assets deliver, from the smart checks
const _reg12=SECTIONS.register;SECTIONS.register=function(){let h=_reg12();const all=[...REG,...XD('regOwn',[])],checks=Object.entries(XD('regChecks',{})).flatMap(([id,hh])=>hh.map(c=>({...c,it:all.find(i=>i.id===id)}))).filter(c=>c.it);
  const kinds=[...new Set(checks.map(c=>c.kind||smartKind(c.it)))];
  const rows=kinds.map(k=>{const S=SMART[k]||SMART.other,cs=checks.filter(c=>(c.kind||smartKind(c.it))===k);
    return `<div class="card"><h3 style="margin:0 0 6px">${esc(S.why.split('.')[0])} · ${cs.length} check${cs.length>1?'s':''}</h3>${S.q.map(([q,txt,opts,flag])=>{const n=opts.map((o,i)=>cs.filter(c=>c.ans&&(flag===2?(c.ans[q]||[]).includes(i):c.ans[q]===i)).length),tot=n.reduce((a,b)=>a+b,0);
      return tot?`<div class="sm" style="margin:6px 0"><b>${esc(txt)}</b> ${opts.map((o,i)=>n[i]?`${esc(o)} <b>${n[i]}</b>`:'').filter(Boolean).join(' · ')}${bar(n[0],tot,'var(--ok)')}</div>`:''}).join('')}</div>`}).join('');
  const a=h.indexOf('<h3 style="margin:14px 0 6px">What the assets deliver'),b=h.indexOf('<div class="card"><div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center"><h3 style="margin:0;flex:1">Register');
  const block=rows?`<h3 style="margin:14px 0 6px">What the assets deliver (from checks)</h3>${rows}`:`<div class="card sm">No outcome checks yet. Leaders check from the Asset Register in their app; results appear here and in Ground Data for Planners.</div>`;
  if(b>0){const s=a>0?a:h.lastIndexOf('<div class="card sm">No outcome checks yet',b);if(s>0&&s<b)h=h.slice(0,s)+block+h.slice(b)}
  return h};

render();

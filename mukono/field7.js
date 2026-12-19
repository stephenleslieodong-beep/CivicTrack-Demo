/* CivicTrack field app · part 7: revenue enablers in the LC3 revenue plan. Loaded last. */
const planSet=p=>!!(p&&p.target&&Object.values(p.target).some(Boolean));
const _sh9=sheetHTML;
sheetHTML=function(key){let h=_sh9(key);if(!key.startsWith('revplan'))return h;
  const sub=key.split(':')[1]||scope()[0],p=revPlan(D,sub),mine=role()==='lc3'&&scope().includes(sub),en=p?.en||{},rd=revReadiness(p);
  const link={income:['open','tools','🧰 Opportunities'],infra:['newReport','issue','📷 Report a problem'],access:['newReport','issue','📷 Report a road'],newsrc:['newReport','project','📷 Record a site']};
  const blk=`<div class="card" style="border-left:5px solid ${rd>=70?'var(--ok)':rd>=35?'var(--warn)':'var(--bad)'}"><div class="row"><b class="grow">Revenue Enablers · ${rd}% ready</b>${exI('localrev')}</div>
    <p class="sm" style="margin:4px 0 6px">Before asking people for more, make it possible for them to pay: systems that collect fairly, incomes that let people pay, and trust that the money is used well.</p><div class="bar ${rd<35?'warn':''}"><i style="width:${rd}%"></i></div>
    ${Object.entries(REV_EN_GRP).map(([g,gn])=>`<div class="sec" style="padding-left:0">${gn}</div>${REV_ENABLERS.filter(e=>e.grp===g).map(e=>{const st=en[e.id]||'Not started',S2=REV_EN_ST.find(s=>s[0]===st);return `<div class="enrow"><div class="grow"><div class="sm" style="font-weight:700">${esc(e.n)}</div><div class="xs mut">${esc(e.d)}</div><div class="xs" style="color:#1d5fa8">Supports: ${e.src.map(s=>REV_SOURCES.find(x=>x[0]===s)?.[1]).join(', ')}</div>${link[e.id]?`<button class="btn ghost sm" style="margin-top:4px" data-a="${link[e.id][0]}" data-v="${link[e.id][1]}">${link[e.id][2]}</button>`:''}</div>${mine?`<select class="in ensel" data-en="${e.id}" style="width:auto;padding:6px">${REV_EN_ST.map(s=>`<option ${s[0]===st?'selected':''}>${s[0]}</option>`).join('')}</select>`:`<span class="chip ${S2[2]}">${st}</span>`}</div>`}).join('')}`).join('')}
    ${mine?`<label class="f">Next step and who leads it</label><input class="in" id="enNote" value="${esc(p?.enNote||'')}" placeholder="e.g. Sub-county chief to finish the trader register by 31 January"><button class="btn y" style="margin-top:10px" data-a="enSave" data-v="${sub}">Save Enablers</button>`:(p?.enNote?`<div class="sm" style="margin-top:8px"><b>Next step:</b> ${esc(p.enNote)}</div>`:'')}
    <div class="src">${esc(REV_EN_BASIS)} NDP IV, p. 257.</div></div>`;
  const m=h.indexOf('the plan (UGX millions a year)');let at=m>0?h.lastIndexOf('<div class="card">',m):h.lastIndexOf('</div></div>');
  return h.slice(0,at)+blk+h.slice(at)};
EXT.enSave=v=>{const p=D.revPlans[v]||(D.revPlans[v]={by:byLine(),uk:uKey(),ts:Date.now(),base:{},target:{},ideas:[]});p.en={};document.querySelectorAll('.ensel').forEach(s=>p.en[s.dataset.en]=s.value);p.enNote=($('#enNote')?.value||'').trim();p.enTs=Date.now();save();refreshTop();toast(`Enablers saved ✓ ${revReadiness(p)}% ready`)};

// Messages: target prompt only when no targets; then a running thread on enablers
const _thr7=threads;
threads=function(){let T=_thr7();if(!S.user||role()!=='lc3')return T;const sub=scope()[0],p=revPlan(D,sub);
  T=T.filter(t=>!(t.key.startsWith('revplan:')&&planSet(p)));
  if(planSet(p)){const rd=revReadiness(p),next=REV_ENABLERS.find(e=>(p.en||{})[e.id]!=='In place');
    T.push({key:'revplan:'+sub,ic:'🧱',c:'#1f8a4c',title:'Revenue enablers: '+subName(sub),sub:'Cluster 3 · Social Development › Regional Development',ts:p.enTs||p.ts,snip:rd===100?'All enablers in place. Keep them working.':`${rd}% ready · Next: ${next.n.toLowerCase()}${p.enNote?' · '+p.enNote:''}`,st:rd===100?{done:true,label:'Ready',cls:'c-ok'}:{done:false,label:rd+'% ready',cls:rd>=35?'c-warn':'c-bad'}})}
  return T.sort((a,b)=>b.ts-a.ts)};
render();
window.addEventListener('popstate',()=>document.querySelector('.lomodal')?.remove(),true);document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelector('.lomodal')?.remove()});

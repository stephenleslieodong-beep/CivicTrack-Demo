/* Mission 86 hub, v11: full asset register with outcomes, and asset checks in the ground data. */
const H_RG={t:'all'};
const hRegChecks=()=>XD('regChecks',{});
const hRegStatus=it=>{const c=(hRegChecks()[it.id]||[])[0];if(c)return c.status;if(it.st0==='Functional')return 'Working well';if(it.st0==='Closed')return 'Not working';if(it.st0==='Under construction'||it.st0==='Not yet built')return it.st0;return 'Status not known'};
const hRegEra=it=>{const u=XD('regEra',{})[it.id];return u!=null?+u:it.era};
const H_RGCOL={'Working well':'var(--ok)','Partly working':'var(--warn-ink)','Not working':'var(--bad)','Status not known':'var(--n-400)','Under construction':'var(--info,#2f6fb3)','Not yet built':'var(--n-400)',"Can't find it":'var(--bad)'};
SECTIONS.register=function(){const own=XD('regOwn',[]).filter(x=>x.council===REG_COUNCIL),all=[...REG,...own],sn=s=>(SUB[s]||{}).n||'Sub-county not stated';
  const by=f=>{const m={};all.forEach(i=>{const k=f(i);m[k]=(m[k]||0)+1});return m};
  const st=by(hRegStatus),past=all.filter(i=>isPastNDP(hRegEra(i))),pastBad=past.filter(i=>['Not working','Partly working','Status not known'].includes(hRegStatus(i)));
  const L=all.filter(i=>H_RG.t==='all'?true:H_RG.t==='past'?isPastNDP(hRegEra(i)):H_RG.t==='bad'?['Not working','Partly working',"Can't find it"].includes(hRegStatus(i)):i.k===H_RG.t);
  const checks=Object.entries(hRegChecks()).flatMap(([id,h])=>h.map(c=>({...c,it:all.find(i=>i.id===id)}))).filter(c=>c.it).sort((a,b)=>b.ts-a.ts);
  const src=REG_SRC[REG_COUNCIL]||['',''];
  // what each outcome question shows across checked assets
  const outRows=Object.entries(REG_OUT).map(([k,O])=>{const cs=checks.filter(c=>c.it.k===k);if(!cs.length)return '';
    return `<div class="card"><h3 style="margin:0 0 6px">${REG_TYPES[k].ic} ${esc(REG_TYPES[k].n)} · ${cs.length} check${cs.length>1?'s':''}</h3>${O.q.map(([q,txt,ans])=>{const n=ans.map((a,i)=>cs.filter(c=>c.ans&&c.ans[q]===i).length),tot=n.reduce((a,b)=>a+b,0);
      return tot?`<div class="sm" style="margin:6px 0"><b>${esc(txt)}</b> ${ans.map((a,i)=>`${esc(a)} <b>${n[i]}</b>`).join(' · ')}${bar(n[0],tot,'var(--ok)')}</div>`:''}).join('')}</div>`}).join('');
  return head('Asset Register · '+esc(CN),'Every school, health facility, road, water point and market. Assets are outputs: the register shows what they deliver, from leaders\' checks on the ground.')+
   `<div class="grid g4">${kpi(all.length.toLocaleString(),'assets listed'+(REG_COVER[REG_COUNCIL]==='full'?' (council reports)':' (partial)'))}${kpi((st['Status not known']||0).toLocaleString(),'not yet checked')}${kpi(((st['Not working']||0)+(st['Partly working']||0)).toLocaleString(),'need attention')}${kpi(past.length.toLocaleString(),'🏛 built under NDP I–III')}</div>
    ${past.length?`<div class="card" style="border-left:5px solid var(--flag-yellow);background:#fffbe6"><b>🏛 Built under NDP I–III: ${past.length} assets, ${pastBad.length} not confirmed working.</b><p class="sm" style="margin:4px 0 0">Government has already paid for these. Confirming they deliver is the cheapest growth. <button class="btn ghost sm" data-a="hrg" data-v="past">Show them</button></p></div>`:''}
    <div class="grid g2"><div class="card"><h3 style="margin:0 0 6px">By type</h3>${Object.entries(REG_TYPES).map(([k,T])=>{const n=all.filter(i=>i.k===k).length;return n?`<div class="sm" style="margin:6px 0">${T.ic} ${esc(T.n)} · <b>${n}</b>${bar(n,all.length,'var(--g)')}</div>`:''}).join('')}</div>
     <div class="card"><h3 style="margin:0 0 6px">By status</h3>${Object.entries(st).sort((a,b)=>b[1]-a[1]).map(([k,n])=>`<div class="sm" style="margin:6px 0">${esc(k)} · <b>${n}</b>${bar(n,all.length,H_RGCOL[k]||'var(--n-400)')}</div>`).join('')}</div></div>
    ${outRows?`<h3 style="margin:14px 0 6px">What the assets deliver (from checks)</h3>${outRows}`:`<div class="card sm">No outcome checks yet. Leaders check from the Asset Register in their app; results appear here and in Ground Data for Planners.</div>`}
    <div class="card"><div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center"><h3 style="margin:0;flex:1">Register</h3>${[['all','All'],['bad','Need attention'],['past','🏛 NDP I–III'],...Object.entries(REG_TYPES).map(([k,T])=>[k,T.ic+' '+T.n])].map(([k,l])=>`<button class="btn ${H_RG.t===k?'y':'ghost'} sm" data-a="hrg" data-v="${k}">${esc(l)}</button>`).join('')}</div>
     <table class="tbl" style="margin-top:8px"><thead><tr><th>Asset</th><th>Type</th><th>Where</th><th>Status</th><th>Built</th><th>Last check</th></tr></thead><tbody>${L.slice(0,200).map(i=>{const c=(hRegChecks()[i.id]||[])[0],e=hRegEra(i);
      return `<tr><td>${esc(i.n)}${i.own==='Added by a leader'?' <span class="chip c-demo">added</span>':''}</td><td>${esc(REG_TYPES[i.k]?.t||i.k)}${i.lvl?' · '+esc(i.lvl):''}${i.km?' · '+esc(i.km):''}</td><td>${esc(sn(i.sub))}</td><td><span class="chip" style="background:${H_RGCOL[hRegStatus(i)]};color:#fff">${esc(hRegStatus(i))}</span></td><td>${e!=null&&NDP_ERA[e]?(isPastNDP(e)?'🏛 ':'')+esc(NDP_ERA[e].split(' (')[0]):'<span class="mut">Not recorded</span>'}</td><td class="xs">${c?esc(c.by)+' · '+ago(c.ts):'<span class="mut">None</span>'}</td></tr>`}).join('')}</tbody></table>
     ${L.length>200?`<p class="xs mut">Showing 200 of ${L.length}. Filter by type.</p>`:''}
     <p class="xs mut">Source: <a href="${esc(src[1])}" target="_blank" rel="noopener">${esc(src[0])}</a>${REG_COUNCIL==='kotido'||REG_COUNCIL==='moroto'?`; security roads: <a href="${REG_SRC.secroads[1]}" target="_blank" rel="noopener">${REG_SRC.secroads[0]}</a>`:''}. Seed-school dates are ESTIMATE (from the programme). Checks are <span class="chip c-demo">DEMO</span> until real.</p></div>`};
CX.hrg=v=>{H_RG.t=v;render()};
// asset checks become ground data
const _gr11=groundRows;groundRows=function(){const R=_gr11(),pn={h:'Human Capital Development',s:'Human Capital Development',ss:'Human Capital Development',rp:'Integrated Transport Infrastructure & Services',rs:'Governance & Security',w:'Human Capital Development',m:'Private Sector Development'};
  const all=[...REG,...XD('regOwn',[])];Object.entries(hRegChecks()).forEach(([id,h])=>{const it=all.find(i=>i.id===id);if(!it)return;const O=REG_OUT[it.k]||REG_OUT.m;
    h.forEach(c=>R.push({date:new Date(c.ts).toISOString().slice(0,10),council:CN,sub:(SUB[c.sub]||{}).n||c.sub||'',seat:c.role||'',kind:'Asset outcome check',item:it.n,programme:pn[it.k]||'',cluster:pn[it.k]==='Governance & Security'?'Governance':pn[it.k]==='Integrated Transport Infrastructure & Services'?'Enablers':pn[it.k]==='Private Sector Development'?'Production & Value Addition':'Social Development',
      value:O.q.filter(q=>c.ans&&c.ans[q[0]]!=null).map(q=>q[0]+': '+q[2][c.ans[q[0]]]).join('; '),unit:'answers',status:c.status,proof:c.note?'note':'',sample:''}))});return R};
NAV.push(['register','🏫','Asset Register']);
(function(){const g=NAV_GROUPS.find(x=>x[1].split(' ').includes('assets'));const i=NAV.findIndex(n=>n[0]==='register');if(i<0||!g)return;const it=NAV.splice(i,1)[0];
  g[1]=g[1].replace('assets','register assets');const j=NAV.findIndex(n=>n[0]==='assets');NAV.splice(j<0?NAV.length:j,0,it);
  const a=NAV.find(n=>n[0]==='assets');if(a)a[2]='Big Projects and Investments'})();

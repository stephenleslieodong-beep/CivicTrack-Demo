/* Mission 86 hub, v18: NDP IV in the field.
   For each NDP IV High Impact Project that touches the councils in view: where it is built (host councils, who monitor),
   which councils are in its catchment (who can benefit), and what leaders have reported on it. */
const _cs15=councilSummary;councilSummary=function(){const s=_cs15();const by={};
  [...(D.reports||[]),...(D.actions||[])].forEach(r=>{if(r.nf){by[r.nf]=by[r.nf]||{rep:0,acc:0,adv:0};by[r.nf].rep++;if(r.k==='issue')by[r.nf].acc++;if(/local content|local labour|shared information/i.test(r.t||r.rt||''))by[r.nf].adv++}});
  allDirectives(D).filter(d=>d.nf).forEach(d=>{const n=dirResponses(D,d.id).length;if(n){by[d.nf]=by[d.nf]||{rep:0,acc:0,adv:0};by[d.nf].rep+=n}});
  s.nf=by;s.v19=1;return s};
(function(){try{COUNCILS.forEach(c=>{const s=getSummary(c.id);if(s&&!s.v19&&c.id!==CID)localStorage.removeItem(SUMKEY(c.id))})}catch(e){}})();
if(typeof SUMMARY_MODE!=='undefined'&&SUMMARY_MODE){try{storeSummary()}catch(e){}}
function nfBoard(cs){const ids=new Set(cs.map(c=>c.id));const rows=NF_HIP.map(it=>{const hosts=(it.hosts||[]).filter(h=>ids.has(h)),catchs=cs.filter(c=>nfRole(it,c.id).r==='catch');if(!hosts.length&&!catchs.length)return null;
   let rep=0,acc=0,adv=0;cs.forEach(c=>{const s=c.id===CID?councilSummary():getSummary(c.id),x=s&&s.nf&&s.nf[it.id];if(x){rep+=x.rep;acc+=x.acc;adv+=x.adv}});return {it,hosts,catchs,rep,acc,adv}}).filter(Boolean);
  if(!rows.length)return '';
  return `<div class="card"><h3 style="margin:0">NDP IV in the field</h3><p class="xs mut" style="margin:2px 0 8px">NDP IV High Impact Projects that touch these councils. Host councils monitor progress and keep neighbouring areas informed. Catchment councils share what is coming and where to apply, report on access, and advocate for local content. Counts are leaders' reports in CivicTrack.</p>
   <div style="overflow-x:auto"><table class="sm" style="width:100%"><tr><th style="text-align:left">Project</th><th style="text-align:left">Built in (monitors)</th><th style="text-align:left">Catchment (can benefit)</th><th>Reports</th><th>Access</th><th>Information shared and advocacy</th></tr>
   ${rows.map(r=>`<tr><td><b>${esc(r.it.n)}</b><div class="xs mut">${esc(r.it.where||'')}</div></td><td>${r.hosts.map(h=>esc(CNAME((COUNCILS.find(c=>c.id===h)||{}).short||h))).join(', ')||'<span class="mut">Outside these councils</span>'}</td><td>${r.catchs.map(c=>esc(CNAME(c.short||c.n))).join(', ')||'—'}</td><td class="n">${r.rep}</td><td class="n">${r.acc}</td><td class="n">${r.adv}</td></tr>`).join('')}</table></div>
   <p class="xs mut" style="margin:6px 0 0">Catchment: the sub-region for big projects at one site, the districts along the route for roads, railways, power lines and the pipeline, and the area a hospital serves. Source: NDP IV, Table 3.5 High Impact Projects (NPA, March 2025).</p></div>`}
const _nat15=SECTIONS.national;SECTIONS.national=function(){const h=_nat15(),b=nfBoard(natRows().map(r=>r.c));const a=h.indexOf('<h2 style="margin:18px 0 6px">Councils compared</h2>');return a>0?h.slice(0,a)+b+h.slice(a):h+b};
const _ov15=SECTIONS.overview;SECTIONS.overview=function(){const c=COUNCILS.find(x=>x.id===CID);return _ov15()+(c?nfBoard([c]):'')};

/* Mission 86 hub, v14
   1. Every indicator shows exactly what it measures (definition, good result, method, evidence, frequency, data basis).
   2. Councils are compared on progress toward their OWN targets against the time gone in the plan, not ranked on raw numbers.
   3. Messages carry a kind and a source; "directive" is kept for formal instructions along a reporting line.
   4. Ground data shows whether each record is Observed, Reported or Verified.
   5. Exports carry the definitions and the journeys. */

// ---------- summaries from other councils must carry v14 values ----------
const _cs14=councilSummary;councilSummary=function(){const s=_cs14();s.v14=1;return s};
(function(){try{COUNCILS.forEach(c=>{const s=getSummary(c.id);if(s&&!s.v14&&c.id!==CID)localStorage.removeItem(SUMKEY(c.id))})}catch(e){}})();
if(typeof SUMMARY_MODE!=='undefined'&&SUMMARY_MODE){try{storeSummary()}catch(e){}}

// ---------- 1. what each indicator measures ----------
function defCard(I,v){const d=I.def;if(!d)return '';const row=(a,b)=>b?`<div class="brow" style="display:grid;grid-template-columns:120px 1fr;gap:8px;margin:4px 0"><span class="xs mut" style="font-weight:700">${a}</span><span class="sm">${esc(b)}</span></div>`:'';
  return `<details class="defc" style="margin-top:8px;border-top:1px solid #eee;padding-top:6px" open><summary class="sm" style="font-weight:800;cursor:pointer">What this measures</summary>
    ${row('Measures',d.what)}${row('Counts as good',d.good)}${row('Who or what is counted',d.count)}${row('When',d.when)}${row('How',d.method)}${row('Evidence',d.evidence)}${row('How often',d.freq)}${row('Area',IND_AREA)}${row('Link to the NSI',d.link||'')}
    ${row('Data basis',v?indBasis(v):'')}</details>`}
const _ib14=indicatorBoard;indicatorBoard=function(cs,opts){let h=_ib14(cs,opts);const pri=indPriority().map(p=>p[0]).filter(id=>indById(id));
  const sel=IND_SEL.id&&indById(IND_SEL.id)?IND_SEL.id:(pri[0]||'water_work'),I=indById(sel);
  let w=0,s=0,live=0;cs.forEach(c=>{const v=indOf(c)[sel];if(v){w+=c.pop;s+=v.v*c.pop;live+=v.live}});const v=w?{v:Math.round(s/w),live}:null;
  const at=h.indexOf('</p>',h.indexOf('Informs NSI:'));if(at>0)h=h.slice(0,at+4)+defCard(I,v)+h.slice(at+4);
  const defs=`<details style="margin-top:10px"><summary class="sm" style="font-weight:800;cursor:pointer">How each indicator is measured</summary><div style="overflow-x:auto"><table class="sm"><tr><th>Indicator</th><th>Counts as good</th><th>How</th><th>How often</th><th>Evidence</th></tr>
    ${INDS.filter(i=>i.def&&(!i.only||cs.some(c=>i.only.includes(c.id)))).map(i=>`<tr><td><b>${i.ic} ${esc(i.n)}</b><div class="xs mut">${esc(i.def.what)}</div></td><td class="xs">${esc(i.def.good)}</td><td class="xs">${esc(i.def.method)}</td><td class="xs">${esc(i.def.freq)}</td><td class="xs">${esc(i.def.evidence)}</td></tr>`).join('')}</table></div></details>`;
  const end=h.lastIndexOf('</div>');return end>0?h.slice(0,end)+defs+h.slice(end):h+defs};

// ---------- 2. each council's own journey ----------
function councilJourney(c){const v=indOf(c);return INDS.map(i=>{const x=v[i.id];if(!x)return null;const j=indJourney(c.id,i.id,x.v);return j?{i,j,x}:null}).filter(Boolean)}
const jBar=J=>{const n=J.length||1,cnt=k=>J.filter(x=>x.j.status===k).length;return `<div style="display:flex;height:16px;border-radius:6px;overflow:hidden;background:#eee">${['reached','on','behind','back'].map(k=>cnt(k)?`<div title="${J_LBL[k][0]}: ${cnt(k)}" style="flex:${cnt(k)};background:${J_LBL[k][1]}"></div>`:'').join('')}</div>`};
function jDetail(J){return `<table class="sm" style="width:100%;margin-top:6px"><tr><th style="text-align:left">Indicator</th><th>Start</th><th>Now</th><th>Target</th><th style="text-align:left">Progress</th></tr>${J.map(({i,j,x})=>`<tr><td>${i.ic} ${esc(i.n)}<div class="xs mut">${esc(j.src)} · ${esc(indBasis(x))}</div></td><td class="n">${j.b}%</td><td class="n"><b>${x.v}%</b></td><td class="n">${j.t}%</td>
   <td><span class="chip" style="background:${J_LBL[j.status][1]};color:#fff">${J_LBL[j.status][0]}</span><div class="xs mut">${j.status==='reached'?'At or past the target':j.prog<0?`Moved back ${Math.min(99,-j.prog)}% from the start; ${j.gone}% of the ${j.kind==='quarter'?'quarter':'plan time'} gone`:`${j.prog}% of the way, ${j.gone}% of the ${j.kind==='quarter'?'quarter':'plan time'} gone`}</div></td></tr>`).join('')}</table>`}
function journeyBoard(cs){const regs=[...new Set(cs.map(c=>c.region))];const legend=`<div class="xs" style="display:flex;gap:12px;flex-wrap:wrap;margin:6px 0">${Object.values(J_LBL).map(([l,col])=>`<span><span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${col}"></span> ${l}</span>`).join('')}</div>`;
  return `<div class="card"><h3 style="margin:0">Each council's progress toward its own targets</h3>
   <p class="xs mut" style="margin:2px 0 6px">Councils start from different places and aim for different targets. Each indicator is measured as the share of the way from the council's starting point to its target, compared with the time gone in the plan (FY2025/26–2029/30, ${Math.round(planGone()*100)}% gone). Targets come from the council's own development plan where it sets one, otherwise from the NSI national target. Indicators with no published target are left out, not guessed. No positions are given.</p>${legend}
   ${regs.map(r=>`<div style="margin-top:10px"><div class="xs" style="font-weight:800;color:var(--n-600)">${esc(r.toUpperCase())} REGION</div>${cs.filter(c=>c.region===r).sort((a,b)=>(a.short||a.n).localeCompare(b.short||b.n)).map(c=>{const J=councilJourney(c),on=J.filter(x=>['on','reached'].includes(x.j.status)).length;
     return `<details style="margin:6px 0"><summary style="display:grid;grid-template-columns:150px 1fr 120px;gap:10px;align-items:center;cursor:pointer;list-style:none"><span class="sm" style="font-weight:700">${esc(CNAME(c.short||c.n))}</span>${J.length?jBar(J):'<span class="xs mut">No targets yet</span>'}<span class="xs">${J.length?`<b>${on} of ${J.length}</b> on course`:''}</span></summary>${J.length?jDetail(J):''}<button class="linkbtn xs" data-a="natOpen" data-v="${c.id}">Open ${esc(CNAME(c.short||c.n))} ›</button></details>`}).join('')}</div>`).join('')}
   <p class="xs mut" style="margin-top:8px">Where CivicTrack's field measure differs from the plan's own measure, read the result as a guide. Values for councils with little live data are <span class="chip c-demo">SAMPLE</span>.</p></div>`}
const _nat14=SECTIONS.national;SECTIONS.national=function(){let h=_nat14();const cs=natRows().map(r=>r.c);
  const a=h.indexOf('<h2 style="margin:18px 0 6px">Councils compared</h2>');if(a<0)return h+journeyBoard(cs);
  const cardAt=h.indexOf('<div class="card">',a);let d=0,re=/<div\b|<\/div>/g,m,end=-1;re.lastIndex=cardAt;while((m=re.exec(h))){d+=m[0]==='</div>'?-1:1;if(d===0){end=m.index+6;break}}if(end<0)return h;
  const old=h.slice(cardAt,end),tbl=(old.match(/<details style="margin-top:8px">[\s\S]*<\/details>/)||[''])[0];
  return h.slice(0,a)+`<h2 style="margin:18px 0 6px">Councils compared</h2>`+journeyBoard(cs)+(tbl?`<div class="card">${tbl}</div>`:'')+h.slice(end)};
const _ov14=SECTIONS.overview;SECTIONS.overview=function(){const h=_ov14(),c=COUNCILS.find(x=>x.id===CID);if(!c)return h;const J=councilJourney(c);
  const card=`<div class="card" style="margin-top:12px"><h3 style="margin:0">${esc(CNF)}: progress toward its own targets</h3><p class="xs mut" style="margin:2px 0 6px">${Math.round(planGone()*100)}% of the plan period (FY2025/26–2029/30) has gone.</p>${J.length?jBar(J)+jDetail(J):'<p class="sm">No published targets match CivicTrack\'s measures yet.</p>'}</div>`;
  const at=h.indexOf('<h2 style="margin:14px 0 6px">Socio-economic transformation');if(at<0)return h+card;const g=h.indexOf('<div class="grid g2">',at);let d=0,re=/<div\b|<\/div>/g,m;re.lastIndex=g;while((m=re.exec(h))){d+=m[0]==='</div>'?-1:1;if(d===0)return h.slice(0,m.index+6)+card+h.slice(m.index+6)}return h+card};

// ---------- 3. message kind and source when sending ----------
let DF_SRC='ndp';
const _dir14=SECTIONS.directives;SECTIONS.directives=function(){let h=_dir14();const at=h.indexOf('</select>',h.indexOf('id="df_mode"'));if(at<0)return h;
  return h.slice(0,at+9)+`<label>Why leaders get it (source)</label><select class="in" id="df_src">${Object.entries(MSG_SRC).map(([k,n])=>`<option value="${k}" ${DF_SRC===k?'selected':''}>${esc(n)}</option>`).join('')}</select><p class="xs mut" style="margin:4px 0 0">A formal instruction carries only the authority of an existing reporting line (OWC, CIMIC). CivicTrack itself gives no authority.</p>`+h.slice(at+9)};
document.addEventListener('change',e=>{if(e.target&&e.target.id==='df_src')DF_SRC=e.target.value},true);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-a="issue"]');if(!b)return;const src=$('#df_src')?.value||DF_SRC,n=(D.directives||[]).length;
  setTimeout(()=>{const d=(D.directives||[])[0];if(D.directives.length>n&&d&&!d.srcKind){d.srcKind=src;save()}},0)},true);

// ---------- 4. evidence status on ground data ----------
const evOfRow=r=>/^Reply|^Step/.test(r.kind||'')?EV.rep:EV.obs;
const _gr14=groundRows;groundRows=function(){return _gr14().map(r=>({...r,evidence:evOfRow(r)[0].replace(/^\S+\s/,'')}))};
const _data14=SECTIONS.data;SECTIONS.data=function(){let h=_data14();const a=h.indexOf('<table class="sm" style="width:100%;margin-top:6px">'),b=h.indexOf('</table>',a);if(a<0||b<0)return h;
  const R=groundRows().sort((x,y)=>y.date.localeCompare(x.date)).slice(0,15);
  const t=`<table class="sm" style="width:100%;margin-top:6px"><tr><th style="text-align:left">Date</th><th style="text-align:left">Where</th><th style="text-align:left">What</th><th style="text-align:left">Programme</th><th>Value</th><th>Evidence</th></tr>${R.map(r=>{const e=evOfRow(r);return `<tr><td>${r.date}</td><td>${esc(r.sub)}</td><td>${esc(r.kind)}: ${esc(r.item)}</td><td>${esc(r.programme)}</td><td class="n">${esc(String(r.value))} ${esc(r.unit)}</td><td><span class="chip ${e[1]}">${e[0]}</span>${r.proof?' <span class="xs mut">'+esc(r.proof)+'</span>':''}${r.sample?' <span class="chip c-demo">SAMPLE</span>':''}</td></tr>`}).join('')}</table><p class="xs mut" style="margin:6px 0 0">${esc(EV_NOTE)}</p>`;
  return h.slice(0,a)+t+h.slice(b+8)};
CX.dataCSV=()=>{const R=groundRows(),cols=['date','council','sub','seat','kind','item','programme','cluster','value','unit','status','evidence','proof','sample'],q=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
  const csv=[cols.join(','),...R.map(r=>cols.map(c=>q(r[c])).join(','))].join('\n'),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='civictrack-ground-data-'+CID+'.csv';document.body.appendChild(a);a.click();a.remove();toast('CSV downloaded')};

// ---------- 5. exports carry definitions and journeys ----------
const _ed14=expData;expData=function(){const d=_ed14();
  d.indRows.forEach(r=>{const i=INDS.find(x=>x.n===r.Indicator);if(i&&i.def){r['Counts as good']=i.def.good;r['How often']=i.def.freq}});
  d.gd.forEach((r,k)=>{r.Evidence=(groundRows()[k]||{}).evidence||''});
  d.defRows=INDS.filter(i=>i.def).map(i=>({Indicator:i.n,Cluster:i.c,Programme:i.p,Unit:i.u,Measures:i.def.what,'Counts as good':i.def.good,'Who or what is counted':i.def.count,When:i.def.when,How:i.def.method,Evidence:i.def.evidence,'How often':i.def.freq,'NSI indicator':i.nsi,'NSI national':i.nat,'NSI target':i.tgt}));
  d.jRows=[];d.cs.forEach(c=>councilJourney(c).forEach(({i,j,x})=>d.jRows.push({Council:CNAME(c.n).replace(/\u2060/g,''),Region:c.region,Indicator:i.n,'Start (%)':j.b,'Now (%)':x.v,'Target (%)':j.t,'Share of the way (%)':j.prog,'Time gone (%)':j.gone,Status:J_LBL[j.status][0],'Target source':j.src,Basis:indBasis(x)})));
  return d};
CX.expX=async k=>{try{const X=await loadLib('xlsx.mini.min.js','XLSX');const d=expData(),wb=X.utils.book_new();
  const add=(n,rows)=>{if(rows.length)X.utils.book_append_sheet(wb,X.utils.json_to_sheet(rows),n)};
  add('Indicators',d.indRows);add('Council journeys',d.jRows);add('Indicator definitions',d.defRows);add('Issues',d.issRows);add('Ground data ('+CN.slice(0,14)+')',d.gd);add('Asset register ('+CN.slice(0,12)+')',d.regs);
  X.writeFile(wb,`Mission86-${k}-${d.today}.xlsx`);toast('Excel file downloaded ✓')}catch(e){toast('Could not build the Excel file')}};
const _ew14=CX.expW;CX.expW=async k=>{try{const W=await loadLib('docx.umd.js','docx');const d=expData();const {Document,Packer,Paragraph,TextRun,HeadingLevel,Table,TableRow,TableCell,WidthType}=W;
  const P=(t,o)=>new Paragraph({children:[new TextRun({text:String(t),...(o||{})})],spacing:{after:120}});
  const T=(head,rows)=>new Table({width:{size:100,type:WidthType.PERCENTAGE},rows:[new TableRow({children:head.map(h=>new TableCell({children:[P(h,{bold:true})]}))}),...rows.map(r=>new TableRow({children:r.map(x=>new TableCell({children:[P(x)]}))}))]});
  const scope=scopeOf()==='national'?'Uganda':scopeOf()==='region'?A.region+' Region':CNF;
  const natRowsI=INDS.map(i=>{let w=0,s=0;d.cs.forEach(c=>{const v=indOf(c)[i.id];if(v){w+=c.pop;s+=v.v*c.pop}});return w?[i.c,i.n,Math.round(s/w)+'%',i.nat,i.tgt]:null}).filter(Boolean);
  const byCl={};d.issRows.forEach(r=>{byCl[r.Cluster]=(byCl[r.Cluster]||0)+1});
  const jByC={};d.jRows.forEach(r=>{const o=jByC[r.Council]=jByC[r.Council]||{n:0,on:0,beh:0,back:0};o.n++;if(/On course|reached/.test(r.Status))o.on++;else if(r.Status==='Behind')o.beh++;else o.back++});
  const doc=new Document({sections:[{children:[new Paragraph({text:'Mission 86 · '+(k==='week'?'This Week':k==='national'?'Uganda & Regions':'Overview')+' · '+scope,heading:HeadingLevel.HEADING_1}),
    P(`Prepared ${d.today} from CivicTrack. ${d.cs.length} council(s). Indicator names follow the National Standard Indicator Framework (UBOS, Feb 2026). Values for councils with little live data are SAMPLE.`),
    new Paragraph({text:'In season now',heading:HeadingLevel.HEADING_2}),...indPriority().map(([id,why])=>indById(id)?P('• '+indById(id).n+' — '+why):null).filter(Boolean),
    new Paragraph({text:'Socio-economic transformation indicators',heading:HeadingLevel.HEADING_2}),T(['Cluster','Indicator','CivicTrack now','NSI national','NSI target'],natRowsI),
    new Paragraph({text:'Progress toward each council\'s own targets',heading:HeadingLevel.HEADING_2}),P(`Share of the way from each council's starting point to its own target (council development plan, else NSI), compared with the time gone in the plan (${Math.round(planGone()*100)}%). No positions are given.`),
    T(['Council','Indicators with a target','On course or reached','Behind','Going backwards'],Object.entries(jByC).map(([c,o])=>[c,String(o.n),String(o.on),String(o.beh),String(o.back)])),
    new Paragraph({text:'Issues that need attention, by cluster',heading:HeadingLevel.HEADING_2}),T(['Cluster','Issues'],IND_CLUSTERS.map(c=>[c,String(byCl[c]||0)])),
    ...d.issRows.slice(0,40).map(r=>P(`• ${r.Council} (${r.Region}, ${r.Cluster}): ${r.Issue}`)),
    new Paragraph({text:'How each indicator is measured',heading:HeadingLevel.HEADING_2}),T(['Indicator','Measures','Counts as good','How often'],d.defRows.map(r=>[r.Indicator,r.Measures,r['Counts as good'],r['How often']]))]}]});
  const blob=await Packer.toBlob(doc);const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`Mission86-${k}-${d.today}.docx`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);toast('Word file downloaded ✓')}catch(e){toast('Could not build the Word file')}};

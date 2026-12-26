/* Mission 86 hub, v13: indicators, not people.
   This Week, the overview and Uganda & Regions report on socio-economic transformation indicators from the NSI Framework,
   for every council in view; issues are grouped by region and cluster in charts; reports export to Excel and Word. */

// ---------- OWC has an analyst too ----------
(function(){const o=HUB_ORGS.find(x=>x.id==='owc');if(o&&!o.posts.some(p=>p[0]==='owca'))o.posts.push(['owca','Analyst'])})();

// ---------- every council's summary carries its indicators and its issues by cluster ----------
const CL_OF_PROG=p=>{const n=String(p||'').toLowerCase();return /agro|tour|mineral|extract|petrol|manufact|innov|private|psd/.test(n)?'Production & Value Addition':/itis|transport|energy|digital|nrecc|natural|urban|water/.test(n)?'Enablers':/hcd|human|mindset|community|regional/.test(n)?'Social Development':'Governance'};
const CL_OF_KIND={health:'Social Development',school:'Social Development',water:'Enablers',livewater:'Enablers',road:'Enablers',secroad:'Governance',energy:'Enablers',env:'Enablers',market:'Production & Value Addition',landing:'Production & Value Addition',agro:'Production & Value Addition',other:'Governance'};
const _cs13=councilSummary;councilSummary=function(){const s=_cs13();try{
  s.ind=indValues(CID,indContext());
  const iss=[];s.dirs.forEach(d=>{const cl=CL_OF_PROG(d.prog);if(d.overdue)iss.push({cl,ic:'⏰',t:`${d.t}: past due, ${d.met} of ${d.total} met`,atms:d.atms,sec:'activity',id:d.id});
    else if(d.delivered>=4&&d.stalled/d.delivered>.4)iss.push({cl,ic:'🐢',t:`${d.t}: ${d.stalled} of ${d.delivered} not started`,atms:d.atms,sec:'activity',id:d.id})});
  PROJECTS_ALL.filter(p=>['idle','planned','ongoing'].includes(p.status)).forEach(p=>{const k=smartKind({n:p.n,type:p.type});iss.push({cl:CL_OF_KIND[k]||'Governance',ic:p.status==='idle'?'⚠️':'🏗️',t:`${p.n}: ${(ST[p.status]||[p.status])[0]}`,atms:/agro|coffee|milk|fish|farm/i.test(p.n)?'A':/tour|park|lake/i.test(p.n)?'T':/mine|marble|oil|petrol/i.test(p.n)?'M':'',sec:'assets'})});
  Object.entries(XD('regChecks',{})).forEach(([id,h])=>{const c=(h||[])[0];if(!c||!['Not working','Partly working',"Can't find it"].includes(c.status))return;const it=REG.find(x=>x.id===id);if(!it)return;iss.push({cl:CL_OF_KIND[c.kind]||'Governance',ic:'🔧',t:`${it.n}: ${c.status.toLowerCase()}`,atms:'',sec:'register'})});
  if(s.escOpen)iss.push({cl:'Governance',ic:'🚨',t:`${s.escOpen} escalation${s.escOpen>1?'s':''} waiting`,atms:'',sec:'escalations'});
  s.issues=iss}catch(e){}return s};
// Ask other councils' summaries again so they carry indicators
(function(){try{COUNCILS.forEach(c=>{const s=getSummary(c.id);if(s&&!s.ind&&c.id!==CID){localStorage.removeItem(SUMKEY(c.id))}})}catch(e){}})();
if(typeof SUMMARY_MODE!=='undefined'&&SUMMARY_MODE){const s=storeSummary();try{parent.postMessage({ctSummary:CID,ok:!!s},'*')}catch(e){}}

const indOf=c=>{const s=c.id===CID?null:getSummary(c.id);return c.id===CID?indValues(CID,indContext()):(s&&s.ind)||indValues(c.id,null)};
const issuesOf=c=>{if(c.id===CID)return councilSummary().issues||[];const s=getSummary(c.id);if(s&&s.issues)return s.issues;
  // until a council's own summary is in, its issues are SAMPLE counts (same rule for all)
  return IND_CLUSTERS.flatMap((cl,i)=>Array.from({length:Math.round(1+indHash(c.id+cl)*4)},(_,k)=>({cl,ic:'•',t:'Sample issue',sample:true,atms:'',sec:'overview'})))};
const CL_COL={'Production & Value Addition':'#008751','Enablers':'#2f6fb3','Social Development':'#e6a000','Governance':'#555'};
const pctTxt=v=>v==null?'—':v+'%';
function spark(arr,col){const w=90,h=26,mx=Math.max(...arr)+2,mn=Math.min(...arr)-2;const pts=arr.map((v,i)=>`${(i/(arr.length-1)*w).toFixed(1)},${(h-((v-mn)/((mx-mn)||1))*h).toFixed(1)}`).join(' ');return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><polyline points="${pts}" fill="none" stroke="${col||'#008751'}" stroke-width="2"/></svg>`}
function hbar(rows,max,unit){return rows.map(([l,v,col,sub])=>`<div style="display:grid;grid-template-columns:150px 1fr 54px;gap:10px;align-items:center;margin:7px 0"><div class="sm" style="font-weight:700;line-height:1.2">${l}${sub?`<div class="xs mut" style="font-weight:500">${sub}</div>`:''}</div><div style="background:#eee;border-radius:6px;height:14px"><div style="width:${max?Math.min(100,v/max*100):0}%;height:14px;border-radius:6px;background:${col||'#008751'}"></div></div><div class="sm" style="text-align:right;font-weight:800">${v}${unit||''}</div></div>`).join('')}
function stacked(rows){const mx=Math.max(1,...rows.map(r=>IND_CLUSTERS.reduce((a,c)=>a+(r[1][c]||0),0)));
  return rows.map(([l,m,go])=>{const tot=IND_CLUSTERS.reduce((a,c)=>a+(m[c]||0),0);return `<div style="display:grid;grid-template-columns:150px 1fr 40px;gap:10px;align-items:center;margin:8px 0"><div class="sm" style="font-weight:700">${l}</div>
    <div style="display:flex;height:18px;border-radius:6px;overflow:hidden;background:#eee;width:${Math.max(4,tot/mx*100)}%">${IND_CLUSTERS.map(c=>m[c]?`<button title="${esc(c)}: ${m[c]}" data-a="issF" data-v="${esc(go||'')}|${esc(c)}" style="border:0;cursor:pointer;flex:${m[c]};background:${CL_COL[c]}"></button>`:'').join('')}</div><div class="sm" style="font-weight:800;text-align:right">${tot}</div></div>`}).join('')+
    `<div class="xs" style="display:flex;gap:12px;flex-wrap:wrap;margin-top:6px">${IND_CLUSTERS.map(c=>`<span><span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${CL_COL[c]}"></span> ${esc(c)}</span>`).join('')}</div>`}
const ISS_F={region:'',cl:''};CX.issF=v=>{const [r,c]=v.split('|');ISS_F.region=r;ISS_F.cl=c;render()};
function councilsInView(){return typeof natRows==='function'?natRows().map(r=>r.c):scopeCouncils()}
function regionAgg(cs,id){const by={};cs.forEach(c=>{const v=indOf(c)[id];if(!v)return;const k=c.region;by[k]=by[k]||{w:0,s:0};by[k].w+=c.pop;by[k].s+=v.v*c.pop});return Object.entries(by).map(([r,x])=>[r,Math.round(x.s/x.w)])}
const IND_SEL={id:''};CX.indSel=v=>{IND_SEL.id=v;render()};
function indicatorBoard(cs,opts){opts=opts||{};const pri=indPriority(),priIds=pri.map(p=>p[0]).filter(id=>indById(id)&&(!indById(id).only||cs.some(c=>indById(id).only.includes(c.id))));
  const natV=id=>{let w=0,s=0,live=0;cs.forEach(c=>{const v=indOf(c)[id];if(v){w+=c.pop;s+=v.v*c.pop;live+=v.live}});return w?{v:Math.round(s/w),live}:null};
  const natT=id=>[0,1,2,3,4,5,6].map(k=>{let w=0,s=0;cs.forEach(c=>{const v=indOf(c)[id];if(v){w+=c.pop;s+=v.trend[k]*c.pop}});return w?Math.round(s/w):0});
  const sel=IND_SEL.id&&indById(IND_SEL.id)?IND_SEL.id:(priIds[0]||'water_work'),I=indById(sel);
  const tile=id=>{const i=indById(id),v=natV(id),why=(pri.find(p=>p[0]===id)||[])[1];if(!v)return '';const t=natT(id);
    return `<button class="card" data-a="indSel" data-v="${id}" style="text-align:left;cursor:pointer;${sel===id?'outline:3px solid var(--g)':''}"><div class="xs mut" style="font-weight:800">${i.ic} ${esc(i.c)}</div><div style="font-weight:800;margin:4px 0;line-height:1.25">${esc(i.n)}</div>
      <div style="display:flex;justify-content:space-between;align-items:end"><b style="font-size:28px">${v.v}%</b>${spark(t,CL_COL[i.c])}</div>${why?`<div class="xs" style="margin-top:4px;color:var(--warn-ink)">📅 ${esc(why)}</div>`:''}</button>`};
  const regs=regionAgg(cs,sel),byC=cs.map(c=>[esc(CNAME(c.short||c.n)),(indOf(c)[sel]||{}).v]).filter(x=>x[1]!=null).sort((a,b)=>b[1]-a[1]);
  return `<h2 style="margin:18px 0 6px">In season now</h2><p class="sub" style="margin:0 0 8px">What matters most this month, from the planting calendar, school terms and the budget cycle. Tap one to see it by region and council.</p>
   <div class="grid g4">${priIds.slice(0,8).map(tile).join('')}</div>
   <div class="grid g2"><div class="card"><h3 style="margin:0">${I.ic} ${esc(I.n)}</h3><div class="xs mut">${esc(I.u)} · ${esc(I.p)}</div>
      <p class="sm" style="margin:8px 0">Informs NSI: <b>${esc(I.nsi)}</b>. National figure: <b>${esc(I.nat)}</b> · target: <b>${esc(I.tgt)}</b>.</p>${hbar(regs.map(([r,v])=>[r+' Region',v,CL_COL[I.c]]),100,'%')}</div>
     <div class="card"><h3 style="margin:0">By council</h3>${hbar(byC.slice(0,13).map(([n,v])=>[n,v,CL_COL[I.c]]),100,'%')}</div></div>
   <h2 style="margin:18px 0 6px">All indicators</h2><div class="card" style="overflow-x:auto"><table><tr><th>Indicator</th><th>Cluster</th><th class="n">Now</th><th>Last 7 weeks</th><th>NSI national</th><th>NSI target</th></tr>
    ${INDS.filter(i=>!i.only||cs.some(c=>i.only.includes(c.id))).map(i=>{const v=natV(i.id);return v?`<tr><td><button class="linkbtn" data-a="indSel" data-v="${i.id}" style="text-align:left">${i.ic} ${esc(i.n)}</button><div class="xs mut">${esc(i.nsi)}</div></td><td class="xs">${esc(i.c)}</td><td class="n"><b>${v.v}%</b></td><td>${spark(natT(i.id),CL_COL[i.c])}</td><td class="xs">${esc(i.nat)}</td><td class="xs">${esc(i.tgt)}</td></tr>`:''}).join('')}</table>
    <p class="xs mut">Indicator names follow the National Standard Indicator Framework (UBOS, Feb 2026). National figures and targets are from that booklet where it gives them. CivicTrack figures are from leaders' checks and replies; councils with little live data show <span class="chip c-demo">SAMPLE</span> values worked out the same way for every council. Weighted by population.</p></div>`}
function issuesBoard(cs,atms){const rows={},byCl={};cs.forEach(c=>{issuesOf(c).filter(x=>!atms||atms==='all'||x.atms===atms).forEach(x=>{(rows[c.region]=rows[c.region]||{})[x.cl]=(rows[c.region][x.cl]||0)+1;byCl[x.cl]=(byCl[x.cl]||0)+1})});
  const regRows=Object.entries(rows).map(([r,m])=>[r+' Region',m,r]);
  const list=ISS_F.cl?cs.filter(c=>!ISS_F.region||c.region===ISS_F.region).flatMap(c=>issuesOf(c).filter(x=>x.cl===ISS_F.cl&&(!atms||atms==='all'||x.atms===atms)&&!x.sample).map(x=>({...x,c}))).slice(0,10):[];
  return `<div class="card"><h3 style="margin:0">Issues that need attention</h3><p class="xs mut" style="margin:2px 0 8px">By region and cluster. Tap a colour to list those issues.</p>${regRows.length?stacked(regRows):'<p class="sm">Nothing flagged.</p>'}
    ${ISS_F.cl?`<div style="margin-top:10px;border-top:1px solid #eee;padding-top:8px"><b class="sm">${esc(ISS_F.region?ISS_F.region+' Region · ':'')}${esc(ISS_F.cl)}</b> <button class="linkbtn xs" data-a="issF" data-v="|">clear</button>
      ${list.length?list.map(x=>`<div class="fi click" style="cursor:pointer" data-a="natGo" data-v="${x.c.id}|${x.sec}|${x.id||''}"><div class="av">${x.ic}</div><div style="flex:1"><b class="sm">${esc(CNAME(x.c.short||x.c.n))}</b><div class="xs">${esc(x.t)}</div></div></div>`).join(''):'<p class="xs mut">Details appear once these councils\' own data is in (counts above include SAMPLE).</p>'}</div>`:''}</div>`}

// ---------- This Week: indicators for every council in view ----------
const _wk13=SECTIONS.week;SECTIONS.week=function(){const cs=councilsInView().length?councilsInView():scopeCouncils();const scope=scopeOf()==='national'?'Uganda':scopeOf()==='region'?A.region+' Region':CNF;
  const old=_wk13(),dec=(()=>{const a=old.indexOf('<h3'),i=old.indexOf('Needs your decision');if(i<0)return '';const s=old.lastIndexOf('<div class="card',i),e=old.indexOf('How each message is performing');return e>s?old.slice(s,old.lastIndexOf('<div',e)):''})();
  const msgs=(()=>{const i=old.indexOf('How each message is performing');if(i<0)return '';const s=old.lastIndexOf('<div class="card',i);return old.slice(s)})();
  return head('This Week · '+esc(scope),`${cs.length} council${cs.length>1?'s':''} · the work on the ground, measured by the indicators it changes.`)+exportBar('week')+
    indicatorBoard(cs)+`<h2 style="margin:18px 0 6px">Needs attention</h2><div class="grid g2">${issuesBoard(cs,'all')}${dec||'<div class="card sm">Nothing waiting for a decision.</div>'}</div>`+
    (msgs?`<details class="card" style="margin-top:14px"><summary style="font-weight:800;cursor:pointer">How messages are moving (delivery to leaders)</summary>${msgs}</details>`:'')};

// ---------- Overview: socio-economic transformation indicators first ----------
const _ov13=SECTIONS.overview;SECTIONS.overview=function(){let h=_ov13();const c=COUNCILS.find(x=>x.id===CID);if(!c)return h;const v=indOf(c);
  const cards=IND_CLUSTERS.map(cl=>`<div class="card"><div class="xs" style="font-weight:800;color:${CL_COL[cl]}">${esc(cl.toUpperCase())}</div>${INDS.filter(i=>i.c===cl&&v[i.id]).map(i=>`<div style="display:flex;justify-content:space-between;align-items:center;margin:6px 0"><span class="sm">${i.ic} ${esc(i.n)}</span><span style="display:flex;gap:6px;align-items:center">${spark(v[i.id].trend,CL_COL[cl])}<b>${v[i.id].v}%</b></span></div>`).join('')}</div>`).join('');
  const panel=`<h2 style="margin:14px 0 6px">Socio-economic transformation in ${esc(CNF)}</h2><p class="sub" style="margin:0 0 8px">The work, not the person: what leaders' checks and replies show is changing.</p><div class="grid g2">${cards}</div>`;
  const best=INDS.filter(i=>v[i.id]).sort((a,b)=>v[b.id].v-v[a.id].v),top=best[0],low=best[best.length-1];
  h=h.replace(/(<div class="xs" style="font-weight:800;color:var\(--g2\)">1\. Are we moving\?<\/div><div class="sm">)[\s\S]*?(<\/div>)/,(m,a,b)=>a+(top?`Strongest: ${esc(top.n.toLowerCase())} (${v[top.id].v}%). Weakest: ${esc(low.n.toLowerCase())} (${v[low.id].v}%). See the indicators below.`:'')+b);
  h=h.replace(/Mukono is the first district live; other districts appear as they come on board\./,'Use Uganda & Regions and This Week to see every council.');
  const at=h.indexOf('</div>',h.indexOf('class="sub"'));return at>0?h.slice(0,at+6)+exportBar('overview')+panel+h.slice(at+6):h+panel};

// ---------- Uganda & Regions: issues before comparisons; engine filters issues; simple ranking ----------
const _nat13=SECTIONS.national;SECTIONS.national=function(){let h=_nat13();const rows=natRows(),cs=rows.map(r=>r.c);
  // remove the old long list and the big table; rebuild in the new order
  const tStart=h.indexOf('<div class="card"><h3>Councils Compared'),aStart=h.indexOf('<div class="card"><h3>Needs Attention');
  const cut=(s,a)=>{if(a<0)return s;let depth=0,i=a;const re=/<div\b|<\/div>/g;re.lastIndex=a;let m;while((m=re.exec(s))){depth+=m[0]==='</div>'?-1:1;if(depth===0){return s.slice(0,a)+s.slice(m.index+6)}}return s};
  const table=tStart>=0?(()=>{let d=0,re=/<div\b|<\/div>/g;re.lastIndex=tStart;let m;while((m=re.exec(h))){d+=m[0]==='</div>'?-1:1;if(d===0)return h.slice(tStart,m.index+6)}return ''})():'';
  h=cut(h,h.indexOf('<div class="card"><h3>Needs Attention'));h=cut(h,h.indexOf('<div class="card"><h3>Councils Compared'));
  // simpler ranking: share of NDP IV requests on track, one bar per council
  const rk=rows.map(({c,s})=>{if(!s)return null;const dirs=NAT_F.atms==='all'?s.dirs:s.dirs.filter(d=>d.atms===NAT_F.atms);const tot=dirs.reduce((a,d)=>a+d.total,0),met=dirs.reduce((a,d)=>a+d.met,0),rep=dirs.reduce((a,d)=>a+d.reported,0);
    const ind=indOf(c),iv=Object.values(ind).map(x=>x.v),avg=iv.length?Math.round(iv.reduce((a,b)=>a+b,0)/iv.length):0;return {c,score:avg,met:tot?Math.round(met/tot*100):0,rep:tot?Math.round(rep/tot*100):0}}).filter(Boolean).sort((a,b)=>b.score-a.score);
  const rank=`<div class="card"><h3 style="margin:0">How councils compare on NDP IV indicators</h3><p class="xs mut" style="margin:2px 0 8px">One score per council: the average of its transformation indicators (higher is better). Tap a council to open it.</p>
    ${rk.map((r,i)=>`<div style="display:grid;grid-template-columns:28px 160px 1fr 50px;gap:10px;align-items:center;margin:7px 0;cursor:pointer" data-a="natOpen" data-v="${r.c.id}"><b class="sm" style="text-align:right">${i+1}</b><span class="sm" style="font-weight:700">${esc(CNAME(r.c.short||r.c.n))}<span class="xs mut" style="display:block;font-weight:500">${r.c.region}</span></span><div style="background:#eee;border-radius:6px;height:14px"><div style="width:${r.score}%;height:14px;border-radius:6px;background:${r.score>=60?'#008751':r.score>=45?'#e6a000':'#d90000'}"></div></div><b class="sm" style="text-align:right">${r.score}%</b></div>`).join('')}
    <details style="margin-top:8px"><summary class="xs" style="cursor:pointer;font-weight:700">Full table (people, spending limits, reporting)</summary>${table}</details></div>`;
  const block=`${exportBar('national')}<h2 style="margin:18px 0 6px">Needs attention${NAT_F.atms!=='all'?' · engine '+esc(NAT_F.atms):''}${NAT_F.region!=='all'?' · '+esc(NAT_F.region)+' Region':''}</h2>${issuesBoard(cs,NAT_F.atms)}${indicatorBoard(cs)}<h2 style="margin:18px 0 6px">Councils compared</h2>${rank}`;
  const ins=h.indexOf('<p class="xs mut">Each council');h=ins>0?h.slice(0,ins)+block+h.slice(ins):h+block;
  return IS_MUKONO?h:h.replace(/Mukono/g,'Muk\u2060ono')};

// ---------- Export to Excel and Word ----------
function exportBar(k){return `<div style="display:flex;gap:8px;justify-content:flex-end;margin:6px 0"><button class="btn ghost" style="font-size:13px" data-a="expX" data-v="${k}">⬇ Excel</button><button class="btn ghost" style="font-size:13px" data-a="expW" data-v="${k}">⬇ Word</button></div>`}
const VEND=(/\/command\/mobile\//.test(location.pathname)?'../../':'../')+'vendor/';
const loadLib=(src,g)=>new Promise((ok,no)=>{if(window[g])return ok(window[g]);const s=document.createElement('script');s.src=VEND+src;s.onload=()=>ok(window[g]);s.onerror=()=>no(new Error('load'));document.head.appendChild(s)});
function expData(){const cs=councilsInView().length?councilsInView():scopeCouncils();const today=new Date().toISOString().slice(0,10);
  const indRows=[];cs.forEach(c=>{const v=indOf(c);INDS.forEach(i=>{if(v[i.id])indRows.push({Council:CNAME(c.n).replace(/\u2060/g,''),Region:c.region,Cluster:i.c,Programme:i.p,Indicator:i.n,'Value (%)':v[i.id].v,'Live checks':v[i.id].live,Basis:v[i.id].sample?'SAMPLE + live':'Live','NSI indicator':i.nsi,'NSI national':i.nat,'NSI target':i.tgt})})});
  const issRows=[];cs.forEach(c=>issuesOf(c).filter(x=>!x.sample).forEach(x=>issRows.push({Council:CNAME(c.n).replace(/\u2060/g,''),Region:c.region,Cluster:x.cl,Issue:x.t})));
  const gd=(typeof groundRows==='function'?groundRows():[]).map(r=>({Date:r.date,Council:r.council,'Sub-county':r.sub,Seat:r.seat,Kind:r.kind,Item:r.item,Programme:r.programme,Value:r.value,Unit:r.unit,Status:r.status,Proof:r.proof}));
  const regs=[...REG,...XD('regOwn',[])].map(i=>{const c=(XD('regChecks',{})[i.id]||[])[0];return {Asset:i.n,Type:(REG_TYPES[i.k]||{}).t||i.k,Detail:[i.lvl,i.km].filter(Boolean).join(' '),'Sub-county':(SUB[i.sub]||{}).n||'',Status:c?c.status:(i.st0||'Status not known'),'Built':i.era!=null&&NDP_ERA[i.era]?NDP_ERA[i.era]:'','Last check':c?new Date(c.ts).toISOString().slice(0,10):''}});
  return {cs,today,indRows,issRows,gd,regs}}
CX.expX=async k=>{try{const X=await loadLib('xlsx.mini.min.js','XLSX');const d=expData(),wb=X.utils.book_new();
  const add=(n,rows)=>{if(rows.length)X.utils.book_append_sheet(wb,X.utils.json_to_sheet(rows),n)};
  add('Indicators',d.indRows);add('Issues',d.issRows);add('Ground data ('+CN.slice(0,14)+')',d.gd);add('Asset register ('+CN.slice(0,12)+')',d.regs);
  X.writeFile(wb,`Mission86-${k}-${d.today}.xlsx`);toast('Excel file downloaded ✓')}catch(e){toast('Could not build the Excel file')}};
CX.expW=async k=>{try{const W=await loadLib('docx.umd.js','docx');const d=expData();const {Document,Packer,Paragraph,TextRun,HeadingLevel,Table,TableRow,TableCell,WidthType}=W;
  const P=(t,o)=>new Paragraph({children:[new TextRun({text:String(t),...(o||{})})],spacing:{after:120}});
  const T=(head,rows)=>new Table({width:{size:100,type:WidthType.PERCENTAGE},rows:[new TableRow({children:head.map(h=>new TableCell({children:[P(h,{bold:true})]}))}),...rows.map(r=>new TableRow({children:r.map(x=>new TableCell({children:[P(x)]}))}))]});
  const scope=scopeOf()==='national'?'Uganda':scopeOf()==='region'?A.region+' Region':CNF;
  const natRowsI=INDS.map(i=>{let w=0,s=0;d.cs.forEach(c=>{const v=indOf(c)[i.id];if(v){w+=c.pop;s+=v.v*c.pop}});return w?[i.c,i.n,Math.round(s/w)+'%',i.nat,i.tgt]:null}).filter(Boolean);
  const byCl={};d.issRows.forEach(r=>{byCl[r.Cluster]=(byCl[r.Cluster]||0)+1});
  const doc=new Document({sections:[{children:[new Paragraph({text:'Mission 86 · '+(k==='week'?'This Week':k==='national'?'Uganda & Regions':'Overview')+' · '+scope,heading:HeadingLevel.HEADING_1}),
    P(`Prepared ${d.today} from CivicTrack. ${d.cs.length} council(s). Indicator names follow the National Standard Indicator Framework (UBOS, Feb 2026). Values for councils with little live data are SAMPLE.`),
    new Paragraph({text:'In season now',heading:HeadingLevel.HEADING_2}),...indPriority().map(([id,why])=>indById(id)?P('• '+indById(id).n+' — '+why):null).filter(Boolean),
    new Paragraph({text:'Socio-economic transformation indicators',heading:HeadingLevel.HEADING_2}),T(['Cluster','Indicator','CivicTrack now','NSI national','NSI target'],natRowsI),
    new Paragraph({text:'Issues that need attention, by cluster',heading:HeadingLevel.HEADING_2}),T(['Cluster','Issues'],IND_CLUSTERS.map(c=>[c,String(byCl[c]||0)])),
    ...d.issRows.slice(0,40).map(r=>P(`• ${r.Council} (${r.Region}, ${r.Cluster}): ${r.Issue}`))]}]});
  const blob=await Packer.toBlob(doc);const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`Mission86-${k}-${d.today}.docx`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);toast('Word file downloaded ✓')}catch(e){toast('Could not build the Word file')}};
// Ground data and the register get export buttons too
['data','register'].forEach(k=>{const f=SECTIONS[k];if(f)SECTIONS[k]=function(){const h=f();const i=h.indexOf('</div>',h.indexOf('class="sub"'));return i>0?h.slice(0,i+6)+exportBar(k)+h.slice(i+6):exportBar(k)+h}});

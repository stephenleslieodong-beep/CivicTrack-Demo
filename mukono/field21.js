/* CivicTrack field app · part 21 (v14)
   1. Every message says what kind it is (request, recommendation, referral, monitoring check, formal instruction) and where it comes from.
   2. Reporting starts with "What is this about?": a place, a message, a problem, or something you did.
   3. Evidence keeps its status: Observed, Reported, Verified (or Disputed). */

// ---------- 1. message kind and source ----------
Object.keys(MODES).forEach(k=>{AUTH[k]=MODES[k][2]});
msgBrief=function(d){const M=modeOf(d),r=role(),g=MANDATE[r]?.group,er=d.atms&&ENGINE_ROLE[d.atms]&&ENGINE_ROLE[d.atms][g],p=PROG[d.prog]||PROGS.find(x=>d.atms&&x.atms===d.atms);
  const rows=[['From',esc(d.by)],['Why you got it',esc(msgSource(d))],['Type',`<span class="chip ${M[1]}">${M[0]}</span> <span class="xs mut">${esc(M[2])}</span>`],
   ['Expected of your office',d.kind==='scale'?`Reach ${d.thr}% of the ${esc(d.baseLabel)} in your area`:d.kind==='finite'?`${d.count} ${esc(d.unit)}`:'One activity, done and reported'],
   ['What you can realistically do',er?esc(er.can[0]):'Act within your own area and report what you did'],
   ['Needs another office?',er&&er.refer&&er.refer[0]?esc(er.refer[0]):'If it is beyond your office, use "Refer to another office" below'],
   ['Deadline',d.due?`<b>${esc(d.due)}</b>`:'No deadline set'],
   ['Related',`${d.atms?`<button class="linkbtn" data-a="open" data-v="eng:${d.atms}">ATMS: ${esc(ATMS[d.atms].n)}</button> · `:''}${p?`<button class="linkbtn" data-a="open" data-v="prog:${p.id}">NDP IV: ${esc(p.n)}</button>`:''}`]];
  return `<div class="brief">${rows.map(([a,b])=>`<div class="brow"><span class="xs mut bl">${a}</span><span class="sm grow">${b}</span></div>`).join('')}</div>`};
// LC1 and LC2 see the kind in one chip, and the source in one short line
const _st21=simpleTop;simpleTop=function(d){const M=modeOf(d);let h=_st21(d);
  h=h.replace('<div class="xs" style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap">',`<div class="xs" style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap"><span class="chip ${M[1]}">${esc(M[0])}</span>`);
  const p=PROG[d.prog],short=d.src?d.src:d.srcKind?MSG_SRC[d.srcKind]:p?'NDP IV: '+p.n:'Mission 86 monitoring';
  return h.replace('<div class="xs bfrom">Mission 86</div>',`<div class="xs bfrom">Mission 86 · ${esc(short)}</div>`)};

// ---------- 2. guided reporting ----------
const RP_KIND={water:['water','livewater'],road:['road','secroad'],health:['health'],school:['school'],market:['market','landing']};
function rpAssets(cat){const ks=RP_KIND[cat];if(!ks||typeof regMine!=='function')return [];return regMine().filter(i=>ks.includes(smartKind(i))).slice(0,80)}
const RP_SEV=['A few homes','The whole village','Several villages'],RP_SINCE=['This week','This month','Longer'];
FIELDS.push('risev','risince','riasset');
function chipRow(id,opts){return `<input type="hidden" id="${id}"><div class="opts" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">${opts.map((o,i)=>`<button type="button" class="mchip" data-a="rpChip" data-v="${id}|${i}">${esc(o)}</button>`).join('')}</div>`}
EXT.rpChip=v=>{const [id,i]=v.split('|'),e=$('#'+id);if(!e)return;e.value=i;const row=e.nextElementSibling;row&&row.querySelectorAll('.mchip').forEach((b,k)=>b.classList.toggle('on',String(k)===i))};
EXT.rpCat=()=>{keepForm();const s=$('#ri'),box=$('#riassetbox');if(!s||!box)return;const L=rpAssets(s.value);
  box.innerHTML=L.length?`<label class="f">Is it about one place? (optional)</label><select class="in" id="riasset"><option value="">Not one place</option>${L.map(i=>`<option value="${esc(i.id)}">${esc(i.n)}</option>`).join('')}</select>`:''};
const _sh21=sheetHTML;sheetHTML=function(key){
  if(S.user&&key==='newmenu'){const old=_sh21(key)||'',m=old.match(/<div class="card" style="padding:2px 12px">[\s\S]*<\/div>/);
    const other=m?m[0].replace(/<button class="list-item" data-a="newReport" data-v="(project|issue|action)">[\s\S]*?<\/button>/g,''):'';
    const tile=(a,v,ic,t,s)=>`<button class="list-item" data-a="${a}" data-v="${v}" style="min-height:64px"><div class="av" style="background:var(--y-bg);font-size:22px">${ic}</div><div class="grow"><div class="t1">${t}</div><div class="t2 wrap">${s}</div></div><span class="chev">›</span></button>`;
    return mSheet(key,'What Is This About?',`<div class="card" style="padding:2px 12px">
      ${tile('open','assets','🏗️','A place or project','School, health centre, road, water point, valley tank, market')}
      ${tile('open','rpmsg','📨','A message I was sent','Reply to it, with what you did or found')}
      ${tile('newReport','issue','⚠️','A problem in the community','Water, roads, health, school, security, land, waste…')}
      ${tile('newReport','action','✊🏾','Something I did','A meeting, a visit, a follow-up')}</div>
      ${other?`<details class="card"><summary style="font-weight:800;cursor:pointer">Other reports</summary>${other}</details>`:''}
      <p class="xs mut">Each report goes to the office responsible and to Mission 86. It shows as <b>Reported</b> until a second source confirms it.</p>`)}
  if(S.user&&key==='rpmsg'){const ds=myDirectives(),open=ds.filter(d=>{const mine=dirResponses(D,d.id).filter(r=>r.uk===uKey());return !(mine[0]&&dirStep(d,mine[0]).done)});
    return mSheet(key,'Which Message?',`<div class="card" style="padding:2px 12px">${open.length?open.map(d=>{const M=modeOf(d);return `<button class="list-item" data-a="open" data-v="dir:${d.id}"><div class="av soft" style="font-size:20px">${typeof MSG_IC==='function'?MSG_IC(d):'📨'}</div><div class="grow"><div class="t1">${esc(d.short||d.title)}</div><div class="t2"><span class="chip ${M[1]}">${esc(M[0])}</span> ${d.due?'· by '+esc(d.due):''}</div></div><span class="chev">›</span></button>`}).join(''):'<p class="sm">No open messages. Everything you were sent has been answered.</p>'}</div>`)}
  let h=_sh21(key);
  if(S.user&&key==='new'&&V.draft&&V.draft.k==='issue'&&typeof h==='string'){
    h=h.replace('<label class="f">Issue</label><select class="in" id="ri">','<label class="f">What kind of problem?</label><select class="in" id="ri" data-ch="rpCat">');
    const at=h.indexOf('</select>',h.indexOf('id="ri"'));
    if(at>0)h=h.slice(0,at+9)+`<div id="riassetbox"></div><label class="f">How many people does it affect?</label>${chipRow('risev',RP_SEV)}<label class="f">Since when?</label>${chipRow('risince',RP_SINCE)}`+h.slice(at+9)}
  return h};
// the asset list follows the category
document.addEventListener('change',e=>{if(e.target&&e.target.id==='ri')EXT.rpCat()},true);
const _op21=openSheet;openSheet=function(k){const r=_op21.apply(this,arguments);if(k==='new'&&V.draft&&V.draft.k==='issue')setTimeout(()=>{EXT.rpCat();['risev','risince'].forEach(id=>{const v=V.draft[id];if(v!=null&&v!=='')EXT.rpChip(id+'|'+v)});if(V.draft.riasset&&$('#riasset'))$('#riasset').value=V.draft.riasset},30);return r};
const _sub21=submitReport;submitReport=async function(){const d=V.draft,isI=d&&d.k==='issue',x=isI?{sev:$('#risev')?.value,since:$('#risince')?.value,asset:$('#riasset')?.value}:null,before=D.reports[0]&&D.reports[0].id;
  await _sub21();if(!isI)return;const r=D.reports[0];if(!r||r.id===before||r.k!=='issue')return;
  if(x.sev!==''&&x.sev!=null)r.sev=RP_SEV[+x.sev];if(x.since!==''&&x.since!=null)r.since=RP_SINCE[+x.since];if(x.asset){r.asset=x.asset;const it=anyAsset(x.asset);if(it)r.assetN=it.n}save()};

// ---------- 3. evidence status ----------
const _ns21=nextSteps;nextSteps=function(r){const e=evStatus(r,D.verif[r.id]);return `<div style="margin:10px 0 0"><span class="chip ${e[1]}">${e[0]}</span> <span class="xs mut">${esc(e[2])}</span></div>`+_ns21(r)};
const _ri21=regItemSheet;regItemSheet=function(id){let h=_ri21(id);const hist=regChecks()[id]||[];if(!hist.length)return h;
  const a=h.indexOf('<div class="sec">Checks so far'),b=h.indexOf('<p class="xs mut">Source:',a);if(a<0||b<0)return h;
  const rows=hist.slice(0,6).map((c,i)=>{const e=checkEv(c,hist);return `<div class="brow" style="align-items:flex-start"><span class="chip" style="background:${RG_COL[c.status]||'var(--n-400)'};color:#fff">${esc(c.status)}</span><span class="grow xs">${esc(c.by)}${c.txt?'<br>'+esc(c.txt):''}${c.note?'<br>'+esc(c.note):''}${(c.photos||[]).length?'<br>📷 '+c.photos.length+' photo(s)':''}<br><span class="chip ${e[1]}" style="margin-top:3px">${e[0]}</span></span><span class="xs mut">${ago(c.ts)}</span></div>`}).join('');
  return h.slice(0,a)+`<div class="sec">Checks so far · ${hist.length}</div><div class="card" style="padding:2px 12px">${rows}<p class="xs mut" style="margin:6px 0">${esc(EV_NOTE)}</p></div>`+h.slice(b)};

render();

/* CivicTrack field app · part 12: clearer message briefs, NDP IV programme pages in a fixed order,
   "what happened next" on reports, and estimates labelled as estimates. Loaded last. */

// ---------- Messages: say plainly who sent it, its authority, what is expected and by when ----------
DSTAT.splice(2,0,['Awaiting information','c-warn']);
const AUTH={request:'Requested of your office. You decide how to act within your mandate.',directive:'An instruction along a reporting line (OWC, CIMIC). Act and report.',commitment:'Something offices agreed to do together. Report your part.'};
function msgBrief(d){const M=MODES[d.mode||'request'],r=role(),g=MANDATE[r]?.group,er=d.atms&&ENGINE_ROLE[d.atms]&&ENGINE_ROLE[d.atms][g],p=PROG[d.prog]||PROGS.find(x=>d.atms&&x.atms===d.atms);
  const rows=[['From',esc(d.by)],['Type',`<span class="chip ${M[1]}">${M[0]}</span> <span class="xs mut">${esc(AUTH[d.mode||'request'])}</span>`],
   ['Expected of your office',d.kind==='scale'?`Reach ${d.thr}% of the ${esc(d.baseLabel)} in your area`:d.kind==='finite'?`${d.count} ${esc(d.unit)}`:'One activity, done and reported'],
   ['What you can realistically do',er?esc(er.can[0]):'Act within your own area and report what you did'],
   ['Deadline',d.due?`<b>${esc(d.due)}</b>`:'No deadline set'],
   ['Related',`${d.atms?`<button class="linkbtn" data-a="open" data-v="eng:${d.atms}">ATMS: ${esc(ATMS[d.atms].n)}</button> · `:''}${p?`<button class="linkbtn" data-a="open" data-v="prog:${p.id}">NDP IV: ${esc(p.n)}</button>`:''}`]];
  return `<div class="brief">${rows.map(([a,b])=>`<div class="brow"><span class="xs mut bl">${a}</span><span class="sm grow">${b}</span></div>`).join('')}</div>`}
const _sh12=sheetHTML;
sheetHTML=function(key){let h=_sh12(key);if(!key.startsWith('dir:')||!h)return h;const d=allDirectives(D).find(x=>x.id===key.slice(4));if(!d)return h;
  h=h.replace('<div class="sh-body chatbg">',`<div class="sh-body chatbg">${msgBrief(d)}`);
  // reply options beyond a progress update
  h=h.replace('<button class="btn y" style="margin-top:10px;width:100%" data-a="dirSend"',`<div class="btns" style="margin-top:8px"><button class="btn ghost sm" data-a="dirClarify" data-v="${d.id}">❓ Ask for clarification</button><button class="btn ghost sm" data-a="open" data-v="contacts">↪️ Refer to another office</button></div><button class="btn y" style="margin-top:10px;width:100%" data-a="dirSend"`);
  // completion is not verification
  h=h.replace(/This conversation is closed\./,'This conversation is closed. Mission 86 or a second source may still verify it.');
  return h};
EXT.dirClarify=v=>{const n=$('#dnote'),q=(n?.value||'').trim();if(!q){toast('Type your question in "What you did / evidence" first');n?.focus();return}const d=allDirectives(D).find(x=>x.id===v),last=(D.dirResp[v]||[]).find(r=>r.uk===uKey());
  (D.dirResp[v]=D.dirResp[v]||[]).unshift({id:'dr'+Date.now(),uk:uKey(),by:byLine(),role:role(),sub:scope().find(s=>d.subs==='all'||d.subs.includes(s))||scope()[0],status:'Awaiting information',n:last?.n??null,est:last?.est??null,note:q,ts:Date.now()});
  save();refreshTop();const el=[...document.querySelectorAll('.sheet')].pop()?.querySelector('.sh-body');if(el)el.scrollTop=el.scrollHeight;toast('Question sent ✓')};
const _ds12=dirStep;dirStep=function(d,r){if(r.status==='Awaiting information')return {done:false,txt:'You asked for clarification. The sender and Mission 86 can see your question; the answer will come here.<br><b>Still to do:</b> carry on with what you can while you wait.'};return _ds12(d,r)};

// ---------- NDP IV programme pages: always in the same order ----------
const pgSec=(n,t)=>`<div class="sec"><span class="pnum">${n}</span>${t}</div>`;
function progPage(id){const p=PROG[id],I=PROG_INFO[id];if(!p||!I)return '';const r=role(),g=MANDATE[r]?.group,er=p.atms&&ENGINE_ROLE[p.atms]?ENGINE_ROLE[p.atms][g]:null;
  const pj=PROJECTS.filter(x=>x.prog===id),nd=NDP_MUKONO.filter(x=>x.prog===id),reps=allReports(D).filter(x=>progOf(x)===id),ver=reps.filter(x=>D.verif[x.id]==='ok').length,acts=allActions(D).filter(a=>a.prog===id);
  const can=er?er.can:I.can,coord=er?er.coord:I.coord,refer=er?er.refer:I.refer;
  return `<div class="card"><div class="xs mut">${esc(p.c)} · NDP IV chapter ${I.ch}${p.atms?` · drives ATMS: ${esc(ATMS[p.atms].n)}`:''}</div><h3 style="margin:6px 0 0">${esc(p.n)}</h3></div>
  ${pgSec(1,'What it means')}<div class="card sm">${esc(I.plain)}</div>
  ${pgSec(2,'Why it matters nationally')}<div class="card sm"><b>Goal:</b> ${esc(I.goal)}<details style="margin-top:6px"><summary class="xs" style="font-weight:800;cursor:pointer">Objectives (${I.obj.length})</summary>${I.obj.map(o=>`<div class="bul">${esc(o)}</div>`).join('')}</details><div class="exsrc">📄 NDP IV, p. ${I.pg}</div></div>
  ${pgSec(3,'Why it matters in Mukono')}<div class="card sm">${esc(I.local)}</div>
  ${pgSec(4,'Projects and interventions here')}<div class="card" style="padding:2px 12px">${pj.map(projRow).join('')}${nd.map(x=>`<button class="list-item" data-a="open" data-v="ndpp:${x.id}"><div class="av soft">📘</div><div class="grow"><div class="t1">${esc(x.n)}</div><div class="t2">Committed in NDP IV · ${esc(x.status)}</div></div></button>`).join('')}${pj.length+nd.length?'':'<p class="sm mut" style="margin:10px 0"><b>No project recorded in CivicTrack</b> for this programme in Mukono. That does not mean nothing is happening: ask the District Planner, and report what you see.</p>'}</div>
  ${pgSec(5,'What your office can contribute')}<div class="card sm">${can.map(x=>`<div class="bul">✊🏾 ${esc(x)}</div>`).join('')}<div class="xs mut" style="margin-top:6px">You are not responsible for the national result. You contribute within your own area and mandate.</div></div>
  ${pgSec(6,'Needs another office')}<div class="card sm"><b>Work with:</b> ${coord.map(esc).join(' · ')}<br><b>Refer or escalate:</b> ${refer.map(esc).join(' · ')}</div>
  ${pgSec(7,'Expected results by 2029/30')}<div class="card sm">${I.res.map(x=>`<div class="bul">${esc(x.replace(/;$/,''))}</div>`).join('')}<div class="xs mut" style="margin-top:6px">National results. Local activities and outputs contribute to them; they do not prove them.</div><div class="exsrc">📄 NDP IV, programme results</div></div>
  ${pgSec(8,'Evidence and progress in your area')}<div class="card"><div class="stat"><div><b>${reps.length}</b><span class="xs mut">reports</span></div><div><b>${ver}</b><span class="xs mut">verified reports</span></div><div><b>${acts.length}</b><span class="xs mut">leader actions</span></div><div><b>${pj.length}</b><span class="xs mut">funded projects</span></div></div>${reps.length?'':'<p class="xs mut" style="margin:6px 0 0">0 means nothing has been reported yet, not that nothing exists.</p>'}</div>
  ${pgSec(9,'Act and get help')}<div class="btns"><button class="btn y sm" data-a="newReport" data-v="project">📷 Report what you see</button><button class="btn ghost sm" data-a="newReport" data-v="action">✊🏾 Log an action</button><button class="btn ghost sm" data-a="open" data-v="contacts">📇 Contacts</button>${p.atms?`<button class="btn ghost sm" data-a="open" data-v="eng:${p.atms}">Learn: ${esc(ATMS[p.atms].n)}</button>`:''}</div>`}
const _sh12b=sheetHTML;
sheetHTML=function(key){if(!key.startsWith('prog:'))return _sh12b(key);const id=key.slice(5);if(!PROG_INFO[id])return _sh12b(key);
  return `<div class="sheet" data-key="${esc(key)}"><div class="sh-hdr"><button class="ibtn" data-a="back" aria-label="Back">←</button><h2>${esc(PROG[id].n)}</h2></div><div class="sh-body">${progPage(id)}</div></div>`};

// ---------- Reports: what happened after you sent it ----------
function nextSteps(r){const v=D.verif[r.id],mine=r.uk===uKey(),lvl=r.lvl||(r.k==='action'?'Activity done':null);
  const steps=[['Sent',true,timeLbl(r.ts)],['Seen by Mission 86 and the responsible office',true,'visible on their dashboards'],[v==='ok'?'Verified by a second source':v==='bad'?'Disputed: a second source disagrees':'Waiting for a second source to confirm',v==='ok',v?'':'another leader or officer confirms it'],['Follow-up: did it work?',!!(r.k==='action'&&actRes(r)),r.k==='action'?(actRes(r)?'result logged':'you will be asked'):'the office acts on it']];
  return `<div class="sec">What Happened Next</div><div class="card"><div class="timeline">${steps.map(([t,ok,s])=>`<div class="ev"><div class="sm"><b>${ok?'✓':'○'} ${esc(t)}</b></div><div class="xs mut">${esc(s)}</div></div>`).join('')}</div>${lvl?`<div class="xs mut" style="margin-top:6px">Recorded as: <b>${esc(lvl)}</b>. An activity or output is not proof that the wider outcome has changed.</div>`:''}</div>`}
const _sh12c=sheetHTML;
sheetHTML=function(key){let h=_sh12c(key);if(!h||!/^(rep|act):/.test(key))return h;const id=key.split(':')[1],r=[...allReports(D),...allActions(D)].find(x=>x.id===id);if(!r)return h;
  const i=h.lastIndexOf('</div></div>');return i<0?h:h.slice(0,i)+nextSteps(r)+h.slice(i)};

// ---------- Estimates look like estimates ----------
const _sh12d=sheetHTML;
sheetHTML=function(key){let h=_sh12d(key);if(!h)return h;return h.replace(/<b>Mukono's share:<\/b>/g,"<b>Mukono's share (estimate):</b>").replace(/jobs a year \(Mukono share\)/g,'jobs a year (Mukono share, estimate)')};

// ---------- Copyright on sign-in screens ----------
const COPY_LINE='CivicTrack \u00a9 2026 Odong Stephen Leslie \u00b7 Ordel. All rights reserved.';
const _lv12=loginView;loginView=function(){return _lv12()+`<div class="copy">${COPY_LINE}</div>`};


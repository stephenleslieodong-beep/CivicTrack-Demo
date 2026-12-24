/* CivicTrack Mission 86 · part 10: the 24 December 2026 decisions, for the hub.
   Sign-in is for the national oversight level and OWC's Chief Coordinator and Deputy. All other OWC staff, CIMIC
   and RDCs work from the field app. Analysts at the centre draft next-step notes; the OWC Deputy approves them.
   New sections: tips for area challenges, agricultural zones, and the country's calendar. Messages carry a type
   (task, suggestion, formal instruction) and a budget line. Ideas from the field come from leaders' replies.
   Loaded last: calls render(). */

HUB_ROLES.splice(0,HUB_ROLES.length,
 {id:'owcl',ic:'⭐',n:'OWC Chief Coordinator',d:'Operation Wealth Creation · national',scope:'national',title:'OWC Chief Coordinator'},
 {id:'owcd',ic:'⭐',n:'OWC Deputy Chief Coordinator',d:'Approves next-step notes · national',scope:'national',title:'OWC Deputy Chief Coordinator'},
 {id:'op',ic:'🏛️',n:'Office of the President / Presidency',d:'National oversight',scope:'national',title:'Office of the President'},
 {id:'opm',ic:'🏛️',n:'Office of the Prime Minister',d:'National oversight',scope:'national',title:'Office of the Prime Minister'},
 {id:'npa',ic:'📐',n:'National Planning Authority',d:'National oversight',scope:'national',title:'National Planning Authority'},
 {id:'mof',ic:'💼',n:'Ministry of Finance',d:'National oversight',scope:'national',title:'Ministry of Finance'},
 {id:'owca',ic:'📊',n:'Analyst (centre of government)',d:'Data, reports and draft next steps · national',scope:'national',title:'Analyst'});
Object.assign(RNAME,{owcl:'OWC Chief Coordinator',owcd:'OWC Deputy Chief Coordinator',op:'Office of the President',opm:'Office of the Prime Minister',npa:'National Planning Authority',mof:'Ministry of Finance',owca:'Analyst'});

// ---------- Next-step notes: Analysts draft, the OWC Deputy approves ----------
const _notes10=SECTIONS.notes;SECTIONS.notes=function(){const r=A.role;let h;if(r==='owcd'){A.role='owcr';try{h=_notes10()}finally{A.role=r}}else if(r==='owcr'){A.role='__';try{h=_notes10()}finally{A.role=r}}else h=_notes10();
  return h.replace(/the Regional Coordinator approves it/g,'the OWC Deputy Chief Coordinator approves it').replace('Analysts draft; Regional Coordinators approve.','Analysts draft; the OWC Deputy Chief Coordinator approves.').replace(/Approve for the region/g,'Approve')};
const _napp10=CX.noteApp;CX.noteApp=v=>{if(A.role!=='owcd'){toast('Only the OWC Deputy Chief Coordinator approves next steps');return}_napp10(v)};
const _ndr10=CX.noteDraft;CX.noteDraft=v=>{_ndr10(v);const n=XD('notes',{})[v];if(n&&n.status==='draft')toast('Draft saved: the OWC Deputy Chief Coordinator approves it')};

// ---------- Ideas from the field: from leaders' replies ----------
SECTIONS.ideas=function(){const L=allIdeas(),can=['owcl','owcd','owca'].includes(A.role);
  return head('Ideas from the Field · '+esc(CN),'When a leader finds a better way, they mark it in their reply. Mission 86 can share it with other areas as a suggestion, with the leader\'s name on it.')+
  `<div class="card"><table class="sm" style="width:100%"><tr><th style="text-align:left">Idea</th><th style="text-align:left">From</th><th>Programme</th><th></th></tr>${L.map(x=>`<tr><td><b>${esc(x.t)}</b>${x.sample?' <span class="chip c-demo">SAMPLE</span>':''}</td><td>${esc(x.by||'')}</td><td>${esc((PROG[x.prog]||{}).n||'')}</td>
   <td>${x.spread?'<span class="chip c-ok">Shared</span>':can?`<button class="btn ghost" data-a="ideaShare" data-v="${esc(x.id)}">Share as a suggestion</button>`:''}</td></tr>`).join('')||'<tr><td colspan="4" class="mut">No ideas marked yet.</td></tr>'}</table></div>`};
CX.ideaShare=v=>{const x=allIdeas().find(y=>y.id===v);if(!x)return;
  D.directives.unshift({id:'d'+Date.now(),title:'Idea from the field: '+x.t,short:x.t,body:x.d+' Try it where it fits your area, and report what happened.',why:'Found by '+x.by+', who marked it as a better way.',roles:['lc1','lc2','lc3'],subs:'all',atms:(PROG[x.prog]||{}).atms||'',prog:x.prog,priority:'Medium',kind:'single',mode:'suggestion',due:'',by:(A.title||'Mission 86')+' · '+A.user,ts:Date.now(),credit:x.by,budget:{has:false,txt:'No budget: done with existing means and community effort'}});
  XD('ideaSpread',{})[v]=Date.now();save();render();toast('Shared as a suggestion, credited to '+x.by)};

// ---------- Tips for area challenges ----------
const m86Councils=()=>{const sc=typeof scopeOf==='function'?scopeOf():'national';return sc==='national'?COUNCILS:COUNCILS.filter(c=>c.id===CID)};
SECTIONS.tips=function(){const rows=m86Councils().map(c=>({c,L:tipsFor(c.id)}));const byTip={};rows.forEach(r=>r.L.forEach(t=>(byTip[t.id]=byTip[t.id]||[]).push(r.c)));
  return head('Tips for Area Challenges','Tips come up where an area faces a challenge: the season, wetlands, harvest losses, subsistence. Each is an idea that has worked elsewhere, with its source. Send it as a suggestion to the leaders of the areas where it applies.')+
  TIPS.map(t=>{const cs=byTip[t.id]||[],src=IDEA_SRC[t.idea],sent=XD('tipSent',{})[t.id];return `<div class="card"><div style="display:flex;gap:8px;align-items:center"><b style="flex:1">${esc(t.t)}</b><span class="chip ${cs.length?'c-warn':'c-ok'}">${cs.length} of ${m86Councils().length} areas</span></div>
   <div class="sm" style="margin-top:4px">${esc(t.why)}. <span class="mut">${esc((PROG[t.prog]||{}).n||'')} · ${esc((PROG[t.prog]||{}).c||'')}</span></div>
   ${cs.length?`<div class="xs mut" style="margin-top:4px">Triggered in: ${cs.map(c=>esc(c.short)).join(', ')}</div>`:''}
   ${src?`<div class="xs mut" style="margin-top:2px">Idea source: ${esc(src.s)} · <a href="${src.u}" target="_blank" rel="noopener">source</a></div>`:''}
   ${cs.length?(sent?`<div class="xs" style="margin-top:6px"><span class="chip c-ok">Sent</span> ${ago(sent)}</div>`:`<button class="btn ghost" style="margin-top:8px" data-a="tipSend" data-v="${t.id}">Send as a suggestion to these areas</button>`):''}</div>`}).join('')};
CX.tipSend=v=>{const t=TIPS.find(x=>x.id===v);if(!t)return;const src=IDEA_SRC[t.idea];
  D.directives.unshift({id:'d'+Date.now(),title:t.t,short:t.t,body:t.why+'. '+(src?src.t+'.':'')+' Follow the steps and report with proof.',why:t.why,roles:['lc1','lc2','lc3'],subs:'all',atms:(PROG[t.prog]||{}).atms||'',prog:t.prog,priority:'Medium',kind:'single',count:1,unit:'households',mode:'suggestion',due:'',by:(A.title||'Mission 86')+' · '+A.user,ts:Date.now(),tip:t.id,idea:t.idea,budget:{has:false,txt:'No budget: done with existing means and community effort'}});
  XD('tipSent',{})[v]=Date.now();save();render();toast('Sent: leaders see it in their messages with steps and proof')};

// ---------- Agricultural zones ----------
SECTIONS.zones=function(){return head('Agricultural Zones','Each area\'s zone and the enterprises chosen for it. Leaders encourage these alongside food crops, for the money economy.')+
  `<div class="card"><table class="sm" style="width:100%"><tr><th style="text-align:left">Council</th><th style="text-align:left">Zone</th><th style="text-align:left">Crops</th><th style="text-align:left">Livestock and other</th></tr>${COUNCILS.map(c=>{const z=agzOf(c.id);return z?`<tr><td>${esc(c.short)}</td><td>${esc(z.n)}</td><td>${z.crops.slice(0,6).map(esc).join(', ')}${z.crops.length>6?'…':''}</td><td>${z.stock.map(esc).join(', ')}</td></tr>`:''}).join('')}</table>
  <p class="xs mut" style="margin:8px 0 0">Source: ${esc(AGZ_SRC.t)} <a href="${AGZ_SRC.u}" target="_blank" rel="noopener">source</a>. Teso and Karamoja share one list in the source. Check with the zonal research institutes (ZARDIs) and District Production Offices before large plans.</p></div>`};

// ---------- The country's calendar ----------
SECTIONS.cal=function(){const ev=calendarFor(CID),fmt=s=>new Date(s).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
  return head('Country Calendar · '+esc(CN),'The rhythm of the year: seasons, school terms, the budget timetable and releases. Use it to support leaders ahead of each moment.')+
  `<div class="card"><table class="sm" style="width:100%"><tr><th style="text-align:left">When</th><th style="text-align:left">What</th><th style="text-align:left">What leaders do</th><th></th></tr>${ev.map(e=>`<tr><td>${fmt(e.from)}${e.to!==e.from?' – '+fmt(e.to):''}</td><td><b>${esc(e.t)}</b><div class="xs mut">${esc(e.src||'')}</div></td><td>${esc(e.what)}</td><td><span class="chip ${e.st==='real'?'c-real':'c-warn'}">${e.st==='real'?'REAL':'ESTIMATE'}</span></td></tr>`).join('')}</table></div>`};

NAV.push(['tips','💡','Tips for Area Challenges'],['zones','🌾','Agricultural Zones'],['cal','📅','Country Calendar']);
(function(){const add=(q,ids)=>{const g=NAV_GROUPS.find(x=>x[0]===q);if(g)ids.split(' ').forEach(i=>{if(!g[1].split(' ').includes(i))g[1]+=' '+i})};
  add('What needs coordination?','tips cal');add('Who and what is involved?','zones');
  ['tips','cal','zones'].forEach(id=>{const i=NAV.findIndex(n=>n[0]===id);if(i<0)return;const it=NAV.splice(i,1)[0],g=NAV_GROUPS.find(x=>x[1].split(' ').includes(id));if(!g){NAV.push(it);return}
    const mates=g[1].split(' ').filter(k=>k!==id&&NAV.some(n=>n[0]===k));let at=-1;mates.forEach(k=>{const j=NAV.findIndex(n=>n[0]===k);if(j>at)at=j});NAV.splice(at<0?NAV.length:at+1,0,it)})})();

// ---------- Budget line on new messages ----------
let BUD_PICK='no',BUD_AMT='';
const _dir10=SECTIONS.directives;SECTIONS.directives=function(){return _dir10().replace('<button class="btn y" data-a="issue">',`<label class="sm" style="display:flex;gap:6px;align-items:center">Budget <select class="in" id="dfBud" style="width:auto"><option value="no" ${BUD_PICK==='no'?'selected':''}>No budget</option><option value="yes" ${BUD_PICK==='yes'?'selected':''}>Has a budget</option></select><input class="in" id="dfBudAmt" style="width:160px" placeholder="UGX amount and source" value="${esc(BUD_AMT)}"></label><button class="btn y" data-a="issue">`)};
document.addEventListener('change',e=>{if(e.target&&e.target.id==='dfBud')BUD_PICK=e.target.value;if(e.target&&e.target.id==='dfBudAmt')BUD_AMT=e.target.value});
document.addEventListener('input',e=>{if(e.target&&e.target.id==='dfBudAmt')BUD_AMT=e.target.value});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-a="issue"]');if(!b)return;const n=D.directives.length;setTimeout(()=>{if(D.directives.length>n){
  D.directives[0].budget=BUD_PICK==='yes'?{has:true,txt:'Has a budget'+(BUD_AMT.trim()?': '+BUD_AMT.trim():'')}:{has:false,txt:'No budget: done with existing means and community effort'};BUD_PICK='no';BUD_AMT='';save()}},60)},true);

render();

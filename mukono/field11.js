/* CivicTrack field app · part 11: season calendar, "where your impact is strongest", honest photo labels. Loaded last. */

// ---------- Photos: taken in CivicTrack vs uploaded ----------
// A photo counts as taken in CivicTrack only if it came from the Take photo button AND the file was created in the last 2 minutes.
async function photoMeta(f,want){const now=Date.now(),fresh=f.lastModified&&Math.abs(now-f.lastModified)<120000;
  if(want==='cam'&&fresh){const p=await Promise.race([getPos().catch(()=>null),new Promise(r=>setTimeout(()=>r(null),4000))]);
    return {src:'cam',ts:now,gps:p?`${p.lat.toFixed(4)}, ${p.lng.toFixed(4)}`:'',by:byLine()}}
  return {src:'file',fileTs:f.lastModified||0}}
const PM_TXT={cam:m=>`📷 Taken in CivicTrack · ${new Date(m.ts).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}${m.gps?' · 📍 '+m.gps:' · location not available'}${m.by?' · '+m.by:''}`,
  file:m=>'🖼️ Uploaded · time and place not verified'};
function photoMetaHTML(d){const M=d.photoMeta||[];if(!M.length)return `<div class="xs mut" style="margin-top:4px">📷 <b>Take photo</b> records the time and your location. 🖼️ <b>Upload</b> is for photos already on your phone or computer; their time and place cannot be checked.</div>`;
  return `<div class="pmeta">${M.map((m,i)=>`<div class="xs">${i+1}. ${esc(PM_TXT[m.src](m))}</div>`).join('')}</div>`}
function photoMetaList(r){const M=r.photoMeta||[];return M.length?`<div class="pmeta">${M.map((m,i)=>`<div class="xs">${i+1}. ${esc(PM_TXT[m.src](m))}</div>`).join('')}</div>`:(r.photos?.length?'<div class="pmeta"><div class="xs">Photo source not recorded (older report).</div></div>':'')}

// ---------- Season strip ----------
const stChip=s=>s.st==='real'?'<span class="chip c-real">UNMA forecast</span>':'<span class="chip c-demo">DEMO · typical</span>';
function seasonStrip(compact){const now=seasonNow(),nx=seasonNext();const cur=now[now.length-1]||nx[0];if(!cur)return '';
  return compact?`<button class="seasonbar" data-a="open" data-v="focus"><span>🌦️</span><span class="grow"><b>${esc(cur.stage)}</b> · ${esc(cur.n.split(' · ')[1]||'')}</span><span class="xs">Your focus ›</span></button>`
  :`<div class="season">${[...now,...nx].map(s=>`<div class="sbox ${now.includes(s)?'on':''}"><div class="xs" style="font-weight:800">${now.includes(s)?'NOW':'NEXT'}</div><div class="sm" style="font-weight:800">${esc(s.n)}</div><div class="xs">${esc(s.stage)}</div>${stChip(s)}</div>`).join('')}</div>`}
// government calendar: what falls in the next 6 weeks
const MON={Jan:0,Feb:1,Mar:2,Apr:3,May:4,Jun:5,Jul:6,Aug:7,Sep:8,Oct:9,Nov:10,Dec:11};
function govSoon(){const t=new Date(),out=[];BUDGET_CAL.forEach(([d,e])=>{const m=d.match(/(\d+)\s+([A-Z][a-z]{2})/);if(!m)return;let dt=new Date(t.getFullYear(),MON[m[2]],+m[1]);if(dt<t-864e5)dt=new Date(t.getFullYear()+1,MON[m[2]],+m[1]);if(dt-t<45*864e5)out.push([d,e])});return out}
const ROLE_SHORT={lc1:'LC1',lc2:'LC2',lc3:'LC3',lc5:'LC5',mp:'MP',rdc:'RDC',owc:'OWC',cimic:'CIMIC'};
const GOV_ROLES=['mp','lc5','lc3','rdc'];

// ---------- Where your impact is strongest ----------
function focusSheet(){const r=role(),L=layersFor(r),now=seasonNow();
  return `<div class="card sm">Put your effort where your office has the most reach. These steps need little or no new government money: they rely on mobilising people, coordinating offices and following up.</div>
  ${seasonStrip(false)}
  ${now.map(s=>`<div class="card sm"><b>${esc(s.n)}</b> ${stChip(s)}<div style="margin-top:4px">${esc(s.txt)}</div><div class="exsrc">📄 ${esc(s.src)}</div></div>`).join('')}
  ${GOV_ROLES.includes(r)&&govSoon().length?`<div class="sec">🏛️ Planning and Budget Dates Coming Up</div><div class="card" style="padding:4px 12px">${govSoon().map(([d,e])=>`<div class="brow"><span class="chip">${esc(d)}</span><span class="grow sm">${esc(e)}</span></div>`).join('')}<div class="exsrc">📄 MOFPED Times Issue 19, Client Charter</div></div>`:''}
  ${L.map(x=>{const st=x.steps[r],lv=RLEVEL[st[0]];return `<div class="sec">${esc(x.cl)}${x.now?' · <span style="color:var(--warn-ink)">in season now</span>':''}</div><div class="card fcard ${x.now?'now':''}">
   <div class="sm" style="font-weight:800">${esc(x.n)}</div><div class="xs mut" style="margin:2px 0 8px">${esc(x.why)}</div>
   <div class="yourstep"><span class="chip ${lv[2]}">${lv[3]} Your part: ${lv[0]}</span>${st[2]?' <span class="chip">No new government money needed</span>':''}<div class="sm" style="margin-top:6px">${esc(st[1])}</div></div>
   <div class="btns" style="margin-top:8px"><button class="btn y sm" data-a="focusLog" data-v="${x.id}">✍️ Log what I did</button>${x.atms?`<button class="btn ghost sm" data-a="open" data-v="eng:${x.atms}">Learn: ${esc(ATMS[x.atms].n)}</button>`:''}</div>
   <details style="margin-top:8px"><summary class="xs" style="font-weight:800;cursor:pointer">Who else does what along this chain</summary>${Object.entries(x.steps).filter(([k,v])=>k!==r&&v[0]!=='view').map(([k,v])=>`<div class="brow"><span class="xs" style="width:84px;flex:none;font-weight:700">${esc(ROLE_SHORT[k]||k.toUpperCase())}</span><span class="grow xs">${esc(v[1])}</span></div>`).join('')}</details></div>`}).join('')}
  <div class="xs mut" style="margin:8px 4px">Steps are suggestions within each office's role. Season dates marked DEMO are the usual pattern; they change when UNMA issues the next forecast.</div>`}
EXT.focusLog=v=>{const x=LAYERS.find(q=>q.id===v);if(!x)return;V.draft=newDraft('action:meeting');V.draft.rt=x.n;openSheet('new');setTimeout(()=>{const t=document.querySelector('#rt');if(t&&!t.value){t.value=x.n.slice(0,80)}},30)};

const _sh11=sheetHTML;
sheetHTML=function(key){if(key==='focus')return `<div class="sheet" data-key="focus"><div class="sh-hdr"><button class="ibtn" data-a="back" aria-label="Back">←</button><h2>Where Your Impact Is Strongest</h2></div><div class="sh-body">${focusSheet()}</div></div>`;return _sh11(key)};

// Home: season and focus on the Today card (LC1, LC2), a slim bar for everyone else
const _tc11=todayCard;todayCard=function(){const h=_tc11(),r=role(),top=layersFor(r)[0];if(!top)return h;const st=top.steps[r];
  return h.replace('<div class="today-2">',`<button class="today-row" data-a="open" data-v="focus"><span class="tq">🌦️</span><span class="grow"><b>This season: ${esc((seasonNow().slice(-1)[0]||{stage:''}).stage)}</b><br><span class="sm">${esc(st[1].split('.')[0])}.</span></span><span class="go">›</span></button><div class="today-2">`)};
const _mv11=messagesView;messagesView=function(){const h=_mv11();return S.user&&!SIMPLE()&&(V.mf||'all')!=='done'?seasonStrip(true)+h:h};
// ATMS tab: focus first, for every role
const _bf11=blocksFor;blocksFor=function(tab){const B=_bf11(tab);if(tabList()[tab]?.n!=='ATMS'||!S.user)return B;const s=seasonNow().slice(-1)[0];
  return [{key:'focus',ic:'🌦️',t:'Where Your Impact Is Strongest',sub:s?s.stage:'This season'},...B]};
const _ka11=SIMPLE_KEEP.ATMS;SIMPLE_KEEP.ATMS={lc1:['focus',..._ka11.lc1],lc2:['focus',..._ka11.lc2]};

// ---------- Desktop: LC1 and LC2 see Today, the season and their top steps on the right ----------
function focusCards(n){const r=role();return layersFor(r).slice(0,n).map(x=>{const st=x.steps[r],lv=RLEVEL[st[0]];return `<div class="card fcard ${x.now?'now':''}"><div class="row"><b class="sm grow">${esc(x.n)}</b>${x.now?'<span class="chip c-warn">In season now</span>':''}</div><div class="xs mut" style="margin:2px 0 6px">${esc(x.cl)}</div><div class="sm"><span class="chip ${lv[2]}">${lv[3]} ${lv[0]}</span> ${esc(st[1])}</div><div class="btns" style="margin-top:8px"><button class="btn y sm" data-a="focusLog" data-v="${x.id}">✍️ Log what I did</button></div></div>`}).join('')}
const _hp11=homePanel;homePanel=function(){if(!S.user||!WEB||!SIMPLE())return _hp11();const t=tabList()[V.tab];if(t.n!=='Messages')return _hp11();
  return `<div class="wide"><div class="whead"><h1>Today · ${esc(S.user.area.split(',')[0])}</h1></div>
   <div class="wgrid"><div>${todayCard()}${seasonStrip(false)}</div>
   <div><div class="sec" style="margin-top:10px">Where your impact is strongest</div>${focusCards(3)}<button class="btn ghost" data-a="open" data-v="focus">See all steps for this season</button></div></div>
   <p class="xs mut" style="margin-top:12px">Choose a message on the left to act on it. Your updates appear in the same conversation.</p></div>`};
render();

/* CivicTrack field app · part 14: choose your district or city first, then your position.
   Shows the chosen council's own names, people, money and scenario. Loaded last. */

// ---------- Position list wording for the chosen council ----------
(function(){const f=id=>ROLES.find(r=>r.id===id);
  if(!IS_MUKONO){f('mp').d=`MPs for ${CN} · names not yet loaded`;f('lc5').d=TITLE.lg;}
  if(IS_CITY){f('lc5').n='City Mayor';f('lc3').n='Division Mayor';f('lc3').d='Choose your division';f('lc2').n='Ward Chairperson';f('lc2').d='Choose division & ward';
    f('lc1').n='Cell Chairperson';f('lc1').d=`${Object.values(VILLAGES).reduce((a,s)=>a+Object.values(s).flat().length,0)} cells listed · or type yours`;f('rdc').n='Resident City Commissioner'}})();

// ---------- Step 0: pick your district or city ----------
const councilOk=()=>{try{return sessionStorage.getItem('ctCouncilOk')==='1'}catch(e){return true}};
function councilCard(c){return `<button class="role" data-a="pickCouncil" data-v="${c.id}" style="${c.id===CID?'border-color:var(--g)':''}"><span class="ic">${c.type==='city'?'🏙️':'📍'}</span><span class="grow"><b>${esc(c.n)}</b><br><span class="sm mut">${c.pop.toLocaleString()} people (Census 2024) · ${c.counts.subs} ${c.type==='city'?'divisions':'sub-counties'}</span></span><span class="mut">›</span></button>`}
function councilPicker(){
  const groups=REGIONS4.map(r=>{const cs=COUNCILS.filter(c=>c.region===r);const subs=SUBREGION_FILTERS[r];
    return `<div class="sec" style="margin:14px 0 6px">${r} Region</div>${subs?subs.map(sr=>`<div class="xs mut" style="margin:6px 2px 4px;font-weight:800">${sr}</div>${cs.filter(c=>c.sub===sr).map(councilCard).join('')}`).join(''):cs.map(councilCard).join('')}`}).join('');
  return `<div class="ribbon">WORKING DEMO · 13 COUNCILS</div><div class="login">
  <div class="cover"><div class="logo"><span class="mark"><i></i></span>CivicTrack</div><img class="nice" src="${LOGO}" alt="NICE-UG logo"></div>
  <div class="mut sm" style="margin-top:6px">Understand · Act · Account: from the national plan to village action</div>
  <div class="steps"><i class="on"></i><i></i><i></i><i></i></div>
  <h2 style="margin:0 0 4px">Choose Your District or City</h2><p class="mut sm" style="margin:0 0 6px">Pick the council where you hold office. Your positions, places and messages follow from this choice.</p>
  ${groups}
  <p class="xs mut" style="margin-top:12px">Places: Electoral Commission administrative units (July 2022). Population: UBOS Census 2024. Cities are separate councils from the districts around them.</p>
  <div style="text-align:center;margin-top:22px;font-size:13px">${WEB?`📱 On a phone? <a href="../">Open the phone app</a>`:`💻 On a computer? <a href="web/">Open CivicTrack Web</a>`}</div></div>`}
const _lv14=loginView;
loginView=function(){if(!councilOk())return councilPicker();let h=_lv14();
  if(V.login.step===0)h=h.replace('<h2 style="margin:0 0 4px">Select Your Position</h2>',`<button class="sm" data-a="changeCouncil" style="color:var(--g);font-weight:700;padding:0 0 10px">‹ Change district or city</button><div class="card" style="padding:8px 12px;margin-bottom:10px"><b>📍 ${esc(CNF)}</b> <span class="xs mut">· ${esc(CC.region)} Region · ${esc(CC.sub)}</span></div><h2 style="margin:0 0 4px">Select Your Position</h2>`);
  if(!IS_MUKONO)h=h.replace(/Suggestions come from[^<]*/,`Suggestions come from the ${CC.type==='city'?'cells':'villages'} listed by the Electoral Commission (July 2022). Type yours if it is missing.`);
  return h};
EXT.pickCouncil=v=>{try{localStorage.setItem('ctCouncil',v);sessionStorage.setItem('ctCouncilOk','1')}catch(e){}V.login={step:0};if(v===CID){render();return}location.reload()};
EXT.changeCouncil=()=>{try{sessionStorage.removeItem('ctCouncilOk')}catch(e){}V.login={step:0};render()};

// ---------- Remember the council with the signed-in leader ----------
const _save14=save;save=function(){if(S.user&&!S.user.council)S.user.council=CID;return _save14.apply(this,arguments)};
if(S.user&&!S.user.council){S.user.council=CID}
if(S.user){try{sessionStorage.setItem('ctCouncilOk','1')}catch(e){}}

// ---------- Money for councils other than Mukono: the approved budget, with its source ----------
function councilMoneyCard(){
  if(LGB.none)return `<div class="card sm"><b>${esc(CNF)}: approved budget not yet loaded</b><p class="mut" style="margin:4px 0">${esc(LGB.note||'')}</p><div class="exsrc">📄 Local government budgets are published by MoFPED · <a href="${LGB.src[1]}" target="_blank" rel="noopener">budget.finance.go.ug</a></div></div>`;
  const tot=LGB.total,row=([n,v])=>`<tr><td>${esc(n)}</td><td class="n">${ugxK(v)}</td><td class="n mut">${tot?Math.round(v/tot*100):0}%</td></tr>`;
  return `<div class="card"><div class="xs mut">${esc(CNF)} · Vote ${esc(VOTES.district.code)} · <span class="chip c-real">REAL</span></div><h3 style="margin:4px 0">${ugxK(tot)} <span class="sm mut">approved for FY${esc(LGB.fy)}</span></h3>
   ${LGB.note?`<p class="xs mut" style="margin:2px 0 6px">${esc(LGB.note)}</p>`:''}
   ${LGB.bySource.length?`<div class="sec" style="margin:8px 0 4px">Where the money comes from</div><table class="sm" style="width:100%">${LGB.bySource.map(row).join('')}</table>`:''}
   ${LGB.split.length?`<div class="sec" style="margin:8px 0 4px">What it is for</div><table class="sm" style="width:100%">${LGB.split.map(x=>row([x[0],x[1]])).join('')}</table>`:''}
   <div class="exsrc">📄 ${esc(LGB.src[0])} · <a href="${LGB.src[1]}" target="_blank" rel="noopener">budget.finance.go.ug</a></div></div>`}
if(!IS_MUKONO){const _sh14=sheetHTML;sheetHTML=function(key){
  if(key==='lgplan'||key==='budget'){const t=key==='lgplan'?`What ${CN} Plans to Spend`:'Budget Follow-up';
    const pj=PROJECTS_ALL;
    const b=`${councilMoneyCard()}
     <div class="sec">Documented Projects and Investments</div><div class="card" style="padding:2px 12px">${pj.length?pj.map(p=>`<div class="list-item"><div class="grow"><b class="sm">${esc(p.n)}</b><div class="xs mut">${esc((ST[p.status]||[''])[0])}${p.note&&p.note!=='—'?' · '+esc(p.note):''}</div><div class="xs"><a href="${p.url}" target="_blank" rel="noopener">Source</a> · ${esc(p.srcTxt||'')}</div></div></div>`).join(''):`<p class="sm mut">No project loaded for ${esc(CN)} yet. Ask the ${IS_CITY?'Town Clerk':'Chief Administrative Officer'} for the approved work plan, and report projects you see.</p>`}</div>
     <div class="sec">Budget Calendar</div><div class="card" style="padding:2px 12px">${BUDGET_CAL.map(([d,e])=>`<div class="list-item"><div class="av soft" style="font-size:11px;width:64px;border-radius:8px">${esc(d)}</div><div class="grow sm">${esc(e)}</div></div>`).join('')}</div>
     <p class="xs mut">District plan (DDP IV) targets and quarterly performance for ${esc(CN)} are not yet loaded. Nothing here is estimated.</p>`;
    return mSheet(key,t,b)}
  return _sh14(key)}}

// ---------- Remove Mukono-only items (sources, places, firms) from screens of other councils ----------
const SCRUB_RE=/mukono\.go\.ug|Mukono%20|Vote 899|vote 899|Namanve|Namataba|MuZARDI|Ntawo|Kyagalanyi|Ssezibwa|Katosi|Koome|Kasuulo|Kyaggwe|Kabanga|Ntenjeru|Kigombya|Kyetume|Nambooze|Ddamba|Saran Agro|Roofings|Tian Tang|Kasenge/;
const SCRUB_SEL='.list-item,button,li,tr,.bul,.exsrc,.src,p,a,.stage,.chip,option,.card';
function scrubHTML(h){if(IS_MUKONO||typeof h!=='string'||!SCRUB_RE.test(h))return h;const t=document.createElement('template');t.innerHTML=h;
  for(let n=0;n<6;n++){const els=[...t.content.querySelectorAll(SCRUB_SEL)].filter(e=>SCRUB_RE.test(e.outerHTML));if(!els.length)break;els.filter(e=>!els.some(o=>o!==e&&e.contains(o))).forEach(e=>e.remove())}
  return t.innerHTML}
if(!IS_MUKONO){const _shScrub=sheetHTML;sheetHTML=function(key){return scrubHTML(_shScrub(key))}}

/* CivicTrack field app · part 25 (v20).
   1. Quarterly basket of checks: every seat checks a set number of assets each quarter, spread over the four NDP IV clusters,
      chosen from its own area and from places nobody else has checked this quarter. It shows in Messages all quarter.
   2. Idle facilities: when a check finds a store, cooler, market or water-for-production facility idle, a case opens.
      It moves in stages that unlock one after another: the leader confirms why → OWC holds local talks through the proper
      channels and records why it first failed → a solution agreed locally, or proposed by OWC → back in use → serving people
      (confirmed by the next quarter's check). Mission 86 sees totals at the end of the quarter.
   3. Every asset page shows its NDP IV cluster and programme. */

// ---------- 1. Quarterly basket ----------
const BASKET={lc1:[1,1,1,1],lc2:[1,1,1,1],lc3:[2,2,2,2],lc5:[3,3,3,3],lc5v:[3,3,3,3],mp:[3,3,3,3],rdc:[3,3,3,3],owc:[6,2,2,2],cimic:[1,2,1,2]};
const bkQuota=()=>BASKET[role()]||[2,2,2,2];
function bkHash(s){let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h}
function bkLast(it){return (regChecks()[it.id]||[])[0]}
function basket(){const q=fyQ(),me=myUK(),quota=bkQuota(),all=regMine(),off=bkHash(me);
  return CL4.map((c,ci)=>{const L=all.filter(it=>assetProg(it).ci===ci);
    const mine=L.filter(it=>(regChecks()[it.id]||[]).some(x=>x.uk===me&&inQ(x.ts,q)));
    const others=new Set(L.filter(it=>(regChecks()[it.id]||[]).some(x=>x.uk!==me&&inQ(x.ts,q))).map(it=>it.id));
    const att=L.filter(it=>['Not working','Partly working'].includes(regStatus(it))||idleOpenFor(it.id));
    const subs=[...new Set(L.map(it=>subName(it.sub)||'~'))].sort(),rot=subs.length?off%subs.length:0,order=[...subs.slice(rot),...subs.slice(0,rot)];
    const rest=L.filter(it=>!att.includes(it)).sort((a,b)=>order.indexOf(subName(a.sub)||'~')-order.indexOf(subName(b.sub)||'~')||((bkLast(a)||{ts:0}).ts-(bkLast(b)||{ts:0}).ts));
    const pool=[...att,...rest].filter(it=>!mine.includes(it)&&!others.has(it.id));
    const need=Math.max(0,quota[ci]-mine.length),picks=pool.slice(0,need);
    return {ci,c,quota:quota[ci],total:L.length,done:mine,picks,empty:!L.length}})}
function bkSummary(){const B=basket(),q=fyQ(),done=B.reduce((a,b)=>a+Math.min(b.done.length,b.quota),0),tot=B.reduce((a,b)=>a+b.quota,0),left=q?Math.max(0,Math.ceil((q.e-Date.now())/864e5)):0;return {B,done,tot,left,q}}
// the register card (replaces the v19 schedule card)
inspCard=function(){const {B,done,tot,left,q}=bkSummary();if(!q)return '';
  return `<div class="card" style="border-left:5px solid var(--g)"><div class="row"><b class="grow">🗓️ This quarter's checks: ${done} of ${tot}</b><span class="xs mut">${left} days left</span></div>
    <p class="sm" style="margin:4px 0 8px">Each quarter your seat checks a few places from every NDP IV cluster, so the picture of your area is complete. Places others already checked this quarter are left out, so together leaders cover every asset in the year.</p>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;text-align:center">${B.map(b=>`<div style="background:var(--n-50,#f6f6f6);border-radius:8px;padding:6px 2px"><div style="font-size:18px">${b.c[2]}</div><div class="xs" style="font-weight:700">${esc(b.c[1])}</div><div class="sm"><b>${Math.min(b.done.length,b.quota)}</b> of ${b.quota}</div></div>`).join('')}</div>
    <button class="btn y" style="width:100%;margin-top:10px;min-height:48px" data-a="open" data-v="regplan">See this quarter's places</button>
    <p class="xs mut" style="margin:6px 0 0">${esc(q.label)}. Quarters follow the government financial year (July to June).</p></div>`};
inspSheet=function(){const {B,done,tot,left,q}=bkSummary();
  return `<div class="card sm" style="margin-top:0"><b>${done} of ${tot} done · ${left} days left in ${esc(q?q.label:'this quarter')}</b><br>Tap a place to check it. Places needing attention come first, then places grouped by sub-county so visits can be combined.</div>
   ${B.map(b=>`<div class="sec">${b.c[2]} ${esc(b.c[0])} · ${Math.min(b.done.length,b.quota)} of ${b.quota}</div><div class="card" style="padding:2px 12px">
     ${b.done.map(it=>regRow(it).replace('<span class="chev">','<span class="chip c-ok" style="margin-right:6px">checked</span><span class="chev">')).join('')}
     ${b.picks.map(regRow).join('')}
     ${b.empty?`<p class="sm" style="margin:8px 0">None listed in your area for this cluster yet.${b.ci===3?' For example: a sub-county office, a police post or a court.':b.ci===0?' For example: a milk cooler, a store or a processing plant.':''}</p><button class="btn ghost sm" style="margin-bottom:8px" data-a="open" data-v="regadd">＋ Add one</button>`:(!b.picks.length&&b.done.length<b.quota?'<p class="xs mut" style="margin:8px 0">Every place here has been checked this quarter. Well covered.</p>':'')}</div>`).join('')}
   <p class="xs mut">Your seat checks ${bkQuota().join(' · ')} places a quarter (production · enablers · social · governance).</p>`};
// It stays in Messages all quarter, with the days left
const _thr25=threads;threads=function(){const T=_thr25();if(!S.user)return T;try{const {B,done,tot,left,q}=bkSummary();
  if(q&&tot)T.push({key:'regplan',ic:'🗓️',c:'var(--g)',title:`This quarter's checks: ${done} of ${tot}`,sub:B.map(b=>`${b.c[1]} ${Math.min(b.done.length,b.quota)}/${b.quota}`).join(' · '),ts:q.s.getTime()+(done<tot&&left<=21?9e12:0),
    snip:done>=tot?'All done for this quarter. Thank you.':`${left} days left. Next: ${((B.find(b=>b.picks.length)||{picks:[]}).picks[0]||{n:'add a missing asset'}).n}`,st:done>=tot?{done:true,label:'Done',cls:'c-ok'}:{done:false,label:left<=21?left+' days left':'In progress',cls:left<=21?'c-warn':'c-demo'}});
  idleCases().filter(c=>c.stage<=5&&idleMine(c)).forEach(c=>T.push({key:'idle:'+c.id,ic:'🏭',c:'var(--warn)',title:'Idle facility: '+c.n,sub:`${subName(c.sub)||''} · ${c.pn||''}`,ts:c.uts||c.ts,snip:`Stage ${c.stage} of 5: ${IDLE_ST[c.stage-1][0]}`+(idleMyTurn(c)?' · your step':''),st:{done:false,label:idleMyTurn(c)?'Your step':'Stage '+c.stage+' of 5',cls:idleMyTurn(c)?'c-warn':'c-demo'}}))}catch(e){}
  return T.sort((a,b)=>b.ts-a.ts)};

// ---------- 2. Idle facility cases ----------
const isOWC=()=>role()==='owc';
function idleMine(c){if(isOWC())return true;const sc=scope();return sc.length>=SUBS.length||!c.sub||sc.includes(c.sub)}
function idleMyTurn(c){if(c.stage===1)return c.uk===myUK()||['lc3','lc5','lc1','lc2','mp','rdc'].includes(role());if(c.stage===2)return isOWC();if(c.stage===3)return isOWC()||['lc3','lc5'].includes(role());if(c.stage===4||c.stage===5)return true;return false}
function idleLog(c,text){(c.log=c.log||[]).push({ts:Date.now(),by:byLine(),role:role(),text});c.uts=Date.now()}
function chipsMulti(name,opts,sel){return `<div class="opts" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">${opts.map((o,i)=>`<label class="mchip" style="cursor:pointer"><input type="checkbox" name="${name}" value="${i}" ${(sel||[]).includes(i)?'checked':''} style="margin-right:4px">${esc(o)}</label>`).join('')}</div>`}
function chipsOne(name,opts,sel){return `<div class="opts" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">${opts.map((o,i)=>`<label class="mchip" style="cursor:pointer"><input type="radio" name="${name}" value="${i}" ${sel===i?'checked':''} style="margin-right:4px">${esc(o)}</label>`).join('')}</div>`}
const readMulti=n=>[...document.querySelectorAll(`input[name="${n}"]:checked`)].map(x=>+x.value);
const readOne=n=>{const x=document.querySelector(`input[name="${n}"]:checked`);return x?+x.value:null};
function idleOpen(it,ans){const L=idleCases(),P=assetProg(it),why=[];if(ans){const m=ans.maint||[];if(Array.isArray(m)){if(m.includes(1))why.push(4);if(m.includes(2))why.push(3)}}
  const c={id:'id'+Date.now(),aid:it.id,n:it.n,sub:it.sub||'',kind:P.kind,prog:P.prog,pn:P.pn,council:CID,ts:Date.now(),uts:Date.now(),uk:myUK(),by:byLine(),stage:1,why,log:[]};
  idleLog(c,`Found idle during this quarter's check.`);L.unshift(c);save();return c}
function idleSheet(id){const c=idleCases().find(x=>x.id===id);if(!c)return '<p class="sm">This case is no longer open.</p>';const turn=idleMyTurn(c);
  const track=IDLE_ST.map((s,i)=>{const n=i+1,st=n<c.stage?'done':n===c.stage?'now':'locked';return `<div style="display:flex;gap:8px;align-items:flex-start;margin:4px 0;opacity:${st==='locked'?.45:1}"><span style="width:22px;height:22px;border-radius:50%;flex:none;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;color:#fff;background:${st==='done'?'var(--ok)':st==='now'?'var(--warn-ink,#b26a00)':'var(--n-400,#999)'}">${st==='done'?'✓':n}</span><div class="sm"><b>${esc(s[0])}</b> <span class="xs mut">· ${esc(s[1])}</span>${st==='locked'?'<div class="xs mut">Unlocks after stage '+(n-1)+'</div>':''}</div></div>`}).join('');
  const chat=(c.log||[]).map(l=>`<div style="background:var(--n-50,#f6f6f6);border-radius:10px;padding:8px 10px;margin:6px 0"><div class="xs mut">${esc(l.by||'')} · ${typeof ago==='function'?ago(l.ts):''}</div><div class="sm">${esc(l.text)}</div></div>`).join('');
  let form='';
  if(c.stage===1)form=turn?`<b>Stage 1: why is it idle?</b><label class="f">What stops it working? (tap all that apply)</label>${chipsMulti('iw',IDLE_WHY,c.why)}
      <label class="f">Who is meant to run it?</label>${chipsOne('io',IDLE_OP,c.op)}<label class="f">Idle for how long?</label>${chipsOne('is',IDLE_SINCE,c.since)}
      <p class="xs mut" style="margin:8px 0 0">Facilities like this usually stay government property, run by an operator under a contract with the district or a ministry. The contract says who maintains the equipment and the generator.</p>
      <button class="btn y" style="width:100%;margin-top:10px" data-a="idleStep" data-v="${c.id}|1">Send to OWC</button>`:`<p class="sm">Waiting for the leader who found it to confirm why it is idle.</p>`;
  if(c.stage===2)form=turn?`<b>Stage 2: local talks (OWC)</b><p class="sm" style="margin:4px 0">Meet the local leadership through the proper channels and agree why it failed in the first place.</p><label class="f">Who took part?</label>${chipsMulti('im',IDLE_MET,c.met)}
      <label class="f">Why it failed at first (agreed)</label>${chipsMulti('if',IDLE_WHY,c.fail||c.why)}<input class="in" id="ifn" placeholder="In a sentence: what went wrong first" style="margin-top:6px" value="${esc(c.failNote||'')}">
      <button class="btn y" style="width:100%;margin-top:10px" data-a="idleStep" data-v="${c.id}|2">Record the talks</button>`:`<p class="sm">With OWC. OWC will meet the local leadership (production and commercial officers, the CAO, chairpersons, the operator and users) to agree why it failed.</p>${idleNote(c)}`;
  if(c.stage===3)form=turn?`<b>Stage 3: the solution</b><label class="f">Was a solution agreed locally?</label>${chipsOne('iy',['Yes','No, not yet'],c.agreed)}
      <div id="iyes"><label class="f">What was agreed? (tap all that apply)</label>${chipsMulti('ix',IDLE_FIX,c.fix)}<label class="f">Who leads it</label><input class="in" id="ixl" placeholder="e.g. District Commercial Officer with the dairy cooperative" value="${esc(c.lead||'')}"><label class="f">By when</label><input class="in" id="ixd" type="month" value="${esc(c.by2||'')}"></div>
      ${isOWC()?`<label class="f">If no local solution: OWC's proposal</label><textarea class="in" id="ixp" placeholder="What OWC proposes, who would act, and by when">${esc(c.owcProp||'')}</textarea>`:'<p class="xs mut">If no local solution is reached, OWC proposes one.</p>'}
      <button class="btn y" style="width:100%;margin-top:10px" data-a="idleStep" data-v="${c.id}|3">Save the solution</button>`:`<p class="sm">OWC and local leaders are agreeing a solution.</p>${idleNote(c)}`;
  if(c.stage===4)form=`<b>Stage 4: back in use?</b>${c.owcProp?`<div class="sm" style="background:#fff8e6;border-radius:8px;padding:8px;margin:6px 0"><b>OWC's proposal:</b> ${esc(c.owcProp)}</div>`:''}<label class="f">Is it working again?</label>${chipsOne('iu',['Yes, operating','Partly','Not yet'],null)}<label class="f">About how many farmers or users this month?</label>${chipsOne('iun',['Over 50','11–50','1–10','None'],null)}
      <button class="btn y" style="width:100%;margin-top:10px" data-a="idleStep" data-v="${c.id}|4">Record</button>${idleNote(c)}`;
  if(c.stage===5)form=`<b>Stage 5: serving people</b><p class="sm" style="margin:4px 0">It is back in use. Next quarter's check confirms it is still serving people, and the case closes.</p>${idleNote(c)}`;
  if(c.stage>5)form=`<p class="sm"><b>Closed:</b> serving people again.</p>`;
  return `<div class="card"><div class="row"><b class="grow">🏭 ${esc(c.n)}</b><span class="chip c-warn">Stage ${Math.min(c.stage,5)} of 5</span></div><div class="xs mut">${esc(subName(c.sub)||'')} · ${esc(c.pn||'')} · opened by ${esc(c.by||'')}</div>
    <div style="margin-top:8px">${track}</div></div>
    <div class="card">${form}</div>
    ${chat?`<div class="sec">What has happened</div><div class="card" style="padding:4px 12px">${chat}</div>`:''}
    <p class="xs mut">OWC leads the follow-up with local leaders. Mission 86 sees all idle facilities at the end of the quarter, and steps in only where a case stays stuck.</p>`}
function idleNote(c){return `<label class="f">Add an update (optional)</label><input class="in" id="inote" placeholder="e.g. Met the dairy cooperative; 40 farmers ready to supply"><button class="btn ghost sm" style="margin-top:6px" data-a="idleNote" data-v="${c.id}">Add Update</button>`}
EXT.idleNote=id=>{const c=idleCases().find(x=>x.id===id),t=($('#inote')?.value||'').trim();if(!c||!t){toast('Write a short update');return}idleLog(c,t);save();refreshTop();toast('Update added ✓')};
EXT.idleStep=v=>{const [id,st]=v.split('|'),c=idleCases().find(x=>x.id===id);if(!c)return;
  if(st==='1'){const w=readMulti('iw');if(!w.length){toast('Tap at least one reason');return}c.why=w;c.op=readOne('io');c.since=readOne('is');c.stage=2;
    idleLog(c,`Idle because: ${w.map(i=>IDLE_WHY[i]).join('; ')}. Run by: ${c.op!=null?IDLE_OP[c.op]:'not known'}. Idle for: ${c.since!=null?IDLE_SINCE[c.since]:'not known'}. Sent to OWC.`)}
  if(st==='2'){const m=readMulti('im'),f=readMulti('if');if(!m.length){toast('Tap who took part');return}c.met=m;c.fail=f;c.failNote=($('#ifn')?.value||'').trim();c.stage=3;
    idleLog(c,`Local talks held with ${m.map(i=>IDLE_MET[i]).join(', ')}. Why it failed at first: ${f.map(i=>IDLE_WHY[i]).join('; ')||'not agreed yet'}${c.failNote?'. '+c.failNote:''}.`)}
  if(st==='3'){const a=readOne('iy'),x=readMulti('ix'),p=($('#ixp')?.value||'').trim();
    if(a===0){if(!x.length){toast('Tap what was agreed');return}c.agreed=0;c.fix=x;c.lead=($('#ixl')?.value||'').trim();c.by2=$('#ixd')?.value||'';c.stage=4;idleLog(c,`Agreed locally: ${x.map(i=>IDLE_FIX[i]).join('; ')}${c.lead?'. Led by '+c.lead:''}${c.by2?', by '+c.by2:''}.`)}
    else if(a===1){if(!isOWC()){c.agreed=1;idleLog(c,'No local solution yet. Waiting for OWC\'s proposal.');save();refreshTop();toast('Saved. OWC will propose a solution.');return}
      if(!p){toast('Write OWC\'s proposal');return}c.agreed=1;c.owcProp=p;c.propTs=Date.now();c.stage=4;idleLog(c,'OWC proposal: '+p)}
    else{toast('Say whether a solution was agreed');return}}
  if(st==='4'){const u=readOne('iu'),n=readOne('iun');if(u==null){toast('Say whether it is working');return}
    idleLog(c,`Back in use: ${['Yes, operating','Partly','Not yet'][u]}${n!=null?'; users this month: '+['Over 50','11–50','1–10','None'][n]:''}.`);if(u<=1){c.stage=5;c.backTs=Date.now()}}
  save();refreshTop();toast(`Saved ✓ Stage ${Math.min(c.stage,5)} of 5`)};
// the check opens a case when it finds the facility idle
const _rs25=EXT.regSave;EXT.regSave=id=>{const it=anyAsset(id),kind=it?smartKind(it):'',pre=it?smartRead(kind,'sq').ans:{};const n0=((regChecks()[id])||[]).length;_rs25(id);
  if(!it||((regChecks()[id])||[]).length===n0)return;const open=idleOpenFor(id);
  if(IDLE_KINDS.includes(kind)&&pre.use===2){if(!open){const c=idleOpen(it,pre);setTimeout(()=>{toast('It is idle. Tell us why, so OWC can follow up.');openSheet('idle:'+c.id)},400)}}
  else if(open&&open.stage===5&&pre.use!=null&&pre.use<2&&!inQ(open.backTs,fyQ())){open.stage=6;idleLog(open,'Confirmed serving people at this quarter\'s check. Case closed.');save()}};

// ---------- 3. Asset page: cluster and programme, and any open case ----------
const _ri25=regItemSheet;regItemSheet=function(id){const h=_ri25(id),it=anyAsset(id);if(!it||typeof h!=='string')return h;const P=assetProg(it),c=idleOpenFor(id);
  const top=`<div class="card" style="padding:8px 12px"><span class="chip">${CL4[P.ci][2]} ${esc(P.cl)}</span> <span class="chip">${esc(P.pn)}</span>${it.agsrc?`<div class="xs mut" style="margin-top:4px">Listed from: ${esc(it.agsrc)}</div>`:''}</div>
   ${c?`<button class="card" data-a="open" data-v="idle:${c.id}" style="display:block;width:100%;text-align:left;border-left:5px solid var(--warn);cursor:pointer"><b>🏭 Idle facility: stage ${c.stage} of 5</b><div class="sm">${esc(IDLE_ST[c.stage-1][0])}. Tap to follow the case.</div></button>`:''}`;
  return top+h};
const _sh25=sheetHTML;sheetHTML=function(key){if(S.user&&key.startsWith('idle:'))return mSheet(key,'Idle Facility',idleSheet(key.slice(5)));return _sh25(key)};

render();

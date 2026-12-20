/* CivicTrack field app · part 4: Tools & Opportunities, three-question target checks,
   richer asset reports, and the desktop layout where every tab opens wide on the right. */

// ---------- Tools & Opportunities ----------
const _sh5=sheetHTML;
sheetHTML=function(key){const i=key.indexOf(':'),k=i<0?key:key.slice(0,i),id=i<0?'':key.slice(i+1);let t,b;
  const wrap=()=>`<div class="sheet" data-key="${esc(key)}"><div class="sh-hdr"><button class="ibtn" data-a="back" aria-label="Back">←</button><h2>${esc(t)}</h2></div><div class="sh-body">${b}</div></div>`;
  if(k==='tools'){t='Tools & Opportunities';
    b=`<div class="card sm">When young people, women or farmers come to you, point them to what already exists, or help them organise to take part.</div>
    <div class="sec">Opportunities</div><div class="card" style="padding:2px 12px">${OPPS.map(o=>`<button class="list-item" data-a="open" data-v="opp:${o.id}"><div class="av soft" style="font-size:18px">${o.ic}</div><div class="grow"><div class="t1">${esc(o.n)}</div><div class="t2 wrap">${esc(o.who)}</div></div></button>`).join('')}</div>
    <div class="sec">Tools</div><div class="card" style="padding:2px 12px">${[['irr','💧','Irrigation cost calculator','Bottle drip, buckets and drip kits: cost per acre'],['calc','🧮','Mukono\'s share of tenfold growth','Change the assumptions and see the result'],['jobs','💼','Jobs and skills','National jobs target and local training'],['contacts','📇','Contacts','District technical staff and how to escalate']].map(([v,ic,n,d])=>`<button class="list-item" data-a="open" data-v="${v}"><div class="av soft" style="font-size:18px">${ic}</div><div class="grow"><div class="t1">${n}</div><div class="t2 wrap">${d}</div></div></button>`).join('')}</div>`;return wrap()}
  if(k==='opp'){const o=OPPS.find(x=>x.id===id);if(!o)return '';t=o.n;const done=allActions(D).filter(a=>a.opp===id);
    b=`<div class="card"><div style="font-size:30px">${o.ic}</div><h3 style="margin:4px 0">${esc(o.n)}</h3>${[['Who it is for',o.who],['What they get',o.get],['Where to go in Mukono',o.where],['What to prepare',o.prep]].map(([l,v])=>`<div class="sm" style="margin-top:8px"><b>${l}</b><br>${esc(v)}</div>`).join('')}<div class="src">${esc(o.src)}. Check current terms with the office before sending people.</div></div>
    <div class="card"><b class="sm">Refer a group</b><label class="f">Group or person</label><input class="in" id="og" placeholder="e.g. Kiyunga youth boda group"><label class="f">Number of people</label><input class="in" id="on" type="number" inputmode="numeric"><label class="f">Who are they?</label><select class="in" id="ow"><option>Youth</option><option>Women</option><option>Farmers</option><option>Mixed</option></select>
     <div class="btns" style="margin-top:12px"><button class="btn y sm" data-a="oppRefer" data-v="${id}">Log the Referral</button><button class="btn ghost sm" data-a="reqInfo" data-v="${esc('Terms and next intake for '+o.n)}|${esc(o.where.split(';')[0])}">Ask the Office</button></div><p class="xs mut">Logged as an action, with a check-back in a month: did they get in?</p></div>
    ${done.length?`<div class="sec">Referrals So Far (${done.length})</div><div class="card" style="padding:2px 12px">${done.map(a=>`<div class="list-item"><div class="grow"><div class="t1">${esc(a.t)}</div><div class="t2">${esc(a.by)} · ${ago(a.ts)}</div></div></div>`).join('')}</div>`:''}`;return wrap()}
  if(k==='tq'){const x=TG[id];if(!x)return '';t='Question from the District';const mine=((D.tqAns||{})[id]||{})[uKey()],ask=(D.tqAsk||{})[id];V.tqd=V.tqd||{};const dr=V.tqd[id]=V.tqd[id]||[];
    const bub=(txt,me,ts)=>`<div class="bubble ${me?'me':''}">${me?'':`<div class="xs" style="font-weight:800;color:var(--info)">District Planner · ${HUB}</div>`}<div class="sm">${txt}</div>${ts?`<div class="xs mut" style="text-align:right">${timeLbl(ts)}</div>`:''}</div>`;
    b=`<div class="xs mut" style="margin:0 4px 6px">Cluster 4 · Governance › Development Plan Implementation</div>
    ${bub(`<b>${esc(x.n)}</b>: the district plan aims to go from <b>${fmtN(x.b)}</b> to <b>${fmtN(x.t)}</b> ${esc(x.u)} by 2029/30. Please answer three quick questions.`,false,ask?.ts)}
    ${TQ_QS.map((q,qi)=>`${bub(`${qi+1}. ${esc(q[0])}`,false)}${mine?bub(esc(mine.a[qi]),true):`<div class="qchips">${q[1].map(o=>`<button class="qchip ${dr[qi]===o?'on':''}" data-a="tqPick" data-v="${id}|${qi}|${esc(o)}">${esc(o)}</button>`).join('')}</div>`}`).join('')}
    ${mine?`${mine.note?bub(esc(mine.note),true,mine.ts):''}<p class="sm mut" style="text-align:center">✓✓ Sent ${ago(mine.ts)}. Thank you. Your answers go to the District Planner.</p>`:`<div class="card"><label class="f">Anything to add? (optional)</label><input class="in" id="tqnote" placeholder="e.g. most farmers here sell only 2 litres a day"><button class="btn y" style="margin-top:12px" data-a="tqSendA" data-v="${id}">Send Answers</button></div>`}
    <div class="btns"><button class="btn ghost sm" data-a="open" data-v="tgt:${id}">About this target</button></div>`;return wrap()}
  if(k==='tgt'){const x=TG[id];t='District Plan Target';const rc=realityCheck(x),resp=(D.tqResp||{})[id],asked=(D.tqAsk||{})[id];
    b=`<div class="card"><div class="xs mut">MUKONO DISTRICT DEVELOPMENT PLAN IV · TARGET FOR 2029/30</div><h3>${esc(x.n)}</h3><div class="stat"><div><b>${fmtN(x.b)}</b><span class="xs mut">starting point (${esc(x.u)})</span></div><div><b>${fmtN(x.t)}</b><span class="xs mut">target (${esc(x.u)})</span></div></div>${x.path?`<div class="sm" style="margin-top:8px"><b>Yearly path, as published:</b> ${esc(x.path)}</div>`:''}<div class="src">${DDP_SRC}</div></div>
    <div class="card" style="border-left:5px solid ${rc[1]==='c-ok'?'var(--ok)':rc[1]==='c-warn'?'var(--warn)':'var(--bad)'}"><div class="row"><b class="grow sm">Automatic check</b><span class="chip ${rc[1]}">${rc[0]}</span></div><p class="sm" style="margin:6px 0 0">${rc[2]}${x.note?' '+esc(x.note):''}</p></div>
    ${resp?`<div class="card" style="background:var(--info-bg)"><b class="sm">The district's response</b><p class="sm" style="margin:4px 0 0">${esc(resp)}</p></div>`:''}
    <div class="card sm">${asked?`The district has asked leaders three questions about this target. <button class="btn y sm" style="margin-top:8px" data-a="open" data-v="tq:${id}">Answer Them</button>`:'When the district wants leaders\' views on this target, three short questions will arrive in your Messages.'}<div style="margin-top:8px"><button class="btn ghost sm" data-a="reqInfo" data-v="${esc('How the '+x.n+' target was set')}|District Planner">Ask the District Planner</button></div></div>`;return wrap()}
  let h=_sh5(key);
  if(k==='asset')h=h.replace('<label class="f">Note</label>',`<label class="f">About how many people use it each month?</label><input class="in" id="ausers" type="number" inputmode="numeric"><label class="f">Does it earn money for the community?</label><select class="in" id="ainc"><option>Yes</option><option>A little</option><option>No</option><option>Don't know</option></select><label class="f">People working there</label><input class="in" id="ajobs" type="number" inputmode="numeric"><label class="f">Note</label>`);
  return h};
EXT.oppRefer=v=>{const o=OPPS.find(x=>x.id===v),g=$('#og').value.trim(),n=+$('#on').value||0;if(!g||!n){toast('Enter the group and how many people');return}
  D.actions.unshift({id:'r'+Date.now(),uk:uKey(),by:byLine(),role:role(),ts:Date.now(),sub:scope()[0],a:'refer',opp:v,t:`Referred ${n} ${$('#ow').value.toLowerCase()} (${g}) to ${o.n}`,d:'Referred through Tools & Opportunities',n,ind:v==='skill'?'S3':'G1',expect:`${n} people taken on by ${o.n}`,expectN:n,followAt:Date.now()+30*864e5});save();refreshTop();toast('Referral logged ✓ check back in a month')};
EXT.tqPick=v=>{const [id,qi,o]=v.split('|');V.tqd[id][+qi]=o;refreshTop()};
EXT.tqSendA=v=>{const dr=(V.tqd||{})[v]||[];if(dr.filter(Boolean).length<3){toast('Answer all three questions');return}D.tqAns=D.tqAns||{};(D.tqAns[v]=D.tqAns[v]||{})[uKey()]={by:byLine(),role:role(),a:dr.slice(0,3),note:($('#tqnote')?.value||'').trim(),ts:Date.now()};save();refreshTop();toast('Answers sent ✓')};
const _as4=EXT.assetSend;EXT.assetSend=v=>{const u=+$('#ausers')?.value||0,inc=$('#ainc')?.value,j=+$('#ajobs')?.value||0;_as4(v);const r=(D.assetUpd[v]||[])[0];if(r&&r.uk===uKey()){Object.assign(r,{users:u,income:inc,jobs:j});DB.save(D);refreshTop()}};
if(!ACTIONS.some(a=>a[0]==='refer'))ACTIONS.push(['refer','Referred people to an opportunity']);

// ---------- Messages: target questions arrive as threads ----------
const _thr4=threads;
threads=function(){const T=_thr4().filter(t=>!t.key.startsWith('tgt:'));if(!S.user)return T;
  Object.entries(D.tqAsk||{}).forEach(([id,ask])=>{const x=TG[id];if(!x)return;const mine=((D.tqAns||{})[id]||{})[uKey()];
    T.push({key:'tq:'+id,ic:'❓',c:'var(--warn-ink)',title:'Question: '+x.n,sub:'Cluster 4 · Governance › Development Plan Implementation',ts:mine?.ts||ask.ts,snip:mine?`You answered: ${mine.a.join(' · ')}${(D.tqResp||{})[id]?' · District: '+D.tqResp[id]:''}`:'Three quick questions from the District Planner',st:mine?{done:true,label:'Answered',cls:'c-ok'}:{done:false,label:'3 questions',cls:'c-warn'},unread:!mine&&!(S.seenTqA||[]).includes(id)})});
  return T.sort((a,b)=>b.ts-a.ts)};
const _thrClick=EXT.thr;EXT.thr=(v,el)=>{if(v.startsWith('tq:')){S.seenTqA=[...new Set([...(S.seenTqA||[]),v.slice(3)])]}_thrClick(v,el)};

// ---------- Desktop: messages stay on the left, every tab opens wide on the right ----------
if(WEB){
  const _hp=homePanel;homePanel=function(){if(!S.user)return '';if(V.tab>0){const t=tabList()[V.tab];return `<div class="wide"><div class="whead"><h1>${esc(t.n==='ATMS'?'ATMS · Tenfold Growth':t.n)}</h1><span class="mut sm">${esc(S.user.title)} · ${esc(S.user.area)}</span></div>${t.r()}</div>`}return _hp()};
  const _r4=render;render=function(){_r4();if(!S.user)return;const pg=$('#pages');if(pg){pg.innerHTML=`<section class="page">${messagesView()}</section>`;pg.scrollLeft=0}document.querySelectorAll('.tab').forEach((b2,j)=>b2.classList.toggle('on',j===V.tab));refreshMsgs();document.querySelectorAll('.tab').forEach((b2,j)=>b2.classList.toggle('on',j===V.tab))};
  document.addEventListener('click',e=>{const el=e.target.closest('[data-a="tab"]');if(!el||!S.user)return;e.stopPropagation();e.preventDefault();V.tab=+el.dataset.v;V.stack=[];document.querySelectorAll('#detail .sheet').forEach(x=>x.remove());const h=$('#detail .home');if(h){h.innerHTML=homePanel();h.scrollTop=0}document.querySelectorAll('.tab').forEach((b2,j)=>b2.classList.toggle('on',j===V.tab))},true);
  refreshLeft=function(){refreshMsgs()};
}
// render in field5

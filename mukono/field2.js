/* CivicTrack field app · part 2: Messages tab, kind-aware directive responses, asset register,
   phone signal check, idle sign-out. Loaded after field.js. */
var IDLE_H=4;
const EXT={};
KIND.connect='📶 ';
const progLine=(atms,prog)=>{const p=PROG[prog];return p?`${p.c} · ${p.n}`:(atms?ATMS[atms].n:'General')};
const ATMS_C=L=>L&&ATMS[L]?ATMS[L].c:'#5b6b64';
const ASSET_PROG={Energy:'energy',Health:'hcd',Skills:'hcd',Water:'hcd','Post-harvest':'agro',Dairy:'agro','Agro-processing':'agro',Fisheries:'agro'};

// ---------- Directive helpers ----------
function myResp(d){return (D.dirResp[d.id]||[]).find(r=>r.uk===uKey())}
function dirState(d){const m=myResp(d),seen=(S.seenDir||[]).includes(d.id);
  if(!m)return {done:false,label:seen?'Read':'New',cls:seen?'c-warn':'c-bad',prog:'',next:seen?'Next: start, then send your first update':'Next: open and read'};
  let done=false,prog='',next='';
  if(d.kind==='scale'){const p=m.est?Math.round(m.n/m.est*100):0;done=m.est>0&&p>=d.thr;prog=`${(m.n||0).toLocaleString()} of ${(m.est||0).toLocaleString()} ${d.unit} (${p}%)`;next=done?'Target met. Keep updating as more join.':`Next: reach ${d.thr}%, about ${Math.max(0,Math.ceil(m.est*d.thr/100)-m.n).toLocaleString()} more`}
  else if(d.kind==='finite'){done=(m.n||0)>=d.count;prog=`${m.n||0} of ${d.count} ${d.unit}`;next=done?'All done.':`Next: ${d.count-(m.n||0)} more ${d.unit}`}
  else {done=m.status==='Done';prog=m.status;next=done?'Completed.':'Next: complete it and mark Done'}
  return {done,label:done?'Done':m.status,cls:done?'c-ok':m.status==='In progress'?'c-warn':'c-blue',prog,next}}
function markDelivered(){if(!S.user)return;let ch=false;D.dirDel=D.dirDel||{};myDirectives().forEach(d=>{const o=(D.dirDel[d.id]=D.dirDel[d.id]||{});if(!o[uKey()]){o[uKey()]={by:byLine(),sub:scope()[0],ts:Date.now()};ch=true}});if(ch)DB.save(D)}

// ---------- Messages (threads) ----------
function threads(){if(!S.user)return [];const T=[];
  myDirectives().forEach(d=>{const st=dirState(d),m=myResp(d);T.push({key:'dir:'+d.id,ic:'📢',c:d.priority==='High'?'var(--r)':ATMS_C(d.atms),title:d.short||d.title,sub:progLine(d.atms,d.prog),from:'Command Centre',ts:m?.ts||d.ts,
    snip:m?`✓ ${st.prog} · ${st.next}`:d.body,st,unread:!(S.seenDir||[]).includes(d.id)})});
  ASSETS.filter(a=>inScope(a.sub)).map(a=>assetView(D,a)).filter(a=>(D.assetPrompt||{})[a.id]||['Idle','Broken / needs repair'].includes(a.status)||(S.user.scope!=='all'&&(a.due||['Under-used','Not yet built'].includes(a.status)))).forEach(a=>{
    const pr=(D.assetPrompt||{})[a.id]||0,mine=a.updates.find(u=>u.uk===uKey()&&u.ts>pr&&Date.now()-u.ts<30*864e5);
    T.push({key:'asset:'+a.id,ic:'🏗️',c:'#6b4f2a',title:a.n,sub:progLine('',ASSET_PROG[a.type]),from:'Asset Register',ts:mine?.ts||pr||Date.now()-Math.min(a.lastDays,30)*864e5,
      snip:mine?`✓ You reported: ${mine.status}${mine.needs?.length?' · needs '+mine.needs.join(', ').toLowerCase():''} · Next: check again in 3 months`:pr?`Command Centre asks for a status update. Last record: ${a.status.toLowerCase()}.`:`Status update due: ${a.status.toLowerCase()}, last confirmed ${Math.round(a.lastDays)} days ago. Is it working?`,
      st:mine?{done:true,label:'Done',cls:'c-ok'}:{done:false,label:'Update due',cls:'c-warn'},unread:!mine&&(pr>(S.seenAssetTs||{})[a.id]||0)||(!mine&&!(S.seenAsset||[]).includes(a.id))})});
  allActions(D).filter(a=>a.uk===uKey()&&a.expect&&!actRes(a)&&a.followAt<=Date.now()).forEach(a=>{const pj=PJ[a.pj];
    T.push({key:'fup:'+a.id,ic:'⏰',c:'var(--g)',title:a.t,sub:progLine(a.atms||IND[a.ind]?.atms,a.prog||pj?.prog||(a.atms==='A'?'agro':a.atms==='T'?'tour':a.atms==='S'?'innov':a.atms==='M'?'manu':'')),from:'Your follow-up',ts:a.followAt,snip:`Did it work? You expected: ${a.expect}${a.expectN?' ('+a.expectN+')':''}`,st:{done:false,label:'Follow up',cls:'c-warn'},unread:true})});
  allActions(D).filter(a=>a.uk===uKey()&&actRes(a)&&a.expect).slice(0,4).forEach(a=>{const r=actRes(a);T.push({key:'act:'+a.id,ic:'✊🏾',c:'var(--g)',title:a.t,sub:progLine(a.atms,a.prog||''),from:'You',ts:r.ts||a.ts,snip:`✓ Result logged: ${r.v}${r.n!=null?' · '+r.n:''}. Complete.`,st:{done:true,label:'Done',cls:'c-ok'}})});
  Object.entries(D.tq||{}).forEach(([id,ops])=>{if(!ops.some(o=>o.by===byLine()))return;const x=TG[id],resp=(D.tqResp||{})[id];T.push({key:'tgt:'+id,ic:'🔍',c:'#8a5800',title:'Target: '+x.n,sub:'Governance · Development Plan Implementation',from:'District Planner',ts:ops.find(o=>o.by===byLine()).ts+1,snip:resp?'District replied: '+resp:'✓ Your view was sent · Next: await the District Planner\'s reply',st:resp?{done:true,label:'Replied',cls:'c-ok'}:{done:false,label:'Waiting',cls:'c-blue'},unread:!!resp&&!(S.seenTq||[]).includes(id)})});
  ALERTS.filter(al=>V.fired.includes(al.id)).forEach(al=>{const pj=PJ[al.pj];T.push({key:'proj:'+al.pj,ic:'🔔',c:'#1d5fa8',title:al.t,sub:progLine(PROG[pj?.prog]?.atms,pj?.prog),from:'Alert',ts:Date.now()-60000,snip:al.b,st:{done:S.readAlerts.includes(al.id),label:S.readAlerts.includes(al.id)?'Seen':'Alert',cls:'c-blue'},unread:!S.readAlerts.includes(al.id),alert:al.id})});
  return T.sort((a,b)=>(a.st.done-b.st.done)||(b.ts-a.ts))}
function timeLbl(ts){const d=(Date.now()-ts)/864e5;if(d<1&&new Date(ts).getDate()===new Date().getDate())return new Date(ts).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});if(d<2)return 'Yesterday';if(d<7)return new Date(ts).toLocaleDateString([],{weekday:'short'});return new Date(ts).toLocaleDateString([],{day:'numeric',month:'short'})}
function messagesView(){const T=threads(),f=V.mf||'todo',L=T.filter(t=>f==='all'||(f==='todo'?!t.st.done:t.st.done));const todo=T.filter(t=>!t.st.done).length;
  return `<div class="mchips">${[['todo','To Do',todo],['done','Done',T.length-todo],['all','All',T.length]].map(([k,n,c])=>`<button class="mchip ${f===k?'on':''}" data-a="mf" data-v="${k}">${n} <b>${c}</b></button>`).join('')}</div>
  <div class="threads">${L.map(t=>`<button class="thread" data-a="thr" data-v="${esc(t.key)}"${t.alert?` data-al="${t.alert}"`:''}><div class="tav" style="background:${t.c}">${t.ic}</div><div class="tbody"><div class="trow"><b class="ttl">${esc(t.title)}</b><span class="ttime ${t.unread?'new':''}">${timeLbl(t.ts)}</span></div>
   <div class="tsub">${esc(t.sub)}</div><div class="trow"><span class="tsnip">${t.st.done?'<span class="dtick">✓✓</span> ':''}${esc(t.st.done?t.snip.replace(/^✓ /,''):t.snip)}</span>${t.unread?'<span class="tdot"></span>':t.st.done?'':`<span class="chip ${t.st.cls}" style="flex:none">${esc(t.st.label)}</span>`}</div></div></button>`).join('')||`<p class="mut sm" style="padding:20px;text-align:center">${f==='todo'?'Nothing waiting for you. Well done.':'Nothing here yet.'}</p>`}</div>
  <p class="xs mut" style="padding:10px 14px">Each message opens where you act. When you come back, your progress and next step show here. Learn the plan any time under Tenfold and NDP IV.</p>`}
EXT.mf=v=>{V.mf=v;render()};
EXT.thr=(v,el)=>{if(el.dataset.al&&!S.readAlerts.includes(el.dataset.al)){S.readAlerts.push(el.dataset.al);save()}if(v.startsWith('asset:')){S.seenAsset=[...new Set([...(S.seenAsset||[]),v.slice(6)])];S.seenAssetTs={...(S.seenAssetTs||{}),[v.slice(6)]:Date.now()};save()}if(v.startsWith('tgt:')){S.seenTq=[...new Set([...(S.seenTq||[]),v.slice(4)])];save()}openSheet(v,!!el.closest('#detail'))};
dirCard=()=>'';

// ---------- Sheets: directive (kind-aware), assets, phone signal ----------
const _sheet=sheetHTML;
sheetHTML=function(key){const i=key.indexOf(':'),k=i<0?key:key.slice(0,i),id=i<0?'':key.slice(i+1);let t,b;
  if(k==='dir'){const d=allDirectives(D).find(x=>x.id===id);if(!d)return '';t='Directive';
    if(!(S.seenDir||[]).includes(id)){S.seenDir=[...(S.seenDir||[]),id];save()}
    D.dirSeen=D.dirSeen||{};const o=(D.dirSeen[id]=D.dirSeen[id]||{});if(!o[uKey()]){o[uKey()]={by:byLine(),sub:scope()[0],ts:Date.now()};DB.save(D)}
    const m=myResp(d),st=dirState(d),f=dirFunnel(D,d),mine=(D.dirResp[id]||[]).filter(r=>r.uk===uKey());
    const kindTxt=d.kind==='scale'?`Target: at least <b>${d.thr}%</b> of the ${esc(d.baseLabel)}, counted by you.`:d.kind==='finite'?`Target: <b>${d.count} ${esc(d.unit)}</b>.`:'Target: <b>one activity</b>, done and reported.';
    b=`<div class="card" style="border-left:5px solid var(--r)"><div class="row" style="gap:6px;flex-wrap:wrap"><span class="chip ${d.priority==='High'?'c-bad':'c-warn'}">${esc(d.priority)} priority</span>${d.sample?'<span class="chip c-demo">sample</span>':'<span class="chip c-blue">live</span>'}${d.due?`<span class="chip">Due ${esc(d.due)}</span>`:''}<span class="chip">${esc(KINDS[d.kind||'single'])}</span></div>
     <h3 style="margin-top:8px">${esc(d.title)}</h3><div class="xs mut">${esc(progLine(d.atms,d.prog))}<br>From ${esc(d.by)} · ${ago(d.ts)}</div><p class="sm">${esc(d.body)}</p><div class="sm" style="background:#f3f7f5;border-radius:10px;padding:8px 10px">${kindTxt}</div>
     ${d.chain?`<div class="btns" style="margin-top:8px"><button class="btn ghost sm" data-a="open" data-v="chain:${d.chain}">${esc(CHAINS[d.chain].n)} page</button>${d.chain==='coffee'&&d.kind==='scale'&&d.tpl==='drip'?'<button class="btn ghost sm" data-a="open" data-v="irr">💧 Bottle-drip costs</button>':''}</div>`:''}${/asset/i.test(d.title)?'<div class="btns" style="margin-top:8px"><button class="btn ghost sm" data-a="open" data-v="assets">🏗️ Asset Register</button></div>':''}${/survey/i.test(d.title)?'<div class="btns" style="margin-top:8px"><button class="btn ghost sm" data-a="newReport" data-v="survey">📋 Village survey</button><button class="btn ghost sm" data-a="newReport" data-v="connect">📶 Signal check</button></div>':''}</div>
    <div class="card" style="border-left:5px solid ${st.done?'var(--g)':'var(--y)'}"><b class="sm">Your progress</b><div style="font-size:18px;font-weight:800;margin:4px 0">${m?esc(st.prog):'Not started'}</div>${d.kind==='scale'&&m?.est?`<div class="bar ${m.n/m.est*100<d.thr?'warn':''}" style="position:relative"><i style="width:${Math.min(100,m.n/m.est*100)}%"></i><span style="position:absolute;left:${d.thr}%;top:-3px;bottom:-3px;border-left:2px dashed #000"></span></div><div class="xs mut">Dashed line = ${d.thr}% target</div>`:''}<div class="sm" style="margin-top:6px"><b>${esc(st.next)}</b></div></div>
    <div class="card"><b class="sm">${m?'Send an update':'Respond'}</b>
     <label class="f">Status</label><select class="in" id="dstat">${DSTAT.map(([x])=>`<option ${m?.status===x?'selected':''}>${x}</option>`).join('')}</select>
     ${d.kind==='scale'?`<label class="f">How many ${esc(d.baseLabel)}? (your own count)</label><input class="in" id="dest" type="number" inputmode="numeric" min="0" value="${m?.est||''}"><label class="f">How many ${esc(d.unit)} so far?</label><input class="in" id="dn" type="number" inputmode="numeric" min="0" value="${m?.n||''}">`:d.kind==='finite'?`<label class="f">${esc(d.unit[0].toUpperCase()+d.unit.slice(1))} so far (of ${d.count})</label><input class="in" id="dn" type="number" inputmode="numeric" min="0" max="${d.count}" value="${m?.n||''}">`:''}
     <label class="f">What you did / evidence</label><textarea class="in" id="dnote" placeholder="Who you worked with, where, what you need"></textarea>
     <button class="btn y" style="margin-top:12px" data-a="dirSend" data-v="${id}">Send Update</button></div>
    <div class="card"><b class="sm">Across Mukono</b><div class="stat"><div><b>${f.delivered}</b><span class="xs mut">of ${f.total} received</span></div><div><b>${f.started}</b><span class="xs mut">started</span></div><div><b>${f.reported}</b><span class="xs mut">reported</span></div><div><b>${f.met}</b><span class="xs mut">met target</span></div></div></div>
    ${mine.length?`<div class="sec">Your Updates</div><div class="card"><div class="timeline">${mine.map(r=>`<div class="ev"><div class="sm"><span class="chip ${DSTAT.find(x=>x[0]===r.status)?.[1]||''}">${esc(r.status)}</span>${r.n!=null&&d.kind!=='single'?` · ${r.n}${r.est?' of '+r.est:''} ${esc(d.unit||'')}`:''}</div><div class="xs mut">${ago(r.ts)}</div>${r.note?`<div class="sm">${esc(r.note)}</div>`:''}</div>`).join('')}</div></div>`:''}`}
  else if(k==='assets'){t='Asset Register';const A=ASSETS.filter(a=>inScope(a.sub)).map(a=>assetView(D,a));const bad=A.filter(a=>a.status!=='Functional');
    b=`<div class="card sm">Facilities built under NDP I–III, by government or development partners, are the base for tenfold growth. Some need repair, power, staff or a manager. Report what you see. A status is confirmed when leaders from different offices agree.</div>
    <div class="sec">Need Attention (${bad.length})</div><div class="card" style="padding:2px 12px">${bad.map(assetRow).join('')||'<p class="sm mut">None in your area.</p>'}</div>
    <div class="sec">Working (${A.length-bad.length})</div><div class="card" style="padding:2px 12px">${A.filter(a=>a.status==='Functional').map(assetRow).join('')||'<p class="sm mut">None recorded.</p>'}</div>
    <details class="card"><summary class="sm" style="font-weight:800;cursor:pointer">The same problem nationwide</summary>${ASSET_PATTERN.map(x=>`<div class="bul sm">${esc(x)}</div>`).join('')}<div class="src">${ASSET_PATTERN_SRC}</div></details>`}
  else if(k==='asset'){const a0=ASSETS.find(x=>x.id===id);if(!a0)return '';const a=assetView(D,a0);t='Asset Status';
    b=`<div class="card" style="border-left:5px solid ${a.status==='Functional'?'var(--g)':'var(--r)'}"><div class="row" style="gap:6px;flex-wrap:wrap"><span class="chip ${a.status==='Functional'?'c-ok':'c-bad'}">${esc(a.status)}</span><span class="chip ${a.conf[1]}">${a.conf[0]}</span>${a.real?'<span class="chip c-real">REAL · public record</span>':'<span class="chip c-demo">sample</span>'}</div><h3 style="margin-top:8px">${esc(a.n)}</h3><div class="xs mut">${esc(progLine('',ASSET_PROG[a.type]))} · ${subName(a.sub)}</div>
     <table class="sm" style="margin-top:8px;width:100%">${[['Built under',NDPS[a.ndp]],['Funded by',a.funder],['How it came',a.channel],['Custodian (office)',a.custodian],['Meant to run on',a.model],['Last confirmed',Math.round(a.lastDays)+' days ago'],['Needs',a.needs.join(', ')||'Nothing reported']].map(([x,y])=>`<tr><td class="mut" style="padding:3px 8px 3px 0;vertical-align:top">${x}</td><td><b>${esc(y)}</b></td></tr>`).join('')}</table><div class="src">${esc(a.src)}</div></div>
    <div class="card" style="background:#fff8e6"><b class="sm">Will it keep running?</b><div class="sm" style="margin-top:4px">Assets survive transfers when an <b>office</b>, not a person, is responsible, there is a maintenance budget line, and a user committee runs it. Ask: is it meant to pay for itself? Who takes over if the officer or CAO is transferred?</div></div>
    <div class="card"><b class="sm">Report what you see</b><label class="f">Status</label><select class="in" id="astat">${ASSET_STATUS.map(x=>`<option ${x===a.status?'selected':''}>${x}</option>`).join('')}</select>
     <label class="f">What does it need?</label><div class="checks">${ASSET_NEEDS.map(x=>`<label><input type="checkbox" class="aneed" value="${x}">${x}</label>`).join('')}</div>
     <label class="f">Who is managing it now?</label><input class="in" id="amgr" placeholder="e.g. Water user committee, chair Kato Kato"><label class="f">Note</label><textarea class="in" id="anote" placeholder="What you saw, when you visited"></textarea>
     <button class="btn y" style="margin-top:12px" data-a="assetSend" data-v="${a.id}">Send Status</button></div>
    ${a.updates.length?`<div class="sec">Reports (${a.updates.length})</div><div class="card"><div class="timeline">${a.updates.map(u=>`<div class="ev"><div class="sm"><b>${esc(u.by)}</b> · <span class="chip">${esc(u.status)}</span></div><div class="xs mut">${ago(u.ts)}${u.needs.length?' · needs '+esc(u.needs.join(', ')):''}${u.mgr?' · managed by '+esc(u.mgr):''}</div>${u.note?`<div class="sm">${esc(u.note)}</div>`:''}</div>`).join('')}</div></div>`:''}`}
  else return _sheet(key);
  return `<div class="sheet" data-key="${esc(key)}"><div class="sh-hdr"><button class="ibtn" data-a="back" aria-label="Back">←</button><h2>${esc(t)}</h2></div><div class="sh-body">${b}</div></div>`};
function assetRow(a){return `<button class="list-item" data-a="open" data-v="asset:${a.id}"><div class="av soft">🏗️</div><div class="grow"><div class="t1">${esc(a.n)}</div><div class="t2">${subName(a.sub)} · ${esc(a.funder)} · ${NDPS[a.ndp].split(' (')[0]}</div></div><span class="chip ${a.status==='Functional'?'c-ok':'c-bad'}">${esc(a.status.split(' /')[0])}</span></button>`}
sendDirResp=function(id){const d=allDirectives(D).find(x=>x.id===id);const n=$('#dn')?+$('#dn').value||0:null,est=$('#dest')?+$('#dest').value||0:null;
  if(d.kind==='scale'&&!est){toast('Enter your own count first');return}if(d.kind==='scale'&&n>est){toast('Cannot be more than your count');return}
  let status=$('#dstat').value;if(d.kind==='finite'&&n>=d.count)status='Done';
  (D.dirResp[id]=D.dirResp[id]||[]).unshift({id:'dr'+Date.now(),uk:uKey(),by:byLine(),role:role(),sub:scope().find(s=>d.subs==='all'||d.subs.includes(s))||scope()[0],status,n,est,note:$('#dnote').value.trim(),ts:Date.now()});
  save();toast('Update sent ✓ progress logged in Messages');refreshTop();refreshHome()};
EXT.assetSend=v=>{(D.assetUpd[v]=D.assetUpd[v]||[]).unshift({uk:uKey(),by:byLine(),role:role(),status:$('#astat').value,needs:[...document.querySelectorAll('.aneed:checked')].map(x=>x.value),mgr:$('#amgr').value.trim(),note:$('#anote').value.trim(),ts:Date.now()});save();toast('Status sent ✓');refreshTop()};

// ---------- Phone signal & data check (composer type) ----------
const _comp=composerHTML;
composerHTML=function(){const d=V.draft;if(d.k!=='connect')return _comp();
  return `<div class="card sm" style="background:#eef6f2">Nationally, <b>96%</b> of people live within 4G coverage, yet only <b>9%</b> used the internet last year and <b>43%</b> own a phone (Census 2024, GSMA). Your village check shows where the gap is signal, and where it is price or phones.</div>
  <label class="f">Location</label><select class="in" id="rsub">${scope().map(x=>`<option value="${x}" ${x===d.sub?'selected':''}>${SUB[x].n}</option>`).join('')}</select><label class="f">Village</label><input class="in" id="rvil" value="${esc(S.user.village||'')}">
  <label class="f">Best phone signal in the village</label><select class="in" id="cnsig"><option>None</option><option>2G only</option><option>3G</option><option selected>4G</option></select>
  <label class="f">Price of the cheapest 1GB bundle people buy (UGX)</label><input class="in" id="cnprice" type="number" inputmode="numeric" placeholder="e.g. 5000">
  <label class="f">Households with a smartphone (estimate, %)</label><input class="in" id="cnsmart" type="number" inputmode="numeric" min="0" max="100">
  <label class="f">Households that can afford a weekly data bundle (estimate, %)</label><input class="in" id="cnaff" type="number" inputmode="numeric" min="0" max="100">
  <label class="f">Note</label><input class="in" id="rd" placeholder="e.g. signal only on the hill near the church">
  <p class="xs mut">Village estimates only. No household names.</p><button class="btn y" style="margin-top:14px" data-a="submit">Send</button>`};
const _submit=submitReport;
submitReport=async function(){const d=V.draft;if(d.k!=='connect')return _submit();const sub=$('#rsub').value,vil=$('#rvil').value.trim();if(!vil){toast('Enter the village');return}
  D.reports.unshift({id:'r'+Date.now(),uk:uKey(),by:byLine(),role:role(),ts:Date.now(),sub,photos:[],k:'connect',prog:'digital',village:vil,t:'Phone signal check · '+vil,d:$('#rd').value.trim(),cn:{signal:$('#cnsig').value,price:+$('#cnprice').value||0,smart:+$('#cnsmart').value||0,afford:+$('#cnaff').value||0}});
  save();V.draft=null;closeAll();V.tab=tabList().findIndex(t=>t.n==='Reports');V.filter='mine';render();toast('Sent ✓ the Command Centre sees it on the connectivity map')};

// ---------- NDP IV tab: asset card ----------
const _ndp=ndpView;
ndpView=function(){const A=ASSETS.filter(a=>inScope(a.sub)).map(a=>assetView(D,a)),bad=A.filter(a=>a.status!=='Functional').length;
  return `<button class="card" style="width:100%;text-align:left;border-left:5px solid #6b4f2a" data-a="open" data-v="assets"><div class="xs" style="font-weight:800;color:#6b4f2a">🏗️ ASSETS FROM NDP I–III</div><b>${A.length} facilities in your area · ${bad} need attention</b><div class="xs mut">Stores, coolers, water schemes, health units, machines: are they working?</div></button>`+_ndp()};

// ---------- Idle sign-out (2FA session) ----------
function touch(){if(!S.user)return;const n=Date.now();if(!S.lastActive||n-S.lastActive>60000){S.lastActive=n;sessionStorage.setItem('ctUser3',JSON.stringify(S))}}
['click','keydown','touchstart'].forEach(ev=>document.addEventListener(ev,touch,{passive:true,capture:true}));
function idleCheck(){if(S.user&&S.lastActive&&Date.now()-S.lastActive>IDLE_H*H){stopDuty();V.alertTimers.forEach(clearTimeout);S.user=null;save();V.stack=[];V.fired=[];V.login={step:0};render();setTimeout(()=>toast(`Signed out after ${IDLE_H} hours idle. Sign in again with a code.`),100)}}
setInterval(idleCheck,30000);
EXT.idleDemo=()=>{S.lastActive=Date.now()-IDLE_H*H-1000;sessionStorage.setItem('ctUser3',JSON.stringify(S));idleCheck()};
const _sheet2=sheetHTML;
sheetHTML=function(key){const h=_sheet2(key);if(key!=='me')return h;
  return h.replace('<div class="sh-body">',`<div class="sh-body"><div class="card sm"><b>🔐 Sign-in security</b><div class="mut" style="margin-top:4px">Signed in with a one-time SMS code. You are signed out after ${IDLE_H} hours without use. Directives you haven't opened within 3 days are re-sent by SMS.</div><button class="btn ghost sm" style="margin-top:8px" data-a="idleDemo">Demo: skip ${IDLE_H} hours idle</button></div>`)};

// ---------- hooks & init ----------
const _cd=checkDirectives;checkDirectives=function(){markDelivered();_cd()};
render();if(S.user){if(S.lastActive)idleCheck();if(S.user){scheduleAlerts();if(D.onDuty[uKey()])simDuty()}}
// keep the chat list (left pane) current in desktop mode
function refreshLeft(){if(!WEB||!S.user)return;const pg=$('#pages');if(!pg)return;const secs=pg.querySelectorAll('.page');tabList().forEach((t,i)=>{if(secs[i]){const st=secs[i].scrollTop;secs[i].innerHTML=t.r();secs[i].scrollTop=st}})}
const _sdr=sendDirResp;sendDirResp=function(id){_sdr(id);refreshLeft()};
const _as=EXT.assetSend;EXT.assetSend=v=>{_as(v);refreshLeft()};
window.addEventListener('storage',e=>{if(e.key===DBKEY)setTimeout(refreshLeft,0)});

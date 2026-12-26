/* CivicTrack field app · part 17: the 24 December 2026 decisions, for leaders.
   Every message shows its type (task, suggestion, formal instruction), its NDP IV programme and cluster, whether it
   has a budget, and its steps with the evidence expected at each. Photos come from the CivicTrack camera with the date,
   time and place shown live on screen. Household counts need photos from a sample of homes; the council supplies
   the rest. Tips come up for the challenges of the season. Each seat has a quarterly monitoring timetable.
   Personal agendas and initiatives are removed: the agenda is NDP IV for your seat. Loaded last: calls render(). */

// ---------- OWC posts on the field side (Regional Coordinator, directors, district and sub-county officers) ----------
{const o=ROLES.find(r=>r.id==='owc');if(o){o.n='Operation Wealth Creation staff';o.d='Regional coordinators, directors, district and sub-county officers'}}
const _pf17=positionFields;positionFields=function(rl){let h=_pf17(rl);
  if(rl==='owc')h=h.replace('<option value="all">OWC District Coordinator</option>',`<option value="rc">OWC Regional Coordinator · ${esc((COUNCIL[CID]||{}).region||'')} Region</option><option value="dir">OWC Director (national directorate)</option><option value="all">OWC District Coordinator</option>`);
  return h};
const _rp17=readPosition;readPosition=function(){const rl=V.login.role,sel=rl==='owc'?$('#powc'):null,v=sel?sel.value:'';if(v==='rc'||v==='dir')sel.value='all';
  const ok=_rp17();if(ok&&v==='rc'){V.login.title='OWC Regional Coordinator';V.login.area=((COUNCIL[CID]||{}).region||'')+' Region'}
  if(ok&&v==='dir'){V.login.title='OWC Director (national directorate)';V.login.area='Uganda'}if(sel)sel.value=v;return ok};

// ---------- The Leadership menu ----------
const visitPlan=()=>VISIT_PLAN[role()]||VISIT_PLAN.lc1;
function visitCounts(){const mine=visitsThisQ(myUK()),c={};mine.forEach(v=>{const t=Object.keys(VISIT_TYPES).find(x=>VISIT_TYPES[x].includes(v.kind))||'Project';c[t]=(c[t]||0)+1});return c}
const planTotal=()=>Object.values(visitPlan()).reduce((a,b)=>a+b,0);
const planDone=()=>{const c=visitCounts(),p=visitPlan();return Object.keys(p).reduce((a,k)=>a+Math.min(p[k],c[k]||0),0)};
leadMenu=function(){const vq=myVQ().filter(it=>vqState(it).code==='awaiting').length,sup=XD('support',[]).filter(x=>x.uk===myUK()),tp=tipsFor(CID),z=agzOf(CID);
  return `<div class="sec">My Leadership</div><div class="card" style="padding:2px 12px">
  ${itemBtn('agenda','🧭','My NDP IV agenda','What NDP IV asks of your seat in '+esc(CN)+', non-negotiables first')}
  ${itemBtn('visits','🏫','Monitoring timetable',`${planDone()} of ${planTotal()} visits this quarter (${qLabel()}): schools, health, roads, water`)}
  ${itemBtn('tips','💡','Tips for this season',tp.length?`${tp.length} for the challenges your area faces now`:'Nothing triggered right now')}
  ${z?itemBtn('zone','🌾','Your agricultural zone',esc(z.n)+': the enterprises chosen for it'):''}
  ${itemBtn('cal','📅','The year ahead','Seasons, school terms, the budget timetable and releases')}
  ${itemBtn('money','💰','Households in the money economy','Which households have left subsistence: counted by village, totals only')}
  ${itemBtn('obs','✅','Outputs & outcomes','Is each school, clinic, dam, road and market being used and working?')}
  ${itemBtn('support','🤝','Outside support (not only money)',sup.length?`${sup.length} recorded · ${ugxN(sup.filter(s=>s.status==='Delivered').reduce((a,s)=>a+supVal(s),0))} delivered`:'Labour, land, materials, expertise: recorded at standard rates')}
  ${itemBtn('treaties','🌍',lowSeat()?'Questions to ask of every plan':'Agreements Uganda is party to',lowSeat()?'Children, women, disability, farming, climate':'What each commits Uganda to, and the question for local plans')}
  ${itemBtn('vq','⚖️','Verification tray',vq?`${vq} figure${vq===1?'':'s'} awaiting verification`:'Figures far outside the usual range are checked before they count',vq?'<span class="chip c-warn">'+vq+'</span>':'')}
  ${itemBtn('year','📈','My year: what my work added to NDP IV','Your actions, by programme, and where the district stands')}</div>`};

// ---------- Agenda: NDP IV for your seat only ----------
const _ag17=agendaSheet;agendaSheet=function(){let h=_ag17();
  const a=h.indexOf('<div class="card"><b class="sm">One local priority'),b=h.indexOf('<button class="btn y" data-a="agSave">');if(a>=0&&b>a)h=h.slice(0,a)+h.slice(b);
  return `<div class="card" style="border-left:5px solid var(--g)"><b class="sm">Your agenda is NDP IV, seen from your seat.</b><p class="xs mut" style="margin:4px 0 0">Your own plans are yours to follow. CivicTrack tracks only what NDP IV, the Tenfold Growth Strategy and ${esc(CNF)}'s development plan ask of your seat. That is the work the whole chain can support, from the parish to the district to Mission 86.</p></div>`+h};

// ---------- Steps and evidence on every message ----------
function stepsCard(d){const me=myUK(),S0=stepsOf(d),st=stepState(d,me),pr=stepsProgress(d,me);
  const row=(s,i)=>{const x=st[i]||{},kind=s[1],done=stepDone(x,kind),meta=x.meta||[],ph=x.photos||[];
    const icon=kind==='photo'?'📷 Photo':kind==='count'?'# Number':kind==='note'?'✎ Note':'🏠 Homes + photos';
    let body='';
    if(x.st==='skip'||x.st==='alt')body=`<div class="xs" style="margin-top:4px"><span class="chip c-warn">${x.st==='skip'?'Skipped':'Done another way'}</span> ${esc(x.note||'')}</div>`;
    else if(kind==='photo')body=`${meta.length?`<div class="photos" style="margin-top:6px">${ph.map(p=>`<img src="${p}" alt="">`).join('')}</div><div class="pmeta">${meta.map((m,j)=>`<div class="xs">${j+1}. ${esc(PM_TXT[m.src](m))}</div>`).join('')}</div>`:''}
      <div class="btns" style="margin-top:6px"><button class="btn y sm" data-a="open" data-v="cam:${esc(d.id)}|${i}">📷 Take Photo</button><label class="btn ghost sm" style="cursor:pointer">🖼️ Upload<input type="file" accept="image/*" data-stup="${esc(d.id)}|${i}" style="display:none"></label></div>`;
    else if(kind==='count')body=`<div class="btns" style="margin-top:6px;align-items:center"><input class="in" type="number" min="0" id="stn_${i}" value="${x.n??''}" style="max-width:140px" placeholder="${esc(d.unit||'number')}"><button class="btn ghost sm" data-a="stepVal" data-v="${esc(d.id)}|${i}">Save</button></div>`;
    else if(kind==='note')body=`<div class="btns" style="margin-top:6px;align-items:center"><input class="in" id="stt_${i}" value="${esc(x.note||'')}" placeholder="What was agreed or done"><button class="btn ghost sm" data-a="stepVal" data-v="${esc(d.id)}|${i}">Save</button></div>`;
    else if(kind==='households'){const homes=distinctHomes(meta),need=Math.min(SAMPLE_MIN,+x.seen||SAMPLE_MIN);
      body=`<div class="grid g2" style="gap:8px;margin-top:6px"><div><label class="xs">Homes you checked yourself</label><input class="in" type="number" min="0" id="sts_${i}" value="${x.seen??''}"></div><div><label class="xs">Homes reported by your council</label><input class="in" type="number" min="0" id="stc_${i}" value="${x.council??''}"></div></div>
      <div class="btns" style="margin-top:6px"><button class="btn ghost sm" data-a="stepVal" data-v="${esc(d.id)}|${i}">Save the Count</button><button class="btn y sm" data-a="open" data-v="cam:${esc(d.id)}|${i}">📷 Photo of a Home</button></div>
      <div class="sm" style="margin-top:6px"><b>Photos from different homes: ${homes} of ${need}</b> ${homes>=need?'<span class="chip c-ok">sample complete</span>':'<span class="chip c-warn">needed before the count is accepted</span>'}</div>
      ${meta.length?`<div class="photos" style="margin-top:6px">${ph.map(p=>`<img src="${p}" alt="">`).join('')}</div><div class="pmeta">${meta.map((m,j)=>`<div class="xs">${j+1}. ${esc(PM_TXT[m.src](m))}</div>`).join('')}</div>`:''}
      ${(+x.seen||0)+(+x.council||0)?`<div class="xs mut" style="margin-top:4px">Total ${((+x.seen||0)+(+x.council||0)).toLocaleString()} homes: ${(+x.seen||0)} seen by you, ${(+x.council||0)} reported by your council. You check a sample yourself; your council and its committees supply the rest.</div>`:''}`}
    const can=!done||x.st;const other=kind==='households'||i===S0.length-1?'':`<div class="btns" style="margin-top:6px;align-items:center"><input class="in" id="sto_${i}" placeholder="If you skip this step or do it another way, say why" style="flex:1"><button class="btn ghost sm" data-a="stepSkip" data-v="${esc(d.id)}|${i}|skip">Skip</button><button class="btn ghost sm" data-a="stepSkip" data-v="${esc(d.id)}|${i}|alt">Another Way</button></div>`;
    return `<div style="padding:10px 0;border-top:1px solid var(--n-200,#eee)"><div style="display:flex;gap:10px;align-items:flex-start"><div class="av soft" style="font-size:15px;${done?'background:var(--g);color:#fff':''}">${done?'✓':i+1}</div><div class="grow"><div class="sm"><b>${esc(s[0])}</b></div><div class="xs mut">Evidence: ${icon}</div>${body}${done&&!x.st?'':other}</div></div></div>`};
  return `<div class="card"><div class="xs mut" style="font-weight:800;letter-spacing:.04em">STEPS AND EVIDENCE · ${pr.done} OF ${pr.total} DONE</div>
   <div class="btns" style="margin-top:6px"><span class="chip ${modeOf(d)[1]}">${esc(modeOf(d)[0])}</span><span class="chip c-blue">${esc(progLabel(d))}</span>${budgetChip(d)}</div>
   <p class="xs mut" style="margin:6px 0 0">${esc(budgetOf(d).txt)}. Each step asks for what it needs: a number, a short note or a photo from the CivicTrack camera. Skip a step or do it another way if your area needs it, and say why.</p>
   ${S0.map(row).join('')}</div>`}
const stSet=(id,i,patch)=>{const all=XD('steps',{}),k=id+'|'+myUK(),cur=all[k]=all[k]||{};cur[i]={...(cur[i]||{}),...patch,ts:Date.now(),by:byLine()};cur._uk=myUK();cur._sub=scope()[0];save()};
const pseudoDir=id=>{if(id.startsWith('tip-')){const t=TIPS.find(x=>x.id===id.slice(4));return t?{id,title:t.t,body:t.why,prog:t.prog,mode:'suggestion',tip:t.id,unit:'households'}:null}
  if(id==='zone'){const z=agzOf(CID);return z?{id,title:'Enterprises for '+z.n,body:z.crops.join(', '),prog:'agro',mode:'suggestion',tip:'zone',unit:'households'}:null}
  return allDirectives(D).find(x=>x.id===id)||null};
EXT.stepVal=v=>{const [id,i]=v.split('|'),d=pseudoDir(id);if(!d)return;const kind=stepsOf(d)[+i][1];
  if(kind==='count'){const n=$('#stn_'+i).value;if(n===''){toast('Enter the number');return}stSet(id,+i,{n:+n})}
  else if(kind==='note'){const t=$('#stt_'+i).value.trim();if(!t){toast('Write a short note');return}stSet(id,+i,{note:t})}
  else if(kind==='households'){const s=$('#sts_'+i).value,c=$('#stc_'+i).value;if(s===''){toast('Enter the homes you checked yourself');return}stSet(id,+i,{seen:+s,council:c===''?0:+c})}
  refreshTop();toast('Saved ✓')};
EXT.stepSkip=v=>{const [id,i,how]=v.split('|'),t=($('#sto_'+i)?.value||'').trim();if(!t){toast('Say why first, in the box');$('#sto_'+i)?.focus();return}stSet(id,+i,{st:how,note:t});refreshTop();toast(how==='skip'?'Step skipped, with your note':'Recorded: done another way')};
document.addEventListener('change',async e=>{const el=e.target;if(!el.dataset||!el.dataset.stup)return;const f=el.files&&el.files[0];if(!f)return;const [id,i]=el.dataset.stup.split('|');
  const src=await compress(f);const st=stepState({id},myUK())[+i]||{};stSet(id,+i,{photos:[...(st.photos||[]),src],meta:[...(st.meta||[]),{src:'file',fileTs:f.lastModified||0}]});refreshTop();toast('Uploaded ✓ marked as not verified')});

// ---------- The CivicTrack camera: date, time and place shown live, and burnt into the photo ----------
let CAM={stream:null,watch:null,pos:null,timer:null};
const camStamp=()=>{const t=new Date(),d=t.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}),h=t.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
  return [d+' · '+h,CAM.pos?`${CAM.pos.lat.toFixed(4)}, ${CAM.pos.lng.toFixed(4)}`:'Location not available',byLine()]};
function camSheet(arg){const [id,i]=arg.split('|');
  return `<div class="card" style="background:#111;color:#fff;padding:10px"><div class="xs" style="text-align:center;opacity:.8">CivicTrack camera</div>
   <div style="position:relative;margin-top:8px;border-radius:10px;overflow:hidden;background:#000;min-height:240px"><video id="camv" playsinline autoplay muted style="width:100%;display:block"></video>
   <div id="camst" style="position:absolute;left:0;right:0;bottom:0;background:rgba(0,0,0,.6);padding:8px 10px;font:600 13px Inter,system-ui"></div>
   <div id="camno" class="xs" style="position:absolute;top:40%;left:0;right:0;text-align:center;display:none">This browser cannot open the camera here. Use the button below to take the picture with your phone's camera; the stamp is added when you save.</div></div>
   <div class="btns" style="margin-top:10px;justify-content:center"><button class="btn y" data-a="camShot" data-v="${esc(id)}|${i}">● Take Photo</button><label class="btn ghost" id="camfb" style="display:none;cursor:pointer">📷 Phone Camera<input type="file" accept="image/*" capture="environment" data-camfb="${esc(id)}|${i}" style="display:none"></label></div>
   <p class="xs" style="opacity:.75;margin:8px 0 0;text-align:center">The date, time and place are shown as you take the picture and saved with it. Where the phone cannot find its location, the photo says so and keeps its date and time.</p></div>`}
function camStart(){camStop();const st=$('#camst');const tick=()=>{const s=camStamp();if($('#camst'))$('#camst').innerHTML=`${esc(s[0])}<br><span style="color:${CAM.pos?'#fff':'#ffd666'}">📍 ${esc(s[1])}</span> · ${esc(s[2])}`;else camStop()};
  tick();CAM.timer=setInterval(tick,1000);
  if(navigator.geolocation)try{CAM.watch=navigator.geolocation.watchPosition(p=>{CAM.pos={lat:p.coords.latitude,lng:p.coords.longitude}},()=>{CAM.pos=null},{enableHighAccuracy:true,timeout:8000})}catch(e){}
  const fb=()=>{if($('#camno'))$('#camno').style.display='block';if($('#camfb'))$('#camfb').style.display='inline-flex'};
  if(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}}).then(s=>{CAM.stream=s;const v=$('#camv');if(v)v.srcObject=s;else camStop()}).catch(fb);else fb()}
function camStop(){if(CAM.stream){CAM.stream.getTracks().forEach(t=>t.stop());CAM.stream=null}if(CAM.watch!=null&&navigator.geolocation)navigator.geolocation.clearWatch(CAM.watch);CAM.watch=null;clearInterval(CAM.timer);CAM.timer=null}
function burnStamp(cv,s){const g=cv.getContext('2d'),h=Math.round(cv.width*0.11);g.fillStyle='rgba(0,0,0,.6)';g.fillRect(0,cv.height-h,cv.width,h);g.fillStyle='#fff';g.font=`600 ${Math.round(h*0.3)}px Inter,sans-serif`;
  g.fillText(s[0],h*0.25,cv.height-h*0.58);g.fillText('📍 '+s[1]+' · '+s[2],h*0.25,cv.height-h*0.18)}
function camSave(id,i,src,meta){const st=stepState({id},myUK())[+i]||{};stSet(id,+i,{photos:[...(st.photos||[]),src],meta:[...(st.meta||[]),meta]});camStop();goBack();refreshTop();toast('Photo saved ✓ with date, time and place')}
EXT.camShot=v=>{const [id,i]=v.split('|'),vid=$('#camv');if(!CAM.stream||!vid||!vid.videoWidth){toast('Camera not available here: use Phone Camera');if($('#camfb'))$('#camfb').style.display='inline-flex';return}
  const sc=Math.min(1,800/vid.videoWidth),cv=document.createElement('canvas');cv.width=Math.round(vid.videoWidth*sc);cv.height=Math.round(vid.videoHeight*sc);cv.getContext('2d').drawImage(vid,0,0,cv.width,cv.height);
  const s=camStamp();burnStamp(cv,s);camSave(id,i,cv.toDataURL('image/jpeg',0.8),{src:'cam',ts:Date.now(),gps:CAM.pos?s[1]:'',by:byLine()})};
document.addEventListener('change',async e=>{const el=e.target;if(!el.dataset||!el.dataset.camfb)return;const f=el.files&&el.files[0];if(!f)return;const [id,i]=el.dataset.camfb.split('|');
  const fresh=f.lastModified&&Math.abs(Date.now()-f.lastModified)<120000,src0=await compress(f),s=camStamp();
  const im=new Image();im.onload=()=>{const cv=document.createElement('canvas');cv.width=im.width;cv.height=im.height;cv.getContext('2d').drawImage(im,0,0);if(fresh)burnStamp(cv,s);
    camSave(id,i,cv.toDataURL('image/jpeg',0.8),fresh?{src:'cam',ts:Date.now(),gps:CAM.pos?s[1]:'',by:byLine()}:{src:'file',fileTs:f.lastModified||0})};im.src=src0});
const _os17=openSheet;openSheet=function(key,fd){_os17(key,fd);if(key.startsWith('cam:'))setTimeout(camStart,50)};
const _gb17=goBack;goBack=function(){camStop();return _gb17.apply(this,arguments)};

// ---------- Tips, zone, calendar, monitoring timetable ----------
function tipsSheet(){const L=tipsFor(CID),chip=st=>st==='real'?'<span class="chip c-real">REAL</span>':st==='estimate'?'<span class="chip c-warn">ESTIMATE</span>':'<span class="chip c-demo">DEMO</span>';
  return `<div class="card sm">Tips come up when your area faces a challenge: the season, the land, what leaders report. Each one is an idea that has worked elsewhere, with its source. Use it where it fits; Mission 86 may also send it as a task.</div>
   ${L.map(t=>{const src=IDEA_SRC[t.idea];return `<div class="card"><div class="xs mut" style="font-weight:800">WHY NOW: ${esc(t.signal)} ${chip(t.st)}</div><h3 style="margin:4px 0">${esc(t.t)}</h3><p class="sm" style="margin:4px 0">${esc(t.why)}.</p>
     <div class="xs mut">${esc((PROG[t.prog]||{}).n||'')} · ${esc((PROG[t.prog]||{}).c||'')}${src?` · Idea source: ${esc(src.s)} · <a href="${src.u}" target="_blank" rel="noopener">source</a>`:''}</div>
     <div class="btns" style="margin-top:8px"><button class="btn y sm" data-a="open" data-v="tip:tip-${t.id}">Use This Tip: Steps and Evidence</button></div></div>`}).join('')||'<div class="card sm">No tips are triggered for your area right now.</div>'}`}
function tipSheet(id){const d=pseudoDir(id);if(!d)return '<div class="card sm">Not found.</div>';const src=IDEA_SRC[(TIPS.find(t=>'tip-'+t.id===id)||{}).idea];
  return `<div class="card"><div class="xs mut">${d.tip==='zone'?'ZONE ENTERPRISES':'TIP'}</div><h3 style="margin:4px 0">${esc(d.title)}</h3><p class="sm" style="margin:4px 0">${esc(d.body)}</p>${src?`<div class="xs mut">${esc(src.t)}. ${esc(src.s)} · <a href="${src.u}" target="_blank" rel="noopener">source</a></div>`:''}</div>${stepsCard(d)}`}
function zoneSheet(){return agzCard(CID,true)+`<div class="card sm"><b>What your seat can do</b><p class="sm" style="margin:4px 0 0">${lowSeat()?'Talk to farmers in your area about one or two of these enterprises, alongside their food crops, and connect them to the parish chief and the extension worker.':'Make sure plans and extension support in your area favour the enterprises chosen for this zone.'}</p><div class="btns" style="margin-top:8px"><button class="btn y sm" data-a="open" data-v="tip:zone">Mobilise Farmers: Steps and Evidence</button></div></div>`}
function calSheet(){const ev=calendarFor(CID),fmt=s=>new Date(s).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}),chip=st=>st==='real'?'<span class="chip c-real">REAL</span>':'<span class="chip c-warn">ESTIMATE</span>';
  return `<div class="card sm">The year has a rhythm. Each moment below is a chance for your seat to act on NDP IV. Protect crops in the dry season, check schools when they open, make sure projects are in the budget, and check that released money reached your area.</div>
   <div class="card" style="padding:2px 12px">${ev.map(e=>`<div class="list-item"><div class="av soft" style="font-size:16px">${{Season:'🌦️',Schools:'🏫',Budget:'📒',Releases:'💵'}[e.kind]||'📅'}</div><div class="grow"><div class="t1">${esc(e.t)}</div><div class="t2 wrap">${fmt(e.from)}${e.to!==e.from?' – '+fmt(e.to):''} · ${esc(e.what)} ${chip(e.st)}</div><div class="xs mut">${esc(e.src||'')}</div></div></div>`).join('')}</div>`}
visitsSheet=function(){const me=myUK(),sc=scope(),all=visitStructures(sc,me),p=visitPlan(),c=visitCounts(),mine=visitsThisQ(me),cnt={};visitsThisQ().forEach(v=>cnt[v.fac]=(cnt[v.fac]||0)+1);
  const done=new Set(mine.map(v=>v.fac)),ic=t=>({School:'🏫',Health:'🏥',Road:'🛣️',Water:'🚰',Market:'🏪',Project:'🏗️'}[t]);
  return `<div class="card"><div class="xs mut">${esc(qLabel())} · ${esc(ROLE_NAMES[role()]||role())} · MONITORING TIMETABLE <span class="chip c-demo">DEMO numbers: the district sets the final ones</span></div>
   <div class="stat"><div><b>${planDone()} of ${planTotal()}</b><span class="xs mut">visits done this quarter</span></div><div><b>${all.length}</b><span class="xs mut">facilities listed in your area</span></div></div>
   <p class="sm" style="margin:6px 0 0">Every quarter, your seat checks that what was built is working for people: the outputs and their outcomes. These visits cover the places within your area and mandate.</p></div>
   <div class="card" style="padding:6px 12px"><table class="sm" style="width:100%"><tr><th style="text-align:left">Facility</th><th>This quarter</th><th></th></tr>${Object.entries(p).map(([t,n])=>`<tr><td>${ic(t)} ${esc(VISIT_LABEL[t])}</td><td style="text-align:center"><b>${Math.min(n,c[t]||0)} of ${n}</b></td><td>${(c[t]||0)>=n?'<span class="chip c-ok">done</span>':''}</td></tr>`).join('')}</table></div>
   ${Object.keys(p).map(t=>{const L=all.filter(s=>visitTypeOf(s)===t);if(!L.length)return `<div class="sec">${ic(t)} ${esc(VISIT_LABEL[t])}</div><div class="card xs mut">None listed for your area yet. Add each one below so your visits can be recorded.</div>`;const left=L.filter(s=>!done.has(s.id)).sort((a,b)=>(cnt[a.id]||0)-(cnt[b.id]||0)).slice(0,Math.max(3,p[t]));
     return `<div class="sec">${ic(t)} ${esc(VISIT_LABEL[t])}</div><div class="card" style="padding:2px 12px">${left.map(s=>itemBtn('visit:'+s.id,ic(t),esc(s.n),`${esc(subName(s.sub))} · ${cnt[s.id]?cnt[s.id]+' visit(s) by others this quarter':'not visited yet this quarter'}`)).join('')}</div>`}).join('')}
   <div class="card"><b class="sm">A facility is missing?</b><p class="xs mut" style="margin:2px 0 0">Add the road, water source, market or school you will check.</p><input class="in" id="vfn" placeholder="e.g. Kigulu protected spring"><select class="in" id="vft" style="margin-top:6px">${['School','Health','Water','Road','Market','Store','Other'].map(x=>`<option>${x}</option>`).join('')}</select><button class="btn ghost sm" style="margin-top:8px" data-a="visAdd">Add Facility</button></div>
   ${mine.length?`<div class="sec">Done this quarter</div><div class="card" style="padding:2px 12px">${mine.map(v=>`<div class="list-item"><div class="grow"><div class="t1">${esc(v.n)}</div><div class="t2 wrap">${esc(obsStatus(v,v.kind||'other').label)}${v.need?' · Needs: '+esc(v.need):''} · ${ago(v.ts)}</div></div></div>`).join('')}</div>`:''}`};

// ---------- Routing ----------
const _sh17=sheetHTML;
sheetHTML=function(key){const i=key.indexOf(':'),k=i<0?key:key.slice(0,i),id=i<0?'':key.slice(i+1);
  const S17={act:['Take Action',()=>actSheet(id)],tips:['Tips for This Season',tipsSheet],tip:['Steps and Evidence',()=>tipSheet(id)],zone:['Your Agricultural Zone',zoneSheet],cal:['The Year Ahead',calSheet],cam:['CivicTrack Camera',()=>camSheet(id)],visits:['Monitoring Timetable',visitsSheet],
    inits:['Removed',()=>'<div class="card sm">Personal initiatives are no longer tracked in CivicTrack. Your agenda is NDP IV for your seat; your own projects are yours to follow.</div>'],initNew:['Removed',()=>'<div class="card sm">Personal initiatives are no longer tracked.</div>'],init:['Removed',()=>'<div class="card sm">Personal initiatives are no longer tracked.</div>']};
  if(S17[k]&&S.user){const t=S17[k][0],b=S17[k][1]();return `<div class="sheet" data-key="${esc(key)}"><div class="sh-hdr"><button class="ibtn" data-a="back" aria-label="Back">←</button><h2>${esc(t)}</h2></div><div class="sh-body">${b}</div></div>`}
  let h=_sh17(key);if(typeof h!=='string'||!h)return h;
  if(k==='agenda')h=h.replace('<h2>My Agenda</h2>','<h2>My NDP IV Agenda</h2>');
  if(k==='dir'){const d=allDirectives(D).find(x=>x.id===id);if(d)h=chatWithAction(h,d)}
  return h};
const _sdr17=sendDirResp;sendDirResp=function(id){const idea=!!$('#didea')?.checked;_sdr17(id);const r=(D.dirResp[id]||[])[0];if(r&&r.uk===uKey()&&idea){r.idea=true;DB.save(D)}};

// ---------- Messages stay a chat: the high-level ask, then a Take Action button ----------
const replyCut=h=>{const a=h.indexOf('<div class="replybox"'),b=h.lastIndexOf('</div></div>');return a<0||b<a?null:{chat:h.slice(0,a),reply:h.slice(a,b),tail:h.slice(b)}};
function actionBar(d){const pr=stepsProgress(d,myUK()),b=budgetOf(d);
  return `<div class="replybox" id="replybox"><div class="sm" style="font-weight:800">What is expected of you</div>
   <div class="sm" style="margin-top:4px">${esc(d.short||d.title)}: ${pr.total} steps, each with its evidence.</div>
   <div class="btns" style="margin-top:6px"><span class="chip ${modeOf(d)[1]}">${esc(modeOf(d)[0])}</span><span class="chip c-blue">${esc(progLabel(d))}</span>${budgetChip(d)}</div>
   <div class="xs mut" style="margin-top:4px">${pr.done} of ${pr.total} steps done · ${esc(b.txt)}</div>
   <button class="btn y" style="margin-top:10px;width:100%" data-a="open" data-v="act:${esc(d.id)}">Take Action</button></div>`}
function chatWithAction(h,d){const c=replyCut(h);if(!c)return h;return c.chat+actionBar(d)+c.tail}
function actSheet(id){const d=allDirectives(D).find(x=>x.id===id);if(!d)return '<div class="card sm">Not found.</div>';
  const c=replyCut(_sh17('dir:'+id));let reply=c?c.reply:'';
  reply=reply.replace(/(<textarea[^>]*id="dnote"[^>]*>[\s\S]*?<\/textarea>)/,'$1<label class="sm" style="display:flex;gap:8px;margin-top:8px"><input type="checkbox" id="didea"> This is a better way other areas could use (Mission 86 may share it, with your name)</label>').replace('✍️ Your update','✍️ Send your update to the chat');
  return `<div class="card sm"><b>${esc(d.title)}</b><div class="xs mut" style="margin-top:2px">${esc(modeOf(d)[0])} · ${esc(progLabel(d))}</div></div>${stepsCard(d)}${reply}`}
const _sdr17b=sendDirResp;sendDirResp=function(id){const before=(D.dirResp[id]||[]).length;_sdr17b(id);if((D.dirResp[id]||[]).length===before)return;
  const top=[...document.querySelectorAll('.sheet')].pop();if(top&&(top.dataset.key||'').startsWith('act:')){goBack();setTimeout(()=>{refreshTop();const el=[...document.querySelectorAll('.sheet')].pop()?.querySelector('.sh-body');if(el)el.scrollTop=el.scrollHeight},400)}};

const backToChat=()=>{const top=[...document.querySelectorAll('.sheet')].pop();if(top&&(top.dataset.key||'').startsWith('act:')){goBack();setTimeout(()=>{refreshTop();const el=[...document.querySelectorAll('.sheet')].pop()?.querySelector('.sh-body');if(el)el.scrollTop=el.scrollHeight},400)}};
const _dcl17=EXT.dirClarify;EXT.dirClarify=v=>{const before=(D.dirResp[v]||[]).length;_dcl17(v);if((D.dirResp[v]||[]).length>before)backToChat()};

// ---------- Sign-in: region tiles, then the district list, then position tiles ----------
const REGION_IC={Central:'🌿',Eastern:'⛰️',Northern:'🌾',Western:'🐄'};
const regionPick=()=>{try{return sessionStorage.getItem('ctRegion')||''}catch(e){return ''}};
const tileCSS=`<style>.tiles{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin:8px 0}.tile{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:14px;border:2px solid var(--n-200,#e6e6e6);border-radius:14px;background:#fff;text-align:left;cursor:pointer;min-height:96px}.tile:hover,.tile:focus{border-color:var(--g)}.tile .ic{font-size:26px}.tile b{font-size:15px}@media(min-width:900px){.tiles{grid-template-columns:repeat(4,1fr)}}</style>`;
councilPicker=function(){const rg=regionPick(),head=`<div class="ribbon">WORKING DEMO · 13 COUNCILS</div><div class="login">${tileCSS}
  <div class="cover"><div class="logo"><span class="mark"><i></i></span>CivicTrack</div><img class="nice" src="${LOGO}" alt="NICE-UG logo"></div>
  <div class="mut sm" style="margin-top:6px">Understand · Act · Account: from the national plan to village action</div>`,foot=`<div style="text-align:center;margin-top:22px;font-size:13px">${WEB?`📱 On a phone? <a href="../">Open the phone app</a>`:`💻 On a computer? <a href="web/">Open CivicTrack Web</a>`}</div></div>`;
  if(!rg)return head+`<div class="steps"><i class="on"></i><i></i><i></i><i></i></div><h2 style="margin:0 0 4px">Choose Your Region</h2><p class="mut sm" style="margin:0 0 6px">Start with the region where you hold office.</p>
   <div class="tiles">${REGIONS4.map(r=>{const n=COUNCILS.filter(c=>c.region===r).length;return `<button class="tile" data-a="pickRegion" data-v="${r}"><span class="ic">${REGION_IC[r]}</span><b>${r}</b><span class="xs mut">${n} council${n===1?'':'s'} in the demo</span></button>`}).join('')}</div>`+foot;
  const cs=COUNCILS.filter(c=>c.region===rg),subs=[...new Set(cs.map(c=>c.sub))];
  return head+`<div class="steps"><i class="on"></i><i class="on"></i><i></i><i></i></div><button class="sm" data-a="pickRegion" data-v="" style="color:var(--g);font-weight:700;padding:0 0 10px">‹ Change region</button>
   <h2 style="margin:0 0 4px">${esc(rg)} Region: Choose Your District or City</h2><input class="in" id="dsearch" placeholder="Type to find your district or city" style="margin:6px 0">
   ${subs.map(sr=>`<div class="xs mut dgrp" style="margin:10px 2px 4px;font-weight:800">${esc(sr)}</div>${cs.filter(c=>c.sub===sr).sort((a,b)=>a.short.localeCompare(b.short)||(a.type==='city'?1:-1)).map(councilCard).join('')}`).join('')}
   <p class="xs mut" style="margin-top:12px">Districts and cities are separate councils: Mbale District and Mbale City each have their own leaders. Places: Electoral Commission (July 2022). Population: UBOS Census 2024.</p>`+foot};
EXT.pickRegion=v=>{try{v?sessionStorage.setItem('ctRegion',v):sessionStorage.removeItem('ctRegion')}catch(e){}render()};
document.addEventListener('input',e=>{if(e.target&&e.target.id==='dsearch'){const q=e.target.value.trim().toLowerCase();document.querySelectorAll('[data-a=pickCouncil]').forEach(b=>{b.style.display=!q||b.innerText.replace(/\u2060/g,'').toLowerCase().includes(q)?'':'none'})}});
const _ch17=EXT.changeCouncil;EXT.changeCouncil=()=>{try{sessionStorage.setItem('ctRegion',CC.region)}catch(e){}_ch17()};
const GROUPS=[['Elected leaders',['lc1','lc2','lc3','lc5','mp']],['Working alongside elected leaders',['rdc','cimic','owc']]];
const _lv17=loginView;loginView=function(){let h=_lv17();if(V.login.step!==0||!councilOk())return h;
  const a=h.indexOf('<button class="role" data-a="pickRole"'),b=h.lastIndexOf('<span class="mut">›</span></button>');if(a<0||b<a)return h;
  const tiles=GROUPS.map(([g,ids])=>`<div class="sec" style="margin:12px 0 4px">${g}</div><div class="tiles">${ids.map(id=>ROLES.find(r=>r.id===id)).filter(Boolean).map(r=>`<button class="tile" data-a="pickRole" data-v="${r.id}"><span class="ic">${r.ic}</span><b>${esc(r.n)}</b><span class="xs mut">${esc(r.d)}</span></button>`).join('')}</div>`).join('');
  return tileCSS+h.slice(0,a)+welcomeBack()+tiles+h.slice(b+'<span class="mut">›</span></button>'.length)};

// ---------- Welcome back on the same phone (seats remembered only on a leader's own phone) ----------
const SEATS_KEY='ctSeats';
const seatsHere=()=>{try{return JSON.parse(localStorage.getItem(SEATS_KEY))||[]}catch(e){return []}};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-a="signin"]');if(!b)return;const L={...V.login};setTimeout(()=>{if(!S.user||S.shared)return;
  const seat={cid:CID,region:CC.region,council:CNF,role:L.role,title:L.title,area:L.area,name:L.name,sc:L.sc,village:L.village,phone:L.phone||'',ts:Date.now()};
  const list=seatsHere().filter(x=>!(x.cid===seat.cid&&x.role===seat.role&&x.area===seat.area));list.unshift(seat);try{localStorage.setItem(SEATS_KEY,JSON.stringify(list.slice(0,4)))}catch(err){}},300)},true);
function welcomeBack(){const L=seatsHere();if(!L.length)return '';
  return `<div class="card" style="border-left:5px solid var(--g);margin:10px 0"><b>Welcome back</b><p class="xs mut" style="margin:2px 0 8px">Seats used on this phone. You still confirm with a code sent to your number.</p>
   ${L.map((x,i)=>`<button class="role" data-a="seatGo" data-v="${i}"><span class="ic">👋</span><span class="grow"><b>${esc(x.title)}</b><br><span class="sm mut">${esc(x.area)} · ${esc(x.council)}</span></span><span class="mut">›</span></button>`).join('')}
   <button class="sm" data-a="seatForget" style="color:var(--mut,#777);background:none;border:0;padding:6px 0;cursor:pointer">Forget these seats on this phone</button></div>
   <div class="sec" style="margin:12px 0 4px">Or sign in to another role</div>`}
const _cp17=councilPicker;councilPicker=function(){let h=_cp17();if(regionPick())return h;return h.replace('<h2 style="margin:0 0 4px">Choose Your Region</h2>',welcomeBack()+'<h2 style="margin:0 0 4px">Choose Your Region</h2>')};
EXT.seatGo=v=>{const x=seatsHere()[+v];if(!x)return;try{localStorage.setItem('ctCouncil',x.cid);sessionStorage.setItem('ctCouncilOk','1');sessionStorage.setItem('ctRegion',x.region);sessionStorage.setItem('ctSeatGo',JSON.stringify(x))}catch(e){}
  if(x.cid!==CID){location.reload();return}seatApply()};
EXT.seatForget=()=>{try{localStorage.removeItem(SEATS_KEY)}catch(e){}render();toast('Seats forgotten on this phone')};
function seatApply(){let x=null;try{x=JSON.parse(sessionStorage.getItem('ctSeatGo'));sessionStorage.removeItem('ctSeatGo')}catch(e){}if(!x||S.user)return;
  V.login={step:2,role:x.role,title:x.title,area:x.area,sc:x.sc,name:x.name,village:x.village,phone:x.phone,sub:Array.isArray(x.sc)?x.sc[0]:(SUB.kasawo?'kasawo':SUBS[0].id)};render()}
seatApply();

// ================= Simple mode for LC1 and LC2 =================
// Three tabs: Messages (the chat), My Work (big buttons), More (everything else). LC3 and above keep the five tabs.
DSTAT.some(x=>x[0]==='Stuck')||DSTAT.push(['Stuck','c-bad']);
const simpleSeat=()=>S.user&&['lc1','lc2'].includes(S.user.role);
const bigBtn=(v,ic,t,d)=>`<button class="tile" data-a="open" data-v="${v}" style="width:100%;flex-direction:row;align-items:center;gap:14px;min-height:76px;margin:8px 0"><span class="ic" style="font-size:30px">${ic}</span><span class="grow" style="text-align:left"><b style="font-size:16px">${t}</b><br><span class="xs mut">${d}</span></span><span class="mut">›</span></button>`;
const PDMIS_CARD=`<div class="card sm" style="border-left:5px solid var(--b,#2f6fb3)"><b>PDMIS: check it every month</b><p class="xs" style="margin:4px 0 0">The Parish Development Model Information System (PDMIS) is the official record of the PDM: households, enterprises, money sent to the parish SACCO and repayments. Look at it with your Parish Chief every month, and encourage households to keep their records up to date. CivicTrack does not copy or replace it.</p></div>`;
function myWorkView(){const tp=tipsFor(CID).length,open=myDirectives().filter(d=>!dirState(d).done).length;
  return `<div style="padding:12px">${tileCSS}<div class="sm mut" style="margin:2px 0 4px">${esc(qLabel())} · what your seat does now</div>
   ${bigBtn('tab0','💬','Messages',open?`${open} waiting for your action`:'Nothing waiting')}
   ${bigBtn('visits','🏫',"This quarter's visits",`${planDone()} of ${planTotal()} done: schools, health centres, roads, water`)}
   ${bigBtn('newmenu','📷','Report something','A problem, a visit or something done, with a photo')}
   ${bigBtn('tips','💡','Tips for this season',tp?`${tp} for your area now`:'Nothing new')}
   ${PDMIS_CARD}</div>`}
function moreView(){return `<div style="padding:12px">${tileCSS}
   <div class="card" style="padding:2px 12px">
   ${itemBtn('words','📖','Learn the words','NDP IV, ATMS, clusters, outputs and outcomes, in plain words')}
   ${itemBtn('agenda','🧭','My NDP IV agenda','What NDP IV asks of your seat')}
   ${itemBtn('sells','🧺','What your area sells','How produce is sold, and what holds it back')}
   ${agzOf(CID)?itemBtn('zone','🌾','Your agricultural zone',esc(agzOf(CID).n)):''}
   ${itemBtn('cal','📅','The year ahead','Seasons, school terms, budget dates')}
   ${itemBtn('obs','✅','Outputs & outcomes','Is each school, clinic, road and water point working?')}
   ${itemBtn('library','📚','Rule book and library','Your role, and the ideas behind the plan')}
   ${itemBtn('vq','⚖️','Verification tray','Figures far outside the usual range')}
   ${itemBtn('year','📈','My year','What your work added to NDP IV')}
   ${itemBtn('lead','🎯','All leadership tools','Everything in one list')}</div></div>`}
const _tv17=tenfoldView;tenfoldView=function(){return simpleSeat()?myWorkView():_tv17()};
const _nv17=ndpView;ndpView=function(){return simpleSeat()?moreView():_nv17()};
const _rn17=render;render=function(){_rn17.apply(this,arguments);if(!simpleSeat())return;
  const tabs=[...document.querySelectorAll('.tabs .tab')],pages=[...document.querySelectorAll('#pages .page')];
  ['Messages','My Work','More'].forEach((n,i)=>{if(tabs[i])tabs[i].textContent=n});tabs.slice(3).forEach(t=>t.remove());pages.slice(3).forEach(p=>p.remove());if(V.tab>2){V.tab=0;const pg=$('#pages');if(pg)pg.scrollLeft=0}};
const _os17b=openSheet;openSheet=function(key,fd){if(key==='tab0'){V.tab=0;const pg=$('#pages');if(pg)pg.scrollLeft=0;document.querySelectorAll('.tab').forEach((b,j)=>b.classList.toggle('on',j===0));return}return _os17b(key,fd)};

// ---------- Learn the words: plain words, with the technical term kept ----------
const WORDS=[['NDP IV','The fourth National Development Plan (2025/26 to 2029/30): Uganda\'s five-year plan. Everything in CivicTrack is linked to it.'],
 ['Cluster','NDP IV groups its work into four clusters: Production & Value Addition, Enablers (roads, power, water, digital), Social Development (education, health, housing) and Governance.'],
 ['Programme','Each cluster has programmes, for example Agro-Industrialisation or Human Capital Development. A task names the programme it serves.'],
 ['ATMS','The four growth engines of the Tenfold Growth Strategy: Agro-industrialisation, Tourism, Mineral-based industrialisation (including oil and gas) and Science, Technology & Innovation.'],
 ['Tenfold Growth Strategy','Launched in 2023, the Tenfold Growth Strategy aims to grow Uganda\'s economy from about US$50 billion in 2023 to US$500 billion by 2040; in FY2025/26 the economy was about Shs288 trillion (UBOS figures rebased in December 2026; about US$69 billion before the rebasing).'],
 ['Output','What was built or delivered: a classroom, a health centre, a road.'],
 ['Outcome','What changed for people: children learning, patients treated, produce reaching the market. CivicTrack checks outcomes on your visits.'],
 ['Message types','A request asks your office to act, or to share information. A recommendation is an idea that worked elsewhere. A referral passes something to the office responsible. A formal instruction comes only along an existing reporting line, such as OWC or CIMIC.'],
 ['Evidence','A number, a short note or a photo from the CivicTrack camera that shows a step was done.'],
 ['Mission 86','The coordination hub behind every leader, working for socio-economic transformation, household by household.'],
 ['PDMIS','The Parish Development Model Information System: the official PDM record, kept by the Parish Chief.']];
function wordsSheet(){return `<div class="card sm">These are the words used in government plans and meetings. Knowing them helps you follow the plan and speak up for your area.</div><div class="card" style="padding:2px 12px">${WORDS.map(([w,d])=>`<details style="padding:10px 0;border-bottom:1px solid var(--n-200,#eee)"><summary class="sm" style="font-weight:800;cursor:pointer">${esc(w)}</summary><p class="sm" style="margin:6px 0 0">${esc(d)}</p></details>`).join('')}</div>`}

// ---------- Two-tap replies for LC1 and LC2 (round dots, presets; typing only where needed) ----------
const STUCK_WHY=['No materials or inputs','People not mobilised yet','Waiting for an office to act','Weather or season','Something else'];
const dot=(name,val,label,checked)=>`<label class="list-item" style="display:flex;gap:12px;align-items:center;cursor:pointer;padding:12px 4px"><input type="radio" name="${name}" value="${esc(val)}" ${checked?'checked':''} style="width:22px;height:22px;accent-color:var(--g)"><span class="sm"><b>${esc(label)}</b></span></label>`;
function simpleReply(d){const last=(D.dirResp[d.id]||[]).find(r=>r.uk===uKey());
  return `<div class="replybox" id="replybox"><div class="sm" style="font-weight:800">How is it going?</div>
   ${dot('sst','Done','Done',false)}${dot('sst','Started','Started',!last)}${dot('sst','Stuck','Stuck',false)}${dot('sst','Question','I have a question',false)}
   <div id="stuckwhy" style="display:none;margin-left:8px"><div class="xs mut" style="margin-top:6px">What is holding it back?</div>${STUCK_WHY.map((w,i)=>dot('swhy',w,w,i===0)).join('')}</div>
   ${d.kind==='scale'?`<div class="grid g2" style="gap:8px;margin-top:8px"><div><label class="xs">${esc(d.baseLabel||'How many in your area')}</label><input class="in" type="number" min="0" id="sest" value="${last?.est||''}"></div><div><label class="xs">${esc(d.unit||'How many so far')}</label><input class="in" type="number" min="0" id="sn" value="${last?.n||''}"></div></div>`:d.kind==='finite'?`<label class="xs" style="margin-top:8px;display:block">${esc(d.unit||'How many done')}</label><input class="in" type="number" min="0" id="sn" value="${last?.n||''}">`:''}
   <details style="margin-top:8px"><summary class="xs" style="cursor:pointer;font-weight:700">Add a note (only if needed)</summary><textarea class="in" id="snote" rows="2" placeholder="Anything the team should know"></textarea></details>
   <label class="sm" style="display:flex;gap:8px;margin-top:8px"><input type="checkbox" id="didea"> This is a better way other areas could use</label>
   <button class="btn y" style="margin-top:10px;width:100%" data-a="simpleSend" data-v="${esc(d.id)}">Send to the Chat</button></div>`}
document.addEventListener('change',e=>{if(e.target&&e.target.name==='sst'){const w=$('#stuckwhy');if(w)w.style.display=e.target.value==='Stuck'?'block':'none';if(e.target.value==='Question'){const dt=document.querySelector('#snote')?.closest('details');if(dt)dt.open=true;$('#snote')?.setAttribute('placeholder','Type your question')}}});
EXT.simpleSend=id=>{const d=allDirectives(D).find(x=>x.id===id);if(!d)return;const st=(document.querySelector('input[name=sst]:checked')||{}).value;if(!st){toast('Choose Done, Started or Stuck');return}
  if(st==='Question'){const q=($('#snote')?.value||'').trim();if(!q){toast('Type your question in the note');const dt=$('#snote')?.closest('details');if(dt)dt.open=true;$('#snote')?.focus();return}const last=(D.dirResp[id]||[]).find(r=>r.uk===uKey());
    (D.dirResp[id]=D.dirResp[id]||[]).unshift({id:'dr'+Date.now(),uk:uKey(),by:byLine(),role:role(),sub:scope().find(s=>d.subs==='all'||(d.subs||[]).includes(s))||scope()[0],status:'Awaiting information',n:last?.n??null,est:last?.est??null,note:q,ts:Date.now()});save();toast('Question sent ✓');backToChat();return}
  const n=$('#sn')&&$('#sn').value!==''?+$('#sn').value:null,est=$('#sest')&&$('#sest').value!==''?+$('#sest').value:null;
  if(d.kind==='scale'&&!est){toast('Enter how many there are in your area');return}if(d.kind==='scale'&&n>est){toast('Cannot be more than the total');return}
  const why=st==='Stuck'?(document.querySelector('input[name=swhy]:checked')||{}).value||'':'',note=($('#snote')?.value||'').trim();
  let status=st==='Done'?'Done':st==='Stuck'?'Stuck':'In progress';if(d.kind==='finite'&&n>=d.count)status='Done';
  (D.dirResp[id]=D.dirResp[id]||[]).unshift({id:'dr'+Date.now(),uk:uKey(),by:byLine(),role:role(),sub:scope().find(s=>d.subs==='all'||(d.subs||[]).includes(s))||scope()[0],status,n,est,note:why?(why+(note?': '+note:'')):note,stuck:st==='Stuck',why,idea:!!$('#didea')?.checked,ts:Date.now()});
  save();toast(status==='Done'?'Done ✓ Thank you':st==='Stuck'?'Sent: Mission 86 sees what is holding you back':'Update sent ✓');backToChat()};
const _act17=actSheet;actSheet=function(id){const h=_act17(id);if(!simpleSeat())return h;const d=allDirectives(D).find(x=>x.id===id);if(!d)return h;
  const a=h.indexOf('<div class="replybox"');return (a<0?h:h.slice(0,a))+simpleReply(d)};
const _ab17=actionBar;actionBar=function(d){let h=_ab17(d);return h.replace('</div>\n   <button class="btn y"',` <button class="linkbtn xs" data-a="open" data-v="words">What do these words mean?</button></div>\n   <button class="btn y"`)};

// Photo consent removed (24 Dec): where a step needs a photo it asks for one; a step done without one is noted, with the reason, and shows in the report.

// ---------- What your area sells: quality of contribution to the money economy (PDMIS keeps the household records) ----------
const SELL_HOW=[['raw','Sold raw, at the farm gate'],['sorted','Sorted, dried or graded first'],['processed','Processed or packed'],['group','Sold through a group or contract']];
const SELL_BLOCK=['Low or unfair prices','No buyer or market nearby','Poor storage, losses after harvest','Transport or bad roads','Quality not good enough'];
function sellsSheet(){const z=agzOf(CID),mine=XD('quality',[]).filter(x=>x.uk===myUK())[0];
  return `<div class="card sm">PDMIS keeps the official record of households and enterprises. Here you note something PDMIS does not: <b>how well</b> your area's produce reaches the market. Totals and choices only, no names.</div>
   <div class="card"><div class="sm" style="font-weight:800">Main things sold from your area</div>${(z?z.crops.concat(z.stock):['Coffee','Banana','Maize','Beans','Dairy','Poultry']).map(c=>`<label class="chip" style="cursor:pointer;margin:3px"><input type="checkbox" class="qent" value="${esc(c)}" ${mine&&mine.ent.includes(c)?'checked':''} style="margin-right:4px">${esc(c)}</label>`).join('')}
   <div class="sm" style="font-weight:800;margin-top:10px">How is most of it sold?</div>${SELL_HOW.map(([k,l],i)=>dot('qhow',k,l,mine?mine.how===k:i===0)).join('')}
   <div class="sm" style="font-weight:800;margin-top:10px">What holds it back most?</div>${SELL_BLOCK.map((l,i)=>dot('qblk',l,l,mine?mine.blk===l:i===0)).join('')}
   <button class="btn y" style="margin-top:10px;width:100%" data-a="sellSave">Save</button>${mine?`<p class="xs mut">Last saved ${ago(mine.ts)}.</p>`:''}</div>${PDMIS_CARD}`}
EXT.sellSave=()=>{const ent=[...document.querySelectorAll('.qent:checked')].map(x=>x.value);if(!ent.length){toast('Pick at least one thing sold');return}
  XD('quality',[]).unshift({id:'q'+Date.now(),uk:myUK(),by:byLine(),role:role(),sub:scope()[0],ent,how:(document.querySelector('input[name=qhow]:checked')||{}).value,blk:(document.querySelector('input[name=qblk]:checked')||{}).value,ts:Date.now()});save();refreshTop();toast('Saved ✓')};
const _lm17=leadMenu;leadMenu=function(){return _lm17().replace(/<button class="list-item" data-a="open" data-v="money">[\s\S]*?<\/button>/,itemBtn('sells','🧺','What your area sells','How produce reaches the market; PDMIS keeps household records'))+PDMIS_CARD};
const _sh17b=sheetHTML;sheetHTML=function(key){const W={words:['Learn the Words',wordsSheet],sells:['What Your Area Sells',sellsSheet]};
  if(W[key]&&S.user)return `<div class="sheet" data-key="${esc(key)}"><div class="sh-hdr"><button class="ibtn" data-a="back" aria-label="Back">←</button><h2>${esc(W[key][0])}</h2></div><div class="sh-body">${W[key][1]()}</div></div>`;return _sh17b(key)};

// ---------- Preset replies for every seat; LC3 and above can open the full form ----------
const _act17c=actSheet;actSheet=function(id){const h=_act17c(id);if(simpleSeat())return h;const d=allDirectives(D).find(x=>x.id===id);if(!d)return h;
  const a=h.indexOf('<div class="replybox"');if(a<0)return h;const full=h.slice(a).replace(/<label class="sm" style="display:flex;gap:8px;margin-top:8px"><input type="checkbox" id="didea">[^<]*<\/label>/,'');
  return h.slice(0,a)+simpleReply(d)+`<details style="margin-top:8px"><summary class="sm" style="cursor:pointer;font-weight:700">More detail: the full update form</summary>${full}</details>`};

// ---------- Snag fix: links to tabs that LC1/LC2 do not have open the same page as a sheet ----------
const TAB_TITLES=['Messages','ATMS','NDP IV','Money','Reports in My Area'];
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-a="tab"]');if(!b||b.closest('.tabs')||!simpleSeat())return;const v=+b.dataset.v;if(!(v>2))return;
  e.preventDefault();e.stopPropagation();openSheet('tabpage:'+v)},true);
const _shTab=sheetHTML;sheetHTML=function(key){if(key.startsWith('tabpage:')&&S.user){const v=+key.slice(8),T=tabList()[v];if(T){let b='';try{b=T.r()}catch(err){b='<div class="card sm">Not available.</div>'}
  return `<div class="sheet" data-key="${esc(key)}"><div class="sh-hdr"><button class="ibtn" data-a="back" aria-label="Back">←</button><h2>${esc(TAB_TITLES[v]||T.n)}</h2></div><div class="sh-body">${b}</div></div>`}}return _shTab(key)};

// ---------- My profile: photo, email and WhatsApp (reminders first; sending starts once CivicTrack's accounts are set up) ----------
let profOf=uk=>XD('profiles',{})[uk||myUK()]||{};
function profileCard(){const p=profOf(),ph=(p.photos||[])[0];
  return `<div class="card"><div style="display:flex;gap:14px;align-items:center"><div style="width:72px;height:72px;border-radius:50%;overflow:hidden;background:var(--n-100,#f1f1f1);display:flex;align-items:center;justify-content:center;font-size:30px;flex:none">${ph?`<img src="${ph}" alt="" style="width:100%;height:100%;object-fit:cover">`:'👤'}</div>
   <div class="grow"><b>${esc(S.user.name)}</b><div class="xs mut">${esc(S.user.title)} · ${esc(S.user.area)}</div><label class="btn ghost sm" style="cursor:pointer;margin-top:6px">${ph?'Change photo':'Add a photo'}<input type="file" accept="image/*" id="profph" style="display:none"></label></div></div>
   <label class="f">Email</label><input class="in" id="profem" type="email" inputmode="email" value="${esc(p.email||'')}" placeholder="name@example.com">
   <label class="f">WhatsApp number</label><input class="in" id="profwa" inputmode="tel" value="${esc(p.wa||'')}" placeholder="07XX XXX XXX">
   <div class="sm" style="font-weight:800;margin-top:10px">Send me reminders by</div>
   <label class="sm" style="display:flex;gap:8px;margin-top:4px"><input type="checkbox" id="profrwa" ${p.rwa!==false?'checked':''}> WhatsApp</label>
   <label class="sm" style="display:flex;gap:8px;margin-top:4px"><input type="checkbox" id="profrem" ${p.rem?'checked':''}> Email</label>
   <p class="xs mut" style="margin:6px 0 0">Reminders will come only from CivicTrack's official WhatsApp and email accounts, about messages waiting for you and your quarterly visits. <span class="chip c-demo">DEMO</span> Nothing is sent yet: the official accounts are being set up.</p>
   <button class="btn y" style="margin-top:10px;width:100%" data-a="profSave">Save My Profile</button>${p.ts?`<p class="xs mut">Saved ${ago(p.ts)}.</p>`:''}</div>`}
EXT.profSave=()=>{const em=($('#profem')?.value||'').trim(),wa=($('#profwa')?.value||'').replace(/\s/g,'');
  if(em&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){toast('Check the email address');return}if(wa&&!/^(\+?256|0)7\d{8}$/.test(wa)){toast('Check the WhatsApp number (07XX XXX XXX)');return}
  const all=XD('profiles',{}),cur=all[myUK()]||{};all[myUK()]={...cur,email:em,wa,rwa:!!$('#profrwa')?.checked,rem:!!$('#profrem')?.checked,ts:Date.now(),by:byLine()};save();refreshTop();render();toast('Profile saved ✓')};
document.addEventListener('change',async e=>{if(!e.target||e.target.id!=='profph')return;const f=e.target.files&&e.target.files[0];if(!f)return;const src=await compress(f);
  const all=XD('profiles',{}),cur=all[myUK()]||{};all[myUK()]={...cur,photos:[src],ts:Date.now()};save();refreshTop();render();toast('Photo saved ✓')});
const _shMe=sheetHTML;sheetHTML=function(key){let h=_shMe(key);if(key==='me'&&typeof h==='string'&&S.user)h=h.replace(/<div class="sh-body[^"]*">/,m=>m+profileCard());return h};
const _rnMe=render;render=function(){_rnMe.apply(this,arguments);if(!S.user)return;const ph=(profOf().photos||[])[0],b=document.querySelector('.hdr [data-v="me"]');
  if(b&&ph)b.innerHTML=`<img src="${ph}" alt="My profile" style="width:28px;height:28px;border-radius:50%;object-fit:cover;display:block">`};

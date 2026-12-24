/* CivicTrack field app · part 17: the 24 December 2026 decisions, for leaders.
   Every message shows its type (task, suggestion, formal instruction), its NDP IV programme and cluster, whether it
   has a budget, and its steps with the proof expected at each. Photos come from the CivicTrack camera with the date,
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
  return `<div class="card" style="border-left:5px solid var(--g)"><b class="sm">Your agenda is NDP IV, seen from your seat.</b><p class="xs mut" style="margin:4px 0 0">Your own plans are yours to follow. CivicTrack tracks only what NDP IV, the Tenfold Growth Strategy and ${esc(CNF)}'s development plan ask of your seat, because that is the work the whole chain, from the parish to the district to Mission 86, can support.</p></div>`+h};

// ---------- Steps and proof on every message ----------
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
    return `<div style="padding:10px 0;border-top:1px solid var(--n-200,#eee)"><div style="display:flex;gap:10px;align-items:flex-start"><div class="av soft" style="font-size:15px;${done?'background:var(--g);color:#fff':''}">${done?'✓':i+1}</div><div class="grow"><div class="sm"><b>${esc(s[0])}</b></div><div class="xs mut">Proof: ${icon}</div>${body}${done&&!x.st?'':other}</div></div></div>`};
  return `<div class="card"><div class="xs mut" style="font-weight:800;letter-spacing:.04em">STEPS AND PROOF · ${pr.done} OF ${pr.total} DONE</div>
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
     <div class="btns" style="margin-top:8px"><button class="btn y sm" data-a="open" data-v="tip:tip-${t.id}">Use This Tip: Steps and Proof</button></div></div>`}).join('')||'<div class="card sm">No tips are triggered for your area right now.</div>'}`}
function tipSheet(id){const d=pseudoDir(id);if(!d)return '<div class="card sm">Not found.</div>';const src=IDEA_SRC[(TIPS.find(t=>'tip-'+t.id===id)||{}).idea];
  return `<div class="card"><div class="xs mut">${d.tip==='zone'?'ZONE ENTERPRISES':'TIP'}</div><h3 style="margin:4px 0">${esc(d.title)}</h3><p class="sm" style="margin:4px 0">${esc(d.body)}</p>${src?`<div class="xs mut">${esc(src.t)}. ${esc(src.s)} · <a href="${src.u}" target="_blank" rel="noopener">source</a></div>`:''}</div>${stepsCard(d)}`}
function zoneSheet(){return agzCard(CID,true)+`<div class="card sm"><b>What your seat can do</b><p class="sm" style="margin:4px 0 0">${lowSeat()?'Talk to farmers in your area about one or two of these enterprises, alongside their food crops, and connect them to PDM, the parish chief and the extension worker.':'Make sure plans, PDM enterprise choices and extension support in your area favour the enterprises chosen for this zone.'}</p><div class="btns" style="margin-top:8px"><button class="btn y sm" data-a="open" data-v="tip:zone">Mobilise Farmers: Steps and Proof</button></div></div>`}
function calSheet(){const ev=calendarFor(CID),fmt=s=>new Date(s).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}),chip=st=>st==='real'?'<span class="chip c-real">REAL</span>':'<span class="chip c-warn">ESTIMATE</span>';
  return `<div class="card sm">The year has a rhythm. Each moment below is a chance for your seat to act on NDP IV: protect crops in the dry season, check schools when they open, make sure projects are in the budget, and check that released money reached your area.</div>
   <div class="card" style="padding:2px 12px">${ev.map(e=>`<div class="list-item"><div class="av soft" style="font-size:16px">${{Season:'🌦️',Schools:'🏫',Budget:'📒',Releases:'💵'}[e.kind]||'📅'}</div><div class="grow"><div class="t1">${esc(e.t)}</div><div class="t2 wrap">${fmt(e.from)}${e.to!==e.from?' – '+fmt(e.to):''} · ${esc(e.what)} ${chip(e.st)}</div><div class="xs mut">${esc(e.src||'')}</div></div></div>`).join('')}</div>`}
visitsSheet=function(){const me=myUK(),sc=scope(),all=visitStructures(sc,me),p=visitPlan(),c=visitCounts(),mine=visitsThisQ(me),cnt={};visitsThisQ().forEach(v=>cnt[v.fac]=(cnt[v.fac]||0)+1);
  const done=new Set(mine.map(v=>v.fac)),ic=t=>({School:'🏫',Health:'🏥',Road:'🛣️',Water:'🚰',Market:'🏪',Project:'🏗️'}[t]);
  return `<div class="card"><div class="xs mut">${esc(qLabel())} · ${esc(ROLE_NAMES[role()]||role())} · MONITORING TIMETABLE <span class="chip c-demo">DEMO numbers: the district sets the final ones</span></div>
   <div class="stat"><div><b>${planDone()} of ${planTotal()}</b><span class="xs mut">visits done this quarter</span></div><div><b>${all.length}</b><span class="xs mut">facilities listed in your area</span></div></div>
   <p class="sm" style="margin:6px 0 0">Every quarter, your seat checks that what was built is working for people: the outputs and their outcomes. These are the visits for your level.</p></div>
   <div class="card" style="padding:6px 12px"><table class="sm" style="width:100%"><tr><th style="text-align:left">Facility</th><th>This quarter</th><th></th></tr>${Object.entries(p).map(([t,n])=>`<tr><td>${ic(t)} ${esc(VISIT_LABEL[t])}</td><td style="text-align:center"><b>${Math.min(n,c[t]||0)} of ${n}</b></td><td>${(c[t]||0)>=n?'<span class="chip c-ok">done</span>':''}</td></tr>`).join('')}</table></div>
   ${Object.keys(p).map(t=>{const L=all.filter(s=>visitTypeOf(s)===t);if(!L.length)return `<div class="sec">${ic(t)} ${esc(VISIT_LABEL[t])}</div><div class="card xs mut">None listed for your area yet. Add each one below so your visits can be recorded.</div>`;const left=L.filter(s=>!done.has(s.id)).sort((a,b)=>(cnt[a.id]||0)-(cnt[b.id]||0)).slice(0,Math.max(3,p[t]));
     return `<div class="sec">${ic(t)} ${esc(VISIT_LABEL[t])}</div><div class="card" style="padding:2px 12px">${left.map(s=>itemBtn('visit:'+s.id,ic(t),esc(s.n),`${esc(subName(s.sub))} · ${cnt[s.id]?cnt[s.id]+' visit(s) by others this quarter':'not visited yet this quarter'}`)).join('')}</div>`}).join('')}
   <div class="card"><b class="sm">A facility is missing?</b><p class="xs mut" style="margin:2px 0 0">Add the road, water source, market or school you will check.</p><input class="in" id="vfn" placeholder="e.g. Kigulu protected spring"><select class="in" id="vft" style="margin-top:6px">${['School','Health','Water','Road','Market','Store','Other'].map(x=>`<option>${x}</option>`).join('')}</select><button class="btn ghost sm" style="margin-top:8px" data-a="visAdd">Add Facility</button></div>
   ${mine.length?`<div class="sec">Done this quarter</div><div class="card" style="padding:2px 12px">${mine.map(v=>`<div class="list-item"><div class="grow"><div class="t1">${esc(v.n)}</div><div class="t2 wrap">${esc(obsStatus(v,v.kind||'other').label)}${v.need?' · Needs: '+esc(v.need):''} · ${ago(v.ts)}</div></div></div>`).join('')}</div>`:''}`};

// ---------- Routing ----------
const _sh17=sheetHTML;
sheetHTML=function(key){const i=key.indexOf(':'),k=i<0?key:key.slice(0,i),id=i<0?'':key.slice(i+1);
  const S17={tips:['Tips for This Season',tipsSheet],tip:['Steps and Proof',()=>tipSheet(id)],zone:['Your Agricultural Zone',zoneSheet],cal:['The Year Ahead',calSheet],cam:['CivicTrack Camera',()=>camSheet(id)],visits:['Monitoring Timetable',visitsSheet],
    inits:['Removed',()=>'<div class="card sm">Personal initiatives are no longer tracked in CivicTrack. Your agenda is NDP IV for your seat; your own projects are yours to follow.</div>'],initNew:['Removed',()=>'<div class="card sm">Personal initiatives are no longer tracked.</div>'],init:['Removed',()=>'<div class="card sm">Personal initiatives are no longer tracked.</div>']};
  if(S17[k]&&S.user){const t=S17[k][0],b=S17[k][1]();return `<div class="sheet" data-key="${esc(key)}"><div class="sh-hdr"><button class="ibtn" data-a="back" aria-label="Back">←</button><h2>${esc(t)}</h2></div><div class="sh-body">${b}</div></div>`}
  let h=_sh17(key);if(typeof h!=='string'||!h)return h;
  if(k==='agenda')h=h.replace('<h2>My Agenda</h2>','<h2>My NDP IV Agenda</h2>');
  if(k==='dir'){const d=allDirectives(D).find(x=>x.id===id);if(d){h=h.replace(/<div class="sh-body[^"]*">/,m=>m+stepsCard(d));
    h=h.replace(/(<textarea[^>]*id="dnote"[^>]*>[\s\S]*?<\/textarea>)/,'$1<label class="sm" style="display:flex;gap:8px;margin-top:8px"><input type="checkbox" id="didea"> This is a better way other areas could use (Mission 86 may share it, with your name)</label>')}}
  return h};
const _sdr17=sendDirResp;sendDirResp=function(id){const idea=!!$('#didea')?.checked;_sdr17(id);const r=(D.dirResp[id]||[])[0];if(r&&r.uk===uKey()&&idea){r.idea=true;DB.save(D)}};

render();

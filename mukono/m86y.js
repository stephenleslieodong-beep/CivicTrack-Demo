/* CivicTrack shared · part Y: the 24 December 2026 decisions.
   - Messages are NDP IV work: task, suggestion or formal instruction; each has steps, the proof expected at each
     step, a budget line (has a budget or not) and its NDP IV cluster and programme.
   - Household counts: the leader photographs a sample of homes himself; his council supplies the rest.
   - Tips that come up when an area faces a challenge (dry season, wetlands, harvest losses, subsistence).
   - Agricultural zones and the enterprises chosen for each zone.
   - A quarterly monitoring timetable for each seat.
   - Unusual figures: CIMIC -> RDC -> OWC Regional Coordinator. Personal agendas and initiatives are removed. */

// ---------- Message types ----------
MODES.request=['Task','c-blue','NDP IV work for your seat: do it within your mandate and report with proof'];
MODES.suggestion=['Suggestion','c-ok','An idea that has worked elsewhere: use it where it fits your area'];
MODES.directive=['Formal instruction','c-bad','Many areas act together; only where a reporting line exists'];
const modeOf=d=>MODES[d.mode||'request']||MODES.request;
const progLabel=d=>{const p=PROG[d.prog];return p?`${p.n} · ${p.c}`:(d.atms&&ATMS[d.atms]?`${ATMS[d.atms].n} engine · Tenfold Growth`:'Development Plan Implementation · Governance')};

// ---------- Budget line ----------
const BUDGET_KNOWN={d1:{has:false,txt:'No budget: households, bottles from the community and leaders\' time'}};
function budgetOf(d){if(d.budget)return d.budget;if(BUDGET_KNOWN[d.id])return BUDGET_KNOWN[d.id];
  const s=(d.title+' '+(d.body||'')).toLowerCase();
  if(/ugx|shs|billion|million|release|budget|fund|grant|contract|procure/.test(s))return {has:true,txt:'Has a budget: see the figures in the message'};
  return {has:false,txt:'No budget: done with existing means and community effort'}}
const budgetChip=d=>{const b=budgetOf(d);return `<span class="chip ${b.has?'c-ok':'c-blue'}" title="${esc(b.txt)}">${b.has?'Has a budget':'No budget'}</span>`};

// ---------- Steps and proof ----------
// kind: photo | count | note | households (sample photos from homes + council figure)
const STEP_SETS={
  drip:[['Collect used bottles from markets, schools and rubbish points','photo'],['Deliver bottles to the homes','photo'],['Bottles set beside young plants','photo'],['Households reached','households']],
  fish:[['Agree the pond sites on the wetland edge with the owners and the district','note'],['Ponds dug on the edge, not in the centre','photo'],['Fingerlings stocked','photo'],['Households with a working pond','households']],
  four:[['Hold a village meeting on the four-acre model','photo'],['Homes that have marked out their acres or backyard enterprise','households'],['Inputs received (coffee, fruit, pasture, chicks, piglets or fingerlings)','photo']],
  pasture:[['Plant pasture plots before the dry season','photo'],['Water stored: valley tank, dam or tank checked','photo'],['Households with pasture or stored water','households']],
  process:[['List produce sold below its value this harvest','note'],['Group drying, storage or processing in place','photo'],['Households selling through the group','households']],
  zone:[['Meet farmers on the enterprises chosen for this zone','photo'],['Homes that have started one zone enterprise','households'],['Inputs or market link arranged','note']],
  generic:[['Tell the community and agree who does what','note'],['Do the work','photo'],['Count the result','count']]};
function stepsOf(d){if(d.steps)return d.steps;if(d.tip&&STEP_SETS[d.tip])return STEP_SETS[d.tip];
  const s=(d.title+' '+(d.body||'')).toLowerCase();
  if(/drip|bottle/.test(s))return STEP_SETS.drip;if(/fish pond|fishpond|wetland/.test(s))return STEP_SETS.fish;if(/four-acre|4-acre|four acre/.test(s))return STEP_SETS.four;
  if(/pasture/.test(s))return STEP_SETS.pasture;if(/process|post-harvest|drying/.test(s))return STEP_SETS.process;return STEP_SETS.generic}
const SAMPLE_MIN=5;
const stepKey=(d,uk)=>d.id+'|'+uk;
function stepState(d,uk){return XD('steps',{})[stepKey(d,uk)]||{}}
// Photos are kept as data-URL strings in st.photos (the shared store strips them) and their stamps in st.meta.
// Two photos are from different homes if their stamped places are at least ~20 m apart (or one has a home name).
function distinctHomes(ph){const pts=[];(ph||[]).forEach(p=>{if(!p.gps){pts.push({home:p.home||Math.random()});return}
  const [a,b]=p.gps.split(',').map(Number);if(!pts.some(q=>q.a!=null&&Math.hypot(q.a-a,q.b-b)<0.0002))pts.push({a,b})});return pts.length}
function stepDone(st,kind){if(!st)return false;if(st.st==='skip'||st.st==='alt')return true;
  if(kind==='photo')return (st.meta||[]).length>0;if(kind==='count')return st.n>0;if(kind==='note')return !!(st.note||'').trim();
  if(kind==='households'){const seen=+st.seen||0,homes=distinctHomes(st.meta);return seen>0&&homes>=Math.min(SAMPLE_MIN,seen)}return false}
function stepsProgress(d,uk){const S0=stepsOf(d),st=stepState(d,uk);let done=0;S0.forEach((s,i)=>{if(stepDone(st[i],s[1]))done++});return {done,total:S0.length}}

// ---------- Tips that come up when an area faces a challenge ----------
Object.assign(IDEA_SRC,{
  dripPres:{t:'Drip irrigation is the answer to the drought that dried young coffee',s:'President Museveni, Mayuge (Daily Monitor)',u:'https://monitor.co.ug/uganda/news/national/president-calls-for-drip-irrigation-as-a-solution-to-drought-1696568'},
  fishponds:{t:'Fish ponds on the edges of wetlands, not in the centre: more money, and the wetland is saved',s:'President Museveni to Bukedi, Nov 2024 (Kampala Post)',u:'https://kampalapost.com/news/2024/11/11/museveni-urges-bukedi-to-shift-from-rice-farming-to-fish-farming-in-wetlands'},
  fouracre:{t:'The four-acre model: coffee, fruits, pasture and food crops, with poultry, piggery or fish in the backyard',s:'State House, Mpigi model farmer',u:'https://statehouse.go.ug/president-museveni-commends-mpigi-model-farmer-for-embracing-four-acre-model-farming/'},
  irrigate:{t:'Leave wetland farming; use pumps, solar irrigation and boreholes so production does not depend on rain',s:'President Museveni, Ntungamo PDM tour, Mar 2025 (Uganda Media Centre)',u:'https://mediacentre.go.ug/single-article?id=175'},
  pasture:{t:'Prepare for the dry season: plant pasture and irrigate to protect livestock',s:'President Museveni, Sembabule (Bukedde / New Vision)',u:'https://www.bukedde.co.ug/agriculture/NV_209689/www.newvision.co.ug'},
  process:{t:'Power for local processing, to cut post-harvest losses and earn more',s:'President Museveni, Bukomansimbi, Dec 2025 (allAfrica)',u:'https://allafrica.com/stories/202512230104.html'}});
// Each tip: what triggers it, the watch area, the NDP IV programme, the steps, the source.
const TIPS=[
  {id:'drip',t:'Bottle-drip irrigation for young plants',why:'Dry spell: young coffee and seedlings dry out first',watch:'income',prog:'agro',idea:'dripPres'},
  {id:'pasture',t:'Plant pasture and store water before the dry season',why:'Cattle areas entering the dry season',watch:'income',prog:'agro',idea:'pasture'},
  {id:'fish',t:'Fish ponds on the edges of wetlands, not in the centre',why:'Wetland farming (rice, cattle) is destroying wetlands and causing drought',watch:'income',prog:'nrecc',idea:'fishponds'},
  {id:'irrigate',t:'Irrigate instead of farming in wetlands',why:'Repeated dry spells and wetland encroachment',watch:'income',prog:'agro',idea:'irrigate'},
  {id:'process',t:'Dry, store and process produce together',why:'Harvest time: produce sold cheaply or lost after harvest',watch:'income',prog:'agro',idea:'process'},
  {id:'four',t:'The four-acre model for homes with small land',why:'Households still working only for the stomach on small plots',watch:'income',prog:'agro',idea:'fouracre'}];
const WETLAND_COUNCILS=['mukono','nakaseke','bukedea','mbale','hoima'];   // DEMO signal: districts with large wetland areas
const CATTLE_ZONES=['cattle','karamoja'];
function seasonsFor(cid){const c=(typeof COUNCIL!=='undefined'?COUNCIL[cid]:null);const z=c&&ZONE_SEASONS[c.zone];return z||SEASONS}
function tipsFor(cid){const t=Date.now(),S0=seasonsFor(cid).filter(s=>new Date(s.to).getTime()>=t&&new Date(s.from).getTime()<=t+45*DAY),c=(typeof COUNCIL!=='undefined'?COUNCIL[cid]:{})||{},out=[];
  const dry=S0.find(s=>/dry season|dry spell/i.test(s.n+' '+s.stage)),harv=S0.find(s=>/harvest/i.test(s.n+s.stage));
  const add=(id,sig,st)=>{const tp=TIPS.find(x=>x.id===id);if(tp&&!out.some(o=>o.id===id))out.push({...tp,signal:sig,st})};
  if(dry){add('drip',dry.n+(dry.st==='real'?' (UNMA)':' (typical pattern)'),dry.st==='real'?'real':'estimate');if(CATTLE_ZONES.includes(c.zone))add('pasture',dry.n+' in a cattle area',dry.st==='real'?'real':'estimate')}
  if(harv)add('process',harv.n+(harv.st==='real'?' (UNMA)':' (typical pattern)'),harv.st==='real'?'real':'estimate');
  if(WETLAND_COUNCILS.includes(cid)){add('fish','Large wetland areas in this district','demo');add('irrigate','Wetland farming and dry spells','demo')}
  add('four','A third of Ugandan households were still in subsistence farming in 2024 (government figures); check your own count','real');
  return out}

// ---------- Agricultural zones (enterprises chosen for each zone) ----------
const AGZ_SRC={t:'Zonal enterprise-selection conferences convened by the President\'s Office (2012), summarised in the Ministry of Agriculture / FANTA guidelines on agriculture enterprise mixes (Aug 2016). Leaders of each zone\'s districts chose the enterprises by soil, markets and profitability.',u:'https://www.fantaproject.org/sites/default/files/resources/Uganda-Ag-Enterprise-Guidelines-Aug2016.pdf'};
const AGZONES={
  mengo:{n:'Mengo (Buganda)',zardi:'Mukono ZARDI',crops:['Coffee','Banana','Rice','Ginger','Oil palm','Pineapple','Mango','Maize','Vegetables','Tomato'],stock:['Dairy','Poultry','Pigs','Fish']},
  bugisu:{n:'Bugisu and Sebei (Elgon)',zardi:'Buginyanya ZARDI',crops:['Coffee','Banana','Bogoya (sweet banana)','Garlic','Beans','Maize','Wheat','Apples','Watermelon','Sunflower'],stock:['Dairy','Poultry','Pigs','Fish','Goats','Sheep']},
  teso:{n:'Teso',zardi:'Ask the District Production Officer which ZARDI serves Teso',crops:['Citrus and oranges','Groundnut','Cassava','Beans','Sorghum','Maize','Sesame (simsim)','Green grams','Coffee','Banana'],stock:['Cattle','Goats','Pigs','Poultry','Bees'],note:'The 2012 list covers Teso and Karamoja together; the zonal institute can say which enterprises suit Teso best.'},
  karamoja:{n:'Karamoja',zardi:'Nabuin ZARDI',crops:['Sorghum','Groundnut','Sesame (simsim)','Green grams','Beans','Maize','Cassava'],stock:['Cattle','Goats','Camels','Poultry','Bees'],note:'The 2012 list covers Teso and Karamoja together; the zonal institute can say which enterprises suit Karamoja best.'},
  westnile:{n:'West Nile and Madi',zardi:'Abi ZARDI',crops:['Cassava','Maize','Beans','Peas','Groundnut','Pineapple','Mango and other fruit','Coffee'],stock:['Dairy','Poultry','Goats','Pigs','Bees']},
  ankole:{n:'Ankole and Kigezi',zardi:'Mbarara ZARDI',crops:['Coffee','Banana','Tea','Sweet potato','Irish potato','Cassava','Apples','Passion fruit','Pineapple','Vegetables','Mushrooms'],stock:['Dairy','Poultry','Pigs','Bees']},
  bunyoro:{n:'Bunyoro and Toro',zardi:'Bulindi ZARDI',crops:['Coffee','Banana','Maize','Mango','Pineapple','Cassava','Irish potato','Green pepper','Pine woodlots'],stock:['Dairy','Poultry','Pigs','Fish','Bees']}};
const COUNCIL_AGZ={mukono:'mengo',nakaseke:'mengo',mbale:'bugisu',mbalecity:'bugisu',bukedea:'teso',arua:'westnile',aruacity:'westnile',yumbe:'westnile',kotido:'karamoja',moroto:'karamoja',kiruhura:'ankole',hoima:'bunyoro',hoimacity:'bunyoro'};
const agzOf=cid=>AGZONES[COUNCIL_AGZ[cid]]||null;
function agzCard(cid,full){const z=agzOf(cid);if(!z)return '';
  return `<div class="card"><div class="xs mut" style="font-weight:800;letter-spacing:.04em">YOUR AGRICULTURAL ZONE</div><h3 style="margin:4px 0">${esc(z.n)}</h3>
  <p class="sm" style="margin:4px 0">Enterprises chosen for this zone, because they do best here and sell well. Food crops still matter: this is about what to add for the money economy, not what to stop.</p>
  <div class="sm"><b>Crops:</b> ${z.crops.map(esc).join(' · ')}</div><div class="sm" style="margin-top:4px"><b>Livestock and other:</b> ${z.stock.map(esc).join(' · ')}</div>
  ${full?`<div class="sm" style="margin-top:4px"><b>Zonal research institute:</b> ${esc(z.zardi)} <span class="chip c-demo">check</span></div>`:''}
  ${z.note?`<p class="xs mut" style="margin:6px 0 0">${esc(z.note)}</p>`:''}
  <p class="xs mut" style="margin:6px 0 0">Source: ${esc(AGZ_SRC.t)} <a href="${AGZ_SRC.u}" target="_blank" rel="noopener">source</a>. Check the current list with the District Production Office before large plans.</p></div>`}

// ---------- Quarterly monitoring timetable for each seat (DEMO numbers: the district sets the final ones) ----------
const VISIT_TYPES={School:['school'],Health:['health'],Road:['road'],Water:['water'],Market:['market'],Project:['agro','energy','other']};
const VISIT_LABEL={School:'Schools',Health:'Health centres',Road:'Feeder and security roads',Water:'Water points and dams',Market:'Markets',Project:'Government projects'};
const VISIT_PLAN={lc1:{School:1,Health:1,Road:2,Water:1},lc2:{School:3,Health:1,Road:2,Water:2,Market:1},lc3:{School:4,Health:2,Road:2,Water:2,Market:1,Project:2},
  lc5:{School:6,Health:4,Road:3,Water:3,Project:4},mp:{School:4,Health:3,Road:2,Project:3},rdc:{School:3,Health:3,Project:4},cimic:{Health:2,Project:3},owc:{Market:1,Project:4}};
const visitTypeOf=s=>{const k=outKind(s);return Object.keys(VISIT_TYPES).find(t=>VISIT_TYPES[t].includes(k))||'Project'};

// ---------- Unusual figures: CIMIC -> RDC -> OWC Regional Coordinator ----------
VQ_VERIFIERS.splice(0,VQ_VERIFIERS.length,'cimic','rdc','owc');
const isOwcRC=u=>!!(u&&/Regional Coordinator/i.test(u.title||''));
const _vqCan=vqCanVerify;vqCanVerify=function(it,role,uk){if(role==='owc'&&typeof S!=='undefined'&&!isOwcRC(S.user))return false;return _vqCan(it,role,uk)};

// ---------- Ideas from the field: leaders mark a better way in their reply (no personal initiatives) ----------
function allIdeas(){const out=[];Object.entries(D.dirResp||{}).forEach(([did,L])=>(L||[]).forEach(r=>{if(r.idea&&(r.note||'').trim())out.push({id:'ri:'+r.id,t:r.note.trim().slice(0,90),d:r.note.trim(),by:r.by,sub:r.sub,prog:((allDirectives(D).find(x=>x.id===did))||{}).prog||'agro',ts:r.ts||Date.now(),from:did})}));
  (SEED.inits||[]).filter(x=>x.shared).forEach((x,i)=>out.push({id:'si'+i,t:x.t,d:x.d,by:x.by,sub:x.sub,prog:x.prog,ts:T0-x.h*H,sample:true}));
  const sp=XD('ideaSpread',{});return out.map(x=>sp[x.id]?{...x,spread:true}:x)}

// ---------- The country's calendar (for Mission 86 and every seat) ----------
const SCHOOL_TERMS=[['2026-09-14','2026-12-04','School Term III 2026','real','MoES 2026 calendar (circular of 24 Nov 2025)'],['2026-12-05','2027-01-31','School holiday','real','MoES 2026 calendar'],['2027-02-01','2027-05-01','School Term I 2027 (expected)','estimate','Expected after the holiday that ends 31 Jan 2027; check the MoES 2027 calendar']];
const RELEASES=[['2027-01-01','Quarter 3 releases of central government transfers to local governments'],['2027-04-01','Quarter 4 releases'],['2027-07-01','Quarter 1 releases of the new financial year']];
function calendarFor(cid){const ev=[];
  seasonsFor(cid).forEach(s=>ev.push({from:s.from,to:s.to,t:s.n,what:s.stage,kind:'Season',st:s.st==='real'?'real':'estimate',src:s.src}));
  SCHOOL_TERMS.forEach(([f,t,n,st,src])=>ev.push({from:f,to:t,t:n,what:'Check schools: enrolment, teachers present, meals',kind:'Schools',st,src}));
  const y=new Date().getFullYear(),MON={Jan:0,Feb:1,Mar:2,Apr:3,May:4,Jun:5,Jul:6,Aug:7,Sep:8,Oct:9,Nov:10,Dec:11};
  BUDGET_CAL.forEach(([d,e])=>{const m=d.match(/(\d+)\s+([A-Z][a-z]{2})/);if(!m)return;let dt=new Date(y,MON[m[2]],+m[1]);if(dt.getTime()<Date.now()-30*DAY)dt=new Date(y+1,MON[m[2]],+m[1]);
    const iso=dt.toISOString().slice(0,10);ev.push({from:iso,to:iso,t:e,what:'Budget timetable: MPs and LC5s check that NDP IV projects are in',kind:'Budget',st:'real',src:'Ministry of Finance budget calendar'})});
  RELEASES.forEach(([d,e])=>ev.push({from:d,to:d,t:e,what:'Leaders check that money reached the district and work started',kind:'Releases',st:'real',src:'Quarterly release cycle (Ministry of Finance)'}));
  return ev.filter(e=>new Date(e.to).getTime()>=Date.now()-7*DAY).sort((a,b)=>a.from.localeCompare(b.from))}

// ---------- Library wording follows the timetable ----------
LIB_ROLES.forEach(r=>{r[1]=r[1].replace('Visit structures four times a quarter','Follow your monitoring timetable each quarter (schools, health centres, roads, water points)')});

// ---------- PDM: named in the rule book as part of the LC role; CivicTrack sends no PDM actions or counts ----------
const PDM_NOTE='The Parish Development Model is run by the Parish Chief and its own structures. As the PDM guidelines describe, village and parish chairpersons help mobilise and inform households. CivicTrack does not send PDM tasks or count PDM groups.';
LIB_ROLES.forEach(r=>{if(/^LC1/.test(r[0]))r[1]+=' '+PDM_NOTE;if(/^LC2/.test(r[0]))r[1]=r[1].replace('follow PDM and parish structures','take part in parish structures')+' '+PDM_NOTE});
if(typeof ROLE_EX!=='undefined'){ROLE_EX.lc2='As LC2 Chairperson you mobilise and monitor at parish level. In the Parish Development Model, your part is to help mobilise and inform households; the Parish Chief and PDM structures run it. You do not control a development budget.';
ROLE_EX.lc1=ROLE_EX.lc1.replace(/\.?$/,'')+'. In the Parish Development Model, your part is to help mobilise and inform households in your village.';}
if(typeof OPPS!=='undefined'){const i=OPPS.findIndex(o=>o.id==='pdm');if(i>=0)OPPS.splice(i,1)}

/* CivicTrack · shared part: positions agreed in December 2026 (used by the leaders' app and Mission 86).
   - Seats, not names: an account is the seat (council + position + area); the name only shows who signed in.
   - Verification tray: figures far outside the usual range are held, checked by CIMIC → RDC → OWC Regional
     Coordinator, and counted as "unverified" after 14 days if nobody acts. Nobody verifies their own figure.
   - "Basis" footer on priority actions: the official plan basis and, separately, the idea source.
   - Next-step notes: "You said X, most said Y, next step Z", drafted by an Analyst, approved by a Regional Coordinator.
   - Personal initiatives (private until shared), leader agendas built from NDP IV and ATMS, monitoring visits,
     non-cash support, agreements Uganda is party to, a year-end contribution report and a shared library.
   Data lives in the same demo store as everything else (D). */

const XD=(k,def)=>D[k]||(D[k]=def);
const DAY=864e5;

// ---------- OWC leadership (official source: UPDF, 8 September 2026) ----------
const OWC_SRC=['UPDF: Operation Wealth Creation restructures directorates (8 Sep 2026)','https://www.updf.go.ug/operation-wealth-creation/operation-wealth-creation-restructures-directorates-to-align-operations-with-new-establishment/amp/'];
const OWC_TOP=[['Chief Coordinator','Gen (Rtd) Caleb Akandwanaho (Salim Saleh)'],['Deputy Chief Coordinator','Brig Gen Godfrey Muwanguzi'],['Chief Staff Officer','Brig Gen James Kaija']];
const OWC_DIRS=[ // [id, directorate, director, programmes routed here (CivicTrack proposal)]
  ['agri','Agriculture','Maj Gen (Rtd) John Mateeka',['agro','nrecc']],
  ['insp','Inspectorate, Research and Analysis','Maj Gen (Rtd) David Wakalo',[]],
  ['wcsaf','Wealth Creation and Social Action Funds','Hon. Kabakumba Masiko',['regional']],
  ['vam','Value Addition and Manufacturing','Brig Gen (Rtd) JB Mulindwa',['manu']],
  ['pol','Political Affairs','Brig Gen (Rtd) Jacob Asimwe',['gov','lor','aoj']],
  ['infra','Infrastructure','Brig Gen (Rtd) JC Anywar',['itis','energy','urban']],
  ['ops','Operations','Col Victor Opera',[]],
  ['sso','Social Services and Outreach Campaigns','Maj (Rtd) Rubaramira Ruranga',['hcd']],
  ['ppd','Policy, Planning and Development','Dr Arigye A. Eugene',['dpi','pst']],
  ['stic','Science, Technology, Innovation and ICT','Eng. John Wambogo',['innov','digital']],
  ['ipsd','Investment and Private Sector Development','Mr Allio Emmanuel Ewaku',['psd','tour','extr']],
  ['crea','Creatives and Member-Based Organisations','Ms Sylvia Damalie Owori',[]]];
const OWC_ADV=['AIGP (Rtd) Moses Balimwoyo','Hon. Henry Banyenzaki'];
const OWC_PACEID=['Pulse Uganda: PACEID dissolved, functions and budgets taken over by OWC (Aug 2026)','https://www.pulse.ug/story/gen-kainerugaba-dissolves-paceid-owc-takeover-2026082811573284712'];
const dirFor=prog=>OWC_DIRS.find(x=>x[3].includes(prog))||null;

// ---------- Idea sources (cited like references in a paper) ----------
const IDEA_SRC={
  ekibaro:{t:'Commercial agriculture with ekibaro (calculation)',s:'President\'s Address on Wealth Creation, State House',u:'https://statehouse.go.ug/embrace-wealth-creation-programs-reject-politics-of-parasitism-and-sectarianism-museveni/'},
  household:{t:'Wealth created inside each homestead',s:'Closing of the nationwide PDM tours, Uganda Media Centre',u:'https://mediacentre.go.ug/single-article?id=311'},
  sectors:{t:'Four sectors of wealth and jobs: commercial agriculture, industry, services and ICT',s:'Commissioning of factories, Uganda Media Centre',u:'https://mediacentre.go.ug/single-article?id=377'},
  stomach:{t:'Moving away from working only for the stomach (okukolera ekidda kyoonka)',s:'Sustainable Development speech, Munyonyo, Uganda Media Centre',u:'https://mediacentre.go.ug/uploads/SUSTAINABLE%20DEVELOPMENT%20MUNYONYO%20SPEECH%20BY%20H.E.pdf'},
  unity:{t:'African strategic security and a market big enough to grow',s:'Address to NRM MPs, Kyankwanzi (Apr 2026), allAfrica',u:'https://allafrica.com/stories/202604090066.html'}};
function basisFor(d){const p=PROG[d.prog]||null,plan=p?`NDP IV › ${p.c} › ${p.n}`:(d.atms&&ATMS[d.atms]?`Tenfold Growth Strategy › ${ATMS[d.atms].n} engine`:'NDP IV › Development Plan Implementation');
  let id=d.idea,set=!!d.idea;if(!id){const s=(d.title+' '+(d.body||'')).toLowerCase();
    id=/coffee|drip|farm|harvest|dairy|crop|livestock|fish/.test(s)?'ekibaro':/pdm|household|parish|sacco|emyooga/.test(s)?'household':/factor|jobs|industr|artisan|manufactur|ict|digital/.test(s)?'sectors':''}
  return {plan,idea:id?IDEA_SRC[id]:null,set}}
function basisCard(d){const b=basisFor(d);return `<div class="card sm" style="border-top:3px solid var(--n-300,#ccc)"><div class="xs mut" style="font-weight:800;letter-spacing:.04em">BASIS</div>
  <div style="margin-top:4px"><b>Plan basis:</b> ${esc(b.plan)} <span class="chip c-ok">Official policy</span></div>
  ${b.idea?`<div style="margin-top:4px"><b>${b.set?'Idea source':'Related idea'}:</b> ${esc(b.idea.t)}. <span class="xs mut">${esc(b.idea.s)}${b.idea.u?` · <a href="${b.idea.u}" target="_blank" rel="noopener">source</a>`:''}</span></div>`:''}
  <div class="xs mut" style="margin-top:4px">The plan basis is government policy that applies to every leader. The idea source shows where the thinking came from; it is not an instruction.${b.idea&&!b.set?' "Related idea" was matched by CivicTrack, not chosen by the sender.':''}</div></div>`}

// ---------- Verification tray ----------
const VQ_DAYS=14,VQ_CHAIN=[[0,'CIMIC Officer'],[5,'RDC'],[10,'OWC Regional Coordinator']];
const VQ_VERIFIERS=['cimic','rdc','owcr','owcl'];
const VQ_ROLE_MAX={lc1:160,lc2:24,lc3:1500,owc:3000,cimic:5000,lc5:20000,mp:20000,rdc:20000};
function vqVillages(sub){return Math.max(1,Object.values(VILLAGES[sub]||{}).flat().length)}
function vqAreaHH(role,sub){const s=SUB[sub];if(!s||!s.hh)return null;if(role==='lc1')return Math.round(s.hh/vqVillages(sub));if(role==='lc2')return Math.round(s.hh/Math.max(1,Object.keys(VILLAGES[sub]||{}).length));return s.hh}
const median=a=>{const b=a.slice().sort((x,y)=>x-y),m=b.length>>1;return b.length?(b.length%2?b[m]:(b[m-1]+b[m])/2):0};
function vqCheckResp(d,r,all){if(r.n==null||!(r.n>0))return null;
  const peers=all.filter(x=>x.uk!==r.uk&&x.by!==r.by&&x.n>0&&x.role===r.role).map(x=>x.n),hh=vqAreaHH(r.role,r.sub),u=d.unit||'';
  if(hh&&/household|farmer|people|famil|member|youth|women/i.test(u+' '+d.title)&&r.n>hh*1.5)return `More than the ${hh.toLocaleString()} households the 2024 census counted in this ${r.role==='lc1'?'village (average)':r.role==='lc2'?'parish (average)':'area'}`;
  if(peers.length>=5){const m=median(peers);if(m>0&&r.n>3*m&&r.n-m>20)return `More than three times what other ${(ROLE_NAMES[r.role]||r.role)} leaders reported (middle figure ${Math.round(m).toLocaleString()})`}
  const cap=VQ_ROLE_MAX[r.role];if(cap&&r.n>cap*3)return `Far above what a ${ROLE_NAMES[r.role]||r.role} usually reports for one action`;
  return null}
function vqItems(){const out=[];
  allDirectives(D).forEach(d=>{const rs=dirResponses(D,d.id);rs.forEach(r=>{const why=vqCheckResp(d,r,rs);if(why)out.push({key:'dr:'+r.id,kind:'action',dirId:d.id,label:(d.short||d.title),value:r.n,unit:d.unit||'',reason:why,by:r.by,uk:r.uk||'',role:r.role,sub:r.sub,ts:r.ts,sample:!!r.sample})})});
  allReports(D).filter(r=>r.k==='survey'&&r.sv&&r.sv.hh).forEach(r=>{const avg=SUB[r.sub]&&SUB[r.sub].hh?SUB[r.sub].hh/vqVillages(r.sub):null;
    if(avg&&r.sv.hh>avg*3)out.push({key:'rp:'+r.id,kind:'survey',label:r.t,value:r.sv.hh,unit:'households',reason:`More than three times the average village in ${SUB[r.sub].n} (about ${Math.round(avg)} households, census 2024)`,by:r.by,uk:r.uk||'',role:r.role,sub:r.sub,ts:r.ts,sample:!!r.sample})});
  return out.sort((a,b)=>b.ts-a.ts)}
function vqState(it){const dec=XD('vq',{})[it.key],age=(Date.now()-it.ts)/DAY;
  if(dec)return {code:dec.st,label:{verified:'Verified',corrected:'Corrected',returned:'Sent back to the leader'}[dec.st],cls:dec.st==='returned'?'c-bad':dec.st==='corrected'?'c-blue':'c-ok',dec,held:dec.st==='returned'};
  if(age>=VQ_DAYS)return {code:'unverified',label:'Counted · unverified',cls:'c-warn',held:false};
  const w=VQ_CHAIN.filter(c=>age>=c[0]).pop()[1];return {code:'awaiting',label:'Awaiting verification',cls:'c-warn',held:true,withWho:w,daysLeft:Math.ceil(VQ_DAYS-age)}}
function vqDecide(key,st,note,value,who){XD('vq',{})[key]={st,note,value:value===''?null:value,by:who.by,role:who.role,uk:who.uk,ts:Date.now()};save()}
function vqCanVerify(it,role,uk){return VQ_VERIFIERS.includes(role)&&it.uk!==uk}
// Held figures are left out of Priority Action totals until verified; corrected figures replace the original in totals.
if(typeof liveFor==='function'){const _lf=liveFor;liveFor=function(D_,d){const L=_lf(D_,d),rs=(D_.dirResp[d.id]||[]),by={};rs.slice().sort((a,b)=>a.ts-b.ts).forEach(r=>by[r.uk]=r);
  return L.map(x=>{const r=by[x.L.key];if(!r)return x;const dec=(D_.vq||{})['dr:'+r.id];
    if(dec&&dec.st==='corrected'&&dec.value!=null)return {...x,n:+dec.value};
    if(dec&&dec.st==='returned')return {...x,n:0,held:true};
    if(!dec&&(Date.now()-r.ts)/DAY<VQ_DAYS){const all=dirResponses(D_,d.id);if(vqCheckResp(d,r,all))return {...x,n:0,held:true}}
    return x})}}

// ---------- Next-step notes ("You said X, most said Y, next step Z") ----------
const NOTE_MIN=5;
function fbStats(d){const f=dirFunnel(D,d),acting=f.started-f.met;return {f,total:f.total,notReached:f.notDelivered,readNoAction:Math.max(0,f.read-f.started),silentDelivered:Math.max(0,f.delivered-f.read),acting,met:f.met,replied:f.started}}
const pc0=(a,b)=>b?Math.round(a/b*100)+'%':'—';
function noteFor(d){return XD('notes',{})[d.id]||null}

// ---------- Personal initiatives ----------
const INIT_KEYS=[['agro',/farm|coffee|crop|cattle|dairy|goat|pig|poultry|fish|seed|irrigat|drip|harvest|banana|maize|bean/],['manu',/factory|process|mill|value add|packag|juice|artisan|craft|carpent|weld/],['psd',/business|enterprise|catering|shop|sacco|savings|market|trade|loan|cooperative/],['tour',/tour|visitor|falls|heritage|culture|hotel/],['hcd',/school|pupil|teacher|health|clinic|nurse|drug|child|nutrition|skill|train|youth|women|disab/],['itis',/road|bridge|culvert|transport|boda/],['energy',/solar|power|electric|energy|biogas/],['nrecc',/tree|forest|wetland|water|borehole|spring|tank|climate|environment|waste|garbage|clean/],['digital',/internet|phone|ict|computer|digital|online/],['urban',/housing|street light|drain|town|plot/],['gov',/security|crime|land dispute|peace|mediat/],['innov',/innovat|research|technology|invent/],['extr',/mine|mining|stone|sand|marble|limestone|gold|oil/]];
function initSuggest(txt){const s=(txt||'').toLowerCase(),hits=INIT_KEYS.filter(([,re])=>re.test(s)).map(x=>x[0]);return hits.length?hits:['dpi']}
function allInits(){return [...XD('inits',[]),...(SEED.inits||[]).map((x,i)=>({...x,id:'si'+i,ts:T0-x.h*H,sample:true}))]}
SEED.inits=[{by:'LC1 Chairperson (sample village)',role:'lc1',sub:(SUBS[0]||{}).id,t:'Community road day: residents fund and fix the village road',d:'Residents agreed contributions in cash and labour days; the LC1 committee keeps the record and reports progress monthly.',prog:'itis',links:['regional'],shared:true,support:'Cash and labour from residents',h:200},
  {by:'LC2 Chairperson (sample parish)',role:'lc2',sub:(SUBS[1]||SUBS[0]||{}).id,t:'Women\'s catering group for village events',d:'A catering group that hires local women for burials, weddings and meetings, with a savings account opened at the parish SACCO.',prog:'psd',links:['hcd'],shared:true,support:'Utensils lent by a church; training by a hotel cook',h:120}];

// ---------- Monitoring visits ----------
const VISITS_PER_Q=4;
const qStart=(t=Date.now())=>{const d=new Date(t);return new Date(d.getFullYear(),Math.floor(d.getMonth()/3)*3,1).getTime()};
const qLabel=(t=Date.now())=>{const d=new Date(t);return 'Q'+(Math.floor(d.getMonth()/3)+1)+' '+d.getFullYear()};
function visitStructures(scopeIds,uk){const A=(typeof ASSETS!=='undefined'?ASSETS:[]).filter(a=>scopeIds.includes(a.sub)).map(a=>({id:a.id,n:a.n,type:a.type,sub:a.sub}));
  const S2=(SEED.sal||[]).filter(s=>scopeIds.includes(s.sub)).map(s=>({id:'sal:'+s.id,n:s.fac,type:/HC|Hospital/i.test(s.fac)?'Health':'School',sub:s.sub}));
  const mine=XD('myFac',{})[uk]||[];return [...S2,...A,...mine.map(m=>({...m,own:true}))].filter((x,i,arr)=>arr.findIndex(y=>y.n===x.n)===i)}
function visitsThisQ(uk){return XD('visits',[]).filter(v=>v.ts>=qStart()&&(!uk||v.uk===uk))}

// ---------- Non-cash support (DEMO rate card: the district sets the real rates) ----------
const SUPPORT_TYPES=[['labour','Labour','person-days',10000],['land','Land lent','acre-seasons',150000],['materials','Materials','bags of cement or equivalent',35000],['expertise','Expertise','professional days',100000],['equipment','Equipment lent','equipment-days',50000],['transport','Transport','trips',30000]];
const supVal=s=>{const t=SUPPORT_TYPES.find(x=>x[0]===s.type);return t?t[3]*(+s.qty||0):0};
const ugxN=v=>'UGX '+Math.round(v).toLocaleString();

// ---------- Agreements Uganda is party to (by sector; detail depends on the seat) ----------
const EXTRACTIVE_COUNCILS=['moroto','hoima'];
const TREATIES=[
  ['Children','UN Convention on the Rights of the Child','Every child\'s right to survival, education, health and protection.','Does this plan keep children in school, healthy and safe?'],
  ['Children','African Charter on the Rights and Welfare of the Child','Africa\'s own charter on children, including protection from child labour and early marriage.','Are any children here working instead of learning, or married early?'],
  ['Women','Maputo Protocol (rights of women in Africa)','Equal rights for women, including in land, economic life and leadership.','Do women get a fair share of the jobs, land and money in this plan?'],
  ['Women','CEDAW (UN convention against discrimination of women)','Ending discrimination against women in public and economic life.','Are women on the committees that decide?'],
  ['Disability','UN Convention on the Rights of Persons with Disabilities','Inclusion and access for people with disabilities.','Can people with disabilities reach and use what we are building?'],
  ['Agriculture','Kampala CAADP Declaration (2025): African agriculture commitments to 2035','Growing farm output, agro-processing and trade, and cutting post-harvest losses.','Are we helping farmers sell more, and lose less after harvest?'],
  ['Trade','African Continental Free Trade Area (AfCFTA)','Selling goods and services across Africa with fewer barriers.','Could what we produce here be sold beyond our district?'],
  ['Trade','Treaty for the East African Community','Regional market, infrastructure and free movement in East Africa.','Does this connect us to bigger markets in the region?'],
  ['Climate','Paris Agreement on climate change','Cutting emissions and adapting to a changing climate.','Are we planting trees, saving water and preparing for dry spells?'],
  ['Extractives','Africa Mining Vision (African Union)','Mining that benefits local communities, with fair shares and land restored.','Does the community get its share, and is the land restored after digging?'],
  ['All','Agenda 2063 (African Union)','Africa\'s long-term plan for prosperity, unity and its place in the world.','Does this move our households towards prosperity?']];
const treatiesHere=()=>TREATIES.filter(t=>t[0]!=='Extractives'||EXTRACTIVE_COUNCILS.includes(CID));

// ---------- Leader agendas ----------
const AGENDA_MAX=5;
function agendaOf(uk){return XD('agenda',{})[uk]||{picks:[],words:{},local:'',ts:0}}

// ---------- Library for everyone ----------
const LIB_QUOTES=[
  {q:'We must also go there and say: \'What are you people doing up here?\'',w:'President Museveni to the Uganda Law Society, Entebbe (2006)',u:'https://www.spacedaily.com/2006/090502140504.988nziic.html'},
  {q:'We want to go to the moon to ask, \'What are you doing there?\' The moon is a common property',w:'President Museveni to NRM MPs, Kyankwanzi (April 2026)',u:'https://allafrica.com/stories/202604090066.html'}];
const LIB_ROLES=[['LC1 Chairperson','Your village. Visit structures four times a quarter, record what households need, mobilise for priority actions, and report what was done.'],['LC2 Chairperson','Your parish. Join up village efforts, follow PDM and parish structures, and check that figures from villages make sense.'],['LC3 Chairperson','Your sub-county, town council or division. Plan with the sub-county, follow up offices, and set the local agenda from NDP IV.'],['LC5 Chairperson and MPs','The whole district or constituency. Follow money and targets, rotate monitoring visits across the area, and take blockers to the right office.'],['RDC','Your district only. Oversee delivery, verify figures that look wrong, and follow up when offices do not respond.'],['CIMIC and OWC officers','Support leaders on the ground, verify figures first, and pass what is blocked to Mission 86.'],['Mission 86','Coordinates: sends priority actions, learns from what leaders report, approves next steps by region, and spreads good ideas. It is not an approval office: leaders act without waiting for it.'],['District staff (CAO, planners, officers)','Not CivicTrack users. Leaders call or visit them and record what they were told.']];
function libraryHTML(){return `<div class="card"><div class="xs mut" style="font-weight:800">LIBRARY · FOR EVERY LEADER, WHATEVER PARTY</div><h3 style="margin:4px 0">From the household to the stars</h3>
  <p class="sm" style="margin:6px 0 0">Start with the household. ${esc(IDEA_SRC.stomach.t)}: the President's own words for subsistence living. The way out is wealth created inside each homestead, through four sectors: commercial agriculture with <i>ekibaro</i> (calculation), industry, services and ICT.</p>
  <p class="sm" style="margin:6px 0 0">Then the nation. NDP IV, the government plan every leader works under, aims for higher household incomes and jobs through sustainable industrialisation. It is also the first plan of the Tenfold Growth Strategy.</p>
  <p class="sm" style="margin:6px 0 0">Then Africa and the world. When households solve the small problems of daily life, the bigger leap becomes possible: Africans taking their place beside the Americans, Russians, Chinese and Indians in space, science and global affairs.</p>
  ${LIB_QUOTES.map(x=>`<blockquote class="sm" style="margin:8px 0;padding:6px 10px;border-left:3px solid var(--y,#f5c400)">“${esc(x.q)}”<div class="xs mut">${esc(x.w)} · <a href="${x.u}" target="_blank" rel="noopener">source</a></div></blockquote>`).join('')}
  <div class="src">${Object.values(IDEA_SRC).slice(0,4).map(x=>`${esc(x.s)} · <a href="${x.u}" target="_blank" rel="noopener">source</a>`).join('<br>')}<br>NDP IV and the Tenfold Growth Strategy are listed below with links.</div></div>
  <div class="card"><b class="sm">Who does what</b>${LIB_ROLES.map(([r,t])=>`<div class="sm" style="margin-top:6px"><b>${esc(r)}.</b> ${esc(t)}</div>`).join('')}</div>
  <div class="card sm"><b>How to read the "Basis" on a priority action</b><div style="margin-top:4px"><b>Plan basis</b> is the part of NDP IV or the Tenfold Growth Strategy the action serves. It is official policy and applies to every leader.</div><div style="margin-top:4px"><b>Idea source</b> credits where the thinking came from, like a reference in a paper. It explains; it does not instruct.</div></div>
  <div class="card sm"><b>Example from a real leader</b> <span class="chip c-ok">REAL</span><div style="margin-top:4px">Bamutakudde village, Mukono: within weeks of the July 2026 LC1 election, residents raised their own money to repair the road to neighbouring villages. The LC1 committee then wrote a five-year village plan with clean water first, and set out to align it with the district plan to attract support.</div><div class="src">Daily Monitor and Eagle Online, 2026 · <a href="https://eagle.co.ug/2026/08/14/sserwanjja-unveils-five-year-plan-to-transform-bamutakudde-village-puts-clean-water-and-jobs-at-the-top/" target="_blank" rel="noopener">source</a></div></div>`}

// A sample figure far outside the usual range, so the verification tray can be seen in the demo.
(function(){const d=(SEED.directives||[])[0];if(!d)return;(SEED.dirResp[d.id]=SEED.dirResp[d.id]||[]).push({by:'LC1 Chairperson (sample village)',role:'lc1',sub:(SUBS[0]||{}).id,status:'In progress',n:4800,est:5000,note:'Sample: a figure far above what one village can reach, to show the verification tray.',h:50})})();

// ================= December 2026 · part 2: outcomes for every output, households in the money economy, idea bank =================

// ---------- Idea bank: sources from the Musevenomics compilation (OWC, 2020) and the drip-irrigation speeches ----------
const MV_BOOK='Musevenomics: Uganda\'s Economy 2021 and Beyond (articles by H.E. Yoweri Kaguta Museveni, compiled by OWC, Ovidian 2020)';
Object.assign(IDEA_SRC,{
  drip:{t:'Bottle drip irrigation and mulching to keep crops alive in dry spells',s:'Presidential demonstration farms, Luweero and Mayuge (2016–17), Daily Monitor',u:'https://www.monitor.co.ug/uganda/news/national/museveni-tells-farmers-to-use-drip-irrigation-1693362'},
  parish:{t:'The parish as the place where every homestead\'s move into the money economy is checked, guided by ekibaro',s:MV_BOOK+': NRM National Conference address, Namboole (Jan 2020)',u:''},
  watch:{t:'Six areas where leaders guide people: household incomes, children\'s education, illegal evictions, drug theft, corrupt officials, feeder roads',s:MV_BOOK+': Namboole (Jan 2020)',u:''},
  dropout:{t:'Village assemblies count children who left school and discuss illegal charges',s:MV_BOOK+': Namboole (Jan 2020)',u:''},
  drugs:{t:'Named responsibility for drug theft (GISO, DPC, sub-county chief, CAO) and tracking medicine from the stores to the patient',s:MV_BOOK+': Namboole (Jan 2020) and address to CEC/NEC (Aug 2020)',u:''},
  roads:{t:'Maintain murram roads systematically: one good link road per sub-county first, then the smaller roads',s:MV_BOOK+': Namboole (Jan 2020)',u:''},
  quietly:{t:'Do not wait for complaints: check quietly with the people how government is working',s:MV_BOOK+': address to CEC/NEC (Aug 2020)',u:''},
  seven:{t:'Four sectors and seven activities: coffee, fruits, pasture, food crops, poultry, pigs, fish (and bees)',s:MV_BOOK+': CEC address, Igongo (Dec 2018)',u:''}});
const _bf2=basisFor;basisFor=function(d){const b=_bf2(d);if(!d.idea&&/drip|bottle/i.test(d.title+' '+(d.body||'')))b.idea=IDEA_SRC.drip;return b};
const srcLink=x=>x.u?` · <a href="${x.u}" target="_blank" rel="noopener">source</a>`:' · in the CivicTrack library copy';
const WATCH=[['income','Household incomes'],['education','Children\'s education'],['land','Illegal evictions'],['drugs','Drugs in health centres'],['corruption','Corrupt officials'],['roads','Feeder roads']];

// ---------- Outcomes for every output: typed checks a leader answers on a visit ----------
// Each check: [question, the answer that means "on track" ('y' or 'n'), watch area]. Each set also asks one number.
const OUTCOME_SETS={
  school:{n:'School',checks:[['Teachers present at the time of the visit','y','education'],['Pupils in class','y','education'],['Any charge beyond what is allowed in UPE/USE?','n','education'],['Children eat at lunchtime (packed or school meal)','y','education']],num:['Pupils who left school this term (that you know of)','pupils']},
  health:{n:'Health centre',checks:[['In-charge or clinician present','y','drugs'],['Essential drugs in stock today','y','drugs'],['Patients told to buy drugs outside?','n','drugs'],['Last medical-stores delivery matches the stock','y','drugs']],num:['Patients waiting or seen today','patients']},
  water:{n:'Dam, tank or water point',checks:[['Holding water / water flowing','y','income'],['Used this season by people, animals or crops','y','income'],['A user or management committee is active','y','income'],['Repairs needed (leaks, silting, broken fence or pump)?','n','income']],num:['Households or animals using it','households or animals']},
  road:{n:'Road or bridge',checks:[['Passable after rain','y','roads'],['Drainage and culverts working','y','roads'],['Graded or maintained in the last 6 months','y','roads'],['It is the sub-county\'s priority link road','y','roads']],num:['Vehicles or boda bodas seen in 30 minutes','vehicles']},
  market:{n:'Market',checks:[['Operating on market days','y','income'],['Sanitation working (toilets, waste removal)','y','income'],['Any unofficial charges on vendors?','n','corruption']],num:['Vendors present','vendors']},
  agro:{n:'Factory, store or processing plant',checks:[['Operating','y','income'],['Local farmers or workers using it','y','income'],['Products being sold','y','income']],num:['Farmers or workers using it this month','people']},
  energy:{n:'Energy installation',checks:[['Working','y','income'],['Paid for and maintained by its users or operator','y','income']],num:['Households or institutions served','households or institutions']},
  other:{n:'Public facility',checks:OUTCOMES.map((o,i)=>[o,i===5?'n':'y','corruption'])}};
function outKind(s){const t=((s.type||'')+' '+(s.n||'')).toLowerCase();
  return /research/.test(t)?'other':/health|\bhc\b|hospital|clinic/.test(t)?'health':/school|skills|primary|secondary|college|institute/.test(t)?'school':/water|irrigat|dam\b|tank|borehole|spring|well/.test(t)?'water':/road|bridge|culvert/.test(t)?'road':/market/.test(t)?'market':/agro|industr|factor|store|fisher|process|mill/.test(t)?'agro':/energy|solar|power|electric/.test(t)?'energy':'other'}
function obsOf(id){return XD('visits',[]).filter(v=>v.fac===id).sort((a,b)=>b.ts-a.ts)}
function obsStatus(v,kind){const set=OUTCOME_SETS[kind]||OUTCOME_SETS.other;if(!v)return {code:'none',label:'Not checked yet',cls:'c-blue'};
  if(v.ans){const a=set.checks.map((c,i)=>v.ans[i]==='y'||v.ans[i]==='n'?(v.ans[i]===c[1]?1:0):null).filter(x=>x!==null);if(!a.length)return {code:'none',label:'Not checked yet',cls:'c-blue'};const p=a.reduce((x,y)=>x+y,0)/a.length;
    return p>=.75?{code:'on',label:'On track',cls:'c-ok',p}:p>=.4?{code:'part',label:'Partly on track',cls:'c-warn',p}:{code:'off',label:'Off track',cls:'c-bad',p}}
  const p=(v.ok||[]).length/OUTCOMES.length;return p>=.75?{code:'on',label:'On track',cls:'c-ok',p}:p>=.4?{code:'part',label:'Partly on track',cls:'c-warn',p}:{code:'off',label:'Off track',cls:'c-bad',p}}
const GOV_PULSE=[['good','Working well'],['mixed','Mixed'],['poor','Not working']];

// ---------- Households in the money economy ----------
// A household is in the money economy if it regularly sells something: crops, animals, products, services or labour.
// Size does not decide it; size bands are recorded separately. Totals only: no household names are stored.
const ME_BANDS=[['some','Sells sometimes'],['monthly','Sells every month'],['employs','Employs others']];
function cenFor(sub){const s=SUB[sub]||{};if(s.cen&&s.cen.hh)return s.cen;const C=(typeof CENSUS_ALL!=='undefined')&&CENSUS_ALL[CID];if(!C||!s.n)return null;
  const k=x=>x.toUpperCase().replace(/ TC$/,' TOWN COUNCIL').replace(/[^A-Z]/g,'');const t=k(s.n);return C.subs.find(x=>k(x.n)===t)||C.subs.find(x=>k(x.n).includes(t)||t.includes(k(x.n)))||null}
function meAll(){return [...XD('moneyEco',[]),...(SEED.moneyEco||[]).map((x,i)=>({...x,id:'sm'+i,ts:T0-x.h*H,sample:true}))]}
function meLatest(){const by={};meAll().slice().sort((a,b)=>a.ts-b.ts).forEach(r=>{const k=r.sub+'|'+r.village;if(by[k])r.prev=by[k];by[k]=r});return Object.values(by)}
function meRoll(subIds){const L=meLatest().filter(r=>!subIds||subIds.includes(r.sub)),t={villages:L.length,total:0,money:0,newly:0,some:0,monthly:0,employs:0};
  L.forEach(r=>{t.total+=+r.total||0;t.money+=+r.money||0;t.newly+=+r.newly||0;ME_BANDS.forEach(([k])=>t[k]+=+(r.bands||{})[k]||0)});return t}
(function(){const s0=(SUBS[0]||{}).id,v=Object.values(VILLAGES[s0]||{}).flat().slice(0,3);SEED.moneyEco=v.map((vn,i)=>({sub:s0,village:vn,by:'LC1 Chairperson (sample)',role:'lc1',total:[112,86,140][i],money:[71,40,98][i],newly:[6,4,9][i],bands:{some:[30,22,41][i],monthly:[35,15,50][i],employs:[6,3,7][i]},h:[300,500,150][i]}))})();

// Money-economy counts far outside the usual village size also wait in the verification tray.
const _vqi2=vqItems;vqItems=function(){const out=_vqi2();meAll().forEach(r=>{const avg=SUB[r.sub]&&SUB[r.sub].hh?SUB[r.sub].hh/vqVillages(r.sub):null;
  if(avg&&r.total>avg*3)out.push({key:'me:'+r.id,kind:'money',label:'Households counted in '+r.village,value:r.total,unit:'households',reason:`More than three times the average village in ${SUB[r.sub].n} (about ${Math.round(avg)} households, census 2024)`,by:r.by,uk:r.uk||'',role:r.role,sub:r.sub,ts:r.ts,sample:!!r.sample})});return out.sort((a,b)=>b.ts-a.ts)};

// The library also lists the idea bank, with sources, and the six areas leaders watch.
const _lib2=libraryHTML;libraryHTML=function(){return _lib2()+`<div class="card"><b class="sm">Idea bank</b><p class="xs mut" style="margin:2px 0 0">Ideas leaders can draw on, each credited like a reference. They explain where thinking came from; NDP IV remains the plan every leader works under. Several come from addresses to NRM party organs: they are offered here as ideas, for every leader whatever party.</p>
  ${Object.values(IDEA_SRC).map(x=>`<div class="sm" style="margin-top:6px">• ${esc(x.t)}<div class="xs mut">${esc(x.s)}${x.u?` · <a href="${x.u}" target="_blank" rel="noopener">source</a>`:''}</div></div>`).join('')}</div>
  <div class="card sm"><b>Six areas every leader watches</b><div style="margin-top:4px">${WATCH.map(w=>esc(w[1])).join(' · ')}</div><div class="xs mut" style="margin-top:4px">Outcome checks on visits are grouped under these areas. ${esc(IDEA_SRC.watch.s)}.</div></div>`};

/* CivicTrack v18 (updated v19), shared: the NDP IV feed.
   What NDP IV plans for each area, who monitors it (the host area) and who can benefit (the catchment), and what leaders
   can do: monitor, share information, report on access, and advocate for local labour and local firms.
   Status is always shown as planned / funded / under way / done: "planned" is never a promise.
   Sources: NDP IV (NPA, March 2025), Table 3.5 High Impact Projects and Chapters 6–9; council PIAP outputs as reported in
   Local Government Quarterly Performance Reports (MoFPED budget portal, FY2026/27); PPDA reservation schemes as presented
   by the State House Local Content Unit; Force Account Policy (MoFPED). */

// Where each council sits (approximate council headquarters), used for distance
const NF_AT={mukono:[0.353,32.755],nakaseke:[0.727,32.414],mbale:[1.080,34.175],mbalecity:[1.082,34.175],bukedea:[1.317,34.050],arua:[3.020,30.911],aruacity:[3.020,30.911],
  yumbe:[3.465,31.247],kotido:[3.006,34.110],moroto:[2.530,34.660],kiruhura:[-0.208,30.839],hoima:[1.431,31.352],hoimacity:[1.432,31.352]};
function nfKm(a,b){const R=6371,r=x=>x*Math.PI/180,dLa=r(b[0]-a[0]),dLo=r(b[1]-a[1]),h=Math.sin(dLa/2)**2+Math.cos(r(a[0]))*Math.cos(r(b[0]))*Math.sin(dLo/2)**2;return Math.round(2*R*Math.asin(Math.sqrt(h)))}
const NF_NDP=['NDP IV, Table 3.5 High Impact Projects (NPA, March 2025)','https://ncs.go.ug/files/NATIONAL%20DEVELOPMENT%20PLAN%20IV.pdf'];
// Types of work projects of each kind usually bring (information to share, not a hiring list)
const NF_SKILLS={
 road:['Casual work: clearing, drainage, stone pitching','Flag persons and site security','Masons, steel fixers and carpenters','Drivers and plant operators','Supplying food, sand, stones and other local materials'],
 oil:['Casual work during construction','Certified welders, electricians and pipe fitters','Drivers','Security, cleaning and catering','Health and safety officers'],
 plant:['Quarry and loading work','Machine operators and mechanics','Electricians','Drivers','Security, cleaning and catering'],
 power:['Bush clearing along the line route','Pole and tower erection crews','Drivers','Security for materials','Land owners on the route: wayleave compensation'],
 health:['Construction work, masons and carpenters','Later: nurses, radiographers and laboratory staff','Cleaning, security and catering'],
 sport:['Construction work, masons and carpenters','Later: grounds staff, event stewards and vendors'],
 tourism:['Construction work','Hospitality: cooks, waiters, housekeeping','Tour guides and drivers','Crafts and food supplies'],
 school:['Masons, carpenters and brick makers','Supplying sand, stones and bricks','Later: teachers and support staff'],
 farm:['Pipe laying and plumbing','Pump and solar technicians','Farmer groups using the equipment']};
// How public works are bought, in plain words (PPDA Act and Regulations, 2023)
const NF_PROC=[
 ['Procurement plan','Each government body publishes the year\'s plan of what it will buy.'],
 ['Bid notice','The work is advertised: on the e-GP portal for bodies already on it, on notice boards and in national newspapers.'],
 ['Bidding and evaluation','Firms bid. A committee checks and scores the bids.'],
 ['Best Evaluated Bidder notice','The winning firm and price go on the body\'s notice board (and on e-GP) for 10 working days.'],
 ['Contract signed','After the 10 days, the contract is signed with the firm that won.'],
 ['Works start','The firm sets up a site office. Casual and skilled workers are hired by the firm, at the site office.'],
 ['Handover','The work is checked and handed over. Defects are fixed by the firm during the agreed period.']];
const NF_PROC_SRC=['PPDA (Contracts) Regulations, 2023: notice of best evaluated bidder','https://finance.go.ug/sites/default/files/2024-06/THE-PUBLIC-PROCUREMENT-AND-DISPOSAL-OF-PUBLIC-ASSETS-CONTRACTS-REGULATIONS-2023.pdf'];
// Where people can look for work and contracts themselves
const NF_WHERE=[
 ['e-GP portal (egpuganda.go.ug)','Procurement plans, bid notices, best evaluated bidder notices and contracts awarded. Firms register here to bid.','https://egpuganda.go.ug'],
 ['The procuring body\'s notice board','The district or ministry procurement unit posts bid notices and the name of the winning firm.',''],
 ['The firm\'s site office','Once works start, the firm doing the work hires there. Ask for the human resources or labour desk.',''],
 ['District Labour Officer','Advice on workers\' rights, fair pay and complaints about working conditions.',''],
 ['District Commercial Officer','Advice for local firms and groups on registering and bidding.','']];
const NF_WHERE_OIL=['Petroleum Authority of Uganda (pau.go.ug)','Oil and gas work: individuals register on the National Oil and Gas Talent Register; firms register on the National Supplier Database.','https://www.pau.go.ug'];
const NF_FIRM='The firm doing the work is named on the Best Evaluated Bidder notice and under contracts awarded on e-GP. For big projects, the implementing body announces it.';
// NDP IV High Impact Projects that touch the 13 councils. hosts = where it is built; wide = big project (catchment ~150 km)
const NF_HIP=[
 {id:'h_ref',n:'Hoima Oil Refinery',prog:'extr',kind:'oil',hosts:['hoima'],site:[1.49,31.12],wide:1,where:'Kabaale, Buseruka sub-county, Hoima District'},
 {id:'h_eacop',n:'East Africa Crude Oil Pipeline (EACOP)',prog:'extr',kind:'oil',hosts:['hoima'],site:[1.49,31.12],wide:1,where:'Starts at Kabaale in Hoima and runs through Bunyoro and central Uganda to Tanzania'},
 {id:'h_hkk',n:'Hoima – Kinyara – Kafu 220kV Transmission Line and Associated Substations',prog:'energy',kind:'power',hosts:['hoima','hoimacity'],site:[1.43,31.35],wide:1,where:'From Hoima towards Kinyara and Kafu'},
 {id:'h_stad',n:'International stadium in Hoima (one of two international stadia, with Akii-Bua)',prog:'hcd',kind:'sport',hosts:['hoimacity'],site:[1.43,31.35],where:'Hoima City'},
 {id:'h_cem',n:'Moroto Nadunget Limestone (Cement and Clinker) Plant',prog:'extr',kind:'plant',hosts:['moroto'],site:[2.55,34.70],wide:1,where:'Nadunget, Moroto'},
 {id:'h_kid',n:'Kidepo International Airport and related infrastructure',prog:'itis',kind:'tourism',hosts:[],site:[3.80,33.80],wide:1,where:'Near Kidepo Valley National Park, Kaabong (outside the 13 demo councils)',subs:['Karamoja']},
 {id:'h_onc',n:'Regional Oncology and Diagnostic Centres in Arua, Mbale and Mbarara',prog:'hcd',kind:'health',hosts:['aruacity','mbalecity'],sites:[[3.02,30.91],[1.08,34.175],[-0.607,30.654]],wide:1,where:'Arua, Mbale and Mbarara regional referral hospitals'},
 {id:'h_rrh',n:'Rehabilitation of Regional Referral Hospitals',prog:'hcd',kind:'health',hosts:['aruacity','mbalecity','hoimacity','moroto'],where:'The plan does not say which hospitals come first: ask the hospital director'},
 {id:'h_sgr',n:'Kampala – Malaba Standard Gauge Railway (Eastern Route)',prog:'itis',kind:'road',hosts:['mukono'],site:[0.35,32.75],wide:1,where:'Route from Kampala east through Mukono towards Malaba'},
 {id:'h_kje',n:'Kampala – Jinja Expressway',prog:'itis',kind:'road',hosts:['mukono'],site:[0.37,32.70],wide:1,where:'Through Mukono'},
 {id:'h_mbl',n:'132kV Mbale – Bulambuli – Kween Transmission Line and Associated Substations',prog:'energy',kind:'power',hosts:['mbale','mbalecity'],site:[1.08,34.175],where:'From Mbale towards Bulambuli and Kween'}];
// Who should know about each project (v19): the sub-region for big projects at one site, the districts along the route for
// roads, railways, lines and pipelines, and the areas a hospital serves. Catchment is decided by this list, not by distance.
// Routes checked against official sources (v19): EACOP (UNOC, PAU: 10 districts), Hoima–Kinyara–Kafu (Kabaale in Hoima, Kinyara in
// Masindi, Kafu in Nakasongola), Malaba–Kampala SGR (Ministry of Works and Transport: Tororo to Wakiso and Kampala).
const NF_AREA={
 h_ref:[['Hoima','Hoima City','Kikuube','Kakumiro','Kibaale','Kagadi','Masindi','Buliisa','Kiryandongo'],'Bunyoro sub-region','Ministry of Energy and Mineral Development, with the Uganda National Oil Company'],
 h_eacop:[['Hoima','Kikuube','Kakumiro','Kyankwanzi','Mubende','Gomba','Sembabule','Lwengo','Rakai','Kyotera'],'the 10 districts the pipeline crosses in Uganda','EACOP Ltd, under the Ministry of Energy and Mineral Development'],
 h_hkk:[['Hoima','Hoima City','Masindi','Nakasongola'],'the districts along the line route (Kabaale to Kinyara to Kafu)','Uganda Electricity Transmission Company Limited (UETCL)'],
 h_stad:[['Hoima','Hoima City','Kikuube','Kakumiro','Kibaale','Kagadi','Masindi','Buliisa','Kiryandongo'],'Bunyoro sub-region','Ministry of Education and Sports'],
 h_cem:[['Moroto','Napak','Nakapiripirit','Nabilatuk','Amudat','Kotido','Kaabong','Karenga','Abim'],'Karamoja sub-region','Ministry of Energy and Mineral Development (mineral licensing)'],
 h_kid:[['Moroto','Napak','Nakapiripirit','Nabilatuk','Amudat','Kotido','Kaabong','Karenga','Abim'],'Karamoja sub-region','Uganda Civil Aviation Authority'],
 h_onc:[['Arua','Arua City','Yumbe','Koboko','Maracha','Terego','Madi-Okollo','Nebbi','Zombo','Pakwach','Obongi','Adjumani','Moyo','Mbale','Mbale City','Bukedea','Sironko','Bulambuli','Kween','Kapchorwa','Bukwo','Manafwa','Namisindwa','Bududa','Tororo','Butaleja','Busia','Pallisa','Budaka','Kibuku','Butebo','Kiruhura','Mbarara','Mbarara City','Isingiro','Ibanda','Kazo','Ntungamo','Sheema','Bushenyi','Rwampara'],'the regions the three centres serve (West Nile, Eastern, South Western)','Ministry of Health, with the Uganda Cancer Institute'],
 h_rrh:[['Arua','Arua City','Yumbe','Koboko','Maracha','Terego','Madi-Okollo','Nebbi','Zombo','Pakwach','Obongi','Adjumani','Moyo','Mbale','Mbale City','Sironko','Bulambuli','Manafwa','Bududa',...['Hoima','Hoima City','Kikuube','Kakumiro','Kibaale','Kagadi','Masindi','Buliisa','Kiryandongo'],...['Moroto','Napak','Nakapiripirit','Nabilatuk','Amudat','Kotido','Kaabong','Karenga','Abim']],'the areas each hospital serves','Ministry of Health'],
 h_sgr:[['Tororo','Butaleja','Namutumba','Luuka','Iganga','Mayuge','Jinja','Jinja City','Buikwe','Mukono','Wakiso','Kampala'],'the districts along the railway route','Ministry of Works and Transport (Standard Gauge Railway project)'],
 h_kje:[['Kampala','Wakiso','Mukono','Buikwe','Jinja','Jinja City'],'the districts along the expressway','Ministry of Works and Transport'],
 h_mbl:[['Mbale','Mbale City','Bulambuli','Kween','Sironko'],'the districts along the line route','Uganda Electricity Transmission Company Limited (UETCL)']};
NF_HIP.forEach(h=>{const a=NF_AREA[h.id];if(a){h.area=[...new Set(a[0])];h.areaN=a[1];h.mda=h.mda||a[2]}});
// The district name each council goes by in those lists
const NF_DN={mukono:'Mukono',nakaseke:'Nakaseke',mbale:'Mbale',mbalecity:'Mbale City',bukedea:'Bukedea',arua:'Arua',aruacity:'Arua City',yumbe:'Yumbe',kotido:'Kotido',moroto:'Moroto',kiruhura:'Kiruhura',hoima:'Hoima',hoimacity:'Hoima City'};
// High Impact Projects planned everywhere, without places named: every council can check whether it is on the list
const NF_ALL=[
 {id:'a_hu',n:'New health units in 132 sub-counties, town councils and divisions',prog:'hcd',kind:'health',ask:'Is any sub-county, town council or division in your area without a health unit? Ask the District Health Officer whether it is on the list of 132.'},
 {id:'a_ps',n:'Government primary schools in 1,818 parishes',prog:'hcd',kind:'school',ask:'Is any parish in your area without a government primary school? Ask the District Education Officer whether it is on the list of 1,818.'},
 {id:'a_ss',n:'Secondary schools for sub-counties without one',prog:'hcd',kind:'school',ask:'Is any sub-county in your area without a government secondary school? Ask the District Education Officer whether it is on the list.'},
 {id:'a_irr',n:'Solar-powered irrigation systems',prog:'agro',kind:'farm',ask:'Ask the District Production Officer which sub-counties are planned, and what farmer groups must do to qualify.'},
 {id:'a_cof',n:'Coffee Value Chain Development Project',prog:'agro',kind:'farm',ask:'Where coffee is grown, ask the District Agricultural Officer what support reaches your area: seedlings, training or processing.',only:c=>/coffee/i.test(JSON.stringify((typeof AGZ!=='undefined'&&AGZ[c])||''))||['mukono','nakaseke','mbale','mbalecity','kiruhura','hoima'].includes(c)}];
// PIAP outputs every council delivers (official codes and names from council Quarterly Performance Reports)
const NF_LG=[
 ['01011004','Farmers mobilised, sensitised and trained','agro','The council trains and advises farmers through extension staff.','How many farmers in your area got training or advice this quarter?','Tell farmers when and where trainings happen, and report areas that were left out.'],
 ['01010502','On-farm water for production infrastructure established','agro','Small dams, valley tanks and irrigation on farms.','Is the water facility built and holding water? Who uses it?','Report who can and cannot reach it, and whether it is maintained.'],
 ['01020201','Harvest, post-harvest handling and storage standards developed and enforced','agro','Drying, storing and grading crops so they keep their value.','Are farmers drying produce on tarpaulins and storing it safely?','Share good drying and storage practice at village meetings.'],
 ['09020101','Road Transport infrastructure Maintained','itis','Routine maintenance of district and community roads, much of it by local road gangs.','Is the road gang working on your roads? Are drains clear?','Share how and when road gang workers are recruited, so people along the road can apply.'],
 ['09020102','Road Transport infrastructure Rehabilitated','itis','Bigger repairs and rehabilitation of district roads.','Which road is being rehabilitated, and how far has the work gone?','Ask the contractor how many local people are employed, and report it.'],
 ['12030101','Integrated community health services package rolled out in all villages','hcd','Village health teams bring basic health services to every village.','Does your village have active village health team members?','Make sure every household knows its village health team members.'],
 ['12030201','Access to malaria prevention and treatment services improved','hcd','Nets, testing and treatment for malaria.','Are malaria tests and drugs in stock at the health centre?','Report stock-outs quickly, and encourage net use.'],
 ['12010901','Lagging Public primary schools constructed, renovated, equipped with required infrastructure and staffed','hcd','Bringing the weakest public primary schools up to standard.','Which schools in your area are being improved? Is the work moving?','Report schools that are lagging but were left out.'],
 ['12030801','Climate resilient water supply facilities constructed','hcd','New and improved water points that keep working in drought and floods.','Is the new water point working? How many homes use it?','Ask for a water user committee and a mechanic for every point.'],
 ['12050101','Youth, Women, Older Persons, PWDs, indigenous ethnic minorities and refugees livelihood and empowerment','hcd','Support for groups that are often left out to earn a living.','Which groups in your area received support this year?','Tell eligible groups about the support and which office handles applications.'],
 ['12050504','Gender Based Violence (GBV) and VAC prevention and response interventions scaled up at all levels','hcd','Preventing and responding to gender-based violence and violence against children.','Do people know where to report violence?','Share where to report, and follow up cases with the probation officer.'],
 ['14010402','Community scorecard implemented','pst','Communities score the services they receive.','Has a community scorecard been done in your area this year?','Encourage people to take part, and share the results in council.'],
 ['06030303','Wetland boundaries surveyed and demarcated','nrecc','Marking wetland boundaries to protect them.','Are wetland boundaries marked in your area, and respected?','Report new encroachment early.'],
 ['10010201','Lower level Physical and detailed plans developed and implemented','urban','Physical plans for towns and trading centres.','Does your trading centre have a physical plan? Is it followed?','Share the plan before people build, so roads and markets have space.']];
const NF_LGSRC=['Council Quarterly Performance Reports, FY2026/27 (PIAP outputs), MoFPED budget portal','https://budget.finance.go.ug'];
// Opportunities and rules leaders can use when they advocate
const NF_OPP=[
 {id:'o_res15',t:'15% of public procurement is reserved for firms owned by women, youth and persons with disabilities',b:'Under the PPDA Act (section 63), public bodies reserve at least 15% of their procurement budget for enterprises at least 51% owned and controlled by women, youth or persons with disabilities, and registered in Uganda. The reservation schemes took effect on 22 March 2024.',do:'Tell women, youth and PWD-owned firms in your area about the reservation, and where reserved bids are advertised: the e-GP portal and procurement notice boards.',src:['State House Local Content Unit, on PPDA reservation schemes','https://localcontent.statehouse.go.ug/?p=1008']},
 {id:'o_works',t:'Smaller public works are reserved for Ugandan-owned firms',b:'Road works up to UGX 15 billion, and other public works up to UGX 10 billion, are reserved for national providers (fully Ugandan-owned firms). Foreign contractors on major works, such as road contracts above UGX 45 billion, must subcontract at least 30% of the contract value to national or resident providers.',do:'Tell local firms about the rule, and that subcontracts are arranged with the main contractor at its site office.',src:['State House Local Content Unit, on PPDA reservation schemes','https://localcontent.statehouse.go.ug/?p=1008']},
 {id:'o_train',t:'Big projects must take graduate trainees',b:'Projects above UGX 5 billion must attach graduate trainees, at a ratio of one trainee for every four registered engineers or architects.',do:'Tell local graduates in engineering and building about the rule. They apply themselves, to the contractor or the implementing body.',src:['State House Local Content Unit, on PPDA reservation schemes','https://localcontent.statehouse.go.ug/?p=1008']},
 {id:'o_gang',t:'Road gangs: local jobs maintaining district roads',b:'Routine manual maintenance of district and urban roads uses road gangs recruited for the work, on a principle of about one worker for every 2 km of road.',do:'Find out from the District Engineer how and when road gang workers are recruited, and share it in the villages along each road so people can apply.',src:['Force Account Policy for road maintenance (MoFPED)','https://archive.finance.go.ug/sites/default/files/Publications/9-17%20Force%20Account%20Policy.pdf']},
 {id:'o_proc',t:'How public works are bought, and where to look',b:'Every public project goes through the same stages: plan, bid notice, evaluation, best evaluated bidder notice, contract, works, handover. Each stage is public, so people can follow it and find out which firm is doing the work and where it hires.',do:'Share the stages and the places to look (below) at village and council meetings.',src:NF_PROC_SRC},
 {id:'o_skill',t:'Skills NDP IV says Uganda is short of',b:'By 2030 the plan projects a need for about 15,000 agricultural extension officers (about 8,000 now), about 19,500 trained tourism professionals (about 8,800 now) and about 960 petroleum engineers (about 417 now).',do:'Share these with schools, parents and young people choosing courses.',src:['NDP IV, Chapters 6–9 (NPA, March 2025)','https://ncs.go.ug/files/NATIONAL%20DEVELOPMENT%20PLAN%20IV.pdf']}];
const NF_LABOUR_NOTE='No law yet sets a share of unskilled jobs for local people on public works. NDP IV (March 2025) commits to fast-tracking local content legislation. Until then, leaders can advocate through the council and the MP for a share of casual work for people from the area. Jobs themselves are applied for directly: leaders share what the work is and where to apply, and people take it up themselves.';
const NF_STATUS={planned:'Planned in NDP IV',funded:'Funded this year',under:'Under way',done:'Done'};
// The catchment rule (v19): the council is named in the project's area list (sub-region, route or service area)
function nfRole(it,cid){if((it.hosts||[]).includes(cid))return {r:'host'};const dn=NF_DN[cid];if(!dn||!it.area)return {r:'none'};
  if(!it.area.includes(dn))return {r:'none'};const svc=NF_SERVE[it.id]&&Object.entries(NF_SERVE[it.id]).find(([k,L])=>L.includes(dn));
  return {r:'catch',why:svc?'In the area '+svc[0]+' serves':'In '+it.areaN}}
// Which centre or hospital serves each council (for the health projects)
const NF_SERVE={h_onc:{'the Arua centre (West Nile)':['Arua','Arua City','Yumbe'],'the Mbale centre (Eastern)':['Mbale','Mbale City','Bukedea'],'the Mbarara centre (South Western)':['Kiruhura']},
  h_rrh:{'Arua Regional Referral Hospital':['Arua','Arua City','Yumbe'],'Mbale Regional Referral Hospital':['Mbale','Mbale City'],'Hoima Regional Referral Hospital':['Hoima','Hoima City'],'Moroto Regional Referral Hospital':['Moroto','Kotido']}};
// Neighbouring districts a host council should keep informed
function nfOthers(it,cid){const dn=NF_DN[cid||CID],mine=new Set((it.hosts||[]).map(h=>NF_DN[h]));return (it.area||[]).filter(x=>x!==dn&&!mine.has(x))}
// The council's own named NDP IV projects (already in the app), shown as host items
function nfNamed(){return (typeof NDP_MUKONO!=='undefined'?NDP_MUKONO:[]).map(p=>({id:'n_'+p.id,n:p.n,prog:p.prog||'dpi',kind:/road|express|bridge/i.test(p.n)?'road':/power|solar|grid|line/i.test(p.n)?'power':/hospital|health/i.test(p.n)?'health':/school/i.test(p.n)?'school':/tour|forest|eco/i.test(p.n)?'tourism':'plant',
  hosts:[CID],where:((p.sub&&typeof SUBS!=='undefined'&&SUBS.find?((SUBS.find(s=>s.id===p.sub)||{}).n||''):'')||('In '+(typeof CNF!=='undefined'?CNF:''))),status:(()=>{const t=(p.status||'')+' '+p.n;return /\bcompleted\b|^completed|done/i.test(t)&&!/%/.test(t)?'done':/\d+% complete|funded|ongoing|under construction|delayed|under way/i.test(t)?'under':'planned'})(),mda:p.mda,cost:p.cost,period:p.period,named:1}))}
function nfFeed(cid){cid=cid||CID;const H=[],C=[];[...NF_HIP,...nfNamed()].forEach(it=>{const x=nfRole(it,cid);if(x.r==='host')H.push({...it,role:x});else if(x.r==='catch')C.push({...it,role:x})});
  const seen=new Set(),dedupe=L=>L.filter(i=>{const k=i.n.toLowerCase().replace(/[^a-z]/g,'').slice(0,18);if(seen.has(k))return false;seen.add(k);return true});
  return {host:dedupe(H),catch:dedupe(C),all:NF_ALL.filter(a=>!a.only||a.only(cid)),lg:NF_LG,opp:NF_OPP}}
function nfById(id){if(id.startsWith('lg_'))return NF_LG.find(x=>'lg_'+x[0]===id);return [...nfNamed(),...NF_HIP,...NF_ALL,...NF_OPP].find(x=>x.id===id)}

// Key items also arrive as messages: one for each project being built in the council, or one asking leaders to make the case
(function(){if(typeof SEED==='undefined'||!SEED.directives)return;const N='note',P='photo',L=[];
  NF_HIP.forEach(it=>(it.hosts||[]).forEach(cid=>{L.push({id:'nf_'+it.id+'_'+cid,councils:[cid],roles:['lc5','lc3','mp','rdc'],mode:'monitor',prog:it.prog,priority:'Medium',h:30,
    title:'NDP IV project in your area: '+it.n,short:it.n.length>40?it.n.slice(0,38)+'…':it.n,
    body:`NDP IV plans this project in your area (${it.where}). Find out its current stage and which firm is doing it, visit if work has started, and share with your people, and with neighbouring areas, what it is and where to apply.`,
    why:'Projects move faster, and local people benefit more, when leaders follow them closely.',kind:'single',nf:it.id,
    steps:[['Current stage and the firm doing the work confirmed',N],['Site visited and photographed (if work has started)',P],['Information shared with people here and in neighbouring areas',N]]})}));
  const named=nfNamed();
  if(named.length)L.push({id:'nf_named_'+CID,councils:[CID],roles:['lc5','lc3','mp','rdc'],mode:'monitor',prog:'dpi',priority:'Medium',h:32,
    title:`NDP IV names ${named.length} project${named.length>1?'s':''} for ${typeof CNF!=='undefined'?CNF:'your council'}`,short:'NDP IV Projects Named Here',
    body:'Open the NDP IV tab to see them. For each one, find out its stage, visit if work has started, and report how many local people are employed.',
    why:'A project named in the plan still needs leaders to follow it, or it can stall unnoticed.',kind:'single',
    steps:[['Stage of each named project confirmed',N],['Sites visited where work has started',P],['Local jobs reported',N]]});
  const hostless=COUNCILS.map(c=>c.id).filter(cid=>!NF_HIP.some(h=>(h.hosts||[]).includes(cid))&&!(cid===CID&&named.length));
  hostless.forEach(cid=>L.push({id:'nf_case_'+cid,councils:[cid],roles:['lc5','lc3','mp'],mode:'info',prog:'dpi',priority:'Medium',h:34,
    title:'NDP IV and your area: what is planned, and asking to be included',short:'NDP IV: Ask for Your Area',
    body:'Open the NDP IV tab to see what the plan holds for your area and nearby. Where your area needs something that is not in the plan, ask for it to be included through the planning and budget cycle, with evidence: numbers, photos and the people affected.',
    why:'Needs that are written down with evidence are the ones that reach the plan and the budget.',kind:'single',
    steps:[['NDP IV items near your area read',N],['One unmet need written up with evidence',P],['Need raised at the council budget conference',N]]}));
  SEED.directives.push(...L.filter(d=>d.councils.includes(CID)).map(d=>({...d,subs:'all',count:1,unit:'done',due:'2027-03-31',by:'Mission 86 (NDP IV)',sample:true,lib:true})))})();

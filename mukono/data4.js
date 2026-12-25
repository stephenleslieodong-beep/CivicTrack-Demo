/* =====================================================================
   CivicTrack · data layer 4: documented figures from the files provided
   (NDP IV, Tenfold Growth Strategy, Q1 FY2026/27 expenditure limits, NPA
   Certificate of Compliance FY2025/26, MoFPED Times Issue 19), revenue
   planning, MP budget follow-up, escalation, and government reference codes.
   ===================================================================== */
Object.assign(SRC,{
  ndp4p:p=>[`NDP IV (NPA), p. ${p}`,'https://www.npa.go.ug'],
  tgsp:p=>[`Tenfold Growth Strategy (MoFPED, Jun 2025), p. ${p}`,'https://www.finance.go.ug'],
  q1:['Annex 2: First Quarter FY2026/27 Expenditure Limits for Local Government Votes · MoFPED','https://www.finance.go.ug'],
  coc:['Certificate of Compliance for the Annual Budget FY2025/26, Appendix 4 · National Planning Authority','https://www.npa.go.ug'],
  times:['MOFPED Times, Issue 19 (2025)','https://www.finance.go.ug'],
  units:['Mukono District LG Administrative Units as at 16 Jan 2019 · Mukono DLG','https://mukono.go.ug']
});
const srcP=(k,p)=>{const s=SRC[k](p);return `<div class="exsrc">📄 ${esc(s[0])} · <a href="${s[1]}" target="_blank" rel="noopener">${s[1].replace('https://','')}</a></div>`};

// ---------- Government reference codes (so reports use the same language) ----------
const VOTES={district:{code:'899',n:'Mukono District'},municipal:{code:'724',n:'Mukono Municipal Council'}};
const PROG_CODE={agro:'01',extr:'02',tour:'03',psd:'04',manu:'05',nrecc:'06',itis:'07',energy:'08',digital:'09',innov:'10',urban:'11',hcd:'12',regional:'13',pst:'14',gov:'15',justice:'16',lor:'17',dpi:'18'};
const PROG_LEAD={agro:'MAAIF',extr:'MEMD',tour:'MoTWA',psd:'MoFPED',manu:'MoTIC',nrecc:'MoWE',itis:'MoWT',energy:'MEMD',digital:'MoICT&NG',innov:'STI/OP',urban:'MoLHUD',hcd:'MoES',regional:'MoLG',pst:'MoPS',gov:'OP',justice:'Judiciary',lor:'Parliament',dpi:'MoFPED'};
const PROG_LEAD_SRC='Lead votes per NDP IV programme: MOFPED Times Issue 19, p. 58. Programme numbers follow the NDP IV programme order used in CivicTrack; confirm against the official coding before any data exchange.';

// ---------- Q1 FY2026/27 expenditure limits (what the centre allowed votes to spend) ----------
const Q1LIM={fy:'FY2026/27',q:'Q1 (Jul–Sep 2026)',district:{total:18185251300,wage:12010309031,nonwage:3426099076,dev:0},municipal:{total:5956932250},
  note:'Expenditure limits set by MoFPED for the quarter. They are not the same as releases or actual spending, but show the split between wages, running costs and development.'};

// ---------- NDP IV projects that name Mukono, and other documented pipeline items ----------
const NDP_MUKONO=[
  {id:'np1',n:'Eco-Tourism and Apiary Centre at Kasuulo Local Forest Reserve, Katosi–Mpunge',sub:'mpunge',atms:'T',prog:'tour',mda:'MoTWA',cost:'UGX 8.73bn',period:'2025/26–2029/30',status:'Concept',mode:'PPP',src:['ndp4p','311']},
  {id:'np2',n:'Kame Valley drainage (11 km), Mukono Municipality',sub:'goma',atms:'',prog:'urban',mda:'MoKCC&MA (GKMA-UDP)',cost:'Not stated',period:'Under design',status:'Design',mode:'Government / World Bank',src:['coc','']},
  {id:'np5',n:'Park-and-ride facilities along the Kampala–Mukono railway line',sub:'goma',atms:'',prog:'itis',mda:'URC',cost:'Not stated',period:'Planned before AFCON 2027',status:'Not yet started',mode:'Government',src:['coc','']},
  {id:'np6',n:'Kampala–Jinja Expressway (via Mukono)',sub:'goma',atms:'',prog:'itis',mda:'Ministry of Works and Transport (PPP)',cost:'US$1.4bn (stated)',period:'NDP IV period',status:'Delayed',mode:'PPP',src:['ndp4p','158']},
  {id:'np7',n:'Kampala–Mukono road (GKMA critical transport)',sub:'central',atms:'',prog:'itis',mda:'MoWT',cost:'Not stated',period:'NDP IV period',status:'Planned',mode:'Government',src:['ndp4p','158']},
  {id:'np8',n:'Convert Namanve thermal power plant to alternative fuels',sub:'goma',atms:'S',prog:'energy',mda:'MEMD / UEGCL',cost:'Not stated',period:'NDP IV period',status:'Planned',mode:'Government',src:['ndp4p','169']}];

// ---------- How Mukono's plans and budgets align with NDP IV (NPA scores, %) ----------
const COMPLIANCE={district:[['FY2024/25',100.0,70.0,3.3,36.0],['FY2025/26',50.0,95.3,16.3,35.5],['FY2026/27',50.0,100.0,11.3,32.9]],municipal:[['FY2024/25',100.0,26.7,40.2,49.5],['FY2025/26',50.0,57.3,8.0,22.1],['FY2026/27',50.0,33.3,12.3,20.3]],
  cols:['Development plan','Resource performance','Annual work plan','Overall']};

// ---------- Budget calendar that MPs and councils can work to ----------
const BUDGET_CAL=[['15 Sep','First Budget Call Circular'],['Late Sep–early Oct','Consultations with local governments on the budget'],['31 Dec','National Budget Framework Paper to Parliament'],['15 Feb','Second Budget Call Circular'],['15 Mar','Ministerial Policy Statements to Parliament'],['1 Apr','Annual budget presented to Parliament'],['15 Jun','Budget speech'],['30 Jun','Budget Execution Circular'],['10th day of each quarter','Release of funds to MDAs and local governments']];

// ---------- Local revenue: NDP IV basis and LC3 revenue plans ----------
const LGREV={from:287.1,to:805.1,base:'FY2023/24',target:'FY2029/30',src:['ndp4p','220'],
  actions:['Diversify local revenue sources','Community tax education and campaigns','A local revenue enhancement plan','Automated local tax systems linked to other systems']};
const REV_SOURCES=[['market','Market dues'],['prop','Property rates'],['lst','Local service tax'],['lic','Trading licences'],['park','Parking and park fees'],['landing','Landing site fees'],['other','Other fees and charges']];
const REV_IDEAS=['Register every trader and stall, then reconcile collections weekly','Publish what revenue pays for, so people see the benefit','Bring new sources in: e.g. landing sites, quarries, livestock markets, tourism sites','Collect by mobile money to cut leakage','Agree targets with collectors and review monthly'];
function revPlan(D,sub){return (D.revPlans||{})[sub]||null}

// ---------- Escalation ----------
const ESC_DAYS=3; // no reply after this many days → the leader can escalate to Mission 86
const ESC_TYPES={ref:'Referral or request',req:'Information request',rep:'Report not acted on',tq:'Target question'};

// ---------- Explainers: corrected sources with page numbers, plus SPEAR and local revenue ----------
EXPLAIN.tenfold.link='MoFPED describes NDP IV as the first step in executing the 15-year Tenfold Growth Strategy. NDP IV itself names ATMS as its priorities.';
EXPLAIN.tenfold.srcP=[['tgsp','2'],['times','']];
EXPLAIN.atms.srcP=[['tgsp','35'],['ndp4p','iii (abbreviations)']];
EXPLAIN.spear={t:'SPEAR: State of the Parish Economy and Asset Register',what:'A standard yearly report on each parish\'s economy and assets, which the Tenfold Growth Strategy requires every Parish Chief to submit through the Parish Development Management Information System (PDMIS).',why:'It is meant to revive local statistics and give government a parish-by-parish picture of the economy and assets.',link:'Tenfold Growth Strategy, agro-industrial accelerator actions and policy-implementation measures.',practical:'CivicTrack\'s village surveys and asset reports collect the kind of information SPEAR needs. When a data link is agreed, leaders\' verified data could support the Parish Chief\'s report rather than duplicate it.',src:[],srcP:[['tgsp','42'],['tgsp','71']],official:true};
EXPLAIN.localrev={t:'Local revenue',what:'Money a local government raises itself: market dues, property rates, local service tax, licences and fees.',why:'Central transfers cannot fund everything. Own revenue lets councils co-finance NDP IV priorities and maintain local assets.',link:`NDP IV aims to raise local government revenue nationally from Shs${LGREV.from}bn (${LGREV.base}) to Shs${LGREV.to}bn by ${LGREV.target}, through revenue enhancement plans, tax education, new sources and automation.`,practical:'LC3s can set targets by source, track weekly collections and test new sources. CivicTrack shows the plan against what was collected.',src:[],srcP:[['ndp4p','220']],official:true};
EXPLAIN.compliance={t:'NDP IV compliance score',what:'NPA\'s score of how well a local government\'s development plan, resources and annual work plan line up with NDP IV.',why:'Low alignment means local money may not be going to NDP IV priorities.',link:'Published each year in NPA\'s Certificate of Compliance for the Annual Budget.',practical:'For Mukono District the annual work plan scored 11.3% for FY2026/27: a clear target for council and MPs to raise.',src:[],srcP:[],official:true};

// ---------- Revenue enablers: put people in a position to pay before asking for more ----------
// grp: 'sys' = collection systems · 'inc' = people's ability to pay · 'trust' = willingness to pay
const REV_ENABLERS=[
  {id:'reg',grp:'sys',n:'Register of traders, stalls and properties',d:'Count and list everyone who should pay, so targets rest on real numbers.',src:['market','prop','lic']},
  {id:'rates',grp:'sys',n:'Fair rates set by council ordinance',d:'Rates agreed, published and the same for everyone.',src:['market','prop','lic','park','landing']},
  {id:'cashless',grp:'sys',n:'Mobile-money or cashless payment',d:'Cuts leakage and saves payers a trip.',src:['market','prop','lst','lic','park','landing']},
  {id:'receipt',grp:'sys',n:'A receipt for every payment',d:'Protects payers and shows where money went.',src:['market','prop','lst','lic','park','landing','other']},
  {id:'collect',grp:'sys',n:'Trained collectors and fixed collection points',d:'Known people at known places, reconciled weekly.',src:['market','park','landing']},
  {id:'infra',grp:'inc',n:'Markets and landing sites that work',d:'Stalls, shade, water, toilets, lighting and drainage: people pay for a place that serves them.',src:['market','landing']},
  {id:'access',grp:'inc',n:'Roads and access to markets',d:'Produce and buyers can reach the market in all seasons.',src:['market','landing','lic']},
  {id:'income',grp:'inc',n:'People linked to income opportunities',d:'PDM, Emyooga, YLP and UWEP groups and local jobs, so households have money to pay.',src:['market','lst','lic','prop']},
  {id:'newsrc',grp:'inc',n:'New sources brought in',d:'e.g. quarries, livestock markets, tourism sites and landing sites not yet paying.',src:['other','landing','park']},
  {id:'educ',grp:'trust',n:'Taxpayer education',d:'Explain what each fee is for and how it is calculated.',src:['market','prop','lst','lic']},
  {id:'publish',grp:'trust',n:'Show what revenue paid for',d:'Notice boards and meetings showing collections and what they funded.',src:['market','prop','lst','lic','park','landing','other']},
  {id:'feedback',grp:'trust',n:'A way to complain and get answers',d:'A clear channel for disputes, wrong charges and requests.',src:['market','prop','lic']}];
const REV_EN_GRP={sys:'Collection systems',inc:'Ability to pay',trust:'Willingness to pay'};
const REV_EN_ST=[['Not started',0,'c-bad'],['In progress',0.5,'c-warn'],['In place',1,'c-ok']];
const REV_EN_BASIS='NDP IV lists community tax education, revenue enhancement plans, new revenue sources and automated local tax systems among its interventions to raise local revenue (Regional Development Programme).';
function revReadiness(p){if(!p||!p.en)return 0;const v=REV_ENABLERS.map(e=>REV_EN_ST.find(s=>s[0]===p.en[e.id])?.[1]||0);return Math.round(v.reduce((a,b)=>a+b,0)/REV_ENABLERS.length*100)}

// ---------- Who does what: responsibility levels by office, from official role descriptions ----------
// lead = you lead it and log what you did · support = you mobilise or coordinate and log what you did
// monitor = you watch it, report what you see and follow up · report = you report what you see · view = you can see it; another office is responsible
const RLEVEL={lead:['Lead','You lead it and log what you did','c-ok','✊🏾'],support:['Support','You mobilise or coordinate, and log what you did','c-blue','🤝'],monitor:['Monitor','You watch it, report what you see and follow up','c-warn','👁️'],report:['Report','You report what you see. Another office acts','c-warn','📷'],view:['View','You can see it. Another office is responsible','c-demo','📄']};
const RSRC={uw:['Local Governments Act, Cap. 243: sections 48–50 (functions of administrative unit councils, executive committees and chairpersons); Constitution of Uganda, Chapter 11 (Local Government)','https://ulii.org/en/akn/ug/act/1997/5/eng@2023-12-31'],cab:['The Cabinet Handbook (Cabinet Secretariat, Office of the President, 2012)','https://www.cabinetsecretariat.go.ug'],cc:['Constitutional Court, 2011: monitoring government programmes is done through committees of Parliament (Arts 90, 94)','https://old.ulii.org/ug/judgment/constitutional-court/2011/11'],demo:['CivicTrack demo assignment for OWC field work; to be confirmed with the OWC Secretariat',''],par:['Constitution of Uganda, Art. 79; Parliament Client Charter 2025/26–2029/30','https://www.parliament.go.ug']};
// areas: each links to the screen where the work happens
const RAREAS={
 dir:{n:'Priority actions sent to you',open:'tab:0'},
 rev:{n:'Local revenue: targets and collection',open:'revplan'},
 budget:{n:'Plans and budgets (district plan, budget conference, NDP IV funding)',open:'budget'},
 proj:{n:'Government projects in your area',open:'tab:4'},
 assets:{n:'Facilities built under NDP I–III',open:'assets'},
 mobil:{n:'Mobilising people for government programmes',open:'tools'},
 staff:{n:'District staff and services (schools, health units, extension)',open:'contacts'},
 laws:{n:'Bylaws, ordinances and laws',open:''}};
const RESP={
 lc1:{dir:['lead'],rev:['report','The Parish Chief collects local revenue in the parish. You can report what traders pay and what they say.','uw','p. 7'],budget:['report','Bring your village priorities to the Parish Development Committee and the budget conference (usually December).','uw','p. 22'],proj:['report','Report what you see on site. The Parish Chief is the first contact for technical matters.','uw','p. 21'],assets:['report','Report whether a facility works and who manages it.','uw','p. 21'],mobil:['support','Mobilise households for government programmes with the Parish Chief.','uw','p. 8'],staff:['report','Report absent staff or poor service. The Sub-county Chief and CAO supervise staff.','uw','pp. 3, 6'],laws:['report','Report problems that may need a bylaw to the sub-county council.','uw','p. 14']},
 lc2:{dir:['lead'],rev:['report','The Parish Chief collects and accounts for revenue in the parish. You can report what you see at markets and landing sites.','uw','p. 7'],budget:['support','Take part in parish planning (Parish Development Committee) and bring village priorities together.','uw','pp. 15, 22'],proj:['report','Report and confirm what you see on projects in the parish.','uw','p. 21'],assets:['report','Report the state of facilities in the parish.','uw','p. 21'],mobil:['support','Mobilise the parish for development programmes with the Parish Chief.','uw','p. 8'],staff:['report','Report service problems to the Sub-county Chief.','uw','p. 6'],laws:['report','Raise problems that may need a bylaw.','uw','p. 14']},
 lc3:{dir:['lead'],rev:['lead','Set the sub-county\'s revenue plan through council. The Sub-county Chief collects and accounts for revenue.','uw','pp. 6–7'],budget:['lead','The sub-county council plans and budgets, with technical support from the Sub-county Chief.','uw','pp. 7, 14'],proj:['monitor','Monitor projects for value for money; take problems to the CAO and head of department.','uw','p. 14'],assets:['monitor','Follow up facilities that are idle or broken.','uw','p. 14'],mobil:['support','Mobilise and coordinate programmes across parishes.','uw','p. 15'],staff:['monitor','The Sub-county Chief supervises sub-county staff and reports to you and the CAO.','uw','p. 6'],laws:['lead','The sub-county council makes bylaws.','uw','p. 14']},
 lc5:{dir:['lead'],rev:['monitor','Council oversees how revenue is raised and used. The CAO is accountable for public resources.','uw','pp. 3, 14'],budget:['lead','The district council plans and budgets; the CAO ensures planning is done.','uw','pp. 3, 14'],proj:['monitor','Monitor and evaluate programmes for value for money.','uw','p. 14'],assets:['monitor','Council oversees district property; the CAO keeps it safe.','uw','pp. 4, 14'],mobil:['support','Coordinate lower councils and government functions.','uw','p. 16'],staff:['monitor','The CAO supervises district staff and reports to you.','uw','p. 3'],laws:['lead','The district council makes ordinances.','uw','p. 14']},
 mp:{dir:['lead'],rev:['view','Local revenue is raised by local councils. You can see plans and progress to inform national budget debate.','uw','p. 14'],budget:['monitor','Parliament approves the budget and oversees spending, mainly through its committees. Ask when funding starts and follow up.','cc',''],proj:['monitor','Oversight of public funds is done through committees; you can raise what you see.','uw','p. 17'],assets:['monitor','Follow up idle facilities with the responsible ministry or committee.','uw','p. 17'],mobil:['support','Constituency servicing: attract support from partners and the private sector.','uw','p. 17'],staff:['view','District staff report through the CAO. You attend local council meetings as an ex-officio member.','uw','p. 17'],laws:['lead','Make laws for peace, order, development and good governance.','par','']},
 rdc:{dir:['lead'],rev:['monitor','Monitor local government programmes on behalf of central government.','uw','p. 10'],budget:['monitor','Advise the district chairperson on national matters affecting district plans.','uw','p. 10'],proj:['monitor','Coordinate government services and monitor programmes.','uw','p. 10'],assets:['monitor','Monitor government facilities in the district.','uw','p. 10'],mobil:['support','Coordinate the administration of government services.','uw','p. 10'],staff:['monitor','Monitor services; staff are supervised by the CAO.','uw','pp. 3, 10'],laws:['view','Laws are made by councils and Parliament.','uw','p. 14']},
 owc:{dir:['lead'],rev:['view','Local revenue is a local council matter.','uw','p. 14'],budget:['view','OWC manages its own inputs, not district funds.','cab','pp. 12, 24'],proj:['monitor','Verify OWC-supported projects and inputs.','demo',''],assets:['monitor','Follow up OWC-supplied equipment and facilities.','demo',''],mobil:['lead','Deliver inputs and follow up their use with farmers.','demo',''],staff:['view','District staff are supervised by the CAO; raise issues with the CAO.','uw','p. 3'],laws:['view','Policy goes through Cabinet; laws through Parliament.','cab','pp. 5, 30']},
 cimic:{dir:['lead'],rev:['view','Local revenue is a local council matter.','uw','p. 14'],budget:['view','Plans and budgets are set by councils.','uw','p. 14'],proj:['monitor','Verify projects and report what you find.','uw','p. 10'],assets:['monitor','Verify the state of facilities.','uw','p. 10'],mobil:['support','Support community mobilisation.','uw','p. 10'],staff:['view','Staff are supervised by the CAO.','uw','p. 3'],laws:['view','Laws are made by councils and Parliament.','uw','p. 14']}};
RESP.lc1.dir=RESP.lc2.dir=RESP.lc3.dir=RESP.lc5.dir=RESP.mp.dir=RESP.rdc.dir=RESP.owc.dir=RESP.cimic.dir=['lead','Act on the priority action and log each step in the message.','',''];
const respFor=(r,a)=>(RESP[r]||{})[a]||['view','','',''];

// ---------- Mukono District Local Government: approved budget FY2025/26 (Vote 899), UGX '000 ----------
const LGB={fy:'2025/26',vote:'899 Mukono District',total:180894349,
  split:[['Wages (salaries)',41149746,'var(--n-600)'],['Running costs (non-wage recurrent)',31251222,'var(--warn-ink)'],['Development (government)',103578342,'var(--ok)'],['Development (external financing)',4915039,'var(--info)']],
  bySource:[['Locally raised revenue',3500000],['Discretionary government transfers',4851282],['Conditional government transfers',61776483],['Other government transfers',105851545],['External financing',4915039]],
  big:{n:'Greater Kampala Metropolitan Area (GKMA) project',amt:99870104,items:[['Ntenjeru–Bule road, 18.5 km',64226349],['Nakayaga–Seeta–Namataba road, 11 km',10773400],['Kigombya–Seeta road, 8.8 km',8618720],['Consultancy',6487764],['Slaughter slab',5000000],['Kisakombe drainage',4063871],['Renovation of administration block',700000]]},
  atms:[['A','Production & marketing (agriculture), all',4783542,'of which development 739,553'],['A','Micro-scale irrigation',575503,''],['A','Parish Development Model (administration)',193650,'88,050 sent to 16 lower local governments for 88 parishes'],['S','Trade, industry & local development',604818,''],['T','Tourism development',10795,'running costs only; no development money'],['E','Uganda Road Fund (road maintenance)',800000,'down from 900,000 in 2024/25'],['E','District Discretionary Equalisation Development Grant (DDEG)',878094,'']],
  src:['Mukono District Local Government, Approved Budget Estimates FY2025/26 (Vote 899)','http://www.mukono.go.ug/sites/default/files/MUKONO%20DLG%20APPROVED%20BUDGET%20ESTIMATES%20FOR%20FY%2025-26.pdf']};
const ugxK=k=>k>=1e6?'UGX '+(k/1e6).toFixed(k>=1e7?1:2)+'bn':'UGX '+Math.round(k/1e3).toLocaleString()+'m';
// FY2026/27: proposed district budget (council presentation, March 2026) and the Budget Speech figure
const LGB27={total:183100000,stage:'Proposed to council, 25 March 2026; approval due before 1 July',src:['Kyaggwe TV, “Mukono unveils Sh183.1bn budget plan”, 25 Mar 2026','https://kyaggwetv.com/mukono-unveils-sh183-1bn-budget-plan-targeting-growth-and-better-services/'],
  bySource:[['Locally raised revenue',4500000],['Conditional government transfers',68650000],['Other government transfers',107050000],['External financing',2960000]],
  named:['Upgrade Ntenjeru–Bule and Kigombya–Seeta roads','Maternity ward at Kabanga HC III','300 desks for schools'],
  speech:{amt:117300000,src:['Budget Speech FY2026/27, Annex 4, as shown by Pearl Insights (independent civic data platform)','https://pearl-insights.org/district?id=mukono']},
  perf:{recv:68590000,plan:181490000,lrRecv:2180000,lrPlan:3500000,asOf:'February 2026'}};

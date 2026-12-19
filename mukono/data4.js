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
  {id:'np1',n:'Eco-Tourism and Apiary Centre at Kasuulo Local Forest Reserve, Katosi–Mpunge',sub:'mpunge',atms:'T',prog:'tour',mda:'MoTWA',cost:'UGX 8.73bn',period:'2025/26–2029/30',status:'Concept',mode:'PPP',src:['ndp4p','310']},
  {id:'np2',n:'Kame Valley drainage (11 km), Mukono Municipality',sub:'goma',atms:'',prog:'urban',mda:'MoKCC&MA (GKMA-UDP)',cost:'Not stated',period:'Under design',status:'Design',mode:'Government / World Bank',src:['coc','']},
  {id:'np3',n:'Kisakombe drainage channel, Mukono',sub:'central',atms:'',prog:'urban',mda:'MoKCC&MA (GKMA-UDP)',cost:'Not stated',period:'Under procurement',status:'Procurement',mode:'Government / World Bank',src:['coc','']},
  {id:'np4',n:'Mukono Municipal roads, lots 1 and 2 (incl. Albert Cook, Admini-link, Nasuuti–Nakabago)',sub:'central',atms:'',prog:'itis',mda:'MoKCC&MA (GKMA-UDP)',cost:'Not stated',period:'Under way',status:'About 60% complete',mode:'Government / World Bank',src:['coc','']},
  {id:'np5',n:'Park-and-ride facilities along the Kampala–Mukono railway line',sub:'goma',atms:'',prog:'itis',mda:'URC',cost:'Not stated',period:'Planned before AFCON 2027',status:'Not yet started',mode:'Government',src:['coc','']}];

// ---------- How Mukono's plans and budgets align with NDP IV (NPA scores, %) ----------
const COMPLIANCE={district:[['FY2024/25',100.0,70.0,3.3,36.0],['FY2025/26',50.0,95.3,16.3,35.5],['FY2026/27',50.0,100.0,11.3,32.9]],municipal:[['FY2024/25',100.0,26.7,40.2,49.5],['FY2025/26',50.0,57.3,8.0,22.1],['FY2026/27',50.0,33.3,12.3,20.3]],
  cols:['Development plan','Resource performance','Annual work plan','Overall']};

// ---------- Budget calendar that MPs and councils can work to ----------
const BUDGET_CAL=[['15 Sep','First Budget Call Circular'],['Late Sep–early Oct','Consultations with local governments on the budget'],['31 Dec','National Budget Framework Paper to Parliament'],['15 Feb','Second Budget Call Circular'],['15 Mar','Ministerial Policy Statements to Parliament'],['1 Apr','Annual budget presented to Parliament'],['15 Jun','Budget speech'],['30 Jun','Budget Execution Circular'],['10th day of each quarter','Release of funds to MDAs and local governments']];

// ---------- Local revenue: NDP IV basis and LC3 revenue plans ----------
const LGREV={from:287.1,to:805.1,base:'FY2023/24',target:'FY2029/30',src:['ndp4p','257'],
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
EXPLAIN.spear={t:'SPEAR: State of the Parish Economy and Asset Register',what:'A standard yearly report on each parish\'s economy and assets, which the Tenfold Growth Strategy requires every Parish Chief to submit through the Parish Development Management Information System (PDMIS).',why:'It is meant to revive local statistics and give government a parish-level picture of the economy and assets.',link:'Tenfold Growth Strategy, agro-industrial accelerator actions and policy-implementation measures.',practical:'CivicTrack\'s village surveys and asset reports collect the kind of information SPEAR needs. When a data link is agreed, leaders\' verified data could support the Parish Chief\'s report rather than duplicate it.',src:[],srcP:[['tgsp','42'],['tgsp','71']],official:true};
EXPLAIN.localrev={t:'Local revenue',what:'Money a local government raises itself: market dues, property rates, local service tax, licences and fees.',why:'Central transfers cannot fund everything. Own revenue lets councils co-finance NDP IV priorities and maintain local assets.',link:`NDP IV aims to raise local government revenue nationally from Shs${LGREV.from}bn (${LGREV.base}) to Shs${LGREV.to}bn by ${LGREV.target}, through revenue enhancement plans, tax education, new sources and automation.`,practical:'LC3s can set targets by source, track weekly collections and test new sources. CivicTrack shows the plan against what was collected.',src:[],srcP:[['ndp4p','257']],official:true};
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

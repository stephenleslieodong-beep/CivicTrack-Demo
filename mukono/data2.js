/* =====================================================================
   CivicTrack · data layer 2: leader roster & directive delivery, directive kinds,
   one directive per leadership role, asset register, connectivity & disparities,
   area rankings. Loaded after data.js by every page.
   ===================================================================== */
function h32(s){let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
const rnd=k=>h32(k)/4294967296;
const nowSim=D=>Date.now()+((D&&D.simOffset)||0)*H;

// ---------- Constituencies ----------
const CONST={};MPS.forEach(m=>{if(m.scope!=='all')m.scope.forEach(s=>CONST[s]=m.seat)});
const CONSTITUENCIES=[...new Set(Object.values(CONST))];

// ---------- Leader roster (who should receive directives) ----------
// Names are placeholders except where office holders are confirmed. Phone type and last log-in are simulated.
const ROSTER=[];
(function build(){
  const add=(role,title,name,sub,extra={})=>{const key=role+':'+(extra.place||sub||'all')+':'+ROSTER.length;const pS={lc1:.55,lc2:.72,lc3:.95}[role]??1;const smart=rnd(key+'p')<pS;
    const never=smart&&rnd(key+'n')<({lc1:.14,lc2:.08}[role]||.03);const span=['mp','lc5','rdc'].includes(role)||(sub==='all')?20:150;ROSTER.push({key,role,title,name,sub,smart,seen:smart&&!never?rnd(key+'s')*span:null,...extra})};
  MPS.forEach(m=>add('mp','Member of Parliament',m.n,'all',{seat:m.seat,scope:m.scope}));
  add('lc5','LC5 Chairperson',LC5.n,'all');add('rdc','Resident District Commissioner',RDC.n,'all');
  add('cimic','CIMIC Officer','Maj. '+ph(5),'all');['Mukono Municipality','Mukono County','Nakifuma County'].forEach((c,i)=>add('cimic','CIMIC Officer · '+c,'Capt. '+ph(20+i),'all',{county:c}));
  add('owc','OWC District Coordinator',ph(9),'all');
  SUBS.forEach((s,i)=>{add('owc','OWC Focal Officer',ph(i+11),s.id);add('lc3','LC3 Chairperson',s.chair,s.id);
    const pars=Object.keys(VILLAGES[s.id]||{});(pars.length?pars:[s.n]).forEach((p,j)=>{add('lc2','LC2 Chairperson · '+p,ph(i*7+j+2),s.id,{parish:p,place:s.id+'/'+p});
      const vs=(VILLAGES[s.id]||{})[p]||[];(vs.length?vs:[p+' village']).forEach((v,k)=>add('lc1','LC1 Chairperson · '+v,ph(i*13+j*5+k+1),s.id,{parish:p,village:v,place:s.id+'/'+p+'/'+v}))})});
})();
const ROLE_ORDER=['mp','lc5','rdc','lc3','lc2','lc1','cimic','owc'];
function leaderInScope(L,subs){if(subs==='all')return true;if(L.role==='mp')return L.scope==='all'||L.scope.some(x=>subs.includes(x));if(L.sub==='all')return L.role!=='cimic'||!L.county||SUBS.some(s=>subs.includes(s.id)&&s.co===L.county);return subs.includes(L.sub)}
function targetedLeaders(d){return ROSTER.filter(L=>d.roles.includes(L.role)&&leaderInScope(L,d.subs))}

// ---------- Directive kinds ----------
// single: one activity · finite: a fixed number of activities · scale: a share of what the leader says exists in their own area
const KINDS={single:'One activity',finite:'A set number of activities',scale:'A share of what exists in your area, by your own count'};
const DIR_TEMPLATES2={
  drip:{mode:'request',why:"Coffee is Uganda's largest export earner. Young trees lost in this dry spell mean lost harvests for the next 3–4 years.",short:'Bottle-Drip Drive for Young Coffee',title:'Dry spell: bottle-drip drive for young coffee trees',body:'Rains are delayed and young coffee trees are drying. Mobilise willing farmers to set up bottle drip on young trees (one bottle per tree, refilled 2–3 times a week). Work with town council garbage collection units to gather clean used plastic bottles and pass them to farmer groups at low cost. Tell us how many coffee farmers you have in your area and how many take part.',roles:['lc1','lc2','lc3','cimic','owc'],subs:COFFEE_BELT,atms:'A',prog:'agro',chain:'coffee',priority:'High',kind:'scale',baseLabel:'coffee farmers in your area',unit:'farmers taking part',thr:30},
  mp:{mode:'request',why:"Unspent money is growth delayed. Oversight is the MP's direct lever on NDP IV delivery.",short:'Idle Koome Funds & Slow Road Spending',title:'Raise idle Koome mini-grid funds and slow road spending in Parliament',body:'UGX 1.96bn for the Koome solar mini-grid has sat unspent, and Roads & Engineering spent only 21% of its budget last year. Raise both with the responsible ministers or committee, ask for a timeline, and report the date raised and the answer given.',roles:['mp'],subs:'all',atms:'',prog:'lor',priority:'High',kind:'single'},
  lc5:{mode:'request',why:"Assets already paid for are the cheapest base for tenfold growth. A council resolution makes care of them outlast staff transfers.",short:'Council Resolution on Idle Assets',title:'Council resolution on idle district assets',body:'Table the district asset register in council. Pass a resolution that names a custodian, a maintenance budget line and a use plan for every idle or under-used asset, so it survives staff transfers. Report the resolution number and date.',roles:['lc5'],subs:'all',atms:'',prog:'dpi',priority:'Medium',kind:'single'},
  rdc:{mode:'request',why:"Stalled investments hold back industry and jobs in Namanve and on the islands. Monitoring government programmes is the RDC's mandate.",short:'Monitoring Visits to Stalled Investments',title:'Monitoring visits: Namanve transformer, park roads, Koome mini-grid',body:'Lead monitoring visits to the three stalled investments in Mukono: the idle 132/33kV transformer at Namanve, the industrial park road works, and the Koome solar mini-grid. Report findings and who committed to act.',roles:['rdc'],subs:'all',atms:'',prog:'gov',priority:'High',kind:'finite',count:3,unit:'sites visited'},
  lc3:{mode:'request',why:"You cannot grow what you have not counted. A working store, cooler or water scheme moves farmers into the money economy.",short:'Sub-county Asset Audit',title:'Sub-county asset status audit',body:'Check every government and donor-funded asset in your sub-county (stores, water schemes, health facilities, machines). For each, record whether it is working, who manages it, and what it needs. Use the Asset Register in CivicTrack.',roles:['lc3'],subs:'all',atms:'',prog:'dpi',priority:'Medium',kind:'finite',count:4,unit:'assets checked'},
  lc2:{mode:'request',why:"A school without teachers or a health centre without drugs is a building, not a service. Parish leaders are closest to see it and raise it early.",short:'Parish Facilities: Are They Working?',title:'Parish check: are schools and health centres working?',body:'Visit the schools and health centres in your parish. Check that teachers and health workers are present and medicines are in stock. Report how many are working well, and what the others need.',roles:['lc2'],subs:'all',atms:'',prog:'hcd',priority:'Medium',kind:'scale',baseLabel:'schools and health centres in your parish',unit:'facilities working well',thr:50},
  lc1:{mode:'request',why:"Your village figures replace guesses in the district plan, and show where phones and data block access to services.",short:'Village Baseline Survey',title:'Village survey: households, farming and phone signal',body:'Complete one village survey: households, cattle, coffee, Emyooga/YLP/UWEP membership, and phone signal and data affordability in your village. This sets your village baseline.',roles:['lc1'],subs:'all',atms:'',prog:'dpi',priority:'Medium',kind:'single'},
  cimic:{mode:'directive',why:"Independent verification makes the asset register trustworthy for decisions.",short:'Verify Donor-Funded Assets',title:'Verify donor-funded assets handed to the district',body:'Confirm on the ground the status of five donor-funded or government assets in your area of responsibility. Check use, custodian and sustainability arrangements, and corroborate with the responsible civilian office.',roles:['cimic'],subs:'all',atms:'',prog:'gov',priority:'Medium',kind:'finite',count:5,unit:'assets verified'},
  owc:{mode:'directive',why:"Seedlings that die are money lost. Survival, not distribution, is the measure.",short:'Seedling Survival Check',title:'Seedling survival check after the dry spell',body:'Check how many of the coffee seedlings distributed in your area are still alive. Aim for at least 70% survival; report losses and causes (drought, pests, poor planting).',roles:['owc'],subs:'all',atms:'A',prog:'agro',chain:'coffee',priority:'High',kind:'scale',baseLabel:'seedlings distributed in your area',unit:'seedlings still alive',thr:70}
};
// replace earlier templates and sample directives with the role-based set
Object.keys(DIR_TEMPLATES).forEach(k=>delete DIR_TEMPLATES[k]);Object.assign(DIR_TEMPLATES,DIR_TEMPLATES2);
const DIR_AGE={drip:100,mp:50,lc5:40,rdc:30,lc3:70,lc2:26,lc1:130,cimic:20,owc:45};
SEED.directives=Object.entries(DIR_TEMPLATES2).map(([k,t],i)=>({id:'d'+(i+1),tpl:k,...t,due:'2027-01-31',by:'OWC Secretariat (sample)',h:DIR_AGE[k]}));
SEED.dirResp={};

// ---------- Delivery & progress simulation (single tick → double tick → started → reported) ----------
const STAGE=['Not delivered','SMS sent','Delivered','Read','Started','Reported','Target met'];
function simLeader(d,L,now){
  const el=(now-d.ts)/H,r=k=>rnd(d.id+L.key+k);
  let dl=L.smart?(L.seen==null?Infinity:(L.seen<24?r('b')*6:L.seen/4+r('c')*30)):Infinity;
  const smsAt=72,smsSent=dl>smsAt&&el>=smsAt;
  if(dl>smsAt)dl=r('d')<(L.smart?.8:.45)?smsAt+4+r('e')*60:Infinity;
  const rd=dl+.5+r('f')*16,acts=r('g')<.82,st=rd+3+r('h')*40,reps=r('i')<.8,rp=st+6+r('j')*60;
  const o={L,smsSent,deliveredAt:dl,stage:0};
  if(el>=dl)o.stage=2;else o.stage=smsSent?1:0;
  if(el>=rd&&o.stage>=2)o.stage=3;
  if(acts&&el>=st&&o.stage>=3)o.stage=4;
  if(acts&&reps&&el>=rp&&o.stage>=4){o.stage=5;const g=Math.min(1,.45+(el-rp)/96);
    if(d.kind==='scale'){const base={lc1:[30,160],lc2:[6,24],lc3:[300,1500],owc:[800,3000],cimic:[1500,5000]}[L.role]||[50,500];const est=Math.round(base[0]+r('k')*(base[1]-base[0]));
      if(d.tpl==='lc2'||/PDM/.test(d.title)){o.est=Math.round(6+r('k')*18)}else o.est=est;o.n=Math.round(o.est*Math.min(1,(.12+r('l')*.6)*g*1.4));if(o.n/o.est*100>=d.thr)o.stage=6}
    else if(d.kind==='finite'){o.n=Math.min(d.count,Math.max(1,Math.round(d.count*(.35+r('m')*.9)*g)));if(o.n>=d.count)o.stage=6}
    else{o.n=1;o.stage=6}}
  return o;
}
function liveFor(D,d){ // real responses from people using the field app
  const rs=(D.dirResp[d.id]||[]);const by={};rs.slice().sort((a,b)=>a.ts-b.ts).forEach(r=>by[r.uk]=r);
  return Object.values(by).map(r=>{let stage=r.status==='Done'?5:r.status==='In progress'?4:3;if(d.kind==='scale'&&r.est&&r.n/r.est*100>=d.thr)stage=6;if(d.kind==='finite'&&r.n>=d.count)stage=6;if(d.kind==='single'&&r.status==='Done')stage=6;return {L:{key:r.uk,role:r.role,title:r.by,name:r.by,sub:r.sub,live:true},stage,n:r.n,est:r.est,smsSent:false,live:true}});
}
function dirFunnel(D,d){const now=nowSim(D);const sim=targetedLeaders(d).map(L=>simLeader(d,L,now));const live=liveFor(D,d);const sn=(D.dirSeen||{})[d.id]||{},dv=(D.dirDel||{})[d.id]||{};const seen=[...new Set([...Object.keys(dv),...Object.keys(sn)])].filter(uk=>!live.some(x=>x.L.key===uk)).map(uk=>{const o=sn[uk]||dv[uk];return {L:{key:uk,role:uk.split(':')[0],title:o.by,sub:o.sub,live:true},stage:sn[uk]?3:2,live:true}});
  const all=[...sim,...live,...seen];const c=i=>all.filter(x=>x.stage>=i).length;
  const scale=d.kind==='scale'?{est:all.reduce((a,x)=>a+(x.est||0),0),n:all.reduce((a,x)=>a+(x.n||0),0)}:null;
  return {all,total:all.length,notDelivered:all.filter(x=>x.stage<2).length,sms:all.filter(x=>x.smsSent).length,delivered:c(2),read:c(3),started:c(4),reported:c(5),met:c(6),scale,done:all.reduce((a,x)=>a+(x.n||0),0),hours:(now-d.ts)/H}}

// ---------- Asset register (NDP I–III assets that must carry tenfold growth) ----------
const NDPS={0:'Before NDP I (pre-2010)',1:'NDP I (2010/11–2014/15)',2:'NDP II (2015/16–2019/20)',3:'NDP III (2020/21–2024/25)',4:'NDP IV (2025/26–2029/30)'};
const ASSET_STATUS=['Functional','Under-used','Idle','Broken / needs repair','Under construction','Not yet built','Not found'];
const ASSET_NEEDS=['Maintenance','Power connection','Water','Staff','Raw materials','Management committee','Market access','Distribution network','Operating funds','Security'];
const FUNDER_CAT={dp:['Development partner','var(--g2)'],cg:['Central government','var(--info)'],lg:['Local government','var(--g2)'],ppp:['Private / PPP','var(--warn-ink)']};
// Every entry is a real facility with a public source. Status is the last published position; leaders update it on the ground.
const ASSETS=[
  {id:'as1',n:'Katosi Water Treatment Plant',sub:'katosi',loc:'Katosi, Ntenjeru',type:'Water',cat:'dp',funder:'EIB, AFD, KfW and EU-ITF, with Government of Uganda',channel:'Built for and handed to NWSC (July 2021)',ndp:2,custodian:'National Water and Sewerage Corporation',model:'Water tariffs',plan:'AFD-funded network expansion to carry more of the plant\'s output to homes',status:'Under-used',needs:['Distribution network'],days:300,src:'AFD; Kampala Post (handover, 2021); allAfrica (Feb 2026): running at about 52% of 160m litres a day because of transmission and distribution limits',real:true},
  {id:'as2',n:'Namanve Thermal Power Plant (50 MW)',sub:'goma',loc:'Kiwanga, Namanve',type:'Energy',cat:'ppp',funder:'Jacobsen Elektro (Norway), under a build-own-operate-transfer deal with Government',channel:'Transferred to UEGCL (Feb 2022)',ndp:0,custodian:'Uganda Electricity Generation Company (UEGCL)',model:'Standby power, paid by Government when switched on',plan:'Kept as backup power for emergencies',status:'Under-used',needs:['Operating funds'],days:400,src:'UEGCL; The Independent: kept as a fall-back plant and rarely used; Daily Monitor: UEGCL asked for Shs41bn to operate it',real:true},
  {id:'as3',n:'132/33kV transformer, Namanve substation',sub:'goma',loc:'Namanve',type:'Energy',cat:'cg',funder:'Government of Uganda (UETCL)',channel:'Central government',ndp:3,custodian:'Uganda Electricity Transmission Company (UETCL)',model:'Central agency budget',plan:'Repair date not published',status:'Broken / needs repair',needs:['Maintenance'],days:120,src:'Auditor General report 2025 (Daily Monitor): idle for 27 months because of a winding fault',real:true},
  {id:'as4',n:'Koome solar mini-grid',sub:'koome',loc:'Koome Islands',type:'Energy',cat:'dp',funder:'UNCDF',channel:'Funds sent to the district',ndp:4,custodian:'District PPP unit',model:'Public-private partnership (planned)',plan:'Agreement under PPP review',status:'Not yet built',needs:['Operating funds'],days:30,src:'Mukono DLG Q4 FY2025/26 report: UGX 1.96bn received and carried forward',real:true},
  {id:'as5',n:'Kapeke solar-powered water pump',sub:'nama',loc:'Kapeke village, near Mbalala trading centre',type:'Water',cat:'cg',funder:'Government of Uganda',channel:'Commissioned by the State Minister for Water',ndp:3,custodian:'Water user committee (to confirm)',model:'User fees (meant to be self-sustaining)',plan:'None published',status:'Idle',needs:['Maintenance','Security'],days:200,src:'allAfrica (Oct 2024): meant to serve over 20,000 residents; idle, with solar panels reported missing',real:true},
  {id:'as6',n:'Kyetume abattoir',sub:'goma',loc:'Kyetume, near the railway inland container depot',type:'Agro-processing',cat:'lg',funder:'Government (set up in the 1960s)',channel:'Local government',ndp:0,custodian:'Mukono Municipal Council',model:'Slaughter fees',plan:'Listed by the district among upcoming GKMA-UDP projects',status:'Idle',needs:['Maintenance','Operating funds'],days:330,src:'The Independent (Jan 2026): 40 acres, operations suspended in 2008; mukono.go.ug: redevelopment in the pipeline',real:true},
  {id:'as7',n:'Katosi landing site fish shelter',sub:'katosi',loc:'Katosi landing site',type:'Fisheries',cat:'lg',funder:'Katosi Town Council',channel:'Local government',ndp:3,custodian:'Katosi Town Council',model:'Landing fees',plan:'Council looking for land for a new shelter',status:'Broken / needs repair',needs:['Maintenance'],days:500,src:'The Independent: UGX 50m shelter submerged by rising Lake Victoria',real:true},
  {id:'as8',n:'Katikolo solid waste site',sub:'central',loc:'Katikolo, Mukono Municipality',type:'Waste',cat:'lg',funder:'Mukono Municipality; designs by GGGI',channel:'Local government',ndp:3,custodian:'Mukono Municipal Council',model:'Not defined',plan:'About UGX 11bn sought to build a modern facility',status:'Under construction',needs:['Operating funds'],days:200,src:'Daily Monitor: UGX 4.5bn spent on land, still unfinished; The Independent: UGX 11bn sought',real:true},
  {id:'as9',n:'Mukono District Headquarters building',sub:'central',loc:'Mukono town',type:'Administration',cat:'cg',funder:'Government of Uganda',channel:'Central government support to the district',ndp:0,custodian:'Mukono District Local Government',model:'District budget',plan:'Completion contract awarded in 2025',status:'Under construction',needs:[],days:240,src:'Nile Post (Apr 2025): set for completion after more than 30 years',real:true},
  {id:'as10',n:'Ntenjeru–Bule road (10.5 km, Phase II)',sub:'mpatta',loc:'Mpatta and Ntenjeru-Kisoga',type:'Roads',cat:'dp',funder:'World Bank and AFD (GKMA-UDP)',channel:'Programme run by the Ministry of Kampala and the district',ndp:4,custodian:'District Engineer',model:'District road maintenance budget after handover',plan:'Maintenance plan needed before handover',status:'Under construction',needs:[],days:60,src:'Mukono DLG Q4 report: contract UGX 38.37bn, UGX 9.75bn paid; China Railway No. 5',real:true},
  {id:'as11',n:'Mukono Zonal Agricultural Research Institute (MuZARDI)',sub:'nama',loc:'Ntawo',type:'Research',cat:'cg',funder:'Government of Uganda (NARO), with project support',channel:'Central government',ndp:0,custodian:'NARO',model:'Government budget; NARO is exploring PPPs to earn income',plan:'Seed multiplication unit set up at Ntawo',status:'Functional',needs:[],days:90,src:'NARO: serves 22 districts from 100 acres at Ntawo',real:true},
  {id:'as12',n:'Namataba Technical Institute',sub:'namataba',loc:'Namataba',type:'Skills',cat:'cg',funder:'Government of Uganda (Ministry of Education)',channel:'Central government',ndp:3,custodian:'Ministry of Education and Sports',model:'Government budget and fees',plan:'—',status:'Functional',needs:[],days:200,src:'New Vision (about UGX 6.2bn)',real:true},
  {id:'as13',n:'Ntunda–Kyazabala piped water scheme',sub:'ntunda',loc:'Ntunda',type:'Water',cat:'lg',funder:'Government of Uganda (water grant)',channel:'Conditional grant to the district',ndp:3,custodian:'District Water Officer and water user committee',model:'User fees (meant to be self-sustaining)',plan:'—',status:'Functional',needs:[],days:150,src:'Mukono DLG Q4 FY2025/26 report',real:true}
];
const ASSET_PATTERN=[
  'The Auditor General found agro-processing facilities installed where raw materials were short; maize mills, milk coolers and coffee hullers stood idle.',
  'Agro-processing facilities in Omoro District lay redundant 10 years after installation.',
  'A milk cooler in Pallisa stood unused for 12 years (Daily Monitor, Apr 2026).',
  'A fish-handling plant in Nakasongola was handed to the district after the contractor’s liability period had expired.',
  'The OWC Chief Coordinator ordered the Ministry of Local Government to operationalise hundreds of idle agro-processing facilities.'
];
const ASSET_PATTERN_SRC='Auditor General value-for-money audit (2010–2023, via allAfrica); Daily Monitor';
function assetUpdates(D,id){return [...((D.assetUpd||{})[id]||[])].sort((a,b)=>b.ts-a.ts)}
function assetView(D,a){const u=assetUpdates(D,a.id);const lastDays=u.length?(Date.now()-u[0].ts)/864e5:a.days;const status=u[0]?.status||a.status;
  const agree=new Set(u.filter(x=>x.status===status).map(x=>x.role)).size,dis=u.some(x=>x.status!==status);
  const conf=dis?['Disputed','c-bad',1]:agree>=3?['Strong','c-ok',3]:agree===2?['Corroborated','c-blue',2]:agree===1?['Reported','c-warn',1]:a.real?['Public record','c-blue',2]:['Not yet confirmed','c-warn',0];
  return {...a,status,needs:u[0]?.needs||a.needs,lastDays,due:lastDays>90,conf,updates:u}}

// ---------- Connectivity & disparities ----------
const CONNECT_NAT=[
  ['43%','of people aged 10+ own a mobile phone','UBOS Census 2024'],
  ['9%','used the internet in the past year (urban 17%, rural 4%)','UBOS Census 2024'],
  ['96%','of the population lives within 4G coverage','GSMA (2025)'],
  ['74%','of people within coverage have never gone online','GSMA (2025)'],
  ['26.7m vs 18.2m','feature phones vs smartphones in use','UCC Annual Report 2024'],
  ['3.94%','of average income needed for a basic 3G data bundle','Internet Society Pulse']
];
const REGIONS=[ // sub-region · poverty (UNHS 2023/24) · households in subsistence economy (Census 2024) · phone ownership · internet use (Census 2024)
  ['Kampala',1.1,null,null,null],['Buganda (incl. Mukono)',null,null,59,19],['Karamoja',74.2,71,20,3],['West Nile',null,52.8,null,null],['Acholi',null,50.2,null,null],['Bukedi',29.9,49.8,null,null],['Teso',29.8,47.9,null,null],['Uganda',16.1,33,43,9]
];
const REGIONS_SRC='Poverty: UNHS 2023/24 (UBOS). Subsistence economy, phone ownership, internet use: Census 2024 (UBOS). Blank = not yet loaded.';
function villageConnect(D){ // live village checks override simulated ones
  const live={};(D.reports||[]).filter(r=>r.k==='connect').forEach(r=>live[r.sub+'/'+(r.village||'').trim().toLowerCase()]=r);
  return ROSTER.filter(L=>L.role==='lc1').map(L=>{const k=L.sub+'/'+L.village.toLowerCase(),lv=live[k];if(lv)return {...lv.cn,sub:L.sub,village:L.village,live:true};
    const isl=['koome','mpunge','mpatta'].includes(L.sub)?.35:0,r=rnd(L.key+'net'),urb=/Division|TC/.test(subName(L.sub))?1:0,sb=rnd(L.sub+'sb');const sig=r<.01+isl*.3?'None':r<.05+isl?'2G only':r<.25+isl?'3G':'4G';
    return {sub:L.sub,village:L.village,signal:sig,afford:Math.round((14+sb*25+urb*12+rnd(L.key+'af')*25)*(isl?0.75:1)),smart:Math.round((18+urb*14+rnd(L.key+'sm')*30)*(isl?0.75:1))}})}
function subConnect(D){const vc=villageConnect(D);return SUBS.map(s=>{const v=vc.filter(x=>x.sub===s.id),ls=ROSTER.filter(L=>L.sub===s.id&&['lc1','lc2','lc3'].includes(L.role));
  return {s,villages:v.length,weak:v.filter(x=>['None','2G only'].includes(x.signal)).length,afford:v.length?Math.round(v.reduce((a,x)=>a+x.afford,0)/v.length):0,smart:v.length?Math.round(v.reduce((a,x)=>a+x.smart,0)/v.length):0,leadersNoSmart:ls.filter(L=>!L.smart).length,leaders:ls.length}})}

// ---------- Area rankings ----------
const SCORE_W={act:40,dir:30,ver:15,eng:15};
const SCORE_TXT=[['act','NDP IV actions','Actions linked to an NDP IV / ATMS goal, and results achieved against what was expected'],['dir','Priority actions','Delivery, response and completion of priority actions, against each one\'s target'],['ver','Accuracy','Share of reports verified by a second source, minus disputed figures'],['eng','Engagement','Leaders active in the last 7 days, village surveys and check-ins']];
function areaScore(D,leaders,subs,key){
  const dirs=allDirectives(D);let dq=[],n=0;
  dirs.forEach(d=>{const t=targetedLeaders(d).filter(L=>leaders.includes(L));if(!t.length)return;const now=nowSim(D);const sm=t.map(L=>simLeader(d,L,now));const f=i=>sm.filter(x=>x.stage>=i).length/sm.length;dq.push(100*(.25*f(2)+.2*f(3)+.25*f(5)+.3*f(6)));n+=t.length});
  const dir=dq.length?dq.reduce((a,b)=>a+b,0)/dq.length:50;
  const acts=allActions(D).filter(a=>subs.includes(a.sub)),res=acts.filter(a=>(D.followups[a.id]||a.res));
  const act=Math.min(100,52+rnd(key+'act')*30+acts.length*4+res.length*4);
  const reps=allReports(D).filter(r=>subs.includes(r.sub)),verified=reps.filter(r=>D.verif[r.id]==='ok').length,flag=reps.filter(r=>D.verif[r.id]==='flag').length;
  const ver=Math.max(0,Math.min(100,58+rnd(key+'ver')*30+verified*5-flag*6));
  const eng=leaders.length?100*leaders.filter(L=>L.seen!=null&&L.seen<168).length/leaders.length:0;
  const total=(act*SCORE_W.act+dir*SCORE_W.dir+ver*SCORE_W.ver+eng*SCORE_W.eng)/100;
  return {act:Math.round(act),dir:Math.round(dir),ver:Math.round(ver),eng:Math.round(eng),total:Math.round(total)}}
function rankAreas(D,level){
  let units=[];
  if(level==='sub')units=SUBS.map(s=>({name:s.n,sub:s.co,subs:[s.id],leaders:ROSTER.filter(L=>L.sub===s.id)}));
  if(level==='parish')units=ROSTER.filter(L=>L.role==='lc2').map(P=>({name:P.parish,sub:subName(P.sub),subs:[P.sub],leaders:ROSTER.filter(L=>L.sub===P.sub&&L.parish===P.parish)}));
  if(level==='const')units=CONSTITUENCIES.map(c=>{const subs=Object.keys(CONST).filter(s=>CONST[s]===c);return {name:c,sub:MPS.find(m=>m.seat===c)?.n||'',subs,leaders:ROSTER.filter(L=>subs.includes(L.sub)||(L.role==='mp'&&L.seat===c))}});
  if(level==='district'){const subs=SUBS.map(s=>s.id);units=[{name:'Mukono',sub:'Central region · live',subs,leaders:ROSTER}]}
  return units.map(u=>({...u,score:areaScore(D,u.leaders,u.subs,level+u.name)})).sort((a,b)=>b.score.total-a.score.total);
}

// ---------- Request types, results ladder, role orientation ----------
const MODES={request:['Priority action','c-blue','A shared priority each office takes forward within its own mandate'],directive:['Formal instruction','c-bad','Only where a reporting line exists (OWC, CIMIC)'],commitment:['Agreed commitment','c-ok','Something offices agreed to do together']};
const LEVELS=['Activity done','Output delivered','Outcome seen'];
const LEVEL_TXT='Activity: a meeting held. Output: farmers trained, drip kits set up. Outcome: trees survived, yields or incomes rose.';
const ALERT_WHY={a1:"Roads link farms to markets. Paid money should show as kilometres built and local jobs.",a2:"Stored coffee sells at a better price. An idle store means farmers sell wet coffee cheaply.",a3:"Power on the islands enables cold storage for fish and small factories."};
const ROLE_GUIDE={
 mp:{can:['Raise stalled or under-spent projects with ministers and in committee','Mobilise your constituency behind one ATMS value chain','Follow up commitments made in Parliament'],with:['LC5 and district council','RDC','Line ministries'],report:['Questions raised and answers received','Commitments secured']},
 lc5:{can:['Put NDP IV priorities and idle assets before council','Guide the district budget towards production','Hold departments to their quarterly results'],with:['CAO and heads of department','MPs','LC3s'],report:['Council resolutions','Budget changes','Departmental follow-ups']},
 rdc:{can:['Monitor government programmes and stalled investments','Convene security and coordination meetings','Flag misuse of public money'],with:['CAO','CIMIC','OWC','Police'],report:['Monitoring findings','Who committed to act']},
 lc3:{can:['Check sub-county assets and projects','Mobilise farmers, markets and groups','Track revenue and services in your area'],with:['Sub-county chief','Extension officers','LC2s'],report:['Asset status','Revenue confirmations','Actions with results']},
 lc2:{can:['Check schools, health centres and roads in the parish','Mobilise village leaders for drives','Confirm parish revenue and attendance'],with:['Parish chief','LC1s','Extension worker'],report:['Facilities checked','Farmers reached','Issues needing help']},
 lc1:{can:['Mobilise households for one drive at a time','Count what your village has','Report problems with photos'],with:['LC2','Parish chief','Extension worker'],report:['Village survey','Households taking part','Phone signal check']},
 cimic:{can:['Verify assets and projects on the ground','Support mobilisation and security','Corroborate civilian reports'],with:['RDC','OWC','District officers'],report:['Verified status','Discrepancies found']},
 owc:{can:['Distribute and follow up inputs','Check seedling survival and farmer adoption','Link farmers to markets'],with:['District Production Officer','LC3s','Farmer groups'],report:['Inputs delivered','Survival and adoption','Farmers linked to buyers']}};

// ---------- The back end's name and who may use it ----------
const HUB='Mission 86',HUB_TAG='Carrying forward the historic mission of socio-economic transformation, household by household';
const HUB_ABOUT='Mission 86 serves the historic mission of the NRM: socio-economic transformation, household by household, and the Ten-Point Programme\'s call for an independent, integrated and self-sustaining national economy. Of the NRM\'s four principles (patriotism, pan-Africanism, socio-economic transformation and democracy), transformation is the work still unfinished. Musevenomics, compiled by Operation Wealth Creation, sets this out as a practical method: plan before budgeting, create wealth in every household and move families into the money economy. Mission 86 brings together the national oversight level and OWC\'s leadership, working with OWC staff, CIMIC and RDCs on the ground, so that NDP IV, the Tenfold Growth Strategy and the ATMS engines reach every parish. It does not approve or route every request: leaders deal directly with the people and offices they need.';
const HUB_SRC=[['Musevenomics (compiled by Operation Wealth Creation, launched October 2020)','https://www.musevenomics.net'],['NRM Ten-Point Programme (1984)','https://www.nrm.ug'],['Fourth National Development Plan (NDP IV), 2025/26–2029/30','https://www.npa.go.ug']];
const HUB_ROLES=[
 {id:'owcl',ic:'⭐',n:'OWC Leadership',d:'Operation Wealth Creation secretariat · all districts',scope:'national',title:'OWC Secretariat'},
 {id:'owcr',ic:'🧭',n:'OWC Regional Coordinator',d:'Districts in your region',scope:'region',title:'OWC Regional Coordinator · Central'},
 {id:'owca',ic:'📊',n:'OWC Analyst',d:'Data, reports and verification · all districts',scope:'national',title:'OWC Analyst'},
 {id:'spec',ic:'🧑🏾‍🔧',n:'Technical Specialist',d:'Agriculture, engineering or finance · partner or contract staff · assigned districts',scope:'district',title:'Technical Specialist (contract)'},
 {id:'rdc',ic:'🛡️',n:'Resident District Commissioner',d:'Your district only',scope:'district',title:'RDC · Mukono'}];
// ---------- Suggested priority actions for engines with nothing running ----------
Object.assign(DIR_TEMPLATES,{
  tour:{mode:'request',why:'Visitors spend money on transport, food and crafts. Ssezibwa Falls can earn far more if people can find it, reach it and enjoy it safely.',short:'Ssezibwa Falls: Visitor Count and Clean-up',title:'Tourism: count visitors and clean up Ssezibwa Falls',body:'Organise a community clean-up at Ssezibwa Falls with the site managers. For four weekends, count visitors and note what they spent money on. Report the counts and what is missing (signs, toilets, parking, guides).',roles:['lc3','lc2','lc1','cimic'],subs:['nakisunga'],atms:'T',prog:'tour',priority:'Medium',kind:'finite',count:4,unit:'weekends of visitor counts'},
  mine:{mode:'request',why:'Stone, sand and clay are Mukono\'s minerals today. Registered quarries pay royalties and give safer jobs to local youth.',short:'Quarries and Sand Mining: Register and Count Jobs',title:'Minerals: list quarries and sand mines, and count local jobs',body:'List every stone quarry, sand mine and brick-making site in your area: who runs it, whether it is licensed, and how many local people work there. Report safety or environmental problems with photos.',roles:['lc3','lc2','cimic'],subs:'all',atms:'M',prog:'extr',priority:'Medium',kind:'finite',count:3,unit:'sites listed'},
  innov:{mode:'request',why:'Local inventors already solve local problems. Found and supported, their ideas can spread across the district.',short:'Find Two Local Innovators',title:'Science and technology: find two local innovators per parish',body:'Find people in your parish who solve problems in new ways: a better drier, a cheaper feed, a phone-based service. Record two in the Innovation Register, with their agreement.',roles:['lc2','lc1','owc'],subs:'all',atms:'S',prog:'innov',priority:'Medium',kind:'finite',count:2,unit:'innovations recorded'}});
const ENGINE_TPL={A:'drip',T:'tour',M:'mine',S:'innov'};
// ---------- Opportunities leaders can point people to ----------
const OPPS=[
 {id:'pdm',n:'Parish Development Model (PDM)',ic:'🏘️',who:'Households in the subsistence economy; 30% of each parish fund is meant for youth',get:'Money from the Parish Revolving Fund for an enterprise, through the PDM SACCO',where:'Parish Chief and the PDM SACCO in your parish',prep:'Join or form a PDM enterprise group; agree on one enterprise; register with the Parish Chief',src:'MoICT&NG; State House (Aug 2026)'},
 {id:'emy',n:'Emyooga',ic:'🛠️',who:'People in the 18 trade categories, e.g. carpenters, hairdressers, metal fabricators, boda riders',get:'Loans through your constituency Emyooga SACCO',where:'District Commercial Officer; Emyooga SACCO leaders',prep:'Join the SACCO for your trade in your constituency',src:'NRM / State House'},
 {id:'ylp',n:'Youth Livelihood Programme (YLP)',ic:'🧑🏾‍🤝‍🧑🏾',who:'Youth groups aged 18–30',get:'Interest-free revolving funds for group projects',where:'Sub-county Community Development Officer',prep:'Form a group of 10–15 youths with a written project plan',src:'MGLSD; Uganda Mirror (Jun 2026)'},
 {id:'uwep',n:'Uganda Women Entrepreneurship Programme (UWEP)',ic:'👩🏾‍💼',who:'Women\'s groups',get:'Interest-free revolving funds for group enterprises',where:'Sub-county Community Development Officer',prep:'Form a women\'s group with an enterprise plan',src:'MGLSD'},
 {id:'grow',n:'GROW project (women-owned businesses)',ic:'📈',who:'Women who own businesses',get:'Affordable loans through participating banks',where:'Participating banks; District Commercial Officer',prep:'A running business with basic records',src:'Uganda Mirror (Jun 2026): Shs133bn lent to over 6,500 women-owned businesses'},
 {id:'skill',n:'Skills training at Namataba Technical Institute',ic:'🎓',who:'Youth who want a trade',get:'Technical and vocational training',where:'Namataba Technical Institute',prep:'Contact the institute for courses and intake dates',src:'MoES'},
 {id:'muz',n:'MuZARDI farmer support (Ntawo)',ic:'🌱',who:'Farmers and farmer groups',get:'Improved seed, farm clinics and advice',where:'Mukono ZARDI, Ntawo',prep:'Go as a group; bring your crop or livestock questions',src:'NARO'},
 {id:'jobs',n:'Local jobs on projects and in factories',ic:'👷🏾',who:'Local job seekers',get:'Casual and skilled work on roads (e.g. Ntenjeru–Bule) and in Namanve factories',where:'Recommend workers through CivicTrack; contractor\'s site engineer',prep:'A list of willing workers who agree to be put forward',src:'Mukono DLG; UIA'}];
// ---------- Target Check: three questions sent to leaders ----------
const TQ_QS=[['Is this target realistic for your area?',['Realistic','Too high','Too low','Not sure']],['Compared with the starting figure, how are things on the ground now?',['Better','About the same','Worse','Don\'t know']],['What would help most to reach it?',['Inputs','Markets','Extension advice','Money / credit','Roads or power']]];

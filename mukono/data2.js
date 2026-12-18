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
const KINDS={single:'One activity',finite:'A fixed number of activities',scale:'A share of what exists in your area (by your own count)'};
const DIR_TEMPLATES2={
  drip:{short:'Bottle-Drip Drive for Young Coffee',title:'Dry spell: bottle-drip drive for young coffee trees',body:'Rains are delayed and young coffee trees are drying. Mobilise willing farmers to set up bottle drip on young trees (one bottle per tree, refilled 2–3 times a week). Work with town council garbage collection units to gather clean used plastic bottles and pass them to farmer groups at low cost. Tell us how many coffee farmers you have in your area and how many take part.',roles:['lc1','lc2','lc3','cimic','owc'],subs:COFFEE_BELT,atms:'A',prog:'agro',chain:'coffee',priority:'High',kind:'scale',baseLabel:'coffee farmers in your area',unit:'farmers taking part',thr:30},
  mp:{short:'Idle Koome Funds & Slow Road Spending',title:'Raise idle Koome mini-grid funds and slow road spending in Parliament',body:'UGX 1.96bn for the Koome solar mini-grid has sat unspent, and Roads & Engineering spent only 21% of its budget last year. Raise both with the responsible ministers or committee, ask for a timeline, and report the date raised and the answer given.',roles:['mp'],subs:'all',atms:'',prog:'lor',priority:'High',kind:'single'},
  lc5:{short:'Council Resolution on Idle Assets',title:'Council resolution on idle district assets',body:'Table the district asset register in council. Pass a resolution that names a custodian, a maintenance budget line and a use plan for every idle or under-used asset, so it survives staff transfers. Report the resolution number and date.',roles:['lc5'],subs:'all',atms:'',prog:'dpi',priority:'Medium',kind:'single'},
  rdc:{short:'Monitoring Visits to Stalled Investments',title:'Monitoring visits: Namanve transformer, park roads, Koome mini-grid',body:'Lead monitoring visits to the three stalled investments in Mukono: the idle 132/33kV transformer at Namanve, the industrial park road works, and the Koome solar mini-grid. Report findings and who committed to act.',roles:['rdc'],subs:'all',atms:'M',prog:'gov',priority:'High',kind:'finite',count:3,unit:'sites visited'},
  lc3:{short:'Sub-county Asset Audit',title:'Sub-county asset status audit',body:'Check every government and donor-funded asset in your sub-county (stores, water schemes, health facilities, machines). For each, record whether it is working, who manages it, and what it needs. Use the Asset Register in CivicTrack.',roles:['lc3'],subs:'all',atms:'',prog:'dpi',priority:'Medium',kind:'finite',count:4,unit:'assets checked'},
  lc2:{short:'PDM Enterprises: Are They Running?',title:'PDM groups: are enterprises running?',body:'Visit the PDM enterprise groups in your parish. Count how many groups have a running enterprise (not just money received). Aim for at least half to be active, and report the rest with what they need.',roles:['lc2'],subs:'all',atms:'A',prog:'psd',priority:'Medium',kind:'scale',baseLabel:'PDM groups in your parish',unit:'groups with a running enterprise',thr:50},
  lc1:{short:'Village Baseline Survey',title:'Village survey: households, farming and phone signal',body:'Complete one village survey: households, cattle, coffee, PDM/Emyooga/YLP/UWEP membership, and phone signal and data affordability in your village. This sets your village baseline.',roles:['lc1'],subs:'all',atms:'',prog:'dpi',priority:'Medium',kind:'single'},
  cimic:{short:'Verify Donor-Funded Assets',title:'Verify donor-funded assets handed to the district',body:'Confirm on the ground the status of five donor-funded or government assets in your area of responsibility. Check use, custodian and sustainability arrangements, and corroborate with the responsible civilian office.',roles:['cimic'],subs:'all',atms:'',prog:'gov',priority:'Medium',kind:'finite',count:5,unit:'assets verified'},
  owc:{short:'Seedling Survival Check',title:'Seedling survival check after the dry spell',body:'Check how many of the coffee seedlings distributed in your area are still alive. Aim for at least 70% survival; report losses and causes (drought, pests, poor planting).',roles:['owc'],subs:'all',atms:'A',prog:'agro',chain:'coffee',priority:'High',kind:'scale',baseLabel:'seedlings distributed in your area',unit:'seedlings still alive',thr:70}
};
// replace earlier templates and sample directives with the role-based set
Object.keys(DIR_TEMPLATES).forEach(k=>delete DIR_TEMPLATES[k]);Object.assign(DIR_TEMPLATES,DIR_TEMPLATES2);
const DIR_AGE={drip:100,mp:50,lc5:40,rdc:30,lc3:70,lc2:26,lc1:130,cimic:20,owc:45};
SEED.directives=Object.entries(DIR_TEMPLATES2).map(([k,t],i)=>({id:'d'+(i+1),tpl:k,...t,due:'2027-01-31',by:'Command Centre (sample)',h:DIR_AGE[k]}));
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
const NDPS={1:'NDP I (2010/11–2014/15)',2:'NDP II (2015/16–2019/20)',3:'NDP III (2020/21–2024/25)',4:'NDP IV (2025/26–2029/30)'};
const ASSET_STATUS=['Functional','Under-used','Idle','Broken / needs repair','Not yet built','Not found'];
const ASSET_NEEDS=['Maintenance','Power connection','Water','Staff','Raw materials','Management committee','Market access','Operating funds'];
const ASSETS=[
  {id:'as1',n:'132/33kV transformer, Namanve substation',sub:'goma',type:'Energy',funder:'Government (UETCL)',channel:'Central government',ndp:3,custodian:'UETCL',model:'Central ministry / agency',status:'Broken / needs repair',needs:['Maintenance'],days:120,src:'Auditor General report 2025 (Daily Monitor): idle for 27 months due to an inter-turn fault',real:true},
  {id:'as2',n:'Koome solar mini-grid',sub:'koome',type:'Energy',funder:'UNCDF',channel:'Donor funds to the district',ndp:4,custodian:'District PPP unit',model:'Public-private partnership (planned)',status:'Not yet built',needs:['Operating funds'],days:30,src:'Mukono DLG Q4 FY2025/26 report: UGX 1.96bn received, carried forward',real:true},
  {id:'as3',n:'Katoogo HC IV operating theatre',sub:'nama',type:'Health',funder:'Government',channel:'Conditional transfer',ndp:3,custodian:'District Health Officer',model:'District budget (wage & non-wage)',status:'Under-used',needs:['Staff'],days:20,src:'Mukono DLG report; field report: no anaesthetist yet',real:true},
  {id:'as4',n:'Namataba Technical Institute',sub:'namataba',type:'Skills',funder:'Government (MoES)',channel:'Central government',ndp:3,custodian:'Ministry of Education & Sports',model:'Central ministry',status:'Functional',needs:[],days:200,src:'New Vision (about Shs6.2bn)',real:true},
  {id:'as5',n:'Ntunda–Kyazabala piped water scheme',sub:'ntunda',type:'Water',funder:'Government',channel:'Conditional transfer',ndp:3,custodian:'District Water Officer / water user committee',model:'User fees (meant to be self-sustaining)',status:'Functional',needs:[],days:150,src:'Mukono DLG Q4 FY2025/26 report',real:true},
  {id:'as6',n:'Boreholes, Nagojje & Mpatta (3 new, 18 rehabilitated)',sub:'nagojje',type:'Water',funder:'Government',channel:'Conditional transfer',ndp:3,custodian:'Water user committees',model:'User fees for repairs',status:'Functional',needs:[],days:100,src:'Mukono DLG Q4 FY2025/26 report',real:true},
  {id:'as7',n:'Government produce store',sub:'nagojje',type:'Post-harvest',funder:'Development partner',channel:'Handed over to the district',ndp:2,custodian:'District Production Officer',model:'Not defined',status:'Idle',needs:['Management committee','Market access'],days:9,src:'Sample record',real:false},
  {id:'as8',n:'Milk cooling centre',sub:'ntunda',type:'Dairy',funder:'Development partner via a national programme',channel:'Handed over to the district',ndp:2,custodian:'District Veterinary Officer',model:'Farmer cooperative (meant to be self-sustaining)',status:'Idle',needs:['Power connection','Raw materials','Management committee'],days:400,src:'Sample record (pattern found nationwide by the Auditor General)',real:false},
  {id:'as9',n:'Maize mill and coffee huller',sub:'kasawo',type:'Agro-processing',funder:'Development partner via a national programme',channel:'Handed over to the district',ndp:1,custodian:'Sub-county production office',model:'Farmer group (meant to be self-sustaining)',status:'Under-used',needs:['Raw materials','Maintenance'],days:260,src:'Sample record (pattern found nationwide by the Auditor General)',real:false},
  {id:'as10',n:'Katosi fish landing site facilities',sub:'katosi',type:'Fisheries',funder:'Government (MAAIF)',channel:'Central government',ndp:2,custodian:'District Fisheries Officer',model:'Landing fees',status:'Under-used',needs:['Maintenance','Water'],days:60,src:'Sample record',real:false}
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
const SCORE_TXT=[['act','NDP IV actions','Actions linked to an NDP IV / ATMS goal, and results achieved against what was expected'],['dir','Directive implementation','Delivery, response and completion of Command Centre directives, against each directive\'s target'],['ver','Accuracy','Share of reports verified by a second source, minus disputed figures'],['eng','Engagement','Leaders active in the last 7 days, village surveys and check-ins']];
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

/* =====================================================================
   CivicTrack · councils: the place register for the multi-council demo.
   Nation → 4 regions → subregions → 13 councils (10 districts + 3 cities).
   Loaded right after data.js on every page. Mukono keeps its own data;
   any other council's file is loaded here and swapped into the same
   structures, so every screen works unchanged.
   ===================================================================== */
const COUNCILS=[{"id":"mukono","n":"Mukono District","short":"Mukono","type":"district","region":"Central","sub":"Buganda","pop":929224,"hh":273966,"vote":"899","zone":"lv","counts":{"subs":18,"parishes":100,"villages":608},"live":true,"money":{"fy":"FY2025/26","total":180894349,"lrr":3500000,"url":"http://www.mukono.go.ug/sites/default/files/MUKONO%20DLG%20APPROVED%20BUDGET%20ESTIMATES%20FOR%20FY%2025-26.pdf","note":"FY2026/27: UGX 183.1bn proposed to council (Mar 2026)"},"scenario":"Bottle drip and harvest-to-store for coffee","invest":[]},{"id":"nakaseke","n":"Nakaseke District","short":"Nakaseke","type":"district","region":"Central","sub":"Buganda","pop":251398,"hh":67563,"vote":"902","zone":"cattle","counts":{"subs":15,"parishes":46,"villages":474},"money":{"fy":"FY2026/27","total":61652550,"lrr":3307714,"url":"https://budget.finance.go.ug/sites/default/files/Indivisual%20LG%20Budgets/Nakaseke%20District_20.pdf","note":""},"money_note":"","scenario":"Dry-Season Water for Livestock","invest":[{"n":"Individual valley tanks for livestock (MAAIF)","status":"Completed","work":"Not yet reported","url":"https://agriculture.go.ug/wp-content/uploads/2025/07/MPS-FY-2025-2026-FINAL.pdf"}],"refugee":false},{"id":"mbale","n":"Mbale District","short":"Mbale","type":"district","region":"Eastern","sub":"Bugisu","pop":290356,"hh":58522,"vote":"891","zone":"elgon","counts":{"subs":17,"parishes":52,"villages":661},"money":{"fy":"FY2025/26","total":58359274,"lrr":1135106,"url":"https://budget.finance.go.ug/sites/default/files/Indivisual%20LG%20Budgets/Mbale%20District_13.pdf","note":"The FY2026/27 approved estimates were not found online; FY2025/26 is shown."},"money_note":"","scenario":"Coffee Quality and Feeder Roads","invest":[],"refugee":false},{"id":"mbalecity","n":"Mbale City","short":"Mbale City","type":"city","region":"Eastern","sub":"Bugisu","pop":290414,"hh":74291,"vote":"608","zone":"elgon","counts":{"subs":2,"parishes":36,"villages":418},"money":{"fy":"FY2026/27","total":62401706,"lrr":6547307,"url":"https://budget.finance.go.ug/sites/default/files/Indivisual%20LG%20Budgets/Mbale%20City_20.pdf","note":""},"money_note":"","scenario":"Market Revenue and Trader Register","invest":[],"refugee":false},{"id":"bukedea","n":"Bukedea District","short":"Bukedea","type":"district","region":"Eastern","sub":"Teso","pop":282864,"hh":55960,"vote":"817","zone":"east","counts":{"subs":16,"parishes":65,"villages":353},"money":{"fy":"FY2026/27","total":53508193,"lrr":945000,"url":"https://budget.finance.go.ug/sites/default/files/Indivisual%20LG%20Budgets/Bukedea%20District_20.pdf","note":""},"money_note":"","scenario":"Acomai Irrigation: Who Is Using It?","invest":[{"n":"Acomai irrigation scheme (2,200 ha), Kamutur sub-county","status":"Completed","work":"Commissioned Nov 2025; use not yet reported","url":""},{"n":"Community valley tank (MWE)","status":"Completed","work":"Not yet reported","url":"https://www.mwe.go.ug/documents/Ministerial-Policy-2024_final.pdf"}],"refugee":false},{"id":"arua","n":"Arua District","short":"Arua","type":"district","region":"Northern","sub":"West Nile","pop":159722,"hh":35370,"vote":"810","zone":"westnile","counts":{"subs":4,"parishes":31,"villages":267},"money":{"fy":"FY2026/27","total":37670679,"lrr":722000,"url":"https://budget.finance.go.ug/sites/default/files/Indivisual%20LG%20Budgets/Arua%20District_24.pdf","note":""},"money_note":"","scenario":"Roads to Arua City Markets","invest":[],"refugee":false},{"id":"aruacity","n":"Arua City","short":"Arua City","type":"city","region":"Northern","sub":"West Nile","pop":384656,"hh":78619,"vote":"601","zone":"westnile","counts":{"subs":2,"parishes":19,"villages":234},"money":{"fy":"FY2026/27","total":68388318,"lrr":8010913,"url":"https://budget.finance.go.ug/sites/default/files/Indivisual%20LG%20Budgets/Arua%20City_26.pdf","note":""},"money_note":"","scenario":"Produce Markets and Cross-Border Trade","invest":[],"refugee":false},{"id":"yumbe","n":"Yumbe District","short":"Yumbe","type":"district","region":"Northern","sub":"West Nile","pop":945100,"hh":153061,"vote":"934","zone":"westnile","counts":{"subs":26,"parishes":118,"villages":1323},"money":{"fy":"FY2025/26","total":64101883,"lrr":null,"url":"https://budget.finance.go.ug/sites/default/files/Indivisual%20LG%20Budgets/Yumbe%20District_12.pdf","note":"The FY2026/27 approved estimates were not found online; FY2025/26 is shown."},"money_note":"","scenario":"Schools and Health Centres for Host and Refugee Families","invest":[],"refugee":true},{"id":"kotido","n":"Kotido District","short":"Kotido","type":"district","region":"Northern","sub":"Karamoja","pop":219734,"hh":45621,"vote":"871","zone":"karamoja","counts":{"subs":19,"parishes":59,"villages":516},"money":{"fy":"FY2026/27","total":25814656,"lrr":323949,"url":"https://budget.finance.go.ug/sites/default/files/Indivisual%20LG%20Budgets/Kotido%20District_19.pdf","note":"From the FY2026/27 Quarter 1 report (approved budget column). Kotido Municipal Council (Vote 716) is separate: UGX 11.4bn approved for FY2026/27."},"money_note":"","scenario":"Valley Tank Check: Does It Hold Water?","invest":[{"n":"Naitakiru valley tank (103 m × 73 m × 5 m), Nakapelimoru sub-county","status":"Completed","work":"Not yet reported","url":"https://mwe.go.ug/posts/major-earthworks-on-the-naitakiru-valley-tank-in-kotido-district"},{"n":"Communal valley tanks: Napeikar, Loteteleit, Kalopedomuge, Lokipworanaron","status":"Completed","work":"Not yet reported","url":""},{"n":"Nangololapolon dam (1.7 km long, 6 m high), serving Kotido and Kaabong","status":"Under construction","work":"No completion date published","url":"https://mwe.go.ug/posts/launch-of-the-construction-of-the-nangololapolon-dam"},{"n":"Two further earth dams and three cattle markets (KDR project)","status":"Planned","work":"—","url":"https://mwe.go.ug/posts/mwe-kdr-project-showcases-naitakiru-valley-tank-to-german-embassy-delegation"},{"n":"Sinak and Kaoyangor dams (about UGX 26bn spent on the two)","status":"Under construction","work":"Not functional: no construction activity seen at the 18 Nov 2026 government monitoring visit. The Minister of State for Economic Monitoring said only 3 of 44 valley tanks in the district work and that she would brief the President","url":""},{"n":"54 valley dams in Kotido","status":"Completed","work":"Not functional: reported dry. Built mostly by ministries with little district involvement; the district asked for labour-based de-silting","url":""},{"n":"Longor dam (dug by hand in 1925)","status":"Completed","work":"Working: reported as the only dam in Kotido still holding water (Nov 2026)","url":""},{"n":"Tikiring valley dam (\"Kaputh\"), Nakong Mutu village, Napumpum sub-county","status":"Completed","work":"Rehabilitated 8–17 Nov 2026 (de-silted with heavy machinery); water use not yet reported","url":""}],"refugee":false},{"id":"moroto","n":"Moroto District","short":"Moroto","type":"district","region":"Northern","sub":"Karamoja","pop":103639,"hh":26047,"vote":"895","zone":"karamoja","counts":{"subs":9,"parishes":44,"villages":237},"money":{"fy":"FY2026/27","total":25193840,"lrr":1050000,"url":"https://budget.finance.go.ug/sites/default/files/Indivisual%20LG%20Budgets/Moroto%20District_21.pdf","note":"From the FY2026/27 Quarter 1 report (approved budget column). Moroto Municipal Council (Vote 722) is separate: UGX 12.0bn approved for FY2026/27."},"money_note":"","scenario":"Mining Sites and Livestock Markets","invest":[],"refugee":false},{"id":"kiruhura","n":"Kiruhura District","short":"Kiruhura","type":"district","region":"Western","sub":"Ankole","pop":203502,"hh":43180,"vote":"864","zone":"cattle","counts":{"subs":14,"parishes":42,"villages":326},"money":{"fy":"FY2026/27","total":35733545,"lrr":1402687,"url":"https://budget.finance.go.ug/sites/default/files/Indivisual%20LG%20Budgets/Kiruhura%20District_19.pdf","note":""},"money_note":"","scenario":"Drought Response: Water, Pasture and Milk","invest":[{"n":"12 valley tanks built by MWE","status":"Completed","work":"Not yet reported","url":"https://envalert.org/wp-content/uploads/2020/09/SPR-20-Final-Combined.pdf"},{"n":"Kyenshama earth dam (serves Mbarara and Kiruhura)","status":"Planned","work":"Rehabilitation committed to Parliament, 3 Dec 2026","url":""}],"refugee":false},{"id":"hoima","n":"Hoima District","short":"Hoima","type":"district","region":"Western","sub":"Bunyoro","pop":257544,"hh":62267,"vote":"834","zone":"bunyoro","counts":{"subs":14,"parishes":55,"villages":328},"money":{"fy":"FY2026/27","total":42520929,"lrr":1507099,"url":"https://budget.finance.go.ug/sites/default/files/Indivisual%20LG%20Budgets/Hoima%20District_20.pdf","note":""},"money_note":"","scenario":"Local Jobs and Supplies for Kabalega Industrial Park","invest":[{"n":"Kabalega Industrial Park (29.57 km²), Buseruka sub-county","status":"Planned","work":"UNOC: construction to begin in 2026","url":"https://www.unoc.co.ug/midstream/kabaale-industry-park"},{"n":"Uganda Oil Refinery (60,000 barrels a day), Kabaale","status":"Planned","work":"—","url":"https://www.pau.go.ug/?p=2564"}],"refugee":false},{"id":"hoimacity","n":"Hoima City","short":"Hoima City","type":"city","region":"Western","sub":"Bunyoro","pop":143304,"hh":41773,"vote":"604","zone":"bunyoro","counts":{"subs":2,"parishes":17,"villages":150},"money":{"fy":"FY2026/27","total":32324943,"lrr":4997755,"url":"https://budget.finance.go.ug/sites/default/files/Indivisual%20LG%20Budgets/Hoima%20City_23.pdf","note":""},"money_note":"","scenario":"Urban Services and Local Supply","invest":[],"refugee":false}];
const COUNCIL=Object.fromEntries(COUNCILS.map(c=>[c.id,c]));
const REGIONS4=['Central','Eastern','Northern','Western'];
const SUBREGION_FILTERS={Northern:['West Nile','Karamoja']};
const IS_HUB=!!(window.CT&&window.CT.hub);
// Which council this page shows. Field: the signed-in leader's council, else the last one picked.
// Mission 86: the council it is focused on (national roles can switch; an RDC is locked to their own).
const CID=(function(){const ok=id=>id&&COUNCIL[id]?id:null;let id=null;
  try{if(IS_HUB){const u=new URLSearchParams(location.search);const a=JSON.parse(sessionStorage.getItem('ctCmd3')||'null');id=ok(u.get('c'))||ok(a&&a.lock)||ok(localStorage.getItem('ctHubCouncil'))}
   else{const s=JSON.parse(sessionStorage.getItem('ctUser3')||'null');id=ok(s&&s.user&&s.user.council);
    if(!id){const l=JSON.parse(localStorage.getItem('ctUser3last')||'null');if(l&&l.user&&l.lastActive&&Date.now()-l.lastActive<6*3600e3)id=ok(l.user.council)}
    if(!id)id=ok(localStorage.getItem('ctCouncil'))}}catch(e){}
  return id||'mukono'})();
const CC=COUNCIL[CID];
const IS_MUKONO=CID==='mukono';
if(!IS_MUKONO){const m=COUNCIL.mukono;if(m){m.n=m.n.replace('Mukono','Muk\u2060ono');m.short=m.short.replace('Mukono','Muk\u2060ono')}} // keep Mukono's own name in lists shown from other councils
const IS_CITY=CC.type==='city';
const CN=CC.short;            // short name: "Hoima", "Mbale City"
const CNF=CC.n;               // full name: "Hoima District", "Mbale City"
const councilDB=id=>id==='mukono'?'ctMukonoDB3':'ctDB3:'+id;
// Titles that differ in cities
const TITLE={lc5:IS_CITY?'City Mayor':'LC5 Chairperson',lc3:IS_CITY?'Division Mayor':'LC3 Chairperson',lc2:IS_CITY?'Ward Chairperson':'LC2 Chairperson',lc1:IS_CITY?'Cell Chairperson':'LC1 Chairperson',
  sub:IS_CITY?'division':'sub-county',Sub:IS_CITY?'Division':'Sub-county',par:IS_CITY?'ward':'parish',Par:IS_CITY?'Ward':'Parish',vil:IS_CITY?'cell':'village',Vil:IS_CITY?'Cell':'Village',
  lg:IS_CITY?CNF+' Council':CNF+' Local Government'};

// ---------- Seasons by climate zone (UNMA describes the patterns; 2027 outlooks not yet issued) ----------
const ZONE_SEASONS={
  cattle:[
   {id:'sond',from:'2026-09-15',to:'2026-12-15',n:'Second rains · Sep–Dec 2026',stage:'Growing, then harvest',st:'real',txt:'UNMA forecast near-normal to above-normal September–December rain for most of Uganda.',src:'UNMA September–December 2026 outlook (Ministry of Water and Environment)'},
   {id:'djf',from:'2026-12-01',to:'2027-02-28',n:'Dry season · Dec 2026–Feb 2027',stage:'Dry season: water and pasture get scarce',st:'demo',txt:'Usually the December–February dry season. In the cattle corridor, valley tanks and dams decide whether herds keep milk yields and weight.',src:'Typical pattern (UNMA describes Dec–Feb as the dry season). The 2027 monthly outlooks are not yet issued.'},
   {id:'mam',from:'2027-03-01',to:'2027-05-31',n:'First rains · Mar–May 2027',stage:'Pasture recovers; planting',st:'demo',txt:'Usually the first rainy season. UNMA normally issues the March–May forecast in February.',src:'Typical pattern. UNMA March–May 2027 forecast not yet issued.'}],
  elgon:[
   {id:'harv',from:'2026-10-01',to:'2027-01-31',n:'Harvest · Oct 2026–Jan 2027',stage:'Coffee and food-crop harvest',st:'demo',txt:'Harvest on the Elgon slopes. Drying off the ground and passable feeder roads decide prices.',src:'Typical pattern; confirm with the District Production Office.'},
   {id:'djf',from:'2026-12-01',to:'2027-02-28',n:'Dry season · Dec 2026–Feb 2027',stage:'Dry season: protect young crops',st:'demo',txt:'Usually the December–February dry season.',src:'Typical pattern (UNMA). 2027 outlooks not yet issued.'},
   {id:'mam',from:'2027-03-01',to:'2027-05-31',n:'First rains · Mar–May 2027',stage:'Planting; landslide risk on steep slopes',st:'demo',txt:'Usually the first rainy season.',src:'Typical pattern. UNMA March–May 2027 forecast not yet issued.'}],
  east:[
   {id:'harv',from:'2026-11-15',to:'2027-01-31',n:'Harvest · Nov 2026–Jan 2027',stage:'Second-season harvest',st:'demo',txt:'Second-season harvest. Irrigated plots can keep producing in the dry season.',src:'Typical pattern; confirm with the District Production Office.'},
   {id:'djf',from:'2026-12-01',to:'2027-02-28',n:'Dry season · Dec 2026–Feb 2027',stage:'Dry season: irrigation and valley tanks matter most',st:'demo',txt:'Usually the December–February dry season.',src:'Typical pattern (UNMA). 2027 outlooks not yet issued.'},
   {id:'mam',from:'2027-03-01',to:'2027-05-31',n:'First rains · Mar–May 2027',stage:'Planting',st:'demo',txt:'Usually the first rainy season.',src:'Typical pattern. UNMA March–May 2027 forecast not yet issued.'}],
  westnile:[
   {id:'djf',from:'2026-11-15',to:'2027-03-15',n:'Dry season · Nov 2026–Mar 2027',stage:'Dry season: harvest done, roads usable',st:'demo',txt:'West Nile usually has one long dry spell from late November to March. Roads are easiest to repair now.',src:'Typical pattern; UNMA regional outlooks not yet issued for 2027.'},
   {id:'mam',from:'2027-03-16',to:'2027-11-14',n:'Rains · Mar–Nov 2027',stage:'Planting and growing',st:'demo',txt:'Usually a long rainy season with a short break mid-year.',src:'Typical pattern. UNMA forecast not yet issued.'}],
  karamoja:[
   {id:'djf',from:'2026-10-15',to:'2027-03-31',n:'Dry season · Oct 2026–Mar 2027',stage:'Dry season: water and pasture scarce, herds move',st:'demo',txt:'Karamoja has one rainy season (roughly April to October). In the dry season, working valley tanks and dams decide where herds can drink.',src:'Typical pattern (UNMA: Karamoja is unimodal). 2027 outlooks not yet issued.'},
   {id:'mam',from:'2027-04-01',to:'2027-10-14',n:'Rains · Apr–Oct 2027',stage:'Planting; tanks refill',st:'demo',txt:'The single rainy season. De-silted tanks refill only if work is done before the rains.',src:'Typical pattern. UNMA forecast not yet issued.'}],
  bunyoro:[
   {id:'sond',from:'2026-09-15',to:'2026-12-15',n:'Second rains · Sep–Dec 2026',stage:'Growing, then harvest',st:'real',txt:'UNMA forecast near-normal to above-normal September–December rain for most of Uganda.',src:'UNMA September–December 2026 outlook (Ministry of Water and Environment)'},
   {id:'djf',from:'2026-12-01',to:'2027-02-28',n:'Dry season · Dec 2026–Feb 2027',stage:'Dry season: post-harvest and land preparation',st:'demo',txt:'Usually the December–February dry season.',src:'Typical pattern (UNMA). 2027 outlooks not yet issued.'},
   {id:'mam',from:'2027-03-01',to:'2027-05-31',n:'First rains · Mar–May 2027',stage:'Planting',st:'demo',txt:'Usually the first rainy season.',src:'Typical pattern. UNMA March–May 2027 forecast not yet issued.'}]
};

// ---------- Show the council's own names in place of Mukono's (other councils only) ----------
const LOC_RULES=IS_MUKONO?[]:(()=>{const up=s=>s.toUpperCase(),R=[
  ['Mukono District Local Government',TITLE.lg],['MUKONO DISTRICT',up(CNF)],['Mukono District',CNF],['Mukono DLG',TITLE.lg],
  ['Mukono Municipal Council',CNF],['Mukono Municipality',CNF],["Mukono’s","__CN__’s"],["Mukono's","__CN__'s"],['all Mukono','all of __CN__'],['All Mukono','All of __CN__'],['Across Mukono','Across __CN__'],['across Mukono','across __CN__'],['MUKONO',up(CN)],['Mukono','__CN__']];
  if(IS_CITY)R.unshift(['LC5 · District Chairperson','City Mayor'],['LC5 Chairperson','City Mayor'],['LC3 · Sub-county / Division / Town Council','Division Mayor'],['LC3 Chairperson','Division Mayor'],['LC2 · Parish / Ward Chairperson','Ward Chairperson'],['LC2 Chairperson','Ward Chairperson'],['LC1 · Village Chairperson','Cell Chairperson'],['LC1 Chairperson','Cell Chairperson'],['Sub-county / division / town council','Division'],['Parish / ward','Ward'],['District Woman Representative','City Woman Representative']);
  return R.map(([a,b])=>[a,b.replace(/__CN__/g,CN)])})();
const CNAME=n=>String(n).replace(/Mukono/g,'Muk\u2060ono').replace(/MUKONO/g,'MUK\u2060ONO');
function LOC(h){if(!LOC_RULES.length||typeof h!=='string'||h.indexOf('Mukono')<0&&h.indexOf('MUKONO')<0&&!(IS_CITY&&/LC[1235]|Parish \/|Sub-county \/|Woman Rep/.test(h)))return h;for(const [a,b] of LOC_RULES)if(h.indexOf(a)>=0)h=h.split(a).join(b);return h}
if(!IS_MUKONO){
  const d=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');
  Object.defineProperty(Element.prototype,'innerHTML',{get:d.get,set(v){d.set.call(this,LOC(v))},configurable:true});
  const ia=Element.prototype.insertAdjacentHTML;Element.prototype.insertAdjacentHTML=function(p,h){return ia.call(this,p,LOC(h))};
  const od=Object.getOwnPropertyDescriptor(Element.prototype,'outerHTML');
  Object.defineProperty(Element.prototype,'outerHTML',{get:od.get,set(v){od.set.call(this,LOC(v))},configurable:true});
  // load this council's data file now, so it runs before the rest of the data layer
  const base=(document.currentScript&&document.currentScript.src||'').replace(/councils\.js.*$/,'');
  document.write('<script src="'+base+'councils/'+CID+'.js"><\/script><script>applyCouncilEarly()<\/script>');
}
function moneyDocName(m){return /Quarter 1 report/.test(m.note||'')?`Quarter 1 Performance Report ${m.fy} (approved budget column)`:`Approved Budget Estimates ${m.fy}`}

// ---------- Swap this council's data into the shared structures (other councils only) ----------
const swapArr=(a,b)=>{a.splice(0,a.length,...b);return a};
const swapObj=(o,b)=>{Object.keys(o).forEach(k=>delete o[k]);Object.assign(o,b);return o};
const SUBREG_SUBSIST={Karamoja:71,'West Nile':52.8,Teso:47.9}; // Census 2024 via data2 REGIONS (households in the subsistence economy, %)
function applyCouncilEarly(){
  const K=window.CT_COUNCIL;if(!K)return;
  DBKEY=councilDB(CID);
  MUK.pop=K.pop;MUK.popSrc='UBOS Census 2024';
  swapArr(PH,K.names);
  swapArr(MPS,K.mps.map(m=>({...m,scope:m.scope})));
  const OFF=K.off||{};
  if(OFF.lc5){LC5.n='Hon. '+OFF.lc5[0];LC5.note=OFF.lc5[1];LC5.ph=false}else{LC5.n=(IS_CITY?'City Mayor':'LC5 Chairperson')+' (name not loaded)';LC5.note='Placeholder. The 2026 result was not found in an official source or a dated news report.';LC5.ph=true}
  if(OFF.rdc){RDC.n=OFF.rdc[0];RDC.note=OFF.rdc[1];RDC.ph=false}else{RDC.n='Resident '+(IS_CITY?'City':'District')+' Commissioner (name not loaded)';RDC.note='Placeholder. No 2025–26 report naming the current commissioner was found.';RDC.ph=true}
  swapArr(SUBS,K.subs.map((s,i)=>({...s,hh:s.hh??null,pop:s.pop??null,chair:ph(i+3)})));
  swapObj(SUB,Object.fromEntries(SUBS.map(s=>[s.id,s])));
  swapObj(VILLAGES,K.villages);
  const T0names=IS_CITY?[['Town Clerk','Administration'],['City Physical Planner','Planning'],['City Treasurer','Finance'],['City Commercial Officer','Trade & Industry'],['City Engineer','Roads & Engineering'],['City Health Officer','Health'],['City Education Officer','Education'],['City Environment Officer','Environment'],['City Community Development Officer','Community · PDM, YLP, UWEP'],['City Internal Auditor','Accountability'],['PDM City Focal Person','Parish Development Model']]
   :[['Chief Administrative Officer','Administration'],['District Production Officer','Production'],['District Planner','Planning'],['Chief Finance Officer','Finance'],['District Agricultural Officer','Production'],['District Veterinary Officer','Production'],['District Water Officer','Water'],['District Commercial Officer','Trade & Industry'],['District Engineer','Roads & Engineering'],['District Health Officer','Health'],['District Education Officer','Education'],['District Natural Resources Officer','Environment'],['District Community Development Officer','Community · PDM, YLP, UWEP'],['District Internal Auditor','Accountability'],['PDM District Focal Person','Parish Development Model']];
  swapArr(TECH,T0names.map((t,i)=>({role:t[0],dept:t[1],n:ph(i+7),real:false})));
  if(OFF.ao){TECH[0].n=OFF.ao[0];TECH[0].real=true;TECH[0].src=OFF.ao[1]}
  if(OFF.tel){TECH[0].tel=OFF.tel[0];TECH[0].telSrc=OFF.tel[1]}
  if(OFF.staff)swapArr(TECH,OFF.staff.rows.map(r=>({role:r[0],dept:r[1],n:r[2],real:true,src:OFF.staff.src,tel:r[3],telSrc:'Published by the council on '+OFF.staff.url.replace(/^https?:\/\/(www\.)?/,'').split('/')[0]})));
  // money headline
  const m=K.money;
  Object.assign(QPR,{src:m?`${CNF} · Vote ${K.vote} · ${moneyDocName(m)} (MoFPED)`:'',receipts:[],total:[m?m.total:0,0,0],spentQ3:0,spent:0,bytype:[],depts:[],lrr:[],notes:[]});
  Object.assign(CUR,{yr:m?m.fy:'',district:m?+(m.total/1e6).toFixed(1):null,districtSrc:m?`${moneyDocName(m)}, Vote ${K.vote}`:'',mc:null,mcSrc:''});
  // value chains, sites, industry, institutes
  swapObj(CHAINS,Object.fromEntries(Object.entries(K.chains).map(([k,c])=>[k,{...c,subs:[]}])));
  swapArr(SITES,K.tourism.map((t,i)=>({id:'site'+i,n:t,sub:SUBS[0].id,real:false,has:['Listed as a tourism asset for '+CN],missing:['No visitor numbers reported to the council yet'],src:'CivicTrack (to be confirmed with the council)'})));
  swapObj(NAMANVE,{facts:[['—','park size'],['0','investors'],['—','jobs projected'],['—','progress']],src:'',firms:[],issues:[]});
  swapArr(INSTITUTES,K.institutes);
  // projects: documented investments only, with their real status
  const stMap={'Completed':'completed','Under construction':'ongoing','Planned':'planned'};
  ST.planned=['Planned','c-demo'];
  const pj=K.invest.map((x,i)=>{const bad=/Not functional/i.test(x.work);return {id:'p'+(i+1),cat:x.status==='Completed'?'past':'fy',n:x.n,prog:x.prog,sub:'district',impl:x.src.split(':')[0],fund:'See source',type:x.type==='Water'?'water':'facility',status:bad?(x.status==='Completed'?'idle':'stalled'):stMap[x.status]||'ongoing',paid:null,src:'real',srcTxt:x.src,url:x.url,note:x.work}});
  swapArr(PROJECTS_ALL,pj);swapArr(PROJECTS,pj.filter(p=>p.cat==='fy'));swapObj(PJ,Object.fromEntries(pj.map(p=>[p.id,p])));
  // seeded demo activity: this council's scenario only
  const S0=SUBS[0],S1=SUBS[1]||SUBS[0],S2=SUBS[2]||SUBS[0],sc=K.scenario,v0=Object.keys(VILLAGES[S0.id]||{})[0]||'',vil0=((VILLAGES[S0.id]||{})[v0]||[''])[0];
  SEED.reports.splice(0,SEED.reports.length,
    {k:'issue',issue:'other',prog:sc.prog,sub:S0.id,village:vil0,by:TITLE.lc1+' · '+vil0,role:'lc1',t:sc.short+': first count from '+vil0,d:'Sample report: first visit done; counts below are illustrative.',h:20},
    {k:'issue',issue:'other',prog:sc.prog,sub:S1.id,by:TITLE.lc3+' · '+S1.n,role:'lc3',t:'Follow-up needed: '+sc.short,d:'Sample report: the responsible office has been told; no reply yet.',h:52});
  SEED.actions.splice(0,SEED.actions.length,{a:'meeting',atms:sc.atms,sub:S0.id,by:TITLE.lc3+' · '+S0.n,role:'lc3',t:'Leaders meeting on: '+sc.short,d:'Sample: agreed who visits which '+TITLE.par+' this week.',h:30});
  SEED.rev.splice(0,SEED.rev.length);SEED.sal.splice(0,SEED.sal.length);
  SEED.innov.splice(0,SEED.innov.length);SEED.commits.splice(0,SEED.commits.length,{by:TITLE.lc3+' · '+S0.n,role:'lc3',sub:S0.id,items:[{ind:'G3',target:4,progress:1}]});
  Object.keys(SEED.tq).forEach(k=>delete SEED.tq[k]);
  swapArr(ALERTS,PROJECTS_ALL.slice(0,2).map((p,i)=>({id:'a'+(i+1),at:6+i*30,t:p.n.split(',')[0]+' · '+(ST[p.status]||['Check'])[0],b:(p.note&&p.note!=='—'?p.note+'. ':'')+'Visit, take a photo in CivicTrack and report what you find.',pj:p.id,k:'Check'})));
  swapArr(COFFEE_BELT,[]);
  // district plan figures: not yet loaded for this council
  window.PLAN_LABEL=OFF.ddp&&OFF.ddp.label?OFF.ddp.label:(CNF+' Development Plan IV').toUpperCase();
  if(OFF.ddp){DDP=OFF.ddp.name||`${CNF} Development Plan IV, 2025/26–2029/30 (the council's own plan under NDP IV)`;DDP_SRC=OFF.ddp.src+'. Baseline FY2024/25 → target FY2029/30, shown exactly as published.'}
  else{DDP=`${CNF}: district development plan figures not yet loaded`;DDP_SRC=DDP+'. '+(OFF.ddp_none?OFF.ddp_none+' ':'')+'Where a figure is needed, CivicTrack uses Census 2024 or a labelled national average.'}
  MUK_HH=K.hh||Math.round(K.pop/4.5);AG_HH_SHARE=62;SUBSIST_SHARE=K.census&&K.census.hh?+(K.census.subsist/K.census.hh*100).toFixed(1):(SUBREG_SUBSIST[K.sub]||33);
  swapArr(LIVELI,[]);swapArr(TOURISM_LIST,K.tourism);swapArr(EXTRACTION,K.extraction);swapArr(DDP_TARGETS,[]);swapArr(TARGETS,OFF.ddp?OFF.ddp.rows.map((r,i)=>({id:'t'+(i+1),...r})):[]);swapObj(TG,Object.fromEntries(TARGETS.map(t=>[t.id,t])));
  const farmHH=Math.round(MUK_HH*AG_HH_SHARE/100);
  Object.assign(ENGINE.A,{basis:CN+'’s share of Uganda’s farming households (estimate)',share:+(farmHH/(NAT_HH*.62)*100).toFixed(2),real:false,
    base:[[farmHH.toLocaleString(),'farming households (estimate: national 62% farm)'],[(K.hh?K.hh.toLocaleString():'~'+MUK_HH.toLocaleString()),'households (Census 2024'+(K.hh?')':', estimated from population)')],[String(Object.keys(K.chains).length||'—'),'value chains listed']],src:'Census 2024 (UBOS); national share of farming households'});
  Object.assign(ENGINE.T,{basis:'assumption',share:K.tourism.length?0.5:0.1,base:[[String(K.tourism.length),'tourism assets listed'],['0','visitor counts reported']],src:'CivicTrack (to be confirmed with the council)'});
  Object.assign(ENGINE.M,{basis:'assumption',share:K.extraction.length?1.0:0.1,base:[[String(K.extraction.length),'mining or oil areas listed'],['0','jobs counted so far']],src:K.extraction_src||'CivicTrack'});
  Object.assign(ENGINE.S,{basis:CN+'’s share of Uganda’s population',share:+(K.pop/NAT.pop*100).toFixed(2),base:[[String(K.institutes.length),'institutions listed'],['0','community innovations recorded']],src:'Tenfold Growth Strategy (Jun 2025); Census 2024'});
  SEASON=(ZONE_SEASONS[K.zone]||ZONE_SEASONS.cattle).find(s=>s.id==='djf').n;
}
// Later data files (data2–data6) hold more Mukono content; swap it after they load.
function applyCouncilLate(){
  if(IS_MUKONO)return;const K=window.CT_COUNCIL;if(!K)return;
  // facilities register: documented investments, with "Not yet reported" until a leader checks
  if(!ASSET_STATUS.includes('Not yet reported'))ASSET_STATUS.push('Not yet reported');
  const findSub=n=>(SUBS.find(s=>n.indexOf(s.n)>=0)||SUBS[0]).id;
  swapArr(ASSETS,K.invest.map((x,i)=>({id:'as'+(i+1),n:x.n,sub:findSub(x.n),loc:CN,type:x.type,cat:'cg',funder:'Government of Uganda / partners (see source)',channel:'See source',ndp:4,custodian:'To be confirmed',model:'—',plan:x.work,
    status:/Not functional/i.test(x.work)?'Idle':/^Working/i.test(x.work)?'Functional':x.status==='Under construction'?'Under construction':x.status==='Planned'?'Not yet built':'Not yet reported',needs:[],days:30,src:x.src,real:true})));
  swapArr(OPPS,OPPS.filter(o=>['pdm','emy','ylp','uwep','grow'].includes(o.id)));
  HUB_ROLES.forEach(r=>{if(r.id==='rdc')r.title='RDC · '+CN});
  // priority-action templates: this council's scenario plus one generic template per office (no Mukono specifics)
  const sc=K.scenario,g={mode:'request',subs:'all',priority:'Medium',kind:'finite',count:1};
  const T={[sc.key]:{title:sc.title,body:sc.body,roles:sc.roles,subs:'all',atms:sc.atms,prog:sc.prog,priority:sc.priority,why:sc.why,short:sc.short,mode:'request',kind:sc.kind,count:sc.count,unit:sc.unit,thr:sc.thr,baseLabel:sc.baseLabel},
    mp:{...g,roles:['mp'],title:'Follow up development funds released to '+CNF,short:'Development Funds: Released and Spent?',why:"Money released but not spent is growth delayed. Oversight is the MP's direct lever on NDP IV delivery.",body:'Ask the Chief Administrative Officer for the development funds released this quarter and what has been spent. Raise any project with funds but no work in Parliament or with the ministry.',atms:'',prog:'lor',unit:'projects followed up'},
    lc5:{...g,roles:['lc5'],title:'Council resolution on idle '+(IS_CITY?'city':'district')+' assets',short:'Council Resolution on Idle Assets',why:'Assets already paid for are the cheapest base for growth. A council resolution makes care of them outlast staff transfers.',body:'Table the list of idle or broken facilities in council and agree who is responsible for each and by when.',atms:'',prog:'gov',unit:'assets with a named custodian'},
    rdc:{...g,roles:['rdc'],title:'Monitoring visits to stalled government projects',short:'Monitoring Visits to Stalled Projects',why:"Monitoring government programmes is the RDC's mandate. Stalled projects hold back services and jobs.",body:'Visit the stalled or delayed projects listed in CivicTrack. Record what you found with a photo and who you spoke to.',atms:'',prog:'gov',count:3,unit:'projects visited'},
    lc3:{...g,roles:['lc3'],title:TITLE.Sub+' asset status check',short:TITLE.Sub+' Asset Check',why:'You cannot grow what you have not counted. A working store, water point or health centre moves people forward.',body:'Check every government or donor-funded facility in your '+TITLE.sub+'. Record whether it works, who looks after it, and what it needs.',atms:'',prog:'regional',count:3,unit:'facilities checked'},
    lc2:{mode:'request',roles:['lc2'],subs:'all',priority:'Medium',kind:'scale',thr:50,baseLabel:'schools and health centres in your '+TITLE.par,unit:'facilities working well',title:'Parish check: are schools and health centres working?',short:'Parish Facilities: Are They Working?',why:'A school without teachers or a health centre without drugs is a building, not a service. Parish leaders are closest to see it and raise it early.',body:'Visit the schools and health centres in your '+TITLE.par+'. Check that teachers and health workers are present and medicines are in stock. Report how many are working well, and what the others need.',atms:'',prog:'hcd'},
    lc1:{mode:'request',roles:['lc1'],subs:'all',priority:'Medium',kind:'single',title:TITLE.Vil+' survey: households, livelihoods and phone signal',short:TITLE.Vil+' Baseline Survey',why:'Your figures replace guesses in the council plan, and show where phones and data block access to services.',body:'Complete one survey for your '+TITLE.vil+': households, main livelihoods, government programme reach and phone signal. Totals only.',atms:'',prog:'dpi'},
    cimic:{...g,mode:'directive',roles:['cimic'],title:'Verify government-funded facilities',short:'Verify Facilities',why:'Independent verification makes the facility register trustworthy for decisions.',body:'Confirm on the ground the status of the facilities listed for '+CN+'. Take a photo in CivicTrack at each one.',atms:'',prog:'gov',count:3,unit:'facilities verified'},
    owc:{...g,mode:'directive',roles:['owc'],title:'Inputs follow-up: what survived and is in use',short:'Inputs Follow-up',why:'Inputs that die or sit unused are money lost. Survival and use, not distribution, are the measure.',body:'Check inputs distributed in your area (seedlings, animals, equipment). Record how many survive or are in use.',atms:'A',prog:'agro',count:2,unit:'distributions checked'}};
  T.tour={...g,roles:['lc1','lc2','lc3'],title:'Tourism: list sites and count visitors',short:'Tourism Sites: List and Count Visitors',why:'Visitors spend money on transport, food and crafts. Sites nobody counts cannot be planned for.',body:'List tourism or cultural sites in your area. Where there is one, start a monthly visitor count with the site managers.',atms:'T',prog:'tour',unit:'sites listed'};
  T.mine={...g,roles:['lc1','lc2','lc3'],title:'Minerals: list quarries, sand and mining sites',short:'Mining Sites: List and Count Jobs',why:'Registered sites pay royalties and give safer jobs to local youth.',body:'List quarries, sand, clay or mining sites in your area, whether they are registered, and how many local people work there.',atms:'M',prog:'extr',unit:'sites listed'};
  T.innov={...g,roles:['lc1','lc2','lc3'],title:'Science and technology: find two local innovators per '+TITLE.par,short:'Find Two Local Innovators',why:'Local inventors already solve local problems. Found and supported, their ideas can spread.',body:'Find people in your area who have made something useful. Record the idea with their consent.',atms:'S',prog:'innov',count:2,unit:'innovators found'};
  T.agro={...g,roles:['lc1','lc2','lc3'],title:'Dry season: protect young crops, trees and animals',short:'Protect Young Crops and Animals',why:'What is lost in the dry season is lost harvest and income later.',body:'Visit households with young trees, seedlings or young animals. Help with mulch, water saving and shade. Count what was protected.',atms:'A',prog:'agro',unit:'households visited'};
  swapObj(DIR_TEMPLATES,T);
  ENGINE_TPL.A=sc.atms==='A'?sc.key:'agro';ENGINE_TPL.M=sc.atms==='M'?sc.key:'mine';ENGINE_TPL.T='tour';ENGINE_TPL.S='innov';
  const age={[sc.key]:30,mp:50,lc5:40,rdc:34,lc3:70,lc2:26,lc1:130,cimic:20,owc:45};
  SEED.directives=Object.keys(age).map((k,i)=>({id:'d'+(i+1),tpl:k,...T[k],due:'2027-01-31',by:'OWC Secretariat (sample)',h:age[k]}));
  const S0=SUBS[0],S2=SUBS[2]||SUBS[0];
  SEED.dirResp={d1:[{by:TITLE.lc3+' · '+S0.n,role:'lc3',sub:S0.id,status:'In progress',note:'Sample: visits started in two '+TITLE.par+'es.',h:20},{by:TITLE.lc3+' · '+S2.n,role:'lc3',sub:S2.id,status:'Acknowledged',note:'Sample: will start this week.',h:8}]};
  // reference codes and money
  VOTES.district={code:K.vote,n:CNF};VOTES.municipal=null;
  Object.assign(Q1LIM,{district:K.q1||{total:0,wage:0,nonwage:0,dev:0},municipal:K.mc&&K.mc.q1?{total:K.mc.q1.total}:null});
  if(K.mc)VOTES.municipal={code:K.mc.code,n:K.mc.n};
  swapArr(NDP_MUKONO,((K.off||{}).ndp||[]).map(p=>({id:p.id,n:p.n,sub:'district',atms:p.atms,prog:p.prog,mda:({itis:'Ministry of Works and Transport',energy:'Ministry of Energy and Mineral Development',extr:'Ministry of Energy and Mineral Development',agro:'MAAIF',innov:'Science, Technology and Innovation (Office of the President)'})[p.prog]||'The responsible ministry (see NDP IV programme)',cost:'Not stated in the list',period:'NDP IV period (FY2025/26–2029/30)',status:'Listed in NDP IV',mode:'Government',src:['ndp4p',String(p.page)],note:p.note})));COMPLIANCE.district=K.coc||[];COMPLIANCE.municipal=K.coc_mc||[];
  const m=K.money;
  swapObj(LGB,m?{fy:m.fy.replace('FY',''),vote:K.vote+' '+CNF,total:m.total,
    split:m.wage!=null?[['Wages (salaries)',m.wage,'var(--n-600)'],['Running costs (non-wage recurrent)',m.nonwage,'var(--warn-ink)'],['Development',m.dev,'var(--ok)']]:[],
    bySource:[['Locally raised revenue',m.lrr],['Discretionary government transfers',m.disc],['Conditional government transfers',m.cond],['Other government transfers',m.other],['External financing',m.ext]].filter(x=>x[1]!=null),
    big:null,atms:[],note:m.note||'',src:[`${CNF}, ${moneyDocName(m)} (Vote ${K.vote}) · MoFPED`,m.url]}:{none:true,note:K.money_note,src:['Local government budgets · MoFPED',K.money_url]});
  swapObj(LGB27,{none:true});
  swapArr(SEASONS,ZONE_SEASONS[K.zone]||ZONE_SEASONS.cattle);
  const keep=Object.keys(K.chains).some(k=>/coffee/.test(k))?null:['drip'];
  if(keep)swapArr(LAYERS,LAYERS.filter(l=>!keep.includes(l.id)));
  Object.values(PROG_INFO).forEach(p=>{p.local=`${CNF}: ${K.subs.length} ${TITLE.sub==='division'?'divisions':'sub-counties and town councils'}, ${K.pop.toLocaleString()} people (Census 2024). Council-specific notes for this programme are not yet loaded; see the requests and projects listed here.`});
  SRC.ddp=(K.off&&K.off.ddp)?[K.off.ddp.src+' · NPA',K.off.ddp.url]:[CNF+' development plan (not yet loaded) · '+TITLE.lg,K.money_url||((K.money||{}).url)||'https://www.npa.go.ug'];
  SRC.units=[K.units_src,K.units_url];
  swapArr(INSTITUTIONS,INSTITUTIONS.filter(x=>['nema','uia'].includes(x[0])).map(x=>[x[0],x[1],x[0]==='nema'?'Environment and mining compliance':'Investment and industrial parks']));
  // generic wording in place of Mukono-only examples, in guides and programme pages
  const GEN=[[/MuZARDI \(Ntawo\)|Mukono ZARDI, Ntawo|MuZARDI/g,'the zonal agricultural research institute (ZARDI)'],[/Namanve Industrial Park|Namanve industrial park/g,'an industrial park'],[/the Namanve engineering centre/g,'engineering and skills centres'],[/Namanve centre/g,'the council Commercial Office'],[/in Namanve/g,'in industrial areas'],[/Namanve/g,'industrial areas'],[/Namataba Technical Institute/g,'technical institutes'],[/ and the Kabanga HC III maternity ward/g,''],[/\s*\(e\.g\. bottle drip\)/g,''],[/Kampala–Mukono, Ntenjeru–Bule and power/g,'key roads and power']];
  const deep=(o,seen=new Set())=>{if(!o||typeof o!=='object'||seen.has(o))return;seen.add(o);for(const k of Object.keys(o)){const v=o[k];if(typeof v==='string'){let s=v;GEN.forEach(([re,t])=>s=s.replace(re,t));o[k]=s}else if(typeof v==='object')deep(v,seen)}};
  [EXPLAIN,typeof ENGINE_ROLE!=='undefined'?ENGINE_ROLE:null,typeof ROLE_GUIDE!=='undefined'?ROLE_GUIDE:null,typeof ROLE_EX!=='undefined'?ROLE_EX:null,typeof RESP!=='undefined'?RESP:null,LAYERS,PROG_INFO,typeof ALERT_WHY!=='undefined'?ALERT_WHY:null].forEach(o=>deep(o));
  // programme pages: drop list items that only make sense in Mukono
  const MUK_ONLY=/Mukono|Ssezibwa|Katosi|Koome|Kasuulo|Kabanga|Ntenjeru|Bule|Kigombya|Kame|Kyetume|Goma|Seeta/;
  Object.values(PROG_INFO).forEach(p=>Object.keys(p).forEach(k=>{if(Array.isArray(p[k]))p[k]=p[k].filter(x=>typeof x!=='string'||!MUK_ONLY.test(x))}));
  // roster: CIMIC county posts follow this council's counties; city titles
  const cos=[...new Set(SUBS.map(s=>s.co))];
  for(let i=ROSTER.length-1;i>=0;i--)if(ROSTER[i].role==='cimic'&&ROSTER[i].county)ROSTER.splice(i,1);
  cos.forEach((c,i)=>ROSTER.push({key:'cimic:'+c,role:'cimic',title:'CIMIC Officer · '+c,name:'Capt. '+ph(20+i),sub:'all',county:c,smart:true,seen:rnd(c)*20}));
  if(IS_CITY)ROSTER.forEach(r=>{r.title=r.title.replace('LC5 Chairperson','City Mayor').replace('LC3 Chairperson','Division Mayor').replace('LC2 Chairperson','Ward Chairperson').replace('LC1 Chairperson','Cell Chairperson')});
}

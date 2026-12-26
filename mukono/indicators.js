/* CivicTrack indicators: what all field data adds up to.
   Each indicator is named after the National Standard Indicator (NSI) Framework (UBOS, Feb 2026) indicator it informs,
   with the national figure and target from the NSI where the booklet gives them. CivicTrack measures the same thing
   on the ground, place by place, from leaders' outcome checks and replies. Figures for councils not yet using the app
   are SAMPLE (worked out the same way for every council), mixed with anything entered live. */
const INDS=[
 {id:'sale_land',c:'Production & Value Addition',p:'Agro-Industrialisation',ic:'🌱',n:'Homes growing a crop for sale',u:'% of homes reached',
  nsi:'Households dependent on subsistence agriculture as main livelihood',nat:'68.9% (baseline)',tgt:'55% by the end of the plan',good:'up',from:'Replies to "Your zone: set aside land to grow for sale"'},
 {id:'coffee_alive',c:'Production & Value Addition',p:'Agro-Industrialisation',ic:'☕',n:'Young coffee and trees still alive',u:'% of seedlings checked',
  nsi:'Export value of processed agricultural commodities (coffee, tea, fish, dairy, meat, maize)',nat:'USD 0.935bn (baseline)',tgt:'USD 2.7bn',good:'up',from:'Replies and survival photos for coffee and bottle-drip messages'},
 {id:'extension',c:'Production & Value Addition',p:'Agro-Industrialisation',ic:'👩🏾‍🌾',n:'Homes reached with farming advice',u:'% of homes',
  nsi:'Households that used crop extension services',nat:'71%',tgt:'75%',good:'up',from:'Demonstration gardens and village meetings recorded'},
 {id:'road_pass',c:'Enablers',p:'Integrated Transport Infrastructure & Services',ic:'🛣️',n:'Feeder roads a lorry can use after rain',u:'% of roads checked',
  nsi:'Percentage of district roads in fair to good condition',nat:'—',tgt:'80%',good:'up',from:'Road checks: "Can a lorry pass after rain?"'},
 {id:'water_work',c:'Enablers',p:'Natural Resources, Environment, Climate Change, Land & Water',ic:'🚰',n:'Water points working',u:'% of water points checked',
  nsi:'Functionality of rural water sources (point sources)',nat:'84%',tgt:'95%',good:'up',from:'Water checks: "Working today?"'},
 {id:'tank_water',c:'Enablers',p:'Natural Resources, Environment, Climate Change, Land & Water',ic:'🐄',n:'Valley tanks and dams holding water',u:'% of tanks checked',
  nsi:'Water for production: functionality of facilities',nat:'—',tgt:'—',good:'up',from:'Valley tank and dam checks'},
 {id:'sch_teach',c:'Social Development',p:'Human Capital Development',ic:'🏫',n:'Schools with all teachers in class',u:'% of schools checked',
  nsi:'Teacher absenteeism (public sector absenteeism rate)',nat:'—',tgt:'—',good:'up',from:'School checks: "Teachers present today?"'},
 {id:'sch_meal',c:'Social Development',p:'Human Capital Development',ic:'🍲',n:'Schools where pupils eat a midday meal',u:'% of schools checked',
  nsi:'Proportion of learners receiving a midday meal at school',nat:'—',tgt:'—',good:'up',from:'School checks: "Pupils eat a midday meal?"'},
 {id:'hc_drugs',c:'Social Development',p:'Human Capital Development',ic:'💊',n:'Health centres with basic medicines in stock',u:'% of health centres checked',
  nsi:'Availability of a basket of essential medicines at health facilities',nat:'—',tgt:'—',good:'up',from:'Health checks: "Basic medicines in stock?"'},
 {id:'hc_staff',c:'Social Development',p:'Human Capital Development',ic:'🩺',n:'Health centres with all staff on duty',u:'% of health centres checked',
  nsi:'Health worker absenteeism',nat:'—',tgt:'—',good:'up',from:'Health checks: "Health workers on duty?"'},
 {id:'mal_follow',c:'Social Development',p:'Human Capital Development',ic:'💉',n:'Children brought back for a missed malaria vaccine dose',u:'% of children due',
  nsi:'Immunisation coverage (malaria vaccine, 4 doses)',nat:'—',tgt:'—',good:'up',from:'Replies to the malaria vaccine message'},
 {id:'back_school',c:'Social Development',p:'Human Capital Development',ic:'🎒',n:'Children back in school after follow-up',u:'% of children followed up',
  nsi:'Primary school completion rate',nat:'—',tgt:'—',good:'up',from:'Replies to "Every child back to school"'},
 {id:'paid',c:'Governance',p:'Public Sector Transformation',ic:'💵',n:'Facilities where all staff were paid this month',u:'% of facilities checked',
  nsi:'Timely payment of public servants\' salaries',nat:'—',tgt:'—',good:'up',from:'School and health checks: "Staff paid this month?"'},
 {id:'maint',c:'Governance',p:'Development Plan Implementation',ic:'🔧',n:'Assets with no repairs needed',u:'% of assets checked',
  nsi:'Proportion of public infrastructure maintained in good condition',nat:'—',tgt:'—',good:'up',from:'"What needs repair?" in every check'},
 {id:'secroad_pass',c:'Governance',p:'Governance & Security',ic:'🛡️',n:'Security roads patrols can use',u:'% of security roads checked',
  nsi:'Response to insecurity incidents (cattle rustling areas)',nat:'—',tgt:'—',good:'up',from:'Security road checks',only:['kotido','moroto']},
 {id:'checked',c:'Governance',p:'Development Plan Implementation',ic:'✅',n:'Assets checked this quarter',u:'% of the register',
  nsi:'Proportion of planned monitoring visits conducted',nat:'—',tgt:'100% each quarter',good:'up',from:'Asset Register checks'}
];
const IND_CLUSTERS=['Production & Value Addition','Enablers','Social Development','Governance'];
// What matters most at this time of year (seasons, school terms, budget cycle)
function indPriority(t=Date.now()){const m=new Date(t).getMonth()+1;const P=[];
  if([1,2].includes(m))P.push(['back_school','School term opens in February'],['sch_teach','First weeks of term'],['sch_meal','Meals agreed at term start']);
  if([12,1,2,6,7,8].includes(m))P.push(['water_work','Dry season: water points under pressure'],['tank_water','Dry season: animals need water']);
  if([3,4,5,9,10,11].includes(m))P.push(['sale_land','Rains: planting season'],['coffee_alive','Rains: plant and keep seedlings alive'],['road_pass','Rains: roads close']);
  if([2,3,8,9].includes(m))P.push(['road_pass','Before the rains: clear drains']);
  if([4,5,6].includes(m))P.push(['maint','Budget season: repairs for next year'],['paid','Year-end: salaries and wage bill']);
  if([7,8].includes(m))P.push(['paid','New financial year: salaries'],['hc_drugs','First medicine deliveries of the year']);
  if([10,11,12,1].includes(m))P.push(['mal_follow','After the October immunisation campaign']);
  if([3,6,9,12].includes(m))P.push(['checked','Quarter closes this month']);
  const seen=new Set();return P.filter(([id])=>!seen.has(id)&&seen.add(id))}
// deterministic SAMPLE values so every council is counted the same way until it uses the app
function indHash(s){let h=2166136261;for(const ch of s){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return (h>>>0)/4294967295}
function indSample(cid,id,wk=0){const base={sale_land:34,coffee_alive:62,extension:48,road_pass:55,water_work:78,tank_water:58,sch_teach:64,sch_meal:41,hc_drugs:57,hc_staff:61,mal_follow:46,back_school:72,paid:70,maint:44,secroad_pass:49,checked:31}[id]||50;
  const reg={kotido:-14,moroto:-12,yumbe:-8,arua:-4,bukedea:-3,kiruhura:6,mukono:5,mbalecity:4,hoimacity:3,aruacity:2}[cid]||0;
  const v=base+reg+(indHash(cid+id)-.5)*18+wk*(0.6+indHash(id+cid+'t')*0.8);return Math.max(3,Math.min(97,Math.round(v)))}
// live measures from this council's own checks and replies
function indLive(id,ctx){const C=ctx.checks,pct=(arr,f)=>arr.length?{v:Math.round(arr.filter(f).length/arr.length*100),n:arr.length}:null,k=kd=>C.filter(c=>c.kind===kd&&c.ans);
  switch(id){case 'road_pass':return pct(k('road').filter(c=>c.ans.pass!=null&&c.ans.pass<3),c=>c.ans.pass===0);case 'secroad_pass':return pct(k('secroad').filter(c=>c.ans.pass!=null&&c.ans.pass<3),c=>c.ans.pass===0);
   case 'water_work':return pct(k('water').filter(c=>c.ans.work!=null),c=>c.ans.work===0);case 'tank_water':return pct(k('livewater').filter(c=>c.ans.work!=null),c=>c.ans.work<=1);
   case 'sch_teach':return pct(k('school').filter(c=>c.ans.staff!=null&&c.ans.staff<3),c=>c.ans.staff===0);case 'sch_meal':return pct(k('school').filter(c=>c.ans.meal!=null&&c.ans.meal<3),c=>c.ans.meal===0);
   case 'hc_drugs':return pct(k('health').filter(c=>c.ans.drugs!=null&&c.ans.drugs<3),c=>c.ans.drugs===0);case 'hc_staff':return pct(k('health').filter(c=>c.ans.staff!=null&&c.ans.staff<3),c=>c.ans.staff===0);
   case 'paid':return pct(C.filter(c=>c.ans&&c.ans.paid!=null&&c.ans.paid<3),c=>c.ans.paid===0);
   case 'maint':return pct(C.filter(c=>c.ans&&Array.isArray(c.ans.maint)),c=>c.ans.maint.length===1&&c.ans.maint[0]===0);
   case 'checked':return ctx.regTotal?{v:Math.round(ctx.checkedThisQ/ctx.regTotal*100),n:ctx.checkedThisQ}:null;
   default:{const r=ctx.resp[id];return r&&r.est?{v:Math.min(100,Math.round(r.n/r.est*100)),n:r.k}:null}}}
const IND_MSG={sale_land:'lz',coffee_alive:'lcof',mal_follow:'lmal',back_school:'lback'};
function indContext(){const ch=[],regs=typeof REG!=='undefined'?[...REG,...((typeof XD==='function')?XD('regOwn',[]):[])]:[];
  const all=typeof XD==='function'?XD('regChecks',{}):{};const qs=(()=>{const d=new Date(),m=d.getMonth();return new Date(d.getFullYear(),Math.floor(m/3)*3,1).getTime()})();let cq=0;
  Object.entries(all).forEach(([id,h])=>{(h||[]).forEach(c=>ch.push(c));if((h||[]).some(c=>c.ts>=qs))cq++});
  const resp={};Object.entries(IND_MSG).forEach(([ind,did])=>{const rs=(typeof D!=='undefined'&&D.dirResp&&D.dirResp[did])||[];const own=rs.filter(r=>r.est>0);if(own.length)resp[ind]={n:own.reduce((a,r)=>a+(+r.n||0),0),est:own.reduce((a,r)=>a+(+r.est||0),0),k:own.length}});
  return {checks:ch,resp,regTotal:regs.length,checkedThisQ:cq}}
// value for one council: live where there is live data, otherwise SAMPLE
function indValues(cid,ctx){const out={};INDS.forEach(i=>{if(i.only&&!i.only.includes(cid))return;const live=ctx?indLive(i.id,ctx):null;const s=indSample(cid,i.id,6);
  out[i.id]=live&&live.n?{v:live.n>=5?live.v:Math.round((live.v*live.n+s*(5-live.n))/5),live:live.n,sample:live.n<5}:{v:s,live:0,sample:true};
  out[i.id].trend=[0,1,2,3,4,5,6].map(w=>indSample(cid,i.id,w));out[i.id].trend[6]=out[i.id].v});return out}
const indById=id=>INDS.find(i=>i.id===id);

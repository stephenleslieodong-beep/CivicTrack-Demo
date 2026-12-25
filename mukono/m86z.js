/* CivicTrack: library of NDP IV messages requesting action (SAMPLE), arriving over time like a chat.
   Each message is NDP IV work for one or more seats, in chosen councils. None replaces the seeded ones (d1…). */
(function(){
const CID=(typeof REG_COUNCIL!=='undefined'?REG_COUNCIL:'mukono');
const Z=(typeof agzOf==='function'?agzOf(CID):null);
const zc=Z?Z.crops.slice(0,3).join(', '):'your zone\'s priority crops';
const ALL=['mukono','nakaseke','mbale','mbalecity','bukedea','arua','aruacity','yumbe','kotido','moroto','kiruhura','hoima','hoimacity'];
const CITY=['mbalecity','aruacity','hoimacity'],RURAL=ALL.filter(c=>!CITY.includes(c));
const COFFEE=['mukono','nakaseke','mbale','arua','hoima','kiruhura'],FISH=['mukono','hoima'],CATTLE=['kiruhura','nakaseke','kotido','moroto','bukedea'],
  KARA=['kotido','moroto'],WET=['mukono','hoima','nakaseke','mbale','bukedea'],DRY=['arua','yumbe','nakaseke','mbale','bukedea','kotido','moroto','kiruhura','hoima'];
const NOB=t=>({has:false,txt:'No budget: '+t}),HASB=t=>({has:true,txt:'Has a budget: '+t});
const P='photo',N='note',HH='households';
const L=[
 {id:'lz',councils:RURAL,roles:['lc1','lc2','lc3'],mode:'request',prog:'agro',atms:'A',priority:'High',h:14,
  title:'Your zone: set aside land to grow for sale',short:'Zone Enterprise: Land for Sale Crops',
  body:`Your area is in the ${Z?Z.n:'national'} agricultural zone. The crops that do best here include ${zc}. Encourage each home to keep its food crops, and also set aside a piece of land for one of these to sell.`,
  why:'NDP IV moves homes from growing only to eat to also growing to sell. Crops that suit the zone give the best harvest and buyers.',
  budget:NOB('homes use their own land; extension workers advise free'),kind:'scale',thr:40,baseLabel:'homes in your area',unit:'homes with land set aside for a sale crop',
  steps:[['Talk about the zone crops at a village meeting','photo'],['Homes that set aside land for a sale crop',HH],['First planting on that land',P]]},
 {id:'lcof',councils:COFFEE,roles:['lc1','lc2','lc3'],mode:'request',prog:'agro',atms:'A',priority:'High',h:40,
  title:'Coffee: plant well and keep young coffee alive',short:'Coffee: Plant and Keep Alive',
  body:'Find the homes that received coffee seedlings this year. Check they were planted in good holes with mulch and shade, and count how many are alive.',
  why:'Coffee is one of Uganda\'s biggest exports, and the national coffee roadmap aims to grow production many times over. A seedling that dies is money lost.',
  budget:HASB('seedlings come free through the government coffee programme'),kind:'scale',thr:30,baseLabel:'homes that received seedlings',unit:'homes with seedlings alive',
  steps:[['Homes that received seedlings',HH],['Seedlings planted with holes, mulch and shade',P],['Survival count after three months',P]]},
 {id:'ldrip',councils:DRY.filter(c=>c!=='mukono'),roles:['lc1','lc2'],mode:'suggestion',prog:'agro',atms:'A',priority:'Medium',h:20,live:45,
  title:'Dry spell: bottle drip for young trees and seedlings',short:'Bottle Drip for Young Trees',
  body:'The dry spell is here. Used plastic bottles with a small hole, filled and set beside a young tree, keep it alive. Mobilise people to collect bottles and help homes with young trees.',
  why:'Most young trees die in their first dry season. Bottles from rubbish points cost nothing.',
  budget:NOB('bottles from the community and leaders\' time'),tip:'drip',unit:'homes helped'},
 {id:'lfish',councils:FISH,roles:['lc2','lc3'],mode:'suggestion',prog:'agro',atms:'A',priority:'Medium',h:60,
  title:'Fish farming on the wetland edge',short:'Fish Ponds on the Wetland Edge',
  body:'Homes near wetlands can dig fish ponds on the edge (not in the middle), with the district fisheries officer. Find homes willing to start.',
  why:'Fish farming earns cash all year and eases pressure on the lake.',budget:NOB('homes dig ponds; fingerlings may come through government programmes'),tip:'fish',unit:'homes starting a pond'},
 {id:'lpast',councils:CATTLE,roles:['lc1','lc2','lc3'],mode:'request',prog:'agro',atms:'A',priority:'High',h:30,live:120,
  title:'Pasture and water for the dry season',short:'Pasture and Water for Cattle',
  body:'Encourage livestock keepers to plant and store pasture (hay or silage) and to protect water for animals before the long dry months.',
  why:'Cattle that lose weight in the dry season mean less milk and lower prices.',budget:NOB('farmers\' own land and labour'),tip:'pasture',unit:'livestock keepers reached'},
 {id:'lmilk',councils:['kiruhura','nakaseke'],roles:['lc2','lc3'],mode:'request',prog:'agro',atms:'A',priority:'Medium',h:70,
  title:'Milk collection: is milk reaching the cooler?',short:'Milk to the Cooler',
  body:'Visit the milk collection centre or cooler nearest you. Check it is working, how many farmers bring milk, and what stops others.',
  why:'Milk sold through a working cooler earns more than milk sold at the gate.',budget:NOB('a visit'),kind:'finite',count:1,unit:'coolers checked',
  steps:[['Photo of the cooler working (or not)',P],['How many farmers bring milk, and what stops others',N]]},
 {id:'lroad',councils:RURAL,roles:['lc2','lc3'],mode:'request',prog:'itis',priority:'Medium',h:26,live:200,
  title:'Feeder roads: check before the rains',short:'Feeder Road Check',
  body:'Walk the feeder roads in your area. Photograph the worst sections and blocked drains. Mobilise the community to clear drains, and send the list to the Sub-county Chief.',
  why:'A road that closes in the rains traps produce on the farm and lets prices fall.',budget:HASB('road maintenance is paid from the Uganda Road Fund through the district'),
  kind:'finite',count:2,unit:'roads checked',steps:[['Worst sections photographed',P],['Drains cleared with the community',P],['List sent to the Sub-county Chief',N]]},
 {id:'lsec',councils:KARA,roles:['lc2','lc3','rdc','cimic'],mode:'request',prog:'gov',priority:'High',h:18,live:75,
  title:'Security roads: report sections patrols cannot pass',short:'Security Road: Report Cut Sections',
  body:'Tell us which sections of the security roads and kraal access routes are cut or overgrown, so patrols and help can reach people quickly.',
  why:'Patrols that reach a raid fast recover cattle and save lives. Trade follows safe roads.',budget:HASB('security roads are funded through the Ministry of Works'),
  kind:'finite',count:1,unit:'sections reported',steps:[['Photo of the cut or overgrown section',P],['Where it is, and who it affects',N]]},
 {id:'lback',councils:ALL,roles:['lc1','lc2'],mode:'request',prog:'hcd',priority:'High',h:10,live:20,
  title:'New school term: every child back in class',short:'Every Child Back to School',
  body:'Term I opens in February. Announce it at village meetings and churches or mosques. Find children who did not return and talk to their parents.',
  why:'Children out of school are lost skills for the family and the country.',budget:NOB('leaders\' time'),kind:'scale',thr:90,baseLabel:'school-age children in your area',unit:'children back in school',
  steps:[['Announcement at a village meeting',P],['Children followed up who had not returned',HH],['Names of children still at home (for the head teacher)',N]]},
 {id:'lmeal',councils:ALL,roles:['lc2','lc3'],mode:'suggestion',prog:'hcd',priority:'Medium',h:90,
  title:'School meals: agree a plan with parents',short:'School Meals Plan',
  body:'Meet the School Management Committee and parents to agree how pupils get a midday meal (food or a small contribution each term).',
  why:'Hungry children do not learn, and attendance falls.',budget:NOB('parents\' contributions'),kind:'finite',count:1,unit:'schools with a meals plan',
  steps:[['Meeting with parents and the committee',P],['What was agreed',N]]},
 {id:'lmal',councils:ALL,roles:['lc1','lc2'],mode:'request',prog:'hcd',priority:'High',h:34,live:160,
  title:'Malaria vaccine: find children who missed a dose',short:'Malaria Vaccine: Missed Doses',simple:'Children now get a malaria vaccine in 4 doses (at 6, 7, 8 and 18 months). Find the children who missed one.',
  body:'Since April 2025 the malaria vaccine is part of routine immunisation, given in four doses at 6, 7, 8 and 18 months. Ask your health centre which children in your area missed a dose, and help their families go back.',
  why:'Malaria is the leading cause of illness and death of young children in Uganda. The vaccine protects fully only when all four doses are given.',
  budget:HASB('vaccines are free at government health centres'),kind:'scale',thr:90,baseLabel:'children due for a dose',unit:'children brought back for their dose',
  src:'Ministry of Health, malaria vaccine introduction (2 April 2025)',
  steps:[['Ask the health worker which children missed a dose',N],['Homes followed up',HH]]},
 {id:'lhpv',councils:ALL,roles:['lc1','lc2'],mode:'suggestion',prog:'hcd',priority:'Medium',h:96,
  title:'Girls aged 10: one dose of the HPV vaccine',short:'HPV Vaccine for Girls Aged 10',simple:'Girls aged 10 now need only one HPV dose. It protects against cervical cancer. Tell parents.',
  body:'Since 2025 girls aged 10 need only one dose of the HPV vaccine, which protects against cervical cancer. It is given at schools and health centres. Tell parents at village meetings.',
  why:'Cervical cancer kills many Ugandan women. One dose at age 10 prevents most cases.',
  budget:HASB('the vaccine is free'),kind:'finite',count:1,unit:'meetings where parents were told',
  src:'Ministry of Health, routine immunisation update (27 January 2026)',
  steps:[['Parents told at a village meeting',P]]},
 {id:'lbirth',councils:ALL,roles:['lc2','lc3'],mode:'suggestion',prog:'hcd',priority:'Medium',h:100,
  title:'Mothers: give birth at the health centre',short:'Births at the Health Centre',
  body:'Talk to the in-charge about how many mothers deliver at the health centre. Ask mothers what stops them (distance, cost, staff at night) and raise it.',
  why:'Births with a trained health worker save mothers and babies.',budget:NOB('a visit and community talks'),kind:'finite',count:1,unit:'health centres followed up',
  steps:[['Talk with the in-charge',N],['What mothers say stops them',N]]},
 {id:'ldrug',councils:ALL,roles:['lc3','lc5','mp'],mode:'request',prog:'hcd',priority:'High',h:48,
  title:'Medicines: find and report stock-outs',short:'Medicine Stock-outs',
  body:'Ask health centres in your area which basic medicines are out of stock and when supplies last came. Report stock-outs to the District Health Officer.',
  why:'A health centre without medicines sends people away untreated.',budget:HASB('medicines are supplied through National Medical Stores'),kind:'finite',count:3,unit:'health centres checked',
  steps:[['Health centres asked about stock',N],['Stock-outs reported to the District Health Officer',N]]},
 {id:'lwater',councils:ALL,roles:['lc1','lc2'],mode:'request',prog:'hcd',priority:'Medium',h:56,
  title:'Broken water points: get them fixed',short:'Fix Broken Water Points',
  body:'List the boreholes and taps in your area that are broken. Call the water user committee and the hand-pump mechanic, and tell the Sub-county Chief.',
  why:'Clean water close to home keeps children healthy and frees time for work and school.',budget:HASB('borehole repairs are funded through the district water grant'),kind:'finite',count:1,unit:'water points reported',
  steps:[['Photo of the broken water point',P],['Committee and mechanic contacted',N]]},
 {id:'ltree',councils:RURAL,roles:['lc1','lc2','lc3'],mode:'suggestion',prog:'nrecc',priority:'Medium',h:120,
  title:'Plant trees with the first rains',short:'Tree Planting',
  body:'Agree with homes, schools and churches where trees and fruit trees will go. Collect free seedlings from the district forestry office and plant with the first rains.',
  why:'Trees hold soil and water, give fruit and timber, and protect crops.',budget:HASB('free seedlings from the forestry office'),kind:'scale',thr:20,baseLabel:'homes in your area',unit:'homes that planted trees',
  steps:[['Sites agreed',N],['Homes that planted',HH],['Trees planted',P]]},
 {id:'lwet',councils:WET,roles:['lc2','lc3'],mode:'request',prog:'nrecc',priority:'Medium',h:84,
  title:'Wetlands: keep the boundary, use the edge',short:'Protect Wetland Boundaries',
  body:'Walk the wetland edge with the environment officer. Mark the boundary, stop new gardens in the middle, and encourage uses on the edge such as fish ponds or bee keeping.',
  why:'Wetlands store water for dry months and protect against floods.',budget:NOB('a walk with the environment officer'),kind:'finite',count:1,unit:'wetlands walked',
  steps:[['Boundary walk photo',P],['Uses agreed for the edge',N]]},
 {id:'lidle',councils:ALL,roles:['lc3','lc5'],mode:'request',prog:'regional',priority:'High',h:22,live:260,
  title:'Idle facility: get it working',short:'Get an Idle Facility Working',
  body:'Pick one idle or broken facility from the Asset Register in your area. Visit it, meet whoever looks after it, and agree what it needs and by when.',
  why:'A facility already paid for is the cheapest way to grow. Idle, it is money lost.',budget:NOB('a visit; repairs may need a council budget line'),kind:'finite',count:1,unit:'idle facilities followed up',
  steps:[['Photo of the facility today',P],['Who looks after it, and what it needs',N],['Date agreed for it to work again',N]]},
 {id:'lskill',councils:ALL,roles:['lc2','lc3'],mode:'request',prog:'hcd',priority:'Medium',h:76,
  title:'Young people: list them for free skills courses',short:'Youth Skills Courses',
  body:'List young people out of school and work who want to learn a trade. Share the names with the Community Development Officer for free government skilling courses.',
  why:'A skill turns a young person into an earner.',budget:HASB('government skilling hubs and technical institutes'),kind:'finite',count:10,unit:'young people listed',
  steps:[['Young people listed with their consent',N],['List shared with the Community Development Officer',N]]},
 {id:'lirr',councils:RURAL,roles:['lc3','lc2'],mode:'suggestion',prog:'agro',atms:'A',priority:'Medium',h:110,
  title:'Small-scale irrigation: find farmers ready to apply',short:'Small-scale Irrigation',
  body:'Government shares the cost of small irrigation kits. Find farmers with water nearby who are ready to contribute their share, and link them to the district agricultural office.',
  why:'Water in the dry season means harvests all year.',budget:HASB('micro-scale irrigation grant, with a farmer contribution'),unit:'farmers linked',count:5,
  steps:[['Farmers with water nearby who are ready',HH],['Names shared with the district agricultural office',N]]},
 {id:'lmpb',councils:ALL,roles:['mp'],mode:'request',prog:'lor',priority:'High',h:16,live:90,
  title:'Budget hearings: take ground facts to Parliament',short:'Ground Facts for Budget Hearings',
  body:'Pick three facilities from the Asset Register in your constituency that are idle, broken or unchecked. Ask the district what is planned, and raise them in your committee.',
  why:'Ground facts make the budget answer real needs.',budget:NOB('your oversight role'),kind:'finite',count:3,unit:'facilities raised',
  steps:[['Three facilities picked from the register',N],['District response',N],['Raised in committee',N]]},
 {id:'llc5r',councils:ALL,roles:['lc5'],mode:'request',prog:'itis',priority:'Medium',h:64,
  title:'Council: road plan that keeps produce moving',short:'Council Road Plan',
  body:'Ask the District Engineer to table this year\'s road maintenance plan in council. Check it covers the feeder roads farmers use most.',
  why:'Roads chosen by need, not by habit, move the most produce.',budget:HASB('Uganda Road Fund allocation to the district'),kind:'finite',count:1,unit:'road plans tabled',
  steps:[['Plan tabled in council',N],['Feeder roads added or confirmed',N]]},
 {id:'lrdc',councils:ALL,roles:['rdc'],mode:'request',prog:'gov',priority:'Medium',h:44,live:140,
  title:'Monitor schools and health centres this quarter',short:'Quarterly Facility Monitoring',
  body:'Visit at least one school and one health centre in each sub-county this quarter. Record what you find in CivicTrack with a photo.',
  why:'Monitoring government services is the RDC\'s mandate. Facts from the ground speed up fixes.',budget:NOB('the RDC\'s monitoring role'),kind:'finite',count:4,unit:'facilities visited',
  steps:[['Facilities visited',P],['What needs action, and by whom',N]]},
 {id:'lowc',councils:RURAL,roles:['owc'],mode:'directive',prog:'agro',atms:'A',priority:'Medium',h:50,
  title:'Zone crops: demonstration gardens',short:'Zone Crop Demonstration Gardens',
  body:`Set up or check demonstration gardens for the zone crops (${zc}) with model farmers, so neighbours can see and copy.`,
  why:'Farmers copy what they see working next door.',budget:HASB('OWC inputs'),kind:'finite',count:2,unit:'demonstration gardens',
  steps:[['Garden set up or visited',P],['Neighbours who came to learn',HH]]},
 {id:'ltour',councils:['kiruhura','mbale','moroto','hoima'],roles:['lc3','lc2'],mode:'suggestion',prog:'tour',atms:'T',priority:'Low',h:150,
  title:'Tourism: count visitors at your site',short:'Count Tourism Visitors',
  body:'Where there is a park, hill, lake or cultural site, start a monthly visitor count with the site managers and list local businesses that serve visitors.',
  why:'Visitors spend on food, transport and crafts. Sites nobody counts cannot be planned for.',budget:NOB('site managers keep the count'),kind:'finite',count:1,unit:'sites counting visitors',
  steps:[['Site and managers',N],['First month\'s count',N]]},
 {id:'lmine',councils:['moroto','kotido','mbale'],roles:['lc2','lc3'],mode:'request',prog:'extr',atms:'M',priority:'Medium',h:130,
  title:'Minerals: list quarries and mining sites',short:'List Mining Sites',
  body:'List quarries, sand, stone and mining sites in your area, whether they are licensed, and how many local people work there safely.',
  why:'Licensed sites pay royalties to the community and give safer jobs.',budget:NOB('a visit'),kind:'finite',count:1,unit:'sites listed',
  steps:[['Photo of the site',P],['Licensed or not, and local workers',N]]},
 {id:'lcity',councils:CITY,roles:['lc1','lc2','lc3'],mode:'request',prog:'urban',priority:'Medium',h:36,
  title:'Clean markets and drains',short:'Clean Markets and Drains',
  body:'Organise a cleaning day with market vendors and residents. Clear the drains in your area and report places where garbage is not collected.',
  why:'Clean markets sell more, and clear drains stop floods and cholera.',budget:NOB('community time; the council collects garbage'),kind:'finite',count:1,unit:'cleaning days held',
  steps:[['Cleaning day photo',P],['Places where garbage is not collected',N]]}
];
const now=Date.now();
const LIB=L.filter(d=>!d.councils||d.councils.includes(CID)).map(d=>({...d,subs:'all',kind:d.kind||'finite',count:d.count||1,unit:d.unit||'done',
  due:'2027-03-31',by:'OWC Secretariat (sample)',sample:true,lib:true}));
window.MSG_LIB=LIB;
if(typeof calendarFor==='function'){const _cf=calendarFor;calendarFor=function(cid){const ev=_cf(cid),now=Date.now(),add=(f,t,n,w,src)=>{if(new Date(t).getTime()>=now-7*864e5)ev.push({from:f,to:t,t:n,what:w,kind:'Health',st:'real',src})};
  add('2026-10-01','2027-01-31','After the measles–rubella campaign (1–5 Oct 2026)','Find children under 5 who missed the campaign and send them to the health centre','Ministry of Health, measles–rubella campaign 2026');
  add('2027-01-01','2027-12-31','Malaria vaccine in routine immunisation (since 2 Apr 2025)','Children get 4 doses at 6, 7, 8 and 18 months: follow up missed doses','Ministry of Health');
  return ev.sort((a,b)=>a.from.localeCompare(b.from))}}
SEED.directives.push(...LIB);
// Live arrivals: some messages arrive while the leader is using the app, as in a chat.
const IS_HUB=/\/command\//.test(location.pathname);
const LKEY='ctLiveTs';
function liveTs(){try{return JSON.parse(sessionStorage.getItem(LKEY)||'{}')}catch(e){return {}}}
window.liveArrived=id=>!!liveTs()[id];
const _all=allDirectives;
allDirectives=function(D){const A=_all(D),lt=liveTs();
  return A.filter(d=>!d.live||IS_HUB||lt[d.id]).map(d=>d.live&&lt[d.id]?{...d,ts:lt[d.id]}:d).sort((a,b)=>b.ts-a.ts)};
window.liveTick=function(force){if(IS_HUB||typeof S==='undefined'||!S.user)return [];let t0=+sessionStorage.getItem('ctT0')||0;if(!t0){t0=Date.now();sessionStorage.setItem('ctT0',t0)}
  const el=(Date.now()-t0)/1000,lt=liveTs(),fresh=[];
  LIB.filter(d=>d.live&&!lt[d.id]&&(force||el>=d.live)&&dirTargets(d,role(),scope())).forEach(d=>{lt[d.id]=Date.now();fresh.push(d)});
  if(fresh.length)sessionStorage.setItem(LKEY,JSON.stringify(lt));return fresh};
const _dt=dirTargets;dirTargets=function(d,r,s){if(d.councils&&!d.councils.includes(CID))return false;return _dt(d,r,s)};
})();

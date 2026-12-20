/* CivicTrack data · part 5: season calendar (UNMA) and layered, self-driven actions by office along each chain. */

// ---------- Season calendar for Mukono (Lake Victoria basin, two rainy seasons) ----------
// st: 'real' = from a published forecast or statement · 'demo' = typical pattern; official forecast not yet issued
const SEASONS=[
 {id:'sond',from:'2026-09-15',to:'2027-01-10',n:'Second rains · Sep–Dec 2026',stage:'Growing, then harvest',st:'real',
  txt:'Near-normal to above-normal rain, steady from mid to late September, peaking late October to November, possibly lasting into early January 2027 (El Niño).',
  src:'UNMA September–December 2026 outlook, released by the Ministry of Water and Environment (Uganda Radio Network, Daily Star, Aug 2026)'},
 {id:'harv',from:'2026-12-01',to:'2027-01-31',n:'Harvest and drying · Dec 2026–Jan 2027',stage:'Harvest and post-harvest',st:'real',
  txt:'Second-season harvest. Rain may continue into January, so produce must be dried off the ground and stored well. FEWS NET expects slightly above-average January rain in Uganda.',
  src:'UNMA SOND 2026 outlook; FEWS NET East Africa Seasonal Monitor, December 2026'},
 {id:'djf',from:'2027-01-01',to:'2027-02-28',n:'Dry season · Jan–Feb 2027',stage:'Dry season: protect young crops, prepare land',st:'demo',
  txt:'Usually the December–February dry season in Uganda. Time to protect young coffee (bottle drip, mulch), harvest water and prepare land.',
  src:'Typical pattern (UNMA describes Dec–Feb as the dry season). The 2027 monthly outlooks are not yet issued.'},
 {id:'mam',from:'2027-03-01',to:'2027-05-31',n:'First rains · Mar–May 2027',stage:'Pre-planting, then planting',st:'demo',
  txt:'Usually the first rainy season. UNMA normally issues the March–May forecast in February. Get seeds, inputs and PDM enterprises ready before the rains.',
  src:'Typical pattern. UNMA March–May 2027 forecast not yet issued.'}];
const seasonNow=(t=Date.now())=>SEASONS.filter(s=>t>=Date.parse(s.from)&&t<=Date.parse(s.to)+864e5);
const seasonNext=(t=Date.now())=>SEASONS.filter(s=>Date.parse(s.from)>t).slice(0,2);

// ---------- Where each office's impact is strongest, along each chain ----------
// For every cluster: a chain of steps. Each office gets the step closest to its reach. own = can be done without new government money.
// lvl uses RLEVEL (lead/support/monitor). when = season ids when the chain matters most.
const LAYERS=[
 {id:'store',cl:'Production & Value Addition',atms:'A',when:['harv','djf'],n:'Harvest to store and processor',why:'Produce dried and stored well sells for more and is not lost to mould or theft. Facilities only help if farmers use them.',
  steps:{lc1:['lead','Mobilise farmers to dry produce on tarpaulins, not bare ground, and to take it to the store or processing facility. List who will bring how many bags.',true],
   lc2:['lead','Make sure access roads and paths to the store and market are passable: organise community road days and report blocked culverts to the Sub-county Chief.',true],
   lc3:['lead','Make sure the facility works: fuel for the generator if needed, a staff member to receive and record produce, and safety for people\'s produce and the site.',true],
   lc5:['monitor','Put the running costs and maintenance of district facilities in the plan, and follow up idle ones with the CAO.',false],
   mp:['support','Bring buyers, processors and investors to the area; raise idle facilities and feeder roads with ministries and committees.',true],
   rdc:['monitor','Check that government-supplied facilities are open, secure and used.',true],
   owc:['support','Match inputs supplied to storage and processing capacity; follow up use.',true],
   cimic:['monitor','Verify facility use and produce security.',true]}},
 {id:'drip',cl:'Production & Value Addition',atms:'A',when:['djf'],n:'Protect young coffee through the dry season',why:'Young coffee trees die in dry spells. Bottle drip and mulch cost little and save the investment.',
  steps:{lc1:['lead','Visit households with young coffee; help set up bottle drip and mulch. Count trees protected.',true],
   lc2:['support','Gather bottles and mulch across villages; share what works between villages.',true],
   lc3:['support','Arrange an extension worker visit and a demonstration day; link PDM groups.',true],
   lc5:['monitor','Track tree survival across sub-counties.',true],mp:['support','Link farmer groups to coffee buyers and partners.',true],rdc:['monitor','Monitor inputs supplied and survival.',true],owc:['lead','Follow up seedlings supplied: survival and care.',true],cimic:['monitor','Verify survival counts.',true]}},
 {id:'plant',cl:'Production & Value Addition',atms:'A',when:['djf','mam'],n:'Ready before the first rains: seed, planting material and PDM enterprises',why:'Farmers who plant with the first rains get the best harvest. Seed and money must be ready before the rains, not after.',
  steps:{lc1:['lead','List households that need seed or planting material and what they will grow; link them to their PDM group.',true],
   lc2:['lead','Check the parish PDM SACCO and groups are ready to support enterprises; agree an extension visit schedule.',true],
   lc3:['support','Agree extension worker coverage across parishes; follow up input delivery dates.',true],
   lc5:['monitor','Follow up input delivery and extension staffing.',false],mp:['support','Link groups to seed suppliers, buyers and partner programmes.',true],rdc:['monitor','Monitor input delivery.',true],owc:['lead','Plan input delivery to match the rains; tell leaders the dates.',true],cimic:['monitor','Verify deliveries.',true]}},
 {id:'school',cl:'Social Development',atms:'',when:['harv','djf'],n:'Children in school next term; mothers at the health centre',why:'Harvest money can pay school needs before term starts. Antenatal visits save mothers and babies.',
  steps:{lc1:['lead','Remind parents to set aside harvest money for school needs; encourage antenatal visits.',true],
   lc2:['support','Meet head teachers and health workers in the parish; agree parents\' contributions in kind for school meals.',true],
   lc3:['monitor','Follow up staff attendance with the Sub-county Chief; check medicine stock at the health centre.',true],
   lc5:['monitor','Follow up staffing gaps and the Kabanga HC III maternity ward.',false],mp:['monitor','Follow up staffing and facility funding with the ministries.',false],rdc:['monitor','Monitor services.',true],owc:['view','',true],cimic:['monitor','Verify facility use.',true]}},
 {id:'access',cl:'Enablers',atms:'',when:['sond','harv','djf','mam'],n:'Roads, water and power to where people work',why:'A passable road or a working borehole often matters more than a new project.',
  steps:{lc1:['lead','Organise clearing of footpaths and drainage; report broken boreholes and blocked roads.',true],
   lc2:['lead','Keep access roads to farms, stores and markets passable; agree community road days.',true],
   lc3:['lead','Set road maintenance priorities in council; keep water user committees active.',true],
   lc5:['monitor','Use the road maintenance plan and Road Fund on the roads that serve production.',false],
   mp:['monitor','Follow up Kampala–Mukono, Ntenjeru–Bule and power connections to production sites.',false],rdc:['monitor','Monitor road and water works.',true],owc:['view','',true],cimic:['monitor','Verify works on the ground.',true]}},
 {id:'acct',cl:'Governance',atms:'',when:['harv','djf','mam'],n:'Plans, revenue and showing what money did',why:'People pay and take part when they see results. Plans made now decide next year\'s budget.',
  steps:{lc1:['lead','Hold a village meeting: share what revenue paid for; collect priorities for the Parish Development Committee.',true],
   lc2:['lead','Make sure the Parish Development Committee meets and sends priorities on time.',true],
   lc3:['lead','Approve the revenue plan and enablers; publish what was collected and spent.',true],
   lc5:['lead','Take the budget conference priorities into the budget framework paper.',true],
   mp:['monitor','The national Budget Framework Paper goes to Parliament by 31 December: check NDP IV projects for Mukono are funded.',true],rdc:['monitor','Monitor that plans follow national priorities.',true],owc:['view','',true],cimic:['view','',true]}}];
const layersFor=(r,t=Date.now())=>{const now=seasonNow(t).map(s=>s.id);return LAYERS.filter(L=>L.steps[r]&&L.steps[r][0]!=='view').map(L=>({...L,now:L.when.some(w=>now.includes(w))})).sort((a,b)=>(b.now-a.now)||(['lc1','lc2'].includes(r)?(b.cl.startsWith('Production')-a.cl.startsWith('Production')):0))};

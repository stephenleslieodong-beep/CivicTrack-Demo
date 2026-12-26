/* CivicTrack v20, shared (leaders' app and Mission 86 hub): assets organised by NDP IV cluster and programme.
   - New asset type: Stores and processing (milk coolers, silos, warehouses, shea and grain processing, mills, abattoirs).
   - "Roads for produce" is now "Feeder roads (produce to market)".
   - Every asset carries its NDP IV programme and cluster, used by the quarterly check basket and the Mission 86 digest.
   - Idle-facility cases: constants shared by both sides. */

// ---------- types ----------
(function(){if(typeof REG_TYPES==='undefined')return;const m=REG_TYPES.m;delete REG_TYPES.m;
  REG_TYPES.ag={t:'Store or processing',ic:'🏭',n:'Stores and processing'};REG_TYPES.m={t:'Market',ic:'🏪',n:'Markets and landing sites'};
  if(REG_TYPES.rp){REG_TYPES.rp.n='Feeder roads (produce to market)';REG_TYPES.rp.t='Feeder road'}
  const AGRX=/store|silo|warehouse|cooler|cooling|milk collection|process|factory|mill|shea|abattoir|slaughter|hull|ginnery|drying/i;
  (typeof REG!=='undefined'?REG:[]).forEach(it=>{if(it.k==='m'&&AGRX.test(it.n))it.k='ag'})})();

// ---------- researched stores and processing facilities (added to the council's register) ----------
// [name, sub-county or division, what it is, who runs it, status at source, source, type (default: stores and processing)]
const AGS={b22:'MoFPED Budget Monitoring and Accountability Unit, Agro-Industrialisation Programme Annual Monitoring Report FY2022/23',b24:'MoFPED Budget Monitoring and Accountability Unit, Agro-Industrialisation Programme Semi-Annual Monitoring Report FY2024/25',
  naads:'NAADS: milk cooling facilities commissioned for dairy cooperatives',legs:'Ministry of Local Government, Local Economic Growth Support (LEGS) Project'};
const AG_DATA={
 kiruhura:[['Sanga Dairy Farmers Cooperative milk cooler (3,000 litres)','Sanga','Milk cooler','Sanga Dairy Farmers Cooperative Society','',AGS.naads],
   ['Sanga slaughter facility (rehabilitation)','Sanga','Abattoir','','Under construction',AGS.b22+': phase I at 75%, phase II at 20%'],
   ['Silage bankers, Sanga Field Station','Sanga','Feed store (5 bankers of 1,000 tonnes)','NAGRC&DB','',AGS.b22+': built, under defects liability'],
   ['Silage bankers, Nshaara Ranch','','Feed store','NAGRC&DB','',AGS.b22+': 10 completed but not commissioned'],
   ['Kiruhura–Sanga regional mechanisation centre','Sanga','Farm machinery service centre','MAAIF','Under construction',AGS.b22+': about 15% complete'],
   ['Rwendama valley tank','','Valley tank','MAAIF','Under construction',AGS.b24+': behind schedule','w']],
 nakaseke:[['Buwana Milk Collection Centre','Kinyogoga','Milk collection and bulking centre','','',AGS.legs+'; '+AGS.b22+' (then under construction)'],
   ['Kikwata coffee processing plant','','Coffee processing','','',AGS.legs],
   ['Kiwoko maize processing plant','Kiwoko','Maize processing','','',AGS.legs],
   ['Kirema medium-scale irrigation scheme','','Irrigation scheme','MAAIF','Under construction',AGS.b24+': about 86% complete','w'],
   ['Gomero–Migani–Kagongi–Buwana road (33 km)','','','','',AGS.legs,'rp'],
   ['Gayaza–Kalungu–Mityomere community access road','','','','',AGS.legs+'; '+AGS.b22,'rp']],
 bukedea:[['Bukedea milk collection centre','','Milk collection centre','Dairy Development Authority (now MAAIF)','Under construction',AGS.b24+': behind schedule'],
   ['Acomai (Achomai) irrigation scheme','Kamutur','Irrigation scheme (2,200 ha, with Bulambuli)','MAAIF','',AGS.b22+': civil works 40% in July 2023','w']],
 mbale:[['Mbale dairy processing factory','','Dairy processing','Dairy Development Authority (now MAAIF)','Under construction',AGS.b24+': behind schedule (the report also places it in Bukedea; confirm)'],
   ['Mbale–Bungokho regional mechanisation centre','Bungokho','Farm machinery service centre','MAAIF','Under construction',AGS.b22+': about 75% complete']],
 yumbe:[['Yumbe fruit factory (Nilezilla Ltd)','Lodonga','Mango processing (6 tonnes of fresh mangoes an hour)','Jointly owned by FONUS, UDC and Alinga Fruit Farmers Cooperative Society','',AGS.b24+': not operational in the review period']],
 mukono:[['Kyungu small-scale irrigation scheme','','Small-scale irrigation','MAAIF','',AGS.b24+' (sampled site)','w']]};
(function(){if(typeof REG==='undefined'||typeof AG_DATA==='undefined')return;const cid=(window.CT_COUNCIL&&window.CT_COUNCIL.id)||'mukono',L=AG_DATA[cid]||[];
  const subOf=n=>{if(!n||typeof SUBS==='undefined')return '';const k=n.toLowerCase().replace(/[^a-z]/g,'');const s=SUBS.find(x=>(x.n||'').toLowerCase().replace(/[^a-z]/g,'').startsWith(k)||k.startsWith((x.n||'').toLowerCase().replace(/[^a-z]/g,'').slice(0,6)));return s?s.id:''};
  L.forEach((r,i)=>REG.push({id:'rgag'+cid.slice(0,3)+i,k:r[6]||'ag',n:r[0],sub:subOf(r[1]),lvl:r[6]==='rp'?'':(r[2]||''),own:'',work:r[3]||'',km:'',era:null,st0:r[4]||null,note:r[3]?'Run by: '+r[3]:'',src:cid,agsrc:r[5]||''}))})();

// ---------- cluster and programme of an asset ----------
const CL4=[['Production & Value Addition','Production','🌾'],['Enablers','Enablers','🛣️'],['Social Development','Social','🏫'],['Governance','Governance','🏛️']];
const ASSET_PROG20={agro:'agro',market:'agro',landing:'agro',livewater:'agro',road:'itis',energy:'energy',env:'nrecc',water:'hcd',school:'hcd',health:'hcd',secroad:'gov',other:'dpi'};
function assetProg(it){const k=typeof smartKind==='function'?smartKind(it):'other';const p=(typeof PROG!=='undefined'&&PROG[ASSET_PROG20[k]||'dpi'])||{n:'',c:'Governance'};return {kind:k,prog:ASSET_PROG20[k]||'dpi',pn:p.n,cl:p.c,ci:Math.max(0,CL4.findIndex(c=>c[0]===p.c))}}
// ---------- quarter ----------
// Financial-year quarter (the same rule as the leaders' app; defined here so the hub has it too)
function fyQ(t){if(typeof FYQ==='function')return FYQ(t||Date.now());const d=new Date(t||Date.now()),m=d.getMonth(),y=d.getFullYear(),q=m>=6?Math.floor((m-6)/3)+1:Math.floor((m+6)/3)+1,fy=m>=6?`${y}/${String(y+1).slice(2)}`:`${y-1}/${String(y).slice(2)}`;
  return {q,fy,s:new Date(y,Math.floor(m/3)*3,1),e:new Date(y,Math.floor(m/3)*3+3,0,23,59,59),label:`Q${q} FY${fy}`}}
function inQ(ts,q){q=q||fyQ();return !!(q&&ts>=q.s.getTime()&&ts<=q.e.getTime()+864e5)}

// ---------- idle facilities ----------
const IDLE_KINDS=['agro','market','landing','livewater'];
const IDLE_WHY=['No operator, or the contract ended','Operator not paying or not running it','No milk or produce brought in','No power, or generator broken or unfuelled','Equipment broken','No buyer or market for the product','Dispute over ownership or land','Not known yet'];
const IDLE_OP=['A private operator, under contract','A cooperative or farmer group','The district or sub-county','A ministry or agency','Not known'];
const IDLE_SINCE=['Less than a year','1 to 3 years','More than 3 years','Not known'];
const IDLE_MET=['District Production Officer','District Commercial Officer','CAO (contract manager)','LC5 or LC3 chairperson','The operator','Users: cooperative or farmer groups','Dairy Development Authority or ministry office'];
const IDLE_FIX=['Enforce the existing contract','Council re-tenders it to a new operator','Users\' cooperative takes over running it','Repair equipment or restore power','Organise supply (milk or produce) to the facility','Link to a buyer or processor'];
const IDLE_ST=[['Confirm why it is idle','The leader who found it'],['Local talks','OWC with local leaders'],['Solution','Agreed locally, or proposed by OWC'],['Back in use','Confirmed by a leader or OWC'],['Serving people','Confirmed by the next quarter\'s check']];
const idleCases=()=>(typeof XD==='function'?XD('idle',[]):[]);
const idleOpenFor=aid=>idleCases().find(c=>c.aid===aid&&c.stage<=5);
// a case still open after OWC proposed a solution and 60 days passed: Mission 86 may need to decide
const idleNeedsM86=c=>c.stage===4&&!!c.owcProp&&(Date.now()-(c.propTs||c.ts))>60*864e5;

/* CivicTrack indicators, part 2 (v14): precise definitions, a maintenance indicator, and each council's own journey.
   1. Every indicator says exactly what is counted, what counts as a good result, when and how it is measured, and the evidence.
   2. "Kept or improved since the last check" counts maintenance as progress.
   3. Councils are compared on progress toward their OWN targets (council development plan where it has one, otherwise the
      NSI national target), measured against the time gone in the plan: not on who has the highest number. */

// ---------- 1. definitions ----------
const IND_DEF={
 sale_land:{what:'Homes growing at least one crop mainly for sale this season, out of the homes in the villages that replied.',good:'A crop is planted and most of it is meant for sale, not home use.',count:'Homes in villages whose LC1 or LC2 replied (count given in ranges).',when:'During the planting seasons (March–May, September–November).',method:'LC1 and LC2 replies to the zone message; the Parish Chief spot-checks a few gardens.',evidence:'Optional photo of a sample garden.',freq:'Each planting season'},
 coffee_alive:{what:'Coffee (and other tree) seedlings planted this season that are still alive at the check.',good:'Alive: green leaves and not drying out.',count:'Seedlings counted in at least 3 gardens per village.',when:'At least 8 weeks after planting; one count in the dry spell.',method:'LC1 or LC2 count with a range; photo of the gardens.',evidence:'Photo of the counted gardens.',freq:'Twice a year, after each planting season',link:'Seedlings that survive become future coffee production, which the NSI tracks as change in production volume.'},
 extension:{what:'Homes that got farming advice in the last 3 months: from an extension worker, a demonstration garden or a village meeting.',good:'At least one advice contact in the last 3 months.',count:'Homes in the villages covered (LC1 estimate in ranges).',when:'Any time; counted for the last 3 months.',method:'Meetings and demonstration gardens recorded by leaders, plus the LC1 estimate.',evidence:'Meeting record with the number attending.',freq:'Every quarter'},
 road_pass:{what:'Feeder roads in the asset register that a loaded lorry can drive the whole length of after rain.',good:'"Yes". "Dry season only" and "No" count as not passable.',count:'District and community access roads checked this quarter.',when:'Within 3 days after rain where possible.',method:'Leader road check in CivicTrack.',evidence:'Photo of the worst section, stamped with time and place.',freq:'Each rainy season, and after heavy rain'},
 water_work:{what:'Boreholes, protected springs and taps that give water when pumped or opened on the day of the check.',good:'"Yes": water comes when pumped or opened. "Sometimes" and "No" count as not working.',count:'Point water sources in the asset register that were checked.',when:'On the day of the visit.',method:'Leader check in CivicTrack.',evidence:'Photo of the water point, stamped with time and place.',freq:'Every quarter; monthly in the dry season'},
 tank_water:{what:'Valley tanks and dams holding water on the day of the check.',good:'"Full" or "Half". "Low" and "Dry" count as not holding water.',count:'Valley tanks and dams in the asset register that were checked.',when:'Most important in the dry season.',method:'Leader check in CivicTrack.',evidence:'Photo of the water level.',freq:'Monthly in December–March and June–August'},
 sch_teach:{what:'Public primary schools where every teacher on the staff list is present at the time of the visit.',good:'"All staff".',count:'Public primary schools checked.',when:'An unannounced visit during class hours.',method:'Ask the head teacher for the staff list or duty book and count who is present.',evidence:'Number present out of the number on the list.',freq:'Twice a term'},
 sch_meal:{what:'Schools where pupils got a midday meal at school on the day of the visit.',good:'"Yes". "Some" and "No" count as no meal.',count:'Schools checked.',when:'Visit before or at lunchtime.',method:'Leader check; ask the head teacher or the school management committee.',evidence:'Optional photo.',freq:'Twice a term'},
 hc_drugs:{what:'Health centres with all basic medicines in stock on the day: malaria tests and drugs, ORS and zinc, amoxicillin, paracetamol.',good:'"Yes": all of them in stock.',count:'Health centres checked.',when:'On the day of the visit.',method:'Ask the in-charge to show the stock card or the shelf.',evidence:'What was missing, noted.',freq:'Monthly'},
 hc_staff:{what:'Health centres where every health worker on the duty roster for that shift is present.',good:'"All staff".',count:'Health centres checked.',when:'During working hours.',method:'Ask the in-charge for the duty roster and count who is present.',evidence:'Number present out of the number on the roster.',freq:'Monthly'},
 mal_follow:{what:'Children who missed a malaria vaccine dose and have since been brought back for it.',good:'The child got the missed dose (confirmed by the VHT or health worker).',count:'Children on the VHT or health centre list of missed doses.',when:'Within a month of the missed dose.',method:'Leader replies with counts; the health centre register confirms.',evidence:'Count confirmed by the health worker.',freq:'Monthly'},
 back_school:{what:'Out-of-school children followed up by leaders who are back in school.',good:'The child is attending at a check 2 weeks after the follow-up.',count:'Children followed up.',when:'At the start of each term.',method:'Leader replies with counts; the head teacher confirms.',evidence:'Count confirmed by the head teacher.',freq:'Each term'},
 paid:{what:'Schools and health centres where all staff got last month\'s salary.',good:'"Yes, all". "Didn\'t ask" is left out of the count.',count:'Schools and health centres checked.',when:'Any day in the month.',method:'Ask the head teacher or in-charge, who keeps the payroll list.',evidence:'What the head or in-charge said.',freq:'Monthly'},
 maint:{what:'Checked assets where no repairs are needed at the check.',good:'"None seen" under "What needs repair?".',count:'Every asset check with an answer on repairs.',when:'At every check.',method:'Leader check in CivicTrack.',evidence:'Photo of any damage.',freq:'At every check'},
 held:{what:'Assets checked at least twice whose condition was kept or improved since the check before.',good:'Latest status the same or better (Working well › Partly working › Not working).',count:'Assets with two or more checks.',when:'At every check after the first.',method:'CivicTrack compares each check with the one before.',evidence:'The two checks, with their photos.',freq:'At every check'},
 secroad_pass:{what:'Security roads that patrol vehicles can drive through.',good:'"Yes".',count:'Security roads in the asset register checked.',when:'Most important in the rainy season.',method:'Check by CIMIC or the leader.',evidence:'Photo of any cut section.',freq:'Monthly in the rainy season'},
 checked:{what:'Assets in the council\'s register checked at least once this financial-year quarter.',good:'At least one check with answers this quarter.',count:'Every asset in the register.',when:'Within the quarter (July–September, October–December, January–March, April–June).',method:'Counted by CivicTrack.',evidence:'The check itself.',freq:'Every quarter'}
};
// "Young coffee alive" informs production volume, not processed export value (a closer, honest link)
(function(){const c=INDS.find(i=>i.id==='coffee_alive');if(c){c.c='Production & Value Addition';c.nsi='% change in production volumes of priority agricultural commodities: coffee';c.nat='255,171 tonnes of coffee (Annual Agricultural Survey)';c.tgt='—'}
  const m=INDS.findIndex(i=>i.id==='maint');if(!INDS.some(i=>i.id==='held'))INDS.splice(m+1,0,{id:'held',c:'Governance',p:'Development Plan Implementation',ic:'🛡️',n:'Assets kept or improved since the last check',u:'% of assets checked twice or more',
   nsi:'Proportion of public infrastructure maintained in good condition',nat:'—',tgt:'—',good:'up',from:'Every asset check, compared with the one before'});
  INDS.forEach(i=>Object.assign(i,{def:IND_DEF[i.id]||null}))})();
const IND_AREA='The council area. Council figures combine every check in the council; regional and national figures are weighted by population.';
function indBasis(v){if(!v)return 'No data';return v.live>=5?'REAL (from checks and replies)':v.live?`${v.live} live + SAMPLE`:'SAMPLE'}

// ---------- 2. maintenance as progress (live) ----------
const ST_RANK={'Working well':0,'Partly working':1,'Not working':2};
const _il14=indLive;indLive=function(id,ctx){if(id!=='held')return _il14(id,ctx);
  const all=typeof XD==='function'?XD('regChecks',{}):{};let n=0,ok=0;
  Object.values(all).forEach(h=>{const r=(h||[]).filter(c=>ST_RANK[c.status]!=null);if(r.length<2)return;n++;if(ST_RANK[r[0].status]<=ST_RANK[r[1].status])ok++});
  return n?{v:Math.round(ok/n*100),n}:null};

// ---------- 3. each council's own journey ----------
const PLAN_START=Date.UTC(2025,6,1),PLAN_END=Date.UTC(2030,5,30);
const planGone=(t=Date.now())=>Math.max(0,Math.min(1,(t-PLAN_START)/(PLAN_END-PLAN_START)));
const qGone=(t=Date.now())=>{const d=new Date(t),m=d.getMonth(),qs=new Date(d.getFullYear(),Math.floor(m/3)*3,1).getTime(),qe=new Date(d.getFullYear(),Math.floor(m/3)*3+3,1).getTime();return (t-qs)/(qe-qs)};
// Targets the councils published in their own development plans (FY2024/25 baseline → FY2029/30), matched to the closest CivicTrack measure
const IND_OWN={
 road_pass:{kiruhura:[60,70,'Kiruhura DDP IV: district roads in fair-to-good condition'],moroto:[20,45,'Moroto DDP IV: district roads in fair-to-good condition'],nakaseke:[55,69,'Nakaseke DDP IV: earth roads in fair-to-good condition']},
 water_work:{nakaseke:[80,90,'Nakaseke DDP IV: water supply facilities working at spot check']},
 tank_water:{hoima:[80,100,'Hoima DDP IV: water-for-production facilities that work']},
 sale_land:{hoima:[68.6,85,'Hoima DDP IV: households in commercial agriculture'],nakaseke:[35,40,'Nakaseke DDP IV: households outside the subsistence economy (100% − 65% → 100% − 60%)'],mukono:[53.2,69,'Mukono DDP IV: households not dependent on subsistence agriculture (100% − 46.8% → 100% − 31%)']}
};
// Otherwise the national NSI baseline and target, where the booklet gives both
const IND_NSI={sale_land:[31.1,45,'NSI: households not dependent on subsistence agriculture (100% − 68.9% → 100% − 55%)'],water_work:[84,95,'NSI: functionality of rural water sources'],extension:[71,75,'NSI: households that used crop extension services']};
function indTarget(cid,id){const o=(IND_OWN[id]||{})[cid];if(o)return {b:o[0],t:o[1],src:o[2],kind:'own'};
  if(id==='checked')return {b:0,t:100,src:'Every asset checked each quarter',kind:'quarter'};
  // national target as the common destination; each council starts from its own level (SAMPLE estimate until its first quarter of checks)
  const n=IND_NSI[id];if(n){const b=Math.min(n[1]-4,_is14(cid,id,0));return {b,t:n[1],src:n[2].replace(/^NSI:/,'NSI target:')+' · start: this council\'s own starting value (SAMPLE estimate)',kind:'nsi'}}return null}
// SAMPLE values follow each council's own path, so the demo never shows a journey that the plan could not produce
const _is14=indSample;indSample=function(cid,id,wk=0){if(id==='held')return Math.min(95,_is14(cid,'maint',wk)+20);const T=indTarget(cid,id);if(!T||T.kind==='quarter')return _is14(cid,id,wk);
  const f=indHash(cid+id+'j')*2.0-0.35,gone=planGone(),step=(T.t-T.b)*gone*f,v=T.b+step-(6-wk)*(T.t-T.b)*0.004*(f>0?1:-1)+(indHash(id+cid+'w'+wk)-.5)*0.8;
  return Math.max(3,Math.min(97,Math.round(v)))};
const J_LBL={reached:['Target reached','#006b3f'],on:['On course','#008751'],behind:['Behind','#e6a000'],back:['Going backwards','#d90000']};
function indJourney(cid,id,val){const T=indTarget(cid,id);if(!T||val==null)return null;const gone=T.kind==='quarter'?qGone():planGone(),span=T.t-T.b;
  const prog=span?(val-T.b)/span:0,status=val>=T.t?'reached':prog>=gone*0.9?'on':prog>=0?'behind':'back';
  return {...T,val,gone:Math.round(gone*100),prog:Math.round(prog*100),status}}

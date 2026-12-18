/* =====================================================================
   CivicTrack · shared data & demo store (used by the field app and the back end)
   REAL = public record (source shown) · SAMPLE = illustrative · DEMO SCORE = illustrative
   ===================================================================== */

// ---------- National reference ----------
const NAT = {
  gdpNow:69.3, gdpNowShs:'Shs250.4 trn', gdpNowYr:'FY2025/26', gdpSrc:'Budget Speech, 11 Jun 2026',
  rebased:'UBOS rebased GDP (3 Dec 2026) puts FY2025/26 at Shs288.0 trn. Targets below are still on the earlier series.',
  ndp4Target:158, ndp4Yr:'FY2029/30', ndp4Src:'MoFPED: US$158bn economy by FY2029/30',
  tenfold:500, tenfoldYr:2040, tenfoldBase:'US$50bn (FY2023/24)', tenfoldSrc:'MoFPED Tenfold Growth Strategy (Jun 2025)',
  outsideMoney:33, outsideSrc:'President Museveni, Budget Day, 11 Jun 2026',
  visionMoney:90, visionSrc:'NDP IV Strategic Direction (NPA): Vision 2040 target',
  pcNow:1420, pcTarget:2008, growth:9.3, jobs:885000, jobsSrc:'NDP IV Strategic Direction (approved by Cabinet, Mar 2024)',
  goal:'Achieve higher household incomes, full monetisation of the economy, and employment for sustainable socio-economic transformation.',
  theme:'Sustainable Industrialisation for Inclusive Growth, Employment and Wealth Creation',
  budget:{yr:'FY2026/27',theme:'Full Monetisation of Uganda’s Economy through Commercial Agriculture, Industrialisation, Expanding and Broadening Services, Digital Transformation and Market Access',size:'Shs84.4 trn',growth:10.2,src:'Budget Speech, 11 Jun 2026 (Parliament of Uganda)'},
  objectives:['Raise production, productivity and value addition','Develop human capital across the life cycle','Support the private sector to drive growth and create jobs','Build and maintain strategic infrastructure','Strengthen governance, security and the role of the state in development'],
  pop:45905417, lgs:146
};
const MUK = {pop:929224, popSrc:'UBOS Census 2024'};

// ---------- Mukono District money (Vote 899, UGX '000) ----------
const QPR = {
  src:'Mukono District Vote 899 · Quarterly Performance Reports Q3 & Q4 FY2025/26 (mukono.go.ug)',
  receipts:[['Locally raised revenue',3500000,2137750,2957389,'local'],['Discretionary govt transfers',4851282,3639308,4851282,'central'],['Conditional govt transfers',61776483,45907553,61878799,'central'],['Other govt transfers',105851545,21575423,24591865,'central'],['External financing',4915039,2851373,2851373,'donor']],
  total:[180894349,76111406,97130708], spentQ3:60489952, spent:92366393,
  bytype:[['Wage (salaries)',41149746,38989297],['Non-wage recurrent',31340972,29259819],['Domestic development',104087659,23288819],['External financing',4915039,828458]],
  depts:[['Administration',15590694,15539776],['Finance',572037,388409],['Statutory bodies',1155333,1023477],['Production & Marketing',4885859,4483086],['Health',14524472,11847311],['Education',34649453,32957034],['Roads & Engineering',102294624,21761476],['Water',734303,680591],['Natural Resources',4620833,1901406],['Community Based Services',1300096,938382],['Planning',369425,347240],['Internal Audit',191470,177195],['Trade, Industry & Local Devt',604818,321009]],
  lrr:[['Business licences',576766,1063529],['Property-related duties & fees',783221,843636],['Local service tax',457163,628839],['Other fees (e.g. street parking)',1352862,181043],['Rent & rates',205000,109856],['Agency fees',25000,35873],['Liquor licences',6500,27107],['Advertisements',24630,23764],['Local hotel tax',21750,19811],['Animal & crop husbandry levies',20588,12321],['Registration fees',26520,11610]],
  notes:['95% of the salary (wage) budget was paid out.','Education: UGX 1.21bn of wage unspent because teachers were not yet recruited by the District Service Commission.','Production: UGX 0.33bn wage balance due to delayed recruitment.','UWEP: UGX 29.6m received of UGX 30m budgeted (99%).']
};
const CUR = {yr:'FY2026/27', district:193, districtSrc:'CAO Ddamba Henry at the May 2026 handover', mc:66.99, mcSrc:'Mukono Municipal Council Vote 724, Approved Budget FY2026/27'};

// ---------- People ----------
const PH = ['Kato','Mukasa','Ssali','Lubega','Kizza','Nsubuga','Musoke','Kigozi','Ssekandi','Waiswa','Okello','Mugisha','Ssebunya','Wasswa','Kibuuka','Mayanja','Ssempala','Bbosa','Kawuma','Ssenyonga','Lwanga','Mutebi','Kasirye','Ssemakula','Kalule','Nkata','Sserwadda','Tamale','Kyeyune','Ssozi'];
const ph = i => {const s=PH[i%PH.length];return s+' '+s};
const MPS = [
  {n:'Hon. Betty Nambooze Bakireke',seat:'Mukono Municipality',scope:['central','goma']},
  {n:'Hon. Abdallah Kiwanuka',seat:'Mukono County North',scope:['nama','kyampisi','nakisunga']},
  {n:'Hon. Robert Maseruka',seat:'Mukono County South',scope:['ntenjeru','katosi','mpatta','mpunge','koome']},
  {n:'Hon. Sulaiman Kiwanuka',seat:'Nakifuma County',scope:['kasawo','kasawotc','ntunda','nagojje','kimenyedde','seeta','nabbaale','nakifuma','namataba']},
  {n:'Hon. Sheilah Amaniyo',seat:'District Woman Representative',scope:'all'}
];
const LC5 = {n:'Hon. Kato Kato',note:'Placeholder. The LC5 election is before the High Court and no ruling has been reported, so no name is shown.'};
const RDC = {n:'Hajjat Fatuma Ndisaba Nabitaka',note:'Resident District Commissioner, Mukono (Mukono DLG; New Vision).'};
const SUBS = [
  {id:'central',n:'Central Division',co:'Mukono Municipality',p:'Urban · trade · services',lat:.3533,lng:32.7553},
  {id:'goma',n:'Goma Division',co:'Mukono Municipality',p:'Urban · Namanve–Seeta belt',lat:.3480,lng:32.6900},
  {id:'nama',n:'Nama',co:'Mukono County',p:'Peri-urban · mixed farming',lat:.4000,lng:32.7000},
  {id:'kyampisi',n:'Kyampisi',co:'Mukono County',p:'Peri-urban · horticulture',lat:.3000,lng:32.8000},
  {id:'nakisunga',n:'Nakisunga',co:'Mukono County',p:'Rural · Ssezibwa Falls',lat:.3200,lng:32.8600},
  {id:'ntenjeru',n:'Ntenjeru-Kisoga TC',co:'Mukono County',p:'Town council · vanilla · tea',lat:.2300,lng:32.8000,chair:'Mike Kaggwa',chairReal:true},
  {id:'katosi',n:'Katosi TC',co:'Mukono County',p:'Fishing · landing site',lat:.1550,lng:32.8000},
  {id:'mpatta',n:'Mpatta',co:'Mukono County',p:'Lakeside · fisheries',lat:.1900,lng:32.8700},
  {id:'mpunge',n:'Mpunge',co:'Mukono County',p:'Lakeside · fisheries',lat:.2400,lng:32.9200},
  {id:'koome',n:'Koome Islands',co:'Mukono County',p:'Islands · fisheries · tourism',lat:.1000,lng:32.7500},
  {id:'kasawo',n:'Kasawo',co:'Nakifuma County',p:'Rural · coffee',lat:.6000,lng:32.8600},
  {id:'kasawotc',n:'Kasawo TC',co:'Nakifuma County',p:'Town council · produce trade',lat:.5900,lng:32.8500},
  {id:'ntunda',n:'Ntunda',co:'Nakifuma County',p:'Rural · coffee · dairy',lat:.6500,lng:32.8000},
  {id:'nagojje',n:'Nagojje',co:'Nakifuma County',p:'Rural · coffee · tea',lat:.4800,lng:32.9000},
  {id:'kimenyedde',n:'Kimenyedde',co:'Nakifuma County',p:'Rural · mixed farming',lat:.5000,lng:32.7300},
  {id:'seeta',n:'Seeta-Namuganga',co:'Nakifuma County',p:'Rural · coffee',lat:.4200,lng:32.9000},
  {id:'nabbaale',n:'Nabbaale',co:'Nakifuma County',p:'Rural · mixed farming',lat:.4500,lng:32.7300},
  {id:'nakifuma',n:'Nakifuma-Naggalama TC',co:'Nakifuma County',p:'Town council · market hub',lat:.5500,lng:32.7800},
  {id:'namataba',n:'Namataba TC',co:'Nakifuma County',p:'Town council · industrial area',lat:.3900,lng:32.8200}
];
SUBS.forEach((s,i)=>{if(!s.chair)s.chair=ph(i+3)});
const SUB = Object.fromEntries(SUBS.map(s=>[s.id,s]));
const VILLAGES = {"kyampisi":{"Bulijjo":["Nammere","Kalagi-Bulijjo"],"Kabembe":["Kiyunga","Kabembe Nile","Mbaliga","Kikandwa","Namirembe","Kateete"],"Kyabakadde":["Namanganga","Nkonge","Kakoola","Kasala"],"Ddundu":["Kalagala","Buntaba","Nakasajja","Kasayi","Ddundu","Kyoga","Namulaba"],"Ntonto":["Mulungi-Omu","Kasenene","Luguzi"]},"nama":{"Buliika":[],"Kasenge":[],"Katoogo":["Samuuka"],"Mpoma":["Kabula/Kayunga","Mpoma","Nsanvu","Kituba","Kibooba","Lukojja"],"Namubiru":[],"Namawojjolo":["Namawojjolo West","Bwefulumya East","Buligobe Kitawuluzi","Bwefulumya West"]},"koome":{"Bugombe":["Bulago-Kawunguli","Bugombe-Lwazi","Zingoola"],"Busanga":["Kiimi","Kyazimba","Tabaliro","Myende"],"Lwomolo":["Nganga","Kansambwe","Kisigala","Lubembe","Kasenyi","Kakunyu","Buyana","Lwanga-Muto"],"Mubembe":["Lugumba","Misenyi","Kitosi","Namugambe-Kibatila","Batwala","Muwoma","Katolo","Kalyambuzi","Nyanama","Busiro","Maala","Kissu"]},"nakisunga":{"Katente":[],"Kiyoola":["Nassaka","Nakisunga"],"Kyabalogo":["Bugendera","Lusera","Ntakafunvu"],"Namayiba":["Namayiba","Nangwa"],"Namuyenje":["Namuyenje","Kyawambogo"],"Seeta-Nazigo":["Kirondo","Seeta-Nazigo","Kavule"],"Wankoba":["Kerita"],"Kyetume":["Bukasa"]},"mpunge":{"Mpunge":["Mpunge"],"Lulagwe":["Muvo","Lulagwe"],"Mbazi":["Buleebi"],"Ngombere":["Ngombere","Kikubo","Mbeya Island"]},"mpatta":{"Kabanga":["Kabanga","Butere"],"Mpatta":[],"Kiyanja":["Kiyanja","Kisinsi"],"Mubanda":["Lweza","Busoke"],"Mugomba":[],"Nakalanda":["Nakalanda"],"Ttaba":["Buwunga","Makusu"]},"katosi":{"Bunakijja":[],"Nsanja":["Nsanja","Kikuuta"],"Kalengera":["Kalengera A","Kizaala-Buganda"],"Katosi":["Katosi Central"],"Lugazi":["Lugazi"]},"ntenjeru":{"Bugoye":["Bugoye-Lweteega","Kabira","Mirembe-Bunyama"],"Ntenjeru-Ntanzi":["Ntenjeru","Nsumba","Mbajja-Kitawuluzi"],"Ssaayi":["Ssaayi","Kituuza","Bunankanda"],"Terere":["Terere"],"Maziba":[],"Mpumu":["Luga"],"Kisoga":["Kisoga Central","Kisoga B","Kito-Kiganda"]},"kasawo":{"Kakukuulu":["Nkoko/Nakiduduma","Kikube"],"Kasana":["Ndiba","Kiyagi/Kasana"],"Kigogola":["Katete"],"Namaliri":["Nongo","Ndese/Kawututu","Kigulu","Gaavu/Namaliri"]},"kimenyedde":{"Bukasa":["Kawuku","Najja-Kireku","Bukasa","Namakomo"],"Kawongo":["Kawongo","Mayangayanga","Wanjeyo","Wabusanke","Nakibano"],"Kiwafu":["Kisamba-Kirinyabigo","Kiwafu","Kimenyedde","Jumba"],"Nanga":["Magonga-Ziranso","Nanga","Kiyiribwa","Kakakala","Kibiribiri","Girinya"]},"nagojje":{"Kyajja":["Bulanga"],"Nagojje":["Nagojje","Magada"],"Nakibano":["Mangira","Kasokoso","Namasinda","Kasana","Nanfumba"],"Waggala":["Wasswa"]},"seeta":{"Kayini":["Kayini I","Kayini Ii","Kikoma","Nakyeeke"],"Kitale":["Kasiiso","Kakooge","Lusera"],"Kituula":["Kituula","Lugala","Kyanika","Gimbi I","Mbulamuti","Gimbi Ii"],"Namuganga":["Nsagi","Kibbuye","Kyambogo"],"Namanoga":["Bulongo","Mawotto","Namanoga","Nsaabwa A"]},"ntunda":{"Kateete":["Kateete","Kalagala-Namugongo-Happy Times","Bulyanti","Kiteredde"],"Kyabazaala":["Kyabazaala"],"Namayuba":["Namayuba","Ntonto","Walubira"],"Ntunda":["Ntunda","Namukupa"]},"kasawotc":{"Kabimbiri A":["Ssinda"],"Kitovu":["Kigayaza 1","Kitovu"],"Kabimbiri B":["Kikandwa"],"Kasenge":["Kasenge-Agalyawamu"],"Kitale":["Kitale B","Kitale-Busia"],"Kasawo":[]},"nakifuma":{"Bamusuuta-Rural":["Busabala-Mutomata T/C","Bamusuuta","Nalubabwe","Kakakala"],"Nabalanga Rural":[],"Naggalama A":["Kalagi","Kazinga/Kiwebwa/Wabikokoma"],"Nankulabye":["Nakulabye-St John Kaama"],"Makukuba":["Makukuba","Bugereka/Nabbaale I"],"Nakifuma":["Kaama","Nakifuma East","Nakifuma West"],"Bandaali":["Namaliga","Nekoyedde"],"Bubiro":[],"Kigaga-Jomayi":[],"Naggalama B":["Naggalama Town","Naggalama Mission","Lutengo"],"Nakanyonyi-Nabbale":["Nakanyonyi","Bukooza"]},"namataba":{"Namataba A":["Namataba I","Kyawanvubu"],"Namagunga":[],"Namagunga Annex":[],"Namataba B":[]},"goma":{"Bukerere":["Bukerere","Nakagere","Kyesereka","Namasiga","Kiwango","Papaati","Mawangala","Kagala"],"Misindye":["Sonde","Jinja Misindye","Kiwanga-Rwanda","Kkolo"],"Nantabulirwa":["Nantabulirwa","Kasokoso-Sagalankoko","Mawotto"],"Nyenje":["Nyenje","Nsambwe"],"Seeta":["Baggala","Gongobe","Kirowooza","Goshen Land","Gulama"]},"central":{"Nsuube/Kauga":["Nabuti","Upper Kauga","Kyungu","Mukono Hill","Bugujju","Katikolo"],"Ntawo":["Ntawo","Butebe","Nakabago","Mulago","Nasuuti","Lower Kauga","Nsambwe","Industrial Area"],"Namumira/Anthony":["Kitega A","Basiima Kikooza A","Kigombya","Ggunga","Lower Nabuti"],"Ggulu":["Gulu A","Kitete","Hamu Mukasa","Kasangalabi","Ssaza","Ngandu","Colline","Kigombya North"]}};
const TECH = [['Chief Administrative Officer','Administration','Ddamba Henry'],['District Production Officer','Production','Mukulu Fred'],['District Planner','Planning'],['Chief Finance Officer','Finance'],['District Agricultural Officer','Production'],['District Veterinary Officer','Production'],['District Fisheries Officer','Production'],['District Commercial Officer','Trade & Industry'],['District Tourism Officer','Trade & Industry'],['District Engineer','Roads & Engineering'],['District Health Officer','Health'],['District Education Officer','Education'],['District Natural Resources Officer','Environment'],['District Community Development Officer','Community · PDM, YLP, UWEP'],['District Internal Auditor','Accountability'],['PDM District Focal Person','Parish Development Model']].map((t,i)=>({role:t[0],dept:t[1],n:t[2]||ph(i+7),real:!!t[2]}));

// ---------- NDP IV ----------
const PROGS = [['agro','Agro-Industrialisation','Production & Value Addition','A'],['extr','Sustainable Extractives Industry','Production & Value Addition','M'],['tour','Tourism Development','Production & Value Addition','T'],['psd','Private Sector Development','Production & Value Addition',''],['manu','Manufacturing','Production & Value Addition','M'],['innov','Innovation, Technology Development & Transfer','Enablers','S'],['nrecc','Natural Resources, Environment, Climate Change, Land & Water','Enablers',''],['itis','Integrated Transport Infrastructure & Services','Enablers',''],['energy','Sustainable Energy Development','Enablers',''],['digital','Digital Transformation','Enablers','S'],['urban','Sustainable Urbanisation & Housing','Social Development',''],['hcd','Human Capital Development','Social Development',''],['regional','Regional Development','Social Development',''],['pst','Public Sector Transformation','Governance',''],['gov','Governance & Security','Governance',''],['aoj','Administration of Justice','Governance',''],['lor','Legislation, Oversight & Representation','Governance',''],['dpi','Development Plan Implementation','Governance','']].map(([id,n,c,atms])=>({id,n,c,atms}));
const PROG = Object.fromEntries(PROGS.map(p=>[p.id,p]));
const CLUSTERS = ['Production & Value Addition','Enablers','Social Development','Governance'];
const ATMS = {
  A:{n:'Agro-Industrialisation',c:'#1f8a4c'},
  T:{n:'Tourism',c:'#1d5fa8'},
  M:{n:'Mineral-based Industrialisation',c:'#8a5800'},
  S:{n:'Science, Technology & Innovation',c:'#c8102e'}
};

// ---------- ATMS deep content (fixed pattern: has / missing / do / done) ----------
const CHAINS = {
  coffee:{n:'Coffee (Robusta)',ic:'☕',where:'Nakifuma County sub-counties (indicative, to be mapped by LC1 surveys)',subs:['nagojje','kasawo','ntunda','seeta','kimenyedde','nabbaale'],
    stages:[['Farm','UCDA spacing is 10 ft × 10 ft, about 450 trees per acre. Establishing an acre costs about UGX 4.7m over the first 2 years.'],['Post-harvest','Dry on tarpaulins or raised racks, never on bare ground. Selling wet coffee at the farm gate loses value.'],['Processing','Kyagalanyi Coffee operates in Namanve industrial park.'],['Market','Export crop; 1.8 million Ugandan households grow coffee.']],
    missing:['Drought losses on farms with no water plan','Wet coffee sold at the farm gate','Old trees needing stumping and rehabilitation'],src:'UCDA (ugandacoffee.go.ug); Uganda Investment Authority'},
  tea:{n:'Tea',ic:'🍃',where:'Namanyama Tea Estate (Nagojje) and Kiwafu Tea Estate (Ntenjeru-Kisoga)',subs:['nagojje','ntenjeru'],
    stages:[['Farm','Estates plus outgrowers around them.'],['Post-harvest','Green leaf must reach a factory within hours of plucking.'],['Processing','Saran Agro Investments packs black tea in Namanve.'],['Market','Domestic and export.']],
    missing:['Outgrower leaf-collection roads','Factory intake data not yet loaded'],src:'Electoral Commission polling register (estate names); Daily Monitor'},
  vanilla:{n:'Vanilla',ic:'🌿',where:'Ntenjeru area: long-established, documented in Makerere research',subs:['ntenjeru'],
    stages:[['Farm','Needs shade, mulch, manure and hand pollination.'],['Post-harvest','Curing adds most of the value; early picking and theft lower the grade.'],['Processing','Curing and export processors not yet listed.'],['Market','High-value export; prices swing a lot.']],
    missing:['Early harvesting and theft','Farmers dropping out when prices fall'],src:'Makerere University research on vanilla in Mukono'},
  cocoa:{n:'Cocoa',ic:'🍫',where:'District-wide (locations to be mapped)',subs:[],
    stages:[['Farm','A peer-reviewed study names Mukono, with Bundibugyo, as a major cacao-growing area.'],['Post-harvest','Fermentation and drying decide the grade and price.'],['Processing','Processors not yet listed.'],['Market','Export.']],
    missing:['Fermentation quality','Certified seedlings supply'],src:'PMC (NIH) cacao study; Daily Monitor / NaCORI Kituza'},
  dairy:{n:'Dairy (smallholder)',ic:'🐄',where:'All rural sub-counties',subs:[],
    stages:[['Farm','Many homes keep 1–2 cows. Village surveys count milking and selling households.'],['Post-harvest','Milk collection and cooling.'],['Processing','Processors not yet listed.'],['Market','Household food security first, surplus for sale.']],
    missing:['How many 1–2 cow homes sell surplus milk','Collection points and cooling'],src:'CivicTrack village surveys'},
  fish:{n:'Fisheries',ic:'🐟',where:'Katosi, Koome Islands, Mpatta, Mpunge',subs:['katosi','koome','mpatta','mpunge'],
    stages:[['Farm','Lake Victoria capture fisheries and cage farming.'],['Post-harvest','Landing-site hygiene, ice, smoking and drying.'],['Processing','Processors not yet listed.'],['Market','Local, regional and export.']],
    missing:['Landing-site hygiene','Cold chain'],src:'Mukono DLG; field reports'}
};
const SITES = [
  {id:'ssezibwa',n:'Ssezibwa Falls',sub:'nakisunga',real:true,has:['Buganda Kingdom cultural heritage site, about 2 km off the Kampala–Jinja highway near Kayanja','Co-owned by Buganda Kingdom and the Anglican Church','More than 120 bird species; nature walks'],
    missing:['About 10 tourists a day is low for a site this close to Kampala','River Ssezibwa water levels are dropping','No visitor numbers reported to the district'],src:'Mukono DLG; Daily Monitor'},
  {id:'koome',n:'Koome Islands & Lake Victoria shoreline',sub:'koome',real:true,has:['Island fishing communities and landing sites','Lakeside leisure potential'],
    missing:['UGX 1.96bn UNCDF solar mini-grid funds received but not yet spent','No eco-tourism facilities recorded'],src:'Mukono DLG Q4 FY2025/26 report'}
];
const NAMANVE = {
  facts:[['2,200 acres','park size'],['303','investors allocated land'],['200,000','direct jobs projected at full build-out'],['51%','progress on park road works (2026)']],
  src:'Uganda Investment Authority; Daily Monitor (2026)',
  firms:[
    ['Agro-processing','Kyagalanyi Coffee','Coffee processing & export','UIA'],
    ['Agro-processing','Saran Agro Investments','Black tea packing','Daily Monitor'],
    ['Agro-processing','Victoria Seeds','Seed processing','Daily Monitor'],
    ['Agro-processing','Century Bottling Co. (Coca-Cola)','Beverages','Daily Monitor'],
    ['Mineral-based','Roofings Group steel plant','Steel (Shs466bn plant)','Daily Monitor'],
    ['Mineral-based','Steel and Tube Industries','Steel products','UIA'],
    ['Manufacturing','Hygeia International','Diapers & hygiene products','New Vision'],
    ['Oilseeds','Simsim / oilseed buyers','Reported by local leaders, not yet confirmed',''],
    ['Stone & minerals','Granite / stone processors','Reported by local leaders, not yet confirmed','']
  ],
  issues:['Park road works at about 51% with less than a year to project end','No public toilets for workers (Daily Monitor, Oct 2026)']
};
const INSTITUTES = [['Namataba Technical Institute','Namataba TC · government technical institute'],['Mukono Technical Business Institute','Nakifuma-Naggalama TC · vocational & technical'],['Uganda Christian University','Mukono Central · chartered university'],['Vision for Africa Vocational Training Institute','DIT-registered assessment centre'],['Zolikon Vocational Training Centre','DIT-registered assessment centre'],['St. Maria Goretti Girls Skills Technical Centre','DIT-registered assessment centre'],['Mother Kevin Vocational Training Institute','DIT-registered assessment centre'],['Baroma International Vocational Institute','DIT modular assessment centre'],['Mengo Zonal Presidential Industrial Skilling Hub','Kayunga · takes Mukono youth in intakes']];
const IRR = {trees:450,src:'Spacing: UCDA (10 ft × 10 ft ≈ 450 Robusta trees/acre). Drip kits: about UGX 8–10m per acre (Harvest Money). Subsidy: UgIFT micro-scale irrigation pays 25–75% of equipment, capped at UGX 7.2m per acre (MAAIF/MoFPED).'};
const LOCAL_RULE = 'PPDA reservation guidelines aim to raise the use of local labour, goods and services. Road works up to UGX 15bn are reserved for national or resident firms, and foreign contractors on road contracts above UGX 45bn must subcontract at least 30% locally. No rule makes a contractor hire a particular village’s casual workers, but leaders can recommend them.';

// ---------- Projects ----------
const PROJECTS = [
  {id:'p1',n:'Ntenjeru–Mpatta road upgrade · Phase 2 (10.5 km)',prog:'itis',sub:'ntenjeru',impl:'Mukono DLG · Roads & Engineering',fund:'Other govt transfers (GKMA)',type:'road',status:'ongoing',paid:9753.96,casual:60,src:'real'},
  {id:'p2',n:'Mpatta–Bule road upgrade · Phase 1 (7.8 km)',prog:'itis',sub:'mpatta',impl:'Mukono DLG · Roads & Engineering',fund:'Other govt transfers (GKMA)',type:'road',status:'ongoing',paid:5050.05,casual:45,src:'real'},
  {id:'p3',n:'Kisakombe swamp crossings & channels',prog:'itis',sub:'district',impl:'Mukono DLG · Roads & Engineering',fund:'Other govt transfers',type:'road',status:'ongoing',paid:3382.06,casual:25,note:'Advance payment',src:'real'},
  {id:'p4',n:'Mechanised road maintenance · 91.4 km (10 roads)',prog:'itis',sub:'district',impl:'Mukono DLG · Roads',fund:'Uganda Road Fund',type:'road',status:'completed',paid:563.13,src:'real'},
  {id:'p5',n:'6 classrooms with furniture (Seeta Nazigo C/U, Buleebi, Buyita UMEA P/S)',prog:'hcd',sub:'nakisunga',impl:'Mukono DLG · Education',fund:'Conditional transfers',type:'facility',status:'completed',paid:503.39,src:'real',outcome:true},
  {id:'p6',n:'8 VIP latrines in UPE schools',prog:'hcd',sub:'district',impl:'Mukono DLG · Education',fund:'Conditional transfers',type:'facility',status:'completed',paid:444.10,src:'real',outcome:true},
  {id:'p7',n:'Katoogo Health Centre IV · operating theatre',prog:'hcd',sub:'nama',impl:'Mukono DLG · Health',fund:'Conditional transfers',type:'facility',status:'completed',paid:null,note:'Commissioned as HC IV by the RDC (New Vision)',src:'real',outcome:true},
  {id:'p8',n:'Koome solar mini-grid (UNCDF)',prog:'energy',sub:'koome',impl:'Mukono DLG · PPP unit',fund:'UNCDF (external)',type:'facility',status:'delayed',paid:0,recv:1959.96,note:'Funds received, agreement under PPP review, carried forward',src:'real',casual:20},
  {id:'p9',n:'Ntunda–Kyazabala piped water scheme',prog:'nrecc',sub:'ntunda',impl:'Mukono DLG · Water',fund:'Conditional transfers',type:'water',status:'completed',paid:null,src:'real',outcome:true},
  {id:'p10',n:'3 boreholes (Nagojje & Mpatta) + 18 rehabilitated',prog:'nrecc',sub:'nagojje',impl:'Mukono DLG · Water',fund:'Conditional transfers',type:'water',status:'completed',paid:null,src:'real',outcome:true},
  {id:'p11',n:'District administration block renovation',prog:'pst',sub:'central',impl:'Mukono DLG · Administration',fund:'Discretionary transfers',type:'facility',status:'ongoing',paid:null,src:'real',casual:15},
  {id:'p12',n:'Namataba Technical Institute',prog:'hcd',sub:'namataba',impl:'Ministry of Education & Sports',fund:'Central Government',type:'facility',status:'completed',paid:null,src:'real',outcome:true,note:'Government-built (about Shs6.2bn, New Vision). Monitor enrolment and use.'},
  {id:'p13',n:'Namanve industrial park road works',prog:'manu',sub:'goma',impl:'Ministry of Finance / UIA',fund:'UK Export Finance loan',type:'road',status:'delayed',paid:null,src:'real',casual:80,note:'Reported at 51% with less than a year to project end (Daily Monitor, 2026).'},
  {id:'p14',n:'Government produce store (post-harvest)',prog:'agro',sub:'nagojje',impl:'Production Dept',fund:'Development partner, handed over to LG',type:'facility',status:'idle',paid:null,src:'sample',outcome:true},
  {id:'p15',n:'Coffee seedling & PDM enterprise cluster',prog:'agro',sub:'kasawo',impl:'MAAIF / PDM SACCOs',fund:'PDM revolving fund',type:'enterprise',status:'ontrack',paid:null,src:'sample'},
  {id:'p16',n:'Katosi fish landing site upgrade',prog:'agro',sub:'katosi',impl:'MAAIF · Fisheries',fund:'Central Government',type:'facility',status:'delayed',paid:null,src:'sample',casual:30}
];
const PJ = Object.fromEntries(PROJECTS.map(p=>[p.id,p]));
const ST = {ongoing:['Ongoing','c-blue'],ontrack:['On Track','c-ok'],delayed:['Delayed','c-warn'],stalled:['Stalled','c-bad'],completed:['Completed','c-ok'],idle:['Completed · Idle','c-bad']};
const RSTAT = [['ontrack','On track'],['delayed','Delayed'],['stalled','Stalled / abandoned'],['completed','Completed – in use'],['idle','Completed – idle (white elephant)'],['issue','Community issue / request']];
const OUTCOMES = ['Staff present at time of visit','Staff paid this month (confirmed)','Users present (patients / pupils / farmers)','Facility in active use','Equipment & utilities functional','Maintenance problems observed'];
const ACTIONS = [['meeting','Convened a meeting'],['farm','Farm visit'],['site','Site visit'],['recommend','Recommended local workers'],['followup','Followed up with an office'],['mobilise','Mobilised a group (PDM, Emyooga…)'],['cleanup','Community clean-up / drainage work']];
const ISSUES = [['drainage','Drainage & flooding','urban'],['sanitation','Sanitation & toilets','hcd'],['waste','Garbage & waste','urban'],['water','Water point broken','nrecc'],['road','Road damage','itis'],['other','Other','gov']];

// ---------- Seeded demo activity ----------
const H=3600e3;
const SEED = {
  reports:[
    {k:'project',pj:'p1',prog:'itis',st:'ontrack',by:'LC3 Chairperson · Ntenjeru-Kisoga TC',role:'lc3',sub:'ntenjeru',t:'Base course laid on 3 km',d:'Contractor on site, culverts at Kisoga junction. Dust a problem near schools.',oc:[],h:4},
    {k:'project',pj:'p7',prog:'hcd',st:'completed',by:'LC2 Chairperson · Katoogo',role:'lc2',sub:'nama',t:'Theatre built, no anaesthetist yet',d:'Building complete and equipped. Caesarean cases still referred to Mukono.',oc:[0,1,5],h:7},
    {k:'project',pj:'p14',prog:'agro',st:'idle',by:'OWC Focal Officer · Nagojje',role:'owc',sub:'nagojje',t:'Store locked during harvest',d:'Farmers selling wet coffee at the farm gate. No management committee.',oc:[5],h:9},
    {k:'project',pj:'p8',prog:'energy',st:'delayed',by:'CIMIC Officer · Mukono County',role:'cimic',sub:'koome',t:'No works on site',d:'Islanders still on diesel generators. Local leaders unaware of the funds.',oc:[],h:22},
    {k:'farm',chain:'coffee',prog:'agro',sub:'kasawo',village:'Nongo',by:'LC1 Chairperson · Nongo',role:'lc1',t:'Farm visit · 2-acre coffee farm',d:'About 30% of young trees lost in the dry spell. Farmer interested in bottle drip for new plantings.',fv:{acres:2,trees:900,dead:270,water:'None'},h:12},
    {k:'issue',issue:'sanitation',prog:'hcd',sub:'goma',by:'LC2 Chairperson · Bukerere Ward',role:'lc2',t:'Namanve workers have no public toilets',d:'Workers using bushes and polythene bags near factory gates.',h:15},
    {k:'survey',prog:'agro',sub:'kasawo',village:'Nongo',by:'LC1 Chairperson · Nongo',role:'lc1',t:'Village survey · Nongo',sv:{hh:142,cattle:38,milking:21,selling:9,coffee:96,pdm:58,emyooga:12,ylp:4,uwep:6,money:71},h:30},
    {k:'jobs',prog:'manu',sub:'goma',by:'LC3 Chairperson · Goma Division',role:'lc3',t:'Jobs logged · Namanve factories',jobs:64,d:'64 local youth hired this month (factory HR list seen).',h:26}
  ],
  actions:[
    {a:'meeting',chain:'coffee',atms:'A',sub:'kasawo',by:'LC3 Chairperson · Kasawo',role:'lc3',t:'Coffee farmers meeting on drought response',d:'48 farmers attended. Agreed to try bottle drip on new plantings and to ask the DAO for a demonstration.',n:48,h:20},
    {a:'recommend',pj:'p1',atms:'',sub:'ntenjeru',by:'LC3 Chairperson · Ntenjeru-Kisoga TC',role:'lc3',t:'Recommended 25 local workers to contractor',d:'List from LC1s of 4 wards. All listed people agreed to be listed.',n:25,resp:'12 hired',h:40},
    {a:'site',site:'ssezibwa',atms:'T',sub:'nakisunga',by:'LC3 Chairperson · Nakisunga',role:'lc3',t:'Joint visit to Ssezibwa Falls with site managers',d:'Agreed to start a monthly visitor count and a river-bank clean-up.',n:9,h:50}
  ],
  rev:[
    {id:'v1',unit:'katosi',src:'Fish landing & market dues',wk:'Week 50 · 7–13 Dec 2026',confs:[{by:'Town Clerk office (sample)',role:'tech',amt:4.82},{by:'LC1 Chairperson · Katosi Central',role:'lc1',amt:4.80},{by:'CIMIC Officer',role:'cimic',amt:4.85}],official:null},
    {id:'v2',unit:'central',src:'Mukono central market dues',wk:'Week 50 · 7–13 Dec 2026',confs:[{by:'Division revenue office (sample)',role:'tech',amt:11.4}],official:null},
    {id:'v3',unit:'kasawotc',src:'Produce cess & trading licences',wk:'Week 50 · 7–13 Dec 2026',confs:[{by:'LC3 Chairperson · Kasawo TC',role:'lc3',amt:2.10},{by:'LC2 Chairperson · Kitovu Ward',role:'lc2',amt:1.30}],official:null},
    {id:'v4',unit:'goma',src:'Business licences (Seeta, Bukerere)',wk:'Week 49 · 30 Nov–6 Dec 2026',confs:[{by:'Division revenue office (sample)',role:'tech',amt:18.6},{by:'LC3 Chairperson · Goma',role:'lc3',amt:18.6}],official:18.6}
  ],
  sal:[
    {id:'w1',fac:'Katoogo HC IV',sub:'nama',q:'Staff paid for November & on duty',confs:[{by:'LC2 Chairperson · Katoogo',role:'lc2',ok:true},{by:'In-charge (sample)',role:'tech',ok:true}]},
    {id:'w2',fac:'Seeta Nazigo C/U P/S',sub:'nakisunga',q:'Teachers paid & present',confs:[{by:'LC1 Chairperson · Seeta-Nazigo',role:'lc1',ok:true}]},
    {id:'w3',fac:'Kojja HC IV',sub:'ntenjeru',q:'Staff paid & present',confs:[{by:'LC3 Chairperson · Ntenjeru-Kisoga',role:'lc3',ok:true},{by:'CIMIC Officer',role:'cimic',ok:false,note:'2 of 9 nurses absent'}]}
  ]
};
const ALERTS = [
  {id:'a1',at:6,t:'Road works active · Ntenjeru–Mpatta',b:'UGX 9.75bn already paid on Phase 2. Visit, compare progress with what has been paid, and recommend local casual workers.',pj:'p1',k:'Verify'},
  {id:'a2',at:40,t:'Harvest season · post-harvest check',b:'Coffee harvest in Nakifuma County. Is the Nagojje produce store open and in use?',pj:'p14',k:'Check'},
  {id:'a3',at:80,t:'Koome solar mini-grid · funds idle',b:'UGX 1.96bn received from UNCDF and carried forward. What is happening on the ground?',pj:'p8',k:'Report'}
];

// ---------- Shared demo store (same browser, both tools) ----------
const DBKEY='ctMukonoDB3';
const DB = {
  blank:()=>({reports:[],actions:[],rev:[],sal:[],reqs:[],verif:{},revConf:{},salConf:{},recResp:{},reqAns:{},revOfficial:{},onDuty:{},dutyLog:[],directives:[],dirResp:{}}),
  load(){try{return Object.assign(DB.blank(),JSON.parse(localStorage.getItem(DBKEY))||{})}catch(e){return DB.blank()}},
  save(d){try{localStorage.setItem(DBKEY,JSON.stringify(d));return true}catch(e){return false}},
  reset(){localStorage.removeItem(DBKEY)}
};
const T0=Date.now();
function allReports(D){return [...D.reports,...SEED.reports.map((r,i)=>({...r,id:'s'+i,ts:T0-r.h*H,photos:[],sample:true}))].sort((a,b)=>b.ts-a.ts)}
function allActions(D){return [...D.actions,...SEED.actions.map((r,i)=>({...r,id:'sa'+i,ts:T0-r.h*H,sample:true}))].sort((a,b)=>b.ts-a.ts)}
function allRev(D){return [...D.rev,...SEED.rev.map(x=>({...x,sample:true}))].map(x=>({...x,official:D.revOfficial[x.id]??x.official,confs:[...x.confs,...(D.revConf[x.id]||[])]}))}
function allSal(D){return [...D.sal,...SEED.sal.map(x=>({...x,sample:true}))].map(x=>({...x,confs:[...x.confs,...(D.salConf[x.id]||[])]}))}
function confidence(confs,official){
  if(!confs.length)return ['Requested','c-blue',0];
  const base=official??confs[0].amt;const roles=new Set();let dis=false;
  confs.forEach(c=>{if(c.amt==null)return;if(Math.abs(c.amt-base)/base>.05)dis=true;else roles.add(c.role)});
  if(dis)return ['Disputed','c-bad',1];if(official!=null)return ['Confirmed','c-ok',4];
  return roles.size>=3?['Strong','c-ok',3]:roles.size===2?['Corroborated','c-blue',2]:['Reported','c-warn',1];
}
function salConf(confs){const no=confs.filter(c=>!c.ok).length,r=new Set(confs.filter(c=>c.ok).map(c=>c.role)).size;if(no)return['Issue Raised','c-bad',1];return r>=3?['Strong','c-ok',3]:r===2?['Corroborated','c-blue',2]:['Reported','c-warn',1]}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bn=k=>(k/1e6).toFixed(k>=1e8?1:2);
const pct=(a,b)=>b?Math.round(a/b*100):0;
const ago=ts=>{const m=Math.round((Date.now()-ts)/60000);return m<1?'just now':m<60?m+' min ago':m<1440?Math.round(m/60)+' h ago':Math.round(m/1440)+' d ago'};
const demoScore=n=>{let h=0;for(const c of String(n))h=(h*31+c.charCodeAt(0))>>>0;return 92+h%8};
const scoreHTML=n=>`<div class="score">${demoScore(n)}%<small>DEMO SCORE</small></div>`;
const bars=n=>`<span class="conf">${[1,2,3,4].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}</span>`;
const initials=s=>{const h=String(s).split('·')[0].trim(),m=h.match(/^(LC\d|CIMIC|OWC|RDC)/);if(m)return m[1].slice(0,3);return h.replace(/^(Hon\.|Hajjat|Maj\.)\s*/,'').split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase()||'•'};
const subName=id=>id==='district'?'District-wide':(SUB[id]?.n||'');
const progOf=r=>r.prog||PJ[r.pj]?.prog||'';
const atmsOf=r=>r.atms||PROG[progOf(r)]?.atms||'';
const jobsShare=()=>Math.round(NAT.jobs*MUK.pop/NAT.pop);
const usd=v=>'US$'+v+'bn';

// ---------- Directives (Command Centre → field) ----------
const ROLE_NAMES={lc1:'LC1',lc2:'LC2',lc3:'LC3',lc5:'LC5',rdc:'RDC',mp:'MPs',cimic:'CIMIC',owc:'OWC'};
const COFFEE_BELT=['kasawo','kasawotc','ntunda','nagojje','kimenyedde','seeta','nabbaale','nakifuma','namataba'];
const DIR_TEMPLATES={
  drip:{title:'Dry spell: bottle-drip drive for young coffee trees',body:'Rains are delayed and young coffee trees are drying. LC1s and LC2s: mobilise willing farmers to set up bottle drip on young trees (one bottle per tree, refilled 2–3 times a week). LC3s and town councils: agree with garbage collection units to gather clean used plastic bottles and pass them to farmer groups at low cost. OWC: support with seedlings and advice. Report farmers reached, bottles collected and trees covered.',roles:['lc1','lc2','lc3','owc'],subs:COFFEE_BELT,atms:'A',chain:'coffee',priority:'High',metrics:['Farmers reached','Bottles collected','Trees covered']},
  drainage:{title:'Clear drainage before the rains',body:'Organise community clean-ups of blocked drains in trading centres and markets. Work with town council garbage units. Report drains cleared and people involved.',roles:['lc1','lc2','lc3'],subs:['central','goma','nakifuma','kasawotc','katosi','ntenjeru','namataba'],atms:'',chain:'',priority:'Medium',metrics:['Drains cleared','People involved','Bags of waste removed']},
  store:{title:'Open post-harvest stores for the coffee harvest',body:'Check every government or group produce store in your area. Make sure it is open, clean and managed during the harvest. Report stores checked and farmers using them.',roles:['lc3','owc','cimic'],subs:COFFEE_BELT,atms:'A',chain:'coffee',priority:'High',metrics:['Stores checked','Stores in use','Farmers using them']}
};
SEED.directives=[{id:'d1',...DIR_TEMPLATES.store,due:'2026-12-31',by:'Command Centre (sample)',h:30}];
SEED.dirResp={d1:[
  {by:'LC3 Chairperson · Kasawo',role:'lc3',sub:'kasawo',status:'Done',m:[2,2,310],note:'Both stores open; farmers drying on tarpaulins before storage.',h:20},
  {by:'OWC Focal Officer · Nagojje',role:'owc',sub:'nagojje',status:'In progress',m:[3,1,120],note:'Nagojje store reopened; management committee being formed.',h:16},
  {by:'LC3 Chairperson · Seeta-Namuganga',role:'lc3',sub:'seeta',status:'In progress',m:[1,0,0],note:'Store found locked; key still with the former committee.',h:10},
  {by:'CIMIC Officer · Nakifuma County',role:'cimic',sub:'ntunda',status:'Acknowledged',m:[0,0,0],note:'Visiting Ntunda stores this week.',h:5}
]};
function allDirectives(D){return [...D.directives,...SEED.directives.map(d=>({...d,ts:T0-d.h*H,sample:true}))].sort((a,b)=>b.ts-a.ts)}
function dirResponses(D,id){const seed=(SEED.dirResp[id]||[]).map((r,i)=>({...r,id:id+'s'+i,ts:T0-r.h*H,sample:true}));return [...(D.dirResp[id]||[]),...seed].sort((a,b)=>b.ts-a.ts)}
function latestByLeader(rs){const m={};rs.slice().sort((a,b)=>a.ts-b.ts).forEach(r=>m[r.by]=r);return Object.values(m)}
function expectedFor(d){const subs=d.subs==='all'?SUBS.map(s=>s.id):d.subs;let n=0;
  d.roles.forEach(r=>{if(r==='lc1')n+=subs.reduce((a,s)=>a+Math.max(1,Object.values(VILLAGES[s]||{}).flat().length),0);
   else if(r==='lc2')n+=subs.reduce((a,s)=>a+Math.max(1,Object.keys(VILLAGES[s]||{}).length),0);
   else if(r==='lc3')n+=subs.length;else if(r==='mp')n+=MPS.filter(m=>m.scope==='all'||m.scope.some(x=>subs.includes(x))).length;else n+=1});return n}
function dirTargets(d,role,scopeIds){return d.roles.includes(role)&&(d.subs==='all'||d.subs.some(s=>scopeIds.includes(s)))}
const DSTAT=[['Acknowledged','c-blue'],['In progress','c-warn'],['Done','c-ok']];

/* =====================================================================
   CivicTrack · shared data & demo store (used by the field app and the back end)
   REAL = public record (source shown) · SAMPLE = illustrative · DEMO SCORE = illustrative
   ===================================================================== */

// ---------- National reference ----------
const NAT = {
  gdpNow:69.3, gdpNowShs:'Shs288 trn (rebased; Shs250.4 trn before)', gdpNowYr:'FY2025/26', gdpSrc:'UBOS rebased GDP, Dec 2026; Budget Speech, 11 Jun 2026',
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
  {n:'Hon. Sulaiman Kiwanuka',seat:'Nakifuma County',scope:['kasawo','kasawotc','ntunda','nagojje','kimenyedde','seeta','nakifuma','namataba']},
  {n:'Hon. Sheilah Amaniyo',seat:'District Woman Representative',scope:'all'}
];
const LC5 = {n:'Hon. Francis Lukooya Mukoome',ph:false,note:'Gazetted by the Electoral Commission; the High Court upheld his election on 2 Dec 2026 (Election Petition No. 07 of 2026). The petitioner has said he will appeal.'};
const RDC = {n:'Hajjat Fatuma Ndisaba Nabitaka',ph:false,note:'Resident District Commissioner, Mukono (Mukono DLG).'};
const SUBS = [
  {id:'central',hh:37850,pop:121022,n:'Central Division',co:'Mukono Municipality',p:'Urban · trade · services',lat:.3533,lng:32.7553},
  {id:'goma',hh:53876,pop:184923,n:'Goma Division',co:'Mukono Municipality',p:'Urban · Namanve–Seeta belt',lat:.3480,lng:32.6900},
  {id:'nama',hh:29096,pop:93450,n:'Nama',co:'Mukono County',p:'Peri-urban · mixed farming',lat:.4000,lng:32.7000},
  {id:'kyampisi',hh:23279,pop:87303,n:'Kyampisi',co:'Mukono County',p:'Peri-urban · horticulture',lat:.3000,lng:32.8000},
  {id:'nakisunga',hh:23994,pop:80648,n:'Nakisunga',co:'Mukono County',p:'Rural · Ssezibwa Falls',lat:.3200,lng:32.8600},
  {id:'ntenjeru',hh:10728,pop:34725,n:'Ntenjeru-Kisoga TC',co:'Mukono County',p:'Town council · vanilla · tea',lat:.2300,lng:32.8000,chair:'Mike Kaggwa',chairReal:true},
  {id:'katosi',hh:8166,pop:28125,n:'Katosi TC',co:'Mukono County',p:'Fishing · landing site',lat:.1550,lng:32.8000},
  {id:'mpatta',hh:6060,pop:20468,n:'Mpatta',co:'Mukono County',p:'Lakeside · fisheries',lat:.1900,lng:32.8700},
  {id:'mpunge',hh:4711,pop:16308,n:'Mpunge',co:'Mukono County',p:'Lakeside · fisheries',lat:.2400,lng:32.9200},
  {id:'koome',hh:7783,pop:20806,n:'Koome Islands',co:'Mukono County',p:'Islands · fisheries · tourism',lat:.1000,lng:32.7500},
  {id:'kasawo',hh:7689,pop:26134,n:'Kasawo',co:'Nakifuma County',p:'Rural · coffee',lat:.6000,lng:32.8600},
  {id:'kasawotc',hh:6903,pop:26176,n:'Kasawo TC',co:'Nakifuma County',p:'Town council · produce trade',lat:.5900,lng:32.8500},
  {id:'ntunda',hh:4317,pop:16231,n:'Ntunda',co:'Nakifuma County',p:'Rural · coffee · dairy',lat:.6500,lng:32.8000},
  {id:'nagojje',hh:6545,pop:21230,n:'Nagojje',co:'Nakifuma County',p:'Rural · coffee · tea',lat:.4800,lng:32.9000},
  {id:'kimenyedde',hh:8697,pop:31229,n:'Kimenyedde',co:'Nakifuma County',p:'Rural · mixed farming',lat:.5000,lng:32.7300},
  {id:'seeta',hh:8132,pop:31504,n:'Seeta-Namuganga',co:'Nakifuma County',p:'Rural · coffee',lat:.4200,lng:32.9000},
  {id:'nakifuma',hh:19671,pop:66547,n:'Nakifuma-Naggalama TC',co:'Nakifuma County',p:'Town council · market hub',lat:.5500,lng:32.7800},
  {id:'namataba',hh:6469,pop:22395,n:'Namataba TC',co:'Nakifuma County',p:'Town council · industrial area',lat:.3900,lng:32.8200}
];
SUBS.forEach((s,i)=>{if(!s.chair)s.chair=ph(i+3)});
const SUB = Object.fromEntries(SUBS.map(s=>[s.id,s]));
const VILLAGES = {"kasawo": {"Kakukuulu": ["Bugabo", "Kakukulu", "Kikube", "Kiwere", "Kizanyirizi", "Nakaswa", "Nakiduduma", "Nkoko"], "Kasana": ["Buteyongera", "Kakira", "Kasala", "Kasana", "Kitwe", "Kiyagi", "Ndiba"], "Kigogola": ["Buyuki", "Kateete", "Kibamba", "Kigogola", "Kisonzi", "Nnongo", "Nsanvu"], "Namaliri": ["Gavu", "Kawututu", "Kigulu", "Namaliri", "Ndese"]}, "kimenyedde": {"Bukasa": ["Bukasa", "Kawuku", "Kisoga", "Najja-Kireku", "Namakomo"], "Kawongo": ["Kamira-Bukonero", "Kawongo", "Mayangayanga", "Nakibano", "Wabusanke", "Wanjeyo-Kalagala-Kito", "Kisamba-Kirinyabigo"], "Kiwafu": ["Jumba-Genda", "Kimenyedde", "Kiwafu", "Magonga-Ziranso", "Nabukuku-Lubanja", "Nabulooto", "Zigulu"], "Nanga": ["Galigatya", "Girinya", "Kakakala", "Kibiribiri", "Kituba-Nabibugga", "Kiyiribwa", "Nanga", "Ndwaddemutwe"]}, "koome": {"Bugombe": ["Bugazi", "Bugombe", "Bulago-Kawunguli", "Lwazi", "Zingoola"], "Lwomolo": ["Buuje/kitosi", "Buyana", "Kakunyu", "Lugumba", "Lwangamuto", "Lwomolo", "Misenyi", "Kasenyi-Busi", "Namugambe -Kibatiira"], "Mubembe": ["Batwala", "Kalyambuzi", "Nambu", "Katolo", "Kisu", "Mubembe", "Muwoma-Kakeeka", "Nyanama"], "Busanga": ["Busanga", "Kansambwe", "Kimmi- Banga", "Kisigala", "Lubembe", "Ngaga", "Tabaliro"]}, "kyampisi": {"Bulijjo": ["Bulijjo", "Bunyiri", "Kalagi", "Kasozi A", "Kasozi B", "Kikaabya", "Kitanda", "Naalya", "Nabiyagi", "Nammere", "Nkonge"], "Ddundu": ["Bamutakudde", "Buntaba", "Ddundu", "Kalagala", "Kasaayi A", "Kasaayi B", "Kiryamuli", "Kyoga", "Musombwa", "Nakasajja", "Nakumbo", "Namulaba", "Nakkoba"], "Kabembe": ["Kabembe", "Kalebera 'a'", "Kalebera 'b'", "Kateete", "Katega", "Kikandwa", "Kimote", "Kiyunga", "Lugamba", "Mbaliga", "Miggo", "Namirembe"], "Kyabakadde": ["Bulimu", "Kakoola", "Kalagi", "Kasala", "Kyabakadde", "Kyampisi", "Namanganga", "Nammengo", "Nkonge"], "Ntonto": ["Kasanga", "Kasenene", "Konero", "Kwaaba", "Luguzi", "Lusanja", "Mulungiomu", "Nakumbo", "Namasumbi", "Nateete", "Ntonto"]}, "mpatta": {"Kabanga": ["Butere", "Gobero", "Kabanga", "Ssugu-Lugala"], "Sub-Total": ["4"], "Kiyanja": ["Banga", "Bulikaasa", "Kawuna", "Kiyanja"], "Mpatta": ["Bukule", "Mpatta", "Ntunda"], "Mubanda": ["Busoke", "Bule", "Kisinsi", "Mubanda-Lweza"], "Mugomba": ["Bugigi", "Mugomba", "Ssozi"], "Nakalanda": ["Buyunju", "Mawotto", "Nakalanda"], "Ttaba": ["Bwanika", "Buwunga", "Mpenja", "Ttaba"]}, "mpunge": {"Lulagwe": ["Kiziru", "Kyazi", "Lulagwe", "Muvo"], "Mbazi": ["Buleebi", "Kamwanyi", "Mbazi", "Sango"], "Mpunge": ["Busoke", "Kikeera", "Kiruddu", "Masujju", "Mengo", "Mpunge"], "Ngombere": ["Buwujju-Mbeya", "Kagulu", "Kikubo", "Mbale", "Ngombere"]}, "nagojje": {"Kyanja": ["Bubiro", "Bukuku", "Bulanga", "Kiwala", "Kyajja", "Namanyama"], "Nagojje": ["Kalagi", "Kawututu", "Magada", "Mayangayanga", "Nagojje", "Nakaseeta II", "Namirembe", "Natyole", "Ndeeba"], "Nakibano": ["Kasana", "Kasokoso", "Kyetume I", "Kyetume II", "Mangira", "Namasinda", "Nanfumba", "Wabulongo"], "Wagala": ["Kasaala", "Kasiniya", "Kisooba", "Kitto", "Kyegalaso", "Lunnya", "Masiko", "Waggala", "Wasswa"]}, "nakisunga": {"Katente": ["Gamba", "Katente 'a'", "Katente 'b'", "Katwe", "Kisoko", "Lugala", "Ntove", "Wankata"], "Kiyoola": ["Banda -Sunga", "Bumbajja", "Buzzu", "Kisozi", "Kiyoola", "Nantuula", "Nassaka", "Nsonga"], "Kyabalago": ["Banda-Bugendeladala", "Banda-Kyandaaza", "Lusera", "Nakisunga", "Namakwa", "Ntakafunvu"], "Kyetume": ["Bukasa", "Kazinga", "Kyetume", "Lufunve", "Ntale-Kyeyo"], "Namayiba": ["Buziranjovu", "Kakuba-Kiyanja", "Katuba", "Kityabule", "Lubugumu", "Luwule", "Namayiba", "Ssanga", "Mawa-Mangaliba"], "Namuyenje": ["Kiwugo", "Nakoosi", "Namuyenje", "Nangwa", "Ntulumuko", "Kyawambogo"], "Seeta- Nazigo": ["Busimbe", "Buwaali", "Kavule", "Kirijja-Butooke", "Kirondo", "Kirwanyi", "Kiteza", "Makata", "Namaliga", "Seeta- Nazigo"], "Wankoba": ["Busaale", "Busiba", "Kerita", "Kisolooza", "Lukonge", "Mwanyangiri", "Naluvule", "Nsamina", "Nawanjuki", "Wabinyira", "Wankoba"]}, "nama": {"Buliika": ["Bulika", "Lutengo 'a'", "Lutengo 'b'", "Namulugwe", "Wabununu", "Wakiso"], "Kasenge": ["Kapeke", "Kasenge 'a'", "Kasenge'b'", "Kivuuvu", "Nakapinyi North", "Nakapinyi South"], "Katoogo": ["Buyuki", "Kabula", "Kakoola", "Katoogo", "Kayunga", "Lukalu/kimbuguma", "Nabitimpa", "Samuuka", "Waluga"], "Mpoma": ["Buyuki", "Kibooba", "Kisowera", "Kituba", "Lukojjo", "Luwunga", "Mabuye", "Mpoma", "Nalya-Kampungu", "Nama 1", "Nama II", "Nkooki", "Nsanvu"], "Namawojjolo": ["Buligobe", "Bwefulumya East", "Namawojjolo East", "Namawojolo West", "Walusubi", "Wanjeyo", "Bwefulumya West"], "Namubiru": ["Kikubankima", "Kirangira", "Lwanyonyi", "Namubiru", "Takajjunge"]}, "seeta": {"Kayini": ["Bwegiire", "Kakukuulu", "Kayini 1", "Kayini II", "Kikoma", "Kikondo", "Kimegga", "Lugujje", "Nakyeeke"], "Kitale": ["Butwala", "Kakooge", "Kasiiso", "Katuuso", "Lusera", "Maggwa", "Nakasenyi"], "Kituula": ["Giimbi I", "Giimbi II", "Kituula", "Kyanika", "Kyewanise", "Lugala", "Mbulamuti"], "Namanoga": ["Bulongo", "Buyita", "Kaweeri", "Makenke", "Mawotto", "Nakaddindiri", "Nakasejjere", "Namanoga", "Njalaalwe", "Nsaabwa A", "Nsaabwa B", "Seeta"], "Namuganga": ["Butumbiri", "Kabumba", "Kakakala", "Kibbuye", "Kyambogo", "Nabiga", "Namuganga East", "Namuganga West", "Nsangi", "Ntonto"]}, "ntunda": {"Kyabazaala": ["Kiteredde", "Kyabazaala", "Bulyanti", "Kawuku"], "Sub-Total": ["4"], "Namayuba": ["Ntonto", "Walubira", "Kikoma", "Namayuba"], "Ntunda": ["Namulaba/kito", "Ntunda", "Buyovu", "Kitayunja", "Namukupa"], "Kateete": ["Kalagala/namugongo", "Kateete"]}, "ntenjeru": {"Bugoye Ward": ["Bunyama", "Kabira", "Lweteega", "Mirembe"], "Ntenjeru/ntanzi Ward": ["Bugolombe", "Kiwafu", "Namataba", "Ntanzi", "Ntenjeru", "Nsumba"], "Ssaayi Ward": ["Kalagala", "Kazo", "Kituuza", "Nakasuku", "Nakibanga", "Ntumuusi", "Ssaayi"], "Terere Ward": ["Bunankanda", "Butinindi", "Terere"], "Maziba Ward": ["Luute", "Mavunikire", "Maziba"], "Mpumu Ward": ["Luberenga", "Luga-Kazinga", "Luga", "Mpologoma", "Mpumu"], "Kisoga Ward": ["Kisoga 'a'", "Kisoga'b'", "Kisoga Central", "Kito Kiganda"]}, "katosi": {"Bunakijja Ward": ["Bunakijja", "Golomolo", "Lugoba"], "Nsanja Ward": ["Gonve", "Kikuuta", "Nsanja"], "Kalengera Ward": ["Bugonge", "Kalengera 'a'", "Kalengera B", "Kikoona"], "Katosi Ward": ["Bwanga", "Katosi Central", "Kizaala/buganda"], "Lugazi Ward": ["Lulubbi", "Lugazi"]}, "nakifuma": {"Bamusuuta -Rural Ward": ["Bamusuta A", "Bamusuta B", "Busabala", "Kakakala", "Kayunga", "Kiyagi", "Nalubabwe"], "Sub-Total": ["7", "5", "6", "2"], "Nabalanga Rural Ward": ["Kabawala", "Lusanja", "Magoggo", "Nabalanga", "Nkulangirire"], "Naggalama A Ward": ["Gwendidde", "Kalagi", "Kazinga", "Kiwangwa", "Kiwebwa", "Wabikokoma"], "Nankulabye Ward": ["Nankulabye"], "Makukuba Ward": ["Bugereka", "Gonve", "Kabulo", "Kawoomya", "Kiziima", "Makukuba", "Nabaale 1", "Nabaale 2", "Namasengere"], "Nakifuma Ward": ["Kaama -Kaganjo", "Kizungu Zone", "Nakifuma East", "Nakifuma West"], "Bandaali Ward": ["Busenya-Nyweddemalwa", "Diikwe", "Namaliga", "Nekoyedde-Gayaza", "Bandaali", "Namyoya"], "Bubiro Ward": ["Bubiro", "Nakiwate"], "Kigaga -Jomayi Ward": ["Kakinzi", "Buzirandulu", "Kyankima", "Nenyodde", "4"], "Naggalama B Ward": ["Lutengo", "Naggalama Mission", "Nagalama Professional", "Nagalama Town"], "Nakanyonyi -Nabbale Ward": ["Bukooza", "Kijjo", "Kitto", "Nakanyonyi -Kirangira", "Nakanyonyi Mission Land"]}, "kasawotc": {"Kitovu": ["Kitovu", "Kitunku", "Kitegula"], "Sub Total": ["3"], "Kitale": ["Kitale A", "Kitale B", "Kyewanise", "Buusia"], "Kabimbiri A": ["Kabimbiri", "Kiggaga", "Kikandwa", "Nassejjobe"], "Kabimbiri B": ["Education Zone", "Kiyindi Kivuluba", "Kalyowa", "Central Zone"]}, "namataba": {"Namataba A": ["Namataba Central", "Kyawanvubu", "Muttanzige", "Kibaati", "Galabi", "Wantayi", "Bulaaya"], "Namataba B": ["Kanyogoga", "Kanyogoga Kaazi", "Nakaseeta 1", "Nakalasa Tea Estate"], "Namagunga": ["Namagunga A", "Namagunga B", "Kayanja A", "Kayanja B", "Kayanja C"], "Namagunga Annex": ["Kalagala", "Kikuuta", "Kasozi", "Nakawala", "Moneko-Kasanvu"]}, "goma": {"Bukerere Ward": ["Bukerere", "Kagala", "Kiwango /namwezi", "Kyesereka", "Mawangala/kinafu", "Nakagere", "Namasiga", "Nyanja", "Papati/buwava/nantonko"], "Misindye Ward": ["Goma-Misindye", "Jinja-Misindye", "Jjogo", "Lumuli", "Namyooya", "Sonde"], "Nantabulirwa Ward": ["Degeya-Ssenyi", "Kasoko-Sagalankonko", "Kitale", "Kiwanga-Rwanda", "Kkolo", "Mawotto", "Namilyango-Kisenyi", "Nantabulirwa"], "Nyenje Ward": ["Bajjo", "Buddugala", "Kiguuga", "Nsambwe", "Nyenje"], "Seeta Ward": ["Baggala", "Bugoba", "Gongobe", "Gulama", "Gwafu Central", "Gwafu West", "Kirowoza", "Nabuta", "Njerere", "Ntinda"]}, "central": {"Nsuube Ward": ["Bugujju", "Katikolo", "Kyungu", "Maternity", "Mukono Hill", "Nabuti", "Nsuube'b'", "Upper Kauga", "Upper Nabuti"], "Ntawo Ward": ["Butebe", "Dfi", "Industrial Area", "Lower Kauga", "Mulago", "Nakabago", "Nasuuti", "Nsambwe", "Ntawo"], "Namumira/anthony Ward": ["Anthony", "Basiima -Kikooza", "Central Nabuti", "Ddandira", "Gunga", "Kavule", "Kigombya", "Kitega", "Lower -Nabuti", "Lweza", "Namumira", "Nsuube 'a'"], "Sub-Total": ["12"], "Ggulu Ward": ["Agip", "Colline", "Ggulu'a'", "Hamu-Mukasa", "Kasangalabi", "Kigombya North", "Kirangira", "Kitete", "Ngandu", "Ssaza", "Total"]}}; // Mukono DLG administrative units as at 16 Jan 2019 (official list)
const TECH = [['Chief Administrative Officer','Administration','Ddamba Henry'],['District Production Officer','Production','Mukulu Fred'],['District Planner','Planning'],['Chief Finance Officer','Finance'],['District Agricultural Officer','Production'],['District Veterinary Officer','Production'],['District Fisheries Officer','Production'],['District Commercial Officer','Trade & Industry'],['District Tourism Officer','Trade & Industry'],['District Engineer','Roads & Engineering'],['District Health Officer','Health'],['District Education Officer','Education'],['District Natural Resources Officer','Environment'],['District Community Development Officer','Community · PDM, YLP, UWEP'],['District Internal Auditor','Accountability'],['PDM District Focal Person','Parish Development Model']].map((t,i)=>({role:t[0],dept:t[1],n:t[2]||ph(i+7),real:!!t[2]}));

// ---------- NDP IV ----------
const PROGS = [['agro','Agro-Industrialisation','Production & Value Addition','A'],['extr','Sustainable Extractives Industry','Production & Value Addition','M'],['tour','Tourism Development','Production & Value Addition','T'],['psd','Private Sector Development','Production & Value Addition',''],['manu','Manufacturing','Production & Value Addition','M'],['innov','Innovation, Technology Development & Transfer','Enablers','S'],['nrecc','Natural Resources, Environment, Climate Change, Land & Water','Enablers',''],['itis','Integrated Transport Infrastructure & Services','Enablers',''],['energy','Sustainable Energy Development','Enablers',''],['digital','Digital Transformation','Enablers','S'],['urban','Sustainable Urbanisation & Housing','Social Development',''],['hcd','Human Capital Development','Social Development',''],['regional','Regional Development','Social Development',''],['pst','Public Sector Transformation','Governance',''],['gov','Governance & Security','Governance',''],['aoj','Administration of Justice','Governance',''],['lor','Legislation, Oversight & Representation','Governance',''],['dpi','Development Plan Implementation','Governance','']].map(([id,n,c,atms])=>({id,n,c,atms}));
const PROG = Object.fromEntries(PROGS.map(p=>[p.id,p]));
const CLUSTERS = ['Production & Value Addition','Enablers','Social Development','Governance'];
const ATMS = {
  A:{n:'Agro-Industrialisation',c:'#171717'},
  T:{n:'Tourism',c:'#44403C'},
  M:{n:'Mineral-based Industrialisation',c:'#6B6156'},
  S:{n:'Science, Technology & Innovation',c:'#8A6A00'}
};

// ---------- ATMS deep content (fixed pattern: has / missing / do / done) ----------
const CHAINS = {
  coffee:{n:'Coffee (Robusta)',ic:'☕',where:'Nakifuma County sub-counties (indicative, to be mapped by LC1 surveys)',subs:['nagojje','kasawo','ntunda','seeta','kimenyedde'],
    stages:[['Farm','UCDA spacing is 10 ft × 10 ft, about 450 trees per acre. Establishing an acre costs about UGX 4.7m over the first 2 years.'],['Post-harvest','Dry on tarpaulins or raised racks, never on bare ground. Selling wet coffee at the farm gate loses value.'],['Processing','Kyagalanyi Coffee operates in Namanve industrial park.'],['Market','Export crop; 1.8 million Ugandan households grow coffee.']],
    missing:['Drought losses on farms with no water plan','Wet coffee sold at the farm gate','Old trees needing stumping and rehabilitation'],src:'UCDA (ugandacoffee.go.ug); Uganda Investment Authority'},
  tea:{n:'Tea',ic:'🍃',where:'Namanyama Tea Estate (Nagojje) and Kiwafu Tea Estate (Ntenjeru-Kisoga)',subs:['nagojje','ntenjeru'],
    stages:[['Farm','Estates plus outgrowers around them.'],['Post-harvest','Green leaf must reach a factory within hours of plucking.'],['Processing','Saran Agro Investments packs black tea in Namanve.'],['Market','Domestic and export.']],
    missing:['Outgrower leaf-collection roads','Factory intake data not yet loaded'],src:'Electoral Commission polling register (estate names)'},
  vanilla:{n:'Vanilla',ic:'🌿',where:'Ntenjeru area: long-established, documented in Makerere research',subs:['ntenjeru'],
    stages:[['Farm','Needs shade, mulch, manure and hand pollination.'],['Post-harvest','Curing adds most of the value; early picking and theft lower the grade.'],['Processing','Curing and export processors not yet listed.'],['Market','High-value export; prices swing a lot.']],
    missing:['Early harvesting and theft','Farmers dropping out when prices fall'],src:'Makerere University research on vanilla in Mukono'},
  cocoa:{n:'Cocoa',ic:'🍫',where:'District-wide (locations to be mapped)',subs:[],
    stages:[['Farm','A peer-reviewed study names Mukono, with Bundibugyo, as a major cacao-growing area.'],['Post-harvest','Fermentation and drying decide the grade and price.'],['Processing','Processors not yet listed.'],['Market','Export.']],
    missing:['Fermentation quality','Certified seedlings supply'],src:'PMC (NIH) cacao study; NaCORI Kituza'},
  dairy:{n:'Dairy (smallholder)',ic:'🐄',where:'All rural sub-counties',subs:[],
    stages:[['Farm','Many homes keep 1–2 cows. Village surveys count milking and selling households.'],['Post-harvest','Milk collection and cooling.'],['Processing','Processors not yet listed.'],['Market','Household food security first, surplus for sale.']],
    missing:['How many 1–2 cow homes sell surplus milk','Collection points and cooling'],src:'CivicTrack village surveys'},
  fish:{n:'Fisheries',ic:'🐟',where:'Katosi, Koome Islands, Mpatta, Mpunge',subs:['katosi','koome','mpatta','mpunge'],
    stages:[['Farm','Lake Victoria capture fisheries and cage farming.'],['Post-harvest','Landing-site hygiene, ice, smoking and drying.'],['Processing','Processors not yet listed.'],['Market','Local, regional and export.']],
    missing:['Landing-site hygiene','Cold chain'],src:'Mukono DLG; field reports'}
};
const SITES = [
  {id:'ssezibwa',n:'Ssezibwa Falls',sub:'nakisunga',real:true,has:['Buganda Kingdom cultural heritage site, about 2 km off the Kampala–Jinja highway near Kayanja','Co-owned by Buganda Kingdom and the Anglican Church','More than 120 bird species; nature walks'],
    missing:['About 10 tourists a day is low for a site this close to Kampala','River Ssezibwa water levels are dropping','No visitor numbers reported to the district'],src:'Mukono DLG'},
  {id:'koome',n:'Koome Islands & Lake Victoria shoreline',sub:'koome',real:true,has:['Island fishing communities and landing sites','Lakeside leisure potential'],
    missing:['UGX 1.96bn UNCDF solar mini-grid funds received but not yet spent','No eco-tourism facilities recorded'],src:'Mukono DLG Q4 FY2025/26 report'}
];
const NAMANVE = {
  facts:[['2,200 acres','park size'],['303','investors allocated land'],['200,000','direct jobs projected at full build-out'],['51%','progress on park road works (2026)']],
  src:'Uganda Investment Authority',
  firms:[
    ['Agro-processing','Kyagalanyi Coffee','Coffee processing & export','UIA'],
    ['Agro-processing','Saran Agro Investments','Black tea packing','To confirm with UIA'],
    ['Agro-processing','Victoria Seeds','Seed processing','To confirm with UIA'],
    ['Agro-processing','Century Bottling Co. (Coca-Cola)','Beverages','To confirm with UIA'],
    ['Mineral-based','Roofings Group steel plant','Steel (Shs466bn plant)','To confirm with UIA'],
    ['Mineral-based','Steel and Tube Industries','Steel products','UIA'],
    ['Manufacturing','Hygeia International','Diapers & hygiene products','To confirm with UIA'],
    ['Oilseeds','Simsim / oilseed buyers','Reported by local leaders, not yet confirmed',''],
    ['Stone & minerals','Granite / stone processors','Reported by local leaders, not yet confirmed','']
  ],
  issues:['Park road works at about 51% with less than a year to project end','No public toilets for workers (Oct 2026)']
};
const INSTITUTES = [['Namataba Technical Institute','Namataba TC · government technical institute'],['Mukono Technical Business Institute','Nakifuma-Naggalama TC · vocational & technical'],['Uganda Christian University','Mukono Central · chartered university'],['Vision for Africa Vocational Training Institute','DIT-registered assessment centre'],['Zolikon Vocational Training Centre','DIT-registered assessment centre'],['St. Maria Goretti Girls Skills Technical Centre','DIT-registered assessment centre'],['Mother Kevin Vocational Training Institute','DIT-registered assessment centre'],['Baroma International Vocational Institute','DIT modular assessment centre'],['Mengo Zonal Presidential Industrial Skilling Hub','Kayunga · takes Mukono youth in intakes']];
const IRR = {trees:450,src:'Spacing: UCDA (10 ft × 10 ft ≈ 450 Robusta trees/acre). Drip kits: about UGX 8–10m per acre (Harvest Money). Subsidy: UgIFT micro-scale irrigation pays 25–75% of equipment, capped at UGX 7.2m per acre (MAAIF/MoFPED).'};
const JOBINFO_WHERE=['Village or ward meeting','Place of worship','Local radio','Notice board','WhatsApp group','Council meeting'];
const JOBINFO_REACH=['1–20','21–50','51–100','101–300','Over 300'];
const JOBINFO_WHAT=['The firm\'s name','Where the site office is','How and when it hires','Types of work','Bid notices for local firms'];
const LOCAL_RULE = 'PPDA reservation guidelines aim to raise the use of local labour, goods and services. Road works up to UGX 15bn are reserved for national or resident firms, and foreign contractors on road contracts above UGX 45bn must subcontract at least 30% locally. No rule makes a contractor hire a particular village’s casual workers, but leaders can recommend them.';

// ---------- Projects ----------
const PROJECTS_ALL = [
  {id:'p1',cat:'fy',n:'Ntenjeru–Mpatta road upgrade · Phase 2 (10.5 km)',prog:'itis',sub:'ntenjeru',impl:'Mukono DLG · Roads & Engineering',fund:'Other govt transfers (Greater Kampala programme)',type:'road',status:'ongoing',paid:9753.96,casual:60,src:'real'},
  {id:'p2',cat:'fy',n:'Mpatta–Bule road upgrade · Phase 1 (7.8 km)',prog:'itis',sub:'mpatta',impl:'Mukono DLG · Roads & Engineering',fund:'Other govt transfers (Greater Kampala programme)',type:'road',status:'ongoing',paid:5050.05,casual:45,src:'real'},
  {id:'p3',cat:'fy',n:'Kisakombe swamp crossings & channels',prog:'itis',sub:'district',impl:'Mukono DLG · Roads & Engineering',fund:'Other govt transfers',type:'road',status:'ongoing',paid:3382.06,casual:25,note:'Advance paid. In the FY2025/26 Greater Kampala (GKMA) programme budget (UGX 4.06bn); confirm the FY2026/27 allocation.',src:'real'},
  {id:'p4',cat:'past',n:'Mechanised road maintenance · 91.4 km (10 roads)',prog:'itis',sub:'district',impl:'Mukono DLG · Roads',fund:'Uganda Road Fund',type:'road',status:'completed',paid:563.13,src:'real'},
  {id:'p5',cat:'past',n:'6 classrooms with furniture (Seeta Nazigo C/U, Buleebi, Buyita UMEA P/S)',prog:'hcd',sub:'nakisunga',impl:'Mukono DLG · Education',fund:'Conditional transfers',type:'facility',status:'completed',paid:503.39,src:'real',outcome:true},
  {id:'p6',cat:'past',n:'8 VIP latrines in UPE schools',prog:'hcd',sub:'district',impl:'Mukono DLG · Education',fund:'Conditional transfers',type:'facility',status:'completed',paid:444.10,src:'real',outcome:true},
  {id:'p7',cat:'past',n:'Katoogo Health Centre IV · operating theatre',prog:'hcd',sub:'nama',impl:'Mukono DLG · Health',fund:'Conditional transfers',type:'facility',status:'completed',paid:null,note:'Commissioned as HC IV by the RDC',src:'real',outcome:true},
  {id:'p8',cat:'fy',n:'Koome solar mini-grid (UNCDF)',prog:'energy',sub:'koome',impl:'Mukono DLG · PPP unit',fund:'UNCDF (external)',type:'facility',status:'delayed',paid:0,recv:1959.96,note:'Funds received, agreement under PPP review, carried forward',src:'real',casual:20},
  {id:'p9',cat:'past',n:'Ntunda–Kyazabala piped water scheme',prog:'nrecc',sub:'ntunda',impl:'Mukono DLG · Water',fund:'Conditional transfers',type:'water',status:'completed',paid:null,src:'real',outcome:true},
  {id:'p10',cat:'past',n:'3 boreholes (Nagojje & Mpatta) + 18 rehabilitated',prog:'nrecc',sub:'nagojje',impl:'Mukono DLG · Water',fund:'Conditional transfers',type:'water',status:'completed',paid:null,src:'real',outcome:true},
  {id:'p11',cat:'past',n:'District administration block renovation',prog:'pst',sub:'central',impl:'Mukono DLG · Administration',fund:'Discretionary transfers',type:'facility',status:'ongoing',paid:null,src:'real',casual:15},
  {id:'p12',cat:'past',n:'Namataba Technical Institute',prog:'hcd',sub:'namataba',impl:'Ministry of Education & Sports',fund:'Central Government',type:'facility',status:'completed',paid:null,src:'real',outcome:true,note:'Government-built (about Shs6.2bn). Monitor enrolment and use.'},
  {id:'p13',cat:'fy',n:'Kampala Industrial & Business Park, Namanve · roads and utilities',prog:'manu',sub:'goma',impl:'Ministry of Finance / UIA',fund:'UK Export Finance loan',type:'road',status:'delayed',paid:null,src:'real',casual:80,note:'Under construction, target 2026 (Pearl Insights development tracker). Reported at 51% with less than a year to project end (2026).'},
  {id:'p14',cat:'past',n:'Government produce store (post-harvest)',prog:'agro',sub:'nagojje',impl:'Production Dept',fund:'Development partner, handed over to LG',type:'facility',status:'idle',paid:null,src:'sample',outcome:true},
  {id:'p15',cat:'past',n:'Coffee seedling & PDM enterprise cluster',prog:'agro',sub:'kasawo',impl:'MAAIF / PDM SACCOs',fund:'PDM revolving fund',type:'enterprise',status:'ontrack',paid:null,src:'sample'},
  {id:'p16',cat:'past',n:'Katosi fish landing site upgrade',prog:'agro',sub:'katosi',impl:'MAAIF · Fisheries',fund:'Central Government',type:'facility',status:'delayed',paid:null,src:'sample',casual:30}
  ,{id:'p17',cat:'fy',n:'Kigombya–Seeta road upgrade (8.8 km)',prog:'itis',sub:'goma',impl:'Mukono DLG · Roads & Engineering',fund:'Other govt transfers (Greater Kampala programme)',type:'road',status:'ongoing',paid:null,casual:40,src:'real',note:'Named in the FY2026/27 district budget plan (presented to council, 25 Mar 2026). FY2025/26 allocation UGX 8.62bn.'}
  ,{id:'p18',cat:'fy',n:'Kabanga Health Centre III · maternity ward',prog:'hcd',sub:'mpatta',impl:'Mukono DLG · Health',fund:'Conditional transfers',type:'facility',status:'ongoing',paid:null,casual:15,src:'real',note:'Named in the FY2026/27 district budget plan (presented to council, 25 Mar 2026). Amount not published.'}
  ,{id:'p19',cat:'fy',n:'300 desks for primary schools',prog:'hcd',sub:'district',impl:'Mukono DLG · Education',fund:'Conditional transfers',type:'facility',status:'ongoing',paid:null,src:'real',note:'Named in the FY2026/27 district budget plan (presented to council, 25 Mar 2026). Schools not yet published.'}
  ,{id:'p20',cat:'fy',n:'Katosi water network expansion (Katosi Water Treatment Plant)',prog:'nrecc',sub:'katosi',impl:'National Water & Sewerage Corporation',fund:'Central Government',type:'water',status:'ongoing',paid:null,casual:30,src:'real',note:'Under construction, target 2027 (Pearl Insights development tracker).'}
  ,{id:'p21',cat:'fy',n:'Mukono Municipal roads, lots 1 and 2 (Albert Cook, Admini-link, Nasuuti–Nakabago)',prog:'itis',sub:'central',impl:'MoKCC&MA (GKMA-UDP)',fund:'Government / World Bank',type:'road',status:'ongoing',paid:null,casual:40,src:'real',note:'About 60% complete (NPA Certificate of Compliance).'}
];
const PROJECTS = PROJECTS_ALL.filter(p=>p.cat==='fy');
const PROJ_CAT={fy:['Funded this year · FY2026/27','In the district budget or under way'],ndp:['Committed in NDP IV','Planned; funding year not yet confirmed']};

const PJ = Object.fromEntries(PROJECTS_ALL.map(p=>[p.id,p]));
const ST = {ongoing:['Ongoing','c-blue'],ontrack:['On Track','c-ok'],delayed:['Delayed','c-warn'],stalled:['Stalled','c-bad'],completed:['Completed','c-ok'],idle:['Completed · Idle','c-bad']};
const RSTAT = [['ontrack','On track'],['delayed','Delayed'],['stalled','Stopped or abandoned'],['completed','Finished and in use'],['idle','Finished but not in use'],['issue','Not a progress report: a request from the community']];
const OUTCOMES = ['Staff were there when I visited','Staff were paid this month (I checked)','People were using it (patients, pupils or farmers)','It was open and in use','Equipment, water and power were working','I saw things that need repair'];
const ACTIONS = [['meeting','Held a meeting'],['farm','Visited a farm'],['site','Visited a site'],['recommend','Shared job information'],['jobinfo','Shared job information'],['followup','Followed up with an office'],['mobilise','Brought a group together (cooperative, farmers, youth)'],['cleanup','Community clean-up or drainage work']];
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
    {a:'jobinfo',pj:'p1',atms:'',sub:'ntenjeru',by:'LC3 Chairperson · Ntenjeru-Kisoga TC',role:'lc3',t:'Shared job information on the Ntenjeru–Mpatta road works',d:'Ward meetings in 4 wards · about 101–300 people · firm\'s name, site office, how hiring works',n:101,reach:'101–300',h:40},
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
  {id:'a1',at:6,t:'Road works active · Ntenjeru–Mpatta',b:'UGX 9.75bn already paid on Phase 2. Visit, compare progress with what has been paid, and tell people where the firm hires.',pj:'p1',k:'Verify'},
  {id:'a2',at:40,t:'Harvest season · post-harvest check',b:'Coffee harvest in Nakifuma County. Is the Nagojje produce store open and in use?',pj:'p14',k:'Check'},
  {id:'a3',at:80,t:'Koome solar mini-grid · funds idle',b:'UGX 1.96bn received from UNCDF and carried forward. What is happening on the ground?',pj:'p8',k:'Report'}
];

// ---------- Shared demo store (same browser, both tools) ----------
let DBKEY='ctMukonoDB3';
const DB = {
  blank:()=>({reports:[],actions:[],rev:[],sal:[],reqs:[],verif:{},revConf:{},salConf:{},recResp:{},reqAns:{},revOfficial:{},onDuty:{},dutyLog:[],directives:[],dirResp:{},innov:[],innovVerif:{},innovScore:{},innovRoute:{},innovAdopt:{},followups:{},commits:{},tq:{},tqResp:{},dirSeen:{},dirDel:{},assetUpd:{},assetPrompt:{},tqAsk:{},tqAns:{},tqRev:{},refs:[],esc:[],revPlans:{},officeNotes:[],budgetQs:[],simOffset:0}),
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
// Same default weights as the field app's estimate (population 50%, economic activity 35%, land potential 15%)
const shareDefault=()=>{const ps=MUK.pop/NAT.pop*100;return (50*ps+35*3.0+15*1.2)/100};
const usd=v=>'US$'+v+'bn';

// ---------- Requests (Hub → field) ----------
const ROLE_NAMES={lc1:'LC1',lc2:'LC2',lc3:'LC3',lc5:'LC5',rdc:'RDC',mp:'MPs',cimic:'CIMIC',owc:'OWC'};
const COFFEE_BELT=['kasawo','kasawotc','ntunda','nagojje','kimenyedde','seeta','nakifuma','namataba'];
const DIR_TEMPLATES={
  drip:{title:'Dry spell: bottle-drip drive for young coffee trees',body:'Rains are delayed and young coffee trees are drying. LC1s and LC2s: mobilise willing farmers to set up bottle drip on young trees (one bottle per tree, refilled 2–3 times a week). LC3s and town councils: agree with garbage collection units to gather clean used plastic bottles and pass them to farmer groups at low cost. OWC: support with seedlings and advice. Report farmers reached, bottles collected and trees covered.',roles:['lc1','lc2','lc3','owc'],subs:COFFEE_BELT,atms:'A',chain:'coffee',priority:'High',metrics:['Farmers reached','Bottles collected','Trees covered']},
  drainage:{title:'Clear drainage before the rains',body:'Organise community clean-ups of blocked drains in trading centres and markets. Work with town council garbage units. Report drains cleared and people involved.',roles:['lc1','lc2','lc3'],subs:['central','goma','nakifuma','kasawotc','katosi','ntenjeru','namataba'],atms:'',chain:'',priority:'Medium',metrics:['Drains cleared','People involved','Bags of waste removed']},
  store:{title:'Open post-harvest stores for the coffee harvest',body:'Check every government or group produce store in your area. Make sure it is open, clean and managed during the harvest. Report stores checked and farmers using them.',roles:['lc3','owc','cimic'],subs:COFFEE_BELT,atms:'A',chain:'coffee',priority:'High',metrics:['Stores checked','Stores in use','Farmers using them']}
};
SEED.directives=[{id:'d1',...DIR_TEMPLATES.store,due:'2026-12-31',by:'OWC Secretariat (sample)',h:30}];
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

// ---------- Baselines (so no engine starts at an empty zero) ----------
const NAT_HH=10698768; // Census 2024: 3,543,400 subsistence + 7,155,368 money-economy households
let DDP='Mukono District Development Plan IV, 2025/26–2029/30 (the district\'s own plan under NDP IV), using Census 2024';
let MUK_HH=273966;
const LIVELI=[['Subsistence crop farming',64.7],['Commercial crop farming',12.5],['Self-employed, non-farm',8.4],['Formal employment',4.6],['Poultry',3.8],['Subsistence livestock',3.2],['Remittances',1.2],['Commercial livestock',1.0],['Other',0.6]];
let AG_HH_SHARE=46.8;   // DDP IV baseline: households engaged in agriculture (%)
let SUBSIST_SHARE=19.4; // DDP IV baseline: households in subsistence economy (%)
const ENGINE={
  A:{target:20,targetTxt:'US$20bn a year by 2040 (4% of GDP)',basis:'Mukono’s share of Uganda’s farming households',share:+(MUK_HH*AG_HH_SHARE/100/(NAT_HH*.62)*100).toFixed(2),real:true,
     base:[[Math.round(MUK_HH*AG_HH_SHARE/100).toLocaleString(),'farming households (estimate)'],['12.5%','of households farm mainly to sell'],['1,000 → 12,000','coffee bags (60 kg): district plan, now → 2029/30']],src:DDP+'; Census 2024 (62% of Uganda’s households farm)'},
  T:{target:50,targetTxt:'US$50bn tourism earnings a year by 2040 (10% of GDP)',basis:'assumption: few developed sites today',share:1.0,real:false,
     base:[['5','sites on the district list'],['~10 a day','visitors at Ssezibwa Falls'],['0','visitor counts reported to the district']],src:DDP+''},
  M:{target:20,targetTxt:'US$20bn by 2040 (mineral-based development)',basis:'assumption: steel plants concentrated at Namanve and Kasenge',share:4.0,real:false,
     base:[['70,000 t','yearly steel capacity, Tian Tang plant (Kasenge)'],['3','steel producers (Roofings, Steel & Tube, Tian Tang)'],['5','areas with sand, clay or stone extraction']],src:''+DDP+'; NEMA (Katosi sand mining, Jan 2026)'},
  S:{target:136,targetTxt:'US$136bn contribution to GDP by 2040',basis:'Mukono’s share of Uganda’s population',share:+(MUK.pop/NAT.pop*100).toFixed(2),real:true,
     base:[['9','skilling and tertiary institutions'],['29% → 60%','people using mobile banking: district plan, now → 2029/30'],['3','community innovations recorded (sample)']],src:'Tenfold Growth Strategy (Jun 2025); '+DDP}
};
const TOURISM_LIST=['Ssezibwa Falls (Nakisunga)','Lake Victoria beaches','Koome Islands','Buganda cultural heritage sites','Kampala–Jinja tourism corridor'];
const EXTRACTION=['Nakifuma-Naggalama TC','Ntunda','Kimenyedde','Kyampisi','Katosi (sand: NEMA crackdown on illegal mining, Jan 2026)'];
const DDP_TARGETS=[['Households in the money economy',(100-SUBSIST_SHARE).toFixed(1)+'%','higher'],['Jobs created a year','1,000','5,000'],['Coffee output (60-kg bags)','1,000','12,000'],['Households benefiting from PDM','25%','75%'],['People using mobile banking','29%','60%'],['Youth unemployment','17.9%','10.4%'],['Population below the poverty line','23%','6%']];

// ---------- Leading indicators: what leaders can actually move ----------
const INDICATORS=[
  {id:'A1',atms:'A',n:'Households selling surplus produce',unit:'households'},
  {id:'A2',atms:'A',n:'Young trees protected through dry spells',unit:'trees'},
  {id:'A3',atms:'A',n:'Post-harvest stores in use at harvest',unit:'stores'},
  {id:'A4',atms:'A',n:'Farmers adopting better practices (drying, spacing, water)',unit:'farmers'},
  {id:'T1',atms:'T',n:'Visitors counted at tourism sites',unit:'visitors'},
  {id:'T2',atms:'T',n:'Tourism sites maintained or cleaned',unit:'sites'},
  {id:'M1',atms:'M',n:'Local people hired in factories and quarries',unit:'jobs'},
  {id:'M2',atms:'M',n:'Illegal extraction sites reported and acted on',unit:'sites'},
  {id:'S1',atms:'S',n:'Community innovations recorded and verified',unit:'innovations'},
  {id:'S2',atms:'S',n:'Innovations copied in another village',unit:'adoptions'},
  {id:'S3',atms:'S',n:'Youth linked to skilling',unit:'youth'},
  {id:'G1',atms:'',n:'Households moved into the money economy',unit:'households'},
  {id:'G2',atms:'',n:'Community issues resolved (drainage, sanitation, water)',unit:'issues'},
  {id:'G3',atms:'',n:'Government projects checked on the ground',unit:'projects'}
];
const IND=Object.fromEntries(INDICATORS.map(i=>[i.id,i]));

// ---------- Innovation register ----------
const STAGES=['Idea','Prototype','In use','Being copied'];
const LINKS=['Inputs & seed','Water & irrigation','Farm work & tools','Post-harvest & storage','Processing & value addition','Market & transport','Energy','Health & sanitation','Other'];
const ROUTES=['District Production Office','District Commercial Office','District Natural Resources Office','UIRI (Uganda Industrial Research Institute)','NARO (agricultural research)','Showcase at a district exhibition'];
SEED.innov=[
  {id:'i1',title:'Bottle drip from recycled plastic bottles',innovator:'Ssali Ssali (farmer group leader)',sub:'kasawo',village:'Nongo',problem:'Young coffee trees dying in dry spells; drip kits cost too much.',solution:'Used 1.5-litre bottles with a pin-hole cap set by each tree and refilled twice a week. Bottles come from Kasawo market through the town council garbage team.',stage:'Being copied',link:'Water & irrigation',atms:'A',cost:'About UGX 200 per tree',consent:true,by:'LC1 Chairperson · Nongo',role:'lc1',h:60,verif:{by:'OWC Focal Officer · Kasawo',ok:true},score:{relevance:5,cost:5,copy:5,safe:4},routes:['District Production Office']},
  {id:'i2',title:'Solar coffee dryer from old window frames',innovator:'Nakato Nakato (youth group)',sub:'nagojje',village:'Magada',problem:'Coffee dried on bare ground loses grade and price.',solution:'Raised rack covered with salvaged glass window frames. Dries faster and keeps out rain and dirt.',stage:'Prototype',link:'Post-harvest & storage',atms:'A',cost:'About UGX 350,000 per dryer',consent:true,by:'LC3 Chairperson · Nagojje',role:'lc3',h:90,verif:null,score:null,routes:[]},
  {id:'i3',title:'Fish-smoking kiln that uses half the firewood',innovator:'Mukasa Mukasa (fish processor)',sub:'katosi',village:'Katosi Central',problem:'Smoking fish uses a lot of firewood, and the smoke harms women processors.',solution:'Brick kiln with a closed chamber and chimney, built from local materials.',stage:'In use',link:'Processing & value addition',atms:'A',cost:'About UGX 1.2m per kiln',consent:true,by:'CIMIC Officer · Mukono County',role:'cimic',h:120,verif:{by:'LC3 Chairperson · Katosi TC',ok:true},score:null,routes:[]}
];
function allInnov(D){return [...(D.innov||[]),...SEED.innov.map(x=>({...x,ts:T0-x.h*H,sample:true}))].map(x=>({...x,verif:(D.innovVerif||{})[x.id]||x.verif,score:(D.innovScore||{})[x.id]||x.score,routes:[...(x.routes||[]),...((D.innovRoute||{})[x.id]||[])],adopt:((D.innovAdopt||{})[x.id]||[])})).sort((a,b)=>b.ts-a.ts)}
const innovScore=x=>x.score?Math.round((x.score.relevance+x.score.cost+x.score.copy+x.score.safe)/20*100):null;

// ---------- Action framework: goal → expected result → follow-up ----------
[{ind:'A2',expect:'Farmers set up bottle drip on young trees',expectN:500,res:{n:420,v:'Partly',note:'420 trees covered so far; more bottles needed.'}},{ind:'M1',expect:'Local casual workers hired by the contractor',expectN:25,res:{n:12,v:'Partly',note:'12 of 25 hired.'}},{ind:'T1',expect:'Monthly visitor count started at Ssezibwa',expectN:1,res:null}].forEach((x,i)=>{if(SEED.actions[i])Object.assign(SEED.actions[i],x)});
let SEASON='Dry season Dec 2026–Feb 2027';
SEED.commits=[
  {by:'LC3 Chairperson · Kasawo',role:'lc3',sub:'kasawo',items:[{ind:'A2',target:2000,progress:840},{ind:'A3',target:2,progress:2},{ind:'S1',target:3,progress:1}]},
  {by:'LC3 Chairperson · Ntenjeru-Kisoga TC',role:'lc3',sub:'ntenjeru',items:[{ind:'M1',target:40,progress:12},{ind:'G3',target:4,progress:2}]},
  {by:'LC1 Chairperson · Nongo',role:'lc1',sub:'kasawo',items:[{ind:'A2',target:500,progress:420},{ind:'G1',target:10,progress:3}]}
];
function allCommits(D){return [...Object.values(D.commits||{}),...SEED.commits.map(c=>({...c,sample:true}))]}

// ---------- District targets exactly as published in DDP IV (typos included), with a reality check ----------
const TARGETS=[
  {id:'t1',n:'Population below the poverty line',u:'%',b:23,t:6,dir:'down'},
  {id:'t2',n:'Labour force participation rate',u:'%',b:32.4,t:75,dir:'up'},
  {id:'t3',n:'Employment-to-population ratio',u:'%',b:47,t:90,dir:'up'},
  {id:'t4',n:'Share of working population',u:'%',b:12,t:50,dir:'up'},
  {id:'t5',n:'Labour productivity, services (GDP per worker)',u:'US$',b:3150,t:25000,dir:'up'},
  {id:'t6',n:'People using mobile banking',u:'%',b:29,t:60,dir:'up'},
  {id:'t7',n:'Households benefiting from PDM',u:'%',b:25,t:75,dir:'up'},
  {id:'t8',n:'Households in the subsistence economy',u:'%',b:19.4,t:21,dir:'down',path:'42 → 35 → 30 → 25 → 21',note:'The first-year target (42%) is more than double the baseline, and the 2029/30 target (21%) is still above the baseline of 19.4%.'},
  {id:'t9',n:'Households engaged in agriculture',u:'%',b:46.8,t:54,dir:'up'},
  {id:'t10',n:'Households dependent on subsistence agriculture',u:'%',b:46.8,t:31,dir:'down',note:'Same baseline (46.8%) as “households engaged in agriculture”. Possibly a copy error.'},
  {id:'t11',n:'Coffee production',u:'million 60-kg bags',b:0.001,t:0.012,dir:'up',note:'A baseline of 1,000 bags (60 tonnes) looks low for a coffee-growing district.'},
  {id:'t12',n:'Maize production',u:'tonnes',b:178000,t:300000,dir:'up'},
  {id:'t13',n:'Cassava production',u:'tonnes',b:120000,t:240000,dir:'up'},
  {id:'t14',n:'Beef production',u:'tonnes',b:1200,t:2500,dir:'up'},
  {id:'t15',n:'Fish production',u:'tonnes',b:3,t:9,dir:'up',note:'3 tonnes a year looks very low for a district with Katosi and Koome landing sites. Possibly a unit error.'},
  {id:'t16',n:'Milk production',u:'billion litres',b:0.01,t:0.8,dir:'up',note:'An 80-fold increase in five years. Likely a typo or unit error.'},
  {id:'t17',n:'Youth unemployment',u:'%',b:17.9,t:10.4,dir:'down'},
  {id:'t18',n:'Jobs created a year',u:'jobs',b:1000,t:5000,dir:'up',note:'Mukono’s fair share of the NDP IV jobs target is about 19,800 a year, so this may be too low.'},
  {id:'t19',n:'Private sector credit growth',u:'%',b:2.5,t:10,dir:'up'}
];
const TG=Object.fromEntries(TARGETS.map(t=>[t.id,t]));
const fmtN=v=>v>=1000?v.toLocaleString():String(v);
function realityCheck(x){
  if(x.dir==='up'){if(x.t<x.b)return['Goes the wrong way','c-bad','The target is below the baseline.'];const m=x.t/x.b,a=(Math.pow(m,1/5)-1)*100;
    if(m>=10)return['Possible error','c-bad',`${m.toFixed(0)}× in 5 years (about ${a.toFixed(0)}% a year).`];if(m>=3)return['Very ambitious','c-warn',`${m.toFixed(1)}× in 5 years (about ${a.toFixed(0)}% a year).`];return['Plausible','c-ok',`${m.toFixed(1)}× in 5 years (about ${a.toFixed(0)}% a year).`]}
  if(x.t>x.b)return['Goes the wrong way','c-bad','The target is worse than the baseline.'];const m=x.b/x.t;
  if(m>=3)return['Very ambitious','c-warn',`A ${Math.round((1-x.t/x.b)*100)}% cut in 5 years.`];return['Plausible','c-ok',`A ${Math.round((1-x.t/x.b)*100)}% cut in 5 years.`]}
const OPINIONS=['Realistic','Too ambitious','Too low','Looks like an error','Need more information'];
SEED.tq={t16:[{by:'District Veterinary Officer (sample)',role:'tech',v:'Looks like an error',reason:'District milk output is nowhere near 0.8 billion litres; probably million litres.',h:30}],t15:[{by:'LC3 Chairperson · Katosi TC (sample)',role:'lc3',v:'Looks like an error',reason:'Katosi landing alone handles more than 3 tonnes a week.',h:20}],t18:[{by:'LC3 Chairperson · Goma (sample)',role:'lc3',v:'Too low',reason:'Namanve factories alone hire more than 5,000 a year.',h:10}]};
function targetOpinions(D,id){return [...((D.tq||{})[id]||[]),...((SEED.tq[id]||[]).map(o=>({...o,ts:T0-o.h*H,sample:true})))].sort((a,b)=>b.ts-a.ts)}
let DDP_SRC='Mukono District Development Plan IV (the district plan, not NDP IV): results and targets tables, FY2024/25 → FY2029/30. Figures shown exactly as published.';

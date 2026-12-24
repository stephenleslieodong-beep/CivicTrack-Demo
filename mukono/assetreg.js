/* CivicTrack full asset register.
   Names come from official Local Government budget estimates and quarterly performance reports (lists of grants to
   each school and health facility, and of works). Mukono is as complete as those reports allow; the other councils
   hold about half (health facilities mostly complete, schools partly). Leaders add what is missing.
   Format of each line: "Name|sub-county id|extra" (extra: level, km, ownership or note). Empty sub-county = not stated in the source. */
const REG_SRC={
  mukono:['Mukono District, Quarterly Performance Report Q4 FY2025/26 (Vote 899), with Q2 FY2025/26','https://mukono.go.ug/uploads/publications/6713411764409.pdf'],
  hoima:['Hoima District, Approved Budget Estimates FY2026/27 (Vote 834)','https://budget.finance.go.ug/sites/default/files/Indivisual%20LG%20Budgets/Hoima%20District_20.pdf'],
  kotido:['Kotido District, Quarterly Performance Report Q1 FY2026/27 (Vote 871)','https://budget.finance.go.ug/sites/default/files/Indivisual%20LG%20Budgets/Kotido%20District_19.pdf'],
  moroto:['Moroto District, Quarterly Performance Report Q1 FY2026/27 (Vote 895)','https://budget.finance.go.ug/sites/default/files/Indivisual%20LG%20Budgets/Moroto%20District_21.pdf'],
  nakaseke:['Nakaseke District, Approved Budget Estimates FY2026/27 (Vote 902)','https://budget.finance.go.ug/sites/default/files/Indivisual%20LG%20Budgets/Nakaseke%20District_20.pdf'],
  bukedea:['Bukedea District, Approved Budget Estimates FY2026/27 (Vote 817)','https://budget.finance.go.ug/sites/default/files/Indivisual%20LG%20Budgets/Bukedea%20District_20.pdf'],
  kiruhura:['Kiruhura District, Approved Budget Estimates FY2026/27 (Vote 864)','https://budget.finance.go.ug/sites/default/files/Indivisual%20LG%20Budgets/Kiruhura%20District_19.pdf'],
  mbale:['Mbale District, Approved Budget Estimates FY2025/26 (Vote 891)','https://budget.finance.go.ug/sites/default/files/Indivisual%20LG%20Budgets/Mbale%20District_13.pdf'],
  yumbe:['Yumbe District, Approved Budget Estimates FY2025/26 (Vote 934)','https://budget.finance.go.ug/sites/default/files/Indivisual%20LG%20Budgets/Yumbe%20District_12.pdf'],
  arua:['Arua District, Approved Budget Estimates FY2026/27 (Vote 810)','https://budget.finance.go.ug/sites/default/files/Indivisual%20LG%20Budgets/Arua%20District_24.pdf'],
  aruacity:['Arua City, Approved Budget Estimates FY2026/27 (Vote 601)','https://budget.finance.go.ug/sites/default/files/Indivisual%20LG%20Budgets/Arua%20City_26.pdf'],
  hoimacity:['Hoima City, Approved Budget Estimates FY2026/27 (Vote 604)','https://budget.finance.go.ug/sites/default/files/Indivisual%20LG%20Budgets/Hoima%20City_23.pdf'],
  mbalecity:['Mbale City, Approved Budget Estimates FY2026/27 (Vote 608)','https://budget.finance.go.ug/sites/default/files/Indivisual%20LG%20Budgets/Mbale%20City_20.pdf'],
  secroads:['Ministry of Works and Transport: Karamoja security roads (groundbreaking Feb 2023)','https://www.works.go.ug/component/k2/item/110-ground-breaking-for-the-construction-of-the-karamoja-security-roads']
};
// Approximate totals, so a leader sees how much of the list is in CivicTrack (ESTIMATE where not from the source).
const REG_COVER={mukono:'full',hoima:'half',kotido:'half',moroto:'half',nakaseke:'half',bukedea:'half',kiruhura:'half',mbale:'half',yumbe:'half',arua:'half',aruacity:'half',hoimacity:'half',mbalecity:'half'};

const REG_RAW={
mukono:{
 h:`Mukono General Hospital|central|Hospital|Government
St Francis Naggalama Hospital|nakifuma|Hospital|PNFP (Catholic)
Kojja HC IV|ntenjeru|HC IV
Mpunge HC III|mpunge|HC III
Kyabazaala HC|ntunda
Kateete HC|ntunda
Kabanga HC|mpatta
Bugoye HC|mpatta
Koome HC|koome
Ddamba HC|koome
Myende HC II|koome|HC II
Kansambwe HC|koome
Nagojje HC|nagojje
Waggala HC|nagojje
Kasawo Mission HC|kasawo
Kasawo HC|kasawo
Kasana HC|kasawo
Kigogola HC|kasawo
Seeta Namuganga HC III|seeta|HC III
Seeta Kasawo HC (Namanoga)|seeta
Namuganga HC|seeta
Kiyoola HC|nakisunga
Katente HC|nakisunga
Kyetume SDA HC|nakisunga
Seeta Nazigo HC|nakisunga
Joseph Mukasa HC|nakisunga
Namuyenje HC|nakisunga
Kyabalogo HC|nakisunga
Mpoma HC|nama
Kasenge HC II|nama|HC II
Bulika HC|nama
Noah's Ark HC|nama
Katoogo HC III|nama|HC III|Government|4|Functional|New operating theatre and ambulance commissioned Jan 2026
Good Samaritan HC, Takajjunge|nama
Nakifuma HC|kimenyedde
Kimenyedde HC|kimenyedde
Buntaba HC|kyampisi
Kyampisi HC|kyampisi
Namasumbi HC|kyampisi
Mbaliga HC|kyampisi
Nabalanga HC|`,
 s:`Mpunge P.S.|mpunge
St. Andrew Bulele|mpunge
Buleebi P.S.|mpunge
Kikubo P.S.|ntunda
Ngombere P.S.|ntunda
Walubira P.S.|ntunda
Ntunda R.C. P.S.|ntunda
Wantuluntu P.S.|ntunda
Namutambi P.S.|ntunda
St. Joseph Buziranjovu|ntunda
Sempape Memorial P.S.|ntunda
Ntunda C/U P.S.|ntunda
Mother Kevin Namukupa P.S.|ntunda
Namukupa C/U|ntunda
Namayuba UMEA|ntunda
Kyabazaala Public P.S.|ntunda
Kateete R.C. P.S.|ntunda
St. Balikuddembe Kisoga|ntenjeru
St. Andrew Kisoga P.S.|ntenjeru
St. Charles Lwanga Kiyanja|ntenjeru
Nakanyonyi P.S.|ntenjeru
Nakanyonyi Project|ntenjeru
Mugomba UMEA P.S.|mpatta
St. Joseph Ssozi|mpatta
St. Balikuddembe Ttaba P.S.|mpatta
Butere P.S.|mpatta
Katuba P.S.|mpatta
St. Ponsiano Mubanda P.S.|mpatta
Nakalanda P.S.|mpatta
Mugomba P.S.|mpatta
Kabanga Muslim|mpatta
Bugoye P.S.|mpatta
Koome C/U|koome
Koome C/U P.S. (new 2-classroom block)|koome
Ddamba P.S.|koome
Koome Buyana R.C.|koome
Bubira P.S.|koome
Nakibano UMEA|nagojje
Namulaba P.S.|nagojje
Kasana P.S.|nagojje
Kyajja P.S.|nagojje
Wagala P.S.|nagojje
Nagojje P.S.|nagojje
Ananda P.S.|nagojje
St. Kizito Wagala P.S.|nagojje
Kikalaala P.S.|nagojje
Nakibano R.C. P.S.|nagojje
Mayangayanga P.S.|nagojje
St. John Baptist Wasswa P.S.|kasawo
Ndese C/U P.S.|kasawo
Kyosimba Onanya C/U P.S.|kasawo
Kayini R/C St. Kizito|kasawo
Namaliri P.S.|kasawo
Kakira Orphanage P.S.|kasawo
Kasana UMEA P.S.|kasawo
Kasawo Mubanda P.S.|kasawo
Kasawo Public School|kasawotc
Kimegga P.S.|seeta
Kayini C/U P.S.|seeta
Kituula P.S.|seeta
Nabiga P.S.|seeta
Namuganga P.S.|seeta
Buyita UMEA|seeta
Nakasenyi C/U P.S.|seeta
Maggwa C/U P.S.|seeta
Seeta Namanoga R.C. P.S.|seeta
Seeta Namanoga Public P.S.|seeta
Kitale R/C P.S.|seeta
Kalangalo R.C. P.S.|seeta
Namanoga P.S.|seeta
Kibuye Mapeera|seeta
Kyanika P.S.|seeta
Bwegiire P.S.|seeta
Kayini Kamwokya P.S.|seeta
Seeta-Namanoga UMEA|nakisunga
Kiyoola R.C. P.S.|nakisunga
Kyetume S.D.A. P.S.|nakisunga
Nsonga R.C.|nakisunga
St. Kizito Banda P.S.|nakisunga
Seeta Nazigo C/U P.S.|nakisunga
Seeta Nazigo SDA|nakisunga
Namina P.S.|nakisunga
Katente C/U P.S.|nakisunga
Makata P.S.|nakisunga
Lukonge P.S.|nakisunga
Kyetume C/U P.S.|nakisunga
Mwanyangiri P.S.|nakisunga
Nsonga C/U P.S.|nakisunga
St. Jude Ggaaza P.S.|nakisunga
Kiyoola C/U P.S.|nakisunga
Namuyenje C/U|nakisunga
Sir Apollo Kaggwa P.S.|nakisunga
Kibazo|nakisunga
Nazigo-Seeta R.C.|nakisunga
Nakisunga P.S.|nakisunga
Kivuvu P.S.|nama
Kisowera P.S.|nama
Nama UMEA|nama
Namawojjolo P.S.|nama
St. Ponsiano P.S.|nama
Katooga P.S.|nama
Kichwa P.S.|nama
Nakapinyi P.S.|nama
Kasenge P.S.|nama
Lwanyonyi P.S.|nama
St. Andrews Mbalala P.S.|nama
Nteete P.S.|kimenyedde
Bukasa Namuyadde|kimenyedde
Kawongo P.S.|kimenyedde
Wabusanke Muslim P.S.|kimenyedde
Kawuku P.S.|kimenyedde
Namakomo UMEA P.S.|kimenyedde
Kiyiribwa P.S.|kimenyedde
Kimenyedde UMEA P.S.|kimenyedde
Galigatya UMEA|kimenyedde
Kiwafu C/U P.S.|kimenyedde
Kisoga Mumyuka P.S.|kimenyedde
Ndwaddemutwe P.S.|kimenyedde
St. Kizito Namasumbi|kyampisi
Kyabakadde R/C|kyampisi
Namasumbi C/U|kyampisi
Kabembe P.S.|kyampisi
Bulijjo P.S.|kyampisi
Namasumbi UMEA P.S.|kyampisi
Kiwumu C/U P.S.|kyampisi
Kyabakadde C/U P.S.|kyampisi
St. Ponsiano Ngondwe Bulimu P.S.|kyampisi
Kiyunga Islamic|kyampisi
Bunyiri Muslim P.S.|kyampisi
Kasenene UMEA P.S.|kyampisi
Buntaba P.S.|kyampisi
Nakifuma P.S.|nakifuma
Nakifuma Children's Voluntary P.S.|nakifuma
Naggalama Mixed P.S.|nakifuma
St. Joseph Naggalama Mixed P.S.|nakifuma
Katosi C/U|katosi
Katosi R.C. P.S.|katosi
Namataba P.S.|namataba
Nsanja C/U P.S.|mpunge
Kibamba Noor P.S.|
Kakinzi P.S.|
Bwalala UMEA|
Namakwa C/U P.S.|
Kawoomya R.C. P.S.|
Maziba P.S.|
Nakaswa R.C. P.S.|
Nakaswa C/U P.S.|
Namagunga P.S.|
Namagunga Mixed P.S.|
Ddiikwe C/U P.S.|
Nakibanga P.S.|
Kalagala Muslim P.S.|
Kijjo P.S.|
St. Agnes P.S.|
Wakiso UMEA|
St. Jude Wakiso|
Kasaayi R/C P.S.|
Salama School for the Blind||Special needs
Bugolombe P.S.|
Bamusuuta C/U P.S.|
Kabawala P.S.|
Sittankya P.S.|
Gonve UMEA|
Gonve C/U P.S.|
Nakiwaate P.S.|
Abdu Rahman Nakiwaate|
Mpumu P.S.|
Kikandwa P.S.|
St. Mark Kikandwa C/U P.S.|
Nalubabwe Muslim P.S.|
Bunyama P.S.|
Namulugwe|
Kyoga C/U P.S.|
Nabalanga P.S.|
Kazinga UMEA P.S.|
Bishop's West Primary School||Special needs
Luyobyo P.S.|
Bunakijja P.S.|
Bunankanda P.S.|
St. John Kikube P.S.|
Busennya P.S.|
Terere P.S.|
Namyooya St. Bazekuketa P.S.|
Kabimbiri R.C. P.S.|
St. Mulumba Nenyodde|
St. Joseph Balikuddembe Kulubbi P.S.|
Lutengo St. Kizito P.S.|
Kayanja Community School|
Kakukulu P.S.|
Nassejobe P.S.|
Kanyogoga P.S.|`,
 ss:`Mpunge Seed S.S.|mpunge|Seed school|Government|23
Koome Seed S.S.|koome|Seed school|Government|23
Kimenyedde Seed School|kimenyedde|Seed school|Government|23
Kamda Community S.S.|nakisunga
Kisowera S.S.S.|nama
Seeta College|nakisunga
Kasana Vocational S.S.S.|kasawo
Kasawo S.S.S.|kasawo
St. Kizito Nakibano|nagojje
B.L.K. Muwonge Ntunda|ntunda
Namataba S.S.|namataba
Namanoga S.S.|seeta
Kojja S.S.S.|ntenjeru
Nakanyonyi S.S.S.|ntenjeru
Sir Apollo Kaggwa S.S.|nakisunga
Namakwa S.S.|
Namuganga S.S.S.|seeta
Namasumbi Moslem School|kyampisi
Namataba Technical Institute|namataba|Technical institute`,
 r:`Mukono–Kayunga–Njeru road|central|94 km|National road (UNRA), tarmac|2|Functional
Ntenjeru–Bule road|mpatta|18.5 km|Upgrade to tarmac (GKMA-UDP), Phase 1 7.8 km and Phase 2 10.5 km|4|Under construction
Kame–Nabuuti–Katosi road|katosi|8.3 km|Upgrade to tarmac (GKMA-UDP)|4|Not yet built
Kigombya–Seeta road|nakisunga|8.8 km|Upgrade (GKMA-UDP), design stage|4|Not yet built
Nakayaga–Seeta–Kayanja road|namataba|17.4 km|Upgrade (GKMA-UDP), design stage|4|Not yet built
Nsanja–Mpunge–Kiziru road|mpunge|22.4 km|Feasibility and design (GKMA-UDP)|4|Not yet built
Kigombya–Seeta–Sezibwa road|nakisunga|14.0 km|Routine mechanised maintenance
Kisowera–Kasana road|nama|12.3 km|Routine mechanised maintenance
Lutengo–Walusubi road||8.8 km|Routine mechanised maintenance
Lubugumu–Bugigi road||10.5 km|Routine mechanised maintenance
Kyabazaala–Kikooma road|ntunda|7.0 km|Routine mechanised maintenance
Ntunda–Namukupa–Kimooli road|ntunda|7.0 km|Routine mechanised maintenance
Kyabazaala–Walubira–Ntoonto road|ntunda|7.3 km|Routine mechanised maintenance
Mayangayanga–Nagojje road|nagojje|11.0 km|Routine mechanised maintenance
Kyampisi–Kiwumu road|kyampisi|6.5 km|Routine mechanised maintenance
Bumbajja–Nsonga road|nakisunga|7.5 km|Routine mechanised maintenance
Nakisunga–Byafula road|nakisunga|9.0 km|Routine mechanised maintenance
Byafula–Katente road|nakisunga|8.6 km|Routine mechanised maintenance`,
 w:`Ntunda–Kyabazaala pumped piped water scheme|ntunda|Piped water|Commissioned FY2025/26|4|Functional
Bugombe gravity flow scheme|koome|Gravity flow scheme|Design report only|4|Not yet built
Hand-pump boreholes (3), Nagojje and Mpatta|nagojje|Boreholes|Drilled FY2025/26|4
Boreholes rehabilitated (18)||Boreholes|Locations not stated in the report|4`,
 m:`Nakifuma Market|nakifuma|Market|Under construction|4|Under construction
Kyetume slaughter slab|goma|Slaughter slab|Under construction|4|Under construction
Katosi fish landing site|katosi|Landing site
Buleebi fish landing site|mpunge|Landing site
Kisakombe drainage|katosi|Drainage|Under construction|4|Under construction`
},
hoima:{
 h:`Kigorobya HC IV|kigorobya|HC IV
Tonya HC III|kyabigambire|HC III
Mparangasi HC III|buhanika|HC III
Butema HC III|kitoba|HC III
Dwoli HC III|kigorobyatc|HC III
Kiseke HC II|kigorobyatc|HC II
Mbarara HC II|kigorobyatc|HC II
Kyabasengya HC II|kigorobyatc|HC II
Kapaapi HC III|kapaapi|HC III
Buraru HC III|buraru|HC III
Buseruka HC III|buseruka|HC III|Government|4|Under construction|Hospital construction under way (UGX 6.55bn)
Kabaale HC III|kabaale|HC III
Bombo Health Centre|bombo||PNFP
St Jude Tadeo Kitana Health Centre|||PNFP
Kasomoro HC II||HC II
Kibaire HC II||HC II
Kibiro HC II|kigorobya|HC II
Kisabagwa HC II||HC II`,
 s:`Kasenyi Lyato P.S.|
Buseruka P.S.|buseruka
Bineneza P.S.|
Kasomoro P.S.|
Kibugubya P.S.|
Kyabigambire P.S.|kyabigambire
Nyamirima C/U P.S.|
Katuugo P.S.|
Kisabagwa P.S.|
Nyakabingo P.S.|
Butema BCS P.S.|kitoba
Katereiga P.S.|
Buhamba C/U P.S.|
Dwoli P.S.|kigorobyatc
Mbarara P.S.|kigorobyatc
Kitoba P.S.|kitoba
Kapaapi P.S.|kapaapi
Kabaale Public School|kabaale
Kigorobya C/U P.S.|kigorobya`,
 ss:`Kidukuru Seed S.S.||Seed school|Government|23
Kigorobya Seed S.S.|kigorobya|Seed school|Government|23
St Thomas Moore S.S.|kigorobyatc
Buseruka S.S.|buseruka
Kakindo S.S.|
Sir Tito Winyi S.S.|
St Cyprian S.S. Butema|kitoba`,
 r:``,
 w:`Kyakatugo water scheme|
Karanwango water scheme|
Kigaaga water scheme|
Kihungura water scheme|
Kyakayaya water scheme|
Isiriza water scheme|
Wayayo water scheme|
Kisabagwa (Kigawa) water scheme|`,
 m:`Rwentale fish landing site||Landing site`
},
kotido:{
 h:`Kacheri HC IV|kacheri|HC IV
Nakapelimoru HC III|nakapelimoru|HC III
Rengen HC III|rengen|HC III
Lokitelaebu HC III|lokitelaebutc|HC III
Kamor HC III|kamor|HC III
Napumpum HC III|napumpum|HC III
Rikitae HC II|panyangara|HC II
Lokiding HC II||HC II
Apaplopus HC II|kamor|HC II
Apalopama HC II|kapeta|HC II
Losakucha HC II|kapeta|HC II
Lokorok HC II|lokwakial|HC II
Lopuyo HC II|longaroe|HC II
Nakwakwa HC II|maaru|HC II`,
 s:`Lopuyo P.S.|longaroe
Nakoreto P.S.|
Nakwakwa P.S.|maaru
Lokorok P.S.|lokwakial
Nakapelimoru P.S.|nakapelimoru
Maaru P.S.|maaru
Napumpum P.S.|napumpum
Lokiding P.S.|
Losakucha P.S.|kapeta
Rengen P.S.|rengen
Lokitelaebu P.S.|lokitelaebutc
Kalosarich P.S.|
Kacheri P.S.|kacheri
Kanair P.S.|kanair||Government||Closed|Listed as closed in the report`,
 ss:`Kacheri S.S.S.|kacheri
Panyangara Seed School|panyangara|Seed school|Government|23
Rengen Seed S.S.|rengen|Seed school|Government|23
Nakapelimoru Army S.S.|nakapelimoru`,
 r:`Kobeb–Kalongolemuge–Nakapelimoru security road|nakapelimoru|80 km|Security road (Ministry of Works, Lot 2), opened from 2023|3|Under construction|sec
Dopeth–Nakoreto–Lopuyo road|longaroe|9 km|Rehabilitation, swamp raising and drainage
Maaru–Nakwakwa–Lopuyo road|maaru|9 km|Rehabilitation, swamp raising and drainage
Nakoreto–Nakwakwa road|maaru|3.2 km|Rehabilitation
Kadukan–Kaidila road||7.1 km|Maintenance
Lodele–Nakapelimoru–Potongor road|nakapelimoru||Emergency drainage
Lokipworangakinei river crossing|||Emergency works`,
 w:`Production boreholes (8)||Boreholes|Siting and drilling FY2026/27|4
Boreholes rehabilitated (25)||Boreholes||4
Kalekori water reticulation||Piped water
Kadocha climate-smart irrigation|kanair|Irrigation||4`,
 m:`Nakapelimoru market|nakapelimoru|Market
Kanair market|kanair|Market
Loletio market|loletio|Market`
},
moroto:{
 h:`Nadunget HC IV|nadunget|HC IV
Kakingol HC III|katikekile|HC III
Kalemungole HC III|tapac|HC III
Tapac HC III|tapac|HC III
Ruupa HC III|rupa|HC III
St Pius Kidepo Rupa HC III|rupa|HC III|PNFP
Loputuk HC III|loputuk|HC III
Acherer HC II|nadunget|HC II
Kosiroi HC II|tapac|HC II
Kodonyo HC II|tapac|HC II
Lopelipel HC II|tapac|HC II
Nakiloro HC II|katikekile|HC II
Lotirir HC II||HC II`,
 s:`Lia P.S.|katikekile
Kaloi P.S.|rupa
Naitakwae P.S.|nadunget
Tapac P.S.|tapac
Loyaraboth P.S.|tapac
Rupa P.S.|rupa
Moroto K.D.A. P.S.|rupa
Moroto Army P.S.|rupa
Moroto Rainbow P.S.|rupa
Acherer P.S.|nadunget
Nadunget P.S.|nadunget
Kakingol P.S.|katikekile
Loputuk P.S.|loputuk
Nawanatau P.S.|
Kasimeri Integrated School|
Musas P.S.|
Lokisilei P.S.|
Lokitumo P.S.|`,
 ss:`Nadunget S.S.S.|nadunget
Katikekile Seed S.S.|katikekile|Seed school|Government|23
Nakiloro Seed S.S.|katikekile|Seed school|Government|23
Rupa Seed School|rupa|Seed school|Government|23`,
 r:`Nataparkwangan road and Acherer bridge|nadunget||Rehabilitation (not started, carried forward)||Not yet built|sec`,
 w:`Kosiroi trading centre water system|tapac|Piped water|Planned Q2 FY2026/27|4|Not yet built
Irrigation sites rehabilitated (20)||Irrigation||4`,
 m:`Kosiroi trading centre|tapac|Trading centre
Elukangor trading centre|tapac|Trading centre
Timgorok trading centre|tapac|Trading centre`
},
nakaseke:{
 h:`Nakaseke Hospital|nakasekebutalangu|Hospital
Kiwoko Hospital|kiwokotc|Hospital|PNFP
Semuto HC IV|semuto|HC IV
Ngoma HC IV|ngoma|HC IV
Bidabugya HC III||HC III
Kinyogoga HC III|kinyogoga|HC III
Kapeeka HC III|kapeeka|HC III
Wakyato HC III|wakyato|HC III
Kirema HC III||HC III
Kalegge HC III||HC III
Mifunya HC III||HC III
Butalangu HC III|nakasekebutalangu|HC III
Kinoni HC III|kinoni|HC III
Kikamulo HC III|kikamulo|HC III
Kalagala HC II||HC II
Wansalangi HC II||HC II
Kabogwe HC II||HC II
Lusanja HC II||HC II
Namusaale HC II||HC II
Kikandwa HC II||HC II
St John's Bukatira HC II||HC II
Bulyake HC II||HC II
Kyangatto HC II||HC II
Nakaseeta HC II||HC II
Kigegge HC II||HC II`,
 s:`Kapeeka P.S.|kapeeka
Kiwoko P.S.|kiwokotc
Kifampa P.S.|
Lumpewe C/U P.S.|`,
 ss:`Wakyato Seed S.S.|wakyato|Seed school|Government|23
Kikamulo Seed S.S.|kikamulo|Seed school|Government|23
Kinyogoga Seed S.S.|kinyogoga|Seed school|Government|23
Nakaseke Seed School|nakaseke|Seed school|Government|23
Katooke Moslem S.S.|
Kaloke Christian High School|
Kapeeka S.S.|kapeeka
Kasangombe S.S.|kasangombe
Katalekammese Modern S.S.|
Kijjaguzo S.S.|
Kiwoko S.S.|kiwokotc
Mazzolidi College|
Ngoma S.S.|ngoma
St. Joseph S.S. Kasambya|
Nakaseke PTC||Teacher training college
Nakaseke Technical Institute||Technical institute`,
 r:``,w:`Butalangu water reticulation|nakasekebutalangu|Piped water`,m:``
},
bukedea:{
 h:`Bukedea HC IV|bukedeatc|HC IV
Kachumbala HC IV|kachumbala|HC IV
Kabarwa HC III|kabarwa|HC III
Kidongole HC III|kidongole|HC III
Kangole HC III|kangole|HC III
Kolir HC III|kolir|HC III
Akuoro HC III|kolir|HC III
Malera HC III|malera|HC III
Kocheka HC III|kocheka|HC III
Nalugai HC III|kocheka|HC III
Okunguro HC III||HC III
Kachumbala Mission Dispensary|kongungatc||PNFP
St Martha Maternity Home HC II|kongungatc|HC II|PNFP
Bukedea Mission HC II||HC II|PNFP
Tajar HC II||HC II
Apopong HC II||HC II`,
 s:`Kachumbala P.S.|kachumbala
Kachaboi Mukura P.S.|kachumbala
Bukedea P.S.|bukedeatc
Bukedea Township P.S.|bukedeatc
Bukedea Demo. P.S.|bukedeatc
Okunguro P.S.|bukedeatc
Okunguro Parents P.S.|bukedeatc
Tamula Muslim P.S.|bukedeatc
Chodong P.S.|kidongole
Kanyamutamu New P.S.|kidongole
Auruku-Kanyanga P.S.|kidongole
Kawo Kidongole P.S.|kidongole
Kidongole P.S.|kidongole
Koboli P.S.|kidongole
Kotolut P.S.|kidongole
Akero P.S.|bukedea
Akuoro P.S.|bukedea
Kaloko P.S.|bukedea
Kamon P.S.|bukedea
Kasoka P.S.|bukedea
Kokutu P.S.|bukedea
Miroi P.S.|kolir
Okula P.S.|kolir
Kagoloto P.S.|kolir
Kanyipa P.S.|kolir
Kolir P.S.|kolir
Miroi-Rock P.S.|kolir
Abitibit P.S.|malera
Kachonga P.S.|malera
Kanyanga P.S.|malera
Kokwech P.S.|malera
Malera P.S.|malera
Malera-Okouba P.S.|malera
Abilaep P.S.|
Acomai P.S.|
Aege-Otimonga P.S.|
Akou-Etome P.S.|
Akutot P.S.|
Akwarikwar P.S.|
Albert Osanyuk P.S.|`,
 ss:`Kabarwa Seed School|kabarwa|Seed school|Government|23
Kidongole Seed S.S.|kidongole|Seed school|Government|23
Malera S.S.|malera
Aminit High School|aminit
Bukedea S.S.|bukedeatc
Kolir Comprehensive S.S.|kolir
Kongunga High School|kongungatc
St Theresa S.S. Okunguro|
St. Joseph's S.S. Bukedea|bukedeatc`,
 r:``,w:`Bukedea Town Council water tower|bukedeatc|Water tower`,m:``
},
kiruhura:{
 h:`Kiruhura HC IV|kiruhuratc|HC IV
Rushere Community Hospital|rusheretc|Hospital
Kashongi HC III|kashongi|HC III
Kitura HC III|kitura|HC III
Lake Mburo HC III|kanyaryeru|HC III
Rwabarata HC III|sanga|HC III
Rwabigyemano HC III|nyakashashara|HC III
Sanga HC III|sanga|HC III
Nyakashashara HC III|nyakashashara|HC III
Rurambira HC III|nyakashashara|HC III
Kinoni HC III|kinoni|HC III
Kikatsi HC III|kikatsi|HC III
St Mary's HC III Kyeibuza|kikatsi|HC III|PNFP
Nshwere HC III|rusheretc|HC III
Rweshande HC III|rwenshande|HC III
Rwetamu HC III|rwetamu|HC III
Rwanyangwe HC II|kashongi|HC II
Mooya HC II|kitura|HC II
Nyakahita HC II|nyakashashara|HC II`,
 s:`Byanamira Modern P.S.|kashongi
Byanamira P.S.|kashongi
Kiruruma P.S.|kashongi
Kabushwere P.S.|kashongi
Akatenga P.S.|kashongi
Kashongi I P.S.|kashongi
Kashongi II P.S.|kashongi
Mbuga P.S.|kashongi
Mabaare P.S.|kashongi
Rwanyangwe P.S.|kashongi
Rwenjubu P.S.|kashongi
Rweminago P.S.|kashongi
Rwengiri P.S.|kashongi
Kitura C/U P.S.|kitura
Kitura P.S.|kitura
Kyamarebe P.S.|kitura
Mooya Catholic P.S.|kitura
Mooya C/U P.S.|kitura
Rwobuhura P.S.|kitura
Rwemamba I P.S.|
Rwemamba II P.S.|
Kaku P.S.|
Rwamuranda P.S.|
Rwemikunyu P.S.|
Kikatsi P.S.|kikatsi
Kamarya P.S.|
Nyakashashara P.S.|nyakashashara
Kyakabunga P.S.|nyakashashara
Ryakyenda P.S.|
Karengo P.S.|
Nyakahita II P.S.|nyakashashara
Biruinduma P.S.|
Rurambiira P.S.|nyakashashara
Kashwa P.S.|
Kanyabihara P.S.|
Rwabigyemano P.S.|nyakashashara
Rwomugina P.S.|`,
 ss:`Kikatsi Seed S.S.|kikatsi|Seed school|Government|23
Nyakashashara Seed School|nyakashashara|Seed school|Government|23
Kitura St Peter S.S.|kitura
Kaaro High School|
Lake Mburo S.S.S.|kanyaryeru
Kashongi High School|kashongi
Sanga S.S.S.|sanga`,
 r:``,
 w:`Kyakabunga piped water system|nyakashashara|Piped water
Embare piped water|kikatsi|Piped water
Nyakahita borehole|nyakashashara|Borehole|Rehabilitation`,m:``
},
mbale:{
 h:`Busiu HC IV|busiu|HC IV
Lwangoli HC III|busoba|HC III
Bukiende HC III|bukiende|HC III
Bunapongo HC III|nyondo|HC III
Busano HC III|busano|HC III
Buwangwa HC III|busano|HC III
Budwale HC III|budwale|HC III
Namawanga HC III|bumasikye|HC III
Bumasikye HC III|bumasikye|HC III
Wanale HC III|wanale|HC III
Siira HC III|bumbobi|HC III
Naiku HC III|bumbobi|HC III
Makhonje HC III|bungokho|HC III
Bumadanda HC II|bubyangu|HC II
Makhai HC II|bumasikye|HC II
Busoba Epicentre HC II|busoba|HC II
Bugema HC II||HC II
Kigezi HC II|lukhonge|HC II
Nabumali HC II|nabumalitc|HC II
Nasasa HC II||HC II
Muruba HC II||HC II
Thornbury Bufumbo HC|bufumbo||PNFP
Jewa HC|jewatc
Nyondo HC|nyondo`,
 s:`Bukikoso P.S.|busoba
Bubyangu P.S.|bubyangu
Bumadanda P.S.|bubyangu
Bufukhula P.S.|busoba
Bunanimi P.S.|busoba
Manyenya P.S.|busoba
Busoba P.S.|busoba
Lwangoli P.S.|busoba
Makhai P.S.|bumasikye
Namwalye P.S.|
Bukhakosi P.S.|
Mulatsi P.S.|
Rongoro P.S.|
Wolukyera P.S.|
Bumaliro P.S.|
Burukuru P.S.|
Tubeyi P.S.|
Nabukhoma P.S.|busiu
Makhonje P.S.|bungokho
Bubirabi P.S.|
Lwalera P.S.|
Bumageni Army P.S.|
Bushikori P.S.|
Khamoto P.S.|
Namatsale P.S.|
Lwambogo P.S.|nyondo
Shitulwa P.S.|nyondo
Bufooto P.S.|busano
Butsongola P.S.|busano
Bukhanakwa P.S.|busano
Busano P.S.|busano
Buwangwa P.S.|busano
Busabulo P.S.|bufumbo
Buzalangizo P.S.|bufumbo
Kaama P.S.|budwale
Budwale P.S.|budwale
Bukingala P.S.|lukhonge
Nabweye P.S.|lukhonge
Namawanga P.S.|bumasikye
Nambwa P.S.|`,
 ss:`Bubentsye Seed School||Seed school|Government|23
Nabumali Secondary School|nabumalitc
Mbale School for the Deaf||Special needs
Bungokho Secondary School|bungokho
Makhai S.S.|bumasikye
Busiu Secondary School|busiu
Namawanga S.S.S.|bumasikye
Nyondo S.S.|nyondo
Busano Secondary School|busano
Musese Secondary School|
Wanale Secondary School|wanale
Bumasikye S.S.|bumasikye
Bubyangu S.S.|bubyangu
Mulatsi Secondary School|
Bufumbo Secondary School|bufumbo
St. John Bosco Nyondo PTC|nyondo|Teacher training college
Maumbe Mukwana Vocational Training Institute||Vocational institute`,
 r:``,w:``,m:`Muanda Kimwanga Market|bumasikye|Market`
},
yumbe:{
 h:`Yumbe HC IV|yumbetc|HC IV
Midigo HC IV|midigo|HC IV
Apo HC III|apo|HC III
Alilia HC III|apo|HC III
Kerila HC III|apo|HC III
Kerwa HC III|kerwa|HC III
Kei HC III|kei|HC III
Bangatuti HC III||HC III
Yangani HC III||HC III
Bidibidi HC III||HC III
Swinga HC III||HC III
Amaniri HC III||HC III
Mocha HC III||HC III
Jomorogo HC III||HC III
Komgbe HC III||HC III
Yoyo HC III||HC III
Ariwa HC III|ariwa|HC III
Ayivu HC III||HC III
Okubani HC III||HC III
Kochi HC III|kochi|HC III
Yayari HC III||HC III
Barakala HC III|barakalatc|HC III
Kulikulinga HC III|kulikulingatc|HC III
Lobe HC III|lobetc|HC III
Dramba HC III||HC III
Matuma HC III||HC III
Iyete HC III||HC III
Koro HC III||HC III
Nyori HC III||HC III
Lodonga HC|lodongatc
Abiriamajo HC II||HC II
Mongoyo HC II||HC II
Moli HC II||HC II
Locomgbo HC II||HC II
Okuyo HC II||HC II
Goboro HC II||HC II
Lokpe HC II||HC II
Pajama HC II||HC II
Gichara HC II||HC II
Tuliki HC II||HC II
Ambelechu HC II||HC II
Aliapi HC II||HC II
Ombachi HC II||HC II
Alnoor HC II||HC II|PNFP`,
 s:`Banika Islamic P.S.|
Eleke P.S.|
Fataha P.S.|
Omba P.S.|
Kilaji P.S.|
Mijale P.S.|
Matu P.S.|
Kerwa P.S.|kerwa
Mijikita P.S.|
Akia P.S.|
Awoba P.S.|
Drachia Hill P.S.|
Kubali P.S.|
Urungu P.S.|
Kanabu Hill P.S.|
Keyi P.S.|kei
Lobe P.S.|lobetc
Alaba Islamic P.S.|
Moli P.S.|
Rimbe P.S.|
Kulinga P.S.|`,
 ss:``,r:``,w:``,
 m:`Nachalua storage and processing facility||Produce store
Bidibidi storage and processing facility||Produce store`
},
arua:{
 h:`Kuluva Hospital||Hospital|PNFP
Bondo HC IV|arivu|HC IV
Anyavu HC III|vurra|HC III
Logiri HC III|logiri|HC III
Lazebu HC III|vurra|HC III
Kawuanzeti HC III||HC III
Opia HC III||HC III
Vurra HC III|vurra|HC III
Ajia HC III|ajia|HC III
Ayayia HC III|ajia|HC III`,
 s:`Anguru Parents P.S.|arivu
Awika P.S.|arivu
Bondo P.S.|arivu
Oleni P.S.|arivu
Eceko P.S.|arivu
Anava P.S.|arivu
Arivu P.S.|arivu
Okpova P.S.|arivu
Enzeva P.S.|arivu
Okazara P.S.|arivu
Abira Parents P.S.|vurra
Anyavu P.S.|vurra
Ejirikombeni P.S.|vurra
Adravu P.7 School|vurra
Chiaba COPE P.S.|vurra
Endreku P.S.|vurra
Lazebu P.S.|vurra
Olaka P.S.|vurra
Bendulu P.7 School|vurra
Mbaro P.S.|vurra
Okavu P.S.|vurra
Omiro Parents P.S.|vurra
Chiaba P.7 School|vurra
Oliba P.7 School|vurra
Ketekele P.7 School|vurra
Ajono P.S.|logiri
Ayiova P.S.|logiri
Anzuu P.S.|logiri
Ayelembe P.S.|logiri
Eruba P.S.|logiri
Ewava P.S.|logiri
Ezuku P.7 School|vurra
Ringili P.S.|logiri
Ave P.S.|logiri
Opia P.S.|logiri
Oyoo P.S.|logiri
Ekarakafe P.S.|vurra
Tilevu P.S.|vurra
Abiki P.S.|ajia`,
 ss:`Bondo Army S.S.S.|arivu
Anyavu S.S.S.|vurra
Logiri Girls S.S.S.|logiri
Ocoko Modern S.S.|arivu
Vurra S.S.|vurra
Arivu S.S.|arivu
Okufura S.S.|`,
 r:``,
 w:`Yiapi village well||Well
Boreholes rehabilitated (6)||Boreholes||4`,
 m:`Arivu Market|arivu|Market|Planned|4|Not yet built`
},
aruacity:{
 h:`Adumi HC IV|ayivudivision|HC IV
AMC Oli HC IV|aruacentraldivision|HC IV
Pajulu HC III|ayivudivision|HC III
Aroi HC III|ayivudivision|HC III
Ediofe HC III|ayivudivision|HC III
Ombdriondrea HC III|ayivudivision|HC III
Orivu HC III|ayivudivision|HC III
Ayivuni HC III|ayivudivision|HC III
Riki HC III||HC III
Police HC III|aruacentraldivision|HC III
Oreku HC II|ayivudivision|HC II
Ojee Adumi HC|ayivudivision`,
 s:`Abia P.7 School|
Abiria P.S.|
Aliba P.S.|ayivudivision
Alivu Community Tilevu|
Alua P.7 School|
Ambeko P.S.|
Ania P.S.|
Anyafio P.S.|
Anyara COPE School|
Aripezu P.S.|
Aroi P.S.|ayivudivision
Arua Demo. School|aruacentraldivision
Arua Hill P.S.|aruacentraldivision
Arua Islamic P.S.|aruacentraldivision
Arua Parents P.S.|aruacentraldivision
Arua P.S.|aruacentraldivision
Arua Prisons P.S.|aruacentraldivision
Arua Public P.S.|aruacentraldivision
Asuru P.S.|
Awindiri P.S.|
Bibia P.S.|
Binze P.S.|
Budrabe P.7 School|
Driciri P.S.|
Driwala P.S.|
Ediofe Boys P.7 School|ayivudivision
Ediofe Girls P.7 School|ayivudivision
Eku P.S.|
Eleku P.S.|
Endru P.S.|`,
 ss:`St. Peter's S.S.|ayivudivision
Arua Public S.S.|aruacentraldivision
Arua S.S.|aruacentraldivision
Adumi S.S.|ayivudivision
Awara College Etori|ayivudivision
Micu S.S.|`,
 r:`Selected city roads (open and grade)|aruacentraldivision||Upgrading (UGX 4.15bn, FY2026/27)|4`,w:``,m:``
},
hoimacity:{
 h:`Buhanika HC III|hoimawestdivision|HC III
Bujumbura HC III|hoimaeastdivision|HC III
Kyakapeya HC III||HC III
Karongo HC III||HC III
Kihuukya HC III||HC III
Bacayaya HC II|hoimawestdivision|HC II
Azur Christian HC II|hoimawestdivision|HC II|PNFP
DHO's HC II|hoimawestdivision|HC II
Little Hospice Hoima|hoimaeastdivision||PNFP`,
 s:`Budaka P.S.|
Bwikya Muslim P.S.|hoimaeastdivision
Mparo P.S.|hoimaeastdivision
Bwikya Qur'an P.S.|hoimaeastdivision
Hoima Mixed P.S.|hoimaeastdivision
Hoima Public P.S.|
Bulemwa P.S.|
Karongo P.S.|
Mpaija P.S.|
Kasasa P.S.|
Bulera Demo. P.S.|
Buswekera P.S.|
Busiisi P.S.|
Drucilla Memorial P.S.|
Kyakapeya P.S.|
Butebere P.S.|
Kiduuma BCS P.S.|
Kiduuma C/U P.S.|
Kiriisa P.S.|
Bujwahya P.S.|
St. Bernadeta's P.S.|
St. Mary's P.S.|
St. Aloysious P.S.|
Kihomboza P.S.|
Kitemba P.S.|
Kyentale P.S.|
Kabale P.S.|
Kigarama P.S.|
Parajwoki P.S.|
Buhanika P.S.|hoimawestdivision`,
 ss:`Buhanika Seed S.S.|hoimawestdivision|Seed school|Government|23
Bwikya Muslim S.S.|hoimaeastdivision
Kitara S.S.S.|hoimawestdivision
St Andrea Kaahwa's College|
Duhaga S.S.|hoimawestdivision`,
 r:`Central business district roads|hoimaeastdivision||Roads and bridges (UGX 2.29bn, FY2026/27)|4`,w:``,m:``
},
mbalecity:{
 h:`Namatala HC IV||HC IV
Bufumbo HC IV||HC IV
Kolonyi HC IV||HC IV
Bukasakya HC III||HC III
Malukhu HC III||HC III
Nakaloke HC III|northerndivision|HC III
Lwasso HC III|northerndivision|HC III
Namakwekwe HC III||HC III
Busamaga HC II||HC II
Islamic University HC II||HC II|PNFP
St. Fatima Gangama HC II||HC II|PNFP
Nankusi HC II||HC II
Mbale Municipal Health Centre|
Bungokho Mutoto Health Centre|
Namanyonyi Health Centre|
St Austin Dispensary||Dispensary|PNFP
CURE Children's Hospital Mbale||Hospital|PNFP`,
 s:`Nabisolo P.S.|industrialdivision
Biraha P.S.|
Boma P.S.|
Bugema Quran P.S.|
Bujoloto P.S.|
Bukasakya P.S.|
Bulweta P.S.|
Bumalunda P.S.|
Bumboi P.S.|
Bumuluya P.S.|
Busajjabwankuba P.S.|
Busamaga P.S.|
Busimba P.S.|
Buwamwangu P.S.|
Buwangolo P.S.|
Buyonjo P.S.|
Doko P.S.|
Fairway P.S.|
Gangama P.S.|
I.U.I.U. P.S.|
Jalilu P.S.|
Kolonyi P.S.|
Lubembe P.S.|
Lwasso P.S.|northerndivision
Lwele P.S.|
Mabale P.S.|
Madrasa Najja P.S.|
Magada P.S.|
Maluku P.S.|
Masaba P.S.|`,
 ss:`Lwasso Seed S.S.|northerndivision|Seed school|Government|23
Bukonde Secondary School|industrialdivision
Mbale High School|
Nakaloke S.S.|northerndivision
Nkoma S.S.|`,
 r:`UCMID roads and bridges|||Improvement (UGX 3.70bn, FY2026/27)|4`,w:``,m:``
}
};

// ---------- build the register ----------
const REG_TYPES={h:{t:'Health',ic:'🏥',n:'Health facilities'},s:{t:'School',ic:'🏫',n:'Primary schools'},ss:{t:'Secondary',ic:'🎓',n:'Secondary and skills'},
  rp:{t:'Road',ic:'🛣️',n:'Roads for produce'},rs:{t:'Security road',ic:'🛡️',n:'Security roads'},w:{t:'Water',ic:'🚰',n:'Water and irrigation'},m:{t:'Market',ic:'🏪',n:'Markets, stores and landing sites'}};
const NDP_ERA={0:'Before NDP I (before 2010)',1:'NDP I (2010/11–2014/15)',2:'NDP II (2015/16–2019/20)',3:'NDP III (2020/21–2024/25)',23:'NDP II–III (seed school programme, from 2018/19)',4:'NDP IV (2025/26 on)'};
const isPastNDP=e=>e===1||e===2||e===3||e===23||e==='1'||e==='2'||e==='3'||e==='23';
function buildREG(cid){const R=REG_RAW[cid];if(!R)return [];const out=[];let n=0;
  const add=(k,line)=>{const p=line.split('|');if(!p[0].trim())return;n++;let type=k;
    if(k==='r')type=(p[6]||'')==='sec'?'rs':'rp';
    const it={id:'rg'+cid.slice(0,3)+n,k:type,n:p[0].trim(),sub:(p[1]||'').trim(),
      lvl:k==='r'?'':(p[2]||'').trim(),km:k==='r'?(p[2]||'').trim():'',own:k==='r'?'':(p[3]||'').trim(),work:k==='r'||k==='w'||k==='m'?(k==='r'?(p[3]||''):(p[3]||'')).trim():'',
      era:p[4]!==undefined&&p[4].trim()!==''?+p[4]:null,st0:(p[5]||'').trim()||null,note:k==='r'?'':(p[6]||'').trim(),src:cid};
    if(k==='h'||k==='s'||k==='ss'){it.own=it.own||(k==='h'?'':'Government-aided');it.work=''}
    if(k==='w'||k==='m'){it.lvl=(p[2]||'').trim();it.work=(p[3]||'').trim();it.own=''}
    out.push(it)};
  ['h','s','ss','r','w','m'].forEach(k=>(R[k]||'').split('\n').forEach(l=>add(k,l)));return out}
const REG=buildREG((window.CT_COUNCIL&&window.CT_COUNCIL.id)||'mukono');
const REG_COUNCIL=(window.CT_COUNCIL&&window.CT_COUNCIL.id)||'mukono';

// ---------- outcomes: what each asset is for (NSI-style measures, in plain words) ----------
// Each question: [key, question, [answers good→bad], what a leader can do if the answer is not good]
const REG_OUT={
 s:{why:'A school is there to teach. Count learning, not buildings.',q:[
  ['teach','Are the teachers in class?',['All','Most','Few','None'],'Talk to the head teacher and the School Management Committee. If it goes on, inform the Sub-county Chief and the District Education Officer.'],
  ['pupils','How many pupils are attending?',['Nearly all','About half','Few'],'Ask parents at the next village meeting why children are at home. Find the children who have dropped out.'],
  ['meal','Do pupils eat a midday meal at school?',['Yes','Some','No'],'Agree with parents on a school feeding plan (maize, beans or cash per term). Hungry children do not learn.'],
  ['lat','Are the latrines and water usable?',['Yes','Partly','No'],'Report it to the Sub-county Chief for the school facilities grant. Mobilise parents for small repairs.']]},
 ss:{why:'Secondary and skills schools prepare young people for jobs.',q:[
  ['teach','Are the teachers in class?',['All','Most','Few','None'],'Talk to the head teacher and the Board of Governors. If it goes on, inform the District Education Officer.'],
  ['enrol','Are classes full?',['Yes','Half','Few'],'Tell parents about free places in government schools (USE). Follow up students who dropped out.'],
  ['skill','Are practical rooms (labs, workshops) in use?',['Yes','Partly','No'],'Ask the head teacher what is missing. Raise it with the District Education Officer.']]},
 h:{why:'A health centre is there to treat people and keep mothers and babies alive.',q:[
  ['staff','Are health workers on duty?',['All','Some','None'],'Talk to the in-charge and the Health Unit Management Committee. If it goes on, inform the District Health Officer.'],
  ['drugs','Are basic medicines in stock?',['Yes','Some missing','Out of stock'],'Ask the in-charge when medicines were last delivered. Report a stock-out to the District Health Officer.'],
  ['birth','Do mothers give birth here?',['Most','Some','Few'],'Encourage mothers to deliver at the health centre. Ask what stops them (distance, cost, staff at night).'],
  ['water','Is there water and power?',['Yes','Partly','No'],'Report it to the Sub-county Chief and the District Health Officer.']]},
 rp:{why:'A feeder road is there to move produce to market and bring inputs in.',q:[
  ['pass','Can a lorry pass when it rains?',['Yes','Dry season only','No'],'Report the bad section (photo) to the Sub-county Chief and the District Engineer. Mobilise the community to clear drains.'],
  ['market','How long to the nearest market?',['Under 1 hour','1–2 hours','Over 2 hours'],'Tell farmers which buyers come when. Group farmers to sell together and share transport.'],
  ['gang','Is someone keeping the road (road gang)?',['Yes','Sometimes','No'],'Ask the Sub-county Chief about the road gang and the road maintenance money.']]},
 rs:{why:'A security road lets patrols reach people and recover stolen cattle fast.',q:[
  ['patrol','Can patrol vehicles get through?',['Yes','Dry season only','No'],'Tell the RDC and the CIMIC officer which section is cut. Clear bush with the community where it is safe.'],
  ['resp','When cattle are raided, does help come quickly?',['Yes','Sometimes','No'],'Raise it in the district and sub-county security committees with the RDC.'],
  ['trade','Do traders use the road safely?',['Yes','Sometimes','No'],'Agree with security and kraal leaders on safe travel times and routes.']]},
 w:{why:'A water point is there to give clean water close to home.',q:[
  ['work','Is it working today?',['Yes','Sometimes','No'],'Call the water user committee and the hand-pump mechanic. Report it to the Sub-county Chief and the District Water Officer.'],
  ['use','Are households using it?',['Many','Some','Few'],'Find out why people go elsewhere (distance, taste, fees).'],
  ['fee','Does the committee collect and keep repair money?',['Yes','Sometimes','No'],'Help the committee agree a small monthly fee and keep a record.']]},
 m:{why:'A market, store or landing site is there to help people sell for more.',q:[
  ['use','Is it used every week?',['Yes','Sometimes','Idle'],'Agree with traders and farmers what stops them using it. Raise idle facilities in council.'],
  ['who','Are local farmers or fishers selling here?',['Many','Some','Few'],'Mobilise producers to sell in groups. Tell them the market days.'],
  ['fees','Are fees collected and banked?',['Yes','Partly','Not known'],'Ask the Sub-county Chief for the collection records.']]}
};
const OUT_STATUS=['Working well','Partly working','Not working','Status not known'];

/* Shared by the field app and Mission 86: smart outcome checks by kind of asset (answers in words and ranges, maintenance with notes). */
const smartKind=it=>{const n=(it.n||'')+' '+(it.lvl||'')+' '+(it.type||'');
  if(it.k==='ag')return 'agro';
  if(it.k==='h'||/health|\bhc\b|hospital|clinic|dispensary|maternity|hospice/i.test(n))return 'health';
  if(it.k==='s'||it.k==='ss'||/school|p\.s\.|college|institute|ptc|polytechnic|seed s/i.test(n))return 'school';
  if(it.k==='rs')return 'secroad';
  if(it.k==='rp'||/road|bridge|culvert/i.test(n))return 'road';
  if(/valley|dam\b|tank|irrigat/i.test(n))return 'livewater';
  if(it.k==='w'||/water|borehole|spring|well|tap|piped/i.test(n))return 'water';
  if(/store|silo|warehouse|process|cooler|cooling|factory|mill|shea|slaughter|abattoir/i.test(n))return 'agro';
  if(/landing/i.test(n))return 'landing';
  if(/solar|power|energy|electric/i.test(n))return 'energy';
  if(/wetland|woodlot|nursery|forest/i.test(n))return 'env';
  if(it.k==='m'||/market|trading centre/i.test(n))return 'market';
  return 'other'};
// v21: one thing per question, answers in the question's own words, and "Can't tell" on every question.
// Keys and the order of answers are kept (position 0 is always the good answer), so earlier checks keep their meaning.
// "Equipment" questions that bundled several things are folded into the repair list.
const CANT_TELL="Can't tell",FINE='Nothing, all fine';
const STAFF=['All of them','Some','None',CANT_TELL],PAID=['Yes, all','Some','No',"Didn't ask"],CARE=['Yes, regularly','Sometimes','No',CANT_TELL];
const SMART={
 school:{why:'A school is there to teach. What counts is teachers in class and children learning.',q:[
  ['staff','Are the teachers at school today?',STAFF],
  ['paid','Ask the head teacher: were teachers paid this month?',PAID],
  ['users','About how many pupils are at school today? Count the whole school, not one class.',['Over 300','101–300','1–100','None',CANT_TELL],1],
  ['meal','Did the pupils eat a midday meal at school today?',['Yes, all','Some','No',CANT_TELL]],
  ['maint','What is not working or needs repair?',['Nothing, all fine','Leaking roof','Broken desks','Latrines full','Cracked walls','No water','No power'],2,1],
  ['care','Do the school committee or parents keep the school in repair?',CARE]]},
 health:{why:'A health centre treats people near home and keeps mothers and babies alive.',q:[
  ['staff','Are the health workers at work today?',STAFF],
  ['paid','Ask the in-charge: were staff paid this month?',PAID],
  ['users','About how many patients were seen yesterday? Ask the in-charge or look at the register.',['Over 50','11–50','1–10','None',CANT_TELL],1],
  ['drugs','Ask the in-charge: are basic medicines in stock?',['Yes','Some are missing','None in stock',CANT_TELL]],
  ['maint','What is not working or needs repair?',['Nothing, all fine','Leaking roof','Broken equipment','No power','No water','Dirty compound'],2,1],
  ['care','Does the health unit committee meet and follow up on problems?',CARE]]},
 road:{why:'A feeder road links farms to markets and services. Money paid should show as a road you can drive in the rains.',q:[
  ['pass','Can a loaded lorry use this road after rain?',['Yes','Only in the dry season','No',CANT_TELL]],
  ['users','Watch the road for 5 minutes. How many vehicles and boda bodas pass?',['Over 10','4–10','1–3','None'],1],
  ['equip','Are the drains and culverts (pipes under the road) clear?',['All clear','Some blocked','All blocked',CANT_TELL],0,1],
  ['maint','What needs repair?',['Nothing, all fine','Potholes','Blocked drains','Washed-out culvert','Bush on the road','Gullies'],2,1],
  ['care','Is anyone keeping the road in repair (a road gang or the community)?',CARE]]},
 secroad:{why:'A security road lets patrols reach people and recover raided cattle quickly.',q:[
  ['pass','Can patrol vehicles get through today?',['Yes','Only in the dry season','No',CANT_TELL]],
  ['users','Ask people living nearby: how often do patrols use this road?',['Every week','Every month','Rarely','Never',CANT_TELL],1],
  ['maint','What needs repair?',['Nothing, all fine','Section cut','Bush on the road','Washed-out crossing','Gullies'],2,1],
  ['care','Is anyone clearing the road?',CARE]]},
 water:{why:'A water point gives clean water close to home: healthier children and hours saved every day.',q:[
  ['work','Does it give water today when you pump or open it?',['Yes','Slowly, or only sometimes','No']],
  ['users','Ask the caretaker: about how many households collect water here?',['Over 100','31–100','1–30','None',CANT_TELL],1],
  ['maint','What is not working or needs repair?',['Nothing, all fine','Broken handle or pump','Leaking','Cracked floor around it (apron)','Dirty surroundings','Water tastes bad','Tap broken'],2,1],
  ['care','Does the water user committee collect money for repairs?',CARE]]},
 livewater:{why:'A valley tank or dam keeps animals and crops alive through the dry season: fewer cattle lost, less trekking, fewer fights over water.',q:[
  ['work','How much water is in it today?',['Full','About half','Low','Dry']],
  ['users','About how many farmers or herders are using it today?',['Over 50','11–50','1–10','None',CANT_TELL],1],
  ['maint','What is not working or needs repair?',['Nothing, all fine','Silted up','Fence broken','Water channel in (inlet) blocked','Dam wall (embankment) damaged','Leaking','Troughs broken'],2,1],
  ['care','Is a user committee looking after it?',CARE]]},
 market:{why:'A busy market helps local people sell for more.',q:[
  ['use','On market day, is the market open and busy?',['Yes, busy','Open but quiet','Closed or empty (idle)']],
  ['users','About how many traders come on market day?',['Over 100','21–100','1–20','None',CANT_TELL],1],
  ['maint','What is not working or needs repair?',['Nothing, all fine','Roof damaged','Drainage blocked','Garbage not collected','Toilets broken','No water','Stalls broken'],2,1],
  ['dues','Are market dues being collected?',['Yes','From some traders','No',CANT_TELL]]]},
 landing:{why:'A landing site is where fish is sold: clean and safe sites get better prices.',q:[
  ['use','Is the landing site used every day?',['Yes, every day','Some days','Not used (idle)']],
  ['users','About how many boats landed today?',['Over 50','11–50','1–10','None',CANT_TELL],1],
  ['maint','What is not working or needs repair?',['Nothing, all fine','Garbage','Broken toilets','No water','Cold store not working'],2,1]]},
 agro:{why:'A store, cooler or processing plant lets farmers sell dry, graded or chilled produce at a better price.',q:[
  ['staff','Is the operator or staff there today?',['Yes','Someone, but it is not running','No one there',CANT_TELL]],
  ['use','Is it running?',['Yes, every day','Some days','Not running (idle)']],
  ['users','Ask the operator or nearby farmers: about how many farmers brought produce or milk this month?',['Over 50','11–50','1–10','None',CANT_TELL],1],
  ['maint','What is not working or needs repair?',['Nothing, all fine','Machine broken','No power','Roof damaged','Pests in store','Generator not working','No water'],2,1]]},
 energy:{why:'Power lets health centres, schools and businesses work after dark.',q:[
  ['work','Is it giving power today?',['Yes','Some of the time','No',CANT_TELL]],
  ['users','About how many homes, schools or businesses get power from it?',['Over 100','21–100','1–20','None',CANT_TELL],1],
  ['maint','What needs repair?',['Nothing, all fine','Panels dirty or broken','Batteries dead','Parts stolen','Cables damaged'],2,1],
  ['care','Do the users or the operator pay for repairs?',CARE]]},
 env:{why:'Wetlands and trees hold water and soil for the dry months and protect against floods.',q:[
  ['work','Overall, is it in good condition?',['Yes','Partly','No',CANT_TELL]],
  ['maint','What problems do you see?',['Nothing, all fine','New gardens inside','Trees cut','Burning','Rubbish dumped'],2,1],
  ['care','Is anyone looking after it?',CARE]]},
 other:{why:'Public money built this. It should serve the people it was built for.',q:[
  ['staff','Are the staff there today?',STAFF],
  ['paid','Ask the person in charge: were staff paid this month?',PAID],
  ['users','About how many people are using it today?',['Over 100','21–100','1–20','None',CANT_TELL],1],
  ['maint','What is not working or needs repair?',['Nothing, all fine','Roof','Walls','Power','Water','Equipment'],2,1]]}
};
const SMART_UNKNOWN=["Not known","Can't tell","Didn't ask"];
// q = [key, question, answers good→bad, flag (1=range, 2=multi-select), note allowed]
function smartStatus(kind,ans){const Q=(SMART[kind]||SMART.other).q;let worst=0,n=0;
  Q.forEach(([k,,opts,flag])=>{const v=ans[k];if(v==null)return;
    if(flag===2){const probs=(Array.isArray(v)?v:[]).filter(x=>x>0);if(probs.length){worst=Math.max(worst,probs.length>=2?1:.5)}n++;return}
    if(SMART_UNKNOWN.includes(opts[v])||opts[v]==null)return;const s=v/((opts.filter(o=>!SMART_UNKNOWN.includes(o)).length-1)||1);worst=Math.max(worst,s);n++});
  if(!n)return 'Status not known';return worst>=1?'Not working':worst>0?'Partly working':'Working well'}
const chipCSS=`<style>.sq{margin-top:12px}.sq .ql{font-weight:800;font-size:14px}.sq .opts{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}.sq .opts label{border:2px solid var(--n-200,#ddd);border-radius:999px;padding:9px 13px;display:inline-flex;gap:6px;align-items:center;cursor:pointer;font-size:14px;font-weight:700;background:#fff}.sq .opts input{position:absolute;opacity:0;width:1px;height:1px}.sq .opts label:has(input:checked){border-color:var(--g);background:#e9f7ef}.sq .opts label:has(input:checked)::before{content:'●';color:var(--g)}.sq .opts label:not(:has(input:checked))::before{content:'○';color:var(--n-400)}</style>`;
function smartForm(kind,last,prefix){const S=SMART[kind]||SMART.other,a=(last&&last.ans)||{},px=prefix||'sq';
  return chipCSS+S.q.map(([k,q,opts,flag,note])=>{const multi=flag===2;
    return `<div class="sq"><div class="ql">${esc(q)}${flag===1?' <span class="xs mut" style="font-weight:600">(a rough count is fine)</span>':''}${multi?' <span class="xs mut" style="font-weight:600">(tap all you see)</span>':''}</div><div class="opts">${opts.map((o,i)=>`<label><input type="${multi?'checkbox':'radio'}" name="${px}_${k}" value="${i}" ${multi?((a[k]||[]).includes(i)?'checked':''):(a[k]===i?'checked':'')}>${esc(o)}</label>`).join('')}</div>
     ${note?`<input class="in" id="${px}n_${k}" placeholder="Note (optional)" style="margin-top:6px" value="${esc((last&&last.notes&&last.notes[k])||'')}">`:''}</div>`}).join('')}
function smartRead(kind,prefix){const S=SMART[kind]||SMART.other,px=prefix||'sq',ans={},notes={};
  S.q.forEach(([k,,opts,flag,note])=>{if(flag===2){const v=[...document.querySelectorAll(`input[name="${px}_${k}"]:checked`)].map(x=>+x.value);if(v.length)ans[k]=v.includes(0)&&v.length>1?v.filter(x=>x>0):v}
    else{const r=document.querySelector(`input[name="${px}_${k}"]:checked`);if(r)ans[k]=+r.value}
    if(note){const t=($('#'+px+'n_'+k)?.value||'').trim();if(t)notes[k]=t}});return {ans,notes}}
const smartText=(kind,ans)=>(SMART[kind]||SMART.other).q.filter(q=>ans[q[0]]!=null).map(q=>q[1].replace(/\s*\(choose all that apply\)/,'').replace(/\?$/,'')+': '+(Array.isArray(ans[q[0]])?ans[q[0]].map(i=>q[2][i]).join(', '):q[2][ans[q[0]]])).join('; ');
// What a leader can do when an answer is not good
const SMART_DO={staff:'Talk to the head or in-charge and the management committee. If it goes on, tell the Sub-county Chief and the district officer for that service.',
 paid:'Ask the head or in-charge when salaries last came. Report unpaid staff to the Sub-county Chief and the district Human Resource office.',
 users:'Ask people why they do not use it, and raise what you hear at the next council or village meeting.',
 meal:'Agree with parents on a school feeding plan (food or a small contribution each term).',drugs:'Ask when medicines were last delivered. Report a stock-out to the District Health Officer.',
 pass:'Photograph the bad section and send it to the Sub-county Chief and the District Engineer. Mobilise the community to clear drains.',
 work:'Call the committee or caretaker, then report it to the Sub-county Chief and the district office responsible.',
 animals:'Agree with herders and the committee how the tank is shared and kept.',use:'Find out what stops people using it and raise idle facilities in council.',
 equip:'List what is broken, with a photo, and ask the management committee and the district office for repairs.',
 maint:'Mobilise the committee and community for small repairs. Report big repairs, with a photo, to the Sub-county Chief.',
 care:'Help form or revive a user or management committee, with a small repair fund.',fees:'Ask the Sub-county Chief for the collection records.'};

// Visits recorded with the smart check report their status in the same words everywhere
if(typeof obsStatus==='function'){const _os=obsStatus;obsStatus=function(v,kind){if(v&&v.smart){const m={'Working well':{code:'on',label:'On track',cls:'c-ok',p:1},'Partly working':{code:'part',label:'Partly on track',cls:'c-warn',p:.5},'Not working':{code:'off',label:'Off track',cls:'c-bad',p:0}};return m[v.status]||{code:'none',label:'Not checked yet',cls:'c-blue'}}return _os(v,kind)}}

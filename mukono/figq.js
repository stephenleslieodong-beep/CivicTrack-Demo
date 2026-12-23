/* CivicTrack · figures under query ("request for ascertainment"), shared by the leaders' app and Mission 86.
   A figure is under query when a published plan target fails the automatic check or carries a note,
   when official sources disagree, or when a figure the council should publish is missing.
   Any leader can ask the responsible office to confirm or correct it; the answer is recorded against the figure. */

// More automatic checks on published targets
const _rcBase=realityCheck;
realityCheck=function(x){if(x.flag)return x.flag;if(x.t===x.b)return['No change targeted','c-warn','The target is the same as the baseline: is no progress planned?'];return _rcBase(x)};
if(typeof window.PLAN_LABEL==='undefined')window.PLAN_LABEL='MUKONO DISTRICT DEVELOPMENT PLAN IV';

const ASC_NEEDS=['Confirm the figure','Give the correct figure','Explain how it was counted','Share the source document'];
const ASC_OUTCOMES=[['confirmed','Confirmed as published','c-ok'],['corrected','Corrected','c-blue'],['explained','Explained, figure stands','c-ok'],['pending','Office will reply later','c-warn'],['none','No answer from the office','c-bad']];
const ASC_DUE_DAYS=14;

// Mukono's own figures to ascertain (the other councils' come from their data files)
const MUKONO_QUERIES=[
  {id:'mkbud',label:'Mukono approved budget for FY2026/27',value:'UGX 193bn · UGX 183.1bn · UGX 117.3bn (three figures in circulation)',source:'Council budget speech, MoFPED estimates and press reports',issue:'Three different totals have been quoted for the same year.',need:['Give the correct figure','Share the source document'],office:'Chief Finance Officer'},
  {id:'mkslab',label:'UGX 5.0bn "slaughter slab" budget line',value:'UGX 5.0bn',source:'Mukono FY2026/27 budget documents',issue:'Very large for one slaughter slab: possibly a unit or coding error.',need:['Confirm the figure','Explain how it was counted'],office:'Chief Finance Officer'},
  {id:'mkvill',label:'Number of villages in Mukono District',value:'608 in the loaded list · 609 quoted elsewhere',source:'District administrative units list; other district documents',issue:'One village is missing from one of the lists.',need:['Give the correct figure','Share the source document'],office:'District Planner'}];

function figQueries(){const out=[],planName=(typeof DDP==='string'?DDP:'District plan');
  TARGETS.forEach(x=>{const rc=realityCheck(x),bad=['Possible error','Goes the wrong way','No change targeted'].includes(rc[0]);if(!bad&&!x.note)return;
    out.push({id:'tgt:'+x.id,kind:'target',tid:x.id,label:x.n+' (2029/30 target)',value:`${fmtN(x.b)} → ${fmtN(x.t)} ${x.u}`,source:planName,issue:(bad?rc[2]+' ':'')+(x.note||''),check:bad?rc:['Needs checking','c-warn',''],
      need:bad?['Confirm the figure','Give the correct figure','Explain how it was counted']:['Confirm the figure','Explain how it was counted'],office:IS_CITY?'City Physical Planner':'District Planner'})});
  // plan baselines that disagree with Census 2024 (UBOS) for the same council
  const C=(typeof CENSUS_ALL!=='undefined')&&CENSUS_ALL[CID];
  if(C&&C.d.hh){const cmp=[[/subsistence economy/i,C.d.subsist/C.d.hh*100,'households in the subsistence economy'],[/benefit\w* from PDM|PDM.*benefit/i,C.d.pdm/C.d.hh*100,'households that have benefited from PDM']];
    TARGETS.forEach(x=>cmp.forEach(([re,cv,lab])=>{if(!re.test(x.n)||x.u!=='%')return;if(Math.abs(x.b-cv)<5)return;
      out.push({id:'cen:'+x.id,kind:'figure',tid:x.id,label:x.n+': plan baseline vs Census 2024',value:`Plan baseline ${fmtN(x.b)}% · Census 2024 ${cv.toFixed(1)}%`,source:planName+'; '+CENSUS_SRC[0],url:CENSUS_SRC[1],issue:`The census counts ${cv.toFixed(1)}% of ${lab}; the plan's baseline is ${fmtN(x.b)}%. The plan may use a different definition or year, but progress cannot be judged until the baseline is agreed.`,need:['Confirm the figure','Explain how it was counted'],office:IS_CITY?'City Physical Planner':'District Planner'})}))}
  const K=window.CT_COUNCIL,extra=IS_MUKONO?MUKONO_QUERIES:((K&&K.off&&K.off.queries)||[]);
  extra.forEach(q=>out.push({...q,id:'fig:'+q.id,kind:/Not published|Not yet posted/.test(q.value)?'missing':'figure'}));
  return out}
function ascOf(id){const a=(D.asc||{})[id];if(a)return a;const s=(SEED.asc||{})[id];return s?{...s,sample:true}:null}
function ascState(a){if(!a)return['Not yet asked','c-mut'];if(a.outcome&&a.outcome!=='pending'){const o=ASC_OUTCOMES.find(z=>z[0]===a.outcome);return[o[1],o[2]]}
  if(Date.now()-a.ts>ASC_DUE_DAYS*864e5)return['Overdue: no answer in '+ASC_DUE_DAYS+' days','c-bad'];return[a.outcome==='pending'?'Office will reply later':'Requested','c-warn']}
function ascChip(id){const a=ascOf(id),s=ascState(a);return a?`<span class="chip ${s[1]}">❓ ${esc(s[0])}</span>`:''}
function ascRequest(id,f){D.asc=D.asc||{};D.asc[id]={ts:Date.now(),...f};save()}
function ascAnswer(id,f){D.asc=D.asc||{};const a=D.asc[id]||{ts:Date.now(),by:f.ansBy,role:f.ansRole,to:f.office||'',needs:[],q:''};Object.assign(a,f,{ansTs:Date.now()});D.asc[id]=a;save()}
// One sample request so the flow can be seen in the demo (labelled SAMPLE)
SEED.asc=SEED.asc||{};
if(IS_MUKONO)SEED.asc['tgt:t16']={ts:Date.now()-10*864e5,by:'LC3 Chairperson · Goma (sample)',role:'lc3',to:'District Planner',needs:['Confirm the figure','Give the correct figure'],q:'Is the milk target 0.8 billion litres or 0.8 million litres? 80 times the baseline in five years looks like a unit error.',outcome:'pending',answer:'The planner said the Production Department will check the unit and reply.',ansBy:'LC3 Chairperson · Goma (sample)',ansTs:Date.now()-6*864e5};
if(CID==='kotido')SEED.asc['fig:tanks']={ts:Date.now()-5*864e5,by:'LC3 Chairperson · Kacheri (sample)',role:'lc3',to:'District Water Officer',needs:['Give the correct figure','Share the source document'],q:'Which is right: 44 valley tanks, 45 or 54? Please share the district register with each tank\'s location and whether it holds water.'};

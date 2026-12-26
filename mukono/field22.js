/* CivicTrack field app · part 22 (v15)
   1. Every photo carries a stamp: taken now (time and place), or uploaded (upload time and place, plus the photo's own date
      and place when the phone saved them).
   2. Project pages explain the project in plain words: what it is, why it matters, what to look for, what the figures mean.
   3. Message pages: the explainer, then the questions, then everything else. */

// ---------- 1. photos ----------
// Read the date and GPS a phone writes inside a JPEG (EXIF), if it is still there
async function exifOf(f){try{if(!f||!/jpe?g/i.test(f.type||'')&&!/\.jpe?g$/i.test(f.name||''))return {};
  const v=new DataView(await f.slice(0,262144).arrayBuffer());if(v.getUint16(0)!==0xFFD8)return {};let o=2;
  while(o<v.byteLength-4){const mk=v.getUint16(o),len=v.getUint16(o+2);if(mk===0xFFE1&&v.getUint32(o+4)===0x45786966){return parseTiff(v,o+10)}if((mk&0xFF00)!==0xFF00)break;o+=2+len}
  return {}}catch(e){return {}}}
function parseTiff(v,t){const le=v.getUint16(t)===0x4949,u16=p=>v.getUint16(p,le),u32=p=>v.getUint32(p,le);
  const ifd=p=>{const n=u16(p),E={};for(let i=0;i<n;i++){const e=p+2+i*12;E[u16(e)]={type:u16(e+2),count:u32(e+4),off:e+8}}return E};
  const str=(e)=>{const p=e.count>4?t+u32(e.off):e.off;let s='';for(let i=0;i<e.count-1;i++)s+=String.fromCharCode(v.getUint8(p+i));return s};
  const rat=(e)=>{const p=t+u32(e.off),r=[];for(let i=0;i<3;i++){const a=u32(p+i*8),b=u32(p+i*8+4);r.push(b?a/b:0)}return r[0]+r[1]/60+r[2]/3600};
  const out={},I0=ifd(t+u32(t+4));
  if(I0[0x8769]){const EX=ifd(t+u32(I0[0x8769].off));const d=EX[0x9003]||EX[0x9004];if(d){const m=str(d).match(/(\d{4}):(\d\d):(\d\d) (\d\d):(\d\d)/);if(m)out.ts=new Date(+m[1],m[2]-1,+m[3],+m[4],+m[5]).getTime()}}
  if(I0[0x8825]){const G=ifd(t+u32(I0[0x8825].off));if(G[2]&&G[4]){let la=rat(G[2]),lo=rat(G[4]);if(G[1]&&str(G[1])==='S')la=-la;if(G[3]&&str(G[3])==='W')lo=-lo;if(la||lo)out.gps=`${la.toFixed(4)}, ${lo.toFixed(4)}`}}
  return out}
let POS22=null;
async function posNow(){if(typeof CAM!=='undefined'&&CAM.pos)return CAM.pos;if(POS22&&Date.now()-POS22.t<120000)return POS22;try{const lp=JSON.parse(sessionStorage.getItem('ctLastPos')||'null');if(lp&&Date.now()-lp.t<120000)return lp}catch(e){}
  const p=await Promise.race([getPos().catch(()=>null),new Promise(r=>setTimeout(()=>r(null),5000))]);if(p){POS22={...p,t:Date.now()};try{sessionStorage.setItem('ctLastPos',JSON.stringify(POS22))}catch(e){}}return p}
const fmtT=ts=>new Date(ts).toLocaleString('en-GB',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
const gpsTxt=p=>p?`${p.lat.toFixed(4)}, ${p.lng.toFixed(4)}`:'';
// A dark band with up to three lines, sized so every line fits the picture
function burnLines(cv,L){const g=cv.getContext('2d'),h=Math.round(Math.max(cv.width*0.14,90));let fs=Math.round(h*0.22);
  const fit=()=>{g.font=`600 ${fs}px Inter,sans-serif`;return Math.max(...L.map(l=>g.measureText(l).width))};while(fs>9&&fit()>cv.width*0.94)fs--;
  const band=Math.round(fs*1.45*L.length+fs*0.9);g.fillStyle='rgba(0,0,0,.62)';g.fillRect(0,cv.height-band,cv.width,band);g.fillStyle='#fff';
  L.forEach((l,i)=>g.fillText(l,Math.round(cv.width*0.03),cv.height-band+Math.round(fs*0.55)+Math.round(fs*1.45*(i+0.8))))}
// Compress, burn the stamp in, and return the picture with what we know about it
async function stampedPhoto(f,want){const now=Date.now(),fresh=f.lastModified&&Math.abs(now-f.lastModified)<120000,taken=want==='cam'&&fresh;
  const [ex,p,src0]=await Promise.all([exifOf(f),posNow(),compress(f)]);if(!src0)return null;
  const im=await new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src0});if(!im)return {src:src0,meta:{src:'file',fileTs:f.lastModified||0}};
  const cv=document.createElement('canvas');cv.width=im.width;cv.height=im.height;cv.getContext('2d').drawImage(im,0,0);
  let meta,s;
  if(taken){meta={src:'cam',ts:now,gps:gpsTxt(p),by:byLine()};s=[fmtT(now),meta.gps||'Location not available',byLine()]}
  else{meta={src:'file',fileTs:f.lastModified||0,upTs:now,upGps:gpsTxt(p),exTs:ex.ts||0,exGps:ex.gps||'',by:byLine()};
    s=null;burnLines(cv,['Photo taken: '+(ex.ts?fmtT(ex.ts):'date not saved in photo')+(ex.gps?' · 📍 '+ex.gps:''),'Uploaded: '+fmtT(now)+(meta.upGps?' · 📍 '+meta.upGps:''),byLine()+' · CivicTrack'])}
  if(!s)return {src:cv.toDataURL('image/jpeg',0.8),meta};
  const op=typeof CAM!=='undefined'?CAM.opened:null;if(!taken&&typeof CAM!=='undefined')CAM.opened=null;burnStamp(cv,s);if(typeof CAM!=='undefined')CAM.opened=op;return {src:cv.toDataURL('image/jpeg',0.8),meta}}
PM_TXT.file=m=>m.upTs?`🖼️ Uploaded ${fmtT(m.upTs)} · photo taken ${m.exTs?fmtT(m.exTs):'(date not in photo)'}${m.exGps?' · 📍 '+m.exGps:''}${m.upGps?' · uploaded at 📍 '+m.upGps:''} · not verified`:'🖼️ Uploaded · time and place not verified';
// Report form: Take photo and Upload both stamp
document.addEventListener('change',async e=>{const el=e.target;if(!el||el.dataset.a!=='addPhoto')return;e.stopImmediatePropagation();
  keepForm();const files=[...el.files].slice(0,6-V.draft.photos.length),want=el.dataset.src||'file';if(!files.length)return;toast('Adding time and place to the photo…');V.draft.photoMeta=V.draft.photoMeta||[];
  for(const f of files){const r=await stampedPhoto(f,want);if(r){V.draft.photos.push(r.src);V.draft.photoMeta.push(r.meta)}}refreshTop();toast('Photo added ✓ with time and place')},true);
// Message steps: Upload stamps too
document.addEventListener('change',async e=>{const el=e.target;if(!el||!el.dataset||!el.dataset.stup)return;e.stopImmediatePropagation();const f=el.files&&el.files[0];if(!f)return;const [id,i]=el.dataset.stup.split('|');
  toast('Adding time and place to the photo…');const r=await stampedPhoto(f,'file');if(!r)return;const st=stepState({id},myUK())[+i]||{};
  if(String(id).startsWith('asset~')){const aid=id.slice(6);(PEND_PH[aid]=PEND_PH[aid]||[]).push({src:r.src,meta:r.meta})}else stSet(id,+i,{photos:[...(st.photos||[]),r.src],meta:[...(st.meta||[]),r.meta]});
  refreshTop();toast('Uploaded ✓ stamped with time and place, marked as not verified')},true);
// The phone-camera fallback inside the CivicTrack camera: always stamped
document.addEventListener('change',async e=>{const el=e.target;if(!el||!el.dataset||!el.dataset.camfb)return;e.stopImmediatePropagation();const f=el.files&&el.files[0];if(!f)return;const [id,i]=el.dataset.camfb.split('|');
  const r=await stampedPhoto(f,'cam');if(r)camSave(id,i,r.src,r.meta)},true);
// Asset pages: an Upload button beside Take a photo, stamped the same way
const _ri22=regItemSheet;regItemSheet=function(id){const h=_ri22(id);
  return h.replace(/(<button class="btn ghost sm" data-a="open" data-v="cam:asset~[^"]*">[^<]*<\/button>)/,`$1<label class="btn ghost sm" style="cursor:pointer">🖼️ Upload<input type="file" accept="image/*" data-stup="asset~${esc(id)}|0" style="display:none"></label>`)};

// ---------- 2. project explainers ----------
(function(){const c=document.createElement('style');c.textContent='.t1,.ttl,.sh-hdr h2{white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.who{white-space:normal}@media (min-width:900px){.t2{white-space:normal}}.sheet .chip{white-space:normal;max-width:100%;overflow-wrap:anywhere}.sheet input[placeholder^="If you s"]{flex:1 1 100%;min-width:100%;box-sizing:border-box}.pexl{font-size:13px;font-weight:800;letter-spacing:.03em;text-transform:uppercase;color:var(--n-600,#555);margin-top:10px}';document.head.appendChild(c)})();
const PEX=[
 [/desk/i,'Buying and delivering desks to public primary schools.','Pupils who sit at desks can write, and stay in class longer.',['How many desks reached each school, against the number promised','Are the desks strong and in use, or still stored','Which schools have received none yet']],
 [/maternity/i,'Building or finishing a maternity ward at the health centre.','Safe births close to home save mothers and newborns.',['Is the ward finished and open, or locked','Are there beds, delivery kits, water and power','Is a midwife posted and on duty']],
 [/mini-?grid|solar/i,'A small solar power station that supplies homes and businesses nearby.','Reliable power lets shops, fish handlers, schools and health centres work after dark.',['Is power on today, and for how many hours a day','How many homes and businesses are connected','Who repairs faults, and how fast']],
 [/water network|water supply|piped|treatment plant|\btaps?\b/i,'Extending water pipes from the treatment plant to more homes and public taps.','Clean water close to home saves hours of fetching and prevents disease.',['Do the new taps give water today','How many homes or public taps are connected','Are there leaks or broken pipes']],
 [/swamp|crossing|culvert|channel|bridge/i,'Raised crossings, culverts and drainage channels where roads cross swamps or streams.','Without them the road floods and villages are cut off in the rains.',['Can vehicles cross after rain','Are culverts clear, with water flowing under the road','Is the crossing wearing away at the edges']],
 [/industrial|business park/i,'Roads, water and power inside an industrial park, so factories can set up.','Factories bring jobs and buy local produce.',['Which roads and utilities are finished','Are new factories setting up','Are local people getting jobs there']],
 [/market/i,'Building or improving a market.','A good market lets farmers and traders sell more, safely and cleanly.',['Are stalls in use, or empty','Are water, toilets and waste collection working','Who collects dues, and is the market kept clean']],
 [/valley tank|dam\b|dams\b|irrigation/i,'Storing or delivering water for animals and crops.','Water through the dry season keeps animals alive and crops growing.',['Is there water in it today','Who uses it, and how many animals or farms','Are the inlet, fence and spillway in repair']],
 [/borehole|spring|water point/i,'A borehole or protected spring for the community.','Safe water close to home prevents disease and saves time.',['Does it give water when pumped today','How many homes use it','Who repairs it, and is there a water user committee']],
 [/classroom|dormitor|school|seed school|primary|secondary/i,'Building or improving a school.','A school is there so children learn, and that needs teachers in class.',['Is the building finished and in use','Are teachers present and children in class','Are latrines, water and desks there']],
 [/health centre|hc ?i|hospital|ward|clinic/i,'Building or improving a health facility.','People get treated close to home, without long trips.',['Is it open, with staff present','Are basic medicines in stock','Are water, power and latrines working']],
 [/road|km\)|tarmac|bitumen|upgrade/i,'Upgrading or repairing a road over the length shown.','A good road cuts transport costs and brings markets and services closer.',['How much of the length looks finished','Is the contractor on site with workers and machines','Are drains and culverts being built with the road']],
 [/latrine|toilet|sanitation/i,'Public toilets or sanitation works.','Clean toilets prevent disease, especially in markets and schools.',['Are they open and in use','Are they clean, with water for hand-washing','Who empties and maintains them']],
 [/street ?light|lighting/i,'Street lights.','Lit streets are safer and let business run after dark.',['How many lights work at night','Which ones are broken','Who repairs them']]];
function pexOf(it){const t=(it.n||'')+' '+(it.type||'');const r=PEX.find(x=>x[0].test(t));if(r)return {what:r[1],why:r[2],look:r[3]};
  const k=smartKind(it),S2=SMART[k]||SMART.other;return {what:'A public project in your area'+(it.type?' ('+String(it.type).toLowerCase()+')':'')+'.',why:S2.why,look:S2.q.slice(0,3).map(q=>q[1].replace(/\?$/,''))}}
const PFUND=[[/conditional/i,'Central government money that must be spent on this sector.'],[/discretionary/i,'Money the council decides how to use.'],[/other govt|gkma/i,'Central government money for a specific programme.'],[/development partner|world bank|uncdf|afd|loan|finance/i,'Money from a development partner or loan, through government.'],[/central government|govt|government/i,'Central government money.']];
const PSTAT={ongoing:'Work has started and is not finished.','under construction':'Work has started and is not finished.',completed:'Reported finished. Check that it is in use.',planned:'Approved; work has not started yet.',delayed:'Behind schedule.',idle:'Built but not being used.',stalled:'Work has stopped.',ontrack:'On schedule.'};
const _sh22=sheetHTML;sheetHTML=function(key){let h=_sh22(key);if(!S.user||typeof h!=='string')return h;
  if(/^(asset|proj):/.test(key)){const id=key.split(':')[1],it=anyAsset(id);
    if(it){const x=pexOf(it),last=(regChecks()[id]||[])[0],fund=it.fund&&PFUND.find(f=>f[0].test(it.fund)),st=PSTAT[String(it.status||'').toLowerCase()];
      const card=`<div class="card" style="border-left:5px solid var(--g)"><b>About this project</b>
        <div class="pexl">What it is</div><p class="sm" style="margin:2px 0 0">${esc(x.what)}</p>
        <div class="pexl">Why it matters</div><p class="sm" style="margin:2px 0 0">${esc(x.why)}</p>
        <div class="pexl">When you visit, look for</div><ul class="sm" style="margin:2px 0 0;padding-left:20px">${x.look.map(l=>'<li>'+esc(l)+'</li>').join('')}</ul>
        ${st||fund||it.paid!==undefined?`<div class="pexl">What the figures below mean</div><div><span class="xs">${st?`<b>${esc(String(it.status).replace(/^./,c=>c.toUpperCase()))}:</b> ${esc(st)}<br>`:''}${fund?`<b>${esc(it.fund)}:</b> ${esc(fund[1])}<br>`:''}<b>Paid so far:</b> money released to the contractor up to now, not the full cost.</span></div>`:''}
        ${last?`<p class="sm" style="margin:6px 0 0"><span class="chip" style="background:${RG_COL[last.status]||'var(--n-400)'};color:#fff">${esc(last.status)}</span> last checked ${ago(last.ts)} by ${esc(last.by)}</p>`:'<p class="sm" style="margin:6px 0 0">Not checked yet.</p>'}
        <button class="btn y" style="width:100%;margin-top:8px;min-height:48px" data-a="open" data-v="reg:${esc(id)}">Check It Now</button></div>`;
      const a=h.indexOf('<b>What it should deliver</b>');if(a>0){const s=h.lastIndexOf('<div class="card"',a);let d=0,re=/<div\b|<\/div>/g,m;re.lastIndex=s;while((m=re.exec(h))){d+=m[0]==='</div>'?-1:1;if(!d){h=h.slice(0,s)+card+h.slice(m.index+6);break}}}}}
  // ---------- 3. message pages: explainer, then questions, then the rest ----------
  if(/^(dir|act):/.test(key)){const t=document.createElement('template');t.innerHTML=h;const body=t.content.querySelector('.sh-body');if(body){
    const kids=[...body.children],rb=kids.find(e=>e.classList.contains('replybox'));
    if(key.startsWith('dir:')&&rb){const ex=kids.find(e=>e.classList.contains('bubble')&&!e.classList.contains('bot'));if(ex)ex.after(rb);
      const br=kids.find(e=>e.classList.contains('brief'));if(br){const d=document.createElement('details');d.className='card';d.innerHTML='<summary class="sm" style="font-weight:800;cursor:pointer">About this message: from, why, type, deadline</summary>';br.remove();d.appendChild(br);const yp=body.querySelector('.yourpart');yp?yp.before(d):body.appendChild(d)}}
    if(key.startsWith('act:')&&rb){const first=kids[0];if(first&&first!==rb)first.after(rb)}
    h=t.innerHTML}}
  // a block page with nothing in it yet says so
  if(/^blk:/.test(key)){const t=document.createElement('template');t.innerHTML=h;const body=t.content.querySelector('.sh-body');if(body){const c=body.cloneNode(true);c.querySelectorAll('button,a').forEach(b=>b.remove());
    if(c.textContent.trim().length<20){body.insertAdjacentHTML('beforeend','<p class="sm mut" style="margin:10px 2px">Nothing recorded here yet. Use the buttons above to add the first one.</p>');h=t.innerHTML}}}
  return h};

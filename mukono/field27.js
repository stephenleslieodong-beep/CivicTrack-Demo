// v23: "Can't find it" on asset checks, verification over time, and an immediate flag to Mission 86.
// The quarterly schedule is unchanged. A first check is "Observed · verification pending";
// a check by a second, different leader makes it "Verified". If anyone can't find a place,
// Mission 86 is told at once, and a found/not-found split shows as "Disputed".
const NF27="Can't find it";
RG_COL[NF27]='var(--bad)';
const NF27_ASK=['Residents nearby','The LC1 or LC2','Staff or a caretaker',"Didn't ask"];

function vState(id){const h=regChecks()[id]||[];if(!h.length)return null;
  const fd=h.filter(x=>x.status!==NF27),ms=h.filter(x=>x.status===NF27);
  const F=[...new Set(fd.map(x=>x.uk))],M=[...new Set(ms.map(x=>x.uk))];
  const who=L=>[...new Set(L.map(x=>x.by))].slice(0,3).join('; ');
  if(F.length&&M.length)return {k:'dis',s:'Disputed',t:'Disputed: check again',col:'var(--warn-ink)',
    d:`${F.length} leader${F.length>1?'s':''} found it; ${M.length} could not. Mission 86 has been told. The next leader who visits settles it.`};
  if(M.length>=2)return {k:'nf2',s:NF27,t:'Not found · confirmed by '+M.length+' leaders',col:'var(--bad)',d:'Could not be found by: '+who(ms)+'.'};
  if(M.length)return {k:'nf1',s:NF27,t:"Can't find it · flagged to Mission 86",col:'var(--bad)',d:'Could not be found by '+who(ms)+'. A second leader\'s visit will confirm it.'};
  if(F.length>=2)return {k:'ver',s:'Verified',t:'Verified · '+F.length+' leaders',col:'var(--ok)',d:'Checked by '+who(fd)+'.'};
  return {k:'pend',s:'Verification pending',t:'Observed · verification pending',col:'var(--info,#2f6fb3)',d:'Checked once, by '+who(fd)+'. It becomes Verified when a second leader checks it.'}}

const vChip=v=>v?`<span class="chip" style="background:#fff;color:${v.col};border:2px solid ${v.col};font-weight:800">${esc(v.t)}</span>`:'';

const nf27Panel=id=>`<details class="nf27" style="margin-top:12px;border:2px dashed var(--bad);border-radius:10px;padding:8px 10px">
  <summary style="cursor:pointer;font-weight:800">🔍 I can't find it here</summary>
  <p class="sm" style="margin:6px 0">Use this only if you went to where it should be and it is not there.</p>
  <div class="sq" style="margin-top:6px"><div class="ql">Who did you ask?</div><div class="opts">${NF27_ASK.map((o,i)=>`<label><input type="radio" name="nfask" value="${i}"> ${esc(o)}</label>`).join('')}</div></div>
  <p class="xs mut" style="margin:8px 0 0">A photo of the spot helps: it records the time and place.</p>
  <button class="btn" style="width:100%;margin-top:10px;min-height:48px;background:var(--bad);color:#fff" data-a="regNF" data-v="${esc(id)}">Save: I Can't Find It</button></details>`;

const _ri27=regItemSheet;regItemSheet=function(id){let h=_ri27(id);const it=anyAsset(id);if(!it||typeof h!=='string')return h;
  const v=vState(id);
  if(v)h=h.replace(/(<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap"><span class="chip"[^>]*>[^<]*<\/span>)/,
    m=>m+vChip(v)).replace(/(<p class="sm" style="margin:8px 0 0">💡)/,`<p class="xs" style="margin:8px 0 0">${esc(v.d)}</p>$1`);
  h=h.replace(/(<button class="btn y" style="width:100%;margin-top:12px;min-height:50px" data-a="regSave")/,nf27Panel(id)+'$1');
  if(v&&(v.k==='nf1'||v.k==='nf2'))h=h.replace(/✓ Working well at the last check\. Check again next quarter\./,'');
  return h};

const _rr27=regRow;regRow=function(it){let h=_rr27(it);const v=vState(it.id);if(!v)return h;
  return h.replace(/(<div class="t2">[\s\S]*?)(<\/div>)/,(m,a,b)=>`${a} · <b style="color:${v.col}">${esc(v.s)}</b>${b}`)};

EXT.regNF=id=>{const it=anyAsset(id);if(!it)return;
  const r=document.querySelector('input[name=nfask]:checked');if(!r){toast('Tap who you asked');return}
  const asked=NF27_ASK[+r.value],prior=regChecks()[id]||[],foundBy=[...new Set(prior.filter(x=>x.status!==NF27).map(x=>x.by))];
  const note=($('#rqnote')?.value||'').trim(),photos=(PEND_PH[id]||[]).map(p=>p.src),meta=(PEND_PH[id]||[]).map(p=>p.meta);delete PEND_PH[id];
  const txt='Could not find it here. Asked: '+asked+'.';
  const all=regChecks();(all[id]=all[id]||[]).unshift({ts:Date.now(),uk:myUK(),by:byLine(),role:role(),sub:it.sub||scope()[0],kind:smartKind(it),ans:{},notes:{},status:NF27,txt,note,photos,meta,asked});
  XD('visits',[]).unshift({id:'vi'+Date.now(),uk:myUK(),by:byLine(),role:role(),fac:id,n:it.n,sub:it.sub||scope()[0],kind:VKIND[smartKind(it)]||'other',smart:true,status:NF27,txt,ts:Date.now(),ok:[]});
  const src=it.own==='Added by a leader'?'added by a leader in CivicTrack':it.big?'the council\'s project records':((REG_SRC[it.src]||REG_SRC[REG_COUNCIL])||[''])[0];
  const reason=`Listed in ${src||'the records'}${it.fund?' (funding: '+it.fund+')':''}. A leader went to where it should be and could not find it. Asked: ${asked}.`
    +(foundBy.length?` Earlier checks found it: ${foundBy.join('; ')}.`:'')+(note?' Note: '+note:'');
  D.esc=D.esc||[];D.esc.unshift({id:'es'+Date.now(),type:'asset',refId:id,subject:"Can't find: "+it.n,reason,
    raisedBy:{uk:uKey(),by:byLine(),role:role(),sub:scope()[0]},against:{n:it.n,t:'Facility',inApp:false},status:'Open',log:[],ts:Date.now(),nf:true});
  save();refreshTop();toast('Saved. Mission 86 has been told ✓')};

render();

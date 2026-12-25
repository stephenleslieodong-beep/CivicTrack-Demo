/* CivicTrack v14, shared: checks that match the indicator definitions, and help for questions a leader cannot answer by looking.
   The leader is not a technical inspector: where the answer sits with staff, the form says who to ask. */
(function(){const w=SMART.water&&SMART.water.q.find(q=>q[0]==='work');if(w){w[1]='Gives water when pumped or opened today?';w[2]=['Yes','Sometimes or slowly','No']}
  const m=SMART.school&&SMART.school.q.find(q=>q[0]==='meal');if(m)m[1]='Did pupils get a midday meal at school today?'})();
const SMART_ASK={
  staff:{school:'Ask the head teacher for the staff list or duty book, then count who is here.',health:'Ask the in-charge for the duty roster for this shift, then count who is here.',_:'Ask the person in charge who should be here today.'},
  paid:{_:'You may not know this yourself. Ask the head teacher or in-charge: they get the payroll list. If they are not sure, choose "Not known".'},
  drugs:{_:'Ask the in-charge to show the stock card or shelf: malaria tests and drugs, ORS and zinc, amoxicillin, paracetamol.'},
  meal:{_:'Ask the head teacher, or look at lunchtime.'},
  equip:{health:'Ask the in-charge which equipment is not working.',school:'Look, and ask the head teacher.',_:''},
  care:{_:'Ask the committee chairperson, or the head or in-charge.'}};
const askHint=(kind,k)=>{const a=SMART_ASK[k];return a?(a[kind]!=null?a[kind]:a._)||'':''};
const _sf14=smartForm;smartForm=function(kind,last,prefix){const h=_sf14(kind,last,prefix),Q=(SMART[kind]||SMART.other).q,parts=h.split('<div class="sq">');
  return parts.map((p,i)=>{if(!i)return p;const q=Q[i-1],hint=q&&askHint(kind,q[0]);if(!hint)return p;const e=p.indexOf('</div>');
    return p.slice(0,e+6)+`<div class="xs ask" style="color:var(--n-600,#555);margin-top:3px">🗣️ ${esc(hint)}</div>`+p.slice(e+6)}).join('<div class="sq">')};

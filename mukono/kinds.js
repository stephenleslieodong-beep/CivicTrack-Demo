/* CivicTrack v14, shared: what kind of message this is, and where it comes from.
   Not every message is an instruction. CivicTrack itself confers no statutory authority: a formal instruction
   carries only the authority of an existing reporting line. */
(function(){const K={
  request:['Request for action','c-blue','Your office is asked to act within its mandate. You decide how, and report back.'],
  info:['Request for information','c-blue','Share what you know, or find out from the office responsible.'],
  monitor:['Monitoring check','c-blue','Look, and report what you see. You are not asked to fix it yourself.'],
  suggestion:['Recommendation','c-ok','An approach that has worked elsewhere. Use it where it fits your area.'],
  refer:['Referral','c-warn','Passed to your office because it falls within your mandate.'],
  commitment:['Agreed commitment','c-ok','Something offices agreed to do together. Report your part.'],
  directive:['Formal instruction','c-bad','Only along an existing reporting line (OWC, CIMIC). Its authority comes from that line, not from CivicTrack.']};
  Object.keys(MODES).forEach(k=>delete MODES[k]);Object.assign(MODES,K)})();
const MSG_SRC={ndp:'NDP IV priority and approved budget',ddp:'Council development plan and budget',m86:'Mission 86 monitoring finding',follow:'Follow-up on an earlier report or commitment',local:'Raised by a local leader',moh:'Ministry of Health schedule'};
function msgSource(d){if(!d)return '';if(d.srcKind&&MSG_SRC[d.srcKind])return MSG_SRC[d.srcKind];if(d.src)return String(d.src);
  const p=(typeof PROG!=='undefined'&&d.prog&&PROG[d.prog])?PROG[d.prog].n:'';
  if(/LC|Chairperson|Councillor/i.test(d.by||''))return 'Raised by a local leader'+(p?' · NDP IV: '+p:'');
  return p?'NDP IV priority: '+p+' · shared by Mission 86':'Mission 86 monitoring finding'}

// ---------- evidence keeps its status ----------
const EV={obs:['👁 Observed','','Seen and recorded by one person at a check.'],rep:['📨 Reported','c-blue','Sent to the office responsible and Mission 86. Not yet confirmed by a second source.'],
  ver:['✓ Verified','c-ok','Confirmed by a second source or the official record.'],dis:['⚠ Disputed','c-bad','A second source disagrees. Mission 86 follows up.']};
const EV_NOTE='Observed = seen by one person. Reported = sent in. Verified = a second source agrees. Development progress is read from the indicators, never from one report.';
function evStatus(r,v){if(v==='ok')return EV.ver;if(v==='bad')return EV.dis;if(r&&(r.smart||r.kind==='check'))return EV.obs;return EV.rep}
// an asset check is verified when a different person's check within 14 days found the same status
function checkEv(c,hist){if(c.verif)return c.verif==='ok'?EV.ver:EV.dis;const near=(hist||[]).filter(o=>o!==c&&o.by!==c.by&&Math.abs(o.ts-c.ts)<14*864e5&&o.status&&o.status!=='Status not known');
  if(!near.length)return EV.obs;return near.some(o=>o.status===c.status)?EV.ver:EV.dis}

// ---------- more kinds of community problem ----------
(function(){if(typeof ISSUES==='undefined'||ISSUES.some(x=>x[0]==='health'))return;const at=ISSUES.findIndex(x=>x[0]==='other');
  ISSUES.splice(at<0?ISSUES.length:at,0,['health','Health centre problem','hcd'],['school','School problem','hcd'],['market','Market problem','urban'],['land','Land, wetland or forest damage','nrecc'],['security','Security concern','gov'])})();

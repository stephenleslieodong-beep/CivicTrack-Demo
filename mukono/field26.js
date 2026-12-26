/* CivicTrack field app · part 26 (v22): crop advice follows the agricultural zone.
   1. The zone card names the type of coffee that suits the council (Arabica only in highland areas such as the Elgon slopes;
      Robusta elsewhere) and says who to ask before planting something new.
   2. On a farm visit, when the crop is coffee, the form asks which coffee the farmer grows. If it does not suit the zone,
      the form says so gently and points to the agronomists. It never blocks the report: the farmer may already have the trees.
   Source: Uganda Coffee Development Authority, coffee growing areas (Robusta in low areas, Arabica in highland areas
   at about 1,200 to 2,500 metres). */
const COFFEE_TYPE={mbale:'Arabica',mbalecity:'Arabica'};
const coffeeType=cid=>COFFEE_TYPE[cid||CID]||'Robusta';
const COFFEE_SRC='Uganda Coffee Development Authority (now part of MAAIF): Robusta grows in low-altitude areas; Arabica in highland areas, at about 1,200 to 2,500 metres, such as the slopes of Mount Elgon.';
const _agz26=agzCard;agzCard=function(cid,full){const z=agzOf(cid);if(!z)return '';const keep=z.crops,t=coffeeType(cid);
  z.crops=keep.map(c=>c==='Coffee'?`Coffee (${t})`:c);let h;try{h=_agz26(cid,full)}finally{z.crops=keep}
  const exp=`<div class="card" style="border-left:5px solid var(--g)"><b class="sm">☕ Coffee here: ${t}</b>
    <p class="sm" style="margin:4px 0">${t==='Arabica'?'Arabica suits the highland parts of this council. In the lower parts, Robusta does better.':'Arabica needs highland areas, at about 1,200 to 2,500 metres, such as the slopes of Mount Elgon. Planted in lowland areas, it yields less and suffers more disease, so agronomists advise Robusta here.'}</p>
    <b class="sm">Before planting something new, ask the experts</b>
    <ul class="sm" style="margin:4px 0;padding-left:18px"><li>The sub-county extension officer</li><li>The District Agricultural Officer</li><li>${esc(z.zardi)} (the zonal research institute)</li><li>For coffee: NaCORI, the National Coffee Research Institute at Kituza</li></ul>
    <p class="xs mut" style="margin:4px 0 0">Leaders share this advice and link farmers to the experts; the agronomists advise. Source: ${esc(COFFEE_SRC)}</p></div>`;
  return h+exp};

// ---------- farm visit: which coffee? ----------
const CT_OPTS=['Robusta','Arabica','Both','Not sure'];
function ctBox(){const d=V.draft;if(!d||d.k!=='farm')return;const sel=document.getElementById('rchain');if(!sel)return;
  const isCoffee=/coffee/i.test(sel.value+' '+(sel.options[sel.selectedIndex]||{}).text);let box=document.getElementById('ctbox');
  if(!isCoffee){if(box)box.remove();d.ctype=null;return}
  if(!box){box=document.createElement('div');box.id='ctbox';sel.insertAdjacentElement('afterend',box)}
  const t=coffeeType(),v=d.ctype,wrong=t==='Robusta'&&(v==='Arabica'||v==='Both');
  box.innerHTML=`<label class="f">Which coffee does the farmer grow?</label><div class="opts" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">${CT_OPTS.map(o=>`<label class="mchip" style="cursor:pointer"><input type="radio" name="ctype" value="${o}" ${v===o?'checked':''} style="margin-right:4px">${o}</label>`).join('')}</div>
    ${wrong?`<div class="card sm" style="background:#fff8e6;border-left:5px solid var(--warn);margin:8px 0 0"><b>Agronomists advise against Arabica here.</b> This council suits ${t}. Arabica in lowland areas yields less and gets more disease. Before more is planted, ask the District Agricultural Officer or NaCORI. Note it in the advice you gave.</div>`:''}
    ${v==='Not sure'?`<p class="xs mut" style="margin:6px 0 0">Ask the extension officer to confirm on the next visit.</p>`:''}`}
document.addEventListener('change',e=>{const t=e.target;if(!t)return;if(t.id==='rchain')ctBox();if(t.name==='ctype'&&V.draft){V.draft.ctype=t.value;ctBox()}},true);
const _op26=openSheet;openSheet=function(k){const r=_op26.apply(this,arguments);if(k==='new')setTimeout(ctBox,90);return r};
const _rt26=refreshTop;refreshTop=function(){const r=_rt26.apply(this,arguments);setTimeout(ctBox,0);return r};
const _sub26=submitReport;submitReport=async function(){const d=V.draft;if(d&&d.k==='farm'&&d.ctype){const rd=document.getElementById('rd'),t=coffeeType(),flag=d.ctype!=='Robusta'&&d.ctype!=='Not sure'&&t==='Robusta';
  if(rd&&!/^Coffee type:/.test(rd.value))rd.value=`Coffee type: ${d.ctype}${flag?' (not suited to this zone; agronomist advice needed)':''}. `+rd.value}return _sub26.apply(this,arguments)};

// ---------- web: a welcome panel beside the sign-in steps ----------
const WEB26=(window.CT&&window.CT.mode)==='web';
function webHero(){if(!WEB26)return;const app=document.getElementById('app');if(!app||!app.classList.contains('noauth'))return;
  app.querySelectorAll('.login a[href="web/"]').forEach(a=>{const p=a.closest('p,div');if(p&&p!==app&&!p.classList.contains('login'))p.remove();else a.remove()});
  if(app.querySelector('.hero'))return;const h=document.createElement('div');h.className='hero';
  h.innerHTML=`<div class="hb"><img src="${(window.CT&&window.CT.base)||''}logo.svg" alt=""><h1>CivicTrack</h1></div>
   <p class="tag">From the national plan to village action, and back again.</p>
   <ul><li><span class="i">📘</span><span><b>Every area sees its part in NDP IV.</b> What is being built here, what is nearby, and how to ask for what is missing.</span></li>
   <li><span class="i">🗓️</span><span><b>Checks on the places that serve people.</b> A few from every cluster each quarter: schools, health centres, feeder roads, milk coolers.</span></li>
   <li><span class="i">🏭</span><span><b>Idle facilities followed until they work.</b> OWC takes them up with local leaders through the proper channels.</span></li>
   <li><span class="i">📊</span><span><b>Mission 86 sees the picture.</b> Indicators, fair council journeys and a quarterly digest with examples behind every number.</span></li></ul>
   <div class="foot">Working demo · 13 councils · sample data · Ordel</div>`;
  const ribbon=app.querySelector(':scope > .ribbon');ribbon?ribbon.insertAdjacentElement('afterend',h):app.prepend(h)}
const _rn26=render;render=function(){const r=_rn26.apply(this,arguments);try{webHero()}catch(e){}return r};
if(WEB26){new MutationObserver(()=>{try{webHero()}catch(e){}}).observe(document.getElementById('app'),{childList:true})}

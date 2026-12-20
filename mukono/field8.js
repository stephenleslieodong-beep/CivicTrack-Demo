/* CivicTrack field app · part 8: own phone vs borrowed device at sign-in. Loaded last. */
var SHARED_H=6;
const OTHER_DEVICE_TXT=['You can use someone else\'s smartphone or a computer to open CivicTrack.','Enter your own login details. A verification code will be sent to your registered phone number.','Read the code from your phone and enter it into CivicTrack on the device you are using.','You will then be able to access your own information and carry out your activities.'];
const sharedEnds=()=>S.signedAt+SHARED_H*H;
const hhmm=t=>new Date(t).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});

// Sign-in screens: instructions for using another device, and "Is this your phone?" before verifying
const _lv8b=loginView;
loginView=function(){let h=_lv8b();const L=V.login;
  if(L.step===2){h=h.replace('<button class="btn y" style="margin-top:14px" data-a="sendCode">',`<details class="otherdev"><summary>📱 Using someone else's phone or a computer?</summary>${OTHER_DEVICE_TXT.map(t=>`<p>${esc(t)}</p>`).join('')}</details><button class="btn y" style="margin-top:14px" data-a="sendCode">`)}
  if(L.step===3){
    h=h.replace(/<p class="xs mut" style="margin-top:12px">No smartphone\?[\s\S]*?<\/p>/,`<p class="xs mut" style="margin-top:12px">No smartphone? Priority actions still reach you by SMS. ${OTHER_DEVICE_TXT[0]}</p>`);
    h=h.replace('<button class="btn y" style="margin-top:14px" data-a="signin">',`<fieldset class="devq"><legend>Is this your phone?</legend>
      <label class="devopt"><input type="radio" name="dev" value="own" checked><span><b>Yes, it's my phone</b><br><span class="xs mut">Stay signed in on this phone. Signed out after ${IDLE_H} hours without use.</span></span></label>
      <label class="devopt"><input type="radio" name="dev" value="shared"><span><b>No, I'm using someone else's phone or a computer</b><br><span class="xs mut">Signed out automatically after ${SHARED_H} hours. You'll need a new code to sign in again.</span></span></label></fieldset>
      <button class="btn y" style="margin-top:14px" data-a="signin">`)}
  return h};

// Automatic sign-out on a borrowed device, 6 hours after sign-in, whatever the activity
function signOutNow(msg){stopDuty();V.alertTimers.forEach(clearTimeout);S.user=null;S.shared=false;S.signedAt=0;S.fired=[];save();try{sessionStorage.removeItem('ctUser3')}catch(e){}V.stack=[];V.fired=S.fired;V.login={step:0};render();setTimeout(()=>toast(msg),100)}
function sharedCheck(){if(S.user&&S.shared&&S.signedAt&&Date.now()>=sharedEnds())signOutNow(`Signed out: ${SHARED_H} hours have passed on a borrowed device. Sign in again with a new code.`)}
setInterval(sharedCheck,30000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)sharedCheck()});
EXT.sharedDemo=()=>{S.signedAt=Date.now()-SHARED_H*H-1000;save();sharedCheck()};

// A slim reminder bar on borrowed devices, with the sign-out time and a sign-out button
function sharedBar(){document.querySelector('.sharedbar')?.remove();if(!S.user||!S.shared)return;const rb=document.querySelector('.ribbon');if(!rb)return;
  rb.insertAdjacentHTML('afterend',`<div class="sharedbar" role="status"><span class="grow">📱 Borrowed device · signs out by itself at <b>${hhmm(sharedEnds())}</b></span><button data-a="logout">Sign out now</button></div>`)}
const _r8b=render;render=function(){_r8b();sharedBar()};

// Account sheet: show which kind of sign-in this is
const _sh8b=sheetHTML;
sheetHTML=function(key){let h=_sh8b(key);if(!S.user||!h.includes('🔐 Sign-in security'))return h;
  const line=S.shared?`<div style="margin-top:6px"><b>Borrowed device.</b> Signed in at ${hhmm(S.signedAt)}; signs out by itself at ${hhmm(sharedEnds())}. Sign out before you hand the phone back.</div><button class="btn ghost sm" style="margin-top:8px" data-a="sharedDemo">Demo: skip ${SHARED_H} hours</button>`:`<div style="margin-top:6px"><b>Your own phone.</b> You stay signed in until you log out or leave it unused for ${IDLE_H} hours.</div>`;
  return h.replace('<b>🔐 Sign-in security</b>','<b>🔐 Sign-in security</b>'+line)};

sharedCheck();
render();

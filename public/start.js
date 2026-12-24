(()=>{
const $=id=>document.getElementById(id);
document.addEventListener('contextmenu',e=>e.preventDefault(),true);
const music=new Audio();music.loop=true;music.volume=.23;
window.musik=()=>{
 if(localStorage.music==='off')music.pause();
 else {if(!music.src)music.src='rabenpass.mp3';music.play().catch(()=>{})}
 $('song').textContent='♫ Musik · '+(localStorage.music==='off'?'Aus':'An');
};
$('song').onclick=()=>{localStorage.music=localStorage.music==='off'?'on':'off';musik()};
document.addEventListener('pointerdown',()=>musik(),{once:true});
if(localStorage.music==='off')musik();
let account='',slots=[],playing=false,pending,writing,revision=0,previous='';
const key=i=>'ashfall'+(i||'');
async function api(url,body={}){
 const res=await fetch('/'+url,{method:'POST',headers:{'Content-Type':'application/json','X-Ashfall':sessionStorage.login||''},body:JSON.stringify(body),keepalive:true});
 if(!res.ok)throw Error(({401:'Anmeldung ungültig oder abgelaufen.',409:'Name bereits vergeben oder Spielstand in anderem Fenster geändert.',429:'Zu viele Anfragen. Bitte kurz warten.'})[res.status]||'Server nicht erreichbar.');
 return res.json();
}
function error(e){$('feedback').textContent=e.message}
async function list(){
 const data=await api('slots'); account=data.name; slots=data.slots;
 show();
}
function show(){
 $('entry').hidden=true;$('choice').hidden=false;
 $('who').textContent=account?'Konto · '+account:'Gast · Auf diesem Gerät';
 $('roster').replaceChildren();
 for(let i=0;i<5;i++){
  const row=slots.find(r=>r.slot===i);
  const raw=account?row?.data:localStorage[key(i)];
  let hero;try{hero=JSON.parse(raw||'null')}catch{continue}
  const b=document.createElement('button');
  b.textContent=(i+1)+'   ·   '+(!hero||hero.creating?'Neuen Charakter erstellen':hero.name+'   ·   Stufe '+hero.level+'   ·   '+(hero.story?'Die achte Marke':'Freies Spiel'));
  b.onclick=()=>start(i,raw,row?.rev||0);
  $('roster').append(b);
 }
}
$('guest').onclick=show;
$('back').onclick=async()=>{
 if(account)await api('logout').catch(()=>{});
 delete sessionStorage.login;location.reload();
};
$('entry').onsubmit=async e=>{
 e.preventDefault();
 try{
  const {key}=await api(e.submitter.value,{name:$('user').value.toLowerCase(),password:$('pass').value});
  $('pass').value='';sessionStorage.login=key||'cookie';await list();
 }catch(e){error(e)}
};
$('safe').checked=localStorage.quality==='Performance';
$('safe').onchange=()=>localStorage.quality=$('safe').checked?'Performance':'Auto';
function fail(){
 if(!playing)return;
 $('rescue').hidden=false;
}
$('retry').onclick=()=>{localStorage.quality='Performance';location.reload()};
window.addEventListener('error',fail);
window.addEventListener('unhandledrejection',fail);
let watchdog;
window.readyFrame=()=>{
 clearTimeout(watchdog);$('rescue').hidden=true;$('gate').hidden=true;
};
function start(i,raw,rev){
 if(playing)return;
 playing=true;revision=rev;sessionStorage.slot=i;
 window.initialHero=raw||null;
 $('choice').hidden=true;$('entry').hidden=true;$('tools').hidden=true;
 $('feedback').textContent='Der Rabenpass wird geladen …';
 watchdog=setTimeout(fail,25000);
 const src=document.createElement('script');src.src='game.js';src.onerror=fail;document.body.append(src);
}
function flush(){
 if(writing||!pending)return writing;
 const raw=pending;pending=null;
 writing=api('save',{slot:Number(sessionStorage.slot),data:JSON.parse(raw),rev:revision})
 .then(r=>{revision=r.rev;$('syncState').hidden=true})
 .catch(e=>{
  pending=pending||raw;
  $('syncState').hidden=false;$('syncState').textContent='Nicht gespeichert · '+e.message+' Erneut versuchen';
  throw e;
 }).finally(()=>{writing=null});
 writing.then(flush,()=>{});return writing;
}
$('syncState').onclick=flush;
window.storeHero=state=>{
 const raw=JSON.stringify(state);
 if(!account){localStorage[key(Number(sessionStorage.slot))]=raw;return}
 if(state.creating||previous===raw)return;
 previous=pending=raw;flush();
};
window.leaveGame=async()=>{
 try{while(writing||pending)await flush();location.reload()}catch{}
};
if(sessionStorage.login)list().catch(e=>{delete sessionStorage.login;error(e)});
})();

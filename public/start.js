(()=>{
const $=id=>document.getElementById(id);
document.addEventListener('contextmenu',e=>e.preventDefault(),true);
const music=document.createElement('audio');
music.loop=true;music.preload='none';music.volume=.8;
music.src='rabenpass.mp3';document.body.append(music);
let waiting=false;
function status(label){
 $('song').textContent='♫ '+label;
 const button=$('gameMusic');if(button)button.textContent=$('song').textContent;
}
function stopped(){status(localStorage.music==='off'?'Musik · Aus':'Musik starten')}
stopped();
music.onplaying=()=>status('Musik · läuft');
music.onpause=stopped;
music.onerror=()=>status('Audiofehler · erneut starten');
function listen(){
 if(waiting||!music.paused||localStorage.music==='off')return;
 waiting=true;status('Musik lädt …');
 if(music.error)music.load();
 music.play().catch(()=>status(music.error?'Audiofehler · erneut starten':'Musik starten')).finally(()=>waiting=false);
}
$('song').onclick=()=>{
 if(!music.paused){localStorage.music='off';music.pause();stopped()}
 else{localStorage.music='on';listen()}
};
function activate(e){
 if(e.target.closest?.('#song,#gameMusic'))return;
 listen();
}
document.addEventListener('click',activate,true);
document.addEventListener('keydown',activate,true);
let account='',slots=[],playing=false,pending,writing,revision=0,previous='';
const key=i=>'ashfall'+(i||'');
async function api(url,body={}){
 const res=await fetch('/'+url,{method:'POST',headers:{'Content-Type':'application/json','X-Ashfall':sessionStorage.login||''},body:JSON.stringify(body),keepalive:true});
 if(!res.ok)throw Error(({401:'Spielkonto und persönliches Passwort prüfen. Der Browser-Zugang „tester“ ist separat.',409:'Name bereits vergeben oder Spielstand in anderem Fenster geändert.',429:'Zu viele Anfragen. Bitte kurz warten.'})[res.status]||'Server nicht erreichbar.');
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
$('cpuMode').checked=sessionStorage.cpu==='1';
$('cpuMode').onchange=()=>sessionStorage.cpu=$('cpuMode').checked?'1':'0';
window.loadStage=label=>{stage=label;$('feedback').textContent=label+' …'};
$('safe').checked=localStorage.quality==='Performance';
$('safe').onchange=()=>localStorage.quality=$('safe').checked?'Performance':'Auto';
let watchdog,stage='Spielcode';
function fail(reason){
 if(!playing||$('gate').hidden)return;
 clearTimeout(watchdog);
 $('rescue').hidden=false;
 $('issue').textContent=stage+' · '+String(reason||'Unbekannter Fehler').slice(0,200);
}
$('retry').onclick=()=>{localStorage.quality='Performance';location.reload()};
$('cpu').onclick=()=>{sessionStorage.cpu='1';location.reload()};
window.addEventListener('error',e=>fail(e.message));
window.addEventListener('unhandledrejection',e=>fail(e.reason?.message));
window.readyFrame=()=>{
 clearTimeout(watchdog);$('rescue').hidden=true;$('gate').hidden=true;
};
function start(i,raw,rev){
 if(playing)return;
 playing=true;revision=rev;sessionStorage.slot=i;
 window.initialHero=raw||null;
 $('choice').hidden=true;$('entry').hidden=true;$('tools').hidden=true;
 $('feedback').textContent='Spielcode wird geladen …';
 watchdog=setTimeout(()=>fail('Laden dauert länger als erwartet. Du kannst weiter warten.'),45000);
 const src=document.createElement('script');src.src='game.js';
 src.onerror=()=>fail('game.js nicht geladen. Verbindung oder Testzugang prüfen.');
 src.onload=()=>{if(!$('gate').hidden&&!$('rescue').hidden)return;stage='Spielwelt'};
 document.body.append(src);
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

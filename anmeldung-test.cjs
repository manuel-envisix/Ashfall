const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({viewport:{width:980,height:740}});
 p.setDefaultTimeout(60000);
 // One real 3D frame per entry keeps the software GPU queue bounded.
 const body=require('esbuild').buildSync({stdin:{contents:require('fs').readFileSync('game.js','utf8').replace('draw(now);','{if(!window.drawn){draw(now);window.drawn=true}}'),resolveDir:process.cwd()},bundle:true,write:false}).outputFiles[0].text;
 await p.route('**/game.js',r=>r.fulfill({body,contentType:'text/javascript'}));
 const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
 p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,200))});
 const name='spieler'+Date.now(),url='http://127.0.0.1:'+process.env.PORT;
 async function enter(action){
  await p.goto(url);
  await p.fill('#user',name);await p.fill('#pass','nur-fuer-test');
  await p.click('[value='+action+']');await p.waitForSelector('#roster button');
 }
 await enter('register');
 console.log("Registriert");
 await p.check('#safe');await p.click('#roster button');
 await p.fill('#builder input','Falko');await p.click('.begin');
 console.log("Erstellt");
 await p.waitForSelector('#gate',{state:'hidden'});
 await p.waitForTimeout(1000);
 assert(await p.evaluate(()=>!localStorage.ashfall&&document.dispatchEvent(new MouseEvent("contextmenu",{cancelable:true}))===false));
 await p.evaluate(()=>document.querySelector('body>canvas').getContext('webgl2').getExtension('WEBGL_lose_context').loseContext());
 await p.click('#lost button');
 console.log("Neustart");
 await p.waitForSelector('#roster button');assert.match(await p.innerText('#roster'),/Falko/);
 await p.click('#back');await p.waitForSelector('#entry');
 await enter('login');assert.match(await p.innerText('#roster'),/Falko/);
 await p.click('#roster button');await p.waitForSelector('#gate',{state:'hidden'});
 await p.waitForTimeout(1000);
 assert(await p.evaluate(()=>window.drawn));
 await p.screenshot({path:'Leistung.jpg',timeout:90000});
 assert.deepEqual(errors,[]);console.log('Anmeldung, Konto, Kontextverlust und Wiedereinstieg OK');
 }finally{await b.close()}
})()

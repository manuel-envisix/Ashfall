const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
 for(const cpu of [true,false]){
 const p=await b.newPage({httpCredentials:{username:'tester',password:process.env.TEST_PASSWORD},viewport:{width:1100,height:800}});
 p.setDefaultTimeout(75000);
 const errors=[];
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.stack.slice(0,200))});
 if(cpu)await p.addInitScript(()=>{const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return t.startsWith('webgl')?null:original.call(this,t,...a)}});
 await p.goto(process.env.PUBLIC_ORIGIN);
 await p.click('#song');
 await p.waitForFunction(()=>document.querySelector('audio').currentTime>.25);
 console.log('Musik spielt');
 await p.fill('#user','test'+Date.now());await p.fill('#pass','test'+Date.now());
 await p.click('[value=register]');await p.check('#safe');await p.click('#roster button');
 await p.waitForSelector('#builder input');
 assert.equal(await p.evaluate(()=>document.body.classList.contains('cpu')),cpu);
 if(!cpu){
  await p.evaluate(()=>document.querySelector("body>canvas").getContext("webgl2").getExtension("WEBGL_lose_context").loseContext());
  await p.waitForFunction(()=>document.body.classList.contains('cpu'));
 }
 await p.fill('#builder input','Falko');await p.click('.begin');
 await p.waitForFunction(()=>document.querySelector('body>canvas:last-of-type').getContext('2d').frame?.width);
 await p.keyboard.press('f');await p.waitForTimeout(700);
 assert(await p.locator('#syncState').isHidden());
 await p.screenshot({path:'/tmp/cpu'+cpu+'.jpg'});
 await p.keyboard.down('w');await p.waitForTimeout(500);await p.keyboard.up('w');
 await p.reload();await p.waitForSelector('#roster button');assert.match(await p.innerText('#roster'),/Falko/);

 assert(await p.locator('#rescue').isHidden());
 assert.deepEqual(errors,[]);console.log(cpu?'Ohne WebGL, Speichern und Laden OK':'3D-Charaktererstellung OK');await p.close();
 }
 }finally{await b.close()}
})()

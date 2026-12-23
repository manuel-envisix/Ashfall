const {chromium}=require("playwright"),fs=require("fs"),assert=require("node:assert/strict");
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({viewport:{width:1366,height:768}});
 p.setDefaultTimeout(9000);
 const errors=[];
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.stack.slice(0,320))});
 const body=require('esbuild').buildSync({stdin:{contents:fs.readFileSync('game.js','utf8').replace('draw(now)','if(window.capture){draw(now);window.capture=false}')+';window.sim={state,story,journeyUI,place,self,move(x,z){place(self,x,z)},panel}',resolveDir:process.cwd()},bundle:true,write:false}).outputFiles[0].text;
 await p.route('**/game.js',r=>r.fulfill({body,contentType:'text/javascript'}));
 await p.goto('http://127.0.0.1:'+(process.env.PORT||3000));
 const ready=()=>p.waitForFunction(()=>window.sim&&window.assetsReady);
 await ready();
 const press=k=>p.keyboard.press(k),click=str=>p.locator('#panel button').filter({hasText:str}).first().click();
 const move=async(x,z)=>p.evaluate(([x,z])=>sim.move(x,z),[x,z]);
 const shot=async n=>{await p.evaluate(()=>window.capture=true);await p.waitForFunction(()=>!window.capture);await p.screenshot({path:n+'.jpg'})};
 await press("f");
 await move(0,9);await shot('Hof');
 const visit=async()=>{await move(4.85,3.8);await press('f')};
 await visit();await click("Annehmen");
 await move(-1,13.8);await press('f');await click("Kiste");await click("Weiter");
 await press('f');await click("Holz aus");
 await visit();await click("Abgeben");await click("Weiter");
 await visit();await click("Annehmen");await move(3,13.4);await press('f');await click("Lastentreppe");await click("Weiter");
 await press('x');assert(!await p.evaluate(()=>sim.story.carry));
 await press('f');await click("Lastentreppe");await click("Weiter");
 await move(5.8,7.8);await press('f');await click("Den Ballen");
 await move(6.5,2);await press('f');await click("Hakenbrett");
 await visit();await click("Abgeben");
 await p.reload();await ready();
 assert(await p.evaluate(()=>sim.state.bag.jacke===1&&sim.story.coat==="leinen"));
 await press('b');await p.locator('[data-key="jacke"]').click();await click("Anlegen");await press("Escape");
 assert(await p.evaluate(()=>sim.story.coat==="jacke"));
 await move(0,9);await press("F8");await shot('Jacke');
 assert.deepEqual(errors,[]);console.log('H01, H02, Trageabbruch, Laden und Ankleiden OK')
 }finally{await b.close()}
})()

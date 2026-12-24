const {chromium}=require("playwright"),fs=require("fs"),assert=require("node:assert/strict");
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({viewport:{width:1501,height:1256}});
 p.setDefaultTimeout(45000);
 const errors=[];
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.stack.slice(0,320))});
 const body=require('esbuild').buildSync({stdin:{contents:fs.readFileSync('game.js','utf8').replace('draw(now)','if(window.capture){draw(now);window.capture=false}')+';window.sim={onKill,dropLoot,drops,enemies,update,state,story,journeyUI,place,self,move(x,z){place(self,x,z)},panel}',resolveDir:process.cwd()},bundle:true,write:false}).outputFiles[0].text;
 await p.route('**/game.js',r=>r.fulfill({body,contentType:'text/javascript'}));
 await p.goto('http://127.0.0.1:'+(process.env.PORT||3000));await p.click("#guest");await p.click("#roster button");
 const ready=()=>p.waitForFunction(()=>window.sim&&window.assetsReady);
 await ready();
 await p.click("#builder .paths button:nth-child(3)");await p.click("#builder .colors button:last-child");
 await p.fill("#builder input","Hagen");
 await p.screenshot({path:"Erstellung.jpg"});
 assert(await p.evaluate(()=>document.querySelector("#builder canvas").getContext("2d").getImageData(0,0,420,510).data.some((v,i)=>i%4===3&&v>0)));await p.click("#builder .begin");
 const press=k=>p.keyboard.press(k),click=str=>p.locator('#panel button').filter({hasText:str}).first().click();
 const move=async(x,z)=>p.evaluate(([x,z])=>sim.move(x,z),[x,z]);
 const shot=async n=>{await p.evaluate(()=>window.capture=true);await p.waitForFunction(()=>!window.capture);await p.screenshot({path:n+'.jpg'})};
 await press("f");
 await move(0,9);await shot('Hof');
 const visit=async()=>{await move(4.85,3.8);await press('f')};
 await move(4.85,5.8);await p.locator('.trader').filter({hasText:'Lysa'}).click({button:'right'});await click("Annehmen");
 await move(-1,13.8);await press('f');await click("Kiste");await click("Weiter");
 await press('f');await click("Holz aus");
 await visit();await click("Abgeben");await click("Weiter");
 await visit();await click("Annehmen");await move(3,13.4);await press('f');await click("Lastentreppe");await click("Weiter");
 await press('x');assert(!await p.evaluate(()=>sim.story.carry));
 await press('f');await click("Lastentreppe");await click("Weiter");
 await move(5.8,7.8);await press('f');await click("Den Ballen");
 await move(6.5,2);await press('f');await click("Hakenbrett");
 await visit();await click("Abgeben");
 await p.reload();await p.click("#guest");await p.click("#roster button");await ready();
 assert(await p.evaluate(()=>sim.state.bag.jacke===1&&sim.story.coat==="leinen"));
 await press('b');await p.locator('[data-key="jacke"]').click();await click("Anlegen");await press("Escape");
 assert(await p.evaluate(()=>sim.story.coat==="jacke"));
 await press("c");await p.screenshot({path:"Beutel.jpg"});
 await p.locator('#wear [data-key="jacke"]').dragTo(p.locator('.pouch'));
 assert(await p.evaluate(()=>sim.story.coat==="leinen"));
 await p.locator('.pouch [data-key="jacke"]').dragTo(p.locator('#wear [data-key="leinen"]'));
 assert(await p.evaluate(()=>sim.story.coat==="jacke"));
 await press("Escape");
 await move(0,9);await press("F8");await shot('Jacke');
 await press('F8');
 await p.evaluate(()=>{sim.move(0,8);sim.enemies[0].position.set(0,0,7);sim.dropLoot(0)});
 await p.waitForTimeout(300);
 await p.locator('#prompt').click({button:"right"});
 await click("Alles nehmen");
 assert(await p.evaluate(()=>sim.drops.length===0));
 // Exercise real journal buttons for the rest of the campaign. Simulate only kill events.
 await p.evaluate(()=>{
   const {story:s,journeyUI:j}=sim;
   const click=(label)=>{
     const btn=[...document.querySelectorAll('#panel button:not(:disabled)')].find(b=>b.textContent.trim().startsWith(label));
     if(!btn)throw Error(label+' · '+document.querySelector('#panel').innerText.slice(0,200));
     btn.click();
   };
   for(let i=0;i<160&&!s.done.H17;i++){
     let t=j.target;
     if(t.step?.kill){sim.onKill(s,t.step.kill);sim.update();continue}
     sim.move(...t.pos);
     if(!j.talk())throw Error(t.id+' '+t.label);
     if(t.state==='available')click("Annehmen · "+t.q.title);
     else if(t.state==='ready')click("Abgeben · "+t.q.title);
     else if(t.step.sequence)t.step.sequence.forEach(click);
     else click(t.step.choices?.[t.id==="H06"?1:0].label||t.label);
     if(document.querySelector('#panel:not([hidden]) .wages')) {
        if(document.querySelector('#panel').innerText.includes('Anziehen ·'))click('Anziehen');
        else click('Weiter');
     }else if(!document.querySelector('#panel').hidden)click('Weiter');
   }
   if(!s.done.H17||!s.pin||sim.state.level!==10)throw Error(JSON.stringify(s));
 });
 assert.deepEqual(errors,[]);console.log('H01 bis H17, Trageabbruch, Laden und Ankleiden OK (Kampfereignisse simuliert)')
 }finally{await b.close()}
})()

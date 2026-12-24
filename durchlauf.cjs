const {chromium}=require("playwright"),fs=require("fs"),assert=require("node:assert/strict");
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({viewport:{width:1501,height:1256}});
 p.setDefaultTimeout(40000);
 const errors=[];
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.stack.slice(0,320))});
 const body=require('esbuild').buildSync({stdin:{contents:fs.readFileSync('game.js','utf8').replace('draw(now)','if(window.capture){draw(now);window.capture=false}')+';window.sim={select,cast,get mobs(){return enemies},get zone(){return zone},get wave(){return wave},update,state,story,journeyUI,place,self,move(x,z){place(self,x,z)},panel}',resolveDir:process.cwd()},bundle:true,write:false}).outputFiles[0].text;
 await p.route('**/game.js',r=>r.fulfill({body,contentType:'text/javascript'}));
 await p.goto('http://127.0.0.1:'+(process.env.PORT||3000));await p.click("#guest");await p.click("#roster button");
 const ready=()=>p.waitForFunction(()=>window.sim&&window.assetsReady);
 await ready();
 await p.click("#builder .paths button:nth-child(3)");await p.click("#builder .colors button:last-child");
 await p.fill("#builder input","Hagen");
 await p.click("#builder .begin");
 await p.keyboard.press("f");
 p.on('console',m=>{if(m.text().startsWith('Test '))console.log(m.text())});
 const play=mode=>p.evaluate(async mode=>{
   const {story:s,journeyUI:j}=sim;
   const wait=ms=>new Promise(r=>setTimeout(r,ms));
   const click=label=>{
     const button=[...document.querySelectorAll('#panel button:not(:disabled)')].find(b=>b.textContent.trim().startsWith(label));
     if(!button)throw Error(label+' '+document.querySelector('#panel').innerText.slice(0,350));
     button.click();
   };
   const fight=async t=>{
     const raid=t.step.kill==='dungeon';
     if(raid){
       document.querySelector(".mainTask").click();click('Mit Gefährten betreten');await wait(700);
       if(!sim.zone)throw Error('Kein Einlass');
     }
     let last=-1;
     for(let i=0;j.target.step===t.step&&i<480;i++){
       if(last!==sim.wave){last=sim.wave;console.log('Test Kampf '+last)}
       const e=sim.mobs.find((m,k)=>m.visible&&m.hp>0&&(raid||(t.id==='H07'?k===6:k<4)));
       if(e){
         sim.move(e.position.x,e.position.z+2);
         sim.select(e);sim.cast(0,true);
       }
       await wait(250);
     }
     if(j.target.step===t.step)throw Error(t.label+' Zeit abgelaufen');
     if(raid){
       sim.panel(10);click('Zurück zum Rabenpass');await wait(600);
       if(sim.zone)throw Error('Ausgang');
     }
   };
   for(let i=0;i<240;i++){
     if(mode==='main'&&s.done.H16)return;
     if(mode==='beam'&&s.done.H17)return;
     let t=j.target;
     if(!t&&Object.keys(s.done).length===37)return;
     if(!t)throw Error(JSON.stringify(s));
     if(t.state==='available')console.log('Test '+t.id);
     if(t.step?.kill){await fight(t);continue}
     sim.move(...t.pos);
     if(!j.talk())throw Error(t.id+' '+t.label);
     if(t.state==='available')click("Annehmen · "+t.q.title);
     else if(t.state==='ready')click("Abgeben · "+t.q.title);
     else if(t.step.sequence)t.step.sequence.forEach(click);
     else {
       const choice=t.step.choices?.find(o=>o.value===({H06:'bow',H07:'hunt',H17:mode})[t.id])||t.step.choices?.[0];
       click(choice?.label||t.label);
     }
     const panel=document.querySelector('#panel');
     if(t.id==="H17"&&t.state==="ready"&&!panel.innerText.includes("17 von 17"))throw Error("Abspann fehlt");
     if(!panel.hidden)click(panel.innerText.includes('Anziehen ·')?'Anziehen':'Weiter');
   }
   throw Error('Ablauf hängt');
 },mode);
 await play('main');
 const save=await p.evaluate(()=>localStorage.ashfall);
 for(const ending of ['flood','beam']){
   await p.evaluate(save=>localStorage.ashfall=save,save);
   await p.reload();await p.click("#guest");await p.click("#roster button");await ready();await play(ending);
   await p.reload();await p.click("#guest");await p.click("#roster button");await ready();
   await p.keyboard.press("l");
   await p.locator("#panel").getByText("Die achte Marke · Abgeschlossen").waitFor();
   const s=await p.evaluate(()=>sim.story);
   assert(s.done.H17&&s.pin&&s.choices.H17===ending);
   if(ending==='flood')assert.equal(Object.keys(s.done).length,37);
 }
 assert.deepEqual(errors,[]);console.log('Beide Enden, alle Nebenaufträge und Serverkämpfe OK');
 }finally{await b.close()}
})()

// Run only against an isolated Compose project. This restarts its game service.
const assert=require("node:assert/strict"),{execFileSync}=require("node:child_process");
const random=()=>require("node:crypto").randomBytes(10).toString("hex");
const first={name:random(),password:random()},second={name:random(),password:random()};
async function request(path,data={},key="",status=200){
 const r=await fetch("http://127.0.0.1:3180/"+path,{method:"POST",headers:{"X-Ashfall":key,"Content-Type":"application/json"},body:JSON.stringify(data)});
 assert.equal(r.status,status,path);return r.json();
}
(async()=>{
 const a=(await request("register",first)).key,b=(await request("register",second)).key;
 await request("login",{...first,password:random()},"",401);
 const entry={slot:2,rev:0,data:{name:"Falko",level:5}};
 await request("save",entry,a);
 await request("save",entry,a,409);
 assert.deepEqual((await request("slots",{},b)).slots,[]);
 execFileSync("docker",["compose","-p","ashcheck","restart","spiel"]);
 for(let i=0;i<30;i++){
  try{if((await fetch("http://127.0.0.1:3180")).ok)break}catch{}
  await new Promise(r=>setTimeout(r,500));
 }
 await request("slots",{},a,401);
 const token=(await request("login",first)).key;
 const slot=(await request("slots",{},token)).slots[0];
 assert.equal(slot.slot,2);assert.deepEqual(JSON.parse(slot.data),entry.data);
 console.log("Kontentrennung, Konfliktschutz und Neustart OK");
})();

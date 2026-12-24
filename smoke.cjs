const assert=require("node:assert/strict");
(async()=>{
 const url="http://127.0.0.1:3000",Origin=process.env.PUBLIC_ORIGIN;
 const Authorization="Basic "+Buffer.from("tester:"+process.env.TEST_PASSWORD).toString("base64");
 assert.equal((await fetch(url+"/healthz")).status,200);
 assert.equal((await fetch(url)).status,401);
 for(const path of ["/","/start.js","/game.js","/rabenpass.mp3"]){
  const res=await fetch(url+path,{headers:{Authorization}});assert.equal(res.status,200,path);
  assert((await res.arrayBuffer()).byteLength>1000);
 }
 const auth=await fetch(url+"/slots",{method:"POST",headers:{Origin,Authorization,"Content-Type":"application/json"},body:"{}"});
 assert.equal(auth.status,401);
 const req=require("node:http").request(url,{headers:{
  Origin,Authorization,Connection:"Upgrade",Upgrade:"websocket",
  "Sec-WebSocket-Version":"13","Sec-WebSocket-Key":require("node:crypto").randomBytes(16).toString("base64")}});
 req.on("upgrade",(res,socket)=>{socket.destroy();assert.equal(res.statusCode,101);console.log("Healthcheck, Testzugang, Musik, Kontoschutz und WebSocket OK")});
 req.on("response",res=>{throw Error("WebSocket "+res.statusCode)});
 req.setTimeout(5000,()=>req.destroy(new Error("Timeout")));req.end();
})();

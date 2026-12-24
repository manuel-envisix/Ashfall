const assert=require("node:assert/strict");
(async()=>{
 const url="http://127.0.0.1:3000";
 for(const path of ["/","/start.js","/game.js","/rabenpass.mp3"]){
  const res=await fetch(url+path);assert.equal(res.status,200,path);
  assert((await res.arrayBuffer()).byteLength>1000);
 }
 const auth=await fetch(url+"/slots",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"});
 assert.equal(auth.status,401);
 const req=require("node:http").request(url,{headers:{
  Origin:"https://ashfall.envisix.at",Connection:"Upgrade",Upgrade:"websocket",
  "Sec-WebSocket-Version":"13","Sec-WebSocket-Key":require("node:crypto").randomBytes(16).toString("base64")}});
 req.on("upgrade",(res,socket)=>{socket.destroy();assert.equal(res.statusCode,101);console.log("Spiel, Musik, Kontoschutz und WebSocket OK")});
 req.on("response",res=>{throw Error("WebSocket "+res.statusCode)});
 req.setTimeout(5000,()=>req.destroy(new Error("Timeout")));req.end();
})();

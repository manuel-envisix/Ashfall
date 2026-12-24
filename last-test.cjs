// Local process and traffic sample, with synthetic movement only.
const WS=require('ws'),fs=require('node:fs'),{spawn}=require('node:child_process');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const n=10,port=3184;
 const server=spawn(process.execPath,['dienst.cjs'],{env:{...process.env,PORT:port,ASHFALL_DB:':memory:'},stdio:'inherit'});
 const sockets=[];
 try{
 await wait(1000);
 if(server.exitCode!==null)throw Error('Testserver nicht gestartet');
 let bytes=0;
 for(let i=0;i<n;i++){
   const ws=new WS('ws://127.0.0.1:'+port);sockets.push(ws);
   ws.on('message',d=>bytes+=d.length);
   await new Promise((ok,no)=>{ws.once('open',ok);ws.once('error',no)});
 }
 const sent=setInterval(()=>sockets.forEach((s,i)=>s.send(JSON.stringify({name:'Tester',x:i,z:4+Math.sin(Date.now()/500),jump:0,a:1,spec:i%6,hp:100,max:100,level:3,gear:'111111',look:{stage:1,armed:true,carry:false,insignia:false}}))),80);
 const start=Date.now();bytes=0;
 await wait(12000);
 clearInterval(sent);
 console.log('10 Spieler · Mbit/s ausgehend', (bytes*.008/(Date.now()-start)).toFixed(2));
 console.log(fs.readFileSync('/proc/'+server.pid+'/status','utf8').match(/VmHWM:.*/)[0]);
 }finally{for(const s of sockets)s.terminate();server.kill()}
})();

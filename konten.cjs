const {DatabaseSync}=require('node:sqlite');
const {randomBytes,scrypt,timingSafeEqual}=require('node:crypto');
const derive=require('node:util').promisify(scrypt);
const db=new DatabaseSync(process.env.ASHFALL_DB||'ashfall.sqlite');
db.exec(`CREATE TABLE IF NOT EXISTS accounts(name TEXT PRIMARY KEY,salt TEXT,secret BLOB);
CREATE TABLE IF NOT EXISTS saves(owner TEXT,slot INTEGER,rev INTEGER,data TEXT,PRIMARY KEY(owner,slot));`);
const secure=!!process.env.PUBLIC_ORIGIN;
function cookie(res,value){
 res.setHeader("Set-Cookie","__Host-ashfall="+value+"; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age="+(value?86400:0));
}
const sessions=new Map(), limits=new Map();
const token=()=>randomBytes(32).toString('hex');
setInterval(()=>{
 for(const [k,v] of sessions)if(v.until<Date.now())sessions.delete(k);
 limits.clear();
},60000).unref();
let busy=0;
module.exports=async(req,res)=>{
 const reply=(status,data={})=>res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'}).end(JSON.stringify(data));
 if(req.method!=='POST'||req.headers['content-type']!=='application/json')return reply(400);
 try{
  let raw='';req.setEncoding('utf8');
  for await(const part of req){raw+=part;if(raw.length>65536)return reply(413)}
  const {name,password,slot,rev,data}=JSON.parse(raw);
  if(['/login','/register'].includes(req.url)){
   const ip=process.env.PUBLIC_ORIGIN?req.headers['x-forwarded-for']||req.socket.remoteAddress:req.socket.remoteAddress;
   limits.set(ip,(limits.get(ip)||0)+1);
   if(limits.get(ip)>20||busy>=3)return reply(429);
   if(typeof name!=='string'||!/^[a-z0-9_-]{3,24}$/.test(name)||typeof password!=='string'||password.length<10||password.length>128)return reply(400);
   const user=db.prepare('SELECT * FROM accounts WHERE name=?').get(name);
   const salt=user?.salt||token();
   let secret;busy++;
   try{secret=await derive(password,salt,64,{N:32768,maxmem:64*1024*1024})}finally{busy--}
   if(req.url==='/register'){
    if(!db.prepare('INSERT OR IGNORE INTO accounts VALUES(?,?,?)').run(name,salt,secret).changes)return reply(409);
   }else if(!user||!timingSafeEqual(secret,user.secret))return reply(401);
   const key=token();sessions.set(key,{name,until:Date.now()+86400000});if(secure)cookie(res,key);return reply(200,secure?{cookie:true}:{key});
  }
  const key=secure?/(?:^|; *)__Host-ashfall=([a-f0-9]{64})(?:;|$)/.exec(req.headers.cookie||'')?.[1]:req.headers['x-ashfall'];
  const session=sessions.get(key);
  if(!session||session.until<Date.now())return reply(401);
  if(req.url==='/logout'){sessions.delete(key);if(secure)cookie(res,"");return reply(200)}
  if(req.url==='/slots')return reply(200,{name:session.name,slots:db.prepare('SELECT slot,data,rev FROM saves WHERE owner=?').all(session.name)});
  if(req.url!=='/save'||!Number.isInteger(slot)||slot<0||slot>=5||!Number.isSafeInteger(rev)||!data||typeof data.name!=='string')return reply(400);
  const changes=rev===0?
    db.prepare('INSERT OR IGNORE INTO saves VALUES(?,?,1,?)').run(session.name,slot,JSON.stringify(data)).changes:
    db.prepare('UPDATE saves SET rev=rev+1,data=? WHERE owner=? AND slot=? AND rev=?').run(JSON.stringify(data),session.name,slot,rev).changes;
  reply(changes?200:409,{rev:rev+1});
 }catch{reply(400)}
};

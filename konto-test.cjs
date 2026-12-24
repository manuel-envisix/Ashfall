// Only run in an isolated test project. Creates a disposable account.
const assert=require('node:assert/strict'),random=()=>require('node:crypto').randomBytes(10).toString('hex');
const Origin=process.env.PUBLIC_ORIGIN,Authorization='Basic '+Buffer.from('tester:'+process.env.TEST_PASSWORD).toString('base64');
async function post(path,data,Cookie='',status=200){
 const r=await fetch('http://127.0.0.1:3000/'+path,{method:'POST',headers:{Origin,Authorization,Cookie,'Content-Type':'application/json'},body:JSON.stringify(data)});
 assert.equal(r.status,status,path);return r;
}
(async()=>{
 const credentials={name:random(),password:random()};
 const r=await post('register',credentials);
 const header=r.headers.get('set-cookie');
 for(const flag of ['Secure','HttpOnly','Path=/','SameSite=Lax','__Host-ashfall='])assert(header.includes(flag));
 assert.equal((await r.json()).key,undefined);
 const cookie=header.split(';')[0];
 const entry={slot:2,rev:0,data:{name:'Falko',level:5}};
 await post('save',entry,cookie);
 await post('save',entry,cookie,409);
 await post('logout',{},cookie);
 await post('slots',{},cookie,401);
 const next=(await post('login',credentials)).headers.get('set-cookie').split(';')[0];
 assert.deepEqual(JSON.parse((await (await post('slots',{},next)).json()).slots[0].data),entry.data);
 console.log('Cookie, Spielstand und Abmeldung OK');
})();

import {test,before,after} from 'node:test';
import assert from 'node:assert/strict';
import {createApp} from '../src/server.mjs';
let server,base,cookie,other;
async function req(path,method='GET',data,session){const r=await fetch(base+'/api'+path,{method,headers:{...(session?{Cookie:session}:{}),...(data?{'Content-Type':'application/json'}:{})},body:data?JSON.stringify(data):undefined});return {status:r.status,data:await r.json(),cookie:r.headers.get('set-cookie')?.split(';')[0],headers:r.headers};}
const original='OriginalPass123!',next='UpdatedPass123!',email='account@example.test';
before(async()=>{server=createApp({dbPath:':memory:'});await new Promise(r=>server.listen(0,'127.0.0.1',r));base='http://127.0.0.1:'+server.address().port;cookie=(await req('/register','POST',{name:'Security Test',email,password:original})).cookie;other=(await req('/login','POST',{email,password:original})).cookie;});
after(()=>new Promise(r=>server.close(r)));
test('password change verifies current password and invalidates old sessions',async()=>{
 assert.equal((await req('/account/password','PATCH',{current_password:'incorrect',new_password:next},cookie)).status,401);
 assert.equal((await req('/account/password','PATCH',{current_password:original,new_password:'short'},cookie)).status,400);
 const r=await req('/account/password','PATCH',{current_password:original,new_password:next},cookie);assert.equal(r.status,200);
 assert.equal((await req('/me','GET',undefined,cookie)).status,401);assert.equal((await req('/me','GET',undefined,other)).status,401);cookie=r.cookie;
 assert.equal((await req('/me','GET',undefined,cookie)).status,200);assert.equal((await req('/login','POST',{email,password:original})).status,401);
 other=(await req('/login','POST',{email,password:next})).cookie;assert.ok(other);
});
test('revoke other sessions retains current session and protects shared demo',async()=>{
 assert.equal((await req('/account/sessions/revoke','POST',undefined,cookie)).data.revoked,1);
 assert.equal((await req('/me','GET',undefined,other)).status,401);assert.equal((await req('/me','GET',undefined,cookie)).status,200);
 const demo=(await req('/demo','POST')).cookie;assert.equal((await req('/account/sessions/revoke','POST',undefined,demo)).status,403);assert.equal((await req('/account/password','PATCH',{current_password:'DemoPass2026!',new_password:next},demo)).status,403);
});
test('process-local auth throttling returns 429 and Retry-After',async()=>{
 let r;for(let i=0;i<20;i++){r=await req('/login','POST',{email:'absent@example.test',password:'WrongPass123!'});if(r.status===429)break;}
 assert.equal(r.status,429);assert.equal(r.headers.get('retry-after'),'60');
});

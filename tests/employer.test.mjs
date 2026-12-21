import {test,before,after} from 'node:test';
import assert from 'node:assert/strict';
import {createApp} from '../src/server.mjs';
import {init} from '../src/db.mjs';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
let server,base,owner,candidate,outsider,companyId,jobId,secondJob;
const company={name:'Test Talent Studio',sector:'Technology',location:'Ankara',bio:'Test company'};
const job={title:'Test Software Engineer',location:'Ankara',mode:'Hibrit',type:'Tam zamanlı',description:'Build test systems',skills:'Node,SQL'};
async function req(path,cookie,method='GET',data){const r=await fetch(base+'/api'+path,{method,headers:{...(cookie?{Cookie:cookie}:{}),...(data?{'Content-Type':'application/json'}:{})},body:data?JSON.stringify(data):undefined});return {status:r.status,data:await r.json(),cookie:r.headers.get('set-cookie')?.split(';')[0]};}
before(async()=>{server=createApp({dbPath:':memory:'});await new Promise(r=>server.listen(0,'127.0.0.1',r));base='http://127.0.0.1:'+server.address().port;for(const name of ['owner','candidate','outsider']){const r=await req('/register',null,'POST',{name,email:name+'@example.org',password:'StrongExample!'});assert.equal(r.status,201);if(name==='owner')owner=r;else if(name==='candidate')candidate=r;else outsider=r;}});
after(()=>new Promise(r=>server.close(r)));
test('company creation, ownership and validation',async()=>{
 assert.equal((await req('/employer')).status,401);assert.equal((await req('/employer/companies/1',owner.cookie,'PATCH',company)).status,404);
 const r=await req('/employer/companies',owner.cookie,'POST',company);assert.equal(r.status,201);companyId=r.data.id;
 assert.equal((await req('/employer/companies/'+companyId,outsider.cookie,'PATCH',company)).status,404);
 assert.equal((await req('/employer/companies/'+companyId,owner.cookie,'PATCH',{...company,name:'Updated Talent Studio'})).status,200);
 assert.equal((await req('/employer',owner.cookie)).data.companies[0].name,'Updated Talent Studio');
 assert.equal((await req('/employer',outsider.cookie)).data.companies.length,0);
});
test('publish and edit, reject foreign management and invalid data',async()=>{
 assert.equal((await req('/employer/jobs',outsider.cookie,'POST',{...job,company_id:companyId})).status,404);
 assert.equal((await req('/employer/jobs',owner.cookie,'POST',{...job,company_id:companyId,mode:'invalid'})).status,400);
 const r=await req('/employer/jobs',owner.cookie,'POST',{...job,company_id:companyId});assert.equal(r.status,201);jobId=r.data.id;
 assert.equal((await req('/employer/jobs/'+jobId,outsider.cookie,'PATCH',job)).status,404);
 assert.equal((await req('/employer/jobs/'+jobId,owner.cookie,'PATCH',{...job,title:'Updated Engineer'})).status,200);
 assert.ok((await req('/jobs?q=Updated',candidate.cookie)).data.some(j=>j.id===jobId));
});
test('application visible only to candidate and owner; no self application',async()=>{
 assert.equal((await req('/jobs/'+jobId+'/apply',owner.cookie,'POST',{note:'self'})).status,403);
 assert.equal((await req('/jobs/'+jobId+'/apply',candidate.cookie,'POST',{note:'Private application note'})).status,201);
 assert.equal((await req('/jobs/'+jobId+'/apply',candidate.cookie,'POST',{note:'duplicate'})).status,409);
 assert.equal((await req('/employer/jobs/'+jobId+'/applications',outsider.cookie)).status,404);
 assert.equal((await req('/applications',outsider.cookie)).data.length,0);
 const mine=(await req('/applications',candidate.cookie)).data[0];assert.equal(mine.status,'submitted');assert.equal(mine.note,'Private application note');
 const received=(await req('/employer/jobs/'+jobId+'/applications',owner.cookie)).data[0];assert.equal(received.user_id,candidate.data.user.id);assert.equal(received.note,mine.note);assert.equal(received.email,undefined);
 assert.ok((await req('/notifications',owner.cookie)).data.some(n=>n.kind==='employer'));
});
test('pipeline rejects illegal transitions and preserves event history',async()=>{
 const p='/employer/jobs/'+jobId+'/applications/'+candidate.data.user.id;
 assert.equal((await req(p,outsider.cookie,'PATCH',{status:'reviewing'})).status,404);
 assert.equal((await req(p,owner.cookie,'PATCH',{status:'offer'})).status,409);
 for(const status of ['reviewing','interview','offer'])assert.equal((await req(p,owner.cookie,'PATCH',{status})).status,200);
 const a=(await req('/applications',candidate.cookie)).data[0];assert.equal(a.status,'offer');assert.deepEqual(a.events.map(e=>e.status),['submitted','reviewing','interview','offer']);
 assert.ok((await req('/notifications',candidate.cookie)).data.filter(n=>n.kind==='applications').length>=4);
 assert.equal((await req(p,owner.cookie,'PATCH',{status:'rejected'})).status,409);
});
test('close and reopen preserve applications and prevent new ones',async()=>{
 assert.equal((await req('/employer/jobs/'+jobId+'/status',owner.cookie,'PATCH',{status:'closed'})).status,200);
 assert.ok(!(await req('/jobs',outsider.cookie)).data.some(j=>j.id===jobId));
 assert.equal((await req('/jobs/'+jobId+'/apply',outsider.cookie,'POST',{note:'late'})).status,409);
 assert.ok((await req('/jobs?filter=applied',candidate.cookie)).data.some(j=>j.id===jobId&&j.status==='closed'));
 assert.equal((await req('/employer/jobs/'+jobId+'/status',owner.cookie,'PATCH',{status:'open'})).status,200);
 assert.ok((await req('/jobs',outsider.cookie)).data.some(j=>j.id===jobId));
});
test('withdrawal is owner-restricted and terminal',async()=>{
 const r=await req('/employer/jobs',owner.cookie,'POST',{...job,company_id:companyId});secondJob=r.data.id;assert.equal(r.status,201);
 assert.equal((await req('/jobs/'+secondJob+'/apply',candidate.cookie,'POST',{note:'Withdraw test'})).status,201);
 assert.equal((await req('/applications/'+secondJob+'/withdraw',outsider.cookie,'POST')).status,404);
 assert.equal((await req('/applications/'+secondJob+'/withdraw',candidate.cookie,'POST')).status,200);
 assert.equal((await req('/applications/'+secondJob+'/withdraw',candidate.cookie,'POST')).status,409);
 assert.equal((await req('/employer/jobs/'+secondJob+'/applications/'+candidate.data.user.id,owner.cookie,'PATCH',{status:'reviewing'})).status,409);
 assert.equal((await req('/applications',candidate.cookie)).data.find(x=>x.job_id===secondJob).status,'withdrawn');
});
test('additive migration preserves old applications as submitted',()=>{
 const dir=mkdtempSync(join(tmpdir(),'nv-employer-'));const path=join(dir,'db.sqlite');
 try{let db=init(path);db.prepare('INSERT INTO applications(user_id,job_id,note) VALUES(?,?,?)').run(1,1,'legacy');db.exec('DROP TABLE application_events; DROP TABLE application_progress; DROP TABLE job_lifecycle; DROP TABLE company_owners');db.close();db=init(path);assert.equal(db.prepare('SELECT note FROM applications WHERE user_id=1 AND job_id=1').get().note,'legacy');assert.equal(db.prepare("SELECT COALESCE(p.status,'submitted') status FROM applications a LEFT JOIN application_progress p ON p.user_id=a.user_id AND p.job_id=a.job_id WHERE a.user_id=1 AND a.job_id=1").get().status,'submitted');db.close();}finally{rmSync(dir,{recursive:true,force:true});}
});

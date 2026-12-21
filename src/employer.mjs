/** Local recruiting module. Additive tables keep all earlier data intact. */
export const applicationStates=['submitted','reviewing','interview','offer','rejected','withdrawn'];
export const transitions={submitted:['reviewing','rejected'],reviewing:['interview','rejected'],interview:['offer','rejected'],offer:[],rejected:[],withdrawn:[]};
export function setupEmployer(db){
 db.exec(`CREATE TABLE IF NOT EXISTS company_owners(company_id INTEGER PRIMARY KEY REFERENCES companies(id) ON DELETE CASCADE,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE);
 CREATE INDEX IF NOT EXISTS company_owners_user_idx ON company_owners(user_id);
 CREATE TABLE IF NOT EXISTS job_lifecycle(job_id INTEGER PRIMARY KEY REFERENCES jobs(id) ON DELETE CASCADE,status TEXT NOT NULL CHECK(status IN ('open','closed')));
 CREATE TABLE IF NOT EXISTS application_progress(user_id INTEGER NOT NULL,job_id INTEGER NOT NULL,status TEXT NOT NULL CHECK(status IN ('submitted','reviewing','interview','offer','rejected','withdrawn')),updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(user_id,job_id),FOREIGN KEY(user_id,job_id) REFERENCES applications(user_id,job_id) ON DELETE CASCADE);
 CREATE TABLE IF NOT EXISTS application_events(id INTEGER PRIMARY KEY,user_id INTEGER NOT NULL,job_id INTEGER NOT NULL,status TEXT NOT NULL,actor_id INTEGER NOT NULL REFERENCES users(id),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,FOREIGN KEY(user_id,job_id) REFERENCES applications(user_id,job_id) ON DELETE CASCADE);
 CREATE INDEX IF NOT EXISTS applications_job_idx ON applications(job_id);
 `);
}
export function applicationUpdate(db,uid,job,status,actor){
 db.exec('SAVEPOINT application_progress_update');
 try{
  db.prepare("INSERT INTO application_progress(user_id,job_id,status) VALUES(?,?,?) ON CONFLICT(user_id,job_id) DO UPDATE SET status=excluded.status,updated_at=CURRENT_TIMESTAMP").run(uid,job,status);
  db.prepare('INSERT INTO application_events(user_id,job_id,status,actor_id) VALUES(?,?,?,?)').run(uid,job,status,actor);
  db.exec('RELEASE application_progress_update');
 }catch(e){db.exec('ROLLBACK TO application_progress_update; RELEASE application_progress_update');throw e;}
}

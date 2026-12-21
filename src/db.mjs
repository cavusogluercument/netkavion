import {DatabaseSync} from 'node:sqlite';
import {mkdirSync} from 'node:fs';
import {dirname} from 'node:path';
import {people, companies, jobs} from './seed.mjs';
import {setupEmployer} from './employer.mjs';
import {setupProfiles,seedProfile} from './profile.mjs';
import {scryptSync, randomBytes, timingSafeEqual} from 'node:crypto';

export const passwordHash=(password,salt=randomBytes(16).toString('hex'))=>salt+':'+scryptSync(password,salt,64).toString('hex');
export function checkPassword(password,hash){try{const [salt]=hash.split(':'); const expected=Buffer.from(hash.split(':')[1],'hex');return timingSafeEqual(expected,scryptSync(password,salt,64));}catch{return false;}}
export function init(path){
 if(path!==':memory:')mkdirSync(dirname(path),{recursive:true});
 const db=new DatabaseSync(path);
 db.exec(`PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL;
 CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY,name TEXT NOT NULL,headline TEXT NOT NULL,bio TEXT NOT NULL,location TEXT NOT NULL,initials TEXT NOT NULL,color TEXT NOT NULL,skills TEXT NOT NULL,email TEXT UNIQUE NOT NULL,password TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,expires INTEGER NOT NULL);
 CREATE TABLE IF NOT EXISTS posts(id INTEGER PRIMARY KEY,user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,body TEXT NOT NULL,tag TEXT NOT NULL DEFAULT '',created_at TEXT DEFAULT CURRENT_TIMESTAMP);
 CREATE TABLE IF NOT EXISTS likes(user_id INTEGER REFERENCES users(id),post_id INTEGER REFERENCES posts(id) ON DELETE CASCADE,PRIMARY KEY(user_id,post_id));
 CREATE TABLE IF NOT EXISTS comments(id INTEGER PRIMARY KEY,post_id INTEGER REFERENCES posts(id) ON DELETE CASCADE,user_id INTEGER REFERENCES users(id),body TEXT NOT NULL,created_at TEXT DEFAULT CURRENT_TIMESTAMP);
 CREATE TABLE IF NOT EXISTS bookmarks(user_id INTEGER REFERENCES users(id),post_id INTEGER REFERENCES posts(id) ON DELETE CASCADE,PRIMARY KEY(user_id,post_id));
 CREATE TABLE IF NOT EXISTS connections(sender INTEGER REFERENCES users(id),receiver INTEGER REFERENCES users(id),status TEXT CHECK(status IN ('pending','accepted')) NOT NULL,PRIMARY KEY(sender,receiver),CHECK(sender<>receiver));
 CREATE TABLE IF NOT EXISTS companies(id INTEGER PRIMARY KEY,name TEXT,initials TEXT,color TEXT,sector TEXT,location TEXT,bio TEXT);
 CREATE TABLE IF NOT EXISTS follows(user_id INTEGER REFERENCES users(id),company_id INTEGER REFERENCES companies(id),PRIMARY KEY(user_id,company_id));
 CREATE TABLE IF NOT EXISTS jobs(id INTEGER PRIMARY KEY,company_id INTEGER REFERENCES companies(id),title TEXT,location TEXT,mode TEXT,type TEXT,description TEXT,skills TEXT);
 CREATE TABLE IF NOT EXISTS saved_jobs(user_id INTEGER REFERENCES users(id),job_id INTEGER REFERENCES jobs(id),PRIMARY KEY(user_id,job_id));
 CREATE TABLE IF NOT EXISTS applications(user_id INTEGER REFERENCES users(id),job_id INTEGER REFERENCES jobs(id),note TEXT,created_at TEXT DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(user_id,job_id));
 CREATE TABLE IF NOT EXISTS messages(id INTEGER PRIMARY KEY,sender INTEGER REFERENCES users(id),receiver INTEGER REFERENCES users(id),body TEXT NOT NULL,created_at TEXT DEFAULT CURRENT_TIMESTAMP,read INTEGER NOT NULL DEFAULT 0,CHECK(sender<>receiver));
 CREATE TABLE IF NOT EXISTS notifications(id INTEGER PRIMARY KEY,user_id INTEGER REFERENCES users(id),body TEXT NOT NULL,kind TEXT NOT NULL,read INTEGER DEFAULT 0,created_at TEXT DEFAULT CURRENT_TIMESTAMP);
 `);
 setupProfiles(db);
 setupEmployer(db);
 if(!db.prepare('SELECT count(*) AS n FROM users').get().n){
  db.exec('BEGIN');
  try{
   const ins=db.prepare('INSERT INTO users VALUES(?,?,?,?,?,?,?,?,?,?)');
   for(const p of people) ins.run(...p,p[0]===1?'demo@netkavion.test':'uye'+p[0]+'@netkavion.test',passwordHash('DemoPass2026!'));
   for(const c of companies)db.prepare('INSERT INTO companies VALUES(?,?,?,?,?,?,?)').run(...c);
   for(const j of jobs)db.prepare('INSERT INTO jobs VALUES(?,?,?,?,?,?,?,?)').run(...j);
   const posts=[
   [2,'Bugün 6 aylık tasarım sistemi yolculuğumuzun ilk sürümünü tamamladık. 🌿\n\nEn önemli kazanımımız yalnızca bileşen kütüphanesi değil, tasarım ve mühendislik ekipleri arasında ortak bir dil kurmak oldu. Küçük, tutarlı adımlar büyük değişimler yaratıyor.','Tasarım sistemleri'],
   [3,'Makine öğrenmesi projelerinde model performansı kadar verinin kalitesi de önemli. Bu hafta ekipçe veri doğrulama sürecimizi yeniden düzenledik. Siz veri kalitesini nasıl ölçüyorsunuz?','Yapay zekâ'],
   [4,'Yeni fırsatlar arayan profesyoneller için küçük bir hatırlatma: Portfolyonuzda yalnızca sonucu değil, problemi ve karar sürecinizi de anlatın. Birlikte öğrenmeye devam!','Kariyer'],
   [5,'Erişilebilir web deneyimleri için klavye navigasyonu ve odak göstergelerini ürün geliştirme sürecinin en başına dahil ediyoruz.','Yazılım'],
   [1,'Netkavion topluluğuna merhaba! Yeni projeler ve iş birlikleri için burada olmaktan mutluyum.','Tanışma']];
   for(const [u,b,t] of posts)db.prepare('INSERT INTO posts(user_id,body,tag) VALUES(?,?,?)').run(u,b,t);
   db.exec("UPDATE posts SET created_at=datetime('now','-'||(id-1)||' hours')");
   for(const [u,p] of [[2,2],[3,1],[4,1],[5,1],[6,1],[7,2],[8,3],[2,3],[3,3]])db.prepare('INSERT INTO likes VALUES(?,?)').run(u,p);
   db.prepare('INSERT INTO comments(post_id,user_id,body) VALUES(?,?,?)').run(1,3,'Ortak dil gerçekten çok önemli, tebrikler!');
   db.prepare('INSERT INTO comments(post_id,user_id,body) VALUES(?,?,?)').run(1,5,'Harika bir kilometre taşı!');
   db.prepare('INSERT INTO bookmarks VALUES(?,?)').run(1,3);
   db.prepare('INSERT INTO saved_jobs VALUES(?,?)').run(1,4);
   for(const row of [[1,2,'accepted'],[1,3,'accepted'],[4,1,'pending']])db.prepare('INSERT INTO connections VALUES(?,?,?)').run(...row);
   db.prepare('INSERT INTO messages(sender,receiver,body,read) VALUES(?,?,?,?)').run(2,1,'Merhaba Deniz, tasarım sistemi üzerine kısa bir görüşme yapabilir miyiz?',0);
   db.prepare('INSERT INTO messages(sender,receiver,body,read) VALUES(?,?,?,?)').run(1,2,'Merhaba Selin! Elbette, bu hafta uygun bir zaman planlayalım.',1);
   db.prepare('INSERT INTO messages(sender,receiver,body,read) VALUES(?,?,?,?)').run(2,1,'Harika, perşembe öğleden sonra nasıl?',0);
   db.prepare('INSERT INTO messages(sender,receiver,body,read) VALUES(?,?,?,?)').run(3,1,'Veri görselleştirme projesiyle ilgili fikirlerini alabilir miyim?',0);
   db.prepare('INSERT INTO notifications(user_id,body,kind) VALUES(?,?,?)').run(1,'Aylin Demir sana bağlantı isteği gönderdi.','network');
   db.prepare('INSERT INTO notifications(user_id,body,kind) VALUES(?,?,?)').run(1,'Selin Arslan sana yeni bir mesaj gönderdi.','messages');
   db.prepare('INSERT INTO notifications(user_id,body,kind) VALUES(?,?,?)').run(1,'Yeni bir Product Designer ilanı yayınlandı.','jobs');
   // Only demo account may use the documented password; replace seed members' credentials with random secrets.
   db.prepare('UPDATE users SET password=? WHERE id<>1').run(passwordHash(randomBytes(32).toString('hex')));
   seedProfile(db);
   db.exec('COMMIT');
  }catch(e){db.exec('ROLLBACK');throw e;}
 }
 return db;
}

/** Extended profile module; additive schema preserves existing v0.1 data. */
export const entryKinds=['experience','education','project','certificate'];
export const visibilityOptions=['members','connections','private'];
const escape=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function setupProfiles(db){
 db.exec(`CREATE TABLE IF NOT EXISTS profile_settings(user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,visibility TEXT NOT NULL DEFAULT 'members' CHECK(visibility IN ('members','connections','private')),open_to_work INTEGER NOT NULL DEFAULT 0 CHECK(open_to_work IN (0,1)));
 CREATE TABLE IF NOT EXISTS profile_entries(id INTEGER PRIMARY KEY,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,kind TEXT NOT NULL CHECK(kind IN ('experience','education','project','certificate')),title TEXT NOT NULL,subtitle TEXT NOT NULL DEFAULT '',start_month TEXT NOT NULL DEFAULT '',end_month TEXT NOT NULL DEFAULT '',description TEXT NOT NULL DEFAULT '',url TEXT NOT NULL DEFAULT '',created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
 CREATE INDEX IF NOT EXISTS profile_entries_owner_idx ON profile_entries(user_id,kind);
 CREATE TABLE IF NOT EXISTS profile_media(user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,kind TEXT NOT NULL CHECK(kind IN ('avatar','cover')),mime TEXT NOT NULL,bytes BLOB NOT NULL,PRIMARY KEY(user_id,kind));
 `);
}
export function seedProfile(db){
 const add=db.prepare('INSERT INTO profile_entries(user_id,kind,title,subtitle,start_month,end_month,description,url) VALUES(?,?,?,?,?,?,?,?)');
 for(const e of [
 [1,'experience','Ürün Tasarımcısı','Studio North','2023-09','','Kullanıcı araştırması, tasarım sistemi ve erişilebilir ürün deneyimleri. Ekipler arası tasarım süreçlerini geliştiriyorum.',''],
 [1,'experience','UX/UI Tasarım Uzmanı','Form & Field','2021-02','2023-08','Dijital ürünlerin araştırma, prototipleme ve kullanılabilirlik testlerini yürüttüm.',''],
 [1,'education','Endüstriyel Tasarım','İstanbul Teknik Üniversitesi','2016-09','2020-06','Lisans · Kullanıcı deneyimi ve etkileşim tasarımı.',''],
 [1,'project','Atlas Design System','Tasarım sistemi · Ürün portfolyosu','2024-01','','Ortak bileşenler, renk ve tipografi sistemleri ile erişilebilirlik rehberi.',''],
 [1,'project','Kariyer Yolculuğu','Mobil deneyim araştırması','2023-02','2023-06','Kariyer keşif sürecindeki ihtiyaçları belirlemek için kullanıcı görüşmeleri ve prototip çalışmaları.',''],
 [1,'certificate','UX Research Essentials','Örnek eğitim programı','2024-05','2024-05','Kullanıcı araştırması ve görüşme metodolojisi.',''],
 [2,'experience','Yazılım Mühendisi','Arvento Labs','2022-10','','React ve TypeScript ile erişilebilir uygulamalar geliştiriyorum.',''],
 [2,'education','Bilgisayar Mühendisliği','Örnek üniversite','2017-09','2021-06','',''],
 [2,'project','Bileşen Kütüphanesi','Frontend','2024-01','','Erişilebilir web bileşenleri.','']
 ])add.run(...e);
 db.prepare('INSERT INTO profile_settings(user_id,open_to_work) VALUES(1,1)').run();
}
const labels={experience:'İş deneyimi',education:'Eğitim',project:'Projeler',certificate:'Sertifikalar'};
export function cvHtml(profile){
 const u=profile.user,entries=profile.entries;
 const section=(kind)=>{const items=entries.filter(e=>e.kind===kind);return items.length?'<section><h2>'+labels[kind]+'</h2>'+items.map(e=>'<article><div class="entry"><div><h3>'+escape(e.title)+'</h3><p class="sub">'+escape(e.subtitle)+'</p></div><span>'+escape([e.start_month,e.end_month||(e.start_month?'Devam ediyor':'')].filter(Boolean).join(' – '))+'</span></div>'+(e.description?'<p>'+escape(e.description).replace(/\n/g,'<br>')+'</p>':'')+(e.url?'<p>'+escape(e.url)+'</p>':'')+'</article>').join('')+'</section>':''};
 return '<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escape(u.name)+' — CV</title><style>body{color:#173b3b;background:#f4f5f0;font-family:Arial,sans-serif;font-size:13px;line-height:1.55;margin:0}main{max-width:780px;background:white;margin:30px auto;padding:44px;box-shadow:0 8px 30px #173b3b17}header{border-bottom:3px solid #007d70;padding-bottom:17px}h1{margin:0;font-size:34px}h2{font-size:16px;text-transform:uppercase;border-bottom:1px solid #bccbc6;padding-bottom:6px;margin:22px 0 12px}h3,p{margin:4px 0}h3{font-size:15px}.headline{font-size:17px}.sub,.entry span{color:#647570}.entry{display:flex;justify-content:space-between;gap:16px}article{padding:5px 0 12px;break-inside:avoid}footer{margin-top:32px;color:#647570;font-size:11px}@media print{body{background:#fff}main{padding:0;margin:0;max-width:none;box-shadow:none}@page{size:A4;margin:16mm}}@media(max-width:600px){main{margin:0;padding:22px}.entry{display:block}}</style></head><body><main><header><h1>'+escape(u.name)+'</h1><p class="headline">'+escape(u.headline)+'</p><p>'+escape(u.location)+'</p></header>'+(u.bio?'<section><h2>Profil</h2><p>'+escape(u.bio).replace(/\n/g,'<br>')+'</p></section>':'')+entryKinds.map(section).join('')+(u.skills?'<section><h2>Yetenekler</h2><p>'+escape(u.skills)+'</p></section>':'')+'<footer>Netkavion ile oluşturuldu · İletişim bilgileriniz otomatik olarak eklenmez.</footer></main></body></html>';
}

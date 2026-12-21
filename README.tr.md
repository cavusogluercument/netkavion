# Netkavion — Profesyonel Kariyer Ağı

**Doğru bağlantılar, yeni fırsatlar.**

Netkavion; profesyonellerin ağ kurduğu, fikir paylaştığı, iş fırsatları keşfettiği ve mesajlaşabildiği özgün bir portfolyo projesidir. v1.0.0 yerel portfolyo sürümüdür. LinkedIn ile bağlantılı veya onun arayüzünün kopyası değildir.

[English README](README.md) · [API referansı](docs/API.md) · [Mimari](docs/ARCHITECTURE.md) · [Sürüm notları](CHANGELOG.md)

![Ana akış](docs/screenshots/02-feed.png)

## Kurulum (Windows, Linux, macOS)

1. Node.js 22.13 veya üzerini kurun (24 önerilir).
2. Depoyu `git clone https://github.com/cavusogluercument/netkavion.git` ile klonlayın (veya ZIP indirin) ve terminalde proje klasörüne geçin.
3. `npm start` çalıştırın.
4. Tarayıcıdan **http://127.0.0.1:3000** adresine girin.
5. **Demo hesabını keşfet** seçeneğiyle giriş yapın veya yeni hesap oluşturun.

Demo kullanıcı: `demo@netkavion.test` / `DemoPass2026!`. Gerçek hesap bilgisi değildir.

## Modüller ve ekran görüntüleri

| Modül | Özellikler | Ekran |
|---|---|---|
| Hesap | Kayıt, giriş, parola özeti, parola değiştirme, diğer oturumları kapatma | [Giriş](docs/screenshots/01-login.png), [Kayıt](docs/screenshots/15-register.png) |
| Akış | Gönderi yayınlama, beğeni, yorum, kaydetme, filtreler | [Akış](docs/screenshots/02-feed.png), [Yayınlama](docs/screenshots/10-create-post.png) |
| Ağ | Kişi arama, bağlantı istekleri, kabul/ret | [Ağ](docs/screenshots/03-network.png), [İstekler](docs/screenshots/14-connection-requests.png) |
| İlanlar | Arama, filtre, detay, başvuru ve kaydetme | [İlanlar](docs/screenshots/04-jobs.png), [Başvuru](docs/screenshots/11-job-application.png) |
| İşveren paneli | Kendi şirketini oluştur, ilan yayınla/düzenle/kapat/aç, aday aşamasını yönet | [Şirket](docs/screenshots/23-company-create.png), [İlan](docs/screenshots/24-job-publish.png), [Panel](docs/screenshots/25-employer-dashboard.png), [Adaylar](docs/screenshots/26-applicant-pipeline.png) |
| Başvuru takibi | Aday durum geçmişi, bildirim ve geri çekme | [Takip](docs/screenshots/27-application-tracking.png) |
| Hesap güvenliği | Parola değiştirme, diğer oturumları kapatma ve temel hız sınırlaması | [Güvenlik](docs/screenshots/29-account-security.png) |
| Mesajlaşma | Bağlantılar arasında veritabanında saklanan mesajlar | [Mesajlar](docs/screenshots/05-messages.png) |
| Şirketler | Şirket keşfetme, takip ve ilan sayısı | [Şirketler](docs/screenshots/06-companies.png) |
| Bildirimler | İşlem bildirimleri, okunma durumu | [Bildirimler](docs/screenshots/07-notifications.png) |
| Profil | Başlık, isim, biyografi, yetenek ve konum düzenleme | [Profil](docs/screenshots/08-profile.png), [Düzenleme](docs/screenshots/12-profile-edit.png) |
| Deneyim ve eğitim | İş deneyimi ve eğitim kayıtlarını ekleme, düzenleme ve silme | [Deneyim ve eğitim](docs/screenshots/16-experience-education.png) |
| Portfolyo | Proje ve sertifika kayıtları | [Portfolyo](docs/screenshots/17-portfolio-certificates.png), [Ekleme](docs/screenshots/18-portfolio-create.png) |
| Profil medyası | Profil fotoğrafı ve kapak görseli yükleme/silme | [Görseller](docs/screenshots/20-profile-media.png) |
| Gizlilik | İş arama durumu ve detaylı profil görünürlüğü | [Ayarlar](docs/screenshots/19-privacy-settings.png), [Üye profili](docs/screenshots/22-member-profile.png) |
| CV | HTML önizleme ve indirme; tarayıcıdan PDF olarak yazdırma | [CV](docs/screenshots/21-cv-preview.png) |
| Kaydedilenler | Kaydedilmiş gönderiler ve ilanlar | [Kaydedilenler](docs/screenshots/09-saved.png) |
| Mobil | Responsive görünüm | [Mobil akış](docs/screenshots/13-mobile-feed.png), [Mobil işveren](docs/screenshots/28-mobile-employer.png) |

## Teknoloji
- Node.js HTTP API — çalışma zamanında harici paket gerektirmez.
- SQLite (`node:sqlite`) — kalıcı, dosya tabanlı kayıtlar.
- HTML, CSS, JavaScript — özgün, responsive tek sayfalı uygulama.
- Node test runner + Playwright — API ve tarayıcı doğrulaması.

## Test ve ekran görüntüsü üretimi
```
npm test
npm ci
npx playwright install chromium
npm run screenshots
```
25 API testi ve Chromium tarayıcı smoke testi yerel ortamda geçti. 29 ekran görüntüsü çalıştırılan uygulamadan alındı. Güncel uzak test durumu [GitHub Actions](https://github.com/cavusogluercument/netkavion/actions) sayfasından izlenebilir. v0.2 sürümündeki mobil taşma hatası giderildi.

## İşveren ve aday senaryosu

1. İşveren panelinde bir örnek şirket oluştur ve ilan yayınla.
2. Ayrı tarayıcı profili/gizli pencerede yeni bir üye hesabı açıp ilana başvur.
3. İşveren panelinde adayı inceleme, mülakat ve teklif aşamalarına geçir veya olumsuz sonuçlandır.
4. Aday başvuru takibinde geçmişi görüntüleyebilir veya geri çekebilir. Geri çekilen başvuru aynı ilana yeniden gönderilemez.
5. İlan kapatıldığında yeni başvuru alınmaz; mevcut başvurular silinmez.

## Sınırlar (v1.0.0)
İş ilanları, kişiler ve şirketler örnek kayıtlardır. Başvurular yalnızca yerel veritabanına kaydedilir; yerel ilan sahibi bunları görebilir, harici işe alım sistemine gönderilmez. Şirket sahipliği resmî olarak doğrulanmaz. Canlı mesaj iletimi (WebSocket), e-posta doğrulama, parola sıfırlama, moderasyon, dağıtık kötüye kullanım koruması ve üretim güvenlik denetimi henüz yoktur. Gizlilik ayarları ayrıntılı profili kapsar; ad, unvan, profil fotoğrafı ve mevcut gönderiler giriş yapmış üyelere görünür kalır. Demo modunu kapatmak tek başına üretime hazır hale getirmez. [Güvenlik](SECURITY.md)

## İsim araştırması
20.12.2026 tarihinde Netkavion için web, GitHub ve mağaza/marka/alan adı anahtar kelimeleriyle tam ad aramalarında indeksli eşleşme görülmedi. Resmî marka tescili, WHOIS/RDAP ve mağaza içi müsaitlik kontrolü yapılmış değildir; isim geçici marka adıdır.

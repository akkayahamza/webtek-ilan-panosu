# Staj ve İş İlanı Panosu

ISE201 Web Teknolojileri dersi için HTML, CSS ve JavaScript ile hazırladığım statik ilan panosu. Sunucu veya veritabanı kullanmıyor. İlanlar örnek amaçlıdır; form gerçek bir işverene başvuru göndermez.

## Kullanım

1. İlanları pozisyon, şirket veya şehir adıyla ara. İlan türü ve şehir filtreleri birlikte çalışır. Sorguyu ve filtreleri tek seferde **Temizle** ile sıfırla.
2. Bir kartta **Başvur** düğmesine bas; örnek bilgilerle formu doldur.
3. Kayıt, **Başvurularım** bölümünde görünür ve aynı tarayıcıda sayfa yenilendiğinde korunur. **Kaldır** ile kaydı sil.

Form geçerliliği kontrol edildikten sonra tarayıcıya yalnızca ilan kimliği, başlığı, şirket adı ve kayıt zamanı yazılır. Ad, e-posta ve not saklanmaz veya gönderilmez.

## Çalıştırma

- GitHub Pages: https://akkayahamza.github.io/webtek-ilan-panosu/
- Yerelde proje klasöründe `python -m http.server 8080 --bind 127.0.0.1` çalıştırıp `http://127.0.0.1:8080` adresini aç. JSON ve ES modülleri için HTML dosyasını doğrudan çift tıklamak yerine yerel sunucu kullan.

## Dosyalar

- `index.html`: İlanlar, filtreler, başvuru formu ve başvuru listesi.
- `css/pano.css`: Kişisel HSL tonu 36, akışkan tipografi ve kırılma noktaları. Destekleyen tarayıcılarda CSS Grid subgrid, kartlardaki başlıkları ve eylemleri hizalar.
- `data/ilanlar.json`: Örnek ilanlar.
- `js/ilanlar.js`: JSON okuma, kart, arama ve filtreleme.
- `js/basvuru.js`, `js/dogrulama.js`, `js/depo.js`: Yerel HTML dialog ile başvuru akışı, alan bazlı form kontrolü ve tarayıcı kaydı.
- `js/ana.js`: Sayfa olayları ve modüllerin birleştirilmesi.

# Kırmızı Bayrak — Oltalama Farkındalık Eğitimi

Sahte e-posta ve SMS’lerdeki oltalama tuzaklarını tanımayı öğreten kısa bir web uygulaması. Her turda on hayalî senaryoda mesajın güvenli mi, yoksa oltalama mı olduğuna karar veriyorsun; ardından kırmızı bayraklar (veya güven işaretleri) metnin üzerinde vurgulanarak açıklanıyor.

Bu proje eğitim amaçlıdır. Senaryolar tamamen hayalîdir; gerçek kurumlarla bir bağlantısı yoktur. Senaryolardaki telefon, kısa hat ve IBAN numaraları gizlilik için maskelenmiştir.

## Canlı demo

🔗 **[kirmizibayrak.netlify.app](https://kirmizibayrak.netlify.app)**

## Özellikler

- 100 hayalî senaryoluk havuz (oltalama ve güvenli e-posta / SMS karışık); her turda rastgele 10 soru
- Her turda en az 3 oltalama ve 3 güvenli örnek
- Daha önce çıkan sorular tarayıcıda hatırlanır; havuz bitene kadar aynı örnek tekrar gelmez
- Havuz dolunca (veya kalan örnekler kuralı sağlamayınca) liste sıfırlanır ve yeni bir tur kurulur
- Kolay, orta ve zor seviyeleri (kolayda ipucu butonu ve cevap öncesi link büyüteci; orta ve zorda büyüteç yalnızca cevaptan sonra; zorda cevap sonrası daha az vurgu)
- Her soruya 30 saniyelik süre; süre dolarsa soru yanlış sayılır
- Sonuçta e-posta / SMS kategori raporu ve “en çok şu tuzakta zorlandın” özeti
- Yanlışları tekrar çözme turu
- Sonuç ekranında tur özeti tablosu: skor, yüzde, rütbe, doğru/yanlış, oltalama ve güvenli tespit, kategori dökümü, ortalama süre ve en iyi seri
- Ses efekti (hoparlör simgesi) ve açık / karanlık tema (güneş ve ay); tercihler tarayıcıda saklanır
- Gerçekçi e-posta penceresi ve telefon SMS görünümü
- Cevaptan sonra şüpheli parçalar kırmızı, resmi alan adları yeşil işaretlenir; üzerine gelince kısa açıklama çıkar
- Link tek başına cevap vermez: bazı güvenli mesajlarda resmi bağlantı vardır, bazı oltalamalarda hiç link yoktur
- Art arda doğru cevap serisi, doğru/yanlış görsel geri bildirimi
- Siber güvenlik teması: ızgara ve kayan kod sütunları, tarama çizgisi, buzlu cam kartlar
- Linklere tıklayınca sayfa açılmaz. Kolay seviyede üzerine gelince, odaklanınca veya dokununca alan adı büyüteci adresi parçalar. Orta ve zor seviyede büyüteç yalnızca cevap verdikten sonra açılır; cevap öncesi linkler nötr durur ve cevabı ele vermez
- Sonuç ekranında “Oltalamayı anlamanın 5 yolu” bilgi kartları
- Önceki turların skorlarını gösteren ilerleme grafiği (tarayıcıda saklanır)
- Turu sonlandırma: onaydan sonra ana sayfaya dönülür, yarım turun skoru kaydedilmez
- Mobil ve tablet uyumlu arayüz

## Teknolojiler

- React 19
- Vite
- Tailwind CSS
- Saf CSS ile animasyonlar ve siber güvenlik teması (ek animasyon kütüphanesi yok)
- Web Audio API (kısa sesler)
- LocalStorage

Veri seti kullanılmıyor. Tüm örnek mesajlar proje için yazıldı; kurum ve alan adları hayalîdir.

## Kurulum

Node.js (18 veya üzeri) gerekir.

```bash
npm install
npm run dev
```

Zip’i açtıktan sonra terminalde `kirmizi-bayrak-quiz` klasörünün içinde, `package.json` dosyasını gördüğün yerde bu komutları çalıştır. Tarayıcıda açılan yerel adresten uygulamayı görebilirsin. Yayına almak için:

```bash
npm run build
npm run preview
```

`dist` klasörü Netlify, Vercel veya GitHub Pages gibi bir platforma yüklenebilir.

## Yapay zekanın kullanımı

Geliştirme sürecinde bir yapay zeka asistanından yardım aldım:

- Uygulamanın fikrini, ekranlarını (açılış, soru, sonuç) ve veri modelini birlikte planladık.
- Bileşen iskeleti, stil önerileri ve hata ayıklama için destek aldım.
- Senaryo metinlerini, kırmızı bayrak açıklamalarını ve son düzenlemeleri kendim yazıp kontrol ettim. Üretilen kodu okuyarak sadeleştirdim; anlamadığım bir parçayı projeye bırakmadım.

## Ekran görüntüleri

- Açılış ekranı: `ekran-goruntuleri/acilis.png`
- Açılış (açık tema): `ekran-goruntuleri/acilis-acik.png`
- Soru ekranı: `ekran-goruntuleri/soru.png`
- Kırmızı bayrakların açıklandığı ekran: `ekran-goruntuleri/soru-ipucu.png`
- Yanlış cevap ekranı: `ekran-goruntuleri/yanlis.png`
- Yanlış cevap (açık tema): `ekran-goruntuleri/yanlis-acik.png`
- Sonuç ekranı: `ekran-goruntuleri/sonuc.png`
- Sonuç (açık tema): `ekran-goruntuleri/sonuc-acik.png`
- Telefon: `ekran-goruntuleri/mobil-acilis.png`, `ekran-goruntuleri/mobil-soru.png`, `ekran-goruntuleri/mobil-yanlis.png`, `ekran-goruntuleri/mobil-sonuc.png`
- Süre halkası (yakın çekim): `ekran-goruntuleri/sure-22-masaustu.png`, `ekran-goruntuleri/sure-5-masaustu.png`
- Açık temada SMS: `ekran-goruntuleri/soru-sms-acik.png`, `ekran-goruntuleri/soru-sms-acik-yakin.png`
- Alan adı büyüteci (kolay, üzerine gelince): `ekran-goruntuleri/kolay-link-buyutec.png`, `ekran-goruntuleri/alan-adi-buyutec.png`
- Orta seviyede cevap öncesi ve sonrası link: `ekran-goruntuleri/orta-link-once.png`, `ekran-goruntuleri/orta-link-sonra.png`
- Turu sonlandır onay kutusu: `ekran-goruntuleri/turu-sonlandir.png`
- Soru üst çubuğu: `ekran-goruntuleri/baslik-masaustu.png`, `ekran-goruntuleri/baslik-mobil-390.png`
- İlerleme grafiği: `ekran-goruntuleri/ilerleme-grafigi.png`
- Tablet: `ekran-goruntuleri/tablet-acilis.png`, `ekran-goruntuleri/tablet-soru.png`, `ekran-goruntuleri/tablet-1024-dikey.png`, `ekran-goruntuleri/tablet-1024-yatay.png`

## Lisans

Eğitim amaçlı kişisel staj projesidir.

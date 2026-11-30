// Ek SMS senaryoları. Hepsi eğitim için yazılmış hayalî örneklerdir.

export const smsQuestions2 = [
  {
    id: 69,
    type: "sms",
    from: "+90 5** *** ** 27",
    contactName: "Bilinmeyen numara",
    time: "10:19",
    body: [
      { text: "HızlıKredi: 50.000 TL başvurunuz onaylandı." },
      { text: "2 saat içinde kimlik doğrulamazsanız hakkınız yanar.", flag: "acil" },
      { text: "2 saat içinde 0850 *** ** 69 numarayı ara ve kimliğini sözlü doğrula, yoksa hakkın yanar.", flag: "veri" },
    ],
    isPhishing: true,
    flags: [
      {
        id: "acil",
        title: "Beklenmedik kredi onayı",
        detail: "Başvurmadığın bir kredinin “2 saatte yanacağı” iddiası, kimlik bilgisi koparmak için kurulur.",
      },
      {
        id: "numara",
        title: "Tanınmayan gönderen",
        detail: "Kredi kuruluşları rastgele bir cep numarasından kimlik doğrulatmaz.",
      },
      {
        id: "veri",
        title: "Bağlantı yok ama tuzak var",
        detail: "Oltalama her zaman bir link taşımaz. IBAN, kod veya arama isteği de bilgi kaptırmak için kullanılır.",
      },
    ],
    explanation: "Bu bir oltalama SMS’i. Beklenmedik kredi onayı ve kısa süreli kimlik doğrulama isteği bir tuzaktır.",
  },
  {
    id: 70,
    type: "sms",
    from: "PuanKart",
    contactName: "PuanKart",
    time: "20:08",
    body: [
      { text: "Kart puanlarınız bu gece yanıyor. " },
      { text: "Harcamazsanız 4.800 TL değerinde puan silinecek. ", flag: "acil" },
      { text: "http://puan-harca.net/giris", flag: "baglanti", href: "http://puan-harca.net/giris" },
    ],
    isPhishing: true,
    flags: [
      {
        id: "acil",
        title: "Puanlar bu gece yanacak",
        detail: "Yüksek tutarlı puanların gece yarısı silineceği korkusu, kart şifresi kaptırmak için kullanılır.",
      },
      {
        id: "baglanti",
        title: "Sahte puan sayfası",
        detail: "puan-harca.net resmi banka veya kart alanı değildir.",
      },
      {
        id: "gonderen",
        title: "Taklit gönderen adı",
        detail: "Tanıdık bir isim tek başına yetmez; bağlantının resmi site olup olmadığına bakılır.",
      },
    ],
    explanation: "Bu bir oltalama SMS’i. Kart puanı, resmi banka uygulamasından görülür; “bu gece yanacak” linkine girilmez.",
  },
  {
    id: 71,
    type: "sms",
    from: "+90 5** *** ** 03",
    contactName: "Bilinmeyen numara",
    time: "23:41",
    body: [
      { text: "Bahis kuponunuz 12.400 TL kazandı. " },
      { text: "Çekim için 1 saat içinde hesabı doğrulayın: ", flag: "kazanc" },
      { text: "http://bahis-odeme.net/cek", flag: "baglanti", href: "http://bahis-odeme.net/cek" },
    ],
    isPhishing: true,
    flags: [
      {
        id: "kazanc",
        title: "Beklenmedik bahis kazancı",
        detail: "Oynamadığın bir kuponun büyük kazancı, hesap ve kart bilgisi çalmak için kullanılan bir yemdir.",
      },
      {
        id: "numara",
        title: "Bilinmeyen numara",
        detail: "Kazanç ödemesi rastgele bir cep numarasından gelmez.",
      },
      {
        id: "baglanti",
        title: "Sahte çekim sayfası",
        detail: "Sayfa “çekim” adı altında şifre veya kart isteyebilir.",
      },
    ],
    explanation: "Bu bir oltalama SMS’i. Katılmadığın bir bahis kazancı için hesap doğrulaması yapılmaz.",
  },
  {
    id: 72,
    type: "sms",
    from: "+90 5** *** ** 90",
    contactName: "Bilinmeyen numara",
    time: "16:13",
    body: [
      { text: "DenizTel teknisyeni 15 dakika içinde evde olacak." },
      { text: "İşlem ücreti için kartınızı şu linkten doğrulayın, yoksa randevu iptal:", flag: "acil" },
      { text: "İşlem ücreti için 0850 *** ** 72 numarayı ara ve kartını sözlü doğrula, yoksa randevu iptal.", flag: "veri" },
    ],
    isPhishing: true,
    flags: [
      {
        id: "acil",
        title: "Teknisyen kapıda baskısı",
        detail: "“15 dakikaya geliyor, hemen kartını gir” demek, düşünmene zaman bırakmamak içindir.",
      },
      {
        id: "veri",
        title: "Bağlantı yok ama tuzak var",
        detail: "Oltalama her zaman bir link taşımaz. IBAN, kod veya arama isteği de bilgi kaptırmak için kullanılır.",
      },
      {
        id: "numara",
        title: "Kısa kod değil",
        detail: "Operatörler teknik randevuyu rastgele bir cep numarasındaki kart linkiyle onaylatmaz.",
      },
    ],
    explanation: "Bu bir oltalama SMS’i. Evine gelecek bir teknisyen için SMS’teki arama veya kart isteğine uyulmaz.",
  },
  {
    id: 73,
    type: "sms",
    from: "+90 5** *** ** 11",
    contactName: "Bilinmeyen numara",
    time: "09:52",
    body: [
      { text: "Çalışan Destek: prim borcunuz tespit edildi." },
      { text: "24 saatte ödemezseniz emeklilik hakkınız durdurulur.", flag: "acil" },
      { text: "24 saatte 0850 *** ** 73 numaralı hatta ödeme yapmazsan emeklilik hakkın durur.", flag: "veri" },
    ],
    isPhishing: true,
    flags: [
      {
        id: "acil",
        title: "Emeklilik hakkı tehdidi",
        detail: "Prim borcuyla emekliliğin duracağı korkusu, panikle ödeme aldırmak için kullanılır.",
      },
      {
        id: "numara",
        title: "Kurumsal olmayan gönderen",
        detail: "Sosyal güvenlik işlemleri rastgele bir cep numarasından yürütülmez.",
      },
      {
        id: "veri",
        title: "Bağlantı yok ama tuzak var",
        detail: "Oltalama her zaman bir link taşımaz. IBAN, kod veya arama isteği de bilgi kaptırmak için kullanılır.",
      },
    ],
    explanation: "Bu bir oltalama SMS’i. Prim veya emeklilik borcu resmi kamu portalından sorgulanır.",
  },
  {
    id: 74,
    type: "sms",
    from: "+90 5** *** ** 58",
    contactName: "Bilinmeyen numara",
    time: "14:07",
    body: [
      { text: "Tapu randevunuz iptal edildi. " },
      { text: "180 TL harç ödemeden yeni gün verilmez. ", flag: "acil" },
      { text: "http://tapu-randevu.net/harc", flag: "baglanti", href: "http://tapu-randevu.net/harc" },
    ],
    isPhishing: true,
    flags: [
      {
        id: "acil",
        title: "Randevu iptali ve harç",
        detail: "İptal edilen bir tapu randevusu için hemen harç isteyen link şüphelidir.",
      },
      {
        id: "baglanti",
        title: "Sahte tapu sayfası",
        detail: "tapu-randevu.net resmi tapu randevu sistemi değildir.",
      },
      {
        id: "numara",
        title: "Bilinmeyen gönderen",
        detail: "Resmî randevu bildirimleri rastgele bir cep numarasından gelmez.",
      },
    ],
    explanation: "Bu bir oltalama SMS’i. Tapu randevusu resmi portaldan kontrol edilir; mesajdaki harç linkine ödeme yapılmaz.",
  },
  {
    id: 75,
    type: "sms",
    from: "+90 5** *** ** 45",
    contactName: "Bilinmeyen numara",
    time: "11:36",
    body: [
      { text: "Otoyol geçişiniz ödenmedi. " },
      { text: "4 saat içinde yatmazsanız tutar 3 katına çıkacak. ", flag: "acil" },
      { text: "http://otoyol-ceza.net/ode", flag: "baglanti", href: "http://otoyol-ceza.net/ode" },
    ],
    isPhishing: true,
    flags: [
      {
        id: "acil",
        title: "Katlanacak otoyol cezası",
        detail: "4 saatte 3 kata çıkan bir geçiş ücreti, panikle tıklaman için yazılır.",
      },
      {
        id: "baglanti",
        title: "Sahte geçiş sayfası",
        detail: "otoyol-ceza.net resmi otoyol ödeme alanı değildir.",
      },
      {
        id: "numara",
        title: "Resmi olmayan gönderen",
        detail: "Geçiş bildirimleri resmi uygulama veya kayıtlı kısa koddan gelir.",
      },
    ],
    explanation: "Bu bir oltalama SMS’i. Otoyol geçiş ücreti resmi uygulama veya hesap kanalından kontrol edilir.",
  },
  {
    id: 76,
    type: "sms",
    from: "+90 5** *** ** 74",
    contactName: "Bilinmeyen numara",
    time: "17:29",
    body: [
      { text: "Eczane katkı payınız alınmadı. " },
      { text: "İlacınız kuryeyle gelsin istiyorsanız 129 TL’yi şu linkten ödemelisiniz: ", flag: "odeme" },
      { text: "http://ilac-odeme.net/kurye", flag: "baglanti", href: "http://ilac-odeme.net/kurye" },
    ],
    isPhishing: true,
    flags: [
      {
        id: "odeme",
        title: "Beklenmedik ilaç ücreti",
        detail: "Eczane katkı payı, tanımadığın bir kurye linkinden tahsil edilmez.",
      },
      {
        id: "baglanti",
        title: "Sahte eczane ödemesi",
        detail: "ilac-odeme.net resmi bir eczane veya sağlık kurumu alanı değildir.",
      },
      {
        id: "numara",
        title: "Bilinmeyen numara",
        detail: "İlaç teslimi rastgele bir cep numarasındaki ödeme sayfasından yürütülmez.",
      },
    ],
    explanation: "Bu bir oltalama SMS’i. İlaç ücreti eczanenin kendi kasasında veya bildiği resmi kanaldan ödenir.",
  },
  {
    id: 77,
    type: "sms",
    from: "+90 5** *** ** 06",
    contactName: "Bilinmeyen numara",
    time: "12:14",
    body: [
      { text: "İnci Bahçe: düğün bakiyeniz 8.500 TL. " },
      { text: "Bugün ödemezseniz tarihiniz başka çifte verilecek. ", flag: "acil" },
      { text: "http://inci-bahce-ode.net", flag: "baglanti", href: "http://inci-bahce-ode.net" },
    ],
    isPhishing: true,
    flags: [
      {
        id: "acil",
        title: "Düğün tarihi silinecek baskısı",
        detail: "Yüksek tutar ve “bugün yatmazsa tarih gider” korkusu, düşünmeden para göndermen için kurulur.",
      },
      {
        id: "baglanti",
        title: "Sahte bakiye sayfası",
        detail: "inci-bahce-ode.net salonun resmi sitesi olmayabilir. Ödeme sözleşmedeki hesaba, doğrulayarak yapılır.",
      },
      {
        id: "numara",
        title: "Tanınmayan gönderen",
        detail: "Organizasyon ödemeleri rastgele bir cep numarasından dayatılmaz.",
      },
    ],
    explanation: "Bu bir oltalama SMS’i. Düğün bakiyesi, salonla doğruladığın resmi hesaba yatırılır; mesajdaki linke güvenilmez.",
  },
  {
    id: 78,
    type: "sms",
    from: "+90 5** *** ** 20",
    contactName: "Bilinmeyen numara",
    time: "21:17",
    body: [
      { text: "SiteYonetim: 4 aylık aidat borcunuz nedeniyle yarın icra başlatılacak." },
      { text: "890 TL’yi bu akşam yatırmezsanız kapınıza tebligat çıkar.", flag: "acil" },
      { text: "Ödemeyi şu IBAN’a yapın: TR** **** **** **** **** **78", flag: "veri" },
    ],
    isPhishing: true,
    flags: [
      {
        id: "acil",
        title: "Yarın icra çıkar baskısı",
        detail: "Aidat borcu için aynı gün icra ve tebligat korkusu, düşünmeden ödeme yaptırmak için kurulur.",
      },
      {
        id: "numara",
        title: "Tanınmayan gönderen",
        detail: "Site yönetimi aidatı rastgele bir cep numarasından tahsil etmez. Yöneticiyle bildiğin hesaptan konuşulur.",
      },
      {
        id: "veri",
        title: "Bağlantı yok ama tuzak var",
        detail: "Oltalama her zaman bir link taşımaz. IBAN, kod veya arama isteği de bilgi kaptırmak için kullanılır.",
      },
    ],
    explanation: "Bu bir oltalama SMS’i. Site aidatı, yönetimle doğruladığın resmi hesaba yatırılır; mesajdaki IBAN’a veya icra tehdidine güvenilmez.",
  },
  {
    id: 79,
    type: "sms",
    from: "+90 5** *** ** 18",
    contactName: "Bilinmeyen numara",
    time: "18:02",
    body: [
      { text: "Binanızın Wi-Fi şifresi değişti. " },
      { text: "Yeniden bağlanmazsanız internetiniz bu akşam kesilecek: ", flag: "wifi" },
      { text: "http://wifi-baglan.net/giris", flag: "baglanti", href: "http://wifi-baglan.net/giris" },
    ],
    isPhishing: true,
    flags: [
      {
        id: "wifi",
        title: "Sahte ağ girişi",
        detail: "Wi-Fi şifresi değiştiyse bu, ev sahibinden veya evdeki cihazdan öğrenilir. Rastgele bir bağlantıya şifre yazılmaz.",
      },
      {
        id: "baglanti",
        title: "Kimlik avı sayfası",
        detail: "wifi-baglan.net evinin internetini yöneten resmi bir adres değildir; e-posta veya hesap şifresi isteyebilir.",
      },
      {
        id: "numara",
        title: "Bilinmeyen gönderen",
        detail: "Bina yönetimi böyle bir işlemi tanımadığın bir linkle yapmaz.",
      },
    ],
    explanation: "Bu bir oltalama SMS’i. Wi-Fi veya hesap giriş bilgisi, tanımadığın bir “yeniden bağlan” sayfasına yazılmaz.",
  },
  {
    id: 80,
    type: "sms",
    from: "+90 5** *** ** 42",
    contactName: "Bilinmeyen numara",
    time: "13:08",
    body: [
      { text: "EvSahibi Portalı: kira kontratınızın imzası eksik. " },
      { text: "Yarına kadar onaylamazsanız tahliye süreci başlar. ", flag: "acil" },
      { text: "http://kontrat-imza.net/onay", flag: "baglanti", href: "http://kontrat-imza.net/onay" },
    ],
    isPhishing: true,
    flags: [
      {
        id: "acil",
        title: "Tahliye korkutması",
        detail: "Yarına kadar imza atılmazsa tahliye başlar demek, panikle kişisel veri vermen için kurulur.",
      },
      {
        id: "baglanti",
        title: "Sahte kontrat sayfası",
        detail: "kontrat-imza.net resmi bir e-imza veya tapu alanı değildir.",
      },
      {
        id: "numara",
        title: "Ev sahibinin kayıtlı numarası değil",
        detail: "Kira işi ev sahibiyle bildiğin kanaldan konuşulur, tanımadığın bir portala kimlik yüklenmez.",
      },
    ],
    explanation: "Bu bir oltalama SMS’i. Kira kontratı, ev sahibiyle doğruladığın resmi yoldan imzalanır; mesajdaki linke belgen yüklenmez.",
  },
  {
    id: 91,
    type: "sms",
    from: "YolArkadas",
    contactName: "YolArkadaş",
    time: "18:41",
    body: [
      { text: "Rezervasyonun onaylandı. Şoför Ali, plaka 34 YL 218, tahmini varış 7 dakika. Ücret uygulamadaki kayıtlı kartından tahsil edilecek. Ek bir ödeme linki yoktur." },
    ],
    isPhishing: false,
    flags: [],
    trustSignals: [
      {
        id: "gonderen",
        title: "Uygulamanın kısa adı",
        detail: "YolArkadaş, kullandığın uygulamanın kayıtlı kısa adıdır.",
      },
      {
        id: "linkyok",
        title: "Ödeme linki yok",
        detail: "Kart veya IBAN doğrulatan bir sayfa yok; ücret kayıtlı karttan alınacağı belirtiliyor.",
      },
    ],
    explanation: "Bu güvenli bir yolculuk bildirimidir. Şoför ve plaka bilgisi, uygulamadaki rezervasyonla uyumlu olmalıdır.",
  },
  {
    id: 92,
    type: "sms",
    from: "AdaEczane",
    contactName: "Ada Eczane",
    time: "16:55",
    body: [
      { text: "Ada Eczane: 14:20’de teslim ettiğiniz reçeteniz hazır. İlacınızı mesai saatinde eczaneden teslim alabilirsiniz. Bu ileti ödeme veya kurye linki içermez." },
    ],
    isPhishing: false,
    flags: [],
    trustSignals: [
      {
        id: "gonderen",
        title: "Eczanenin kısa adı",
        detail: "AdaEczane, teslim ettiğin reçetenin eczanesine ait kısa addır.",
      },
      {
        id: "linkyok",
        title: "Kurye ücreti yok",
        detail: "İlacı evine getirmek için kart isteyen bir bağlantı bulunmuyor.",
      },
    ],
    explanation: "Bu güvenli bir eczane bildirimidir. İlaç, eczaneden teslim alınır; mesaj senden ödeme istemez.",
  },
  {
    id: 93,
    type: "sms",
    from: "KorfezSpor",
    contactName: "Körfez Spor",
    time: "12:03",
    body: [
      { text: "Körfez Spor: salı 19:00 antrenmanı salon 2’de yapılacaktır. Bu ileti bir ödeme veya kayıt yenileme linki içermez." },
    ],
    isPhishing: false,
    flags: [],
    trustSignals: [
      {
        id: "gonderen",
        title: "Kulübün kısa adı",
        detail: "KorfezSpor, üye olduğun salonun kayıtlı kısa adıdır.",
      },
      {
        id: "linkyok",
        title: "Aidat veya üyelik linki yok",
        detail: "Sadece antrenman saati bildiriliyor; kart veya aidat istenmiyor.",
      },
    ],
    explanation: "Bu güvenli bir antrenman duyurusudur. Aidat söz konusuysa resmi kulüp kanalından, ayrı konuşulur.",
  },
  {
    id: 94,
    type: "sms",
    from: "Otoparkim",
    contactName: "Otoparkım",
    time: "09:18",
    body: [
      { text: "Otoparkım: aylık aboneliğiniz 12 Mayıs’ta yenilenecek ve kayıtlı kartınızdan tahsil edilecektir. İptal için uygulamadaki hesap ayarlarını kullanabilirsiniz. Bu ileti yeni bir kart formu içermez." },
    ],
    isPhishing: false,
    flags: [],
    trustSignals: [
      {
        id: "gonderen",
        title: "Uygulamanın kısa adı",
        detail: "Otoparkim, abone olduğun otopark uygulamasının kayıtlı adıdır.",
      },
      {
        id: "linkyok",
        title: "Yeni kart sayfası yok",
        detail: "Ceza veya ek ücret linki yok; yenileme kayıtlı karttan yapılacağı söyleniyor.",
      },
    ],
    explanation: "Bu güvenli bir abonelik hatırlatmasıdır. İptal, uygulamadaki hesap ayarlarından yapılır.",
  },
  {
    id: 95,
    type: "sms",
    from: "Gokyuzu",
    contactName: "Gökyüzü Havayolları",
    time: "07:40",
    body: [
      { text: "Gökyüzü GY418: uçağınız 14:10’da B kapısından hareket edecektir. Biniş kartınız uygulamadaki rezervasyonda veya " },
      { text: "gokyuzuair.com", trust: "alan", tip: "Resmi veya bilinen alan adı", href: "https://gokyuzuair.com" },
      { text: " üzerinden açılır. Bu ileti ek ücret istemez." },
    ],
    isPhishing: false,
    flags: [],
    trustSignals: [
      {
        id: "alan",
        title: "Resmi alan adı",
        detail: "Adres, kurumun bilinen uzantısıdır. Yine de tıklamadan önce doğru yeri kontrol etmek iyidir.",
      },
      {
        id: "gonderen",
        title: "Havayolunun kısa adı",
        detail: "Gokyuzu, rezervasyon yaptığın şirketin kayıtlı kısa adıdır.",
      },
      {
        id: "linkyok",
        title: "Ek ücret yok",
        detail: "“Biniş için hemen öde” diye bir tuzak sayfa yok.",
      },
    ],
    explanation: "Bu güvenli bir uçuş bildirimidir. Biniş kartı, havayolunun resmi uygulamasındaki rezervasyondan açılır.",
  },
  {
    id: 96,
    type: "sms",
    from: "MarmaraBank",
    contactName: "Marmara Bank",
    time: "19:12",
    body: [
      { text: "Marmara Bank: kartınızla 19:11’de 200 TL nakit çekim yapıldı. İşlem size ait değilse uygulamadan kartınızı durdurun veya 0850 *** ** 11’i arayın. Bu ileti bir doğrulama linki içermez." },
    ],
    isPhishing: false,
    flags: [],
    trustSignals: [
      {
        id: "gonderen",
        title: "Bankanın kısa adı",
        detail: "MarmaraBank, hesabının bulunduğu bankanın kayıtlı kısa adıdır.",
      },
      {
        id: "linkyok",
        title: "Doğrulama sayfası yok",
        detail: "Şüphe durumunda resmi uygulama veya bilinen müşteri hattı öneriliyor; tıklanacak bir adres yok.",
      },
    ],
    explanation: "Bu güvenli bir işlem bildirimidir. Tanımadığın bir çekim varsa resmi uygulamadan kart durdurulur, mesajdaki bir linke girilmez.",
  },
  {
    id: 97,
    type: "sms",
    from: "YildizEge",
    contactName: "Yıldız Ege Üniversitesi",
    time: "16:20",
    body: [
      { text: "Yıldız Ege: 8 Mayıs ara sınav notlarınız öğrenci bilgi sistemine işlenmiştir. Sonuçları " },
      { text: "obs.yildizege.edu.tr", trust: "alan", tip: "Resmi veya bilinen alan adı", href: "https://obs.yildizege.edu.tr" },
      { text: " adresinden, kendi şifrenizle görebilirsiniz. Bu ileti yeni bir şifre istemez." },
    ],
    isPhishing: false,
    flags: [],
    trustSignals: [
      {
        id: "alan",
        title: "Resmi alan adı",
        detail: "Adres, kurumun bilinen uzantısıdır. Yine de tıklamadan önce doğru yeri kontrol etmek iyidir.",
      },
      {
        id: "gonderen",
        title: "Üniversitenin kısa adı",
        detail: "YildizEge, okuduğun üniversitenin kayıtlı kısa adıdır.",
      },
      {
        id: "adres",
        title: "Bilinen OBS adresi",
        detail: "obs.yildizege.edu.tr resmi öğrenci sistemidir. Mesaj seni yeni bir sayfaya zorla götürmüyor.",
      },
    ],
    explanation: "Bu güvenli bir not bildirimidir. Notlar, bildiğin öğrenci sisteminden kendi şifrenle bakılır.",
  },
  {
    id: 98,
    type: "sms",
    from: "TuzluKafe",
    contactName: "Tuzlu Kafe",
    time: "11:47",
    body: [
      { text: "Tuzlu Kafe: 11:30’daki rezervasyonunuz onaylandı. Masa 2 kişilik, 45 dakika tutulacaktır. Bu ileti bir ön ödeme veya kart doğrulama linki içermez." },
    ],
    isPhishing: false,
    flags: [],
    trustSignals: [
      {
        id: "gonderen",
        title: "Kafenin kısa adı",
        detail: "TuzluKafe, rezervasyon yaptığın işletmenin kayıtlı kısa adıdır.",
      },
      {
        id: "linkyok",
        title: "Ön ödeme yok",
        detail: "Masayı tutmak için kart bilgisi isteyen bir sayfa yok.",
      },
    ],
    explanation: "Bu güvenli bir rezervasyon onayıdır. Masa için mesajdaki bir linke ödeme yapılmaz.",
  },
  {
    id: 99,
    type: "sms",
    from: "MaviIsik",
    contactName: "Mavi Işık Elektrik",
    time: "20:05",
    body: [
      { text: "Mavi Işık: 1842 numaralı kesinti şikayetiniz alındı. Ekip bölgenize yönlendirildi. Bu kayıt için bir ödeme veya ek başvuru gerekmez." },
    ],
    isPhishing: false,
    flags: [],
    trustSignals: [
      {
        id: "gonderen",
        title: "Dağıtımın kısa adı",
        detail: "MaviIsik, bölgendeki elektrik dağıtımının kayıtlı kısa adıdır.",
      },
      {
        id: "odeme-yok",
        title: "Şikayet ücreti yok",
        detail: "Arıza kaydı bildiriliyor; “hemen öde” veya kart doğrulama linki yok.",
      },
    ],
    explanation: "Bu güvenli bir arıza kayıt bildirimidir. Şikayet için senden ek bir işlem veya ödeme istenmez.",
  },
  {
    id: 100,
    type: "sms",
    from: "YesilovaServis",
    contactName: "Yeşilova İdari İşler",
    time: "17:33",
    body: [
      { text: "Yeşilova İdari İşler: yarın sabah servis kalkışı 07:40’a alındı. Durak yerleri aynıdır. Bu ileti bir giriş veya şifre linki içermez." },
    ],
    isPhishing: false,
    flags: [],
    trustSignals: [
      {
        id: "gonderen",
        title: "Şirketin kısa adı",
        detail: "YesilovaServis, çalıştığın şirketin servis duyurularında kullandığı kısa addır.",
      },
      {
        id: "linkyok",
        title: "Giriş sayfası yok",
        detail: "Yalnızca kalkış saati bildiriliyor; uzak bağlantı kodu veya yeni şifre istenmiyor.",
      },
    ],
    explanation: "Bu güvenli bir servis duyurusudur. Saat değişikliği bildirilir, senden bir şifre istenmez.",
  },
]

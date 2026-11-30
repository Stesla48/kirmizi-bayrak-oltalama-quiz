// SMS senaryoları. Hepsi eğitim için yazılmış hayalî örneklerdir.

export const smsQuestions = [
  {
    id: 2,
    type: "sms",
    from: "+90 5** *** ** 33",
    contactName: "Bilinmeyen numara",
    time: "14:22",
    body: [
      { text: "Nil Kargo: Paketiniz gümrükte bekliyor." },
      { text: "18,90 TL ödeme yapılmazsa iade edilecek.", flag: "acil" },
      { text: "Ücreti yatırmak için 0850 *** ** 12 numaralı hattı ara.", flag: "veri" },
    ],
    isPhishing: true,
    flags: [
      {
        id: "numara",
        title: "Bilinmeyen numara",
        detail: "Kargo firmaları genellikle kayıtlı kısa kod veya resmi kanallarından yazar. Rastgele bir cep numarası şüpheli.",
      },
      {
        id: "acil",
        title: "Küçük ücret, büyük acele",
        detail: "Düşük bir tutar ve “hemen öde, yoksa iade” baskısı, tıklatma için sık kullanılan bir oyundur.",
      },
      {
        id: "veri",
        title: "Bağlantı yok ama tuzak var",
        detail: "Oltalama her zaman bir link taşımaz. IBAN, kod veya arama isteği de bilgi kaptırmak için kullanılır.",
      },
    ],
    explanation: "Bu bir oltalama SMS’i. Beklenmedik bir kargo mesajındaki istenmeyen kargo ücreti için arama veya ödeme yapmak kart bilgilerini kaptırabilir.",
  },
  {
    id: 3,
    type: "sms",
    from: "MesajPlus",
    contactName: "MesajPlus",
    time: "18:05",
    body: [
      { text: "MesajPlus kodunuz: 847 291. Bu kodu kimseyle paylaşmayın." },
    ],
    isPhishing: false,
    flags: [],
    trustSignals: [
      {
        id: "kod",
        title: "Sadece doğrulama kodu",
        detail: "Mesajda bir bağlantı yok, bir ödeme istenmiyor. Uygulamanın gönderdiği tipik bir kod mesajı.",
      },
      {
        id: "paylasma",
        title: "Kodu paylaşmama uyarısı",
        detail: "Resmî kod mesajları bu kodu kimseyle paylaşmamanı söyler. Biri senden bu kodu isterse vermemelisin.",
      },
    ],
    explanation: "Bu güvenli bir doğrulama mesajı. Tuzak, kodu senden isteyen kişide olur; mesajın kendisi bir link veya bilgi avı içermiyor.",
  },
  {
    id: 7,
    type: "sms",
    from: "MARMARABK",
    contactName: "MARMARABK",
    time: "10:17",
    body: [
      { text: "Hesabınızdan 150,00 TL POS harcaması yapıldı. Size ait değilse 0850 *** ** 00 numaralı müşteri hattını arayın." },
    ],
    isPhishing: false,
    flags: [],
    trustSignals: [
      {
        id: "kisakod",
        title: "Kayıtlı kısa ad",
        detail: "Mesaj bir cep numarasından değil, bankanın kısa koduna benzer bir gönderen adıyla gelmiş.",
      },
      {
        id: "linkyok",
        title: "Bağlantı yok",
        detail: "Tıklanacak bir link veya “buradan iptal et” düğmesi yok. Şüphen varsa mesajdaki değil, rehbere kayıtlı resmi numarayı ararsın.",
      },
    ],
    explanation: "Bu tipik ve güvenli bir banka bilgilendirme SMS’i. Asıl kural: mesajda link olmasa da, aranacak numarayı mesajdan değil resmi kaynaktan kontrol etmek.",
  },
  {
    id: 8,
    type: "sms",
    from: "+90 5** *** ** 08",
    contactName: "Bilinmeyen numara",
    time: "19:41",
    body: [
      { text: "Tebrikler! Kampanyamızda" },
      { text: "50.000 TL kazandınız.", flag: "odul" },
      { text: "Ödülü almak için IBAN ve T.C. kimlik doğrulaması yapın:" },
      { text: "Ödülü almak için IBAN ve T.C. kimlik numaranı bu mesaja yanıt olarak yaz.", flag: "veri" },
    ],
    isPhishing: true,
    flags: [
      {
        id: "odul",
        title: "Beklenmedik büyük ödül",
        detail: "Katılmadığın bir çekilişten büyük para gelmesi klasik bir yem. Gerçek kurumlar IBAN ve TC kimliği SMS linkinden toplamaz.",
      },
      {
        id: "numara",
        title: "Tanınmayan gönderen",
        detail: "Ödül verdiğini söyleyen bir kurum resmi kanalını kullanır, rastgele bir cep numarasından yazmaz.",
      },
      {
        id: "veri",
        title: "Bağlantı yok ama tuzak var",
        detail: "Oltalama her zaman bir link taşımaz. IBAN, kod veya arama isteği de bilgi kaptırmak için kullanılır.",
      },
    ],
    explanation: "Bu bir oltalama SMS’i. Katılmadığın bir çekilişin ödülü için kimlik veya IBAN paylaşılmaz.",
  },
  {
    id: 10,
    type: "sms",
    from: "NILKARGO",
    contactName: "NILKARGO",
    time: "13:08",
    body: [
      { text: "Nil Kargo: NK482193 numaralı paketiniz dağıtıma çıktı. Takip için resmi uygulamamızı veya " },
      { text: "nilkargo.com.tr", trust: "alan", tip: "Resmi veya bilinen alan adı", href: "https://nilkargo.com.tr" },
      { text: " adresini kullanın. Bu mesajda ödeme linki yoktur." },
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
        id: "kisakod",
        title: "Kayıtlı kısa ad",
        detail: "Mesaj rastgele bir cep numarasından değil, firmanın kısa koduna benzer bir gönderen adıyla gelmiş.",
      },
      {
        id: "linkyok",
        title: "Ödeme bağlantısı yok",
        detail: "Tıklayıp ücret yatırman istenmiyor. Takip için resmi uygulamaya veya bilinen internet adresine yönlendiriliyor.",
      },
    ],
    explanation: "Bu güvenli bir kargo bilgilendirme SMS’i. Sahte gümrük ödemesinin tersine burada link ve acil ücret yok; takip resmi kanaldan yapılır.",
  },
  {
    id: 25,
    type: "sms",
    from: "MesajPlus Destek",
    contactName: "MesajPlus Destek",
    time: "21:04",
    body: [
      { text: "Hesabınızda şüpheli giriş var." },
      { text: "Gelen doğrulama kodunu bu numaraya hemen iletin, yoksa hesabınız kapanır.", flag: "kod" },
      { text: "Yardım:" },
      { text: "Kodu bu numaraya hemen yanıt olarak gönder, yoksa hesabın kapanır.", flag: "veri" },
    ],
    isPhishing: true,
    flags: [
      {
        id: "kod",
        title: "Kodun senden istenmesi",
        detail: "Resmi uygulamalar doğrulama kodunu senden geri istemez. Kodu yazdığın kişi hesabına girer.",
      },
      {
        id: "gonderen",
        title: "Taklit destek adı",
        detail: "“MesajPlus Destek” gibi bir ad, resmi kısa kodun taklidi olabilir.",
      },
      {
        id: "veri",
        title: "Bağlantı yok ama tuzak var",
        detail: "Oltalama her zaman bir link taşımaz. IBAN, kod veya arama isteği de bilgi kaptırmak için kullanılır.",
      },
    ],
    explanation: "Bu bir oltalama SMS’i. Doğrulama kodunu kimseyle, “destek hattı” diye yazan birine de paylaşmazsın.",
  },
  {
    id: 26,
    type: "sms",
    from: "+90 5** *** ** 09",
    contactName: "Bilinmeyen numara",
    time: "16:45",
    body: [
      { text: "Yatırımınız onaylandı. " },
      { text: "24 saatte 3 kat kazanç için cüzdan şifrenizi girin: ", flag: "kazanc" },
      { text: "http://hizli-kazanc-tr.net/cuzdan", flag: "baglanti", href: "http://hizli-kazanc-tr.net/cuzdan" },
    ],
    isPhishing: true,
    flags: [
      {
        id: "kazanc",
        title: "Abartılı kazanç vaadi",
        detail: "24 saatte 3 kat kazanç ve cüzdan şifresi isteği, klasik yatırım dolandırıcılığıdır.",
      },
      {
        id: "numara",
        title: "Tanınmayan numara",
        detail: "Yatırım platformları rastgele bir cep numarasından şifre istemez.",
      },
      {
        id: "baglanti",
        title: "Cüzdan tuzağı",
        detail: "Link, dijital cüzdan erişimini ele geçirmek için kurulmuş olabilir.",
      },
    ],
    explanation: "Bu bir oltalama SMS’i. Hızlı kazanç vaadiyle şifre isteyen mesajlara itibar edilmez.",
  },
  {
    id: 27,
    type: "sms",
    from: "+90 5** *** ** 15",
    contactName: "Bilinmeyen numara",
    time: "11:28",
    body: [
      { text: "Otoparkım: Aracınıza ceza yazıldı. " },
      { text: "2 saat içinde ödemezseniz tutar 4 katına çıkar. ", flag: "acil" },
      { text: "http://otopark-ceza.net/ode", flag: "baglanti", href: "http://otopark-ceza.net/ode" },
    ],
    isPhishing: true,
    flags: [
      {
        id: "acil",
        title: "Katlanacak ceza baskısı",
        detail: "2 saatte 4 katına çıkacak cezalar, panikle tıklaman için yazılır.",
      },
      {
        id: "numara",
        title: "Resmi olmayan gönderen",
        detail: "Cep numarasından gelen otopark cezası şüphelidir.",
      },
      {
        id: "baglanti",
        title: "Sahte ceza sayfası",
        detail: "Ödeme, belediyenin veya otoparkın resmi kanalından kontrol edilir.",
      },
    ],
    explanation: "Bu bir oltalama SMS’i. Park cezası, tanımadığın bir linkten ödenmez.",
  },
  {
    id: 28,
    type: "sms",
    from: "DenizTel",
    contactName: "DenizTel",
    time: "15:02",
    body: [
      { text: "Hattınız yarın kapatılacak." },
      { text: "Kimliğinizi doğrulamazsanız numaranız başka aboneye devredilir.", flag: "acil" },
      { text: "Hemen 0850 *** ** 28 numarayı ara ve hattını doğrula.", flag: "veri" },
    ],
    isPhishing: true,
    flags: [
      {
        id: "acil",
        title: "Hattın kapanacağı tehdidi",
        detail: "Numaranın başkasına devredileceği korkusu, kimlik bilgisi çalmak için kullanılır.",
      },
      {
        id: "veri",
        title: "Bağlantı yok ama tuzak var",
        detail: "Oltalama her zaman bir link taşımaz. IBAN, kod veya arama isteği de bilgi kaptırmak için kullanılır.",
      },
      {
        id: "gonderen",
        title: "İsim taklidi",
        detail: "Gönderen adı tanıdık olsa bile asıl kontrol, linkin resmi site olup olmadığıdır.",
      },
    ],
    explanation: "Bu bir oltalama SMS’i. Hat işlemleri resmi operatör uygulamasından veya kayıtlı müşteri hizmetlerinden yapılır.",
  },
  {
    id: 29,
    type: "sms",
    from: "+90 5** *** ** 02",
    contactName: "Bilinmeyen numara",
    time: "18:36",
    body: [
      { text: "Nil Kargo: Teslimat basarisiz. " },
      { text: "Adresinizi güncellemezseniz paket iade edilir. ", flag: "acil" },
      { text: "http://nilkargo-adres.net/guncelle", flag: "baglanti", href: "http://nilkargo-adres.net/guncelle" },
    ],
    isPhishing: true,
    flags: [
      {
        id: "acil",
        title: "İade edilecek paket",
        detail: "“Hemen adres güncelle” baskısı, sahte bir forma kişisel veri yazdırmak içindir.",
      },
      {
        id: "numara",
        title: "Kısa kod değil",
        detail: "Resmi kargo bildirimleri genelde kayıtlı kısa addan gelir, rastgele cep numarasından değil.",
      },
      {
        id: "baglanti",
        title: "Sahte adres formu",
        detail: "nilkargo-adres.net resmi site değildir. Takip resmi uygulamadan yapılır.",
      },
    ],
    explanation: "Bu bir oltalama SMS’i. Teslim edilemeyen paket, resmi kargo uygulamasından takip edilir.",
  },
  {
    id: 30,
    type: "sms",
    from: "+90 5** *** ** 21",
    contactName: "Bilinmeyen numara",
    time: "09:19",
    body: [
      { text: "SIM değişikliği talebiniz var." },
      { text: "Siz değilseniz bu mesaja EVET yazın, yoksa hattınız başka karta taşınır.", flag: "sim" },
    ],
    isPhishing: true,
    flags: [
      {
        id: "sim",
        title: "SIM taşıma korkusu",
        detail: "Hattın başka karta alınacağı tehdidi, dolandırıcıların numaranı ele geçirmek için kullandığı bir yöntemdir.",
      },
      {
        id: "numara",
        title: "Bilinmeyen gönderen",
        detail: "Operatörler SIM işlemini rastgele bir cep numarasındaki linkle onaylatmaz.",
      },
      {
        id: "veri",
        title: "Bağlantı yok ama tuzak var",
        detail: "Oltalama her zaman bir link taşımaz. IBAN, kod veya arama isteği de bilgi kaptırmak için kullanılır.",
      },
    ],
    explanation: "Bu bir oltalama SMS’i. SIM değişikliği şüphesinde resmi operatör hattı aranır, mesajdaki komuta veya arama isteğine uyulmaz.",
  },
  {
    id: 31,
    type: "sms",
    from: "ElmaMagaza",
    contactName: "ElmaMagaza",
    time: "12:47",
    body: [
      { text: "Elma Mağaza: " },
      { text: "399 TL’lik yıllık üyeliğiniz yenilendi. İptal için 15 dakika içinde tıklayın: ", flag: "acil" },
      { text: "http://elma-magaza-iptal.net", flag: "baglanti", href: "http://elma-magaza-iptal.net" },
    ],
    isPhishing: true,
    flags: [
      {
        id: "acil",
        title: "Sahte yenileme ve iptal süresi",
        detail: "Haberin olmadan çekilen üyelik ve “15 dakikan var” baskısı, giriş bilgilerini çalmak için kurulur.",
      },
      {
        id: "baglanti",
        title: "Sahte iptal sayfası",
        detail: "elma-magaza-iptal.net resmi mağaza adresi değildir.",
      },
      {
        id: "gonderen",
        title: "Taklit gönderen adı",
        detail: "Tanıdık bir isim tek başına yeterli değildir; bağlantıya bakmak gerekir.",
      },
    ],
    explanation: "Bu bir oltalama SMS’i. Beklenmedik bir üyelik yenilemesi resmi uygulama üzerinden kontrol edilir.",
  },
  {
    id: 32,
    type: "sms",
    from: "+90 5** *** ** 66",
    contactName: "Bilinmeyen numara",
    time: "20:11",
    body: [
      { text: "Abi ben omer, telefonum dustu." },
      { text: "Kargonun ücretini senin yerinle ödeyemem, 870 TL’yi hemen atar mısın?", flag: "istek" },
      { text: "Parayı şu IBAN’a gönder: TR** **** **** **** **** **32", flag: "veri" },
    ],
    isPhishing: true,
    flags: [
      {
        id: "istek",
        title: "Tanıdık numaradan para isteği",
        detail: "Telefonu düşen bir yakının yeni numaradan para istemesi klasik bir oyundur. Başka bir kanaldan arayıp sorulur.",
      },
      {
        id: "veri",
        title: "Bağlantı yok ama tuzak var",
        detail: "Oltalama her zaman bir link taşımaz. IBAN, kod veya arama isteği de bilgi kaptırmak için kullanılır.",
      },
      {
        id: "numara",
        title: "Kayıtlı olmayan numara",
        detail: "Rehberindeki kişinin gerçek numarasından gelmiyor.",
      },
    ],
    explanation: "Bu bir oltalama SMS’i. “Ben oyum, paramı gönder” mesajlarını mutlaka başka bir yoldan doğrula.",
  },
  {
    id: 33,
    type: "sms",
    from: "+90 5** *** ** 73",
    contactName: "Bilinmeyen numara",
    time: "08:40",
    body: [
      { text: "Maaş avansın onaylandı." },
      { text: "Paranın yatması için 2 saat içinde kimlik doğrula:", flag: "acil" },
      { text: "Paranın yatması için T.C. kimlik numaranı bu mesaja 2 saat içinde yanıtla.", flag: "veri" },
    ],
    isPhishing: true,
    flags: [
      {
        id: "acil",
        title: "Beklenmedik avans",
        detail: "Başvurmadığın bir maaş avansı ve kısa süre, kimlik bilgisi koparmak içindir.",
      },
      {
        id: "numara",
        title: "Kurumsal olmayan gönderen",
        detail: "İnsan kaynakları veya banka, avansı rastgele bir cep numarasından onaylatmaz.",
      },
      {
        id: "veri",
        title: "Bağlantı yok ama tuzak var",
        detail: "Oltalama her zaman bir link taşımaz. IBAN, kod veya arama isteği de bilgi kaptırmak için kullanılır.",
      },
    ],
    explanation: "Bu bir oltalama SMS’i. Maaş avansı, çalıştığın kurumun resmi kanalından yürür.",
  },
  {
    id: 34,
    type: "sms",
    from: "+90 5** *** ** 80",
    contactName: "Bilinmeyen numara",
    time: "13:52",
    body: [
      { text: "Kurye kapıda, ödeme alınmadı." },
      { text: "Teslim için kartının son 4 hanesini bu mesaja yanıtla, aksi halde paket geri dönecek.", flag: "acil" },
    ],
    isPhishing: true,
    flags: [
      {
        id: "acil",
        title: "Kapıdaki kurye baskısı",
        detail: "“Şu an kapıda, hemen kartını gir” demek, düşünmene fırsat vermemek içindir.",
      },
      {
        id: "veri",
        title: "Bağlantı yok ama tuzak var",
        detail: "Oltalama her zaman bir link taşımaz. IBAN, kod veya arama isteği de bilgi kaptırmak için kullanılır.",
      },
      {
        id: "numara",
        title: "Bilinmeyen numara",
        detail: "Kargo firmasının kısa kodu yerine rastgele bir numara kullanılmış.",
      },
    ],
    explanation: "Bu bir oltalama SMS’i. Kapıdaki teslimat için kart bilgisi bir SMS yanıtına yazılmaz.",
  },
  {
    id: 44,
    type: "sms",
    from: "MARMARABK",
    contactName: "MARMARABK",
    time: "09:06",
    body: [
      { text: "Marmara Bank giriş kodunuz: 609 441. Bu kodu kimseyle paylaşmayın. Banka bu kodu sizden asla istemez." },
    ],
    isPhishing: false,
    flags: [],
    trustSignals: [
      {
        id: "kod",
        title: "Giriş kodu, link yok",
        detail: "Mesajda tıklanacak bir adres yok; yalnızca kısa süreli bir kod var.",
      },
      {
        id: "uyari",
        title: "Bankanın uyarı cümlesi",
        detail: "Kodun kimseyle paylaşılmaması gerektiği açıkça yazıyor. Biri bu kodu isterse vermemelisin.",
      },
    ],
    explanation: "Bu güvenli bir banka doğrulama SMS’i. Tehlike, kodu senden isteyen kişidedir.",
  },
  {
    id: 45,
    type: "sms",
    from: "LaleKlinik",
    contactName: "LaleKlinik",
    time: "17:20",
    body: [
      { text: "Lale Klinik: Yarın saat 11:30 diş muayene randevunuz vardır. Değişiklik için 0212 *** ** 10’u arayabilirsiniz. Bu mesajda ödeme linki yoktur." },
    ],
    isPhishing: false,
    flags: [],
    trustSignals: [
      {
        id: "randevu",
        title: "Sadece hatırlatma",
        detail: "Randevu saati bildiriliyor; kart veya acil ödeme istenmiyor.",
      },
      {
        id: "linkyok",
        title: "Link yok",
        detail: "Tıklanacak bir adres yok. Değişiklik için sabit bir telefon numarası verilmiş.",
      },
    ],
    explanation: "Bu güvenli bir randevu hatırlatması.",
  },
  {
    id: 46,
    type: "sms",
    from: "NILKARGO",
    contactName: "NILKARGO",
    time: "16:02",
    body: [
      { text: "Nil Kargo: NK482193 numaralı paketiniz 15 dakika içinde teslim edilecek. Kapı şifresi 4821. Bu mesajda ödeme veya kart isteği yoktur." },
    ],
    isPhishing: false,
    flags: [],
    trustSignals: [
      {
        id: "kisakod",
        title: "Resmi kısa ad",
        detail: "Gönderen NILKARGO, firmanın bildirimlerinde kullandığı kısa ada benziyor.",
      },
      {
        id: "odeme-yok",
        title: "Kart veya link yok",
        detail: "Kapıdaki teslimat için senden kart doğrulaman istenmiyor; yalnızca tahmini varış ve kapı şifresi var.",
      },
    ],
    explanation: "Bu güvenli bir teslimat bildirimi. Kart bilgisi istenmediği sürece böyle mesajlar normaldir.",
  },
  {
    id: 47,
    type: "sms",
    from: "NILKARGO",
    contactName: "NILKARGO",
    time: "11:45",
    body: [
      { text: "Nil Kargo: Paketiniz teslim noktasında. Randevu ve takip için resmi uygulamamızı veya " },
      { text: "nilkargo.com.tr", trust: "alan", tip: "Resmi veya bilinen alan adı", href: "https://nilkargo.com.tr" },
      { text: "’yi kullanın. Ödenecek ek bir ücret yoktur." },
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
        id: "resmi",
        title: "Resmi kanala yönlendirme",
        detail: "Yeni ve garip bir kısa link yok; bildiğin resmi site veya uygulama hatırlatılıyor.",
      },
      {
        id: "ucretyok",
        title: "Ek ücret yok",
        detail: "Gümrük veya ceza adı altında bir ödeme linki bulunmuyor.",
      },
    ],
    explanation: "Bu güvenli bir şube teslim bildirimi.",
  },
  {
    id: 48,
    type: "sms",
    from: "MARMARABK",
    contactName: "MARMARABK",
    time: "08:15",
    body: [
      { text: "Marmara Bank: Nisan dönemi hesap özetiniz hazır. Görüntülemek için resmi mobil uygulamamızı veya " },
      { text: "marmarabank.com.tr", trust: "alan", tip: "Resmi veya bilinen alan adı", href: "https://marmarabank.com.tr" },
      { text: " adresini kullanın. Bu mesaj kart bilgisi istemez." },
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
        id: "kisakod",
        title: "Banka kısa adı",
        detail: "Mesaj MARMARABK kısa adından gelmiş.",
      },
      {
        id: "linkyok",
        title: "Özet linki yok",
        detail: "“Buradan görüntüle” diye şüpheli bir adres yok; uygulamaya kendin girmen söyleniyor.",
      },
    ],
    explanation: "Bu güvenli bir hesap özeti bildirimi.",
  },
  {
    id: 49,
    type: "sms",
    from: "DENIZTEL",
    contactName: "DENIZTEL",
    time: "10:50",
    body: [
      { text: "DenizTel: Nisan faturanız 89,40 TL. Detay için resmi uygulamamızı veya " },
      { text: "deniztel.com.tr", trust: "alan", tip: "Resmi veya bilinen alan adı", href: "https://deniztel.com.tr" },
      { text: " adresini kullanın, ya da 444 * *30’u arayın. Bu SMS kart bilgisi istemez." },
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
        id: "kisakod",
        title: "Operatör kısa adı",
        detail: "DENIZTEL, operatörün kısa koduna benzer bir gönderen.",
      },
      {
        id: "linkyok",
        title: "Fatura linki yok",
        detail: "Hattın kapanacağı tehdidi veya şüpheli bir ödeme adresi yok.",
      },
    ],
    explanation: "Bu güvenli bir fatura bildirim SMS’i.",
  },
  {
    id: 50,
    type: "sms",
    from: "YildizEge",
    contactName: "YildizEge",
    time: "07:55",
    body: [
      { text: "Yıldız Ege: Yarın saat 09:00’daki MAT101 dersi iptal edilmiştir. Duyurular öğrenci bilgi sisteminden takip edilebilir. Bu mesajda link yoktur." },
    ],
    isPhishing: false,
    flags: [],
    trustSignals: [
      {
        id: "duyuru",
        title: "Basit ders duyurusu",
        detail: "Yalnızca iptal bilgisi var; ödeme, şifre veya belge istenmiyor.",
      },
      {
        id: "linkyok",
        title: "Kısayol yok",
        detail: "Tıklanacak bir adres yok; bildiğin öğrenci sistemine bakman yeterli.",
      },
    ],
    explanation: "Bu güvenli bir okul duyurusu.",
  },
]

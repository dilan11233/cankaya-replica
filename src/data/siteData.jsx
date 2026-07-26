import {
  BookOpen,
  GraduationCap,
  Play,
  Newspaper,
  Library,
  Users,
  ShoppingBag,
  Images,
  Building2,
  Landmark,
  Microscope,
  MessageCircle,
  FileText
} from "lucide-react";

export const BASE = "https://www.cankaya.edu.tr/";
export const assetUrl = (path) => `/${path.replace(/^\//, "")}`;

export const slides = [
  { image: `${BASE}img/slider_tanitim_gun.png`, alt: "Tanıtım Günleri" },
  { image: `${BASE}img/slider_guzdonemi.jpg`, alt: "2026-2027 Güz Dönemi" },
  { image: `${BASE}img/slider_asya_universite.png`, alt: "THE Asya En İyi Üniversiteler" },
  { image: `${BASE}img/slider_kalitemiz_tescillendi.png`, alt: "Kalitemiz Tescillendi" },
  { image: assetUrl("sliders/izlemevedegerlendirmewebslider.jpg"), alt: "İzleme ve Değerlendirme" },
  { image: assetUrl("sliders/slider_akilli_sistem_tr.jpeg"), alt: "Akıllı Sistemler" },
  { image: assetUrl("sliders/slider_cansat_uydu.jpeg"), alt: "CanSat Uydu Yarışması" },
  { image: assetUrl("sliders/slider_sertifika.png"), alt: "Çankaya Üniversitesi Sertifika" },
  { image: assetUrl("sliders/slider_sitki_alp_kitap.webp"), alt: "Sıtkı Alp Kitabı" },
  { image: assetUrl("sliders/slider_yok_turuncu_bayrak.webp"), alt: "YÖK Turuncu Bayrak" },
];

export const navItems = [
  {
    title: "HAKKIMIZDA",
    icon: Landmark,
    intro: "Çankaya Üniversitesi'nin kurumsal yapısı, değerleri ve gelişim çizgisi.",
    groups: [{ title: "Üniversite Hakkında", links: ["Üniversite Yönetimi", "Tarihçe", "Genel Bilgiler", "Vizyon ve Misyon", "Mevzuat", "Dünya Sıralamaları", "Organizasyon Şeması"] }]
  },
  {
    title: "AKADEMİK BİRİMLER",
    icon: GraduationCap,
    intro: "Fakülteler, enstitüler, yüksekokullar ve akademik programlara hızlı erişim.",
    groups: [
      { title: "Fen-Edebiyat Fakültesi",
     links: [
      "Bilgisayar Bilimleri Bölümü",
      "İngiliz Dili ve Edebiyatı Bölümü",
      "Matematik Bölümü",
      "İngilizce Mütercim ve Tercümanlık Bölümü",
      "Psikoloji Bölümü",
    ],},
      { title: "İktisadi ve İdari Bilimler Fakültesi",
    links: [
      "Bankacılık ve Finans Bölümü",
      "Halkla İlişkiler ve Reklamcılık Bölümü",
      "İktisat Bölümü",
      "İşletme Bölümü",
      "Siyaset Bilimi ve Uluslararası İlişkiler Bölümü",
      "Uluslararası Ticaret ve Finansman Bölümü",
      "Yönetim Bilişim Sistemleri Bölümü",
    ],},
      {title: "Hukuk Fakültesi",
    links: ["Hukuk"],},
    {
    title: "Mimarlık Fakültesi",
    links: [
      "İç Mimarlık Bölümü",
      "Mimarlık Bölümü",
      "Şehir ve Bölge Planlama Bölümü",
    ],
  },
  {
    title: "Mühendislik Fakültesi",
    links: [
      "Bilgisayar Mühendisliği Bölümü",
      "Elektronik ve Haberleşme Mühendisliği Bölümü",
      "Elektrik-Elektronik Mühendisliği Bölümü",
      "Endüstri Mühendisliği Bölümü",
      "İnşaat Mühendisliği Bölümü",
      "Makine Mühendisliği Bölümü",
      "Malzeme Bilimi ve Mühendisliği Bölümü",
      "Mekatronik Mühendisliği Bölümü",
      "Yazılım Mühendisliği Bölümü",
    ],
  },
  {
    title: "Enstitü",
    links: ["Lisansüstü Eğitim Enstitüsü"],
  },
  {
    title: "Öğrenci Dekanlığı",
    links: [
      "Adalet Meslek Yüksekokulu",
      "Çankaya Meslek Yüksekokulu",
      "Ortak Dersler Bölümü",
      "Yabancı Diller Bölümü",
      "Akademik Takvim",
      "Akademik Yeterlilikler",
      "Bilgi Paketi",
      "Açılan Dersler",
      "Webonline",
      "Konferanslar",
    ],
  },
    ]
  },
    {
  title: "İDARİ BİRİMLER",
  icon: Building2,
  intro: "Öğrenciler, akademisyenler ve idari personel için hizmet veren birimler.",
  groups: [
    {
      title: "Daire Başkanlıkları",
      links: [
        "Bilgi İşlem Daire Başkanlığı",
        "Bütçe ve Mali İşler Daire Başkanlığı",
        "Öğrenci İşleri Daire Başkanlığı",
        "Personel Daire Başkanlığı",
        "Sağlık, Kültür ve Spor Daire Başkanlığı"
      ]
    },
    {
      title: "Müdürlükler",
      links: [
        "Bütçe ve Muhasebe Müdürlüğü",
        "Dış İlişkiler ve Erasmus Müdürlüğü",
        "Donatım Müdürlüğü",
        "Destek ve Güvenlik Hizmetleri Şube Müdürlüğü",
        "Kalite, Strateji ve Teknoloji Geliştirme Müdürlüğü",
        "Kariyer Planlama ve Mezun İlişkileri Müdürlüğü",
        "Kütüphane ve Dokümantasyon Şube Müdürlüğü",
        "Kız Öğrenci Yurt Müdürlüğü",
        "Erkek Öğrenci Yurt Müdürlüğü",
        "Özlük İşleri Müdürlüğü",
        "Sosyal ve Kültürel Etkinlikler Müdürlüğü",
        "Spor İşleri Müdürlüğü",
        "Tanıtım Müdürlüğü",
        "Yapı İşleri ve Teknik Şube Müdürlüğü"
      ]
    },
    {
      title: "Birimler",
      links: [
        "Bilimsel Araştırma Projeleri Koordinasyon Birimi",
        "Engelli Öğrenci Birimi",
        "Evrak-Arşiv Birimi",
        "Hukuk Müşavirliği",
        "Mevlana Ofisi Birimi",
        "Psikolojik Danışma ve Rehberlik Merkezi",
        "Sağlık Merkezi",
        "Servis Hizmetleri Birimi"
      ]
    }
  ]
},
  {
  title: "ARAŞTIRMA MERKEZLERİ",
  icon: Microscope,
  intro: "Disiplinler arası araştırma, uygulama ve toplumsal katkı merkezleri.",
  groups: [
    {
      title: "Araştırma Merkezleri",
      links: [
        "Atatürk İlkeleri ve İnkılap Tarihi Uygulama ve Araştırma Merkezi",
        "Akustik Uygulama ve Araştırma Merkezi",
        "Kadın Çalışmaları Uygulama ve Araştırma Merkezi"
      ]
    },
    {
      title: "",
      links: [
        "Kent, Bölge, Çevre Uygulama ve Araştırma Merkezi",
        "Sürekli Eğitim, Danışma, Araştırma ve Uygulama Merkezi",
        "Uzaktan Eğitim Uygulama ve Araştırma Merkezi"
      ]
    }
  ]
},
  {
    title: "İLETİŞİM",
    icon: MessageCircle,
    intro: "Kampüs adresleri, telefon bilgileri ve iletişim kanalları.",
    groups: [
      { title: "Genel İletişim", links: ["Merkez Kampüs", "Balgat Kampüs"] },
      { title: "Birimlerle İletişim", links: ["Akademik Birimler İletişim", "İdari Birimler İletişim", "Öğrenci İşleri İletişim", "Tanıtım Müdürlüğü İletişim", "Kurumsal İletişim"] },
      { title: "Elektronik İletişim", links: ["Sosyal Medya", "Bize Ulaşın"] }
    ]
  }
];

export const slugify = (value) =>
  value
    .toLocaleLowerCase("tr-TR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const pages = navItems.flatMap((item) => {
  const sectionPage = {
    slug: slugify(item.title),
    title: item.title,
    intro: item.intro,
    icon: item.icon,
    groups: item.groups,
    parent: item.title,
    type: "section"
  };

  const childPages = item.groups.flatMap((group) =>
    group.links.map((link) => ({
      slug: slugify(link),
      title: link,
      intro: `${group.title} kapsamında sunulan bilgiler ve ilgili bağlantılar.`,
      icon: FileText,
      groups: [{ title: group.title, links: group.links }],
      parent: item.title,
      type: "detail"
    }))
  );

  return [sectionPage, ...childPages];
});

export const pageMap = pages.reduce((acc, page) => {
  acc[page.slug] = page;
  return acc;
}, {});

export const findPage = (hash) => pageMap[hash.replace(/^#\//, "")];

export const cards = [
  {
    title: "DUYURULAR",
    image: assetUrl("cards/Duyuru_Kutu.png"),
    items: ["Devam eden öğrenciler için 2026-2027 Öğretim Yılı Güz yarıyılı kayıt yenileme tarihleri ve ücret bilgileri", "2025-2026 Yaz Öğretimi Ücret İade İşlemleri", "2026-2027 GNO ile Yatay Geçiş Kontenjanları, Başvuru Tarihleri ve Gerekli Bilgiler", "2026-2027 Akademik Yılı Yurt Dışından Öğrenci Kabulü Kontenjanları ve Gerekli Bilgiler"]
  },
  {
    title: "HABERLER",
    image: assetUrl("cards/haberler.png"),
    items: ["Çankaya Üniversitesi Tanıtım Günleri 20 Temmuz'da Başlıyor"]
  },
  {
    title: "ETKİNLİK TAKVİMİ",
    image: assetUrl("cards/Etkinlikler.png"),
    items: ["Tanıtım Günleri", "Tanıtım Günleri", "Tanıtım Günleri", "Tanıtım Günleri", "Nallıhan İğne Oyası Üreticisi Kadınların Satış ve Pazarlama Yetkinliklerinin Geliştirilmesi"]
  },
  {
    title: "TOPLUMSAL KATKI",
    image: assetUrl("cards/Toplumsal_Katki2.jpg"),
    items: ["Bilim Kafe", "Toplumsal Katkı"]
  }
];

export const quickLinks = [
  ["KAMPÜSTE YAŞAM", GraduationCap], ["ALBÜM ÇANKAYA", Images],
  ["VİDEO ÇANKAYA", Play], ["BASINDA BİZ", Newspaper],
  ["KÜTÜPHANE", Library], ["YAYINLAR", BookOpen],
  ["MEZUNLAR", Users], ["ÇANKAYA STORE", ShoppingBag]
];

export const pageDetails = {
  "universite-yonetimi": {
    links: [
      "Mütevelli Heyeti",
      "Mütevelli Heyeti Başkanının Mesajı",
      "Rektör",
      "Rektör Yardımcıları",
      "Genel Sekreter",
      "Senato Üyeleri",
      "Üniversite Yönetim Kurulu Üyeleri",
      "Akademik Yöneticiler",
      "İdari Yöneticiler",
      "İletişim"
    ]
  },
  "tarihce": {
    paragraphs: [
      "Çankaya Üniversitesi, adını, Ulu Önder’in ülke geleceğini kurduğu Çankaya’dan alarak, Sıtkı Alp Eğitim Vakfı tarafından, Yüksek Öğretim Kurumları Teşkilatı Hakkında 41 Sayılı Kanun Hükmünde Kararname’nin Değiştirilerek Kabulüne Dair Kanuna eklenen 09.07.1997 tarih ve 4282 Sayılı Kanunla eğitime başladı.",
      "Hayatını eğitime adayan ve bu doğrultuda Arı Dershanesi ile Arı Okullarını kuran, binlerce öğrenciyi Atatürk ilkeleri ve Cumhuriyet değerleri ışığı altında yetiştiren Sıtkı Alp, eğitim hamlesinin devamı olarak, gençlerin de aynı değerlere sahip bir üniversitede, bilimsel, sanatsal ve kültürel açıdan üst düzey eğitim alması hayaliyle yola çıkarak, Çankaya Üniversitesini Türk yükseköğrenimine kazandırdı.",
      "Dünya standartlarında kaliteli yükseköğretim hedefini esas alan Çankaya Üniversitesinin eğitim dili %100 İngilizcedir. (Adalet Meslek Yüksekokulu, Hukuk Fakültesi ve Halkla İlişkiler ve Reklamcılık Bölümlerinde Türkçe eğitim verilmektedir.)",
      "Çankaya Üniversitesi’nde bugün 5 fakülte, lisansüstü eğitim enstitüsü, 2 meslek yüksekokulu, 6 araştırma ve uygulama merkezi, Ortak Dersler Bölümü ve Yabancı Diller Bölümü bulunmaktadır.",
      "Üniversitenin iki yerleşkesi bulunmaktadır. Eskişehir Yolu 29. km’de yer alan Merkez Kampüs’te Fen-Edebiyat, Hukuk, İktisadi ve İdari Bilimler, Mimarlık ve Mühendislik Fakülteleri ile Adalet ve Çankaya Meslek Yüksekokulu eğitim vermektedir. 100. Yıl semtinde yer alan Balgat Kampüs’te ise lisansüstü eğitim gerçekleştirilmektedir."
    ]
  },
  "genel-bilgiler": {
    paragraphs: ["Çankaya Üniversitesi, Türkiye’nin kalbi Başkent’te, insan hakları bilincinin yükseltilerek ortak bir anlayışın oluşmasına katkı vereceği, uluslararasılaşmanın sağlanacağı, bilim ve teknolojinin üretilmesi ve kullanılmasında öncü; personeli, öğrencisi ve mezunu olmaktan gurur duyulan bir Üniversite olmayı sürdürmek vizyonuyla Sıtkı Alp Eğitim Vakfı (SAEV) tarafından 5 Kasım 1997 yılında eğitime başladı.Adını Türkiye Cumhuriyetinin kuruluş sürecinde önemli bir yere sahip Çankaya ilçesinden alan Üniversitemiz, binlerce öğrencisi ve mezunuyla Türk yükseköğreniminin lokomotif kurumları arasında yer almaktadır.Kurumların sağlam temeller üzerinde yükselmeleri, onların geleneklerine bağlı olmaları ile mümkündür. Gelenek, zaman, sabır ve bilinç ile oluşur. Kurulduğu 1997 yılından bu yana kendi geleneğini oluşturan Üniversitemiz, çağı yakalayan, zamanın gelişmelerine ayak uyduran, bilimin evrensel ilkelerine sadık kalarak faaliyetlerini sürdürmektedir.",
    "ÜNİVERSİTEMİZE NASIL YERLEŞEBİLİRSİNİZ?",
    "Üniversitemizi tercih eden adaylar, programlarımıza Öğrenci Seçme ve Yerleştirme Merkezi’nce yerleştirilir. Kayıtlar, her yıl ÖSYM tarafından belirlenen tarihler arasında Öğrenci İşleri Daire Başkanlığı tarafından yapılmaktadır.",
    "ÖĞRETİM DİLİ",

     "Çankaya Üniversitesinin öğretim dili %100 İngilizcedir. Adalet Meslek Yüksekokulu, Hukuk Fakültesi ile Halkla İlişkiler ve Reklamcılık Bölümü Türkçe eğitim vermektedir. Yabancı dil bilgisi yeterli olmayan öğrencilerimiz, bir yıl süreyle İngilizce Hazırlık Sınıfına devam etmektedir.",

    "AKADEMİK PROGRAMLAR",

     "Çankaya Üniversitesinde 21 bölüme sahip 5 fakülte, 26 yüksek lisans ve 9 doktora programına sahip 1 enstitü, 4 programa sahip 2 meslek yüksekokulu ve İngilizce eğitimini destekleyen Yabancı Diller Bölümü bulunmaktadır.",

      "AKADEMİK YIL" ,

      "Çankaya Üniversitesinde bir akademik yıl; güz (birinci yarıyıl) ve bahar (ikinci yarıyıl) yarıyılları ile yaz öğretiminden oluşmaktadır. Akademik yıl, final haftaları hariç 14 hafta sürmektedir. Dersler, dönemlik olarak düzenlenmektedir. Yoğunlaştırılmış bir süreç olan yaz öğretimi 7 hafta sürmektedir.",

"Hukuk Fakültesi lisans programında ise yıllık sistem uygulanmaktadır. Yıllık sistemde birinci ve ikinci dönem yoktur. Öğrenciler yılın ilk yarısının sonunda vize sınavına girmektedirler. İkinci yarıyıl sonunda ise final sınavları yapılmaktadır. Hukuk Fakültesi öğrencilerine yönelik geçemedikleri dersler için bütünleme sınavı yapılmaktadır.",

"YAZ ÖĞRENİMİ",

"Yaz öğrenimi, güz ve bahar yarıyılları dışında ve yaz aylarında yapılan bir eğitim olup, yaz öğrenimi eğitim süresi yedi haftadır. Bu eğitimin amacı, eğitimin verimliliğini artırmak, öğrencileri eğitim olanaklarından yaz aylarında da yararlandırmak, başarısız oldukları dersler için yeni bir olanak vermek ve başarılı öğrencilerin daha kısa sürede mezun olabilmelerini sağlamaktır. Yaz öğrenimi ücrete tabi olup, ders almak isteyen öğrencilerin, o yıl Mütevelli Heyetince ders kredisi başına belirlenen ücreti ödemeleri gerekmektedir. Yaz öğreniminde bir öğrenci toplam 12 krediyi aşmamak üzere en çok 3 ders alabilir.“Üniversitemiz programlarına ÖSYS ile burslu ve %50 indirimli yerleşen öğrencilere (Hazırlık Sınıfı hariç) tanımlı yaz öğrenimi bursu verilmekte olup, belirtilen burs yaz öğreniminde açılan derslerden en çok 2 tanesine burslu ve %50 indirimli olarak kayıt yaptırabilmeyi sağlamaktadır.",
 ,"YATAY VE DİKEY GEÇİŞLER",

"Yatay Geçiş Öğrenciler, “Yükseköğretim Kurumlarında Ön Lisans ve Lisans Düzeyindeki Programlar Arasında Geçiş, Çift Ana Dal, Yan Dal ile Kurumlararası Kredi Transferi Yapılması Esaslarına İlişkin Yönetmelik” ve “Çankaya Üniversitesi Ön Lisans ve Lisans Programları Yatay Geçiş Yönergesi” uyarınca yatay geçiş için başvurabilirler. Yatay geçişler “genel not ortalamasına göre” ve “merkezi yerleştirme puanına göre” yapılabilmektedir. Öğrencinin başvuru yapabilmesi için yönetmelik ve yönergede belirtilen koşullara uyması gerekmektedir. Yatay geçişler ilgili kurullarca belirlenecek kontenjanlarla sınırlı olup, öğrencilerin intibak işlemleri de bu kurullar tarafından yapılmaktadır.",
"Yatay geçişlerde burs ve indirim olanakları Çankaya Üniversitesi Ön Lisans ve Lisans Programları Yatay Geçiş Yönergesi’nin 10. Maddesi’nde belirtilmiş olup, kurumlararası merkezi yerleştirme puanına göre yatay geçişte başvurduğu Üniversitemiz programının %50 indirimli taban puanı ve üzeri puanına sahip öğrenciye Üniversitemizdeki güz ve bahar dönemlerinde ödeyeceği ücretlerde geçerli olmak üzere (yaz öğretimi hariç) eğitimi süresince %50 indirim verilmektedir.",

"Dikey GeçişMeslek Yüksekokulları mezunlarının lisans programına kabulleri, kayıtlarının hangi yarıyıla yapılacağı “Meslek Yüksekokulları ve Açık Öğretim Ön Lisans Programları Mezunlarının Lisans Öğrenimine Devamları Hakkında Yönetmelik” hükümlerine göre ve ilgili yönetim kurullarınca kararlaştırılır."]
  },
  "vizyon-ve-misyon": {
    title: "ÇÜ Vizyon / Misyon / Ortak ve Temel Değerler",
    paragraphs: [
     " Vizyon, Misyon ve Değerler",
     "Vizyon: Çankaya Üniversitesi, insan hakları bilincini artırarak ve uluslararasılaşmaya katkıda bulunarak, bilim ve teknolojide öncü olmayı ve tüm paydaşlarıyla gurur duyulan bir üniversite olmayı sürdürecektir."
     ,"Misyon: Çankaya Üniversitesi, evrensel değerlere bağlı, insan haklarına saygılı ve Atatürk İlke ve İnkılâplarını benimseyen bireyler yetiştirmeyi hedeflemekte, eğitim programları ile öğrencilere analitik düşünme, disiplinler arası araştırma ve uluslararası rekabetyeteneği kazandırmakta, yenilikçi ve girişimci bireyler olarak çalışma hayatına hazırlamaktadır.Ayrıca bilimsel araştırmalarda uluslararası standartları takip ederek bilgi üretimini teşvik etmekte ve bu bilginin toplumsal faydaya dönüştürmesi hedeflenmektedir. Sunulan engelsiz eğitim imkânları ile topluma, sosyal sorumluluk bilincine sahip ve etik değerlerle donanmış bireyler kazandırarak katkıda bulunuruz."
     ,"Değerler: Akademik özgürlük, bilimsel yaklaşım, öğrenciye destek, topluma hizmet, demokratik yönetim, adil ve eşit yaklaşım, şeffaflık, hesap verebilirlik, Cumhuriyet değerlerine bağlılık, vatanseverlik, çalışma disiplini, engelsiz eğitim ve çevreye duyarlılık."
      ,"Stratejik Plan:https://kalite.cankaya.edu.tr/stratejik-plan" ]
  },
  "mevzuat": {
    links: ["Yönetmelikler", "Yönergeler", "İş Sağlığı ve Güvenliği - Çevre Uygulamaları - Covid 19", "Kişisel Verilerin Korunması Kanunu", "Kalite Güvence Sistemi"]
  },
  "dunya-siralamalari": {
  paragraphs: [
  { type: "image", src: "/rankings/1.sıralama.png", alt: "THE Dünya Üniversite Sıralamaları" },
  {
    type: "heading",
    text: 'THE (Times Higher Education) World University Rankings',
  },
  {
    type: "paragraph",
    text: 'Times Higher Education World Rankings (THE) sıralamalarında Üniversiteler, öğretim (öğrenme ortamı), araştırma (hacim, gelir ve itibar), uluslararası görünüm (personel, öğrenciler ve araştırma), alıntılar (araştırma etkisi), sanayi geliri (bilgi aktarımı) gibi performans göstergeleri kullanarak kapsamlı ve dengeli bir şekilde karşılaştırılır.',
  },
  {
    type: "heading",
    text: 'THE (Times Higher Education) World University Rankings 2026',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteleri Sıralamasında 2191 üniversite arasında (801-1000 aralığında yer alırken, Türkiye Üniversiteleri Sıralamasında 109 üniversite arasında (26 tane raportör üniversiteler sayıya dahil edilmemiştir) 7 üniversite ile birlikte 6.lığı paylaşıyor.',
  },
  {
    type: "heading",
    text: 'THE (Times Higher Education) World University Rankings 2025',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteleri Sıralamasında 2249 üniversite arasında (608 tane raportör üniversite sayıya dahil edilmemiştir) 801-1000 aralığında yer alırken, Türkiye Üniversiteleri Sıralamasında 91 üniversite arasında (20 tane raportör üniversiteler sayıya dahil edilmemiştir) 6 üniversite ile birlikte 4.lüğü paylaşıyor.',
  },
  {
    type: "heading",
    text: 'THE (Times Higher Education) World University Rankings 2024',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteleri Sıralamasında 2673 üniversite arasında (raportör üniversiteler sayıya dahil edilmemiştir) 601-800 aralığında yer alırken, Türkiye Üniversiteleri Sıralamasında 75 üniversite arasında (raportör üniversiteler sayıya dahil edilmemiştir) 4 üniversite ile birlikte 3.lüğü paylaşıyor.',
  },
  {
    type: "heading",
    text: 'THE (Times Higher Education) World University Rankings 2023',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteleri Sıralamasında 1799 üniversite arasında 401-500 aralığında ilk 500’de, Türkiye Üniversiteleri Sıralamasında 61 üniversite arasında 1. sırada yer alıyor.',
  },
  {
    type: "paragraph",
    text: 'En çok atıf alan üniversiteler sıralamasında; Dünya’da 6 üniversite ile beraber birinciliği paylaşırken, Türkiye’ de 1. sıradadır.',
  },
  {
    type: "heading",
    text: 'THE (Times Higher Education) World University Rankings 2022',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteleri Sıralamasında 1662 üniversite arasında 401-500 aralığında ilk 500’de, Türkiye Üniversiteleri Sıralamasında 54 üniversite arasında 1. sırada yer alıyor.',
  },
  {
    type: "paragraph",
    text: 'En çok atıf alan üniversiteler sıralamasında; Dünya’da 11 üniversite ile beraber birinciliği paylaşırken, Türkiye’ de 1. sıradadır.',
  },
  {
    type: "heading",
    text: 'THE (Times Higher Education) World University Rankings 2021',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteleri Sıralamasında 1527 üniversite arasında 401-500 aralığında ilk 500’de, Türkiye Üniversiteleri Sıralamasında 43 üniversite arasında 1. sırada yer almıştır.',
  },
  {
    type: "paragraph",
    text: 'En çok atıf alan üniversiteler sıralamasında; Dünya’da 9 üniversite ile beraber birinciliği paylaşırken, Türkiye’ de 1. sıradadır.',
  },
  {
    type: "heading",
    text: 'THE (Times Higher Education) World University Rankings 2020',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteleri Sıralamasında 1397 üniversite arasında 401-500 aralığında ilk 500’de, Türkiye Üniversiteleri Sıralamasında 34 üniversite arasında Sabancı Üniversitesi ile birlikte 1. sırada yer almıştır.',
  },
  {
    type: "paragraph",
    text: 'En çok atıf alan üniversiteler sıralamasında; Dünya Üniversiteleri arasında 12. sıradadır.',
  },
  { type: "image", src: "/rankings/2.sıralama.png", alt: "THE alan bazlı dünya üniversite sıralamaları" },
  {
    type: "heading",
    text: 'THE World University Rankings by Subject 2026',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, THE World University Rankings by Subject 2026 Dünya Üniversiteleri Sıralamasında Mühendislik dalında, 1555 üniversite arasında 601-800 bandında yer alırken, Türkiye sıralamasında ise 79 üniversite arasında 10 üniversite ile 5. sırayı paylaşmaktadır.',
  },
  {
    type: "heading",
    text: 'THE World University Rankings by Subject 2025',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, THE World University Rankings by Subject 2025 Dünya Üniversiteleri Sıralamasında Mühendislik dalında, 1488 üniversite arasında 601-800 bandında yer alırken, Türkiye sıralamasında ise 64 üniversite arasında 6 üniversite ile 7. sırayı paylaşmaktadır.',
  },
  {
    type: "heading",
    text: 'THE World University Rankings by Subject 2024',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, THE World University Rankings by Subject 2024 Dünya Üniversiteleri Sıralamasında Mühendislik dalında, 1374 üniversite arasında 601-800 bandında yer alırken, Türkiye sıralamasında ise 51 üniversite arasında 9 üniversite ile 6. sırayı paylaşmaktadır.',
  },
  {
    type: "heading",
    text: 'THE World University Rankings by Subject 2023',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, THE World University Rankings by Subject 2023 Dünya Üniversiteleri Sıralamasında Mühendislik dalında, 1306 üniversite arasında 301-400 bandında yer alırken, Türkiye sıralamasında ise 42 üniversite arasında 3. sıradadır.',
  },
  {
    type: "heading",
    text: 'THE World University Rankings by Subject 2022',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, THE World University Rankings by Subject 2022 Dünya Üniversiteleri Sıralamasında Mühendislik dalında, 1188 üniversite arasında 251-300 bandında yer alırken, Türkiye sıralamasında ise 36 üniversite arasında 2. sıradadır.',
  },
  { type: "image", src: "/rankings/3.sıralama.png", alt: "THE gelişmekte olan ekonomiler üniversite sıralamaları" },
  {
    type: "heading",
    text: 'THE (Times Higher Education) Emerging Economies University Rankings',
  },
  {
    type: "paragraph",
    text: 'Ekonomisi gelişmekte olan ülkelerin değerlendirilmeye alındığı bu sıralamada üniversiteler, araştırma ve araştırma sistemlerinden daha ağırlıklı olarak endüstri bağlantıları ve uluslararası görünürlük açılarından değerlendirilir.',
  },
  {
    type: "heading",
    text: 'THE (Times Higher Education) Emerging Economies University Rankings 2022',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteleri Sıralamasında 906 üniversite arasında 89. sırada, Türkiye Üniversiteleri sıralamasında 66 üniversite arasında 5. sırada yer alıyor.',
  },
  {
    type: "paragraph",
    text: 'En çok atıf alan üniversiteler sıralamasında; Dünya’da tam puanla (100.0) 9 üniversite ile birinciliği paylaşırken, Türkiye sıralamasında ise tek başına tam puanla (100.0) 1. sıradadır.',
  },
  {
    type: "heading",
    text: 'THE (Times Higher Education) Emerging Economies University Rankings 2021',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteleri Sıralamasında 606 üniversite arasında 86. sırada, Türkiye Üniversiteleri sıralamasında 43 üniversite arasında 3. sırada yer alıyor.',
  },
  {
    type: "paragraph",
    text: 'En çok atıf alan üniversiteler sıralamasında; Dünya’da tam puanla (100.0) 4 üniversite ile birinciliği paylaşırken, Türkiye sıralamasında ise tam puanla (100.0) 1. sıradadır.',
  },
  {
    type: "heading",
    text: 'THE (Times Higher Education) Emerging Economies University Rankings 2020',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteleri Sıralamasında 533 üniversite arasında 87. sırada, Türkiye Üniversiteleri Sıralamasında 34 üniversite arasında 4. sırada yer almıştır.',
  },
  { type: "image", src: "/rankings/4.png", alt: "THE Asya üniversite sıralamaları" },
  {
    type: "heading",
    text: 'THE Asia University Rankings',
  },
  {
    type: "paragraph",
    text: 'Times Higher Education Dünya Üniversiteleri Sıralaması ölçütlerinin temel alınarak hazırlandığı Asya Üniversiteleri Sıralamasında, bu bölgedeki üniversiteler eğitim, araştırma, üretkenlik (yayın ve atıf sayısı), uluslararası tanınırlık ve endüstri gelirleri kıstaslarına göre farklı ağırlık oranlarına göre değerlendirilmektedir.',
  },
  {
    type: "heading",
    text: 'THE Asia University Rankings 2026',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteler Sıralamasında 929 üniversite arasında 351-400 bandında yer alırken, Türkiye Üniversiteleri sıralamasında 109 Üniversite arasında 4 üniversite ile birlikte 10. sırada yer alıyor. *Raportör olarak listeye giren üniversiteler toplam sayıya katılmamıştır.',
  },
  {
    type: "heading",
    text: 'THE Asia University Rankings 2025',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteler Sıralamasında 753 üniversite arasında 301-350 bandında yer alırken, Türkiye Üniversiteleri sıralamasında 91 Üniversite arasında 9. sırada yer alıyor. *Raportör olarak listeye giren Dünyadan 460, Türkiye’den ise 20 üniversite toplam sayıya katılmamıştır.',
  },
  {
    type: "heading",
    text: 'THE Asia University Rankings 2024',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteler Sıralamasında 739 üniversite arasında 251-300 bandında yer alırken, Türkiye Üniversiteleri sıralamasında 75 Üniversite arasında 4 üniversite ile 10. sırayı paylaşmaktadır. *Raportör olarak listeye giren Dünyadan 388, Türkiye’den ise 22 üniversite toplam sayıya katılmamıştır.',
  },
  {
    type: "heading",
    text: 'THE Asia University Rankings 2023',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteler Sıralamasında 647 üniversite arasında 99. sırada, Türkiye Üniversiteleri sıralamasında 61 Üniversite arasında 4. sırada yer alıyor. *Raportör olarak listeye giren Dünyadan 281, Türkiye’den ise 19 üniversite toplam sayıya katılmamıştır.',
  },
  {
    type: "heading",
    text: 'THE Asia University Rankings 2022',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteler Sıralamasında 616 üniversite arasında 75. sırada, Türkiye Üniversiteleri sıralamasında 54 Üniversite arasında 1. sırada yer alıyor. *Raportör olarak listeye giren Dünyadan 213, Türkiye’den ise 12 üniversite toplam sayıya katılmamıştır.',
  },
  {
    type: "heading",
    text: 'THE Asia University Rankings 2021',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteler Sıralamasında 551 üniversite arasında 80. sırada, Türkiye Üniversiteleri sıralamasında 43 Üniversite arasında 3. sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'THE Asia University Rankings 2020',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteler Sıralamasında 489 üniversite arasında 65. Sırada, Türkiye Üniversiteleri Sıralamasında 34 Üniversite arasında 2. sırada yer almıştır.',
  },
  { type: "image", src: "/rankings/5.png", alt: "THE genç üniversiteler sıralamaları" },
  {
    type: "heading",
    text: 'THE (Times Higher Education) Young University Rankings',
  },
  {
    type: "paragraph",
    text: '50 yaşında veya daha küçük olan Dünyanın en iyi üniversitelerinin yer aldığı Times Higher Education Genç Üniversiteler sıralamasında akademik üretkenlikten çok üniversitelerin daha karakteristik özellikleri ağırlıklı olarak değerlendirilmektedir.',
  },
  {
    type: "heading",
    text: 'THE (Times Higher Education) Young University Rankings 2024',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteler sıralamasında 1172 üniversite arasında 201-250 bandında, Türkiye Üniversiteleri sıralamasında 80 Üniversite arasında 5. sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'THE (Times Higher Education) Young University Rankings 2023',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteler sıralamasında 963 üniversite arasında 101-150 bandında, Türkiye Üniversiteleri sıralamasında 66 Üniversite arasında 3. sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'THE (Times Higher Education) Young University Rankings 2022',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteler sıralamasında 790 üniversite arasında 96. sırada, Türkiye Üniversiteleri sıralamasında 52 Üniversite arasında 2. sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'THE (Times Higher Education) Young University Rankings 2021',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteler Sıralamasında 475 üniversite arasında 93. sırada, Türkiye Üniversiteleri Sıralamasında 31 Üniversite arasında 3. sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'THE (Times Higher Education) Young University Rankings 2020',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteler Sıralamasında 414 üniversite arasında 88. sırada, Türkiye Üniversiteleri Sıralamasında 23 üniversite arasında 2. sırada yer almıştır.',
  },
  { type: "image", src: "/rankings/6.png", alt: "THE sürdürülebilir kalkınma etki sıralamaları" },
  {
    type: "heading",
    text: 'THE (Times Higher Education) Impact Rankings for Individual SDGS',
  },
  {
    type: "paragraph",
    text: 'Times Higher Education Impact Rankings, Birleşmiş Milletler Sürdürülebilir Kalkınma Hedefleri (SDGS) doğrultusunda üniversiteleri değerlendirmek üzere genel performans tabloları sunmaktadır. Bu sıralamada üniversiteler endüstri, yenilik ve altyapı alanlarında kapsamlı ve dengeli karşılaştırmalar yapılarak değerlendirilmektedir',
  },
  {
    type: "heading",
    text: 'THE (Times Higher Education) Sustainability Impact Ratings 2026 for Individual SDGS - Industry, Innovation, and Infrastructure 2026',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteler Sıralamasında 826 üniversite arasında 401-600 bandında, Türkiye Üniversiteleri Sıralamasında 84 Üniversite arasından 19 üniversite ile birliklte 9. Sırayı paylaşıyor.',
  },
  {
    type: "heading",
    text: 'THE (Times Higher Education) Impact Rankings for Individual SDGS - Industry, Innovation, and Infrastructure 2025',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteler Sıralamasında 1156 üniversite arasında 601-800 bandında, Türkiye Üniversiteleri Sıralamasında 84 Üniversite arasından 14 üniversite ile birliklte 12. Sırayı paylaşıyor.',
  },
  {
    type: "heading",
    text: 'THE (Times Higher Education) Impact Rankings for Individual SDGS - Industry, Innovation, and Infrastructure 2024',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteler Sıralamasında 1018 üniversite arasında 601-800 bandında. Türkiye Üniversiteleri Sıralamasında 71 Üniversite arasından 16 üniversite ile 9. sırayı paylaşıyor.',
  },
  {
    type: "heading",
    text: 'THE (Times Higher Education) Impact Rankings for Individual SDGS - Industry, Innovation, and Infrastructure 2023',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteler Sıralamasında 873 üniversite arasında 401-600 bandında. Türkiye Üniversiteleri Sıralamasında 56 Üniversite arasından 13 üniversite ile 10 sırayı paylaşıyor.',
  },
  {
    type: "heading",
    text: 'THE (Times Higher Education) Impact Rankings for Individual SDGS - Industry, Innovation, and Infrastructure 2022',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteler Sıralamasında 785 üniversite arasında 401-600 bandında, Türkiye Üniversiteleri Sıralamasında 45 Üniversite arasında 24. sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'THE (Times Higher Education) Impact Rankings for Individual SDGS - Industry, Innovation, and Infrastructure 2021',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteler Sıralamasında 680 üniversite arasında 401-600 bandında, Türkiye Üniversiteleri Sıralamasında 35 Üniversite arasında 21. sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'THE (Times Higher Education) Impact Rankings for Individual SDGS - Industry, Innovation, and Infrastructure 2020',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteler Sıralamasında 494 üniversite arasında 301-400 bandında, Türkiye Üniversiteleri Sıralamasında 33 Üniversite arasında 19. sırada yer almıştır.',
  },
  { type: "image", src: "/rankings/7.png", alt: "QS Avrupa dünya üniversite sıralamaları" },
  {
    type: "heading",
    text: 'QS World University Rankings: Europe',
  },
  {
    type: "heading",
    text: 'QS World University Rankings: Europe sıralaması Avrupadaki en iyi 958 üniversiteyi değerlendirmeye almaktadır. Sıralamada QS World University Rankings’te kullanılan metodoloji uygulanmaktadır.',
  },
  {
    type: "heading",
    text: 'QS World University Rankings: Europe 2026',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi Avrupa üniversiteleri sıralamasında 958 üniversite arasında 551-560 bandında, Türkiye üniversiteleri sıralamasında 107 üniversite arasında 32. sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'QS World University Rankings: Europe 2025',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi Avrupa üniversiteleri sıralamasında 684 üniversite arasında 457. sırada, Türkiye üniversiteleri sıralamasında 72 üniversite arasında 15. sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'QS World University Rankings: Western Asia',
  },
  {
    type: "heading",
    text: 'QS World University Western Asia sıralaması Avrupa sıralamasında yer alan ve Batı Asya’da bulunan 140 üniversiteyi değerlendirmeye almaktadır.',
  },
  {
    type: "heading",
    text: 'QS World University Rankings: Western Asia 2026',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi Batı Asya üniversiteleri arasındaki sıralamada 140 üniversite arasında 48. sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'QS World University Rankings: Western Asia 2025',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi Batı Asya üniversiteleri arasındaki sıralamada 92 üniversite arasında 25. sırada yer alıyor.',
  },
  { type: "image", src: "/rankings/8.jpg", alt: "QS gelişmekte olan Avrupa ve Orta Asya sıralamaları" },
  { type: "image", src: "/rankings/9.jpg", alt: "QS EECA üniversite sıralamaları" },
  {
    type: "heading",
    text: 'QS World University Rankings EECA (Emerging Europe and Central Asia)',
  },
  {
    type: "heading",
    text: "QS EECA Üniversite Sıralaması, gelişmekte olan Avrupa ve Orta Asya'daki en iyi 350 üniversiteyi değerlendirmeye almaktadır. Sıralamada QS World University Rankings’ te kullanılan metodoloji uyarlanarak üniversiteler 9 gösterge ile karşılaştırılmaktadır.",
  },
  {
    type: "heading",
    text: 'QS World University Rankings EECA (Emerging Europe and Central Asia) 2024',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteler Sıralamasında 688 kurum arasında 455 bandında, Türkiye Üniversiteleri Sıralamasında 73 kurum arasında 17. sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'QS World University Rankings EECA (Emerging Europe and Central Asia) 2022',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteler Sıralamasında 450 üniversite arasında 211-220 bandında, Türkiye Üniversiteleri Sıralamasında 66 üniversite arasında 25. sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'QS World University Rankings EECA (Emerging Europe and Central Asia) 2021',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteler Sıralamasında 400 üniversite arasında 221-230 bandında, Türkiye Üniversiteleri Sıralamasında 55 üniversite arasında 29. sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'QS World University Rankings EECA (Emerging Europe and Central Asia) 2020',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi Dünya Üniversiteler Sıralamasında 353 üniversite arasında 221-230 bandında, Türkiye Üniversiteleri Sıralamasında 50 üniversite arasında 30. sırada yer almıştır.',
  },
  { type: "image", src: "/rankings/10.jpg", alt: "QS matematik alan sıralamaları" },
  {
    type: "heading",
    text: 'QS World University Rankings by Subject (Mathematic) 2026',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, "Natural Science" altında yer alan Matematik alanında Dünya Üniversiteleri sıralamasında 603 üniversite arasında 301-350 aralığında yer alırken, Türk Üniversiteleri sıralamasında ise üniversitemiz sıralamaya giren 11 üniversite arasında 3. sırada yer almaktadır.',
  },
  {
    type: "heading",
    text: 'QS World University Rankings by Subject (Mathematic) 2025',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, "Natural Science" altında yer alan Matematik alanında Dünya Üniversiteleri sıralamasında 600 üniversite arasında 351-350 aralığında yer alırken, Türk Üniversiteleri sıralamasında ise üniversitemiz sıralamaya giren 11 üniversite arasında 3. sırada yer almaktadır.',
  },
  {
    type: "heading",
    text: 'QS World University Rankings by Subject (Mathematic) 2024',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, "Natural Science" altında yer alan Matematik alanında Dünya Üniversiteleri sıralamasında 553 üniversite arasında 401-500 aralığında yer almaktadır. Türk Üniversiteleri sıralamasında ise üniversitemiz sıralamaya giren 9 üniversite arasında 4 üniversite ile 3. lüğü paylaşmaktadır.',
  },
  {
    type: "heading",
    text: 'QS World University Rankings by Subject (Mathematic) 2023',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, "Natural Science" altında yer alan Matematik alanında Dünya Üniversiteleri sıralamasında 531 üniversite arasında 401-500 aralığında yer almaktadır. Türk Üniversiteleri sıralamasında ise üniversitemiz sıralamaya giren 8 üniversite arasında 3 üniversite ile 6. lığı paylaşmaktadır.',
  },
  { type: "image", src: "/rankings/11.jpg", alt: "ShanghaiRanking küresel akademik alan sıralamaları" },
  {
    type: "heading",
    text: "ShanghaiRanking - GRAS (ShanghaiRanking's Global Ranking of Academic Subjects)",
  },
  {
    type: "paragraph",
    text: 'Global Ranking of Academic Subjects (GRAS) sıralamalarında, akademik göstergeler ve üniversitelerin belirli alanlarda gösterdikleri performansları; araştırma çıktıları, araştırma etki değeri, uluslararası işbirliği, araştırma kalitesi, uluslararası akademik ödüller gibi göstergeler ile değerlendirir.',
  },
  {
    type: "heading",
    text: "GRAS (ShanghaiRanking's Global Ranking of Academic Subjects) 2025",
  },
  {
    type: "paragraph",
    text: 'Dünyada 500 üniversitenin değerlendirildiği 2025 yılı konu sıralamasında yer alan Matematik alanında Üniversitemiz Türkiye’den sıralamaya 6 üniversite arasından 1. olmuştur.',
  },
  {
    type: "heading",
    text: "GRAS (ShanghaiRanking's Global Ranking of Academic Subjects) 2024",
  },
  {
    type: "paragraph",
    text: 'Dünyada 500 üniversitenin değerlendirildiği 2024 yılı konu sıralamasında yer alan Matematik alanında Üniversitemiz Türkiye’den sıralamaya 7 üniversite arasından 1. olmuştur.',
  },
  {
    type: "heading",
    text: "GRAS (ShanghaiRanking's Global Ranking of Academic Subjects) 2023",
  },
  {
    type: "paragraph",
    text: 'Dünyada 500 üniversitenin değerlendirildiği 2023 yılı konu sıralamasında yer alan Matematik alanında Üniversitemiz Türkiye’den sıralamaya 4 üniversite arasından 1. olmuştur.',
  },
  {
    type: "heading",
    text: "GRAS (ShanghaiRanking's Global Ranking of Academic Subjects) 2022",
  },
  {
    type: "paragraph",
    text: 'Dünyada 500 üniversitenin değerlendirildiği 2022 yılı konu sıralamasında yer alan Matematik alanında Üniversitemiz Türkiye’den sıralamaya giren tek üniversite olmuş ve 101-150 bandında yer almıştır.',
  },
  {
    type: "heading",
    text: "GRAS (ShanghaiRanking's Global Ranking of Academic Subjects) 2021",
  },
  {
    type: "paragraph",
    text: 'Dünyada 500 üniversitenin değerlendirildiği 2021 yılı konu sıralamasında yer alan Matematik alanında Üniversitemiz Türkiye’den sıralamaya giren tek üniversite olmuş ve 151-200 bandında yer almıştır.',
  },
  {
    type: "heading",
    text: "GRAS (ShanghaiRanking's Global Ranking of Academic Subjects) 2020",
  },
  {
    type: "paragraph",
    text: 'Dünyada 500 üniversitenin değerlendirildiği 2020 yılı ARWU’ nun konu sıralamasında Üniversitemiz Matematik alanında 101-150 bandında yer almış ve Türkiye’den sıralamaya giren 4 üniversite arasında ilk sıradadır.',
  },
  { type: "image", src: "/rankings/12.png", alt: "NTU alan sıralamaları" },
  {
    type: "heading",
    text: 'NTU Rankings by Subjects',
  },
  {
    type: "paragraph",
    text: 'Dünya üniversitelerinin bilimsel çıktılarını sayı ve kalite anlamında değerlendiren NTU Rankings Dünya sıralamalarının, konuları sırasıyla 6 alana ayıran ve bunları araştırma alanlarına göre de sınıflandıran, NTU Rankings By Subjects ve NTU Rankings By Fields olarak adlandıran 2 ayrı sıralaması daha bulunmaktadır.',
  },
  {
    type: "heading",
    text: 'NTU Rankings by Subjects 2025',
  },
  {
    type: "heading",
    text: 'NTU Rankings – Performance Ranking of Scientific Papers for World Universities 2025 alan sıralamasında Matematik alanında Çankaya Üniversitesi, dünyada listeye giren 499 üniversite arasında 42. sırada yer alırken, Türkiye’den sıralamaya giren 2 üniversite arasında 1. sıradadır.',
  },
  {
    type: "heading",
    text: 'NTU Rankings by Subjects 2024',
  },
  {
    type: "heading",
    text: 'NTU Rankings – Performance Ranking of Scientific Papers for World Universities 2024 alan sıralamasında Matematik alanında Çankaya Üniversitesi, dünyada listeye giren 501 üniversite arasında 35. sırada yer alırken, Türkiye’den sıralamaya giren 2 üniversite arasında 1. sıradadır.',
  },
  {
    type: "heading",
    text: 'NTU Rankings by Subjects 2023',
  },
  {
    type: "heading",
    text: 'NTU Rankings – Performance Ranking of Scientific Papers for World Universities 2023 alan sıralamasında Matematik alanında Çankaya Üniversitesi, dünyada listeye giren 494 üniversite arasında 5. sırada yer alırken, Türkiye’den sıralamaya giren 2 üniversite arasında 1. sıradadır.',
  },
  {
    type: "heading",
    text: 'NTU Rankings by Subjects 2022',
  },
  {
    type: "heading",
    text: 'NTU Rankings – Performance Ranking of Scientific Papers for World Universities 2022 alan sıralamasında Matematik alanında Çankaya Üniversitesi, dünyada listeye giren 499 üniversite arasında 4. sırada yer alırken, Türkiye’den sıralamaya giren 2 üniversite arasında 1. sıradadır.',
  },
  {
    type: "heading",
    text: 'NTU Rankings by Subjects 2021',
  },
  {
    type: "heading",
    text: 'NTU Rankings – Performance Ranking of Scientific Papers for World Universities 2021 alan sıralamasında Matematik alanında Çankaya Üniversitesi, dünyada listeye giren 492 üniversite arasında 4. sırada yer alırken, Türkiye’den sıralamaya giren 3 üniversite arasında 1. sıradadır.',
  },
  { type: "image", src: "/rankings/13.jpg", alt: "Webometrics üniversite web sıralamaları" },
  {
    type: "heading",
    text: 'Webometrics - Ranking Web Of Universities',
  },
  {
    type: "heading",
    text: "Webometrics Ranking of World Universities , İspanya'nın en büyük kamu araştırma kuruluşu olan Consejo Superior de Investigaciones Científicas'a (CSIC) ait bir araştırma grubu olan Cybermetrics Lab'ın bir girişimidir. Ranking Web’in amacı, Üniversiteler tarafından üretilen bilgiye açık erişimi teşvik etmektir.",
  },
  {
    type: "heading",
    text: 'Webometrics - Ranking Web Of Universities 2024 (Temmuz Ayı Sonuçları)',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteleri sıralamasında 11996 üniversite arasında 1611. sırada, Türkiye Üniversiteleri sıralamasında 209 üniversite arasında 28. Sıradadır.',
  },
  {
    type: "heading",
    text: 'Webometrics - Ranking Web Of Universities 2023 (Ocak Ayı Sonuçları)',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteleri sıralamasında 11994 üniversite arasında 1589. sırada, Türkiye Üniversiteleri sıralamasında 209 üniversite arasında 27. Sıradadır.',
  },
  {
    type: "heading",
    text: 'Webometrics - Ranking Web Of Universities 2022 (Temmuz Ayı Sonuçları)',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteleri sıralamasında 12000 üniversite arasında 1611. sırada, Türkiye Üniversiteleri sıralamasında 212 üniversite arasında 28. sırada, Bölgesel sıralamada ise 494. sıradadır.',
  },
  {
    type: "heading",
    text: 'Webometrics - Ranking Web Of Universities 2022 (Ocak Ayı Sonuçları)',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteleri sıralamasında 11999 üniversite arasında 1655. sırada, Türkiye Üniversiteleri sıralamasında 212 üniversite arasında 31. sırada, Bölgesel sıralamada ise 494. sıradadır.',
  },
  { type: "image", src: "/rankings/14.png", alt: "SCImago kurum sıralamaları" },
  {
    type: "heading",
    text: 'SCIMAGO Institution Rankings',
  },
  {
    type: "paragraph",
    text: 'Araştırma performansına, yenilikçi yaklaşımlarına/çıktılarına ve toplumsal etkiye dayalı 3 farklı kritere göre değerlendirme yapan SCImago Institution Rankings tüm sektörleri kapsayan genel ve konu özelinde sıralamaları yapmaktadır.',
  },
  {
    type: "heading",
    text: 'SCIMAGO Institution Rankings 2025',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversite Sıralamasında; 5051 üniversite arasında 2174. sırada, Türkiye Sıralamasında 144 üniversite arasında 36. sırada yer alıyor.',
  },
  {
    type: "paragraph",
    text: 'Üniversitemiz bu sıralamada Matematik alanında Dünya Üniversite Sıralamasında 3297 üniversite arasında 247. sırada yer, Türkiye Sıralamasında 111 üniversite arasında 2. sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'SCIMAGO Institution Rankings 2024',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversite Sıralamasında; 4762 üniversite arasında 1781. sırada, Türkiye Sıralamasında 140 üniversite arasında 24. sırada yer alıyor.',
  },
  {
    type: "paragraph",
    text: 'Üniversitemiz bu sıralamada Matematik alanında Dünya Üniversite Sıralamasında 3110 üniversite arasında 231. sırada yer, Türkiye Sıralamasında 107 üniversite arasında 1. sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'SCIMAGO Institution Rankings 2023',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversite Sıralamasında; 4533 üniversite arasında 1226. sırada, Türkiye Sıralamasında 141 üniversite arasında 6. sırada yer alıyor.',
  },
  {
    type: "paragraph",
    text: 'Üniversitemiz bu sıralamada Matematik alanında Dünya Üniversite Sıralamasında 2967 üniversite arasında 82. sırada yer, Türkiye Sıralamasında 103 üniversite arasında 1. sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'SCIMAGO Institution Rankings 2022',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversite Sıralamasında; 4364 üniversite arasında 491. sırada, Türkiye Sıralamasında 140 üniversite arasında 11. sırada yer alıyor.',
  },
  {
    type: "paragraph",
    text: 'Üniversitemiz bu sıralamada Matematik alanında Dünya Üniversite Sıralamasında 2989 üniversite arasında 168. sırada yer, Türkiye Sıralamasında 97 üniversite arasında 1. sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'SCIMAGO Institution Rankings 2021',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversite Sıralamasında; 4126 üniversite arasında 562. sırada, Türkiye Sıralamasında 125 üniversite arasında 29. sırada yer alıyor.',
  },
  {
    type: "paragraph",
    text: 'Üniversitemiz bu sıralamada Matematik alanında Dünya Üniversite Sıralamasında 2830 üniversite arasında 104. sırada yer, Türkiye Sıralamasında 90 üniversite arasında 1. sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'SCIMAGO Institution Rankings 2020',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversite Sıralamasında; 3897 üniversite arasında 541 sırada, Türkiye Sıralamasında 112 üniversite arasında 22. sırada yer almıştır.',
  },
  { type: "image", src: "/rankings/15.png", alt: "URAP akademik performans üniversite sıralamaları" },
  {
    type: "heading",
    text: 'URAP - University Ranking By Academic Performance',
  },
  {
    type: "heading",
    text: 'URAP Dünya Yükseköğretim Kurumlarını akademik başarıları doğrultusunda değerlendirmektedir. Üniversitelerin akademik performanslarını, yayınların sayısı ve kalitesi, uluslararası araştırma performansına dayalı 6 gösterge ile belirlemekte ve sıralamaktadır.',
  },
  {
    type: "heading",
    text: 'URAP World Ranking 2024-2025',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteleri arasında 3000 üniversite arasında 1786. sırada. Türkiye Üniversiteleri sıralamasında 126 üniversite arasında 41. sırada yer alıyor',
  },
  {
    type: "heading",
    text: 'URAP World Ranking 2023-2024',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteleri arasında 3000 üniversite arasında 1339. Sırada, Türkiye Üniversiteleri sıralamasında 119 üniversite arasında 22. sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'URAP World Ranking 2022-2023',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteleri arasında 3000 üniversite arasında 1372. Sırada, Türkiye Üniversiteleri sıralamasında 118 üniversite arasında 25. sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'URAP World Ranking 2021-2022',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteleri arasında 3002 üniversite arasında 1348. Sırada, Türkiye Üniversiteleri sıralamasında 112 üniversite arasında 23. Sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'URAP World Ranking 2020-2021',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteler Sıralamasında 3000 üniversite arasında 1478. sırada, Türkiye Üniversiteleri Sıralamasında 111 üniversite arasında 24. sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'URAP World Ranking 2019-2020',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Üniversiteler Sıralamasında 2500 üniversite arasında 1600. sırada, Türkiye Üniversiteleri Sıralamasında 82 üniversite arasında 33. sırada yer almıştır.',
  },
  {
    type: "heading",
    text: 'URAP Türkiye Sıralaması 2025-2026',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi Türkiye sıralamasında, 198 üniversite arasında 76. sırada yer alırken, Tıp Fakültesi olamayan üniversiteler sıralamasında 87 Üniversite arasında 22. sırada yer almıştır.',
  },
  {
    type: "heading",
    text: 'URAP Türkiye Sıralaması 2024-2025',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi Türkiye sıralamasında, 190 üniversite arasında 32. sırada yer alırken, Tıp Fakültesi olamayan üniversiteler sıralamasında ise ilk 10 Üniversite arasında 9. sırada yer almıştır.',
  },
  {
    type: "heading",
    text: 'URAP Türkiye Sıralaması 2023-2024',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi Türkiye sıralamasında, 190 üniversite arasında 32. sırada yer alırken, Vakıf Üniversiteleri genel sıralamasında ise 65 Üniversite arasında 6. sırada yer almıştır.',
  },
  {
    type: "heading",
    text: 'URAP Türkiye Sıralaması 2022-2023',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi Türkiye sıralamasında, 183 üniversite arasında 32. sırada yer alırken, Vakıf Üniversiteleri genel sıralamasında ise 62 Üniversite arasında 6. sırada yer almıştır.',
  },
  {
    type: "heading",
    text: 'URAP Türkiye Sıralaması 2021-2022',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi Türkiye sıralamasında, 179 üniversite arasında 24. sırada yer alırken, Vakıf Üniversiteleri genel sıralamasında ise 58 Üniversite arasında 4. sırada yer almıştır.',
  },
  {
    type: "heading",
    text: 'URAP Field Ranking 2024-2025',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Alan Sıralamasında Matematik alanında sıralamaya giren 1000 üniversite arasında 152. Sırada, Türkiye Üniversiteleri Sıralamasında 20 üniversite arasında 1. sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'URAP Field Ranking 2023-2024',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Alan Sıralamasında Matematik alanında sıralamaya giren 999 üniversite arasında 168. Sırada, Türkiye Üniversiteleri Sıralamasında 16 üniversite arasında 1. Sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'URAP Field Ranking 2022-2023',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Alan Sıralamasında Matematik alanında sıralamaya giren 1000 üniversite arasında 179. Sırada, Türkiye Üniversiteleri Sıralamasında 16 üniversite arasında 1. Sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'URAP Field Ranking 2022-2023',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Alan Sıralamasında Fizik Bilimleri alanında sıralamaya giren 1000 üniversite arasında 647. Sırada, Türkiye Üniversiteleri Sıralamasında 13 üniversite arasında 2. Sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'URAP Field Ranking 2022-2023',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Alan Sıralamasında Mühendislik alanında sıralamaya giren 1500 üniversite arasında 1323 Sırada, Türkiye Üniversiteleri Sıralamasında 36 üniversite arasında 27. sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'URAP Field Ranking 2021-2022',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Alan Sıralamasında Matematik alanında sıralamaya giren 1000 üniversite arasında 227. Sırada, Türkiye Üniversiteleri Sıralamasında 14 üniversite arasında 1. sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'URAP Field Ranking 2021-2022',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Alan Sıralamasında Fizik Bilimleri alanında sıralamaya giren 1000 üniversite arasında 669. Sırada, Türkiye Üniversiteleri Sıralamasında 14 üniversite arasında 3. sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'URAP Field Ranking 2020-2021',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Alan Sıralamasında Matematik alanında 2500 üniversite arasından sıralamaya giren 750 üniversite arasında 378. Sırada, Türkiye Üniversiteleri Sıralamasında 8 üniversite arasında 1. sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'URAP Field Ranking 2019-2020',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Alan Sıralamasında Matematik alanında 2500 üniversite arasından sıralamaya giren 750 Üniversite arasında 434. sırada, Türkiye Üniversiteleri Sıralamasında 7 üniversite arasında 2. sırada yer almıştır.',
  },
  { type: "image", src: "/rankings/16.jpg", alt: "UI GreenMetric sıralamaları" },
  {
    type: "heading",
    text: 'UI GreenMetric Rankings',
  },
  {
    type: "paragraph",
    text: 'Dünyanın her yerindeki üniversitelerde yeşil kampüs ve sürdürülebilirlik ile ilgili mevcut durum ve politikaları belirleyerek, küresel iklim değişikliği, enerji ve su tasarrufu, atık geri dönüşümü ve yeşil ulaşım ile mücadeleye daha fazla önem verilmesi sağlamak amacıyla yapılan sıralamada Üniversiteler, altyapı, enerji ve iklim değişikliği, atık geri dönüşümü, su tasarrufu, yeşil ulaşım ve eğitim olmak üzere 6 kriter ve 39 gösterge ile değerlendirilmektedir.',
  },
  {
    type: "heading",
    text: 'UI GreenMetric Rankings 2022',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Sıralamasında 1050 kurum arasında 919. sırada, Türkiye Sıralamasında 83 üniversite arasında 79. sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'UI GreenMetric Rankings 2021',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Sıralamasında 956 kurum arasında 802. sırada, Türkiye Sıralamasında 71 üniversite arasında 62. sırada yer alıyor.',
  },
  {
    type: "paragraph",
    text: 'Bölgesel Sıralama başlığı altında verilen ve Dünya genelinde üniversitelerin dahil olduğu listede, Avrupa Kıtası için yapılan değerlendirmede 263 üniversite arasında Üniversitemiz 225. sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'UI GreenMetric Rankings 2020',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Sıralamasında 911 kurum arasında 595. sırada, Türkiye Sıralamasında 56 üniversite arasında 41. sırada yer alıyor.',
  },
  {
    type: "paragraph",
    text: 'Bölgesel Sıralama başlığı altında verilen ve Dünya genelinde üniversitelerin dahil olduğu listede, Avrupa Kıtası için yapılan değerlendirmede 254 üniversite arasında Üniversitemiz 185. sırada yer alıyor.',
  },
  {
    type: "heading",
    text: 'UI GreenMetric Rankings 2019',
  },
  {
    type: "paragraph",
    text: 'Çankaya Üniversitesi, Dünya Sıralamasında 780 kurum arasında 615. sırada, Türkiye Sıralamasında 44 üniversite arasında 37. sırada yer almıştır.',
  },
  {
    type: "paragraph",
    text: 'Bölgesel Sıralama başlığı altında verilen ve Dünya genelinde üniversitelerin dahil olduğu listede, Asya Kıtası için yapılan değerlendirmede 229 üniversite arasında Üniversitemiz 190. sırada yer almıştır.',
  },
  {
    type: "paragraph",
    text: 'Kampüs Standartları Sıralaması başlığı altında Dünya genelinde üniversitelerin dahil edildiği değerlendirmede 183 üniversite arasında üniversitemiz 154. sıradadır',
  }
]},
  "bankacilik-ve-finans-bolumu": {
    paragraphs: [
      "Bankacılık ve Finans Bölümü",
      "Bölüm; bankacılık, finansal piyasalar, yatırım ve risk yönetimi alanlarında güçlü bir kuramsal altyapıyı uygulamalı eğitimle bir araya getirir. Eğitim dili İngilizcedir.",
      "Ayrıntılı akademik kadro, lisans programı, ders içerikleri ve duyurular için bölümün resmî web sitesi yeni sekmede açılır."
    ]
  },
  "halkla-iliskiler-ve-reklamcilik-bolumu": {
    paragraphs: [
      "Halkla İlişkiler ve Reklamcılık Bölümü",
      "Bölüm; stratejik iletişim, halkla ilişkiler, reklamcılık ve yeni medya alanlarında kuramsal ve uygulamalı eğitim sunar. Eğitim dili Türkçedir.",
      "Akademik kadro, müfredat, staj ve bölüm duyuruları resmî bölüm sitesinde yayımlanır."
    ]
  },
  "iktisat-bolumu": {
    paragraphs: [
      "İktisat Bölümü",
      "İktisat Bölümü, öğrencilerine ekonomik olayları analitik ve eleştirel bir bakışla değerlendirebilecekleri güçlü bir eğitim altyapısı sunar. Eğitim dili İngilizcedir.",
      "Lisans programı, ders içerikleri ve akademik kadro bilgileri resmî bölüm sitesinde yer alır."
    ]
  },
  "isletme-bolumu": {
    paragraphs: [
      "İşletme Bölümü",
      "İşletme Bölümü; yönetim, pazarlama, finans, muhasebe ve üretim alanlarını kapsayan çağdaş bir lisans eğitimi verir. Eğitim dili İngilizcedir.",
      "Program, akademik kadro ve öğrenci olanaklarına ilişkin güncel bilgiler resmî bölüm sitesinde yayımlanır."
    ]
  },
  "siyaset-bilimi-ve-uluslararasi-iliskiler-bolumu": {
    paragraphs: [
      "Siyaset Bilimi ve Uluslararası İlişkiler Bölümü",
      "Bölüm; siyaset bilimi, uluslararası ilişkiler, karşılaştırmalı siyaset ve dış politika alanlarında disiplinler arası eğitim sunar. Eğitim dili İngilizcedir.",
      "Müfredat, akademik kadro ve etkinliklere resmî bölüm sitesinden erişilebilir."
    ]
  },
  "uluslararasi-ticaret-ve-finansman-bolumu": {
    paragraphs: [
      "Uluslararası Ticaret ve Finansman Bölümü",
      "Bölüm, küresel ticaret ile finansın kuramsal ve uygulamalı yönlerini birlikte ele alan İngilizce bir lisans programı sunar.",
      "Ders planı, akademik kadro ve bölüm duyuruları resmî bölüm sitesinde yer alır."
    ]
  },
  "yonetim-bilisim-sistemleri-bolumu": {
    paragraphs: [
      "Yönetim Bilişim Sistemleri Bölümü",
      "Bölüm; yönetim, bilişim teknolojileri ve veri analitiğini bir araya getirerek kurumların bilgi ve teknoloji ihtiyaçlarına çözüm üretebilen mezunlar yetiştirmeyi amaçlar. Eğitim dili İngilizcedir.",
      "Müfredat, ders içerikleri, program yeterlilikleri ve akademik kadro resmî bölüm sitesinde sunulur."
    ]
  },
  "arastirma-merkezleri": {
    links: [
      "Atatürk İlkeleri ve İnkılap Tarihi Uygulama ve Araştırma Merkezi",
      "Akustik Uygulama ve Araştırma Merkezi",
      "Kadın Çalışmaları Uygulama ve Araştırma Merkezi",
      "Kent, Bölge, Çevre Uygulama ve Araştırma Merkezi",
      "Sürekli Eğitim, Danışma, Araştırma ve Uygulama Merkezi",
      "Uzaktan Eğitim Uygulama ve Araştırma Merkezi"
    ]
  },
  "organizasyon-semasi": {
    title: "Çankaya Üniversitesi Organizasyon Şeması",
    chart: "organization"
  }
};

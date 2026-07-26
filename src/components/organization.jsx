function OrgNode({ children, tone = "light", wide = false, small = false }) {
  return (
    <div className={`org-node org-${tone} ${wide ? "org-wide" : ""} ${small ? "org-small" : ""}`}>
      {children}
    </div>
  );
}

function OrgColumn({ title, items }) {
  return (
    <div className="org-column">
      <OrgNode tone="orange" wide>{title}</OrgNode>
      {items.map((item) => (
        <OrgNode key={item}>{item}</OrgNode>
      ))}
    </div>
  );
}

function OrganizationChart() {
  const academicColumns = [
    {
      title: "Fakülteler",
      items: ["Fen-Edebiyat Fakültesi", "Hukuk Fakültesi", "İkd. ve İdr. Bilimler Fakültesi", "Mimarlık Fakültesi", "Mühendislik Fakültesi"]
    },
    {
      title: "Enstitüler",
      items: ["Lisansüstü Eğitim Enstitüsü"]
    },
    {
      title: "Meslek Yüksekokulu",
      items: ["Adalet Meslek Yüksekokulu", "Çankaya Meslek Yüksekokulu"]
    },
    {
      title: "Bölüm/Birim",
      items: ["Yabancı Diller Bölümü", "Modern Dil Birimi", "İng. Haz. Eğit. Birimi", "Ortak Dersler Bölümü", "Bilimsel Ar. Projeleri Koor. Birimi", "Psikolojik Danışmanlık ve Rehberlik Merkezi", "Mevlana Değ. Koor. Ofisi", "Dış İliş. ve Eras. Md.", "Öğrenci Dekanlığı"]
    },
    {
      title: "Araştırma Merkezi",
      items: ["Atatürk İlk. ve İnk. Tar. Uyg. ve Arş. Mer.", "Akustik Uyg. ve Arş. Mer.", "Kadın Çalışmaları Uyg. ve Arş. Mer.", "Kent Bölge, Çevre Uyg. ve Arş. Mer.", "Sürekli Eğitim, Danş. ve Uyg. Mer.", "Uzaktan Eğitim Uyg. ve Arş. Mer."]
    }
  ];

  const adminLeft = [
    "Özlük İşleri Müdürlüğü",
    "Maaş ve Tahakkuk Şefliği",
    "Yazılım Geliştirme Müdürlüğü",
    "Ağ ve Donanım Birimi"
  ];

  const adminMiddle = [
    "Personel Daire Başkanlığı",
    "Bilgi İşlem Daire Başkanlığı",
    "Hukuk Müşavirliği",
    "Kütüphane ve Dok. Şb. Md.",
    "Yapı İş. ve Tek. Şb. Md.",
    "Ulaşım Hizmetleri Birimi",
    "Özel Erkek Öğr. Yurt Md.",
    "Evrak-Arşiv Birimi",
    "Kalite, Strateji ve Teknoloji Geliştirme Md."
  ];

  const adminRight = [
    "Öğrenci İşleri Daire Başkanlığı",
    "Bütçe ve Mali İşler Daire Başkanlığı",
    "Sağlık, Kültür ve Spor Daire Başkanlığı",
    "Özel Kız Öğr. Yurt Md.",
    "Destek ve Güvenlik Hizmetleri Şube Md."
  ];

  const adminSmall = [
    "Eğitim-Öğretim İşleri Müdürlüğü",
    "Kayıt Kabul Şefliği",
    "Bütçe ve Muhasebe Müd.",
    "Donatım Müdürlüğü",
    "Servis Hizmetleri Birimi",
    "Spor İşleri Müdürlüğü",
    "Tanıtım Müdürlüğü",
    "Sağlık Merkezi",
    "Telefon Santrali Birimi",
    "Kalite Birimi",
    "Strateji Birimi",
    "Teknoloji Geliştirme Birimi"
  ];

  return (
    <section className="organization-section" aria-label="Çankaya Üniversitesi Organizasyon Şeması">
      <div className="organization-scroll">
        <div className="organization-chart">
          <div className="org-top">
            <OrgNode tone="green" wide>Mütevelli Heyeti</OrgNode>
            <OrgNode tone="green" wide>Mütevelli Heyet Başkanı</OrgNode>
            <OrgNode tone="green" wide>Rektör</OrgNode>
          </div>

          <div className="org-governance">
            <OrgNode tone="blue" wide>Senato</OrgNode>
            <OrgNode tone="blue" wide>Yönetim Kurulu</OrgNode>
          </div>

          <div className="org-vice-row">
            <OrgNode tone="blue" wide>Rektör Yardımcısı</OrgNode>
            <OrgNode tone="blue" wide>Rektör Yardımcısı</OrgNode>
            <OrgNode tone="blue" wide>Genel Sekreter</OrgNode>
          </div>

          <div className="org-main-grid">
            <div className="org-academic">
              {academicColumns.map((column) => (
                <OrgColumn key={column.title} title={column.title} items={column.items} />
              ))}
            </div>

            <div className="org-admin">
              <div className="org-admin-col">
                {adminLeft.map((item) => <OrgNode key={item} small>{item}</OrgNode>)}
              </div>
              <div className="org-admin-col">
                {adminMiddle.map((item) => <OrgNode key={item}>{item}</OrgNode>)}
              </div>
              <div className="org-admin-col">
                {adminRight.map((item) => <OrgNode key={item}>{item}</OrgNode>)}
              </div>
              <div className="org-admin-col org-admin-small">
                {adminSmall.map((item) => <OrgNode key={item} small>{item}</OrgNode>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { assetUrl } from "../data/siteData.jsx";

const Announcements = [
  { title: "Sürekli Eğitim, Danışma, Araştırma ve Uygulama Merkezi", image: assetUrl("misc/sedam.jpg"), url: "https://sedam.cankaya.edu.tr/" },
  { title: "Çankaya Üniversitesi Spor Kulübü", image: assetUrl("misc/spor_kulubu.jpg"), url: "https://spor.cankaya.edu.tr/" },
  { title: "Times Higher Education", image: assetUrl("misc/the.jpg"), url: "https://www.timeshighereducation.com/world-university-rankings/cankaya-university" },
  { title: "Özel Arı Okulları", image: assetUrl("misc/ozel_ari_okullari.jpg"), url: "https://www.ariokullari.k12.tr/" },
  { title: "Arı Spor ve Dinlenme Tesisleri", image: assetUrl("misc/ari_tesis.jpg"), url: "https://www.arispor.com.tr/" },
  { title: "Petek Kız Öğrenci Evi", image: assetUrl("misc/petek.jpg"), url: "https://www.petekyurt.com.tr/" },
  { title: "European University Association", image: assetUrl("misc/eua.jpg"), url: "https://www.eua.eu/" }
];

export function MiscAnnouncements() {
  return (
    <section className="misc-section">
      <div className="container">
        <h2 className="misc-title">ÇEŞİTLİ DUYURULAR</h2>
        <div className="misc-notice">
          <a href="https://aday.cankaya.edu.tr/" target="_blank" rel="noopener noreferrer">
            5. Üniversite Tanıtım Günleri Daveti
          </a>
        </div>
        <a className="misc-all-link" href="https://www.cankaya.edu.tr/duyurular/" target="_blank" rel="noopener noreferrer">
          TÜMÜNÜ GÖR
        </a>

        <div className="misc-grid">
          {Announcements.map((item) => (
            <a className="misc-card" href={item.url} target="_blank" rel="noopener noreferrer" key={item.title}>
              <span className="misc-image"><img src={item.image} alt={item.title} loading="lazy" /></span>
              <strong>{item.title}</strong>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

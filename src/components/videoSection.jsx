import { Play } from "lucide-react";
import { BASE } from "../data/siteData.jsx";

export function VideoSection() {
  return (
    <section className="section container videos">
      <div className="section-title"><span></span><h2>VİDEOLARLA ÇANKAYA ÜNİVERSİTESİ</h2></div>
      <div className="video-grid">
        <a className="video-main" href="https://www.youtube.com/channel/UC-tjT4BTXFKG62681-EVtIg" target="_blank" rel="noopener noreferrer">
          <img src={`${BASE}img/kisa-tarihce.webp`} alt="Çankaya Üniversitesi kısa tarihçe" />
          <span className="play"><Play fill="currentColor" /></span>
        </a>
        <div className="video-side">
          <a href="https://www.youtube.com/channel/UC-tjT4BTXFKG62681-EVtIg" target="_blank" rel="noopener noreferrer">
            <img src={`${BASE}img/20.yil-belgeseli.webp`} alt="20. yıl belgeseli" /><Play />
          </a>
          <a href="https://www.youtube.com/channel/UC-tjT4BTXFKG62681-EVtIg" target="_blank" rel="noopener noreferrer">
            <img src={`${BASE}img/tanitim-filmi.webp`} alt="Tanıtım filmi" /><Play />
          </a>
        </div>
      </div>
    </section>
  );
}

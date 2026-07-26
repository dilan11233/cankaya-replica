import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BASE, assetUrl } from "../data/siteData.jsx";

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

export function Hero() {
  const [slide, setSlide] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setSlide(v => (v + 1) % slides.length), 5500);
    return () => clearInterval(id);
  }, []);
  const move = dir => setSlide((slide + dir + slides.length) % slides.length);
  return (
    <section className="hero">
      {slides.map((item, i) => (
        <img key={item.image} src={item.image} alt={item.alt} className={i === slide ? "active" : ""}/>
      ))}
      <button className="slider-btn prev" onClick={() => move(-1)}><ChevronLeft/></button>
      <button className="slider-btn next" onClick={() => move(1)}><ChevronRight/></button>
      <div className="dots">
        {slides.map((_, i) => <button key={i} className={i === slide ? "active" : ""} onClick={() => setSlide(i)}/>)}
      </div>
    </section>
  );
}

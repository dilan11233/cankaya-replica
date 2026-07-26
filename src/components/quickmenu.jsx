import { useState } from "react";
import { assetUrl } from "../data/siteData.jsx";
import { utilityLinks } from "../data/links.jsx";

export function QuickMenu() {
  const [open, setOpen] = useState(false);
  const links = ["WEB MAIL", "TELEFON REHBERİ", "ÖĞRENCİ BİLGİ SİSTEMİ", "AÇILAN DERSLER", "UZAKTAN EĞİTİM", "KAMPÜSTE YAŞAM", "KÜTÜPHANE PORTALI", "ULAŞIM"];

  return (
    <div
      className={`quick-menu-area ${open ? "open" : ""}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        className="quick-menu-trigger"
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label="Hızlı menü"
        aria-expanded={open}
      >
        <img src={assetUrl("logo.jpg")} alt="" />
      </button>
      <aside className={`quick-menu ${open ? "open" : ""}`}>
        {links.map((link) => (
          <a href={utilityLinks[link]} target="_blank" rel="noopener noreferrer" key={link}>
            {link}
          </a>
        ))}
      </aside>
    </div>
  );
}

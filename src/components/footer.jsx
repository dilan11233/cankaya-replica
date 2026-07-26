import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Youtube
} from "lucide-react";
import { assetUrl, navItems, slugify } from "../data/siteData.jsx";

export function Footer() {
  return (
    <footer>
      <div className="container footer-grid">
        <div>
          <img
            className="footer-logo"
            src={assetUrl("logo.jpg")}
            alt="Çankaya Üniversitesi"
          />
        </div>

        <div className="footer-links">
          {navItems.map((n) => (
            <a
              href={`#/${slugify(n.title)}`}
              key={n.title}
              className="footer-link"
            >
              {n.title}
            </a>
          ))}
        </div>

        <div>
          <h2>Merkez Kampüs</h2>
          <p>
            <MapPin size={16} /> Eskişehir Yolu 29. Km.
            <br />
            Yukarıyurtçu Mah. Mimar Sinan Cad. No:4
            <br />
            06815 Etimesgut / ANKARA
          </p>
          <p>
            <Phone size={15} /> 0 312 233 10 00
          </p>
        </div>

        <div>
          <h2>Balgat Kampüs</h2>
          <p>
            <MapPin size={16} /> Çukurambar Mah. Öğretmenler Cad. No:14
            <br />
            06530 Çankaya / ANKARA
          </p>
          <p>
            <Phone size={15} /> 0 312 284 45 00
          </p>
        </div>
      </div>

      <div className="container footer-bottom">
        <div className="socials">
          <Instagram />
          <Twitter />
          <Facebook />
          <Youtube />
          <Mail />
        </div>
      </div>
    </footer>
  );
}

import {
  Facebook,
  GraduationCap,
  Instagram,
  Mail,
  Search,
  Star,
  Twitter,
  UserRound,
  Youtube
} from "lucide-react";

export function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar-inner">
        <a className="candidate" href="https://aday.cankaya.edu.tr/" target="_blank" rel="noopener noreferrer">
          <span className="candidate-icon" aria-hidden="true">
            <GraduationCap className="candidate-cap" />
            <UserRound className="candidate-person" />
            <Star className="candidate-star" />
          </span>
          <span>ADAY ÖĞRENCİ GİRİŞİ</span>
        </a>
        <div className="top-actions">
          <div className="socials header-socials" aria-label="Sosyal medya bağlantıları">
            <a href="https://www.instagram.com/cankayauniversitesi/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram /></a>
            <a href="https://twitter.com/cankayauniv" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><Twitter /></a>
            <a href="https://www.facebook.com/cankayauniversitesi" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook /></a>
            <a href="https://www.youtube.com/channel/UC-tjT4BTXFKG62681-EVtIg" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><Youtube /></a>
            <a href="mailto:webmaster@cankaya.edu.tr" aria-label="E-posta"><Mail /></a>
          </div>
          <div className="search-box"><input aria-label="Sitede ara" /><Search size={18} /></div>
          <span className="lang">EN</span>
        </div>
      </div>
    </div>
  );
}

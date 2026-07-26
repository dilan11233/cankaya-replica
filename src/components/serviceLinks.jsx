import {
  BadgeCheck,
  CalendarDays,
  Globe2,
  GraduationCap,
  MonitorCog,
  UserRound
} from "lucide-react";

const serviceLinks = [
  {
    label: "ADAY ÖĞRENCİLER",
    url: "https://aday.cankaya.edu.tr/",
    Icon: GraduationCap
  },
  {
    label: "ULUSLARARASI ÖĞRENCİLER",
    url: "https://iro.cankaya.edu.tr/",
    Icon: Globe2
  },
  {
    label: "ÖĞRENCİ İŞLERİ",
    url: "https://oim.cankaya.edu.tr/",
    Icon: UserRound
  },
  {
    label: "ÖĞRENCİ BİLGİ SİSTEMİ (OBS)",
    url: "https://sql.cankaya.edu.tr/",
    Icon: MonitorCog
  },
  {
    label: "AKADEMİK TAKVİM",
    url: "https://www.cankaya.edu.tr/akademik_takvim/index.php",
    Icon: CalendarDays
  },
  {
    label: "KALİTE GÜVENCE SİSTEMİ",
    url: "https://kalite.cankaya.edu.tr/",
    Icon: BadgeCheck
  }
];

export function ServiceLinks() {
  return (
    <section className="service-links-section" aria-label="Öğrenci hizmetleri">
      <div className="container service-links-grid">
        {serviceLinks.map(({ label, url, Icon }) => (
          <a
            className="service-link-card"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            key={label}
          >
            <Icon aria-hidden="true" />
            <span>{label}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

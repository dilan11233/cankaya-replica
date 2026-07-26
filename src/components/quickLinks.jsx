import { quickLinks } from "../data/siteData.jsx";

export function QuickLinks() {
  return (
    <section className="quick-section">
      <div className="container quick-grid">
        {quickLinks.map(([label, Icon]) => (
          <a href="#/" className="quick-card" key={label}>
            <Icon size={34}/><span>{label}</span>
          </a>
        ))}
      </div>
    </section>
  );
}




import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { BASE, navItems, slugify } from "../data/siteData.jsx";
import { externalLinks } from "../data/links.jsx";

export function Header({ currentPage }) {
  const [mobile, setMobile] = useState(false);
  const [active, setActive] = useState(null);

  const go = () => {
    setActive(null);
    setMobile(false);
  };

  const renderMenuLink = (link) => {
    const slug = slugify(link);
    const externalUrl = externalLinks[slug];

    const handleClick = (event) => {
      if (externalUrl) {
        event.preventDefault();
        window.open(externalUrl, "_blank", "noopener,noreferrer");
      }
      go();
    };

    return (
      <a href={externalUrl || `#/${slug}`} onClick={handleClick} key={link}>
        {link}
      </a>
    );
  };

  const renderGroup = (group) => (
    <div className="mega-group" key={group.title || group.links[0]}>
      {group.title && (
        <>
          <h3>
            {externalLinks[slugify(group.title)]
              ? renderMenuLink(group.title)
              : group.title}
          </h3>
          <span className="title-line"></span>
        </>
      )}
      {group.links.map(renderMenuLink)}
    </div>
  );

  return (
    <header>
      <div className="container header-inner">
        <a href="#/" className="logo" onClick={go}>
          <img src={`${BASE}img/logo.png`} alt="Çankaya Üniversitesi" />
        </a>
        <button className="menu-button" onClick={() => setMobile(!mobile)} aria-label="Menü">
          {mobile ? <X /> : <Menu />}
        </button>
        <nav className={mobile ? "open" : ""}>
          {navItems.map((item, index) => (
            <div
              className="nav-item"
              key={item.title}
              onMouseEnter={() => setActive(index)}
              onMouseLeave={() => setActive(null)}
            >
              <a
                className={`nav-title ${currentPage?.parent === item.title ? "active" : ""}`}
                href={`#/${slugify(item.title)}`}
                onClick={go}
              >
                {item.title}
              </a>
              <button
                className="nav-toggle"
                onClick={() => setActive(active === index ? null : index)}
                aria-label={`${item.title} alt menü`}
              >
                <ChevronDown size={14} />
              </button>
              <div className={`mega ${active === index ? "show" : ""}`}>
                <div className="mega-inner">
                  <div className="mega-content">
                    {item.title === "AKADEMİK BİRİMLER" ? (
                      <>
                        <div className="mega-column">{item.groups.slice(0, 3).map(renderGroup)}</div>
                        <div className="mega-column">{item.groups.slice(3, 5).map(renderGroup)}</div>
                        <div className="mega-column">{item.groups.slice(5).map(renderGroup)}</div>
                      </>
                    ) : (
                      item.groups.map(renderGroup)
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </nav>
      </div>
    </header>
  );
}

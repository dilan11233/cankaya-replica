
export function ContentPage({ page }) {
  const details = pageDetails[page.slug];
  const fallbackLinks = page.type === "section"
    ? page.groups.flatMap((group) => group.links)
    : [];
  const links = details?.links || fallbackLinks;
  const paragraphs = details?.paragraphs || [];

  return (
    <>
      <SubpageHero title={details?.title || page.title}/>
      <main className="subpage-content">
        <div className="subpage-inner">
          {paragraphs.length > 0 && (
            <article className="subpage-text">
              {paragraphs.map((paragraph, index) => {
            if (paragraph?.type === "image") {
              return (
                <figure className="ranking-image" key={`${paragraph.src}-${index}`}>
                  <img
                    src={paragraph.src.startsWith("/") ? assetUrl(paragraph.src) : paragraph.src}
                    alt={paragraph.alt}
                    loading="lazy"
                  />
                </figure>
              );
            }

            if (paragraph?.type === "heading") {
              return (
                <h2 className="subpage-section-title" key={`${paragraph.text}-${index}`}>
                  {paragraph.text}
                </h2>
              );
            }

            const text = paragraph?.text || paragraph;
            const parts = text.split(":");

            if (parts.length > 1) {
            return (
          <p key={`${text}-${index}`}>
        <strong>{parts[0]}:</strong>
        {parts.slice(1).join(":")}
      </p>
    );
  }

  return <p key={`${text}-${index}`}>{text}</p>;
})}
            </article>
          )}

          {links.length > 0 && (
            <ul className="subpage-list">
              {links.map((link) => (
                <li key={link}>
                  <a
                    href={externalLinks[slugify(link)] || (pageMap[slugify(link)] ? `#/${slugify(link)}` : "#/")}
                    onClick={(event) => {
                      const url = externalLinks[slugify(link)];
                      if (url) {
                        event.preventDefault();
                        window.open(url, "_blank", "noopener,noreferrer");
                      }
                    }}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          )}

          {details?.chart === "organization" && <OrganizationChart />}
        </div>
      </main>
    </>
  );
}
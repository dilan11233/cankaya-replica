import { cards } from "../data/siteData.jsx";

export function InfoCards() {
  return (
    <section className="section container cards-grid">
      {cards.map((card, index) => {
        return (
          <article className="info-card" key={card.title}>
            <div className={`card-visual visual-${index}`}>
              <img src={card.image} alt={`${card.title} görseli`}/>
            </div>
            <div className="card-body">
              <h2>{card.title}</h2>
              <ul>{card.items.map((item, itemIndex) => <li key={`${item}-${itemIndex}`}><a href="#/">{item}</a></li>)}</ul>
              <a href="#/" className="all-link">TÜMÜNÜ GÖR</a>
            </div>
          </article>
        );
      })}
    </section>
  );
}



import { assetUrl } from "../data/siteData.jsx";

export function SubpageHero({ title }) {
  return (
    <section className="subpage-hero" style={{ backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.78), rgba(255, 255, 255, 0.78)), url("${assetUrl("arka-plan.jpg")}")` }}>
      <h1>{title}</h1>
    </section>
  );
}

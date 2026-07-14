import Link from "next/link";

export default function PageHero({ eyebrow, title, text, image, primaryHref = "/request-quote" }) {
  return (
    <section className="page-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(6, 40, 66, 0.86), rgba(6, 40, 66, 0.34)), url(${image})` }}>
      <div className="page-hero-content">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{text}</p>
        <div className="hero-actions">
          <Link className="btn btn-primary" href={primaryHref}>Get Free Quote →</Link>
          <Link className="btn btn-secondary" href="/services">Our Services</Link>
        </div>
      </div>
    </section>
  );
}

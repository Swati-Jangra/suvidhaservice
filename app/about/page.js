import Image from "next/image";
import PageHero from "@/components/PageHero";

export const metadata = { title: "About Us | Suvidaha Services & Engineers" };

export default function AboutPage() {
  const features = [
    ["Experience", "Seasoned teams for residential, commercial, industrial, and renovation work."],
    ["Quality Assurance", "Material checks, site supervision, and documented quality standards."],
    ["Certified Engineers", "Structural, civil, electrical, and interior professionals for each phase."],
    ["Modern Equipment", "Efficient tools and equipment that improve speed, safety, and precision."],
    ["Affordable Pricing", "Transparent estimates with practical options for different budgets."],
    ["Customer Satisfaction", "Timely updates, responsive support, and a confident handover experience."]
  ];

  return (
    <main>
      <PageHero
        eyebrow="About Us"
        title="A construction partner built around quality, clarity, and trust."
        text="We combine civil engineering discipline, interior design taste, electrical safety, and practical project management."
        image="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1800&q=88"
      />
      <section className="section">
        <div className="about-grid">
          <div className="about-image">
            <Image src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=85" alt="Construction engineers on site" width={1200} height={780} />
          </div>
          <div className="mission-stack">
            <article><span className="card-icon">⌖</span><h3>Mission</h3><p>To deliver dependable construction and design services with clear communication, quality materials, and measurable progress.</p></article>
            <article><span className="card-icon">◎</span><h3>Vision</h3><p>To become a trusted engineering partner for families, builders, and businesses looking for premium, future-ready spaces.</p></article>
          </div>
        </div>
        <div className="feature-grid">
          {features.map(([title, text]) => <article className="feature-card" key={title}><span className="card-icon">✓</span><h3>{title}</h3><p>{text}</p></article>)}
        </div>
        <div className="timeline">
          <div><span>2009</span><p>Started with local civil and construction work.</p></div>
          <div><span>2014</span><p>Expanded into interiors and renovation services.</p></div>
          <div><span>2019</span><p>Built specialized electrical and automation teams.</p></div>
          <div><span>2026</span><p>Delivering end-to-end engineering and ready-home solutions.</p></div>
        </div>
      </section>
    </main>
  );
}

import Link from "next/link";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import ServiceGrid from "@/components/ServiceGrid";
import ProjectGrid from "@/components/ProjectGrid";
import PropertyFilters from "@/components/PropertyFilters";
import GalleryLightbox from "@/components/GalleryLightbox";
import TestimonialSlider from "@/components/TestimonialSlider";

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">Construction | Civil Work | Interior Design | Electrical Solutions</p>
          <h1>Building Your Dreams with Quality Engineering</h1>
          <p className="hero-copy">
            From foundation to finishing, Suvidaha Services & Engineers delivers modern buildings,
            elegant interiors, reliable electrical systems, and move-in-ready homes with disciplined
            project execution.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" href="/request-quote">Get Free Quote →</Link>
            <Link className="btn btn-secondary" href="/services">Our Services</Link>
          </div>
        </div>
        <div className="stats-panel">
          <div><strong>500+</strong><p>Projects Completed</p></div>
          <div><strong>15+</strong><p>Years Experience</p></div>
          <div><strong>100+</strong><p>Happy Clients</p></div>
          <div><strong>40+</strong><p>Expert Engineers</p></div>
        </div>
      </section>

      <section className="section about-section">
        <SectionHeading eyebrow="About Us" title="Engineering trust into every square foot.">
          We are a multidisciplinary construction company focused on durable civil work, precise
          finishing, safe electrical installations, and thoughtful interiors.
        </SectionHeading>
        <div className="about-grid">
          <div className="about-image">
            <Image
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=85"
              alt="Engineers reviewing plans at a construction site"
              width={1200}
              height={780}
            />
          </div>
          <div className="mission-stack">
            <article><span className="card-icon">⌖</span><h3>Mission</h3><p>To deliver dependable construction and design services with clear communication, quality materials, and measurable progress.</p></article>
            <article><span className="card-icon">◎</span><h3>Vision</h3><p>To become a trusted engineering partner for families, builders, and businesses looking for premium, future-ready spaces.</p></article>
          </div>
        </div>
      </section>

      <section className="section service-section">
        <SectionHeading eyebrow="Services" title="Complete solutions from structure to style.">
          Choose one expert team for construction, interiors, civil engineering, electrical work,
          ready-to-move homes, and renovations.
        </SectionHeading>
        <ServiceGrid />
      </section>

      <section className="section">
        <SectionHeading eyebrow="Projects" title="Selected work across construction, interiors, and electrical systems." />
        <ProjectGrid />
      </section>

      <section className="section property-section">
        <SectionHeading eyebrow="Ready To Move Houses" title="Luxury homes ready for possession and site visits." />
        <PropertyFilters />
      </section>

      <section className="section">
        <SectionHeading eyebrow="Gallery" title="Construction, interiors, electrical work, civil projects, offices, and luxury homes." />
        <GalleryLightbox />
      </section>

      <section className="section testimonial-section">
        <SectionHeading eyebrow="Testimonials" title="Clients trust our planning, finish, and follow-through." />
        <TestimonialSlider />
      </section>
    </main>
  );
}

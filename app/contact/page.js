import PageHero from "@/components/PageHero";
import FormStatus from "@/components/FormStatus";
import { company } from "@/data/content";

export const metadata = { title: "Contact | Suvidaha Services & Engineers" };

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contact"
        title="Visit, call, email, WhatsApp, or send a project enquiry."
        text="Connect with our team for construction, interior design, electrical work, renovation, and ready-home visits."
        image="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=88"
      />
      <section className="section contact-section">
        <div className="contact-grid">
          <div className="contact-info">
            <article><span className="card-icon">⌖</span><div><h3>Company Address</h3><p>{company.address}</p></div></article>
            <article><span className="card-icon">☎</span><div><h3>Phone</h3><p>{company.phone}</p></div></article>
            <article><span className="card-icon">@</span><div><h3>Email</h3><p>{company.email}</p></div></article>
            <article><span className="card-icon">◷</span><div><h3>Working Hours</h3><p>{company.hours}</p></div></article>
            <div className="quick-actions">
              <a className="btn btn-primary" href={`https://wa.me/${company.phoneHref}`}>WhatsApp</a>
              <a className="btn btn-secondary" href={`tel:${company.phoneHref}`}>Call Now</a>
              <a className="btn btn-secondary" href={`mailto:${company.email}`}>Email</a>
            </div>
          </div>
          <FormStatus action="/api/contact" successText="Contact enquiry received.">
            <input name="name" type="text" placeholder="Name" required />
            <input name="email" type="email" placeholder="Email" required />
            <input name="phone" type="tel" placeholder="Phone" />
            <textarea name="message" placeholder="How can we help?" />
            <button className="btn btn-primary" type="submit">Send Message</button>
          </FormStatus>
        </div>
        <div className="map-frame" aria-label="Google Maps area">
          <iframe
            title="Suvidaha Services & Engineers map"
            src="https://www.google.com/maps?q=New%20Delhi%20India&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </main>
  );
}

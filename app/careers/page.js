import PageHero from "@/components/PageHero";
import FormStatus from "@/components/FormStatus";

export const metadata = { title: "Careers | Suvidaha Services & Engineers" };

export default function CareersPage() {
  return (
    <main>
      <PageHero
        eyebrow="Careers"
        title="Join a team that builds with precision and pride."
        text="We hire site engineers, interior designers, electrical supervisors, and skilled project professionals."
        image="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1800&q=88"
      />
      <section className="section career-layout">
        <div className="job-list">
          <article><h3>Site Engineer</h3><p>3+ years experience in residential or commercial construction.</p><span>Full Time</span></article>
          <article><h3>Interior Designer</h3><p>Portfolio in modular kitchens, wardrobes, offices, and luxury homes.</p><span>Full Time</span></article>
          <article><h3>Electrical Supervisor</h3><p>Experience in wiring, panels, industrial electrical, and safety checks.</p><span>Contract</span></article>
        </div>
        <FormStatus action="/api/careers" successText="Application received.">
          <h3>Apply Now</h3>
          <input name="name" type="text" placeholder="Name" required />
          <input name="phone" type="tel" placeholder="Phone" required />
          <input name="email" type="email" placeholder="Email" required />
          <input name="experience" type="text" placeholder="Experience" />
          <textarea name="message" placeholder="Message" />
          <label className="file-input"><span>Upload Resume</span><input name="resume" type="file" /></label>
          <button className="btn btn-primary" type="submit">Submit Application</button>
        </FormStatus>
      </section>
    </main>
  );
}

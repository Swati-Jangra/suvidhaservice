import PageHero from "@/components/PageHero";
import FormStatus from "@/components/FormStatus";

export const metadata = { title: "Request Quote | Suvidaha Services & Engineers" };

export default function RequestQuotePage() {
  return (
    <main>
      <PageHero
        eyebrow="Request Quote"
        title="Share your project details and get a planned response."
        text="Tell us the project type, budget, city, timeline, and drawings so our team can guide the next step."
        image="https://images.unsplash.com/photo-1581091870622-1e7e12b55728?auto=format&fit=crop&w=1800&q=88"
      />
      <section className="section quote-section">
        <FormStatus action="/api/quote" className="quote-form" successText="Quote request received.">
          <input name="fullName" type="text" placeholder="Full Name" required />
          <input name="email" type="email" placeholder="Email" required />
          <input name="phone" type="tel" placeholder="Phone" required />
          <input name="city" type="text" placeholder="City" />
          <select name="projectType" required>
            <option value="">Project Type</option>
            <option>Construction</option>
            <option>Interior</option>
            <option>Civil</option>
            <option>Electrical</option>
            <option>Ready House</option>
          </select>
          <input name="budget" type="text" placeholder="Budget" />
          <input name="startDate" type="date" aria-label="Start Date" />
          <textarea name="message" placeholder="Message" />
          <label className="file-input"><span>Upload Drawing</span><input name="drawing" type="file" /></label>
          <button className="btn btn-primary" type="submit">Submit Request</button>
        </FormStatus>
      </section>
    </main>
  );
}

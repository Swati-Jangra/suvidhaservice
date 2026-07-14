import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import TestimonialSlider from "@/components/TestimonialSlider";

export const metadata = { title: "Testimonials | Suvidaha Services & Engineers" };

export default function TestimonialsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Testimonials"
        title="Client feedback from homes, offices, and industrial projects."
        text="Reviews from customers who trusted us with construction, interiors, renovation, and electrical delivery."
        image="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=88"
      />
      <section className="section testimonial-section">
        <SectionHeading eyebrow="Reviews" title="Clients trust our planning, finish, and follow-through." />
        <TestimonialSlider />
      </section>
    </main>
  );
}

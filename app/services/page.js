import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import ServiceGrid from "@/components/ServiceGrid";

export const metadata = { title: "Services | Suvidaha Services & Engineers" };

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Services"
        title="Construction, civil, interiors, electrical, ready homes, and renovation."
        text="A complete engineering and design team for projects that need strong execution and premium finishing."
        image="https://images.unsplash.com/photo-1508450859948-4e04fabaa4ea?auto=format&fit=crop&w=1800&q=88"
      />
      <section className="section service-section">
        <SectionHeading eyebrow="What We Do" title="Specialized teams for every project phase." />
        <ServiceGrid />
      </section>
    </main>
  );
}

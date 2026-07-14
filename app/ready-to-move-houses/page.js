import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import PropertyFilters from "@/components/PropertyFilters";

export const metadata = { title: "Ready To Move Houses | Suvidaha Services & Engineers" };

export default function ReadyHomesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Ready To Move Houses"
        title="Luxury flats, villas, independent houses, apartments, and builder floors."
        text="Filter by budget, location, and property type, then book a site visit for the home that fits your plan."
        image="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=88"
      />
      <section className="section property-section">
        <SectionHeading eyebrow="Available Properties" title="Move-in-ready homes with practical details." />
        <PropertyFilters />
      </section>
    </main>
  );
}

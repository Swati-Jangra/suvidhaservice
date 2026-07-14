import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import GalleryLightbox from "@/components/GalleryLightbox";

export const metadata = { title: "Gallery | Suvidaha Services & Engineers" };

export default function GalleryPage() {
  return (
    <main>
      <PageHero
        eyebrow="Gallery"
        title="Real visual references from construction, interiors, electrical, and civil work."
        text="Browse project imagery and open each photo in a clean lightbox view."
        image="https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1800&q=88"
      />
      <section className="section">
        <SectionHeading eyebrow="Project Gallery" title="Construction, interiors, offices, electrical, and luxury homes." />
        <GalleryLightbox />
      </section>
    </main>
  );
}

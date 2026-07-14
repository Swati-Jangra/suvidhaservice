import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import ProjectGrid from "@/components/ProjectGrid";

export const metadata = { title: "Projects | Suvidaha Services & Engineers" };

export default function ProjectsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Projects"
        title="Commercial, residential, interior, civil, and electrical projects."
        text="Explore representative work across building construction, premium interiors, and technical service delivery."
        image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=88"
      />
      <section className="section">
        <SectionHeading eyebrow="Selected Work" title="Built with planning, engineering, and finish quality." />
        <ProjectGrid />
      </section>
    </main>
  );
}

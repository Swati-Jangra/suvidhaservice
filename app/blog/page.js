import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import BlogFilter from "@/components/BlogFilter";

export const metadata = { title: "Blog | Suvidaha Services & Engineers" };

export default function BlogPage() {
  return (
    <main>
      <PageHero
        eyebrow="Blog"
        title="Construction tips, interior ideas, safety notes, and home buying guidance."
        text="Search by topic or filter articles by construction, interiors, electrical safety, and buying advice."
        image="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1800&q=88"
      />
      <section className="section">
        <SectionHeading eyebrow="Insights" title="Useful ideas for better spaces and smarter decisions." />
        <BlogFilter />
      </section>
    </main>
  );
}

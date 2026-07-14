import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/content";

export default function ProjectGrid() {
  return (
    <div className="project-masonry">
      {projects.map((project) => (
        <article className={`project-card ${project.tall ? "tall" : ""}`} key={project.title}>
          <Image src={project.image} alt={project.title} width={900} height={720} />
          <div>
            <span>{project.type}</span>
            <h3>{project.title}</h3>
            <p>{project.location} | {project.year}</p>
            <p>{project.description}</p>
            <Link href="/contact">View Details</Link>
          </div>
        </article>
      ))}
    </div>
  );
}

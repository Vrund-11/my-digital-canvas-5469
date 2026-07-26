import { Link } from "@tanstack/react-router";
import { PROJECTS } from "@/lib/portfolio-data";
import { ProjectCard } from "./ProjectCard";

export function ProjectsPreview() {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-24">
      <div className="text-center">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-gradient">
          My Latest Projects
        </h2>
        <p className="mt-4 text-accent2 max-w-2xl mx-auto">
          Real production apps — internships, freelance client work, and personal builds.
        </p>
      </div>

      <div className="mt-14 card-3d p-6 sm:p-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROJECTS.slice(0, 3).map((p, i) => (
            <ProjectCard key={p.title} p={p} index={i} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            to="/projects"
            className="btn-gradient rounded-full px-7 py-3 font-semibold inline-block"
          >
            See all projects
          </Link>
        </div>
      </div>
    </section>
  );
}

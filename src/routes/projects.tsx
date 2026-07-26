import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ProjectCard } from "@/components/ProjectCard";
import { PROJECTS } from "@/lib/portfolio-data";

export const Route = createFileRoute("/projects")({
  component: ProjectsPage,
  head: () => ({
    meta: [
      { title: "Projects — Vrund Upadhyay" },
      { name: "description", content: "Selected projects by Vrund Upadhyay — Canovet, Hubbl, Postik Aahar, Coologs, Talk2Hire, and more." },
      { property: "og:title", content: "Projects — Vrund Upadhyay" },
      { property: "og:description", content: "A closer look at production apps and personal builds." },
    ],
  }),
});

function ProjectsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center">
          <h1 className="text-5xl sm:text-6xl font-extrabold text-gradient">
            My Projects
          </h1>
          <p className="mt-5 text-accent2 max-w-2xl mx-auto text-lg">
            Every project below is real work — internships, client deliveries, and personal builds. Case-study details included.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-6">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.title} p={p} index={i} showAll />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}

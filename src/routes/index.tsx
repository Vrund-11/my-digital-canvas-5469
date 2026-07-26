import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { TechStack } from "@/components/TechStack";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { ProjectsPreview } from "@/components/ProjectsPreview";
import { LetsConnect } from "@/components/LetsConnect";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        <Hero />
        <About />
        <TechStack />
        <Experience />
        <ProjectsPreview />
        <LetsConnect />
      </main>
      <Footer />
    </div>
  );
}

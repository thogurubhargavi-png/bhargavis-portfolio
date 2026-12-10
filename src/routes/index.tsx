import { createFileRoute } from "@tanstack/react-router";
import { About, Skills } from "@/components/portfolio/AboutSkills";
import { Contact, Footer } from "@/components/portfolio/Contact";
import { Hero } from "@/components/portfolio/Hero";
import { Certifications, Education, Experience } from "@/components/portfolio/Journey";
import { Projects } from "@/components/portfolio/Projects";
import { SiteNav } from "@/components/portfolio/SiteNav";

const title = "Thoguru Bhargavi — Software Developer & Data Analytics Portfolio";
const description =
  "Portfolio of Thoguru Bhargavi, an aspiring software developer and data analytics enthusiast: projects, technical skills, internship experience, education and certifications.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

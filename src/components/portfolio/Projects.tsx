import { Check, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { projects, type Project } from "@/lib/portfolio-data";
import { GithubIcon, Reveal, Section } from "./primitives";

function RoutesVisual() {
  return (
    <svg viewBox="0 0 400 240" className="size-full" role="img" aria-label="Diagram comparing a route before and after optimization">
      <g className="stroke-border" strokeWidth="1">
        {[60, 120, 180].map((y) => (
          <line key={y} x1="0" x2="400" y1={y} y2={y} />
        ))}
        {[80, 160, 240, 320].map((x) => (
          <line key={x} y1="0" y2="240" x1={x} x2={x} />
        ))}
      </g>
      <path
        d="M50 190 L120 60 L200 170 L280 50 L350 110"
        fill="none"
        className="stroke-muted-foreground/50"
        strokeWidth="3"
        strokeDasharray="7 7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M50 190 C130 170 170 130 220 120 S310 120 350 110"
        fill="none"
        className="stroke-primary"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {[
        [120, 60],
        [200, 170],
        [280, 50],
        [220, 120],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="5" className="fill-card stroke-primary-glow" strokeWidth="2.5" />
      ))}
      <circle cx="50" cy="190" r="9" className="fill-primary" />
      <circle cx="350" cy="110" r="9" className="fill-primary" />
      <circle cx="350" cy="110" r="16" className="fill-primary/20" />
    </svg>
  );
}

function AnalyticsVisual() {
  const bars = [70, 110, 85, 140, 120, 165];
  return (
    <svg viewBox="0 0 400 240" className="size-full" aria-hidden="true">
      {bars.map((h, i) => (
        <rect key={i} x={60 + i * 50} y={200 - h} width="30" height={h} rx="8" className="fill-primary-glow/35" />
      ))}
      <line x1="40" x2="360" y1="200" y2="200" className="stroke-border" strokeWidth="2" />
      <path
        d="M75 140 L125 105 L175 125 L225 70 L275 88 L325 45"
        fill="none"
        className="stroke-primary/60"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ProjectVisual({ project }: { project: Project }) {
  if (project.visual === "screenshot" && project.image) {
    return (
      <img
        src={project.image}
        alt={`Screenshot of ${project.title}`}
        width={1280}
        height={800}
        loading="lazy"
        decoding="async"
        className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
      />
    );
  }
  return project.visual === "routes" ? <RoutesVisual /> : <AnalyticsVisual />;
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card-lift group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-secondary">
        <ProjectVisual project={project} />
        {project.comingSoon ? (
          <span className="absolute left-4 top-4 rounded-full bg-gradient-primary px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary-foreground shadow-soft">
            Coming Soon
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-display text-2xl font-medium leading-snug text-foreground">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        {project.features ? (
          <ul className="mt-4 grid gap-2">
            {project.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-foreground">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" /> <span>{f}</span>
              </li>
            ))}
          </ul>
        ) : null}
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <li key={t} className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
              {t}
            </li>
          ))}
        </ul>
        {project.liveUrl || project.githubUrl ? (
          <div className="mt-auto flex flex-wrap gap-3 pt-6">
            {project.liveUrl ? (
              <Button asChild variant="gradient" className="rounded-full">
                <a href={project.liveUrl} target="_blank" rel="noreferrer">
                  Live Demo <ExternalLink />
                </a>
              </Button>
            ) : null}
            {project.githubUrl ? (
              <Button asChild variant="soft" className="rounded-full">
                <a href={project.githubUrl} target="_blank" rel="noreferrer">
                  <GithubIcon /> {project.githubLabel ?? "GitHub"}
                </a>
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Practical projects, built to solve real problems."
    >
      <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 90} className="h-full">
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

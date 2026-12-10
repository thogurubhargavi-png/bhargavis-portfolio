import { BookOpen, Braces, Code2, Database, LineChart, Puzzle, Users, Wrench, Boxes } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { interests, profile, skillGroups } from "@/lib/portfolio-data";
import { Reveal, Section } from "./primitives";

const interestIcons: LucideIcon[] = [Code2, Puzzle, LineChart, Database, BookOpen];
const skillIcons: Record<(typeof skillGroups)[number]["icon"], LucideIcon> = {
  code: Braces,
  concepts: Boxes,
  tools: Wrench,
  people: Users,
};

export function About() {
  return (
    <Section id="about" eyebrow="About Me" title="Curious, dedicated and always learning.">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <Reveal>
          <p className="text-lg leading-relaxed text-muted-foreground">{profile.about}</p>
        </Reveal>
        <ul className="grid gap-3 sm:grid-cols-2">
          {interests.map((label, i) => {
            const Icon = interestIcons[i] ?? Code2;
            return (
              <li key={label}>
                <Reveal delay={i * 70}>
                  <div className="card-lift flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-soft">
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                      <Icon className="size-5" />
                    </span>
                    <span className="min-w-0 text-sm font-semibold text-foreground">{label}</span>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Technical Skills"
      title="The toolkit I build and analyse with."
      className="bg-gradient-soft"
    >
      <div className="grid gap-6 md:grid-cols-2">
        {skillGroups.map((group, i) => {
          const Icon = skillIcons[group.icon];
          return (
            <Reveal key={group.title} delay={i * 80}>
              <article className="card-lift h-full rounded-3xl border border-border bg-card p-7 shadow-soft sm:p-8">
                <div className="mb-6 flex items-center gap-4">
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-soft">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="font-display text-2xl font-medium text-foreground">{group.title}</h3>
                </div>
                <ul className="flex flex-wrap gap-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-border bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground transition-colors hover:border-primary/40 hover:bg-accent"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

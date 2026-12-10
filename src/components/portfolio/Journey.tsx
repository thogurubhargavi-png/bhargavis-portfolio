import { Award, Briefcase, ExternalLink, GraduationCap, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { achievements, certifications, education, experience } from "@/lib/portfolio-data";
import { Reveal, Section } from "./primitives";

type Entry = { title: string; org: string; meta: string; description?: string };

function Timeline({ entries, icon: Icon }: { entries: Entry[]; icon: LucideIcon }) {
  return (
    <ol className="relative grid gap-8 border-l-2 border-border pl-8 sm:pl-10">
      {entries.map((e, i) => (
        <li key={e.title} className="relative">
          <span className="absolute -left-[3.05rem] top-5 inline-flex size-9 items-center justify-center rounded-full bg-gradient-primary text-primary-foreground shadow-soft ring-4 ring-background sm:-left-[3.55rem]">
            <Icon className="size-4" />
          </span>
          <Reveal delay={i * 90}>
            <article className="card-lift rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-display text-xl font-medium leading-snug text-foreground sm:text-2xl">
                    {e.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-secondary-foreground">{e.org}</p>
                </div>
                <span className="shrink-0 rounded-full bg-accent px-3.5 py-1.5 text-xs font-semibold text-accent-foreground">
                  {e.meta}
                </span>
              </div>
              {e.description ? (
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{e.description}</p>
              ) : null}
            </article>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

export function Experience() {
  return (
    <Section id="experience" eyebrow="Internship Experience" title="Hands-on exposure to data and business." className="bg-gradient-soft">
      <div className="max-w-3xl">
        <Timeline entries={experience} icon={Briefcase} />
      </div>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Academic background.">
      <div className="max-w-3xl">
        <Timeline entries={education} icon={GraduationCap} />
      </div>
    </Section>
  );
}

export function Certifications() {
  return (
    <Section id="certifications" eyebrow="Certifications" title="Learning, certified." className="bg-gradient-soft">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c, i) => (
          <Reveal key={c.title} delay={i * 70} className="h-full">
            <article className="card-lift flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
              {c.image ? (
                <img
                  src={c.image}
                  alt={`${c.title} certificate`}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full border-b border-border object-cover"
                />
              ) : null}
              <div className="flex flex-1 flex-col gap-4 p-6">
                <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                  <Award className="size-5" />
                </span>
                <h3 className="font-display text-xl font-medium leading-snug text-foreground">{c.title}</h3>
                {c.url ? (
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    View certificate <ExternalLink className="size-4" />
                  </a>
                ) : null}
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-20">
        <Reveal>
          <h3 className="mb-6 font-display text-2xl font-medium text-foreground sm:text-3xl">
            Achievements and Activities
          </h3>
        </Reveal>
        <ul className="grid gap-5 md:grid-cols-2">
          {achievements.map((a, i) => (
            <li key={a}>
              <Reveal delay={i * 80} className="h-full">
                <div className="flex h-full items-start gap-4 rounded-3xl border border-border bg-card p-6 shadow-soft">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground">
                    <Sparkles className="size-5" />
                  </span>
                  <p className="min-w-0 text-sm leading-relaxed text-foreground">{a}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

import { ArrowRight, Download, Mail } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { profile } from "@/lib/portfolio-data";
import { GithubIcon, LinkedinIcon } from "./primitives";

function ResumeButton() {
  if (profile.resumeUrl) {
    return (
      <Button asChild variant="soft" size="pill">
        <a href={profile.resumeUrl} download>
          <Download /> Download Resume
        </a>
      </Button>
    );
  }
  return (
    <Button
      variant="soft"
      size="pill"
      onClick={() => toast("Resume coming soon", { description: "The PDF will be available here shortly." })}
    >
      <Download /> Download Resume
    </Button>
  );
}

const codeLines: { key: string; value: string }[] = [
  { key: "role", value: '"Aspiring Software Developer"' },
  { key: "focus", value: '["Software Development", "Data Analytics"]' },
  { key: "languages", value: '["Java", "Python", "SQL"]' },
  { key: "tools", value: '["Power BI", "MySQL", "Git"]' },
];

export function Hero() {
  return (
    <section id="home" className="relative -mt-16 overflow-hidden bg-gradient-soft px-5 pt-16 sm:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 size-[28rem] rounded-full bg-primary-glow/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-24 size-[24rem] rounded-full bg-accent blur-3xl"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 py-20 md:py-28 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:py-36">
        <div className="rise-in min-w-0">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary backdrop-blur">
            <span className="size-1.5 rounded-full bg-primary" /> Portfolio
          </p>
          <h1 className="font-display text-5xl font-medium leading-[1.05] tracking-tight text-foreground sm:text-6xl md:text-7xl">
            Thoguru <span className="text-gradient">Bhargavi</span>
          </h1>
          <p className="mt-6 text-lg font-semibold text-secondary-foreground sm:text-xl">
            {profile.headline}
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {profile.intro}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild variant="gradient" size="pill">
              <a href="#projects">
                View Projects <ArrowRight />
              </a>
            </Button>
            <ResumeButton />
            <Button asChild variant="ghost" size="pill">
              <a href="#contact">
                <Mail /> Contact Me
              </a>
            </Button>
          </div>
          <div className="mt-9 flex items-center gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:text-primary"
            >
              <GithubIcon className="size-5" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:text-primary"
            >
              <LinkedinIcon className="size-5" />
            </a>
          </div>
        </div>

        <div className="rise-in min-w-0 [animation-delay:150ms]" aria-hidden="true">
          <div className="float-slow rounded-3xl border border-border bg-card/80 p-2 shadow-elegant backdrop-blur">
            <div className="flex items-center gap-1.5 px-4 py-3">
              <span className="size-2.5 rounded-full bg-primary/30" />
              <span className="size-2.5 rounded-full bg-primary/50" />
              <span className="size-2.5 rounded-full bg-primary" />
              <span className="ml-3 text-xs font-medium text-muted-foreground">bhargavi.ts</span>
            </div>
            <div className="overflow-x-auto rounded-2xl bg-secondary/70 p-5 font-mono text-[13px] leading-7 text-foreground sm:p-6 sm:text-sm">
              <p>
                <span className="text-primary">const</span> bhargavi = {"{"}
              </p>
              {codeLines.map((l) => (
                <p key={l.key} className="whitespace-nowrap pl-5">
                  {l.key}: <span className="text-secondary-foreground">{l.value}</span>,
                </p>
              ))}
              <p>{"};"}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

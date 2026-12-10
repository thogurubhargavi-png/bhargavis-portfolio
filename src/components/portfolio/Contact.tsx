import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Mail, Send, User } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema } from "@/lib/contact-schema";
import { submitContact } from "@/lib/contact.functions";
import { profile } from "@/lib/portfolio-data";
import { GithubIcon, LinkedinIcon, Reveal, Section } from "./primitives";

type Field = "name" | "email" | "message";
const empty: Record<Field, string> = { name: "", email: "", message: "" };

function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sent, setSent] = useState(false);
  const send = useServerFn(submitContact);
  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (res) => {
      if (res.ok) {
        setSent(true);
        setValues(empty);
      } else {
        toast.error("Your message could not be sent. Please try again or email me directly.");
      }
    },
    onError: () =>
      toast.error("Your message could not be sent. Please try again or email me directly."),
  });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if ((key === "name" || key === "email" || key === "message") && !next[key]) {
          next[key] = issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  };

  const set = (field: Field) => (e: { target: { value: string } }) => {
    setSent(false);
    setValues((v) => ({ ...v, [field]: e.target.value }));
  };

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="grid gap-5 rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8"
    >
      <div className="grid gap-2">
        <Label htmlFor="contact-name">Name</Label>
        <Input
          id="contact-name"
          autoComplete="name"
          maxLength={100}
          value={values.name}
          onChange={set("name")}
          aria-invalid={Boolean(errors.name)}
          className="h-11 rounded-xl"
        />
        {errors.name ? <p className="text-sm text-destructive">{errors.name}</p> : null}
      </div>
      <div className="grid gap-2">
        <Label htmlFor="contact-email">Email</Label>
        <Input
          id="contact-email"
          type="email"
          autoComplete="email"
          maxLength={255}
          value={values.email}
          onChange={set("email")}
          aria-invalid={Boolean(errors.email)}
          className="h-11 rounded-xl"
        />
        {errors.email ? <p className="text-sm text-destructive">{errors.email}</p> : null}
      </div>
      <div className="grid gap-2">
        <Label htmlFor="contact-message">Message</Label>
        <Textarea
          id="contact-message"
          rows={5}
          maxLength={2000}
          value={values.message}
          onChange={set("message")}
          aria-invalid={Boolean(errors.message)}
          className="rounded-xl"
        />
        {errors.message ? <p className="text-sm text-destructive">{errors.message}</p> : null}
      </div>
      <Button type="submit" variant="gradient" size="pill" disabled={mutation.isPending}>
        <Send /> {mutation.isPending ? "Sending…" : "Send Message"}
      </Button>
      {sent ? (
        <p role="status" className="flex items-center gap-2 text-sm font-medium text-primary">
          <CheckCircle2 className="size-4 shrink-0" /> Thank you — your message has been sent.
        </p>
      ) : null}
    </form>
  );
}

const linkClass =
  "card-lift grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft";
const iconClass =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground";

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's connect."
      description="Open to internship opportunities and conversations about software development and data analytics."
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <Reveal>
          <ul className="grid gap-4">
            <li className={linkClass}>
              <span className={iconClass}>
                <User className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Name</p>
                <p className="truncate font-medium text-foreground">{profile.name}</p>
              </div>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} className={linkClass}>
                <span className={iconClass}>
                  <Mail className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</p>
                  <p className="truncate font-medium text-foreground">{profile.email}</p>
                </div>
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className={linkClass}>
                <span className={iconClass}>
                  <LinkedinIcon className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">LinkedIn</p>
                  <p className="truncate font-medium text-foreground">linkedin.com/in/bhargavi-thoguru-797151376</p>
                </div>
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer" className={linkClass}>
                <span className={iconClass}>
                  <GithubIcon className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">GitHub</p>
                  <p className="truncate font-medium text-foreground">github.com/thogurubhargavi-png</p>
                </div>
              </a>
            </li>
          </ul>
        </Reveal>
        <Reveal delay={100}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
        <p>© {profile.name}</p>
        <a href="#home" className="font-medium text-primary hover:underline">
          Back to top
        </a>
      </div>
    </footer>
  );
}

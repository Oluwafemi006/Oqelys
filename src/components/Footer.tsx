import { contact, join, site } from "@/content/site";
import { JoinForm } from "./JoinForm";
import { SocialIcon, type SocialName } from "./SocialIcon";
import { Container, Eyebrow, SectionTitle } from "./ui";

export function Join() {
  return (
    <section id="rejoindre" className="bg-brand py-14 sm:py-20">
      <Container className="grid items-start gap-10 lg:grid-cols-2">
        <div>
          <Eyebrow tone="accent">07 · Rejoindre</Eyebrow>
          <SectionTitle light>{join.title}</SectionTitle>
          {join.paragraphs.map((t) => (
            <p key={t.slice(0, 20)} className="mt-4 max-w-md leading-relaxed text-white/90">
              {t}
            </p>
          ))}
        </div>
        <JoinForm />
      </Container>
    </section>
  );
}

const links: { name: SocialName; label: string; value: string; href: string }[] = [
  { name: "email", label: "E-mail", value: site.email, href: `mailto:${site.email}` },
  { name: "facebook", label: "Facebook", value: "Oqelys Community", href: site.socials.facebook },
  { name: "linkedin", label: "LinkedIn", value: "Oqelys Community", href: site.socials.linkedin },
];

const external = (href: string) =>
  href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};

export function Contact() {
  return (
    <section id="contact" className="bg-surface py-14 sm:py-20">
      <Container>
        <Eyebrow>08 · Contact et réseaux</Eyebrow>
        <SectionTitle>{contact.title}</SectionTitle>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {links.map((l) => (
            <li key={l.name}>
              <a
                href={l.href}
                {...external(l.href)}
                className="group flex items-center gap-4 rounded-xl border border-line bg-white p-5 transition-colors hover:border-brand"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-tint text-brand">
                  <SocialIcon name={l.name} />
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold text-navy">{l.label}</span>
                  <span className="block truncate text-sm text-navy-deep/80 group-hover:text-brand">
                    {l.value}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy py-6 text-white">
      <Container className="flex flex-col gap-2 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p className="font-semibold">
          {site.name} · Apprendre • Innover • Impacter
        </p>
        <div className="flex items-center gap-4">
          <ul className="flex items-center gap-3">
            {links.map((l) => (
              <li key={l.name}>
                <a
                  href={l.href}
                  {...external(l.href)}
                  aria-label={l.label}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/80 hover:bg-white/10 hover:text-white"
                >
                  <SocialIcon name={l.name} size={16} />
                </a>
              </li>
            ))}
          </ul>
          {/* « Mentions légales » de la maquette : à ajouter quand la page existera. */}
          <p className="text-white/80">© {new Date().getFullYear()} {site.name}</p>
        </div>
      </Container>
    </footer>
  );
}


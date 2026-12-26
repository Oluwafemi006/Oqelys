import { contact, join, site } from "@/content/site";
import { ContactForm } from "./ContactForm";
import { SocialIcon, type SocialName } from "./SocialIcon";
import { Container, Eyebrow, SectionTitle } from "./ui";

export function Join() {
  return (
    <section id="rejoindre" className="bg-brand py-14 sm:py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <Eyebrow tone="accent">07 · Rejoindre</Eyebrow>
          <SectionTitle light>{join.title}</SectionTitle>
          <p className="mt-4 max-w-md text-white/90">{join.intro}</p>
          <ul className="mt-5 space-y-3">
            {join.expectations.map((item) => (
              <li key={item} className="flex gap-3 text-white">
                <svg className="mt-0.5 shrink-0 text-accent" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-lg sm:p-8">
          <p className="text-lg font-bold text-navy">Prêt·e à nous rejoindre ?</p>
          <p className="mt-2 text-sm text-navy-deep/75">{join.note}</p>
          <a
            href={site.recruitmentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-navy-deep hover:bg-accent-dark"
          >
            {join.cta} →
          </a>
          <p className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-muted">
            {join.disclaimer}
          </p>
        </div>
      </Container>
    </section>
  );
}

const links: { name: SocialName; label: string; value: string; href: string }[] = [
  { name: "email", label: "E-mail", value: site.email, href: `mailto:${site.email}` },
  {
    name: "whatsapp",
    label: "WhatsApp",
    value: site.whatsapp.display,
    href: `https://wa.me/${site.whatsapp.number}`,
  },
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
        <div className="mt-8 grid items-start gap-6 lg:grid-cols-2">
          <ul className="grid gap-4 sm:grid-cols-2">
            {links.map((l) => (
              <li key={l.name}>
                <a
                  href={l.href}
                  {...external(l.href)}
                  className="group flex h-full items-center gap-4 rounded-xl border border-line bg-white p-5 transition-colors hover:border-brand"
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
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy py-6 text-white">
      <Container className="flex flex-col gap-2 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p className="font-semibold">
          {site.name} · {site.slogan}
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


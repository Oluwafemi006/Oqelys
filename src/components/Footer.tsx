import { contact, join, site } from "@/content/site";
import { JoinForm } from "./JoinForm";
import { Container, Eyebrow, SectionTitle } from "./ui";

export function Join() {
  return (
    <section id="rejoindre" className="bg-brand py-14 sm:py-20">
      <Container className="grid items-start gap-10 lg:grid-cols-2">
        <div>
          <Eyebrow tone="accent">07 · Rejoindre</Eyebrow>
          <SectionTitle light>{join.title}</SectionTitle>
          <p className="mt-4 max-w-md text-white/90">{join.text}</p>
        </div>
        <JoinForm />
      </Container>
    </section>
  );
}

export function Contact() {
  const cards = [
    { label: "E-mail", value: site.email, href: `mailto:${site.email}` },
    { label: "Facebook", value: site.socials.facebook || "[Lien de la page]", href: site.socials.facebook },
    { label: "LinkedIn", value: site.socials.linkedin || "[Lien de la page]", href: site.socials.linkedin },
  ];

  return (
    <section id="contact" className="bg-surface py-14 sm:py-20">
      <Container>
        <Eyebrow>08 · Contact et réseaux</Eyebrow>
        <SectionTitle>{contact.title}</SectionTitle>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {cards.map((c) => (
            <li key={c.label} className="rounded-xl border border-line bg-white p-5">
              <h3 className="font-semibold text-navy">{c.label}</h3>
              {c.href ? (
                <a
                  href={c.href}
                  className="mt-1 block break-all text-sm text-navy-deep/80 hover:text-brand"
                  {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {c.value}
                </a>
              ) : (
                <p className="mt-1 text-sm text-navy-deep/80">{c.value}</p>
              )}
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
        {/* « Mentions légales » de la maquette : à ajouter quand la page existera. */}
        <p className="text-white/80">© <CopyrightYear /> {site.name}</p>
      </Container>
    </footer>
  );
}

/** Année figée au moment du build (mise en cache), mise à jour à chaque déploiement. */
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

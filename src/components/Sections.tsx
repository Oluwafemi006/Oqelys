import Image from "next/image";
import { about, activities, hero, news, projects, values } from "@/content/site";
import { ButtonLink, Container, Eyebrow, ImagePlaceholder, SectionTitle } from "./ui";

export function Hero() {
  return (
    <section id="accueil" className="bg-white py-14 sm:py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <Eyebrow>01 · Accueil</Eyebrow>
          <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-navy sm:text-5xl">
            {hero.titleLine1}
            <br />
            <span className="text-brand">{hero.titleLine2}</span>
          </h1>
          <p className="mt-4 max-w-md text-base text-navy-deep/80 sm:text-lg">{hero.subtitle}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={hero.primaryCta.href}>{hero.primaryCta.label}</ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} variant="outline">
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>
        </div>
        {hero.image ? (
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image src={hero.image} alt={hero.imageAlt} fill priority className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
        ) : (
          <ImagePlaceholder
            label="[Visuel principal : illustration ou photo de la communauté]"
            className="aspect-[4/3]"
          />
        )}
      </Container>
    </section>
  );
}

export function About() {
  return (
    <section id="a-propos" className="bg-surface py-14 sm:py-20">
      <Container className="grid gap-10 lg:grid-cols-2">
        <div>
          <Eyebrow>02 · À propos</Eyebrow>
          <SectionTitle>{about.title}</SectionTitle>
          <p className="mt-4 leading-relaxed text-navy-deep/80">{about.text}</p>
        </div>
        <div className="lg:pt-8">
          <h3 className="font-semibold text-navy">{about.nameMeaningTitle}</h3>
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {about.nameMeaning.map((word) => (
              <li
                key={word}
                className="rounded-full border border-line bg-white px-4 py-2.5 text-center text-sm font-medium text-navy"
              >
                {word}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

export function Values() {
  return (
    <section id="valeurs" className="bg-navy py-14 sm:py-20">
      <Container>
        <Eyebrow tone="accent">03 · Valeurs</Eyebrow>
        <SectionTitle light>{values.title}</SectionTitle>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {values.pillars.map((p) => (
            <li key={p.title} className="rounded-xl bg-brand p-6 text-white">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-white/85">{p.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm font-semibold text-white">{values.values.join(" · ")}</p>
      </Container>
    </section>
  );
}

export function Activities() {
  return (
    <section id="activites" className="bg-white py-14 sm:py-20">
      <Container>
        <Eyebrow>04 · Activités</Eyebrow>
        <SectionTitle>{activities.title}</SectionTitle>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {activities.items.map((a) => (
            <li key={a.title} className="rounded-xl border border-line bg-white p-5">
              <div className="h-10 w-10 rounded-lg border-2 border-dashed border-[#8ea3d9] bg-tint" aria-hidden="true" />
              <h3 className="mt-4 font-semibold text-navy">{a.title}</h3>
              <p className="mt-2 text-sm text-navy-deep/75">{a.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projets" className="bg-tint py-14 sm:py-20">
      <Container>
        <Eyebrow>05 · Projets</Eyebrow>
        <SectionTitle>{projects.title}</SectionTitle>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {projects.items.map((p) => (
            <li key={p.title} className="flex flex-col rounded-xl border border-line bg-white p-4">
              {p.image ? (
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
                  <Image src={p.image} alt="" fill className="object-cover" sizes="(min-width: 768px) 33vw, 100vw" />
                </div>
              ) : (
                <ImagePlaceholder label="[Image projet]" className="aspect-[16/10]" />
              )}
              <h3 className="mt-4 font-semibold text-navy">{p.title}</h3>
              <p className="mt-1 text-sm text-navy-deep/75">{p.text}</p>
              <a href={p.href || "#projets"} className="mt-4 text-sm font-semibold text-brand hover:underline">
                En savoir plus →
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function News() {
  return (
    <section id="actualites" className="bg-white py-14 sm:py-20">
      <Container>
        <Eyebrow>06 · Actualités</Eyebrow>
        <SectionTitle>{news.title}</SectionTitle>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {news.items.map((n) => (
            <li key={n.title} className="rounded-xl border border-line bg-white p-4">
              {n.image ? (
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
                  <Image src={n.image} alt="" fill className="object-cover" sizes="(min-width: 768px) 33vw, 100vw" />
                </div>
              ) : (
                <ImagePlaceholder label="[Image]" className="aspect-[16/10]" />
              )}
              <p className="mt-4 text-xs text-muted">{n.date}</p>
              <h3 className="mt-1 font-semibold text-navy">
                {n.href ? <a href={n.href} className="hover:text-brand">{n.title}</a> : n.title}
              </h3>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

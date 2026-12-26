import { about, activities, hero, news, projects, values } from "@/content/site";
import { ActivityIcon } from "./ActivityIcon";
import { Photo } from "./Photo";
import { ButtonLink, Container, Eyebrow, SectionTitle } from "./ui";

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
        <Photo
          src={hero.image}
          alt={hero.imageAlt}
          placeholder="[Visuel principal : illustration ou photo de la communauté]"
          sizes="(min-width: 1024px) 50vw, 100vw"
          priority
          className="aspect-[4/3] rounded-2xl"
        />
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
          {about.paragraphs.map((t) => (
            <p key={t.slice(0, 24)} className="mt-4 leading-relaxed text-navy-deep/80">
              {t}
            </p>
          ))}
        </div>
        <div className="lg:pt-8">
          <h3 className="font-semibold text-navy">{about.nameMeaningTitle}</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {about.nameMeaning.map((m) => (
              <li key={m.word} className="flex gap-3 rounded-xl border border-line bg-white p-3.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy text-sm font-bold text-white">
                  {m.letter}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-navy">{m.word}</span>
                  <span className="block text-xs leading-relaxed text-navy-deep/70">{m.text}</span>
                </span>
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
        <Eyebrow tone="accent">03 · Piliers et valeurs</Eyebrow>
        <SectionTitle light>{values.title}</SectionTitle>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {values.pillars.map((p) => (
            <li key={p.title} className="rounded-xl bg-brand p-6 text-white">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-white/85">{p.text}</p>
            </li>
          ))}
        </ul>
        <ul className="mt-8 flex flex-wrap gap-2">
          {values.values.map((v) => (
            <li key={v} className="rounded-full border border-white/25 px-3.5 py-1.5 text-sm font-medium text-white">
              {v}
            </li>
          ))}
        </ul>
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
              <div className="flex items-start justify-between gap-3">
                <ActivityIcon name={a.icon} />
                <span className="rounded-full bg-accent/15 px-2.5 py-1 text-xs font-semibold text-[#9a5300]">
                  {a.tag}
                </span>
              </div>
              <h3 className="mt-4 font-semibold text-navy">{a.title}</h3>
              <p className="mt-2 text-sm text-navy-deep/75">{a.text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10 rounded-2xl bg-surface p-6 sm:p-8">
          <h3 className="text-lg font-bold text-navy">{activities.cycle.title}</h3>
          <ol className="mt-5 grid gap-4 md:grid-cols-5">
            {activities.cycle.steps.map((step, i) => (
              <li key={step} className="flex gap-3 md:flex-col">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                  {i + 1}
                </span>
                <span className="text-sm text-navy-deep/80">{step}</span>
              </li>
            ))}
          </ol>
        </div>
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
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.items.map((p) => (
            <li key={p.title} className="flex flex-col rounded-xl border border-line bg-white p-4">
              <Photo
                src={p.image}
                alt={p.imageAlt}
                placeholder="[Image projet]"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="aspect-[16/10] rounded-lg"
              />
              <div className="mt-4 flex items-center justify-between gap-3">
                <h3 className="font-semibold text-navy">{p.title}</h3>
                <span className="shrink-0 rounded-full bg-accent/15 px-2.5 py-1 text-xs font-semibold text-[#9a5300]">
                  {projects.status}
                </span>
              </div>
              <p className="mt-2 text-sm text-navy-deep/75">{p.text}</p>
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
        <ul className="mt-8 grid gap-5 md:grid-cols-2">
          {news.items.map((n) => (
            <li key={n.title} className="flex flex-col rounded-xl border border-line bg-white p-4">
              <Photo
                src={n.image}
                alt=""
                placeholder="[Image]"
                sizes="(min-width: 768px) 50vw, 100vw"
                className="aspect-[16/9] rounded-lg"
              />
              <p className="mt-4 text-xs font-medium text-muted">{n.date}</p>
              <h3 className="mt-1 text-lg font-semibold text-navy">{n.title}</h3>
              <p className="mt-1 text-sm text-navy-deep/75">{n.text}</p>
              {n.cta && (
                <a
                  href={n.cta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 text-sm font-semibold text-brand hover:underline"
                >
                  {n.cta.label} →
                </a>
              )}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Mentions légales et confidentialité · ${site.name}`,
  description: `Informations légales et politique de confidentialité du site ${site.name}.`,
};

/*
 * Base de travail rédigée pour le site : à faire valider par le comité de
 * direction (statut juridique de la communauté, responsable de publication).
 */
const sections: { title: string; body: React.ReactNode }[] = [
  {
    title: "Éditeur du site",
    body: (
      <>
        <p>
          Ce site est édité par {site.name}, communauté numérique de jeunes basée au Bénin.
        </p>
        <p>
          Contact :{" "}
          <a href={`mailto:${site.email}`} className="text-brand hover:underline">
            {site.email}
          </a>{" "}
          · WhatsApp : {site.whatsapp.display}
        </p>
      </>
    ),
  },
  {
    title: "Hébergement",
    body: (
      <p>
        Le site est hébergé par Netlify, Inc., 101 2nd Street, San Francisco, CA 94105, États-Unis
        (netlify.com).
      </p>
    ),
  },
  {
    title: "Propriété intellectuelle",
    body: (
      <p>
        Le nom, le logo et les textes d&apos;{site.name} lui appartiennent. Toute reproduction sans
        autorisation est interdite. Certaines photos proviennent d&apos;Unsplash et sont utilisées
        selon la licence Unsplash.
      </p>
    ),
  },
  {
    title: "Données personnelles",
    body: (
      <>
        <p>
          <strong className="text-navy">Ce site ne stocke aucune donnée personnelle.</strong>
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="text-navy">Formulaire de contact :</strong> les informations saisies
            (nom, objet, message) ne sont pas enregistrées par le site. Elles sont seulement
            préparées dans WhatsApp ou dans votre messagerie, et c&apos;est vous qui choisissez de
            les envoyer.
          </li>
          <li>
            <strong className="text-navy">Candidatures :</strong> elles sont déposées sur une page
            de recrutement externe. Les réponses sont réservées au comité de recrutement
            d&apos;{site.name} et servent uniquement à étudier les candidatures.
          </li>
          <li>
            Vous pouvez demander à consulter, corriger ou supprimer les informations que vous nous
            avez transmises en écrivant à{" "}
            <a href={`mailto:${site.email}`} className="text-brand hover:underline">
              {site.email}
            </a>
            .
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "Cookies",
    body: (
      <p>
        Le site n&apos;utilise aucun cookie publicitaire ni outil de mesure d&apos;audience. Les
        liens vers Facebook, LinkedIn et WhatsApp mènent vers ces services, qui appliquent leurs
        propres règles de confidentialité.
      </p>
    ),
  },
];

export default function MentionsLegales() {
  return (
    <>
      <Header />
      <main className="bg-surface py-14 sm:py-20">
        <Container className="max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Mentions légales et confidentialité
          </h1>
          <div className="mt-10 space-y-6">
            {sections.map((s) => (
              <section key={s.title} className="rounded-xl border border-line bg-white p-6">
                <h2 className="text-lg font-semibold text-navy">{s.title}</h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-navy-deep/80">
                  {s.body}
                </div>
              </section>
            ))}
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}

/**
 * Contenu du site Oqelys Community.
 *
 * Tous les textes du site sont ici : le pôle Communication peut les modifier
 * sans toucher aux composants. Les valeurs entre crochets [ ... ] sont des
 * emplacements de la maquette qui attendent encore leur vrai contenu.
 *
 * Source des textes : « Fondations, orientations et cadre de réflexion »
 * (document du Comité de direction, version de travail d'août 2026).
 * Seules les parties publiques y sont reprises (identité, mission, vision,
 * valeurs, intégration) — rien sur la gouvernance interne.
 *
 * Images : les photos actuelles sont des images TEMPORAIRES (Unsplash, licence
 * libre) en attendant les vraies photos de la communauté. Pour les remplacer,
 * mettre le fichier dans /public/images et indiquer son chemin, ex. "/images/hero.jpg".
 */

export const site = {
  name: "Oqelys Community",
  shortName: "Oqelys",
  tagline: "Apprendre · Innover · Impacter",
  description:
    "Oqelys Community : une communauté pour apprendre, collaborer et construire ensemble des solutions à des problèmes concrets.",
  email: "oqelys01@gmail.com",
  socials: {
    facebook: "https://www.facebook.com/profile.php?id=61596936621712",
    linkedin: "https://www.linkedin.com/company/oqelys-community/",
  },
};

export const nav = [
  { label: "À propos", href: "#a-propos" },
  { label: "Valeurs", href: "#valeurs" },
  { label: "Activités", href: "#activites" },
  { label: "Projets", href: "#projets" },
  { label: "Actualités", href: "#actualites" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  titleLine1: "Apprendre ensemble,",
  titleLine2: "ensemble agir.",
  subtitle:
    "Une communauté pour apprendre, collaborer et construire ensemble des solutions à des problèmes concrets.",
  primaryCta: { label: "Rejoindre la communauté", href: "#rejoindre" },
  secondaryCta: { label: "Découvrir nos activités", href: "#activites" },
  image: "https://images.unsplash.com/photo-1758270705518-b61b40527e76?auto=format&fit=crop&w=1200&q=70", // temporaire
  imageAlt: "Membres de la communauté Oqelys",
};

export const about = {
  title: "Qui sommes-nous ?",
  paragraphs: [
    "Oqelys Community rassemble des personnes de différents domaines, niveaux d'expérience et horizons, avec une même volonté : apprendre, évoluer, collaborer et contribuer à des projets utiles. Ici, l'état d'esprit compte autant que les diplômes : curiosité, volonté d'apprendre, responsabilité et envie de contribuer.",
    "Notre mission : passer de l'idée à la réflexion, de la réflexion à l'action, et de l'action à la réalisation. Notre ambition : devenir un écosystème qui transforme les compétences, les idées et la collaboration en solutions à impact réel, au Bénin, en Afrique et au-delà.",
  ],
  nameMeaningTitle: "Le sens du nom OQELYS",
  nameMeaning: [
    "Observer",
    "Questionner",
    "Élever",
    "Lumière",
    "Illuminer",
    "Solution",
  ],
};

export const values = {
  title: "Nos piliers et nos valeurs",
  pillars: [
    {
      title: "Apprentissage",
      text: "Apprendre en continu, en construisant et en partageant ce que l'on sait.",
    },
    {
      title: "Collaboration",
      text: "Construire ensemble et reconnaître la valeur de chaque contribution.",
    },
    {
      title: "Impact",
      text: "Transformer les idées en projets et en solutions à des problèmes réels.",
    },
  ],
  values: [
    "Intégrité",
    "Respect",
    "Responsabilité",
    "Collaboration",
    "Apprentissage continu",
    "Ouverture d'esprit",
    "Initiative",
    "Excellence progressive",
  ],
};

export type ActivityIcon = "learn" | "share" | "idea" | "project";

export const activities: {
  title: string;
  items: { title: string; text: string; icon: ActivityIcon }[];
} = {
  title: "Ce que nous faisons",
  items: [
    {
      title: "Apprendre ensemble",
      text: "Découvrir de nouveaux domaines et progresser grâce aux connaissances des autres membres.",
      icon: "learn",
    },
    {
      title: "Partager les connaissances",
      text: "Ressources, expériences, retours : ce qu'un membre apprend profite à toute la communauté.",
      icon: "share",
    },
    {
      title: "Résoudre des problèmes concrets",
      text: "Identifier des problèmes réels et réfléchir collectivement à des solutions.",
      icon: "idea",
    },
    {
      title: "Réaliser des projets",
      text: "Technologiques, éducatifs, sociaux ou entrepreneuriaux : passer de l'idée à la réalisation.",
      icon: "project",
    },
  ],
};

export const projects = {
  title: "Nos projets",
  items: [
    { title: "[Nom du projet 1]", text: "[Description courte]", image: "https://images.unsplash.com/photo-1705579610258-215a3e0025aa?auto=format&fit=crop&w=1200&q=70", href: "" },
    { title: "[Nom du projet 2]", text: "[Description courte]", image: "https://images.unsplash.com/photo-1726831662513-48fb5f72c6f2?auto=format&fit=crop&w=1200&q=70", href: "" },
    { title: "[Nom du projet 3]", text: "[Description courte]", image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=70", href: "" },
  ],
};

export const news = {
  title: "Actualités",
  items: [
    { date: "[Date]", title: "[Titre de l'actualité 1]", image: "https://images.unsplash.com/photo-1760420940953-3958ad9f6287?auto=format&fit=crop&w=1200&q=70", href: "" },
    { date: "[Date]", title: "[Titre de l'actualité 2]", image: "https://images.unsplash.com/photo-1573497619860-6d82917e4ec8?auto=format&fit=crop&w=1200&q=70", href: "" },
    { date: "[Date]", title: "[Titre de l'actualité 3]", image: "https://images.unsplash.com/photo-1565350897149-38dfafa81d83?auto=format&fit=crop&w=1200&q=70", href: "" },
  ],
};

export const join = {
  title: "Rejoignez Oqelys Community",
  paragraphs: [
    "Oqelys est ouverte à toute personne curieuse, motivée et prête à contribuer, qu'elle soit débutante ou expérimentée. Les compétences sont un atout, mais l'état d'esprit compte avant tout : volonté d'apprendre, esprit d'initiative, responsabilité et envie de collaborer.",
    "Rejoindre Oqelys, ce n'est pas seulement rejoindre un espace de discussion : c'est devenir, à son rythme, acteur de la communauté et de ses projets.",
  ],
  submitLabel: "Envoyer ma candidature",
};

export const contact = {
  title: "Restons en contact",
};

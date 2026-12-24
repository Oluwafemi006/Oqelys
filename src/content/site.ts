/**
 * Contenu du site Oqelys Community.
 *
 * Tous les textes du site sont ici : le pôle Communication peut les modifier
 * sans toucher aux composants. Les valeurs entre crochets [ ... ] sont des
 * emplacements de la maquette qui attendent encore leur vrai contenu.
 *
 * Images : les photos actuelles sont des images TEMPORAIRES (Unsplash, licence
 * libre) en attendant les vraies photos de la communauté. Pour les remplacer,
 * mettre le fichier dans /public/images et indiquer son chemin, ex. "/images/hero.jpg".
 */

export const site = {
  name: "Oqelys Community",
  shortName: "Oqelys",
  tagline: "Apprendre · Innover · Impacter",
  description:
    "Oqelys Community : une communauté tech qui apprend, innove et impacte.",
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
    "Oqelys Community : une communauté tech qui apprend, innove et impacte.",
  primaryCta: { label: "Rejoindre la communauté", href: "#rejoindre" },
  secondaryCta: { label: "Découvrir nos activités", href: "#activites" },
  image: "https://images.unsplash.com/photo-1758270705518-b61b40527e76?auto=format&fit=crop&w=1200&q=70", // temporaire
  imageAlt: "Membres de la communauté Oqelys",
};

export const about = {
  title: "Qui sommes-nous ?",
  text: "[TEXTE : présentation, mission et vision, 4 à 5 lignes]",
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
    { title: "Apprentissage", text: "[1 phrase]" },
    { title: "Collaboration", text: "[1 phrase]" },
    { title: "Impact", text: "[1 phrase]" },
  ],
  values: ["Respect", "Entraide", "Confiance", "Partage", "Fraternité", "Initiative"],
};

export type ActivityIcon = "learn" | "code" | "event" | "mentor";

export const activities: {
  title: string;
  items: { title: string; text: string; icon: ActivityIcon }[];
} = {
  title: "Ce que nous faisons",
  items: [
    { title: "[Activité 1]", text: "[Description]", icon: "learn" },
    { title: "[Activité 2]", text: "[Description]", icon: "code" },
    { title: "[Activité 3]", text: "[Description]", icon: "event" },
    { title: "[Activité 4]", text: "[Description]", icon: "mentor" },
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
  text: "[TEXTE : pourquoi rejoindre, profils recherchés, date limite de la vague de candidatures]",
  submitLabel: "Envoyer ma candidature",
};

export const contact = {
  title: "Restons en contact",
};

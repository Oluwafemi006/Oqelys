/**
 * Contenu du site Oqelys Community.
 *
 * Tous les textes du site sont ici : le pôle Communication peut les modifier
 * sans toucher aux composants. Les valeurs entre crochets [ ... ] sont des
 * emplacements de la maquette qui attendent encore leur vrai contenu.
 */

export const site = {
  name: "Oqelys Community",
  shortName: "Oqelys",
  tagline: "Apprendre · Innover · Impacter",
  description:
    "Oqelys Community : une communauté tech qui apprend, innove et impacte.",
  email: "oqelys01@gmail.com",
  socials: {
    facebook: "", // [Lien de la page Facebook]
    linkedin: "", // [Lien de la page LinkedIn]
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
  // Mettre le chemin d'une image dans /public (ex. "/images/hero.jpg") quand elle sera prête.
  image: "",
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

export const activities = {
  title: "Ce que nous faisons",
  items: [
    { title: "[Activité 1]", text: "[Description]" },
    { title: "[Activité 2]", text: "[Description]" },
    { title: "[Activité 3]", text: "[Description]" },
    { title: "[Activité 4]", text: "[Description]" },
  ],
};

export const projects = {
  title: "Nos projets",
  items: [
    { title: "[Nom du projet 1]", text: "[Description courte]", image: "", href: "" },
    { title: "[Nom du projet 2]", text: "[Description courte]", image: "", href: "" },
    { title: "[Nom du projet 3]", text: "[Description courte]", image: "", href: "" },
  ],
};

export const news = {
  title: "Actualités",
  items: [
    { date: "[Date]", title: "[Titre de l'actualité 1]", image: "", href: "" },
    { date: "[Date]", title: "[Titre de l'actualité 2]", image: "", href: "" },
    { date: "[Date]", title: "[Titre de l'actualité 3]", image: "", href: "" },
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

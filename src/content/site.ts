/**
 * Contenu du site Oqelys Community.
 *
 * Tous les textes du site sont ici : le pôle Communication peut les modifier
 * sans toucher aux composants.
 *
 * Source des textes : la page de référence de l'équipe (version Zite, déc. 2026).
 * Les définitions des lettres OQELYS sont provisoires (à remplacer par celles
 * de l'équipe si elles diffèrent).
 *
 * Images : les photos actuelles sont TEMPORAIRES (Unsplash, licence libre) en
 * attendant les vraies images. Pour les remplacer, mettre le fichier dans
 * /public/images et indiquer son chemin, ex. "/images/hero.jpg".
 */

const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=70`;

export const site = {
  name: "Oqelys Community",
  shortName: "Oqelys",
  tagline: "Apprendre · Innover · Impacter",
  slogan: "Apprendre ensemble, construire ensemble.",
  description:
    "Oqelys Community : une communauté numérique de jeunes qui apprennent les uns des autres, partagent leurs connaissances et construisent ensemble des solutions utiles.",
  email: "oqelys01@gmail.com",
  whatsapp: {
    display: "+229 01 96 30 67 60",
    number: "2290196306760", // format international sans « + » pour wa.me
  },
  recruitmentUrl: "https://recrutementoqelys.zite.so",
  socials: {
    facebook: "https://www.facebook.com/profile.php?id=61596936621712",
    linkedin: "https://www.linkedin.com/company/oqelys-community/",
  },
};

export const nav = [
  { label: "À propos", href: "/#a-propos" },
  { label: "Piliers", href: "/#valeurs" },
  { label: "Activités", href: "/#activites" },
  { label: "Projets", href: "/#projets" },
  { label: "Actualités", href: "/#actualites" },
  { label: "Contact", href: "/#contact" },
];

export const hero = {
  titleLine1: "Apprendre ensemble,",
  titleLine2: "construire ensemble.",
  subtitle:
    "Oqelys est une communauté numérique de jeunes qui apprennent les uns des autres, partagent ce qu'ils savent et construisent ensemble des solutions utiles.",
  primaryCta: { label: "Rejoindre la communauté", href: "#rejoindre" },
  secondaryCta: { label: "Découvrir Oqelys", href: "/#a-propos" },
  image: unsplash("1758270705518-b61b40527e76"), // temporaire
  imageAlt: "Jeunes qui collaborent",
};

export const about = {
  title: "Qui sommes-nous ?",
  paragraphs: [
    "Oqelys Community rassemble des jeunes aux compétences et aux centres d'intérêt variés autour de l'apprentissage, du partage de connaissances, de l'entraide et de la collaboration numérique.",
    "Notre modèle repose sur le pair-à-pair : chaque membre est à la fois bénéficiaire et contributeur. Oqelys n'est ni une agence de services, ni un centre de formation : c'est une communauté où l'on apprend en faisant, ensemble.",
  ],
  nameMeaningTitle: "Le sens du nom OQELYS",
  nameMeaning: [
    { letter: "O", word: "Observer", text: "Regarder attentivement pour repérer les vrais problèmes." },
    { letter: "Q", word: "Questionner", text: "Chercher à comprendre avant d'agir." },
    { letter: "E", word: "Élever", text: "Faire progresser chacun et la communauté." },
    { letter: "L", word: "Lumière", text: "Apporter de la clarté par la connaissance." },
    { letter: "Y", word: "Illuminer", text: "Partager ce que l'on sait pour éclairer les autres." },
    { letter: "S", word: "Solution", text: "Transformer la réflexion en réponses concrètes." },
  ],
};

export const values = {
  title: "Nos piliers et nos valeurs",
  pillars: [
    {
      title: "Apprentissage",
      text: "Apprendre par la pratique et par l'échange entre membres.",
    },
    {
      title: "Collaboration",
      text: "Mettre nos compétences en commun pour aller plus loin ensemble.",
    },
    {
      title: "Impact",
      text: "Partir de problèmes réels pour construire des solutions numériques utiles.",
    },
  ],
  values: [
    "Entraide",
    "Curiosité",
    "Initiative",
    "Responsabilité",
    "Collaboration",
    "Respect",
    "Honnêteté",
  ],
};

export type ActivityIcon = "share" | "mic" | "idea" | "project";

export const activities: {
  title: string;
  items: { title: string; tag: string; text: string; icon: ActivityIcon }[];
  cycle: { title: string; steps: string[] };
} = {
  title: "Ce que nous faisons",
  items: [
    {
      title: "Séances de partage",
      tag: "En ligne",
      text: "Un membre présente un sujet, suivi de questions, de pratique et d'échanges.",
      icon: "share",
    },
    {
      title: "Week-end d'inspiration",
      tag: "Le week-end",
      text: "Des experts et professionnels partagent leur parcours et répondent aux questions.",
      icon: "mic",
    },
    {
      title: "Le Grand Vide",
      tag: "Chaque fin de mois",
      text: "Une personne ou un groupe présente un sujet en dehors de son domaine.",
      icon: "idea",
    },
    {
      title: "Réalisation de projets",
      tag: "En équipe",
      text: "Des projets proposés par des membres ou des partenaires, menés par des équipes aux compétences complémentaires.",
      icon: "project",
    },
  ],
  cycle: {
    title: "Le cycle Peer-to-Peer",
    steps: [
      "Un membre exprime un besoin ou propose un sujet.",
      "Un autre partage ses connaissances ou indique une ressource.",
      "Le groupe pratique et échange.",
      "La trace est conservée pour tous.",
      "L'apprenant devient contributeur.",
    ],
  },
};

export const projects = {
  title: "Nos projets",
  status: "En construction",
  items: [
    {
      title: "Oqelys Insight",
      text: "Analyse de données et tableaux de bord pour les petites entreprises et les associations.",
      image: unsplash("1705579610258-215a3e0025aa"),
      imageAlt: "Tableaux de bord de données",
    },
    {
      title: "Oqelys Reco",
      text: "Une bibliothèque numérique qui recommande livres, cours et documentation.",
      image: unsplash("1726831662513-48fb5f72c6f2"),
      imageAlt: "Bibliothèque numérique",
    },
    {
      title: "Oqelys Connect",
      text: "Une plateforme pour trouver des compétences complémentaires et former des équipes projet.",
      image: unsplash("1519389950473-47ba0277781c"),
      imageAlt: "Jeunes qui collaborent",
    },
    {
      title: "Oqelys Health",
      text: "Une information santé fiable et accessible, construite avec des professionnels de santé.",
      image: unsplash("1565350897149-38dfafa81d83"),
      imageAlt: "Information santé",
    },
    {
      title: "Oqelys Edu",
      text: "Une plateforme éducative avec parcours personnalisés, exercices interactifs et suivi de progression.",
      image: unsplash("1573497619860-6d82917e4ec8"),
      imageAlt: "Élèves apprenant sur ordinateur",
    },
  ],
};

export const news = {
  title: "Actualités",
  items: [
    {
      date: "23 décembre 2026",
      title: "Ouverture des candidatures",
      text: "Les candidatures pour la nouvelle cohorte sont ouvertes.",
      image: unsplash("1760420940953-3958ad9f6287"),
      cta: { label: "Déposer ma candidature", href: "https://recrutementoqelys.zite.so" },
    },
    {
      date: "Août 2026",
      title: "Naissance du projet Oqelys",
      text: "Le projet Oqelys Community voit le jour.",
      image: unsplash("1726831662513-48fb5f72c6f2"),
      cta: null,
    },
  ],
};

export const join = {
  title: "Rejoignez Oqelys Community",
  intro: "Aucun diplôme ni niveau technique n'est exigé. Ce que nous attendons :",
  expectations: [
    "La curiosité et l'envie d'apprendre",
    "L'esprit d'initiative et le sens des responsabilités",
    "La capacité à collaborer",
    "La volonté de contribuer, y compris avec des compétences non techniques",
  ],
  cta: "Envoyer ma candidature",
  note: "Les candidatures restent ouvertes en continu.",
  disclaimer:
    "Oqelys n'est ni un centre de formation, ni un employeur : cet appel n'est pas une offre d'emploi ni une formation certifiante.",
};

export const contact = {
  title: "Restons en contact",
  formTitle: "Écris-nous",
};

export const footer = {
  about:
    "Une communauté numérique de jeunes qui apprennent ensemble, partagent leurs connaissances et construisent des solutions utiles.",
  joinText: "Aucun diplôme exigé : la curiosité et l'envie de contribuer suffisent.",
};

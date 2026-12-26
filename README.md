# Oqelys Community · site web

Site vitrine d'une page pour **Oqelys Community** (*Apprendre · Innover · Impacter*), construit d'après les maquettes desktop et mobile.

**Stack :** Next.js (App Router) · TypeScript · Tailwind CSS · police Inter (auto-hébergée).

## Démarrer

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de production
npm run lint
```

## Modifier les textes

Tous les contenus sont dans **`src/content/site.ts`** : présentation, valeurs, activités, projets, actualités, liens des réseaux…
Les valeurs entre crochets `[ ... ]` sont les emplacements de la maquette qui attendent encore leur vrai contenu.

Pour les images (visuel principal, projets, actualités), place le fichier dans `public/images/` et renseigne son chemin (ex. `"/images/hero.jpg"`) dans le champ `image` correspondant.

## Candidatures et contact

- **Candidatures** : le bouton « Envoyer ma candidature » mène à la page de recrutement externe (`site.recruitmentUrl` dans `src/content/site.ts`). Le site ne stocke aucune candidature.
- **Formulaire de contact** (`src/components/ContactForm.tsx`) : sans serveur, il prépare le message et l'ouvre dans WhatsApp ou dans la messagerie du visiteur.

## Structure

```
src/
  app/          layout, page, icônes
  components/   Header, Sections, ContactForm, Footer, ui
  content/      site.ts  ← textes du site
public/images/  logo et images
```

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

## Formulaire « Rejoindre »

Les candidatures passent par **Netlify Forms** (aucun serveur à gérer).

- `public/__forms.html` sert uniquement à la détection du formulaire par Netlify au déploiement : les noms des champs doivent rester identiques à ceux de `src/components/JoinForm.tsx`.
- Activer une fois : Netlify → projet → **Forms** → **Enable form detection**, puis redéployer.
- Recevoir les candidatures par e-mail : **Forms** → **Form notifications** → **Add notification** → **Email notification** → formulaire `rejoindre`.
- Anti-spam : champ piège (honeypot) `bot-field` + filtre automatique de Netlify.
- Option : définir `NEXT_PUBLIC_JOIN_FORM_ENDPOINT` (voir `.env.example`) pour envoyer les réponses vers un autre service (ex. Formspree) à la place.

## Structure

```
src/
  app/          layout, page, icônes
  components/   Header, Sections, JoinForm, Footer, ui
  content/      site.ts  ← textes du site
public/images/  logo et images
```

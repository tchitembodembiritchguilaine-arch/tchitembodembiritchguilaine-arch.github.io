# Portfolio — Ritch Guilaine TCHITEMBO DEMBI

Portfolio professionnel : marketing digital, communication, design graphique et informatique de gestion.

**Technologies** : React 19 · TypeScript · Vite 7 · Tailwind CSS 4 · Motion (Framer Motion) · Lucide · React Router 7.
Typographies auto-hébergées : Sora (titres), Inter (textes), Instrument Serif italique (accents éditoriaux).

---

## 1. Lancer le projet

Prérequis : [Node.js](https://nodejs.org) 20 ou plus récent.

```bash
cd portfolio
npm install
npm run dev
```

Ouvrez l'adresse affichée (par défaut <http://localhost:5173>).

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Serveur de développement, rechargement instantané |
| `npm run build` | Version de production dans `dist/` (+ sitemap, robots.txt, 404.html) |
| `npm run preview` | Prévisualiser la version de production |
| `npm run images` | Régénérer les icônes et l'image de partage (Open Graph) |

### Repères « À renseigner »

En développement (`npm run dev`), chaque information manquante est signalée par une étiquette jaune
**« À renseigner : … »** qui indique le fichier à modifier. Ces étiquettes **n'apparaissent jamais** sur
le site publié : un élément non renseigné y est simplement masqué (aucun lien mort, aucun bouton vide).

---

## 2. Personnaliser le contenu (sans toucher au code)

Tout le contenu se trouve dans **`public/content/`**, en JSON. Ces fichiers sont lus au chargement de la page :
**sur le site en ligne, il suffit de remplacer un fichier JSON ou une image pour mettre le site à jour, sans
reconstruction.**

| Fichier | Contenu |
| --- | --- |
| `public/content/site.json` | Identité, photo, disponibilité, accroche, coordonnées, CV, formulaire, SEO |
| `public/content/about.json` | Textes de la page À propos, méthode, qualités |
| `public/content/skills.json` | Compétences et outils |
| `public/content/projects.json` | Projets, catégories, galerie de créations |
| `public/content/journey.json` | Parcours (timeline) et certifications |

> Astuce : éditez ces fichiers avec VS Code, qui signale les erreurs de syntaxe JSON (virgule oubliée, guillemet manquant).
> Une valeur vide `""` masque l'élément correspondant.

### À compléter en priorité dans `site.json`

| Champ | Exemple | Effet |
| --- | --- | --- |
| `identity.photo` | `"/images/profil/ritch-guilaine.jpg"` | Remplace le monogramme « RG » par votre photo |
| `availability.status` | `"available"`, `"limited"`, `"unavailable"` | Affiche l'indicateur de disponibilité (vide = masqué) |
| `availability.label` | `"Ouverte aux stages à partir de …"` | Texte personnalisé de l'indicateur (facultatif) |
| `contact.email` | `"prenom.nom@…"` | Lien e-mail + solution de repli du formulaire |
| `contact.phone` | `"+242 06 …"` | Lien d'appel |
| `contact.linkedin` | `"https://www.linkedin.com/in/…"` | Lien LinkedIn |
| `contact.whatsapp` | `"+242 06 …"` ou `"https://wa.me/242…"` | Lien WhatsApp |
| `contact.formEndpoint` | `"https://formspree.io/f/xxxxxx"` | Active l'envoi du formulaire |
| `cv.file` | `"/cv/CV-Ritch-Guilaine-TCHITEMBO-DEMBI.pdf"` | Affiche « Télécharger mon CV » |
| `siteUrl` | `"https://ritchguilaine.com"` | URL définitive : sitemap, balises de partage, URL canonique |

### Activer le formulaire de contact

Le formulaire valide les champs mais **n'affiche jamais un faux succès** : tant que `formEndpoint` est vide,
il informe le visiteur que le message n'a pas été envoyé et lui propose de l'ouvrir dans sa messagerie
(si `contact.email` est renseigné).

1. Créez un compte gratuit sur [Formspree](https://formspree.io) (ou tout service acceptant du JSON en POST).
2. Créez un formulaire et copiez son adresse (`https://formspree.io/f/…`).
3. Collez-la dans `contact.formEndpoint`. Les messages arriveront dans votre boîte e-mail.

### Photos, visuels et CV

- Photo : `public/images/profil/` (format portrait 4:5, ~1200 px de haut).
- Visuels de projets : `public/images/projets/<slug>/`.
- Créations graphiques : `public/images/creations/`.
- CV : `public/cv/`.

Conseils : WebP ou JPG, 1600 px de large maximum, moins de 400 Ko, noms de fichiers sans espaces ni accents.
Les images sont chargées à la demande, apparaissent en fondu et sont préchargées au survol des cartes.

---

## 3. Ajouter un projet

Dans `public/content/projects.json`, copiez un bloc `{ … }` du tableau `"projects"` et adaptez-le :

```jsonc
{
  "slug": "mon-nouveau-projet",          // adresse : /projets/mon-nouveau-projet (sans espaces ni accents)
  "number": "05",
  "title": "Mon nouveau projet",
  "categories": ["marketing"],           // identifiants de la liste "categories" (filtres)
  "categoryLabel": "Marketing digital · Communication",
  "nature": "Projet de formation",       // Projet personnel / académique / de formation / Concept / Réalisation professionnelle
  "status": "",                          // ex. "En cours", "Terminé" (vide = masqué)
  "year": "",                            // vide = masqué
  "tagline": "Une phrase d'accroche.",
  "summary": "Le résumé affiché en tête de la page projet.",
  "cover": "/images/projets/mon-nouveau-projet/couverture.webp",  // vide = couverture graphique générée
  "coverPosition": "50% 20%",            // facultatif : point de cadrage de la couverture (garder un visage)
  "coverStyle": "plain",                 // docs | bloom | loop | grid | plain (si pas d'image)
  "tags": ["Stratégie", "Réseaux sociaux"],
  "featured": true,                      // true = affiché sur la page d'accueil
  "links": [{ "label": "Voir la présentation", "url": "https://…" }],
  "sections": [
    { "id": "contexte", "title": "Le contexte", "kind": "text", "body": "…" },
    { "id": "objectifs", "title": "Les objectifs", "kind": "list", "items": ["…", "…"] },
    { "id": "visuels", "title": "Les visuels", "kind": "media", "body": "…",
      "media": [{ "src": "/images/projets/mon-nouveau-projet/visuel-1.webp", "alt": "Description de l'image", "caption": "Légende" }] }
  ]
}
```

Types de sections (`kind`) : `text` (paragraphe), `quote` (citation mise en avant), `list` (liste à puces),
`cards` (grille de cartes `{ "title", "text" }`), `steps` (étapes numérotées), `media` (texte + images ou vidéos),
`palette` (pastilles de couleur `{ "title", "text", "color": "#D62828", "code": "#D62828" }`).

**Vidéos** : déposez le fichier `.mp4` dans `public/videos/<slug>/` et ajoutez-le dans `media` comme une image,
avec une image d'aperçu : `{ "src": "/videos/…/video.mp4", "poster": "/images/…/apercu.webp", "alt": "…" }`
(ajoutez `"vertical": true` pour un format 9:16). La vidéo n'est téléchargée que si le visiteur lance la lecture.

**Documents à télécharger** (PDF) : déposez-les dans `public/documents/` et ajoutez un lien dans `links`.

**Ajouter une création graphique** (projet 04) : dans `"gallery"`, ajoutez
`{ "src": "/images/creations/affiche-1.webp", "alt": "…", "title": "…", "category": "affiches", "year": "" }`.
Catégories : `affiches`, `publicite`, `reseaux`, `identite`, `supports`. Les filtres apparaissent automatiquement.

**Ajouter une certification** : dans `journey.json` → `"certifications"`,
`{ "title": "…", "issuer": "…", "date": "", "url": "" }`. La section s'affiche dès la première entrée.

### Points à vérifier dans les textes

Les textes ont été rédigés à partir de votre brief, sans invention de résultats, de clients ni de dates.
Relisez notamment :

- La **nature** de chaque projet (`projects.json` → `nature`) : Boboto Docs est indiqué « Projet personnel —
  En conception », Reste Utile « Concept ». Corrigez si besoin. Bloom Tasty Food a été rédigé à partir du
  dossier de stratégie et du CV (projet de fin de formation, programme Boyekoli, 2026).
- Les **fonctionnalités et orientations techniques de Boboto Docs**, formulées comme « envisagées ».
- Les dates de la licence (`journey.json` → `period`), laissées vides faute d'information.
- Le **CV publié** (`public/cv/`) contient votre adresse et votre téléphone : il sera téléchargeable par tous.

---

## 4. Mettre le portfolio en ligne

### Sur GitHub Pages (solution retenue)

Le dossier contient déjà le workflow `.github/workflows/deploy.yml` : à chaque envoi sur la branche `main`,
GitHub construit le site et le publie automatiquement. L'adresse du site et le chemin de publication sont
détectés seuls (sitemap, aperçus de partage, liens) : rien à modifier dans le code.

1. Sur <https://github.com/new>, créez un dépôt **public**, sans cocher aucune option :
   - nommé `<votre-nom-utilisateur>.github.io` → site à `https://<votre-nom-utilisateur>.github.io` (adresse la plus courte) ;
   - ou nommé librement, par exemple `portfolio` → site à `https://<votre-nom-utilisateur>.github.io/portfolio`.
2. Dans le dépôt : **Settings → Pages → Build and deployment → Source : GitHub Actions**.
3. Depuis le dossier `portfolio`, reliez et envoyez le code (une fenêtre GitHub s'ouvre pour vous connecter) :

   ```bash
   git remote add origin https://github.com/<votre-nom-utilisateur>/<nom-du-depot>.git
   ```
   ```bash
   git push -u origin main
   ```
4. Suivez la publication dans l'onglet **Actions** du dépôt (2 à 3 minutes). L'adresse s'affiche ensuite
   dans **Settings → Pages**.

**Mettre à jour le site ensuite** : modifiez vos fichiers, puis

```bash
git add -A
```
```bash
git commit -m "Mise à jour du portfolio"
```
```bash
git push
```

> Le dépôt étant public, tout son contenu est visible : textes, images, vidéos et le CV (qui contient
> votre adresse et votre téléphone).

### Autres hébergeurs
- **Netlify** : lancez `npm run build`, puis glissez-déposez le dossier `dist/` sur <https://app.netlify.com/drop>.
  Le fichier `_redirects` est fourni.
- **Vercel** : importez le dépôt sur <https://vercel.com/new> (préréglage « Vite »). `vercel.json` est fourni.
- Pour ces hébergeurs, renseignez `siteUrl` dans `public/content/site.json` (sitemap et aperçus de partage).

### Après la mise en ligne
- Nom de domaine : configurable dans les réglages de l'hébergeur.
- Référencement : déclarez `https://votre-site/sitemap.xml` dans [Google Search Console](https://search.google.com/search-console).
- Partage : testez l'aperçu LinkedIn avec le [Post Inspector](https://www.linkedin.com/post-inspector/).
- Si vous ajoutez un projet directement sur l'hébergement (sans reconstruire), relancez `npm run build`
  à l'occasion pour que le sitemap l'inclue.

---

## 5. Structure du code

```
portfolio/
├─ public/
│  ├─ content/          ← contenu éditable (JSON)
│  ├─ images/           ← photo, visuels de projets, créations
│  ├─ cv/               ← CV PDF
│  └─ favicon.svg, og-image.png, site.webmanifest, _redirects
├─ scripts/
│  ├─ generate-seo.mjs     ← sitemap, robots.txt, balises OG absolues, 404.html (après build)
│  └─ generate-images.mjs  ← icônes PNG et image de partage
└─ src/
   ├─ content/          ← types, chargement du contenu (point d'entrée pour un futur CMS)
   ├─ components/
   │  ├─ layout/        ← en-tête, menu mobile, pied de page, barre de progression, retour en haut
   │  ├─ projects/      ← cartes, couvertures, sections, galerie + visionneuse
   │  └─ ui/            ← boutons, animations, portrait, disponibilité, filtres…
   ├─ hooks/            ← thème clair/sombre, métadonnées SEO par page
   ├─ pages/            ← Accueil, À propos, Compétences, Projets, Projet, Parcours, Contact, 404
   └─ index.css         ← palette (variables CSS), typographie, composants
```

**Évolution vers un CMS** : `src/content/loader.ts` lit les fichiers JSON. Pour brancher un CMS (Strapi,
Sanity, Directus…) ou un espace d'administration, il suffit de remplacer ces URL par celles d'une API
renvoyant les mêmes structures (décrites dans `src/content/types.ts`).

**Palette** : les couleurs sont définies une seule fois en haut de `src/index.css` (thèmes clair et sombre).

## 6. Accessibilité et performances

- Respect de `prefers-reduced-motion` (animations désactivées), navigation clavier, lien d'évitement,
  libellés ARIA, contrastes AA, focus visibles.
- Thème clair/sombre selon le système, mémorisé après choix, sans flash au chargement.
- Pages chargées à la demande et préchargées au survol ; polices auto-hébergées ; images différées.

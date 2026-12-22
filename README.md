# DSCB — Portfolio Cinéma & Photographie (Hugo)

Portfolio minimaliste au style **cinéma sombre** conçu sur mesure avec [Hugo](https://gohugo.io/) et prêt pour un déploiement automatique sur GitHub Pages.

## Fonctionnalités

- **Accueil & Bande démo** — Bandeau plein écran avec vidéo d'ambiance muette en boucle et modale cinéma compatible Vimeo, YouTube, MP4/CDN ou lien externe.
- **Courts métrages** — Vignettes panoramiques avec extraits vidéo en boucle au survol (chargement différé), filtres par genre, lauriers de festivals, générique structuré, fiche technique et galerie de photogrammes en plein écran.
- **Lecture vidéo flexible** — Chaque film (et la bande démo) prend en charge :
  - `vimeo` (lecteur `dnt=1` chargé au clic, avec gestion du `hash` pour les liens privés)
  - `youtube` (`youtube-nocookie.com` chargé au clic)
  - `mp4` (auto-hébergé ou CDN externe type Cloudflare R2, S3, BunnyCDN)
  - `external` (photogramme plein cadre renvoyant vers une salle de visionnage externe)
- **Galeries photographiques** — Archives classées par catégories avec filtres instantanés, grilles éditoriales adaptatives (conversion automatique WebP + `srcset` par Hugo) et visionneuse chambre noire plein écran (navigation clavier, balayage tactile et métadonnées boîtier/pellicule).
- **À propos & Contact** — Biographie, portrait, palmarès & festivals, expositions, matériel, et formulaire de contact (compatible Formspree / Web3Forms ou ouverture automatique d'un courriel prérempli).

---

## Aperçu local

Lancez le serveur local Hugo avec rechargement automatique :

```bash
hugo server -D
```

Puis ouvrez `http://localhost:1313/dscb-portfolio/` dans votre navigateur.

Pour compiler le site en production localement :

```bash
hugo --gc --minify
```

---

## Personnalisation

### 1. Identité du site, bande démo et formulaire de contact
Modifiez [`hugo.toml`](hugo.toml) :
- Renseignez `baseURL`, `title`, `params.brand`, `params.email`, `params.location` et `[params.social]`.
- Dans `[params.reel]`, remplacez `poster` (`assets/images/reel-poster.jpg`), `ambientVideo` et `[params.reel.player]` (`vimeo`, `youtube`, `mp4` ou `external`).
- Dans `[params.contact]`, ajoutez une URL [Formspree](https://formspree.io/) ou [Web3Forms](https://web3forms.com/) dans `formAction` (ou laissez vide pour utiliser le mode `mailto:` intégré).

### 2. Ajouter un court métrage
Créez un nouveau dossier de film dans `content/films/` :

```bash
hugo new --kind films films/mon-court-metrage/index.md
```

Déposez `poster.jpg`, vos photogrammes (`still-01.jpg`, etc.) et un éventuel extrait muet `preview.mp4` dans `content/films/mon-court-metrage/`, puis configurez `player` dans l'en-tête YAML :

```yaml
# Lecteur Vimeo
player:
  type: "vimeo"
  id: "123456789"
  hash: "" # facultatif pour les vidéos privées

# Lecteur YouTube
player:
  type: "youtube"
  id: "dQw4w9WgXcQ"

# MP4 auto-hébergé ou CDN (ex. Cloudflare R2 / S3)
player:
  type: "mp4"
  src: "https://cdn.example.com/mon-film-1080p.mp4"

# Lien vers un lecteur externe
player:
  type: "external"
  url: "https://vimeo.com/123456789"
  label: "Voir le film sur Vimeo"
```

> **Conseil pour GitHub :** Hébergez les fichiers vidéo longs sur une plateforme externe ou un CDN (Vimeo, YouTube, Cloudflare R2, S3) et conservez dans le dépôt uniquement de courts extraits `preview.mp4` compressés (< 2 Mo).

### 3. Ajouter une série photographique
Créez un nouveau dossier dans `content/photography/` :

```bash
hugo new --kind photography photography/ma-serie/index.md
```

Placez vos images haute résolution (JPEG/PNG) dans `content/photography/ma-serie/` et listez-les sous `photos:` dans `index.md` avec `title`, `caption`, `camera`, `stock` et `aspect` (`"wide"`, `"landscape"` ou `"portrait"`). Hugo génère automatiquement les versions optimisées WebP et JPEG à la compilation.

---

## Déploiement sur GitHub Pages

Un workflow GitHub Actions prêt à l'emploi est inclus dans [`.github/workflows/hugo.yml`](.github/workflows/hugo.yml).

1. Initialisez Git et poussez le dépôt sur GitHub (branche `main`) :
   ```bash
   git init -b main
   git add .
   git commit -m "Initialisation du portfolio Hugo"
   gh repo create dscb-portfolio --public --source=. --push
   ```
2. Sur GitHub, ouvrez **Settings → Pages → Build and deployment → Source** et sélectionnez **GitHub Actions**.
3. Le workflow détecte automatiquement votre URL GitHub Pages (sous-chemin ou domaine personnalisé) et publie le site à chaque `git push` sur `main`.

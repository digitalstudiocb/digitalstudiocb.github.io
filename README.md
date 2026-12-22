# Digital Studio CB | Portfolio Cinéma & Photographie (Hugo)

Portfolio minimaliste au style **clair-obscur cinématographique** conçu sur mesure avec [Hugo](https://gohugo.io/) et déployé automatiquement sur **GitHub Pages** (`https://digitalstudiocb.github.io/`).

## Fonctionnalités

- **Accueil & Bande démo** : Bandeau plein écran avec vidéo d'ambiance muette en boucle et modale cinéma compatible Vimeo, YouTube, MP4/CDN ou lien externe.
- **Courts métrages** : Vignettes `16:9` avec extraits vidéo en boucle au survol (chargement différé), filtres par genre, lauriers de festivals, générique structuré, fiche technique et photogrammes en plein écran (jusqu'à 4K).
- **Lecture vidéo flexible** : Chaque film (et la bande démo) prend en charge :
  - `vimeo` (lecteur `dnt=1` chargé au clic, avec gestion du `hash` pour les liens privés)
  - `youtube` (`youtube-nocookie.com` chargé au clic)
  - `mp4` (auto-hébergé ou CDN externe type Cloudflare R2, S3, BunnyCDN)
  - `external` (photogramme plein cadre renvoyant vers une salle de visionnage externe)
- **Galeries photographiques (Studio & Terrain)** : Vignettes `16:9` sans recadrage, qualité image `q90` (WebP + JPEG) jusqu'en 4K (`3840px`) pour préserver les dégradés sombres clair-obscur, filtres par catégorie et visionneuse plein écran affichant boîtier, optique, réglages (`f/`, vitesse, `ISO`, Kelvin), éclairage Paul C. Buff et profil RawTherapee.
- **À propos & Contact** : Biographie Digital Studio CB, matériel (Sony a6700, Paul C. Buff, RawTherapee), palmarès, expositions et formulaire de contact (Formspree / Web3Forms ou ouverture `mailto:`).

---

## Aperçu local

Lancez le serveur local Hugo avec rechargement automatique :

```bash
hugo server -D
```

Puis ouvrez `http://localhost:1313/` dans votre navigateur.

Pour compiler le site en production localement :

```bash
hugo --gc --minify
```

---

## Workflow RawTherapee CLI -> Hugo (Sony a6700)

Les exports Web standard de **Digital Studio CB** sont calibrés en **JPEG qualité 90, 4:4:4, sRGB, 16:9 (`1920x1080` ou `3840x2160`)** afin de préserver la finesse des noirs clair-obscur.

1. Créez le dossier de votre nouvelle série photographique :
   ```bash
   hugo new --kind photography photography/ma-nouvelle-serie/index.md
   ```
2. Exportez vos fichiers RAW `.ARW` (Sony a6700) directement dans ce dossier avec le script du skill `photographe-studio` :
   ```bash
   ~/.gemini/config/skills/photographe-studio/scripts/export_rt_batch.sh \
     /chemin/vers/raw \
     content/photography/ma-nouvelle-serie \
     /chemin/vers/ClairObscur_Couleur.pp3 \
     web
   ```
   *(Pour un archivage maître ou tirage d'art, utilisez le mode `print` pour générer des fichiers TIFF 16 bits hors du dépôt Git.)*
3. Renseignez la liste `photos:` dans `content/photography/ma-nouvelle-serie/index.md` (`camera`, `lens`, `settings`, `lighting`, `profile`, `aspect`). Hugo génère automatiquement les déclinaisons adaptatives WebP et JPEG à `q90`.

---

## Ajouter un court métrage

Créez un nouveau dossier de film dans `content/films/` :

```bash
hugo new --kind films films/mon-court-metrage/index.md
```

Déposez `poster.jpg`, vos photogrammes (`still-01.jpg`, etc.) et un éventuel extrait muet `preview.mp4` (< 2 Mo) dans `content/films/mon-court-metrage/`, puis configurez `player` dans l'en-tête YAML (`vimeo`, `youtube`, `mp4` ou `external`).

---

## Déploiement automatique (GitHub Pages)

Le workflow [`.github/workflows/hugo.yml`](.github/workflows/hugo.yml) utilise les actions officielles natives **Node 24** et Hugo Extended `0.173.0`. Chaque `git push` sur la branche `main` compile et publie automatiquement le site sur `https://digitalstudiocb.github.io/`.

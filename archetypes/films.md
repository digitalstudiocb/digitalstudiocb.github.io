---
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
slug: "{{ .File.ContentBaseName }}"
date: {{ .Date }}
draft: false
featured: false
weight: 50
year: {{ now.Format "2006" }}
runtime: "08:30"
genre: "Fiction"
format: "Sony a6700 (ILCE-6700) · 4K 10-bit S-Log3"
aspect_ratio: "2.39:1"
role: "Scénario & Réalisation"
logline: "Un court synopsis en une phrase de votre court métrage."
poster: "poster.jpg"
# Boucle vidéo muette au survol (fichier dans le dossier du film, dans static/, ou URL CDN externe)
preview_video: ""

# Mode de lecture : "vimeo" | "youtube" | "mp4" | "external"
player:
  type: "vimeo"
  id: ""
  hash: ""
  # Pour type: "mp4" :
  # src: "https://cdn.example.com/film.mp4"
  # captions: ""
  # Pour type: "external" :
  # url: "https://vimeo.com/..."
  # label: "Regarder sur Vimeo"

laurels:
  - festival: "Nom du festival"
    distinction: "Sélection officielle"
    year: "{{ now.Format "2006" }}"

credits:
  - role: "Réalisation"
    name: "Digital Studio CB"
  - role: "Direction photo"
    name: "Nom"
  - role: "Montage"
    name: "Nom"
  - role: "Création sonore"
    name: "Nom"

stills:
  - src: "still-01.jpg"
    caption: "Description du plan"
---

Rédigez ici votre note d'intention, le contexte de tournage ou le synopsis détaillé.

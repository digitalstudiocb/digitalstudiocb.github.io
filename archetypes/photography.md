---
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
slug: "{{ .File.ContentBaseName }}"
date: {{ .Date }}
draft: false
featured: false
weight: 50
year: {{ now.Format "2006" }}
location: "Ville, Pays"
categories: ["Documentaire"]
camera: "Leica M6 / Kodak Portra 400"
cover: "01.jpg"
summary: "Courte présentation éditoriale de cette série photographique."

photos:
  - src: "01.jpg"
    title: "Planche 01"
    caption: "Légende ou lieu de prise de vue"
    camera: "Leica M6 · 35mm Summicron"
    stock: "Kodak Portra 400"
    aspect: "landscape"
---

Notes de série ou démarche artistique facultatives.

---
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
slug: "{{ .File.ContentBaseName }}"
date: {{ .Date }}
draft: false
featured: false
weight: 50
year: {{ now.Format "2006" }}
location: "Studio Digital Studio CB"
categories: ["Studio", "Clair-obscur"]
camera: "Sony a6700 (ILCE-6700)"
lighting: "Flashs Paul C. Buff · 5600K"
profile: "RawTherapee ClairObscur_Couleur"
cover: "01.jpg"
summary: "Courte présentation éditoriale de cette série photographique."

photos:
  - src: "01.jpg"
    title: "Planche 01"
    caption: "Description du cadrage et de la lumière"
    camera: "Sony a6700"
    lens: "50mm"
    settings: "f/8 · 1/200 s · ISO 100 · 5600K"
    lighting: "Rembrandt 4:1 · Octabox Paul C. Buff + Negative Fill"
    profile: "ClairObscur Couleur"
    aspect: "wide"
---

Notes de séance, direction de pose ou démarche artistique facultatives.

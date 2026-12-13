---
title: "La vérification de l'intégrité du lockfile entre dans le pipeline par défaut"
summary: "De plus en plus d'équipes vérifient que les dépendances installées correspondent à celles qui ont été relues. Le contrôle est peu coûteux, mais il change la façon d'approuver les mises à jour."
date: 2026-12-07
category: Security
tags:
  - Chaîne d'approvisionnement
  - Dépendances
  - CI
author: Stackwire
sources:
  - https://github.blog/security/
  - https://openssf.org/
whyItMatters: "La plupart des incidents de chaîne d'approvisionnement commencent par une dépendance qui a changé après la revue. Rendre ces contrôles par défaut transforme un sujet de spécialiste en étape routinière."
cover: /Images/Images-2-for-blog.jpeg
coverAlt: Illustration de couverture pour la brève sur l'intégrité des lockfiles
draft: false
---

<!-- Contenu d'exemple pour la prévisualisation. À remplacer avant le lancement. -->

## Ce qui s'est passé

Les contrôles d'intégrité des lockfiles quittent la liste de vérification de l'équipe sécurité pour rejoindre le pipeline partagé. Au lieu de supposer que le lockfile relu est celui qui a été installé, les équipes comparent les empreintes avant la première étape de build.

## Les détails

- Le contrôle est assez rapide pour tourner à chaque pull request, pas seulement lors des releases.
- Il détecte l'écart entre le lockfile en revue et celui utilisé par la CI.
- Il ne remplace pas la revue des dépendances ; il lui donne du sens.

## Quoi surveiller

Comment le contrôle signale une incohérence. Un diff clair et un lien vers la dépendance fautive comptent davantage qu'un pipeline rouge sans explication.

---
title: "Le système de types devient la première ligne de documentation"
summary: "Des types bien nommés et des unions étroites remplacent les commentaires dans les bases de code qui doivent rester lisibles. Le compilateur est le lecteur qui ne saute jamais une ligne."
date: 2026-12-03
category: Languages
tags:
  - TypeScript
  - Documentation
  - Types
author: Stackwire
sources:
  - https://www.typescriptlang.org/docs/
  - https://www.typescriptlang.org/blog/
whyItMatters: "La documentation dérive ; les types échouent bruyamment quand c'est le cas. Traiter la couche de types comme de la documentation rend le coût d'un changement visible dès la revue."
draft: false
---

<!-- Contenu d'exemple pour la prévisualisation. À remplacer avant le lancement. -->

## Ce qui s'est passé

Les équipes consacrent plus de temps de revue aux noms et aux formes, et moins aux commentaires qui répètent le code. Une bonne signature de type survit aux refactorisations ; un commentaire, souvent pas.

## Les détails

- Les unions étroites documentent les états qu'une valeur peut réellement prendre.
- Les types nommés donnent aux relecteurs un vocabulaire commun pour un concept métier.
- Le compilateur vérifie la documentation à chaque build, ce que les commentaires ne peuvent pas faire.

## Quoi surveiller

Si la couche de types reste lisible pour les personnes qui découvrent la base de code. Un type précis que personne ne peut déchiffrer n'est de la documentation que pour son auteur.

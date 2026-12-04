---
layout: illustration
title: "Loi de Hyrum"
slug: loi-hyrum
category: "Ingénierie & Technologie"
tagline: "Avec assez d'utilisateurs, tout comportement observable devient une dépendance."
description: "Observation de l'ingénieur Hyrum Wright, chez Google : quoi que promette la documentation d'une interface, ses utilisateurs finissent par dépendre de tout ce qu'elle laisse observer."
lang: fr
ref: illustration-loi-hyrum
flag: 🇫🇷
permalink: /illustrations/loi-hyrum/
---

## Définition

Hyrum Wright, ingénieur chez Google, a passé des années à conduire des migrations d'infrastructure dans l'une des plus grandes bases de code du monde. Il en a tiré une observation, connue depuis sous le nom de **loi de Hyrum** : "Avec un nombre suffisant d'utilisateurs d'une API, peu importe ce que vous promettez dans le contrat : tous les comportements observables de votre système seront utilisés par quelqu'un." Elle est reprise dans *Software Engineering at Google* (2020), dont il est l'un des auteurs.

Une interface sépare en principe ce qui est promis, la documentation, de la manière dont le système fonctionne en interne. Mais les utilisateurs observent tout : l'ordre des résultats, les délais de réponse, les messages d'erreur, les bugs. Plus ils sont nombreux, plus il est certain que l'un d'eux s'appuie sur un détail que personne n'a jamais promis. La loi prolonge la "loi des abstractions qui fuient" de Joel Spolsky (2002) : aucune abstraction ne cache entièrement ce qu'il y a dessous.

> Le contrat dit ce qu'on promet. L'usage dit ce qu'on doit.

## Pourquoi c'est important

**Chaque changement peut casser un usage** : corriger un bug, accélérer une réponse, changer l'ordre d'une liste, tout ce qui modifie un comportement observable peut casser un usage qui en dépendait, même si la documentation ne l'a jamais garanti.

**Le coût est payé par ceux qui maintiennent** : le système doit respecter deux contrats à la fois, celui qui est écrit et celui que l'usage a imposé. Les migrations prennent bien plus de temps que prévu, parce qu'il faut d'abord découvrir ce contrat implicite.

**Accepter la loi est aussi un choix** : le noyau Linux en a fait une règle. Linus Torvalds répète qu'on ne casse pas l'espace utilisateur : si une modification du noyau casse un programme qui fonctionnait, c'est la modification qu'on annule, même si le programme s'appuyait sur un comportement jamais promis.

## Exemples

**L'ordre des tables de hachage** : en Java, la documentation de HashMap précise que l'ordre de parcours n'est pas garanti. En pratique, il reste stable pendant des années. Chez Google, des milliers de programmes, et surtout de tests, avaient fini par en dépendre, ce qui transformait chaque changement de version de Java en chantier (Eddie Aftandilian, 2021).

**Le 29 février 1900 d'Excel** : le tableur Lotus 1-2-3 considérait à tort 1900 comme une année bissextile. Excel a repris cette erreur pour rester compatible avec les fichiers Lotus, et Microsoft ne l'a jamais corrigée : décaler toutes les dates casserait les feuilles de calcul qui s'appuient dessus.

## Contre-mesures

**Rendre aléatoire ce qui n'est pas garanti** : depuis 2012, le langage Go mélange volontairement l'ordre de parcours de ses tables associatives, pour que personne ne puisse en dépendre. Quand une version a oublié de le faire pour les petites tables, Go 1.3 a rétabli le mélange, quitte à casser les programmes qui s'y étaient habitués.

**Réduire la surface observable** : moins une interface expose de détails, comme l'ordre des résultats, le format des messages d'erreur ou la structure interne des réponses, moins il y a de choses dont dépendre.

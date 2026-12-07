---
layout: illustration
title: "Loi de Tesler"
slug: loi-tesler
category: "Ingénierie & Technologie"
tagline: "La complexité est incompressible : elle se déplace, elle ne disparaît pas."
description: "Idée défendue par Larry Tesler (Xerox PARC, Apple) : toute application a une part de complexité irréductible, que l'on peut seulement déplacer entre l'utilisateur et le système."
lang: fr
ref: illustration-loi-tesler
flag: 🇫🇷
permalink: /illustrations/loi-tesler/
---

## Définition

Larry Tesler, pionnier des interfaces chez Xerox PARC puis chez Apple, défendait une idée simple : chaque application comporte une part de complexité qu'aucune conception ne peut supprimer. La seule question est de savoir qui la prend en charge, l'utilisateur ou ceux qui conçoivent et développent le logiciel. C'est la **loi de Tesler**, ou loi de conservation de la complexité, parfois appelée "théorie du matelas d'eau" : ce qu'on enfonce d'un côté remonte de l'autre.

Tesler tranchait clairement en faveur de l'utilisateur : "Si un million d'utilisateurs perdent chacun une minute par jour à cause d'une complexité qu'un ingénieur aurait pu éliminer en une semaine en rendant le logiciel un peu plus complexe, on pénalise l'utilisateur pour faciliter le travail de l'ingénieur." L'idée s'est diffusée grâce à un entretien publié dans *Designing for Interaction* de Dan Saffer (2006).

> Simplifier pour l'utilisateur, c'est travailler davantage à sa place.

## Pourquoi c'est important

**Une interface simple a un coût** : chaque étape épargnée à l'utilisateur doit être prise en charge par le logiciel, qui doit deviner, vérifier ou corriger à sa place. Ce travail est fait une fois, lors de la conception, au lieu d'être répété par chaque utilisateur.

**Le calcul penche presque toujours du même côté** : un logiciel a bien plus d'utilisateurs que de développeurs. Une minute gagnée par utilisateur pèse vite plus lourd qu'une semaine de développement.

## Exemples

**Gypsy et la fin des modes** : au milieu des années 1970, chez Xerox PARC, Tesler et Tim Mott conçoivent Gypsy, l'un des premiers éditeurs de texte sans "modes". Dans les éditeurs de l'époque, il fallait passer d'un mode à l'autre pour insérer, effacer ou déplacer du texte, tout en se souvenant du mode actif. Gypsy retire cette charge à l'utilisateur et la confie au logiciel. On lui doit aussi l'une des premières versions du couper-coller.

**Le couper-copier-coller** : Tesler l'apporte ensuite chez Apple, où le Lisa et le Macintosh en font l'une des commandes de base des ordinateurs personnels. Déplacer du texte devient un geste simple, parce que le système gère ce que l'utilisateur devait jusque-là faire à la main.

## Limites

**La complexité totale n'est pas fixe** : le designer Bruce Tognazzini observe que les gens résistent à la réduction de la complexité. Quand une application se simplifie, ses utilisateurs s'attaquent à des tâches plus ambitieuses et la complexité revient par un autre chemin.

**Toute complexité n'est pas incompressible** : en 1986, dans "No Silver Bullet", Fred Brooks distingue la complexité essentielle, qui tient au problème lui-même, de la complexité accidentelle, qui tient aux outils et aux choix de conception. La loi de Tesler ne vaut que pour la première, la seconde peut réellement disparaître.

## Contre-mesures

**Distinguer l'essentiel de l'accidentel** : avant de simplifier, séparer ce que le problème impose de ce que la conception a ajouté. La seconde part peut être supprimée, la première seulement déplacée.

**Faire porter la complexité par le système** : valeurs par défaut, détection automatique, correction des saisies, chaque choix que le logiciel peut faire à la place de l'utilisateur en est un de moins à faire.

**Documenter la complexité absorbée** : ce que l'interface cache doit rester lisible pour ceux qui maintiennent le système.

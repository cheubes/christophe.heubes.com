---
layout: illustration
title: "Clôture de Chesterton"
slug: cloture-chesterton
category: "Épistémologie"
tagline: "Ne pas supprimer ce qu'on ne comprend pas encore."
description: "Principe formulé par G. K. Chesterton en 1929 : avant de supprimer une règle ou une structure existante, il faut comprendre pourquoi elle a été mise en place."
lang: fr
ref: illustration-cloture-chesterton
flag: 🇫🇷
permalink: /illustrations/cloture-chesterton/
---

## Définition

La **clôture de Chesterton** est un principe de prudence intellectuelle formulé par G. K. Chesterton dans son essai *The Thing* (1929), au chapitre "The Drift from Domesticity".

La règle est simple : **ne jamais supprimer une chose avant de comprendre pourquoi elle existe**. Ce qui paraît inutile ou obsolète a peut-être une raison qu'on ne voit pas encore. Chesterton l'illustre par une parabole :

"En matière de réforme des choses, par opposition à leur déformation, il existe un principe clair et simple, un principe que l'on qualifiera sans doute de paradoxe. Il existe en pareil cas une certaine institution ou une certaine loi ; disons, pour simplifier, une clôture ou une barrière érigée en travers d'une route. Le réformateur de type plus moderne s'en approche gaiement et dit : 'Je n'en vois pas l'utilité ; débarrassons-nous-en.' À quoi le réformateur plus intelligent fera bien de répondre : 'Si vous n'en voyez pas l'utilité, je ne vous laisserai certainement pas la supprimer. Allez-vous-en et réfléchissez. Puis, quand vous pourrez revenir me dire que vous en voyez l'utilité, je vous permettrai peut-être de la détruire.'"

> Avant de démonter une clôture, savoir pourquoi on l'a posée.

## Pourquoi c'est important

Ce principe s'oppose à la réforme aveugle et à l'optimisation sans compréhension :

**En développement logiciel** : supprimer du code mort sans comprendre pourquoi il a été écrit peut éliminer une protection contre un cas limite rare mais critique. La règle de lint ignorée depuis deux ans protégeait peut-être contre une vulnérabilité réelle. De même, refactoriser "cette couche absurde d'abstraction" peut révéler, trop tard, qu'elle absorbait des problèmes de performance ou de concurrence non documentés.

**En management** : supprimer un point hebdomadaire jugé inutile peut faire disparaître le seul moment où deux équipes se synchronisaient. La perte ne se voit que des semaines plus tard, sous forme de doublons, de malentendus et de décisions contradictoires.

**En santé publique** : la vaccination a rendu la rougeole si rare qu'on ne voit plus ce qu'elle empêche et certains finissent par la juger inutile. Quand la couverture vaccinale baisse, la maladie revient : la région Europe de l'OMS a recensé plus de 80 000 cas en 2018, trois fois plus qu'en 2017.

La clôture de Chesterton s'applique particulièrement aux systèmes complexes, évolutifs ou hérités, où la mémoire organisationnelle est fragmentée et les raisons originelles oubliées.

## Exemples

**La règle métier incompréhensible** : toute entreprise mature a ses "règles absurdes" : délais arbitraires, validations redondantes, formats étranges. Souvent, elles codifient une régulation légale, une fraude passée ou un incident client grave. Les supprimer sans investigation peut coûter cher.

**Le test unitaire "bizarre"** : ce test qui vérifie quelque chose d'apparemment évident a probablement été écrit après un bug en production. Le supprimer parce qu'il "teste du code trivial" est dangereux.

**La réglementation bancaire** : les règles de séparation des activités, les réserves obligatoires et les limites d'exposition sont chacune nées d'une crise financière. Les assouplir sans comprendre leur origine peut rouvrir la porte aux crises qu'elles devaient prévenir.

## Contre-mesures

**Documenter la raison d'être** : consigner pourquoi chaque règle ou décision importante a été prise, par exemple dans des Architecture Decision Records (ADR) en développement logiciel.

**Garder la trace des incidents** : tenir un historique des incidents qui ont motivé chaque contrainte, pour que la raison survive au départ de ceux qui l'ont vécue.

**Demander pourquoi avant de simplifier** : poser systématiquement la question "pourquoi ?" avant tout "on pourrait simplifier ça" et la répéter tant que la réponse reste superficielle, à la manière des 5 pourquoi de Toyota.

**Retirer de façon réversible** : quand la raison reste introuvable, désactiver d'abord et observer ce qui se passe avant de supprimer définitivement.

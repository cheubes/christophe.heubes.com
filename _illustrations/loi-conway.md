---
layout: illustration
title: "Loi de Conway"
slug: loi-conway
category: "Ingénierie & Technologie"
tagline: "Les systèmes reflètent la structure de communication de leur organisation."
description: "Formulée par Melvin Conway en 1968 : une organisation qui conçoit un système produit un design qui copie sa propre structure de communication."
lang: fr
ref: illustration-loi-conway
flag: 🇫🇷
permalink: /illustrations/loi-conway/
---

## Définition

En 1967, l'informaticien américain Melvin Conway soumet à la *Harvard Business Review* un article intitulé "How Do Committees Invent?". La revue le refuse, au motif que sa thèse n'est pas démontrée. Il paraît en avril 1968 dans la revue *Datamation*, avec cette conclusion : "les organisations qui conçoivent des systèmes sont contraintes de produire des designs qui copient leurs propres structures de communication."

Le mécanisme est simple : pour que deux parties d'un système fonctionnent ensemble, les personnes qui les conçoivent doivent se parler. Les frontières du système suivent donc les frontières entre équipes et ses interfaces suivent les canaux par lesquels ces équipes communiquent. En 1975, Fred Brooks reprend l'idée dans *The Mythical Man-Month* et la baptise **loi de Conway**.

> L'organigramme finit toujours dans le code.

## Pourquoi c'est important

**La qualité d'un système dépend de l'organisation qui le construit** : en étudiant Windows Vista, Nachiappan Nagappan, Brendan Murphy et Victor Basili (2008) ont montré que des indicateurs tirés de l'organisation (nombre d'ingénieurs ayant touché au code, départs, dispersion des contributions dans l'organigramme) prédisaient les composants défaillants mieux que les métriques tirées du code lui-même.

**Le premier découpage fige les suivants** : Conway le note dès 1968, le premier design est rarement le meilleur. Or, une fois les équipes formées autour de lui, le changer suppose de changer l'organisation. Plus elle est grande, moins elle est souple, et plus la loi pèse.

**Une organisation n'est pas un réservoir de bras** : Conway conclut qu'il faut une manière de gérer la conception qui ne suppose pas qu'ajouter du monde ajoute de la productivité. Sept ans plus tard, Brooks en fera la [loi de Brooks](/illustrations/loi-brooks/).

## Exemples

**Les compilateurs de Conway** : dans son article, Conway raconte qu'une société de recherche sous contrat devait produire deux compilateurs avec huit personnes. Cinq ont été affectées au compilateur COBOL, trois au compilateur ALGOL. Le compilateur COBOL fonctionnait en cinq phases, l'ALGOL en trois.

**Logiciel libre et logiciel commercial** : Alan MacCormack, John Rusnak et Carliss Baldwin (2012) ont comparé des logiciels de même fonction, développés les uns par des entreprises, les autres par des communautés de logiciel libre, plus faiblement coordonnées. Dans chaque paire, le logiciel libre était nettement plus modulaire, avec des écarts de couplage allant jusqu'à un facteur six.

## Contre-mesures

**Organiser les équipes selon les besoins de communication** : c'est la recommandation de Conway lui-même. Si deux composants doivent être étroitement liés, les personnes qui les construisent doivent pouvoir se parler facilement, ou former une seule équipe.

**La manœuvre de Conway inversée** : puisque l'organisation façonne le système, on peut s'en servir. On dessine d'abord l'architecture voulue, puis on organise les équipes pour qu'elles lui correspondent. Jonny LeRoy et Matt Simons ont décrit cette approche en 2010. Matthew Skelton et Manuel Pais l'ont ensuite développée dans *Team Topologies* (2019).

**Garder l'organisation souple** : Conway recommande de récompenser les managers qui gardent des équipes réduites et flexibles, capables de se réorganiser quand le design change.

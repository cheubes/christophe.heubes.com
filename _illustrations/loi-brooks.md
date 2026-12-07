---
layout: illustration
title: "Loi de Brooks"
slug: loi-brooks
category: "Ingénierie & Technologie"
tagline: "Ajouter des développeurs à un projet en retard le retarde davantage."
description: "Loi formulée par Fred Brooks dans The Mythical Man-Month (1975) : ajouter du monde à un projet logiciel en retard le retarde encore, à cause de la formation des nouveaux venus et d'une coordination qui croît plus vite que l'effectif."
lang: fr
ref: illustration-loi-brooks
flag: 🇫🇷
permalink: /illustrations/loi-brooks/
---

## Définition

En 1975, dans *The Mythical Man-Month*, Fred Brooks énonce, "en simplifiant outrageusement" selon ses propres mots, la **loi de Brooks** : "Ajouter des effectifs à un projet logiciel en retard le retarde encore." Il tire cette leçon de son expérience chez IBM, où il a dirigé au milieu des années 1960 le développement du système d'exploitation OS/360.

L'intuition voudrait qu'avec deux fois plus de monde, on aille deux fois plus vite. Brooks avance deux raisons pour lesquelles c'est faux dans la plupart des projets logiciels. D'abord, chaque nouveau venu doit être formé : ce sont les anciens qui le forment, au lieu d'avancer. Ensuite, la coordination croît plus vite que l'effectif : si chacun doit se coordonner avec chacun, chaque paire de personnes forme un lien à entretenir, soit n(n−1)/2 liens pour *n* personnes.

> Les personnes et les mois ne sont pas interchangeables.

## Pourquoi c'est important

**Le réflexe inverse reste la norme** : selon une étude britannique citée par Steve McConnell (1999), environ la moitié des responsables de projets "en dérive", qui dépassaient de plus de 30 % leur calendrier ou leur budget, ont tenté de les reprendre en main en ajoutant du personnel. Le renfort est la réponse la plus visible à un retard, et souvent la plus coûteuse.

**Le coût retombe sur ceux qui font avancer le projet** : ceux qui le connaissent passent leur temps à former et à répondre aux questions, au moment précis où le calendrier exige qu'ils produisent. Brooks décrit l'engrenage : le retard appelle des renforts, qui créent du retard, qui appellent de nouveaux renforts. S'y ajoute un effet plus général, l'[effet Ringelmann](/illustrations/effet-ringelmann/), selon lequel chacun fournit moins d'effort dans un groupe plus grand.

## Exemples

**Le calcul des liens** : à quatre personnes, il y a six liens à entretenir ; à huit, vingt-huit. Doubler l'équipe multiplie les liens par plus de quatre.

**OS/360** : le système d'exploitation des ordinateurs IBM System/360, l'un des plus gros projets logiciels de son époque, a connu les retards et les renforts que Brooks décrit. C'est de cette expérience qu'il a tiré son livre, et la loi qui porte son nom.

**Le logiciel libre** : en 1997, dans *La Cathédrale et le Bazar*, Eric Raymond soutient que le développement de Linux échappe en partie à la loi de Brooks, parce que ses nombreux contributeurs ne se coordonnent pas tous entre eux : chacun ne suit que les discussions qui le concernent. Ses critiques répondent que Linux ne réfute pas la loi, il la contourne en découpant le travail, ce qui confirme surtout qu'elle dépend de la façon dont les tâches se partagent.

## Limites

**Une simplification assumée** : Brooks la présentait lui-même comme une simplification. En simulant un projet de la NASA, Tarek Abdel-Hamid (1989) montre qu'ajouter du monde à un projet en retard en augmente toujours le coût, mais ne le retarde pas toujours.

**Surtout en fin de projet** : selon McConnell (1999), la loi vaut surtout en fin de projet. Un renfort arrivé au deuxième mois a le temps de devenir productif.

## Contre-mesures

**Renforcer tôt ou pas du tout** : un renfort arrivé tard consomme le temps qui manque. Quand le retard est là, Brooks recommande plutôt de revoir le calendrier ou de réduire le périmètre.

**Découper avant d'ajouter** : chaque personne ajoutée doit recevoir une tâche qui ne l'oblige pas à se coordonner avec tous les autres. Plus les interfaces entre modules sont nettes, plus le travail se partage. La [loi de Conway](/illustrations/loi-conway/) prolonge ce constat : la structure d'un système reflète celle des équipes qui le construisent.

**De petites équipes autour d'un noyau** : Brooks reprend l'"équipe chirurgicale" proposée par Harlan Mills, où une personne conçoit et écrit l'essentiel pendant que les autres l'assistent. L'équipe grandit sans que les liens à entretenir se multiplient.

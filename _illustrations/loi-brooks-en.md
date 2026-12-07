---
layout: illustration
title: "Brooks's Law"
slug: loi-brooks
category: "Engineering & Technology"
tagline: "Adding developers to a late project makes it later."
description: "Law stated by Fred Brooks in The Mythical Man-Month (1975): adding people to a late software project makes it later, because newcomers must be trained and coordination grows faster than headcount."
lang: en
ref: illustration-loi-brooks
flag: 🇬🇧
permalink: /en/illustrations/loi-brooks/
---

## Definition

In 1975, in *The Mythical Man-Month*, Fred Brooks stated **Brooks's law**, "oversimplifying outrageously" in his own words: "Adding manpower to a late software project makes it later." He drew the lesson from his time at IBM, where he managed the development of the OS/360 operating system in the mid-1960s.

Intuition says that twice the people should go twice as fast. Brooks gives two reasons why this is wrong for most software projects. First, every newcomer must be trained, and the veterans do the training instead of moving forward. Second, coordination grows faster than headcount: if everyone must coordinate with everyone, each pair of people is a link to maintain, n(n−1)/2 links for *n* people.

> People and months are not interchangeable.

## Why it matters

**The opposite reflex is still the norm**: according to a British study cited by Steve McConnell (1999), about half the managers of "runaway" projects, those more than 30% over schedule or budget, tried to bring them under control by adding staff. Reinforcement is the most visible response to a delay and often the most expensive one.

**The cost falls on the people moving the project forward**: those who know it spend their time training and answering questions, at the very moment the schedule needs them to deliver. Brooks describes the spiral: delay calls for reinforcements, which create delay, which calls for more reinforcements. A more general effect adds to it, the [Ringelmann effect](/en/illustrations/effet-ringelmann/), whereby each person puts in less effort in a larger group.

## Examples

**Counting the links**: four people have six links to maintain, eight have twenty-eight. Doubling the team more than quadruples the links.

**OS/360**: the operating system for IBM's System/360 computers, one of the largest software projects of its time, went through the delays and reinforcements Brooks describes. He drew his book from that experience, along with the law that bears his name.

**Open source**: in 1997, in *The Cathedral and the Bazaar*, Eric Raymond argued that Linux development partly escapes Brooks's law, because its many contributors do not all coordinate with one another. Each follows only the discussions that concern them. His critics answered that Linux does not refute the law, it works around it by splitting the work, which mostly confirms that the law depends on how tasks are divided.

## Limits

**An acknowledged simplification**: Brooks himself presented it as a simplification. Simulating a NASA project, Tarek Abdel-Hamid (1989) showed that adding people to a late project always increases its cost but does not always make it later.

**Mostly late in a project**: according to McConnell (1999), the law mostly applies late in a project. People added in the second month have time to become productive.

## Countermeasures

**Reinforce early or not at all**: reinforcements that arrive late consume the time that is missing. Once a project is late, Brooks recommends rescheduling or trimming the scope instead.

**Split before adding**: every person added should get a task that does not require coordinating with everyone else. The cleaner the interfaces between modules, the better the work divides. [Conway's law](/en/illustrations/loi-conway/) extends this observation: the structure of a system mirrors that of the teams that build it.

**Small teams around a core**: Brooks takes up the "surgical team" proposed by Harlan Mills, in which one person designs and writes most of the work while the others support them. The team grows without multiplying the links to maintain.

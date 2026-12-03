---
layout: illustration
title: "Conway's Law"
slug: loi-conway
category: "Engineering & Technology"
tagline: "Systems mirror the communication structure of the organizations that build them."
description: "Stated by Melvin Conway in 1968: an organization that designs a system produces a design that copies its own communication structure."
lang: en
ref: illustration-loi-conway
flag: 🇬🇧
permalink: /en/illustrations/loi-conway/
---

## Definition

In 1967, American computer scientist Melvin Conway submitted an article titled "How Do Committees Invent?" to the *Harvard Business Review*. The journal rejected it on the grounds that he had not proved his thesis. It appeared in April 1968 in *Datamation*, with this conclusion: "organizations which design systems (in the broad sense used here) are constrained to produce designs which are copies of the communication structures of these organizations."

The mechanism is simple: for two parts of a system to work together, the people who design them must talk to each other. The boundaries of the system therefore follow the boundaries between teams, and its interfaces follow the channels through which those teams communicate. In 1975, Fred Brooks took up the idea in *The Mythical Man-Month* and named it **Conway's law**.

> The org chart always ends up in the code.

## Why it matters

**The quality of a system depends on the organization that builds it**: studying Windows Vista, Nachiappan Nagappan, Brendan Murphy and Victor Basili (2008) showed that indicators drawn from the organization (number of engineers who touched the code, engineers who left, how contributions spread across the org chart) predicted failure-prone components better than metrics drawn from the code itself.

**The first split freezes the next ones**: as Conway noted in 1968, the first design is rarely the best. Yet once teams have formed around it, changing it means changing the organization. The larger the organization, the less flexible it is and the more the law weighs.

**An organization is not a pool of hands**: Conway concluded that design management needs a philosophy that does not assume adding people simply adds productivity. Seven years later, Brooks turned this into [Brooks's law](/en/illustrations/loi-brooks/).

## Examples

**Conway's compilers**: in his article, Conway tells of a contract research organization that had eight people to produce two compilers. Five were assigned to the COBOL compiler and three to the ALGOL compiler. The COBOL compiler ran in five phases, the ALGOL compiler in three.

**Open source and commercial software**: Alan MacCormack, John Rusnak and Carliss Baldwin (2012) compared software with the same function, developed either by companies or by more loosely coordinated open source communities. In every pair, the open source product was significantly more modular, with differences in coupling of up to a factor of six.

## Countermeasures

**Organize teams around communication needs**: this is Conway's own recommendation. If two components must be tightly linked, the people who build them must be able to talk easily or form a single team.

**The inverse Conway maneuver**: since the organization shapes the system, you can use it. First design the architecture you want, then organize teams to match it. Jonny LeRoy and Matt Simons described this approach in 2010, and Matthew Skelton and Manuel Pais developed it in *Team Topologies* (2019).

**Keep the organization flexible**: Conway recommends rewarding managers who keep their teams lean and flexible, able to reorganize when the design changes.

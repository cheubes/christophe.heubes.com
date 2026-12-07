---
layout: illustration
title: "Metcalfe's Law"
slug: loi-metcalfe
category: "Engineering & Technology"
tagline: "The value of a network grows as the square of its number of users."
description: "Idea put forward by Robert Metcalfe in the early 1980s: the cost of a network grows with its number of users, its value with the square of that number."
lang: en
ref: illustration-loi-metcalfe
flag: 🇬🇧
permalink: /en/illustrations/loi-metcalfe/
---

## Definition

In the early 1980s, Robert Metcalfe, co-inventor of Ethernet and co-founder of the company 3Com, had a problem: his salespeople were selling network cards for the first PCs, and nobody knew what a local network was for. So he projected a slide. The cost of a network grows with the number of connected machines, but its value grows with the number of possible connections between them, n(n−1)/2. Below a certain size, a network costs more than it brings in. Beyond that critical mass, its value takes off. About a decade later, writer George Gilder popularized the idea as **Metcalfe's law**.

This is the same arithmetic as [Brooks's law](/en/illustrations/loi-brooks/), read the other way: for Brooks, each link is a coordination cost; for Metcalfe, a source of value.

> A network is worth less for its members than for the links they can make.

## Why it matters

**It explains the race for size**: if value grows faster than the number of users, the largest network always becomes more attractive than its rivals, and the gap widens.

## Examples

**The telephone**: two telephones allow one call, five allow ten, a hundred allow 4,950. Each new subscriber adds as many possible links as there are existing subscribers.

**Ethernet**: armed with this argument, 3Com's salespeople pushed their customers past critical mass, estimated at about thirty machines. The company went from selling hundreds of network cards a month to millions.

**Facebook**: in 2013, for Ethernet's fortieth anniversary, Metcalfe finally tested his law against data. He fitted his curve to Facebook's user and revenue growth from 2004 to 2013. The fit is good, but it shows agreement, not proof.

**The dot-com bubble**: in the late 1990s, the law was used to justify outsized valuations. If value grows as the square of users, acquiring users at a loss always seems worthwhile. Metcalfe himself admits that such decisions, made "thanks in part to" his law, went badly wrong.

## Limits

**It rests on a fragile assumption**: it assumes all connections are worth the same. In 2006, Bob Briscoe, Andrew Odlyzko and Benjamin Tilly called it "wrong" and "dangerous": each member gets most of the value from a small number of contacts, and additional links are worth less and less. They proposed growth in n × log(n), much slower.

**It has never been measured**: in 2013, Metcalfe himself acknowledged that nobody, himself included, had ever made the case for or against his law with real data.

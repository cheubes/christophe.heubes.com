---
layout: illustration
title: "Gall's Law"
slug: loi-gall
category: "Engineering & Technology"
tagline: "A complex system that works grew from a simple system that worked."
description: "Maxim by John Gall (Systemantics, 1975): complex systems that work evolved from simple systems that worked, and those designed complex from the start do not work."
lang: en
ref: illustration-loi-gall
flag: 🇬🇧
permalink: /en/illustrations/loi-gall/
---

## Definition

In 1975, after rejections from some thirty publishers, American pediatrician John Gall self-published *General Systemantics*, picked up in 1977 under the title *Systemantics*. The book describes with irony how systems work and especially how they fail. It contains the passage now known as **Gall's law**: "A complex system that works is invariably found to have evolved from a simple system that worked. A complex system designed from scratch never works and cannot be patched up to make it work. You have to start over with a working simple system."

Its second half, often forgotten, is what gives it its force: a complex system that does not work cannot be fixed by adding to it, it has to be started over small.

> You don't build a system that works, you grow one.

## Why it matters

**A simple system that works teaches what the plan ignores**: it shows how the parts really interact and what users actually need. Each addition is made on a working base, and when something breaks, the cause lies in what was just added. Designed all at once, a system piles up interactions that no one has ever seen working together.

**Patching is not a way out**: faced with a large system that does not work, the temptation is to pile on fixes to save the investment. Gall says the opposite: without a working base, every fix adds complexity to a whole that still does not work.

**An intuition taken up by iterative methods**: shipping a minimal working version early and then extending it in small steps is Gall's law applied to project management.

## Examples

**Multics and Unix**: in the late 1960s, Bell Labs took part in Multics, a highly ambitious operating system. In 1969, the company withdrew, seeing no working system coming in the near term. Ken Thompson then wrote a far more modest system on a small unused PDP-7, soon joined by Dennis Ritchie. Its name, Unix, is a pun on Multics. Unix grew version after version, and its descendants and imitators, from macOS to Linux, now run a large share of the world's machines.

**ARPANET**: in 1969, the network linked four computers, at UCLA, the Stanford Research Institute, the University of California at Santa Barbara and the University of Utah. It grew node by node, adopted TCP/IP in 1983 and became the Internet.

**The NHS IT program**: launched in 2002 to give the whole English health service a national electronic patient record, the National Programme for IT was dismantled in 2011. Its forecast cost reached £9.8 billion, and in 2013 the UK Parliament's Public Accounts Committee called it "one of the worst and most expensive contracting fiascos in the history of the public sector".

**Louvois**: the French armed forces' "single interservice pay software" was meant to calculate the pay of every branch in one system. It produced a stream of pay errors, from overpayments to unpaid salaries, and the Ministry of Defense decided to abandon it in 2013 and launch its replacement, Source Solde.

## Limits

**A maxim, not a law**: Gall did not call it a law, and it rests on no proof. It is an observation from an ironic book, and its "invariably" is more a joke than a finding.

## Countermeasures

**Start with a minimal system that works end to end**: a first version that does few things but does them completely, rather than half of every feature.

**Grow in small verified steps**: every addition must leave the system working. If an addition breaks the whole, roll it back before going further.

**Start over small rather than patch**: this is Gall's own advice. When a large system designed all at once does not work, it is better to restart from a simple working core, reusing what can be reused.

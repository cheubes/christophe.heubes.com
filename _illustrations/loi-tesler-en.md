---
layout: illustration
title: "Tesler's Law"
slug: loi-tesler
category: "Engineering & Technology"
tagline: "Complexity is incompressible: it shifts, it doesn't disappear."
description: "Idea championed by Larry Tesler (Xerox PARC, Apple): every application has an irreducible share of complexity that can only be shifted between the user and the system."
lang: en
ref: illustration-loi-tesler
flag: 🇬🇧
permalink: /en/illustrations/loi-tesler/
---

## Definition

Larry Tesler, an interface pioneer at Xerox PARC and then at Apple, championed a simple idea: every application contains a share of complexity that no design can remove. The only question is who deals with it, the user or the people who design and build the software. This is **Tesler's law**, or the law of conservation of complexity, sometimes called the "waterbed theory": what you push down on one side rises on the other.

Tesler came down clearly on the user's side: "If a million users each waste a minute a day dealing with complexity that an engineer could have eliminated in a week by making the software a little more complex, you are penalizing the user to make the engineer's job easier." The idea spread through an interview published in Dan Saffer's *Designing for Interaction* (2006).

> Making things simpler for users means doing more of the work for them.

## Why it matters

**A simple interface has a cost**: every step spared to the user has to be handled by the software, which must guess, check or correct on the user's behalf. That work is done once, at design time, instead of being repeated by every user.

**The arithmetic almost always tips the same way**: software has far more users than developers. A minute saved per user quickly outweighs a week of development.

## Examples

**Gypsy and the end of modes**: in the mid-1970s at Xerox PARC, Tesler and Tim Mott designed Gypsy, one of the first text editors without "modes". In the editors of the time, users had to switch modes to insert, delete or move text and remember which mode was active. Gypsy took that burden off the user and gave it to the software. It also featured one of the first versions of cut and paste.

**Cut, copy and paste**: Tesler later brought it to Apple, where the Lisa and the Macintosh made it one of the basic commands of personal computers. Moving text became a simple gesture because the system handled what users previously had to do by hand.

## Limits

**Total complexity is not fixed**: designer Bruce Tognazzini observes that people resist reductions in complexity. When an application gets simpler, its users take on more ambitious tasks, and complexity comes back by another route.

**Not all complexity is incompressible**: in 1986, in "No Silver Bullet", Fred Brooks distinguished essential complexity, which comes from the problem itself, from accidental complexity, which comes from tools and design choices. Tesler's law only applies to the first; the second can truly disappear.

## Countermeasures

**Separate the essential from the accidental**: before simplifying, distinguish what the problem imposes from what the design has added. The second part can be removed, the first only shifted.

**Let the system carry the complexity**: defaults, automatic detection, input correction; every choice the software can make on the user's behalf is one less for the user to make.

**Document the absorbed complexity**: what the interface hides must remain readable for the people who maintain the system.

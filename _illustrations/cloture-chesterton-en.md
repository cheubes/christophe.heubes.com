---
layout: illustration
title: "Chesterton's Fence"
slug: cloture-chesterton
category: "Epistemology"
tagline: "Don't remove what you don't yet understand."
description: "Principle formulated by G. K. Chesterton in 1929: before removing an existing rule or structure, you must understand why it was put in place."
lang: en
ref: illustration-cloture-chesterton
flag: 🇬🇧
permalink: /en/illustrations/cloture-chesterton/
---

## Definition

**Chesterton's Fence** is a principle of intellectual caution formulated by G. K. Chesterton in his essay *The Thing* (1929), in the chapter "The Drift from Domesticity".

The rule is simple: **never remove something before understanding why it exists**. What looks useless or obsolete may have a reason no one can see yet. Chesterton illustrates it with a parable:

"In the matter of reforming things, as distinct from deforming them, there is one plain and simple principle; a principle which will probably be called a paradox. There exists in such a case a certain institution or law; let us say, for the sake of simplicity, a fence or gate erected across a road. The more modern type of reformer goes gaily up to it and says, 'I don't see the use of this; let us clear it away.' To which the more intelligent type of reformer will do well to answer: 'If you don't see the use of it, I certainly won't let you clear it away. Go away and think. Then, when you can come back and tell me that you do see the use of it, I may allow you to destroy it.'"

> Before tearing down a fence, find out why it was put up.

## Why it matters

This principle counters blind reform and optimization without understanding:

**In software development**: removing dead code without understanding why it was written can eliminate protection against a rare but critical edge case. The lint rule ignored for two years may have been guarding against a real vulnerability. Likewise, refactoring "that absurd layer of abstraction" may reveal, too late, that it was absorbing undocumented performance or concurrency problems.

**In management**: canceling a weekly meeting deemed useless can remove the only moment when two teams synchronized. The loss only shows weeks later, as duplicated work, misunderstandings and conflicting decisions.

**In public health**: vaccination has made measles so rare that people no longer see what it prevents and some end up judging it useless. When vaccination coverage drops, the disease returns: the WHO European Region recorded more than 80,000 cases in 2018, three times as many as in 2017.

Chesterton's Fence applies especially to complex, evolving or legacy systems, where organizational memory is fragmented and original reasons forgotten.

## Examples

**The incomprehensible business rule**: every mature company has its "absurd rules": arbitrary deadlines, redundant validations, odd formats. Often they codify a legal regulation, a past fraud or a serious customer incident. Removing them without investigation can be costly.

**The "weird" unit test**: the test that checks something apparently obvious was probably written after a production bug. Deleting it because it "tests trivial code" is dangerous.

**Banking regulation**: the separation of activities, mandatory reserves and exposure limits were each born from a financial crisis. Relaxing them without understanding their origin can reopen the door to the crises they were meant to prevent.

## Countermeasures

**Document the rationale**: record why each important rule or decision was made, for example in Architecture Decision Records (ADRs) in software development.

**Keep track of incidents**: maintain a history of the incidents that motivated each constraint, so that the reason outlives the people who experienced it.

**Ask why before simplifying**: systematically ask "why?" before any "we could simplify this" and keep asking as long as the answer stays shallow, in the manner of Toyota's 5 Whys.

**Remove reversibly**: when the reason cannot be found, disable first and watch what happens before removing for good.

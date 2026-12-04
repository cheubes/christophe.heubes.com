---
layout: illustration
title: "Hyrum's Law"
slug: loi-hyrum
category: "Engineering & Technology"
tagline: "With enough users, every observable behavior becomes a dependency."
description: "Observation by Google engineer Hyrum Wright: whatever an interface's documentation promises, its users end up depending on everything it lets them observe."
lang: en
ref: illustration-loi-hyrum
flag: 🇬🇧
permalink: /en/illustrations/loi-hyrum/
---

## Definition

Hyrum Wright, an engineer at Google, spent years leading infrastructure migrations in one of the largest codebases in the world. He drew an observation from it, since known as **Hyrum's law**: "With a sufficient number of users of an API, it does not matter what you promise in the contract: all observable behaviors of your system will be depended on by somebody." It is featured in *Software Engineering at Google* (2020), which he co-authored.

An interface is supposed to separate what is promised, the documentation, from how the system works internally. But users observe everything: the order of results, response times, error messages, bugs. The more of them there are, the more certain it is that one of them relies on a detail no one ever promised. The law extends Joel Spolsky's "law of leaky abstractions" (2002): no abstraction fully hides what lies beneath it.

> The contract says what you promise. Usage says what you owe.

## Why it matters

**Every change can break a usage**: fixing a bug, speeding up a response, changing the order of a list, anything that alters an observable behavior can break a usage that relied on it, even if the documentation never guaranteed it.

**The cost falls on maintainers**: the system has to honor two contracts at once, the written one and the one usage has imposed. Migrations take far longer than planned because that implicit contract has to be discovered first.

**Accepting the law is also a choice**: the Linux kernel made it a rule. Linus Torvalds keeps repeating that the kernel does not break user space: if a kernel change breaks a program that used to work, it is the change that gets reverted, even if the program relied on a behavior that was never promised.

## Examples

**Hash table ordering**: in Java, the HashMap documentation states that iteration order is not guaranteed. In practice it stays stable for years. At Google, thousands of programs, and above all tests, had come to depend on it, turning every Java version upgrade into a major project (Eddie Aftandilian, 2021).

**Excel's February 29, 1900**: the Lotus 1-2-3 spreadsheet wrongly treated 1900 as a leap year. Excel copied the error to stay compatible with Lotus files, and Microsoft never fixed it: shifting every date would break the spreadsheets that rely on it.

## Countermeasures

**Randomize what is not guaranteed**: since 2012, the Go language has deliberately shuffled the iteration order of its maps so that no one can depend on it. When one version forgot to do so for small maps, Go 1.3 brought the shuffling back, even at the cost of breaking programs that had grown used to it.

**Shrink the observable surface**: the fewer details an interface exposes, such as the order of results, the format of error messages or the internal structure of responses, the fewer things there are to depend on.

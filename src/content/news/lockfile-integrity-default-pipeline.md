---
title: Lockfile integrity checks are moving into the default pipeline
summary: More teams are verifying that the dependencies they install match the ones they reviewed. The check is cheap, but it changes how upgrades are approved.
date: 2026-12-07
category: Security
tags:
  - Supply chain
  - Dependencies
  - CI
author: Stackwire
sources:
  - https://github.blog/security/
  - https://openssf.org/
whyItMatters: Most supply-chain incidents start with a dependency that changed after review. Making integrity checks default turns a specialist concern into a routine step.
cover: /Images/Images-2-for-blog.jpeg
coverAlt: Cover illustration for the dispatch on lockfile integrity checks
draft: false
---

<!-- Sample content for layout preview. Replace before launch. -->

## What happened

Integrity checks for lockfiles are moving out of the security team's checklist and into the shared pipeline. Instead of trusting that the reviewed lockfile is the installed one, teams compare hashes before the first build step runs.

## The details

- The check is fast enough to run on every pull request, not just releases.
- It catches drift between the lockfile in review and the one used by CI.
- It does not replace dependency review; it makes the review meaningful.

## What to watch

How the check reports a mismatch. A clear diff and a link to the offending dependency matter more than a red pipeline with no explanation.

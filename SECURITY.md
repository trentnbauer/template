# Security policy

__APP__ is self-hosted, so a security problem in it can expose the data and keys of whoever runs it. Please report problems privately and give me a chance to fix them before they are public.

## Supported versions

Only the **latest release** gets security fixes: the newest `X.Y.Z` image on GitHub Packages, also tagged `latest`. A fix is published as a new release; older versions are not patched, so please update (`docker compose pull && docker compose up -d`).

## Reporting a vulnerability

**Use GitHub's private reporting:** [report a vulnerability](../../security/advisories/new). Only the maintainer can see it. Please do **not** open a public issue, pull request or discussion for a security problem.

A good report says what you found and what an attacker could do with it, the version and how it is run (Docker, sign-in on or off, behind a tunnel or proxy), and the steps to reproduce it. Please test only on your own instance and your own data, and remove credentials and personal data from the report.

This is looked after by one person in their spare time, so these are best-effort promises:

- I will **acknowledge** your report within **7 days**.
- I will tell you whether I think it is a vulnerability, and **keep you updated at least every 14 days** until it is fixed or closed.
- For a confirmed problem I aim to **release a fix within 30 days**, sooner for anything serious, and then publish an advisory that credits you (or not, if you prefer).
- If I decide it is not a vulnerability, I will explain why.

## What does not count

- Problems that need administrator access, or access to the server or its files, to begin with.
- Running it open to the internet with sign-in switched off.
- Findings in services outside this repository (Docker, Cloudflare, your sign-in provider), and scanner reports with no demonstrated impact.

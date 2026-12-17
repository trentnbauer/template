<!-- The title becomes the line in the app's "What's new" list: make it a clear sentence. -->

## What changed and why

## Release label (exactly one)

`release: fix` (bug fix, small tweak, dependency update), `release: minor` (new feature), `release: major` (breaking change) or `release: none` (docs, CI, tests only). It decides the next version number when this is merged.

## Checked

- [ ] Tests and build pass
- [ ] Tried in the running app, in both themes
- [ ] Wiki, `.env.example`, compose files and the env export updated if a setting changed
- [ ] If a security integration changed (CrowdSec, fail2ban, Turnstile, tunnel): its real-service test ran and passed, or it is listed below as not checked

## Not checked / known gaps

# Rulesets

`main.json` is the ruleset every repository uses on its default branch: no deletion or force-push, changes only through a pull request (squash only, no approvals needed, so auto-merge works), and these checks must pass: GitGuardian, CodeQL, *Release label* and *test*. It also turns on Code Quality's error-level gate.

GitHub does not copy rulesets from a template repository. After creating a repository from the template, import it once:

- Settings → Rules → Rulesets → New ruleset → Import a ruleset, and pick `main.json`; or
- `gh api -X POST repos/OWNER/REPO/rulesets --input .github/rulesets/main.json`

Before that, make sure each required check can run, or nothing can merge:

- **GitGuardian**: the GitGuardian app is installed on the repository.
- **CodeQL**: Settings → Code security → Code scanning → default setup is on.
- **Code Quality**: Settings → Code security → Code quality is on.
- **Release label** and **test**: the job names in `pr-label.yml` and `ci.yml`. If you rename a job, change the `context` here to match.

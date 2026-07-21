# Build Pipeline — hands-off with build agents (monorepo edition)

Setup: **one monorepo, many micro apps · agent-reviewer + you spot-check · CI-gated PRs.**

```
GitHub issues (from apps/<app>/docs/BACKLOG.md)
   → build-agent session works one ticket → opens a PR
   → CI gates it (typecheck + build for every app + invariant guards)
   → reviewer agent reviews (spec + the app's protected invariant)
   → YOU spot-check & merge → next ticket
```

- **Build agent**: a Claude Code session on this repo. Reads the app's spec and
  `apps/<app>/docs/BACKLOG.md`, works the top open `build-agent` issue for that app,
  opens one PR.
- **Reviewer agent**: run `/review` on each PR; checks the spec + that app's
  `apps/<app>/.pipeline/INVARIANT.txt`. Posts findings, does not merge.
- **You**: spot-check the reviewer's summary and merge. Only you merge.

## How enforcement works here

- CI (`.github/workflows/ci.yml`) typechecks and builds **every** workspace on every PR,
  so a change to `packages/*` that breaks a sibling app fails the build.
- Each app owns its protected invariant in `apps/<app>/.pipeline/INVARIANT.txt`; CI prints
  them all so reviewers see them on every run.
- Each app's `.pipeline/banned-patterns.txt` is grepped against that app's `src/` **and**
  the shared `packages/` on every run; a match fails the build. Every app inherits the
  no-secrets-in-client guard.

## Current protected invariants

| App | Invariant |
|---|---|
| nightmare-reprocessing (Facing) | Crisis resources always reachable, unpaywalled; no PTSD-cure claims; re-exposure voluntary, paced, stoppable. |
| co-dreaming (Overlap) | Single-player fully valuable before a partner joins; the shared space is private to the pair. |

When a new app joins the fleet, give it `apps/<app>/.pipeline/{INVARIANT.txt,banned-patterns.txt}`
— CI picks both up automatically.

## First run

1. This scaffolding is committed; CI runs on every PR and push to main.
2. Add `apps/<app>/docs/BACKLOG.md` per app, then `./scripts/seed-issues.sh <app>` to file
   the backlog as `build-agent` issues.
3. (Optional, recommended) require the `CI / verify` check on `main` in branch protection.
4. Start a session: "Read apps/<app>/docs/BACKLOG.md, work the top open build-agent issue
   for <app>, open one PR, stop for review."

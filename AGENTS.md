# Agent Instructions

These instructions apply to coding agents working in this repository. Read the
relevant package documentation and [the agent workflow](docs/agent-workflow.md)
before taking an assigned issue.

## Repository conventions

- This is a pnpm TypeScript monorepo. Keep changes in the package or app that
  owns the behavior and follow existing package boundaries.
- Use strict TypeScript, ESM imports with `.js` extensions, Biome formatting,
  Vitest tests, and the existing package scripts.
- Search for existing helpers, tests, and patterns before adding new
  abstractions or dependencies.
- Update directly related documentation when behavior or supported commands
  change.

## Scope and collaboration

- Work only on the assigned issue and its acceptance criteria. Keep each pull
  request focused on one deliverable.
- Inspect `git status` before editing. Treat existing staged, unstaged, and
  untracked files as owner data: do not overwrite, reformat, stage, or commit
  unrelated changes. Stage explicit paths rather than using `git add -A`.
- Use an issue branch and a pull request. Never push directly to `main`, rewrite
  shared history, or merge unrelated histories.
- Coordinate file ownership and dependencies using
  [the agent workflow](docs/agent-workflow.md). Do not have multiple writing
  agents edit the same files or share one writable checkout.

## Correctness and safety

- Preserve existing behavior unless the issue explicitly changes it. Prefer
  small, complete changes over broad refactors.
- Respect configured permission boundaries. Do not treat a user's request to
  build something as implicit approval for unrelated file writes, command
  execution, network access, publishing, or deployment.
- Keep secrets out of source, logs, tests, and pull requests. Use environment
  variables or the repository's approved secret handling.
- Surface failures clearly. Do not claim a command, test, build, or validation
  succeeded unless it actually completed successfully.
- Do not add a fallback that reports success when an operation failed or was
  skipped.

## Validation and handoff

- Add focused tests for behavior introduced or fixed, then run the narrowest
  relevant checks.
- Before requesting review, run the applicable checks from the repository root:
  `pnpm test`, `pnpm typecheck`, `pnpm build`, and `pnpm lint`. Report any
  failures accurately and distinguish pre-existing failures from regressions.
- In the pull request, summarize the change, list tests and commands run, note
  limitations or follow-up work, and link the tracking issue.

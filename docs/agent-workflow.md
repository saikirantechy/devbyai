# Multi-Agent Development Workflow

Use this workflow to divide repository work into reviewable tasks without
overlapping edits or losing track of validation and GitHub status.

## Roles

- **Coordinator:** Confirms scope and acceptance criteria, creates or updates
  the tracking issue, assigns file ownership, resolves dependencies, and
  integrates completed pull requests.
- **Implementer:** Owns the code and tests for one bounded issue, works on its
  branch, and reports files changed, checks run, and blockers.
- **Reviewer:** Reviews the proposed diff independently and reports actionable
  correctness, safety, and maintainability findings. Reviewers do not edit the
  implementer's work unless explicitly assigned a follow-up.
- **Verifier:** Runs the agreed tests and platform checks, records exact
  commands and results, and does not report unrun checks as passing.

One agent may fill more than one role on a small issue, but each issue has one
implementation owner and one integration owner.

## Start with a bounded issue

Create one GitHub issue for each independently reviewable deliverable. Include:

- Goal and user-visible result.
- In-scope and out-of-scope behavior.
- Acceptance criteria that can be verified.
- Dependencies on other issues.
- Likely files or packages and the implementation owner.
- Required tests, platforms, and documentation updates.

Do not split work solely by file or assign two writing agents to the same
shared interface. Identify shared integration points early, especially core
orchestration, provider/configuration types, CLI command registration, package
manifests, and the lockfile.

## Branch and workspace isolation

1. Start from the agreed base branch and create a branch for the issue.
2. Give each writing agent an isolated worktree or checkout. A shared writable
   checkout is not a parallel-work strategy.
3. Assign explicit file ownership. If another task needs an owned file, agree
   on the interface first and sequence the edits or create a separate,
   independent change.
4. Do not merge a branch until its ancestry and diff have been reviewed. If
   there is no common merge base, review and port selected changes; do not
   merge the histories blindly.
5. Open a focused pull request linked to its issue. The coordinator integrates
   reviewed work and updates dependent issues.

## Suggested task handoff

Use this information when assigning or returning a task:

```text
Issue and goal:
Acceptance criteria:
Dependencies:
Owned files/packages:
Out-of-scope files/behavior:
Validation commands:
Result and changed files:
Checks run and results:
Risks, limitations, or blockers:
Next handoff:
```

Agents should report blockers as soon as discovered rather than silently
changing scope. Do not report a task as complete while required acceptance
criteria or checks remain unmet.

## Delivery order for the current backlog

Keep dependent work in this order; parallelize only tasks with disjoint
ownership and verified interfaces:

1. Establish repository-wide agent instructions and this handoff process.
2. Review available prior work, then build the real coding-execution path:
   proposed changes, explicit approval, bounded writes and commands, validation,
   failure handling, and recovery.
3. Complete provider/model setup and catalog behavior, including verified
   capability and failure reporting for supported providers.
4. Deliver global installation/update behavior alongside CI and cross-platform
   validation.
5. Add the guided web/chatbot workflow and community-skill loading only with
   documented provenance and permission boundaries.
6. Align release documentation and packaging with behavior verified by tests.
   Treat IDE and hosted-site work as a later milestone, after the terminal
   workflow meets its acceptance criteria.

Track the specific acceptance criteria and dependencies in GitHub issues; this
sequence is not a substitute for issue-level scope.

## Pull request and status updates

Each pull request should include:

- The issue link and a concise summary.
- Acceptance criteria completed and any deferred items.
- Focused tests plus applicable repository checks, with exact results.
- Platform coverage and known limitations.
- Any follow-up issue needed to finish the milestone.

Update the issue and pull request when a milestone changes state, a dependency
blocks progress, or validation uncovers a scope change. Keep status updates
factual and do not claim remote publication or checks that have not completed.

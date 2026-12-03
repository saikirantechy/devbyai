# DevByAi pending work

Reviewed 3 December 2026 against fetched origin/main (`90326f2`) and the local
`feature/advanced-agent-team` branch (`fc378b3` before this report).

## Completed locally, awaiting publication

- Nine model-backed specialists and five sequential teams, including web apps,
  chatbots, security, accessibility, testing and release preparation.
- Three development skills, automatic team skill selection and explicit CLI skills.
- Project manifest inspection and JavaScript syntax-only checking tools.
- Last code validation: 221 tests passed, build and typecheck passed. Local fixture
  integration verified automatic skills, handoffs and interactive commands.
- GitHub publication failed: connector HTTP 403, Resource not accessible by
  integration. Direct Git push failed because no credentials are available.

## Prioritized backlog

| Priority | Work | Completion criteria |
| --- | --- | --- |
| P0 | Restore authenticated repository writes and publish feature branch | Push branch, open PR, verify remote commit and checks. Keep main protections intact. |
| P0 | Integrate earlier local work | Review feature/permanent-cli-install, feature/free-models-guided-build and feature/hackathon-workflow. Port changes onto cleaned main, resolve overlapping code, preserve the attribution cleanup and rerun tests. Do not blindly merge older history. |
| P0 | Implement actual coding execution | Replace the core Builder's static response with proposed diffs, approved writes, bounded command execution, real validation, failure recovery and rollback. Current specialists only return drafts. |
| P0 | Cross-platform global install and updates | Integrate managed installation and update work. Verify devbyai from a fresh terminal on Windows PowerShell, macOS and Linux, including after moving/deleting the original clone and interrupted updates. |
| P1 | Model setup and free/local model catalog | Integrate provider work; add model selection, health checks, capability checks, failure handling and clear provider limits. Current branch registers mock and OpenAI, with configurable OpenAI-compatible base URL. Verify free offerings before advertising them. |
| P1 | Guided beginner workflow | Integrate requirements questions, use-case selection, preview, explicit build approval and environment setup. Validate complete website and chatbot examples. |
| P1 | Continuous integration | Add build, typecheck and test workflows, including Windows/macOS/Linux checks. No .github workflow directory exists in this branch. |
| P1 | End-to-end product validation | Exercise real file edits, failed builds, cancellation, provider failures, secret handling and recovery. Syntax checks alone do not establish application correctness. |
| P1 | GitHub delivery workflow | Add authenticated repository creation, branch/commit/PR flows and clear handling of rejected pushes. Keep publishing explicitly authorized. |
| P2 | Community skill loading | Add a documented format, validation, provenance, versioning and permission controls before enabling third-party skill installation. |
| P2 | Release documentation and packaging | Align roadmap claims and versions with verified behavior, document setup/troubleshooting and publish a tested installation artifact. |
| P3 | IDE and hosted site | Build after the terminal workflow reliably completes an approved project from requirements through validation. |

This is a source and local-branch audit, not an exhaustive security audit or a
review of every GitHub issue. Earlier feature branches contain substantial work,
but their presence locally does not establish that they are integrated or released.

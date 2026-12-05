# DevByAi Website & Developer Platform — Build To-Do

> **Source brief:** [website/Resources/DEVBYAI-WEBSITE-MASTER-PROMPT.md](website/Resources/DEVBYAI-WEBSITE-MASTER-PROMPT.md)
> **Created:** 2026-12-04
> **Owner:** repository owner (approval required for publishing, deployment, licensing, and credentials)

**Status legend:** `[ ]` not started · `[~]` in progress · `[x]` done · `[!]` blocked
**Evidence rule:** only check an item after the change is in the repo and verified by a command, a test, or a rendered-browser check. Never check an item because a file or placeholder exists.

---

## Immediate blocker (verified 2026-12-04)

- [ ] Restore a compiling website baseline before any redesign work.
  - `website/src/components/App.tsx` (last modified 15:48:55) is the old broken version: hardcoded fallback admin password, invalid CSS-in-JS (`color: #fff`, `background: linear-gradient(...)`), undefined identifiers, and a duplicate React root.
  - Evidence: `pnpm build:website` fails at `App.tsx:153`; `pnpm --filter @devbyai/website typecheck` fails with TS1005/TS1127/TS1351.
  - Remove the fake `10/10`, `211 passing`, and `100%` bars (violates brief §15, §20, §33).

---

## Current verified baseline (2026-12-04)

Use this as the starting point for the audit; re-verify before publishing any claim.

- **Monorepo:** pnpm workspace with `packages/{agents,config,core,models,sdk,skills,tools,ui}`, `apps/cli`, and `website`.
- **CLI:** `@devbyai/cli` v0.1.0, bin `devbyai` → `apps/cli/dist/index.js`.
- **Root commands:** `setup`, `dev`/`cli`, `lint`, `lint:fix`, `format`, `typecheck`, `test`, `test:watch`, `build`, `build:website`, `start:website`, `preview`, `doctor`, `validate`, `validate:encoding`.
- **Website:** Vite + React workspace package `@devbyai/website`; currently a single `App.tsx` page (no router yet).
- **Admin auth (known gap):** client-side `VITE_ADMIN_PASSWORD` comparison in `website/src/components/App.tsx`. The password is bundled into the frontend and is not real authentication. Must be replaced with server-side auth.
- **AI providers:** `OpenAIProvider` exists in `packages/models/src/openai.ts`; `MockProvider` is the default. `createDefaultProviderRegistry()` registers OpenAI via a dynamic `require()` inside an ESM module — verify this actually works at runtime before claiming OpenAI support.
- **Docs:** `docs/{architecture,cli,getting-started,slash-commands,vision,agent-workflow}.md`, root `ROADMAP.md`.
- **Repository:** `github.com/saikirantechy/devbyai`.
- **Prior audit fixes already applied:** validation scripts, root `package.json` metadata/EOF, lockfile tracking, website workspace integration, unsafe project-name rejection in `GenerateProjectTool`.
- **Licensing:** no `LICENSE` file and no `license` field — do not state license terms publicly until the owner decides.

---

## Phase 1 — Repository audit

- [ ] 1.1 Map every package/app and its real responsibility against `docs/architecture.md`.
- [ ] 1.2 Verify every CLI command/flag against `apps/cli/src`; record working/broken with evidence.
- [ ] 1.3 Verify the 10 MCP tools (`analyze_code`, `generate_project`, `review_code`, `detect_bugs`, `search_repository`, `get_free_ai_models`, `generate_documentation`, `run_tests`, `analyze_dependencies`, `get_agent_skills`): schemas, real behavior, test coverage.
- [ ] 1.4 Verify agents and skills; classify each as Available / Beta / Experimental / In Development / Planned.
- [ ] 1.5 Verify AI provider reality: OpenAI request path, ESM registration, missing-key behavior; list only verified providers/models.
- [ ] 1.6 Determine true status of Desktop, Web, Cloud, Chat, and MCP products (code exists vs planned) — no availability claims without evidence.
- [ ] 1.7 Verify distribution: is `@devbyai/cli` published to npm? Are there GitHub releases/assets? Installation instructions must match reality.
- [ ] 1.8 Security pass: secrets in source/bundles, `VITE_ADMIN_PASSWORD`, command runner boundaries, path traversal, dependency audit.
- [ ] 1.9 Produce a feature inventory with status, evidence path, and public/internal classification.
- [ ] 1.10 Confirm licensing/monetization model before writing pricing or open-source terms.

**Acceptance:** every public claim traces to a file, test, command, or release artifact.

---

## Phase 2 — Product and website architecture

- [ ] 2.1 Define the public route table (only routes with real content).
- [ ] 2.2 Define the separate `/admin` route table and protected layout.
- [ ] 2.3 Define the content model: product, feature, provider, model, MCP tool, skill, doc page, release, changelog entry, roadmap item, announcement, integration, SEO record, analytics event, user, role, audit log.
- [ ] 2.4 Decide SPA + prerender vs SSG/SSR based on SEO needs; justify the choice and avoid a needless framework migration.
- [ ] 2.5 Define typed API contracts and runtime validation (Zod or equivalent).
- [ ] 2.6 Choose persistence (file/SQLite/server DB) with migrations; no in-memory fake backend.
- [ ] 2.7 Separate public and admin code paths so admin modules never ship in the public bundle.

---

## Phase 3 — Design system

- [ ] 3.1 Define design tokens: color, typography, spacing, radius, shadow, motion, z-index.
- [ ] 3.2 Implement light and dark themes with accessible contrast.
- [ ] 3.3 Build reusable primitives: Button, Card, Badge/Status, Nav, Footer, Terminal, CodeBlock, Tabs, Dialog, Table, Form controls, Toast, EmptyState.
- [ ] 3.4 Add reduced-motion support and visible focus styles.
- [ ] 3.5 Document the design system in `docs/` or `website/Resources/`.

---

## Phase 4 — Public website

- [ ] 4.1 Announcement banner (data-driven, dismissible).
- [ ] 4.2 Hero with verified value proposition, CTAs, and a realistic terminal demo.
- [ ] 4.3 Product demonstration section using actual commands/output, labeled if illustrative.
- [ ] 4.4 "Why DevByAi" benefits section based on verified capabilities.
- [ ] 4.5 Products hub and per-product pages with explicit availability status.
- [ ] 4.6 Features page with search/filter and per-feature evidence links.
- [ ] 4.7 Installation page: OS selection, prerequisites, copy buttons, verification, upgrade, uninstall, troubleshooting.
- [ ] 4.8 Models/providers directory limited to verified integrations.
- [ ] 4.9 MCP page with real tool schemas and copyable client config (only tested clients).
- [ ] 4.10 Agent skills directory (or clearly labeled planned state).
- [ ] 4.11 Documentation platform with sidebar, search, TOC, code copy, prev/next, deep links.
- [ ] 4.12 Changelog and public roadmap without fake completion percentages.
- [ ] 4.13 Community/contributing/about/security/privacy/terms pages with only real links.
- [ ] 4.14 Download/release center with real assets only.
- [ ] 4.15 404, error boundary, loading, and empty states.
- [ ] 4.16 No dead buttons or links; verify every route.

---

## Phase 5 — Admin platform

- [ ] 5.1 Remove `VITE_ADMIN_PASSWORD` and all client-side credential checks.
- [ ] 5.2 Implement server-side auth: password hashing, sessions, secure cookies, CSRF, rate limiting, session expiry, logout.
- [ ] 5.3 Add RBAC and authorization checks on every admin API (not just route guards).
- [ ] 5.4 Add audit logging for admin actions.
- [ ] 5.5 Implement CRUD + draft/preview/publish/unpublish/archive/reorder workflow.
- [ ] 5.6 Persist content and verify it survives restart.
- [ ] 5.7 Implement only admin modules backed by real data; omit the rest.
- [ ] 5.8 Analytics dashboard using real collected events; never invent metrics.
- [ ] 5.9 Tests for auth, authorization, and publishing boundaries.

---

## Phase 6 — Product integration

- [ ] 6.1 GitHub API integration with caching, rate-limit handling, and graceful fallback.
- [ ] 6.2 Releases/downloads sourced from real assets; no invented links.
- [ ] 6.3 Docs sourced from the repository to avoid duplication.
- [ ] 6.4 Models/MCP/skills metadata generated from code or a single verified source.
- [ ] 6.5 MCP client instructions only for clients actually tested.

---

## Phase 7 — Infrastructure stabilization

- [ ] 7.1 Keep UTF-8/JSON/BOM validation in `pnpm validate` and `pnpm validate:encoding`.
- [ ] 7.2 Maintain `.editorconfig` and `.gitattributes` for cross-platform line endings.
- [ ] 7.3 Add pre-commit or CI validation for lint, typecheck, tests, build, and encoding.
- [ ] 7.4 Unified commands: `setup`, `dev`, `build`, `test`, `lint`, `format`, `typecheck`, `validate`, `doctor`.
- [ ] 7.5 Startup orchestration: env validation, dependency check, port-conflict detection, readiness wait, clean shutdown.
- [ ] 7.6 Verify Windows, macOS, Linux, and WSL paths.
- [ ] 7.7 Dependency audit and removal of unused packages.

---

## Phase 8 — Marketing and SEO

- [ ] 8.1 Per-route title, meta description, canonical, Open Graph, and social preview images.
- [ ] 8.2 `sitemap.xml`, `robots.txt`, structured data; block `/admin` and private APIs.
- [ ] 8.3 Ensure public pages are crawlable (prerender/static output if needed).
- [ ] 8.4 Privacy-conscious analytics for real events (install-copy, outbound GitHub, docs search, CTA).
- [ ] 8.5 Launch materials with verified claims only (README, pitch, social posts, screenshots).
- [ ] 8.6 No fake statistics, testimonials, pricing tiers, or engagement.

---

## Phase 9 — Testing and QA

- [ ] 9.1 Unit tests for new logic and content validation.
- [ ] 9.2 Integration tests for admin CRUD, auth, and publishing.
- [ ] 9.3 E2E tests for navigation, install copy, theme switch, docs search, and admin flows.
- [ ] 9.4 Accessibility checks (keyboard, focus, contrast, reduced motion; WCAG 2.2 AA where practical).
- [ ] 9.5 Responsive checks at 360, 390, 768, 1024, 1440, 1920 px.
- [ ] 9.6 Browser-automation screenshots of key pages; fix visual defects.
- [ ] 9.7 Security tests: auth bypass, unauthorized API access, traversal, XSS.
- [ ] 9.8 Production build and frozen-lockfile install.
- [ ] 9.9 Report each requirement as PASS / FAIL / BLOCKED / PARTIALLY IMPLEMENTED / NOT IMPLEMENTED with evidence.

---

## Phase 10 — Deployment readiness

- [ ] 10.1 Environment schema validation and documented variables.
- [ ] 10.2 Health endpoint, logging, error reporting, monitoring plan.
- [ ] 10.3 CI/CD for build and checks; preview/staging/production separation.
- [ ] 10.4 Deployment, domain, HTTPS, backup, and rollback documentation.
- [ ] 10.5 No public deployment or purchase without owner authorization.

---

## Definition of done gate

- [ ] Distinctive, professional visual identity.
- [ ] Homepage communicates verified value.
- [ ] Public and admin functionality securely separated.
- [ ] Installation instructions tested end to end.
- [ ] Real downloads/releases where available.
- [ ] GitHub integration works with fallback.
- [ ] Docs accurate and searchable.
- [ ] Admin content persists; auth is server-side.
- [ ] SEO infrastructure implemented.
- [ ] No misleading statistics or claims.
- [ ] No broken navigation or buttons.
- [ ] Reliable startup; production build succeeds.
- [ ] Tests executed and reported honestly.
- [ ] Limitations documented.

---

## Guardrails (from the brief, §33)

- No fabricated capabilities, statistics, testimonials, downloads, or completion percentages.
- No secrets, hardcoded admin passwords, or exposed API keys.
- No unauthorized deployments, publishing, domains, or purchases.
- No force-push or history rewrite.
- No overwriting unrelated user changes.
- No claiming tests passed without running them.
- No stopping at a plan — implement, verify, and report.

---

## Owner decisions needed

- [ ] Add a `LICENSE` and choose the public license wording.
- [ ] Authorize npm publishing (or keep installation source-only for now).
- [ ] Confirm hosting/domain and whether any public deployment is allowed.
- [ ] Provide admin bootstrap credentials strategy (no committed secrets).
- [ ] Confirm which unfinished products (Desktop/Web/Cloud/Chat) should be shown as Planned vs hidden.

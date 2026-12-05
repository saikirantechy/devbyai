# DEVBYAI

<a href="https://devbyai.com" target="_blank">
  <img src="assets/logo.svg" alt="DEVBYAI Logo" width="600">
</a>

<br />

A free and open-source AI-powered development agent built for your terminal.

**Explore • Plan • Build • Review • Research • Test • Ship**

<br />

[Getting Started](##-getting-started) • [CLI Reference](docs/cli.md) • [Features](##-features) • [Architecture](##-architecture) • [Roadmap](##-roadmap) • [Contributing](##-contributing)

---

## ⚡ The Open Development Agent

DEVBYAI is a next-generation, terminal-first AI development environment designed to help developers move from an idea to production.

It is more than a chatbot in your terminal.

DEVBYAI is being built as an intelligent development system capable of helping you:

```text
EXPLORE → PLAN → BUILD → REVIEW → TEST → SHIP
```

With support for your preferred AI models and a future ecosystem of agents, tools, skills, extensions, browser automation, and developer workflows.

> **Build with AI. Stay in control.**

---

## ✨ DEVBYAI Experience

When you launch DEVBYAI:

```bash
pnpm dev
```

The experience is designed to feel like entering your AI-powered development workspace.

```text
        ██████╗ ███████╗██╗   ██╗██████╗ ██╗   ██╗ █████╗ ██╗
        ██╔══██╗██╔════╝██║   ██║██╔══██╗╚██╗ ██╔╝██╔══██╗██║
        ██║  ██║█████╗  ██║   ██║██████╔╝ ╚████╔╝ ███████║██║
        ██║  ██║██╔══╝  ╚██╗ ██╔╝██╔══██╗  ╚██╔╝  ██╔══██║██║
        ██████╔╝███████╗ ╚████╔╝ ██████╔╝   ██║   ██║  ██║██║

                             DEV BY AI

From Idea to Production.

────────────────────────────────────────────────────────────

  Workspace     DEVBYAI
  Provider      MockProvider
  Status        ● Ready

────────────────────────────────────────────────────────────

  What do you want to build?

  › Build a new feature...

────────────────────────────────────────────────────────────

  /help for commands • Ctrl+C to exit
```

> The interface is evolving as DEVBYAI grows. The goal is a premium, smooth, and interactive terminal experience without unnecessary complexity.

---

## 🚀 Why DEVBYAI?

AI development is rapidly changing.

Developers today use different tools for:

* 💻 Writing code
* 🤖 AI assistance
* 🔍 Exploring repositories
* 📋 Planning features
* 🧪 Testing
* 🔎 Reviewing code
* 🌐 Research
* 🚀 Deployment

DEVBYAI aims to bring these workflows together into a single, intelligent development environment.

```text
                          YOUR IDEA
                             │
                             ▼
                        ┌───────────┐
                        │  DEVBYAI  │
                        └─────┬─────┘
                              │
        ┌────────────────────┼────────────────────┐
        ▼                    ▼                    ▼
     EXPLORE                PLAN                 BUILD
         │                    │                    │
         └────────────────────┼────────────────────┘
                              ▼
                           REVIEW
                              │
                              ▼
                            TEST
                              │
                              ▼
                             SHIP
```

---

## 🌟 Features

### 🧠 Intelligent Development Pipeline

DEVBYAI is built around development phases.

| Phase           | Purpose                                          |
| --------------- | ------------------------------------------------ |
| 🔍 **Explore**  | Understand projects and navigate codebases       |
| 📋 **Plan**     | Design solutions and break down tasks            |
| 🛠️ **Build**   | Write, modify, and refactor code                 |
| 🔎 **Review**   | Analyze changes and verify correctness           |
| 🌐 **Research** | Investigate documentation and technical problems |
| 🧪 **Test**     | Validate implementation and detect issues        |
| 🚀 **Ship**     | Prepare software for production workflows        |

### ✅ Validation & Debugging Intelligence

DEVBYAI includes a powerful validation engine and debugging intelligence:

* **Enhanced Validation Engine** — Quick/standard/full modes, validation plans, and run IDs
* **Command Runner Tool** — Safe shell execution within workspace boundaries
* **Failure Memory** — Persistent failure tracking with retention limits
* **Error Context** — Structured failure context to power the Debug Agent
* **Test Intelligence** — Relevant test discovery and test command generation
* **Debug Agent** — Analyzes failures and suggests fixes from failure history
* **`/validate` command** — Plan display, mode support, and duration tracking
* **`/failures` command** — Instantly review failure history

### 💻 Terminal First

DEVBYAI lives where developers already work.

```bash
pnpm dev
```

Ask naturally:

```text
Build authentication for this application
```

```text
Explain this project
```

```text
Find security issues in this repository
```

```text
Create a plan for migrating this application
```

### 🤖 Model Independent

DEVBYAI is designed to be provider independent.

The long-term vision includes support for:

```text
Cloud AI Providers
        │
        ├── OpenAI
        ├── Anthropic
        ├── Google
        ├── OpenRouter
        │
        ▼
      DEVBYAI
        │
        ▼
Local AI Models
        │
        ├── Ollama
        └── Other Local Providers
```

You should have control over the models you use.

### 🧩 Extensible Architecture

DEVBYAI is designed to grow.

```text
DEVBYAI
│
├── CLI
├── Core
├── Models
├── Tools
├── Agents
├── Skills
├── SDK
├── Extensions
└── Future Ecosystem
```

### 🌐 DevByAi MCP

DEVByAi MCP (Model Context Protocol) exposes 10 developer tools to AI assistants and coding agents.

| Tool | Description |
|------|-------------|
| 🔍 `analyze_code` | Analyze code for quality, patterns, and potential issues |
| 📦 `generate_project` | Generate project/starter code (node-api, cli, web-app templates) |
| 👀 `review_code` | Review code for quality, style, and best practices |
| ⚡ `detect_bugs` | Detect potential bugs and runtime errors in code |
| 🔎 `search_repository` | Search across the entire repository for patterns |
| 🆓 `get_free_ai_models` | Listing of free/open-source AI models |
| 📝 `generate_documentation` | Generate README, API docs, or guides |
| 🧪 `run_tests` | Run tests for a project |
| 📊 `analyze_dependencies` | Analyze project dependencies for security/updates |
| 🤖 `get_agent_skills` | Get available agent skills and their capabilities |

#### Features

- **211 tests passing** across 16 test files
- ✅ TypeScript strict type checking across all packages
- ✅ All 10 MCP tools built and discoverable
- ✅ Built-in filesystem tools: read_file, write_file, list_directory, search_files, run_command
- ✅ Built-in skills: TypeScriptSkill, TestingSkill, CodeReviewSkill, DocumentationSkill
- ✅ GitHub Actions CI passing
- ✅ Modular monorepo architecture (10 workspace packages)

#### Quick Start

```bash
# Install dependencies
pnpm install

# Build the project
pnpm build

# Verify all MCP tools are discoverable
node -e "
const mod = require('./packages/tools/dist/index.js');
const { createDefaultToolRegistry } = mod;
const registry = createDefaultToolRegistry();
registry.register(new mod.AnalyzeCodeTool());
registry.register(new mod.GenerateProjectTool());
registry.register(new mod.ReviewCodeTool());
registry.register(new mod.DetectBugsTool());
registry.register(new mod.SearchRepositoryTool());
registry.register(new mod.GetFreeAiModelsTool());
registry.register(new mod.GenerateDocumentationTool());
registry.register(new mod.RunTestsTool());
registry.register(new mod.AnalyzeDependenciesTool());
registry.register(new mod.GetAgentSkillsTool());
console.log('MCP Tools:', registry.listNames().filter(t => !t.startsWith('read_') && !t.startsWith('write_')));
"
```

#### Integration

Add DevByAi to your MCP client using the setup guide, point `--root` at your project, and ask:

> **'Use DevByAi to analyze my project and suggest improvements.'**

Add `--allow-write` to create starter files or `--allow-tests` to execute tests in a trusted project.

### 🌐 Future Agent Ecosystem

DEVBYAI is being designed to support specialized agents.

```text
                    DEVBYAI
                       │
   ┌────────────┼────────────┐
   │            │            │
   ▼            ▼            ▼
EXPLORE       PLAN         BUILD
AGENT         AGENT        AGENT
   │            │            │
   └────────────┼────────────┘
              │
              ▼
           REVIEW
           AGENT
              │
              ▼
         TEST
         AGENT
            │
            ▼
         DEPLOY
         AGENT
```

This is part of the future architecture.

DEVBYAI will not introduce unnecessary multi-agent complexity until the foundation is ready.

### 🌐 Future Browser Intelligence

DEVBYAI may eventually support browser-powered development workflows.

Potential capabilities:

```text
🌐 Open Applications

🔍 Inspect Web Pages

🧪 Test User Flows

🐛 Debug Frontend Issues

📸 Capture Screenshots

📊 Analyze Browser Errors

🤖 Automate Web Workflows

This will be developed as a dedicated capability rather than mixing browser automation directly into the core CLI.
```

### 🧩 Skills

Future DEVBYAI Skills may provide specialized development knowledge.

Examples:

```text
⚛️ React

▲ Next.js

🟢 Node.js

🐍 Python

📱 Flutter

🐳 Docker

☸️ Kubernetes

🔐 Security

☁️ DevOps

🗄️ Databases
```

Skills may eventually provide:

```text
Instructions

Best Practices

Tools

Documentation Context

Development Patterns
```

---

# 🖥️ Installation

## Requirements

Before installing DEVBYAI, make sure you have:

* Node.js
* pnpm
* Git

Check your installation:

```bash
node --version
pnpm --version
git --version
```

## 📦 Install from Source

Clone the repository:

```bash
git clone https://github.com/saikirantechy/devbyai.git
```

Enter the project:

```bash
cd devbyai
```

Install dependencies:

```bash
pnpm install
```

Build the project:

```bash
pnpm build
```

Run DEVBYAI:

```bash
pnpm dev
```

> Installation and global package distribution are still evolving.

## 🪟 Windows

DEVBYAI is designed to work on Windows.

Recommended terminal:

```text
Windows Terminal
```

Recommended shell:

```text
PowerShell
```

Example:

```powershell
git clone https://github.com/saikirantechy/devbyai.git

cd devbyai

pnpm install

pnpm build

pnpm dev
```

## 🍎 macOS

Example setup:

```bash
git clone https://github.com/saikirantechy/devbyai.git

cd devbyai

pnpm install

pnpm build

pnpm dev
```

DEVBYAI is designed to support:

```text
Terminal
iTerm
Other modern terminal environments
```

## 🐧 Linux

Clone and run:

```bash
git clone https://github.com/saikirantechy/devbyai.git

cd devbyai

pnpm install

pnpm build

pnpm dev
```

DEVBYAI is designed for modern Linux terminal environments and SSH workflows.

---

# 🎮 Quick Start

From a cloned repository, install dependencies and build once:

```bash
pnpm install
pnpm build
```

Start the CLI from the repository during local development:

```bash
pnpm dev
```

Run a command during local development:

```bash
pnpm dev -- <command>
```

To run `devbyai` from any folder, first link the CLI globally by following the
[environment setup guide](resources/environment-setup.md). Cloning the repository
does not install the global command.

You can then begin interacting with DEVBYAI.

Example:

```text
› Explore this project
```

```text
› Explain the architecture
```

```text
› Create a plan for adding authentication
```

```text
› Review this codebase
```

---

# ⌨️ Commands

DEVBYAI supports both command-based and interactive workflows.

## General

```bash
pnpm dev
```

Launch the DEVBYAI interactive environment.

## Version

```bash
pnpm dev -- version
```

Display the current DEVBYAI version.

## Models

```bash
pnpm dev -- models
```

View available and configured AI models.

## Doctor

```bash
pnpm dev -- doctor
```

Check your DEVBYAI development environment.

## Initialization

```bash
pnpm dev -- init
```

Initialize DEVBYAI configuration.

---

# 💬 Interactive Commands

Inside the DEVBYAI interactive environment, slash commands provide quick access to supported capabilities.

Examples:

```text
/help
```

```text
/models
```

```text
/status
```

```text
/clear
```

```text
/exit
```

> Only commands with real implementations are considered available.

---

# 🧭 Development Pipeline

DEVBYAI follows a structured development workflow.

```text
┌──────────────────────────────────────────────────┐
│                                                  │
│                    DEVBYAI                       │
│                                                  │
└───────────────────────┬──────────────────────────┘
                        │
                        ▼
                   🔍 EXPLORE
                         │
                         ▼
                    📋 PLAN
                         │
                         ▼
                   🛠️ BUILD
                         │
                         ▼
                   🔎 REVIEW
                         │
                         ▼
                    🧪 TEST
                         │
                         ▼
                    🚀 SHIP
```

Not every task requires every phase.

DEVBYAI should eventually intelligently determine which phases are relevant while keeping the user in control.

---

# 🏗️ Architecture

DEVBYAI is structured as a modular monorepo.

```text
devbyai/
│
├── apps/
│   │
│   └── cli/
│       └── DEVBYAI Terminal Experience
│
├── packages/
│   ├── core/
│   │   └── Orchestration & Pipeline
│   │
│   ├── config/
│   │   └── Configuration Management
│   │
│   ├── models/
│   │   └── AI Provider Abstractions
│   │
│   ├── tools/
│   │   └── Agent Tool System
│   │
│   ├── ui/
│   │   └── Design System & Visual Components
│   │
│   ├── agents/
│   │   └── Future Agent Architecture
│   │
│   ├── skills/
│   │   └── Future Skills System
│   │
│   └── sdk/
│       └── Future Developer SDK
│
├── docs/
│
├── README.md
├── CONTRIBUTING.md
├── SECURITY.md
├── ROADMAP.md
│
├── biome.json
├── tsconfig.json
└── pnpm-workspace.yaml
```

---

# 🧠 Core Philosophy

## 🆓 Free and Open Source

DEVBYAI is being built as an open project.

The goal is to make powerful AI development tools more accessible.

## 🤖 Model Freedom

Users should not be unnecessarily locked into a single AI provider.

DEVBYAI aims to support flexibility and provider independence.

## 👤 User Control

AI should assist developers.

It should not silently take control.

DEVBYAI's long-term philosophy:

```text
AI POWER
+
USER CONTROL
=
BETTER DEVELOPMENT
```

## ⚡ Terminal First

The terminal remains one of the most powerful environments for developers.

DEVBYAI brings modern AI workflows directly into that environment.

## 🧩 Built to Expand

The first version is intentionally focused.

The long-term ecosystem can grow into:

```text
CLI
│
├── Development Agents
├── Browser Agents
├── Automation Agents
├── Skills
├── Tools
├── Extensions
├── SDK
├── IDE Integrations
└── Developer Ecosystem
```

But development happens step by step.

---

# 🛣️ Roadmap

## ✅ v0.1 — Foundation

* [x] TypeScript monorepo
* [x] CLI foundation
* [x] Core pipeline architecture
* [x] Configuration system
* [x] Model provider abstraction
* [x] Tool abstraction
* [x] Development documentation
* [x] Initial commands

---

## ✅ v0.1.x — Premium CLI Experience

* [x] Interactive terminal experience
* [x] DEVBYAI visual identity
* [x] Premium loading states
* [x] Pipeline visualization
* [x] Workspace status
* [x] Responsive terminal layouts
* [x] No-color mode
* [x] Improved onboarding

---

## ✅ v0.2 — AI Provider & Model System

* [x] OpenAI provider integration
* [x] API key management
* [x] Provider registry
* [x] Model listing
* [x] Streaming responses
* [x] Provider status display

---

## ✅ v0.3 — Agents, Skills, Hooks & Workflows

* [x] Agent system (Explorer, Planner, Builder, Reviewer)
* [x] Skill system (TypeScript, Testing, Code Review, Documentation)
* [x] Hook system with lifecycle events
* [x] Workflow system with pattern matching
* [x] Interactive commands (/agents, /skills, /workflows)

---

## ✅ v0.4 — Project Intelligence

* [x] Project Profile detection
* [x] File Index with exclusions
* [x] Context Engine with smart file selection
* [x] Task Memory with local persistence
* [x] Session Context management
* [x] Interactive commands (/project, /map, /context, /history)

---

## ✅ v0.5 — Debugging & Validation Intelligence

* [x] Smart error analysis
* [x] Test discovery
* [x] Build failure context
* [x] Debug workflows
* [x] Validation engine
* [x] Fix suggestions

---

## ✅ v0.6 — Enhanced Debugging & Validation

* [x] Enhanced Validation Engine (quick/standard/full modes, validation plans, run IDs)
* [x] Command Runner Tool (safe shell execution)
* [x] Failure Memory (persistent failure tracking)
* [x] Error Context (structured failure context)
* [x] Enhanced Test Intelligence (relevant test discovery, test command generation)
* [x] Debug Agent enhancement (role fix, validation context awareness)
* [x] Enhanced /validate command (plan display, mode support, duration tracking)
* [x] /failures command (failure history)
* [x] Comprehensive test suite (211 tests)

---

## 🔮 Future

* [ ] Provider & Model Intelligence
* [ ] Plugin & Extension SDK
* [ ] Developer Automation
* [ ] Browser Agent
* [ ] Browser Extension
* [ ] VS Code integration
* [ ] Deployment workflows
* [ ] Team collaboration

---

# 🧪 Development

Install dependencies:

```bash
pnpm install
```

Build all packages:

```bash
pnpm build
```

Run type checking:

```bash
pnpm typecheck
```

Run linting:

```bash
pnpm lint
```

Run tests:

```bash
pnpm test
```

Run DEVBYAI locally:

```bash
pnpm dev
```

---

# 📦 Project Structure

```text
DEVBYAI
│
├── apps
│   └── cli
│
├── packages
│   ├── core
│   ├── config
│   ├── models
│   ├── tools
│   ├── ui
│   ├── agents
│   ├── skills
│   └── sdk
│
├── docs
│   ├── architecture.md
│   ├── cli.md
│   ├── getting-started.md
│   └── vision.md
├── README.md
├── CONTRIBUTING.md
├── SECURITY.md
├── ROADMAP.md
│
├── biome.json
├── tsconfig.json
└── pnpm-workspace.yaml
```

---

# 🤝 Contributing

DEVBYAI is open to contributors.

Whether you are interested in:

```text
TypeScript

CLI Development

AI Agents

Developer Tools

AI Providers

Testing

Documentation

Developer Experience

Terminal UI

Architecture
```

Your contributions are welcome.

Please read:

```text
CONTRIBUTING.md
```

before contributing.

---

# 📚 Developer Resources

A dedicated [`resources/`](resources/) folder contains coding-focused guides for contributors who want to write code and add features.

| Resource | Description |
|----------|-------------|
| [`coding-standards.md`](resources/coding-standards.md) | TypeScript/ESM conventions, Biome formatting, commit style |
| [`api-reference.md`](resources/api-reference.md) | Quick reference for all `@devbyai/*` packages |
| [`writing-tests.md`](resources/writing-tests.md) | Vitest test patterns for tools, agents, skills |
| [`adding-a-tool.md`](resources/adding-a-tool.md) | Add a new filesystem/system tool |
| [`adding-a-provider.md`](resources/adding-a-provider.md) | Add a new AI model provider |
| [`adding-an-agent.md`](resources/adding-an-agent.md) | Add a new specialized agent |
| [`adding-a-skill.md`](resources/adding-a-skill.md) | Add a new reusable skill |
| [`adding-a-command.md`](resources/adding-a-command.md) | Add a new CLI command |
| [`adding-a-hook.md`](resources/adding-a-hook.md) | Add a pipeline lifecycle hook |
| [`adding-a-workflow.md`](resources/adding-a-workflow.md) | Add a phase workflow |
| [`config-guide.md`](resources/config-guide.md) | Configuration system (`devbyai.json`) |
| [`git-workflow.md`](resources/git-workflow.md) | Git workflow for forks, branches, and PRs |
| [`pr-checklist.md`](resources/pr-checklist.md) | Pre-submission checklist |
| [`control-tools-system.md`](resources/control-tools-system.md) | Control, register, and secure tools |
| [`adding-user-models.md`](resources/adding-user-models.md) | Add custom AI models |
| [`adding-user-providers.md`](resources/adding-user-providers.md) | Add custom AI providers |
| [`advanced-features.md`](resources/advanced-features.md) | Hooks, workflows, skills, agents, CLI commands |
| [`architecture/README.md`](resources/architecture/README.md) | AI coding platform architecture (12 guides) |
| [`skills/README.md`](resources/skills/README.md) | UI/UX, Dev, Doc, Format, Security skills + installation guide |
| [`skills/app-web-dev-skills.md`](resources/skills/app-web-dev-skills.md) | App, website, web app dev skills |
| [`skills/agent-skills.md`](resources/skills/agent-skills.md) | Reusable agent skill bundles |
| [`skills-system/README.md`](resources/skills-system/README.md) | Skills system technical design (14 sections) |
| [`skills/code-review/README.md`](resources/skills/code-review/README.md) | Advanced code review skills with tool support |
| [`skills/report-generator/README.md`](resources/skills/report-generator/README.md) | Report generator skills (audit, tests, coverage, deps, health) |

### Recommended flow for new users

1. Clone the repo: `git clone https://github.com/saikirantechy/devbyai.git`
2. Follow [`resources/environment-setup.md`](resources/environment-setup.md) to install deps, build, and run `devbyai` globally.
3. Fork & clone your fork (see [`resources/git-workflow.md`](resources/git-workflow.md)).
4. Pick a coding guide above based on what you want to build.
5. Write code + tests following [`resources/coding-standards.md`](resources/coding-standards.md).
6. Run checks: `pnpm lint && pnpm typecheck && pnpm test`.
7. Open a PR against `https://github.com/saikirantechy/devbyai.git` → `main`.

All code contributions are licensed under the [MIT License](https://opensource.org/licenses/MIT).

---

# 🛡️ Security

Security is important.

Please do not publicly disclose security vulnerabilities.

Read:

```text
SECURITY.md
```

for security reporting information.

---

# 💡 Vision

DEVBYAI is not trying to become another AI chat window.

The vision is bigger.

```text
TODAY

AI helps developers write code.

        │
        ▼

TOMMORROW

AI understands projects.

        │
        ▼

THE FUTURE

AI works alongside developers throughout
the complete software development lifecycle.

DEVBYAI is being built for that future.
```

---

# 🎯 Our Goal

Build something that feels:

```text
POWERFUL
    without being confusing

ADVANCED
    without being complicated

PREMIUM
    without being heavy

AUTOMATED
    without removing user control

OPEN
    without unnecessary restrictions
```

---

# 🧠 Built Step by Step

DEVBYAI is ambitious.

But ambition does not mean implementing everything immediately.

Our development philosophy:

```text
BUILD SMALL.

DESIGN BIG.

TEST EVERYTHING.

IMPROVE CONTINUOUSLY.
```

---

# 📊 Project Status

```text
DEVBYAI DEVELOPMENT STATUS
────────────────────────────────────

Foundation              ██████████  100%

CLI Architecture        ██████████  100%

Terminal Experience     ██████████  100%

AI Providers            ██████████  100%

Agents & Skills         ██████████  100%

Project Intelligence    ██████████  100%

Debugging & Validation  ██████████  100%

Extensions              █░░░░░░░░░  Future

Browser Intelligence    █░░░░░░░░░  Future

DEVBYAI is actively evolving.
```

---

# ❤️ Built for Developers

DEVBYAI is being built for developers who want:

* More control over AI
* Better terminal workflows
* Model flexibility
* Open-source tools
* Intelligent development automation
* A powerful but understandable AI development environment

---

<div align="center">

# DEVBYAI

### DEV BY AI

**From Idea to Production.**

<br />

```text
EXPLORE • PLAN • BUILD • REVIEW • TEST • SHIP
```

<br />

⭐ Star the project if you believe in the future of open AI-powered development.

<br />

**Build with AI. Stay in control.**

</div>
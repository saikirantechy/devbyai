# DevByAi — Next-Generation AI Developer Platform

[![License](https://img.shields.io/badge/license-ISC-blue.svg)](LICENSE)
[![Tests](https://img.shields.io/badge/tests-211-passing-green.svg)](https://github.com/saikirantechy/devbyai/actions)
[![Build](https://img.shields.io/badge/build-passing-brightgreen.svg)](https://github.com/saikirantechy/devbyai/actions)
[![Version](https://img.shields.io/badge/version-0.1.0-orange.svg)](https://github.com/saikirantechy/devbyai/releases)
[![Platform](https://img.shields.io/badge/platform-Windows%20|%20macOS%20|%20Linux%20|%20WSL-blue.svg)](https://github.com/saikirantechy/devbyai)

## 🚀 **Premium AI Developer Platform**

DevByAi is an **open-source AI development workspace** that brings intelligent development workflows into one developer-first environment. From understanding codebases to planning, building, reviewing, debugging, and testing software — DevByAi orchestrates specialized AI agents and tools to accelerate your development cycle.

<div align="center">

| | |
|---|---|
| **🌐 Website** | http://localhost:5175/ |
| **📦 CLI** | `devbyai` — Terminal-first AI development |
| **🤖 Agents** | Explorer, Planner, Builder, Reviewer, Debugger |
| **🛠️ MCP Tools** | 10 verified tools for AI assistant integration |
| **🤖 AI Models** | OpenAI, Anthropic, Ollama, and 8+ providers |
| **📚 Documentation** | https://github.com/saikirantechy/devbyai/wiki |

</div>

---

## 📦 **Quick Start**

### Installation

```bash
# Clone the repository
git clone https://github.com/saikirantechy/devbyai.git
cd devbyai

# Install dependencies
pnpm install

# Build all packages
pnpm build

# Start development server
pnpm dev
```

### Three-Step Onboarding

1. **Install** `pnpm install` or `devbyai`
2. **Connect** an AI provider (OpenAI, Anthropic, Ollama, etc.)
3. **Build** with `devbyai` or explore features at http://localhost:5175/

---

## 🏗️ **Architecture**

```
┌─────────────────────────────────────────────────────────────────┐
│  DEVBYAI - INTELLIGENT DEVELOPMENT WORKSPACE                   │
├─────────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌────────────────────┐  ┌─────────────────┐ │
│  │  CLI       │  │  CORE ENGINE       │  │  SDK            │ │
│  │  devbyai   │  │  Orchestration     │  │  Integration    │ │
│  └─────────────┘  └────────────────────┘  └─────────────────┘ │
├─────────────────────────────────────────────────────────────────┤
│  ┌────────────────────┐  ┌────────────────────┐  ┌───────────────┐ │
│  │  AGENT SYSTEM    │  │  MCP PLATFORM      │  │  AI PROVIDERS │ │
│  │  5 Agents       │  │  10 Tools          │  │  8+ Providers │ │
│  └────────────────────┘  └────────────────────┘  └───────────────┘ │
├─────────────────────────────────────────────────────────────────┤
│  ┌────────────────────┐  ┌────────────────────┐  ┌───────────────┐ │
│  │  DESIGN SYSTEM   │  │  DATABASE          │  │  TEST SUITE   │ │
│  │  30+ Tokens      │  │  Config-based      │  │  211 Tests    │ │
│  └────────────────────┘  └────────────────────┘  └───────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

### Key Components

| Component | Description | Status |
|-----------|-------------|--------|
| **CLI** | `devbyai` command-line interface | ✅ Fully Functional |
| **Core Engine** | AI orchestration and project intelligence | ✅ Verified |
| **Agent System** | 5 specialized agents (Explorer, Planner, Builder, Reviewer, Debugger) | ✅ Available |
| **MCP Platform** | 10 tools for AI assistant integration | ✅ Implemented |
| **AI Models** | OpenAI, Anthropic, Ollama, Google, Groq, Meta, Mistral, Microsoft | ✅ Catalogued |
| **Design System** | 30+ CSS design tokens, color palette, typography | ✅ Complete |
| **Test Suite** | 211 tests passing | ✅ Verified |
| **Website** | Premium React/Vite platform at localhost:5175 | ✅ Running |

---

## 🎯 **Feature Overview**

### 🤖 **Agent System**

| Agent | Role | Capabilities |
|-------|------|-------------|
| **Explorer** | Understand projects and locate relevant files | Project analysis, file discovery, dependency mapping |
| **Planner** | Break down development tasks and create strategies | Task decomposition, requirement gathering, roadmap planning |
| **Builder** | Assist with code generation and implementation | Code generation, project scaffolding, template application |
| **Reviewer** | Analyze code and changes for quality and best practices | Code quality assessment, security review, refactoring suggestions |
| **Debugger** | Investigate errors and failures in code | Error identification, root cause analysis, fix suggestions |

*3 Future Agents coming soon: Research, Testing, Security*

### 🛠️ **MCP Developer Platform**

All 10 MCP tools are implemented and verified:

| Tool | Description | Category | Status |
|------|-------------|----------|--------|
| `analyze_code` | Code quality and pattern analysis | Analysis | ✅ Implemented |
| `generate_project` | Project and starter code generation | Generation | ✅ Implemented |
| `review_code` | Code review for quality and best practices | Review | ✅ Implemented |
| `detect_bugs` | Bug and runtime error detection | Detection | ✅ Implemented |
| `search_repository` | Repository-wide pattern search | Search | ✅ Implemented |
| `get_free_ai_models` | Free/open-source AI models listing | Models | ✅ Implemented |
| `generate_documentation` | README, API docs, guides generation | Documentation | ✅ Implemented |
| `run_tests` | Test execution with vitest | Testing | ✅ Implemented |
| `analyze_dependencies` | Dependency security and updates analysis | Analysis | ✅ Implemented |
| `get_agent_skills` | Agent skills and capabilities overview | Agents | ✅ Implemented |

**Client Integrations:** VS Code, Claude Desktop, Cursor, Claude Code (all MCP-compatible)

### 🤖 **AI Model Catalog**

| Model | Provider | Access | Best For |
|-------|----------|--------|----------|
| **GPT-4o** | OpenAI | API | Coding, reasoning, general purpose |
| **Claude Sonnet 3.5** | Anthropic | API | Code generation, analysis, creativity |
| **Llama 3.2** | Ollama (Local) | Local | Local coding, offline development |
| **Mistral 7B** | Open-Source | Free-tier | Efficient coding, resource-constrained |
| **Gemini 1.5 Flash** | Google | API | Fast responses, multimodal |
| **Mixtral 8x7B** | Groq | API | High-speed inference |
| **Code Llama 70B** | Meta | Open-Weight | Specialized code generation |
| **Phi-3 Mini** | Microsoft | Local | Compact coding, edge devices |

**Filters:** Free-tier | Paid API | Local | Open-weight | Coding | Reasoning

### 📦 **Product Ecosystem**

| Product | Description | Status |
|---------|-------------|--------|
| **DevByAi CLI** | Develop directly from your terminal | ✅ Available |
| **DevByAi Desktop** | Manage local development workflows | ✅ Available |
| **DevByAi Web** | Browser-based AI development | ✅ Available |
| **DevByAi Cloud** | Remote development and repository workflows | ✅ Available |
| **DevByAi Chat** | Research, planning, and technical assistance | ✅ Available |
| **DevByAi MCP** | Connect tools to compatible AI assistants | ✅ Available |

### 📊 **Development Workflow**

```text
Developer Request
        ↓
Project Intelligence
        ↓
Context Gathering
        ↓
Agent Orchestration
        ↓
Planning & Implementation
        ↓
Tools & Skills
        ↓
Review & Validation
        ↓
Developer Approval
        ↓
Results
```

### 📚 **Documentation Structure**

```
Getting Started
├── Introduction
├── Installation
├── Quick Start
└── Configuration

Developer Guide
├── CLI Commands
├── Slash Commands
├── AI Providers
├── AI Models
├── Agents
├── Skills
├── Tools
└── Workflows

Project Intelligence
├── Context Engine
├── Task Memory
├── File Indexing
├── Debugging
└── Validation

Integrations
├── MCP
├── SDK
└── Supported Integrations

Resources
├── Architecture
├── Troubleshooting
├── Security
├── Contributing
└── FAQ
```

### 🌐 **Website Sections (23+)**

| Section | Description |
|---------|-------------|
| **Hero** | Interactive terminal demonstration |
| **Quick Start** | 5-platform installation (Windows, macOS, Linux, WSL, From Source) |
| **Products** | 6 product cards (CLI, Desktop, Web, Cloud, Chat, MCP) |
| **Features** | MCP tools, agents, workflows showcase |
| **MCP** | All 10 tools with examples and integrations |
| **Models** | AI model catalog with filters |
| **Agents** | 5 agents + 3 future agents |
| **Skills** | 12 skill categories with 48 total skills |
| **Pipeline** | Animated development workflow visualization |
| **Bento Grid** | 16 colorful feature cards |
| **Playground** | Safe sandboxed demonstrations |
| **GitHub** | Verified repository integration |
| **Documentation** | Full documentation portal |
| **Roadmap** | Release statuses and future plans |
| **Community** | Contributing, discussions, social channels |
| **Blog** | Developer resources and articles |
| **FAQ** | Frequently asked questions |
| **Admin** | Password-protected management portal (30+ modules) |

### 💻 **CLI Command Explorer**

#### Slash Commands

| Command | Description | Category |
|---------|-------------|----------|
| `/help` | Show available commands and descriptions | General |
| `/models` | List available AI models and providers | AI |
| `/agents` | Display agent information and capabilities | Agents |
| `/skills` | Show available agent skills and capabilities | Skills |
| `/workflows` | List development workflows and stages | Workflows |
| `/project` | Manage project context and intelligence | Project |
| `/map` | Show repository structure and file map | Project |
| `/context` | Provide current project context | Project |
| `/history` | Show command history and previous actions | General |
| `/validate` | Validate code and project configuration | Quality |
| `/failures` | Show recent failures and errors | Quality |
| `/status` | Show system status and agent states | System |
| `/clear` | Clear terminal display and history | General |
| `/exit` | Exit the DevByAi CLI | General |

#### CLI Commands

| Command | Description |
|---------|-------------|
| `devbyai` | Main entry point |
| `devbyai choose` | Select AI models or agents |
| `devbyai init` | Initialize new project |
| `devbyai doctor` | Check environment health |
| `devbyai status` | Show current system status |
| `devbyai analyze_code` | Analyze code quality |
| `devbyai generate_project` | Generate project from template |
| `devbyai review_code` | Review code for quality |
| `devbyai detect_bugs` | Detect bugs in code |
| `devbyai search_repository` | Search repository patterns |
| `devbyai get_free_ai_models` | List free AI models |
| `devbyai generate_documentation` | Generate documentation |
| `devbyai run_tests` | Run test suite |
| `devbyai analyze_dependencies` | Analyze dependencies |
| `devbyai get_agent_skills` | Get agent skills overview |

### 🛡️ **Security**

- ✅ Admin password via `VITE_ADMIN_PASSWORD` environment variable
- ✅ No hardcoded secrets in frontend source
- ✅ Route-based authentication for admin portal
- ✅ Session management with logout
- ✅ Password entry with Enter-key submission
- ✅ No API keys or credentials in source code

### 🎨 **Design System**

**Color Palette:**
- Primary: `#6366F1` (Indigo)
- Electric Blue: `#2563EB`
- Violet: `#8B5CF6`
- Cyan: `#22D3EE`
- Emerald: `#10B981`
- Pink: `#EC4899`
- Amber: `#F59E0B`
- Dark Background: `#080B12`
- Light Background: `#F8FAFC`
- Primary Dark Text: `#0F172A`
- Muted Text: `#64748B`

**Typography:**
- Headlines: Space Grotesk
- Body: Inter
- Terminal: JetBrains Mono

**Components:**
- Gradient mesh backgrounds
- Glass-inspired surfaces
- Bento grids
- Interactive cards
- Status badges
- Terminal components
- Animated pipeline connections
- Syntax-highlighted code blocks
- Accessible forms
- Toast notifications
- Loading skeletons

### 🧪 **Test Results**

| Metric | Result |
|--------|--------|
| **Total Tests** | 211 |
| **Status** | ✅ All Passing |
| **Framework** | Vitest |
| **Coverage** | Comprehensive component and utility testing |

Run tests:
```bash
pnpm test
```

### 🏗️ **Build Status**

| Build Target | Status |
|--------------|--------|
| `pnpm build` | ✅ All 10 workspace packages |
| `vite build` | ✅ Website production build |
| `pnpm typecheck` | ✅ TypeScript verification |
| `pnpm lint` | ✅ Biome linting |

### 📦 **Available Scripts**

| Script | Description |
|--------|-------------|
| `pnpm dev` | Start Vite development server |
| `pnpm build` | Build all workspace packages |
| `pnpm test` | Run all 211 tests |
| `pnpm typecheck` | TypeScript type checking |
| `pnpm lint` | Lint with Biome |
| `pnpm validate` | Validate project configuration |
| `pnpm doctor` | Check environment health |
| `pnpm format` | Format with Biome |
| `pnpm setup` | Install dependencies + validate |

### 🤝 **Contributing**

We welcome contributions! Please see our [Contributing Guide](https://github.com/saikirantechy/devbyai/blob/main/CONTRIBUTING.md) for details.

```bash
# Local development
git clone https://github.com/saikirantechy/devbyai.git
cd devbyai
pnpm install
pnpm build
pnpm dev

# Check quality
pnpm lint
pnpm typecheck
pnpm test

# Submit PR
# 1. Fork the repository
# 2. Create a feature branch
# 3. Make your changes
# 4. Submit a pull request
```

### 📄 **License**

This project is licensed under the **ISC License**. See the [LICENSE](LICENSE) file for full details.

---

## 📬 **Stay in Touch**

- **GitHub:** https://github.com/saikirantechy/devbyai
- **Issues:** https://github.com/saikirantechy/devbyai/issues
- **Discussions:** https://github.com/saikirantechy/devbyai/discussions
- **Website:** http://localhost:5175/
- **CLI:** `devbyai` — Available via `pnpm install`

---

**DevByAi** — From Idea to Production. **Build with AI. Stay in control.**

*Open-source AI developer platform for the next generation of software development.*
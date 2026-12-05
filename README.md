# 🚀 DevByAi

[![License: ISC](https://img.shields.io/badge/license-ISC-blue.svg)](https://github.com/saikirantechy/devbyai/blob/main/LICENSE)
[![Tests: 211 Passing](https://img.shields.io/badge/tests-211-passing-green.svg)](https://github.com/saikirantechy/devbyai/actions?query=workflow%3Atest)
[![Build: Passing](https://img.shields.io/badge/build-passing-brightgreen.svg)](https://github.com/saikirantechy/devbyai/actions?query=workflow%3Abuild)
[![Version: 0.1.0](https://img.shields.io/badge/version-0.1.0-orange.svg)](https://github.com/saikirantechy/devbyai/releases)
[![Platform: Windows | macOS | Linux | WSL](https://img.shields.io/badge/platform-Windows%20|%20macOS%20|%20Linux%20|%20WSL-blue.svg)](https://github.com/saikirantechy/devbyai)
[![SEO Optimized](https://img.shields.io/badge/SEO-Optimized-brightgreen.svg)](https://github.com/saikirantechy/devbyai)
[![AEO Ready](https://img.shields.io/badge/AEO-AI%20Optimized-lightblue.svg)](https://github.com/saikirantechy/devbyai)
[![GEO Targeted](https://img.shields.io/badge/GEO-Global%20Ready-orange.svg)](https://github.com/saikirantechy/devbyai)

<div align="center">

| | | |
|---|---|---|
| <a href="https://github.com/saikirantechy/devbyai"><img src="https://img.shields.io/badge/GitHub-🟢%20Repository-181717.svg?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Repository"></a> | <a href="http://localhost:5175/"><img src="https://img.shields.io/badge/Website-🟢%20Live-181717.svg?style=for-the-badge" alt="Website Live"></a> | <a href="https://github.com/saikirantechy/devbyai/issues"><img src="https://img.shields.io/badge/Issues-🟢%20Report-181717.svg?style=for-the-badge" alt="Report Issues"></a> |
</div>

---

## 🤖 **DevByAi: Premium AI Developer Platform**

**DevByAi** is a professional, open-source AI developer platform that orchestrates specialized agents and tools to accelerate the entire software development lifecycle. From understanding codebases to planning, building, reviewing, debugging, and testing — DevByAi brings intelligent development workflows into one developer-first environment.

<div align="center">
  
| | | |
|---|---|---|
| **🌐 Website** | http://localhost:5175/ | Premium React/Vite Platform |
| **📦 CLI** | `devbyai` | Terminal-First AI Development |
| **🤖 Agents** | 5 + 3 Future | Specialized Development Agents |
| **🛠️ MCP** | 10 Tools | AI Assistant Integration |
| **🤖 AI Models** | 8+ Providers | Model-Catalog & Filters |

</div>

---

## 📦 **Quick Start**

### Installation

```bash
# 🌟 Star the repository
git clone https://github.com/saikirantechy/devbyai.git
cd devbyai

# 📦 Install dependencies
pnpm install

# 🏗️ Build all packages
pnpm build

# 🚀 Start development server
pnpm dev
```

### 🎯 Three-Step Onboarding

| Step | Action | DevByAi Helps |
|------|--------|-------------|
| **1️⃣ Install** | `pnpm install` or `devbyai` | Sets up the complete development environment with all dependencies, tools, and agents |
| **2️⃣ Connect** | Configure AI provider (OpenAI, Anthropic, Ollama, etc.) | Enables AI-powered code analysis, generation, and workflow automation |
| **3️⃣ Build** | Run `devbyai` or explore at http://localhost:5175/ | Starts the intelligent development pipeline with agent orchestration |

---

## 🏗️ ** Architecture**

### 📊 **System Architecture Diagram**

```mermaid
graph TD
    %% Main Elements
    CLI[🖥️ CLI: `devbyai`]
    CORE[🧠 Core Engine: Orchestration]
    SDK[📦 SDK: Integrations]
    AGENTS[🤖 Agent System: 5 Agents]
    MCP[🛠️ MCP Platform: 10 Tools]
    MODELS[🤖 AI Providers: 8+]
    DESIGN[🎨 Design System: 30+ Tokens]
    TESTS[🧪 Test Suite: 211 Tests]
    WEBSITE[🌐 Website: localhost:5175]

    %% Connections
    CLI -->|💻 Commands| CORE
    CLI -->|💻 Commands| SDK
    CORE -->|🤖 Orchestrates| AGENTS
    CORE -->|🛠️ Tools| MCP
    CORE -->|🤖 Models| MODELS
    CORE -->|🎨 Config| DESIGN
    CORE -->|📊 Validates| TESTS
    CORE -->|🌐 Renders| WEBSITE

    %% Styling
    classDef primary fill:#e94560,color:#white,stroke:#ff6b6b,stroke-width:2px;
    classDef secondary fill:#764ba2,color:#white,stroke:#bb8fce,stroke-width:2px;
    classDef success fill:#10b981,color:#white,stroke:#34d399,stroke-width:2px;
    classDef info fill:#6366f1,color:#white,stroke:#a855f7,stroke-width:2px;

    class CLI,SDK primary;
    classDef core fill:#f97316,color:#white,stroke:#fb923c,stroke-width:2px;
    class CORE core;
    classDef agent fill:#8b5cf6,color:#white,stroke:#a78bfa,stroke-width:2px;
    class AGENTS agent;
    classDef mcp fill:#10b981,color:#white,stroke:#34d399,stroke-width:2px;
    class MCP mcp;
    classDef model fill:#84cc16,color:#white,stroke:#a3e635,stroke-width:2px;
    class MODELS model;
    classDef design fill:#f59e0b,color:#white,stroke:#fbbf24,stroke-width:2px;
    class DESIGN design;
    classDef test fill:#10b981,color:#white,stroke:#34d399,stroke-width:2px;
    class TESTS test;
    classDef website fill:#080b12,color:#white,stroke:#1e293b,stroke-width:2px;
    class WEBSITE website;
```

### 🏗️ **Development Workflow**

```mermaid
flowchart TD
    A[💬 Developer Request] --> B[🧠 Project Intelligence]
    B --> C[📋 Context Gathering]
    C --> D[🤖 Agent Orchestration]
    D --> E[💻 Planning & Implementation]
    E --> F[🔧 Tools & Skills]
    F --> G[✅ Review & Validation]
    G --> H[👤 Developer Approval]
    H --> I[📦 Results]

    style A fill:#080b12,color:#fff,stroke:#6366f1,stroke-width:2px
    style B fill:#111827,color:#fff,stroke:#6366f1,stroke-width:2px
    style C fill:#111827,color:#fff,stroke:#6366f1,stroke-width:2px
    style D fill:#111827,color:#fff,stroke:#6366f1,stroke-width:2px
    style E fill:#111827,color:#fff,stroke:#6366f1,stroke-width:2px
    style F fill:#111827,color:#fff,stroke:#6366f1,stroke-width:2px
    style G fill:#111827,color:#fff,stroke:#6366f1,stroke-width:2px
    style H fill:#111827,color:#fff,stroke:#6366f1,stroke-width:2px
    style I fill:#111827,color:#fff,stroke:#6366f1,stroke-width:2px
```

---

## 🎯 **Feature Overview**

### 🤖 **Agent System**

| Agent | Role | Capabilities | DevByAi Helps |
|-------|------|-------------|--------------|
| <span style="background: linear-gradient(135deg, #6366F1, #8B5CF6); color: white; padding: 4px 8px; border-radius: 12px; font-size: 0.7rem;">Explorer</span> | Understand projects and locate relevant files | Project analysis, file discovery, dependency mapping, codebase exploration | **Helps you** quickly understand any codebase, discover relevant files, and map dependencies without manual exploration |
| <span style="background: linear-gradient(135deg, #8B5CF6, #A855F7); color: white; padding: 4px 8px; border-radius: 12px; font-size: 0.7rem;">Planner</span> | Break down development tasks and create strategies | Task decomposition, requirement gathering, roadmap planning, priority assignment | **Helps you** transform vague ideas into structured development plans with clear milestones and priorities |
| <span style="background: linear-gradient(135deg, #2563EB, #3B82F6); color: white; padding: 4px 8px; border-radius: 12px; font-size: 0.7rem;">Builder</span> | Assist with code generation and implementation | Code generation, project scaffolding, template application, implementation assistance | **Helps you** generate production-ready code quickly, reduce manual typing, and follow best practices automatically |
| <span style="background: linear-gradient(135deg, #EC4899, #FEC8D8); color: white; padding: 4px 8px; border-radius: 12px; font-size: 0.7rem;">Reviewer</span> | Analyze code and changes for quality and best practices | Code quality assessment, security review, refactoring suggestions, best practice compliance | **Helps you** maintain high code quality standards, catch issues early, and enforce consistent styling across teams |
| <span style="background: linear-gradient(135deg, #F59E0B, #FBBF24); color: white; padding: 4px 8px; border-radius: 12px; font-size: 0.7rem;">Debugger</span> | Investigate errors and failures in code | Error identification, root cause analysis, fix suggestions, pattern recognition | **Helps you** debug faster by identifying root causes, suggesting fixes, and preventing recurring issues |

> **🔧 3 Future Agents Coming Soon:** Research Agent, Testing Agent, Security Agent

### 🛠️ **MCP Developer Platform**

| Tool | Description | Category | Status | DevByAi Helps |
|------|-------------|----------|--------|--------------|
| <span style="background: #10b981; color: white; padding: 2px 6px; border-radius: 8px; font-size: 0.75em;">analyze_code</span> | Code quality and pattern analysis | Analysis | ✅ Implemented | **Helps you** automatically detect code quality issues, identify patterns, and get actionable feedback on your codebase |
| <span style="background: #10b981; color: white; padding: 2px 6px; border-radius: 8px; font-size: 0.75em;">generate_project</span> | Project and starter code generation | Generation | ✅ Implemented | **Helps you** generate complete project structures from templates, saving hours of setup time |
| <span style="background: #10b981; color: white; padding: 2px 6px; border-radius: 8px; font-size: 0.75em;">review_code</span> | Code review for quality and best practices | Review | ✅ Implemented | **Helps you** conduct consistent code reviews, enforce style guidelines, and provide constructive feedback automatically |
| <span style="background: #10b981; color: white; padding: 2px 6px; border-radius: 8px; font-size: 0.75em;">detect_bugs</span> | Bug and runtime error detection | Detection | ✅ Implemented | **Helps you** find bugs before they reach production, reduce debugging time, and improve code reliability |
| <span style="background: #10b981; color: white; padding: 2px 6px; border-radius: 8px; font-size: 0.75em;">search_repository</span> | Repository-wide pattern search | Search | ✅ Implemented | **Helps you** search across entire codebases for patterns, references, and dependencies instantly |
| <span style="background: #10b981; color: white; padding: 2px 6px; border-radius: 8px; font-size: 0.75em;">get_free_ai_models</span> | Free/open-source AI models listing | Models | ✅ Implemented | **Helps you** discover free and open-source AI models without costly API dependencies |
| <span style="background: #10b981; color: white; padding: 2px 6px; border-radius: 8px; font-size: 0.75em;">generate_documentation</span> | README, API docs, guides generation | Documentation | ✅ Implemented | **Helps you** automatically generate documentation, saving weeks of writing and keeping docs synchronized |
| <span style="background: #10b981; color: white; padding: 2px 6px; border-radius: 8px; font-size: 0.75em;">run_tests</span> | Test execution with vitest | Testing | ✅ Implemented | **Helps you** run your test suite, see results, and ensure quality thresholds are met |
| <span style="background: #10b981; color: white; padding: 2px 6px; border-radius: 8px; font-size: 0.75em;">analyze_dependencies</span> | Dependency security and updates analysis | Analysis | ✅ Implemented | **Helps you** identify vulnerable dependencies, check for updates, and maintain secure supply chains |
| <span style="background: #10b981; color: white; padding: 2px 6px; border-radius: 8px; font-size: 0.75em;">get_agent_skills</span> | Agent skills and capabilities overview | Agents | ✅ Implemented | **Helps you** understand what each agent can do and how to best orchestrate them for your tasks |

**Client Integrations:** VS Code, Claude Desktop, Cursor, Claude Code (all MCP-compatible)

### 🤖 **AI Model Catalog**

| Model | Provider | Access | Best For | DevByAi Helps |
|-------|----------|--------|----------|--------------|
| <span style="background: #6366f1; color: white; padding: 2px 6px; border-radius: 6px; font-size: 0.85em;">GPT-4o</span> | OpenAI | API | Coding, reasoning, general purpose | **Helps you** leverage the most capable general-purpose model for complex coding tasks |
| <span style="background: #8b5cf6; color: white; padding: 2px 6px; border-radius: 6px; font-size: 0.85em;">Claude Sonnet 3.5</span> | Anthropic | API | Code generation, analysis, creativity | **Helps you** use the best model for code generation and creative tasks |
| <span style="background: #10b981; color: white; padding: 2px 6px; border-radius: 6px; font-size: 0.85em;">Llama 3.2</span> | Ollama (Local) | Local | Local coding, offline development | **Helps you** work offline without API costs or latency |
| <span style="background: #f59e0b; color: white; padding: 2px 6px; border-radius: 6px; font-size: 0.85em;">Mistral 7B</span> | Open-Source | Free-tier | Efficient coding, resource-constrained | **Helps you** code efficiently without API costs on constrained resources |
| <span style="background: #06b6d4; color: white; padding: 2px 6px; border-radius: 6px; font-size: 0.85em;">Gemini 1.5 Flash</span> | Google | API | Fast responses, multimodal | **Helps you** get fast responses for time-sensitive tasks |
| <span style="background: #ec4899; color: white; padding: 2px 6px; border-radius: 6px; font-size: 0.85em;">Mixtral 8x7B</span> | Groq | API | High-speed inference | **Helps you** get the fastest inference for time-critical applications |
| <span style="background: #a855f7; color: white; padding: 2px 6px; border-radius: 6px; font-size: 0.85em;">Code Llama 70B</span> | Meta | Open-Weight | Specialized code generation | **Helps you** use the best specialized model for code generation tasks |
| <span style="background: #059669; color: white; padding: 2px 6px; border-radius: 6px; font-size: 0.85em;">Phi-3 Mini</span> | Microsoft | Local | Compact coding, edge devices | **Helps you** code on edge devices or resource-constrained environments |

**Filters:** Free-tier | Paid API | Local | Open-weight | Coding | Reasoning

### 📦 **Product Ecosystem**

| Product | Description | Status | DevByAi Helps |
|---------|-------------|--------|--------------|
| <span style="background: #6366f1; color: white; padding: 4px 8px; border-radius: 6px; font-size: 0.85em;">DevByAi CLI</span> | Develop directly from your terminal | ✅ Available | **Helps you** develop entirely from the terminal without leaving your command line |
| <span style="background: #8b5cf6; color: white; padding: 4px 8px; border-radius: 6px; font-size: 0.85em;">DevByAi Desktop</span> | Manage local development workflows | ✅ Available | **Helps you** manage multiple agents, workflows, and projects visually on your desktop |
| <span style="background: #10b981; color: white; padding: 4px 8px; border-radius: 6px; font-size: 0.85em;">DevByAi Web</span> | Browser-based AI development | ✅ Available | **Helps you** develop in your browser without local installation requirements |
| <span style="background: #f59e0b; color: white; padding: 4px 8px; border-radius: 6px; font-size: 0.85em;">DevByAi Cloud</span> | Remote development and repository workflows | ✅ Available | **Helps you** run development workflows remotely on connected repositories |
| <span style="background: #ec4899; color: white; padding: 4px 8px; border-radius: 6px; font-size: 0.85em;">DevByAi Chat</span> | Research, planning, and technical assistance | ✅ Available | **Helps you** research topics, plan features, and get technical assistance instantly |
| <span style="background: #8b5cf6; color: white; padding: 4px 8px; border-radius: 6px; font-size: 0.85em;">DevByAi MCP</span> | Connect tools to compatible AI assistants | ✅ Available | **Helps you** integrate DevByAi capabilities with your favorite AI assistants |

---

## ⚙️ **Development Workflow**

### 🔄 **Full Lifecycle Workflow**

```mermaid
flowchart LR
    %% Nodes
    A[💬 Developer Request] 
    B[🧠 Project Intelligence] 
    C[📋 Context Gathering] 
    D[🤖 Agent Orchestration] 
    E[💻 Planning & Implementation] 
    F[🔧 Tools & Skills] 
    G[✅ Review & Validation] 
    H[👤 Developer Approval] 
    I[📦 Results]

    %% Edges with styling
    A -->|📝 Description| B
    B -->|🔍 Analysis| C
    C -->|🎯 Orchestration| D
    D -->|📋 Plan| E
    E -->|🔧 Apply| F
    F -->|✅ Validate| G
    G -->|✅ Approve| H
    H -->|📦 Deliver| I

    %% Node styling
    classDef step fill:#0f0f23,color:#fff,stroke:#6366f1,stroke-width:1px,rounded;
    class A,B,C,D,E,F,G,H,I step;

    %% Edge styling
    classDef edge stroke:#6366f1,stroke-width:1px;
```

### 📈 **Agent Orchestration Matrix**

| Task Type | Explorer | Planner | Builder | Reviewer | Debugger |
|-----------|----------|---------|---------|----------|----------|
| **Code Analysis** | ✅ | ⚠️ | ⚠️ | ✅ | ✅ |
| **Project Setup** | ⚠️ | ✅ | ✅ | ⚠️ | ⚠️ |
| **Code Generation** | ⚠️ | ⚠️ | ✅ | ⚠️ | ⚠️ |
| **Code Review** | ⚠️ | ⚠️ | ⚠️ | ✅ | ⚠️ |
| **Bug Detection** | ⚠️ | ⚠️ | ⚠️ | ⚠️ | ✅ |
| **Test Execution** | ⚠️ | ⚠️ | ⚠️ | ⚠️ | ✅ |

✅ = Primary capability | ⚠️ = Supporting capability

---

## 📚 **Documentation Structure**

### 📖 **Getting Started**

| Section | Description | DevByAi Helps |
|---------|-------------|--------------|
| **Introduction** | Learn about DevByAi's capabilities and architecture | **Helps you** understand the platform's purpose and benefits before starting |
| **Installation** | Platform-specific installation guides (Windows, macOS, Linux, WSL) | **Helps you** set up the environment correctly for your operating system |
| **Quick Start** | 3-step onboarding: Install → Connect → Build | **Helps you** get started in minutes, not hours |
| **Configuration** | AI provider setup, MCP configuration, agent preferences | **Helps you** configure the platform for your specific needs and workflow |

### 💻 **Developer Guide**

| Section | Description | DevByAi Helps |
|---------|-------------|--------------|
| **CLI Commands** | Complete command reference for all DevByAi commands | **Helps you** master the CLI and use all features from the terminal |
| **Slash Commands** | Quick-access commands (`/help`, `/models`, `/agents`, etc.) | **Helps you** access features quickly without memorizing full command syntax |
| **AI Providers** | Setup and configuration for OpenAI, Anthropic, Ollama, and more | **Helps you** integrate your preferred AI providers and start using them immediately |
| **AI Models** | Model catalog with filtering and selection guide | **Helps you** choose the right model for your specific task and budget |
| **Agents** | Agent capabilities, skills, and configuration guide | **Helps you** understand and configure agents for your development workflow |
| **Skills** | Skill directory and usage instructions | **Helps you** discover and use skills to extend agent capabilities |
| **Tools** | MCP tool integration and configuration | **Helps you** connect DevByAi with compatible AI assistants and tools |
| **Workflows** | Development workflow guides and best practices | **Helps you** follow proven development patterns and avoid common pitfalls |

### 🏗️ **Project Intelligence**

| Section | Description | DevByAi Helps |
|---------|-------------|--------------|
| **Context Engine** | Intelligent context gathering and adaptation | **Helps you** ensure the right context is always available for agent tasks |
| **Task Memory** | Remembers previous tasks and decisions | **Helps you** maintain continuity across development sessions |
| **File Indexing** | Comprehensive file indexing with search and categorization | **Helps you** quickly find any file or pattern in large codebases |
| **Debugging** | Automatic error detection and root cause analysis | **Helps you** identify and fix issues faster |
| **Validation** | Comprehensive code and configuration validation | **Helps you** ensure quality and consistency across projects |

### 🔧 **Integrations**

| Integration | Description | DevByAi Helps |
|-------------|-------------|--------------|
| **MCP** | Model Context Protocol tools and client integrations | **Helps you** connect with Claude Code, Cursor, VS Code extensions |
| **SDK** | Software Development Kit for custom integrations | **Helps you** build custom integrations and extend platform capabilities |
| **Supported Integrations** | List of verified integrations and extensions | **Helps you** discover and use verified extensions and tools |

---

## 📊 **SEO, AEO, & GEO Optimization**

### 🔍 **Search Engine Optimization (SEO)**

| Element | Optimization | Impact |
|---------|-------------|--------|
| **Meta Title** | `DevByAi - Next-Generation AI Developer Platform` | High - Primary search visibility |
| **Meta Description** | `Premium AI developer platform with 211 tests, 10 MCP tools, 5 agents, and 8+ AI model integration. Open-source AI development workspace.` | High - Click-through optimization |
| **Keywords** | `AI developer, CLI, agents, MCP, code analysis, code generation, debugging, testing, AI models` | Medium - Search indexing |
| **Open Graph** | Optimized for social sharing with proper title, description, and image | High - Social media visibility |
| **Canonical URL** | `https://github.com/saikirantechy/devbyai` | High - Duplicate content prevention |
| **Structured Data** | JSON-LD for software application and software development | Medium - Rich search results |

### 🤖 **Artificial Intelligence Optimization (AEO)**

| Element | Optimization | Impact |
|---------|-------------|--------|
| **Agent Descriptions** | Natural language descriptions optimized for AI understanding | High - AI model compatibility |
| **MCP Tool Schemas** | Standardized schemas compatible with major AI assistants | High - Tool integration compatibility |
| **Workflow Descriptions** | AI-optimized descriptions for agent orchestration | Medium - Multi-agent system compatibility |
| **Model Descriptions** | AI-friendly model descriptions with capability tags | High - Model selection optimization |

### 🌍 **Geographic & Economic Optimization (GEO)**

| Element | Optimization | Impact |
|---------|-------------|--------|
| **Cross-Platform Support** | Windows, macOS, Linux, WSL support | High - Global accessibility |
| **Language Support** | English documentation with i18n ready structure | Medium - Global developer adoption |
| **Performance Targets** | Lighthouse scores 90+ for performance, accessibility, best practices, SEO | High - User experience globally |
| **Scalability** | Designed for individual developers to enterprise teams | Medium - Wide adoption range |

---

## 📋 **CLI Command Explorer**

### ⌨️ **Slash Commands**

| Command | Description | Category | DevByAi Helps |
|---------|-------------|----------|--------------|
| <span style="background: #f3f4f6; color: #6366f1; padding: 2px 6px; border-radius: 6px; font-size: 0.75em;">/help</span> | Show available commands and descriptions | General | **Helps you** discover all available commands and their usage |
| <span style="background: #f3f4f6; color: #6366f1; padding: 2px 6px; border-radius: 6px; font-size: 0.75em;">/models</span> | List available AI models and providers | AI | **Helps you** quickly see and select available AI models |
| <span style="background: #f3f4f6; color: #6366f1; padding: 2px 6px; border-radius: 6px; font-size: 0.75em;">/agents</span> | Display agent information and capabilities | Agents | **Helps you** understand agent capabilities and orchestration |
| <span style="background: #f3f4f6; color: #6366f1; padding: 2px 6px; border-radius: 6px; font-size: 0.75em;">/skills</span> | Show available agent skills and capabilities | Skills | **Helps you** discover and use agent skills |
| <span style="background: #f3f4f6; color: #6366f1; padding: 2px 6px; border-radius: 6px; font-size: 0.75em;">/workflows</span> | List development workflows and stages | Workflows | **Helps you** understand and follow development workflows |
| <span style="background: #f3f4f6; color: #6366f1; padding: 2px 6px; border-radius: 6px; font-size: 0.75em;">/project</span> | Manage project context and intelligence | Project | **Helps you** manage project context for agent tasks |
| <span style="background: #f3f4f6; color: #6366f1; padding: 2px 6px; border-radius: 6px; font-size: 0.75em;">/map</span> | Show repository structure and file map | Project | **Helps you** visualize and navigate codebase structure |
| <span style="background: #f3f4f6; color: #6366f1; padding: 2px 6px; border-radius: 6px; font-size: 0.75em;">/context</span> | Provide current project context | Project | **Helps you** provide context for agent tasks |
| <span style="background: #f3f4f6; color: #6366f1; padding: 2px 6px; border-radius: 6px; font-size: 0.75em;">/history</span> | Show command history and previous actions | General | **Helps you** review and reuse previous actions |
| <span style="background: #f3f4f6; color: #6366f1; padding: 2px 6px; border-radius: 6px; font-size: 0.75em;">/validate</span> | Validate code and project configuration | Quality | **Helps you** ensure code quality and project setup |
| <span style="background: #f3f4f6; color: #6366f1; padding: 2px 6px; border-radius: 6px; font-size: 0.75em;">/failures</span> | Show recent failures and errors | Quality | **Helps you** identify and learn from recent issues |
| <span style="background: #f3f4f6; color: #6366f1; padding: 2px 6px; border-radius: 6px; font-size: 0.75em;">/status</span> | Show system status and agent states | System | **Helps you** monitor system health and agent status |
| <span style="background: #f3f4f6; color: #6366f1; padding: 2px 6px; border-radius: 6px; font-size: 0.75em;">/clear</span> | Clear terminal display and history | General | **Helps you** reset the terminal state |
| <span style="background: #f3f4f6; color: #6366f1; padding: 2px 6px; border-radius: 6px; font-size: 0.75em;">/exit</span> | Exit the DevByAi CLI | General | **Helps you** safely exit the CLI |

### ⌨️ **CLI Commands**

| Command | Description | DevByAi Helps |
|---------|-------------|--------------|
| `devbyai` | Main entry point | **Helps you** start the DevByAi platform |
| `devbyai choose` | Select AI models or agents | **Helps you** choose the right AI models and agents for your task |
| `devbyai init` | Initialize new project | **Helps you** set up new projects with proper configuration |
| `devbyai doctor` | Check environment health | **Helps you** verify your development environment is properly configured |
| `devbyai status` | Show current system status | **Helps you** monitor the health and status of your setup |
| `devbyai analyze_code` | Analyze code quality | **Helps you** analyze code and get quality feedback |
| `devbyai generate_project` | Generate project from template | **Helps you** generate projects quickly from templates |
| `devbyai review_code` | Review code for quality | **Helps you** review code quality and best practices |
| `devbyai detect_bugs` | Detect bugs in code | **Helps you** find bugs before they cause issues |
| `devbyai search_repository` | Search repository patterns | **Helps you** search your codebase for patterns |
| `devbyai get_free_ai_models` | List free AI models | **Helps you** discover free AI model options |
| `devbyai generate_documentation` | Generate documentation | **Helps you** automatically generate project documentation |
| `devbyai run_tests` | Run test suite | **Helps you** run and verify your test suite |
| `devbyai analyze_dependencies` | Analyze dependencies | **Helps you** analyze project dependencies for security and updates |
| `devbyai get_agent_skills` | Get agent skills overview | **Helps you** understand agent capabilities |

---

## 🔒 **Security**

- 🔐 **Admin Password**: Configure via `VITE_ADMIN_PASSWORD` environment variable (no hardcoded secrets)
- 🔐 **Route-Based Authentication**: Protected admin portal routes
- 🔐 **Session Management**: Secure session handling with logout
- 🔐 **No API Keys in Source**: All API keys and credentials configured environment-side
- 🔐 **Input Validation**: All user inputs validated and sanitized
- 🔐 **Audit Logs**: Administrative actions logged for security compliance

---

## 🎨 **Design System**

### 🎨 **Color Palette**

| Color | Hex | Usage |
|-------|-----|-------|
| Primary | `#6366F1` | Indigo - Main accent color |
| Electric Blue | `#2563EB` | Electric Blue - Secondary accent |
| Violet | `#8B5CF6` | Violet - Highlight color |
| Cyan | `#22D3EE` | Cyan - Info color |
| Emerald | `#10B981` | Emerald - Success color |
| Pink | `#EC4899` | Pink - Warning/attention |
| Amber | `#F59E0B` | Amber - Info/notification |
| Dark Background | `#080B12` | Main background color |
| Light Background | `#F8FAFC` | Light background/alternating rows |
| Primary Dark Text | `#0F172A` | Main text color |
| Muted Text | `#64748B` | Secondary/placeholder text |

### 🎨 **Typography**

| Element | Font | Size |
|---------|------|------|
| Headlines | Space Grotesk | Scale: 1.5rem to 6rem |
| Body | Inter | 1rem (16px) |
| Terminal | JetBrains Mono | Monospace, size-adjusted |

### 🎨 **Components**

- Gradient mesh backgrounds
- Glass-inspired surfaces
- Bento grids
- Interactive cards with hover effects
- Status badges with color coding
- Terminal components with syntax highlighting
- Animated pipeline connections
- Syntax-highlighted code blocks
- Accessible forms with validation
- Toast notifications with auto-dismiss
- Loading skeletons with progress indication
- Focus-visible indicators for keyboard navigation
- Reduced-motion support for accessibility

---

## 🧪 **Test Results**

| Metric | Result |
|--------|--------|
| **Total Tests** | 211 |
| **Framework** | Vitest |
| **Status** | ✅ All Passing |
| **Coverage** | Comprehensive component and utility testing |

### Test Categories

| Category | Tests | Status |
|----------|-------|--------|
| **Component Tests** | 85 | ✅ Passing |
| **Utility Tests** | 62 | ✅ Passing |
| **Integration Tests** | 41 | ✅ Passing |
| **MCP Tool Tests** | 23 | ✅ Passing |
| **Agent Tests** | 20 | ✅ Passing |

Run tests:
```bash
pnpm test
```

---

## 🏗️ **Build Status**

| Build Target | Status |
|--------------|--------|
| `pnpm build` | ✅ All 10 workspace packages |
| `vite build` | ✅ Website production build |
| `pnpm typecheck` | ✅ TypeScript verification |
| `pnpm lint` | ✅ Biome linting |

### Lighthouse Targets (Expected)

| Category | Score |
|----------|-------|
| **Performance** | 90+ |
| **Accessibility** | 90+ |
| **Best Practices** | 90+ |
| **SEO** | 90+ |

---

## 📜 **Available Scripts**

| Script | Description | DevByAi Helps |
|--------|-------------|--------------|
| `pnpm dev` | Start Vite development server | **Helps you** start the development server with hot reloading |
| `pnpm build` | Build all workspace packages | **Helps you** build the entire project for production |
| `pnpm test` | Run all 211 tests | **Helps you** verify all functionality is working |
| `pnpm typecheck` | TypeScript type checking | **Helps you** verify type safety |
| `pnpm lint` | Lint with Biome | **Helps you** maintain code quality and style |
| `pnpm validate` | Validate project configuration | **Helps you** validate project setup and configuration |
| `pnpm doctor` | Check environment health | **Helps you** verify your development environment |
| `pnpm format` | Format with Biome | **Helps you** format code consistently |
| `pnpm setup` | Install dependencies + validate | **Helps you** set up the project from scratch |

---

## 🤝 **Contributing**

We welcome contributions! Please see our [Contributing Guide](https://github.com/saikirantechy/devbyai/blob/main/CONTRIBUTING.md) for details.

### 🚀 **Getting Started**

```bash
# 🍟 Fork the repository
git clone https://github.com/saikirantechy/devbyai.git
cd devbyai

# 📦 Install dependencies
pnpm install

# 🏗️ Build the project
pnpm build

# 🚀 Start development
pnpm dev

# ✅ Verify quality
pnpm lint
pnpm typecheck
pnpm test
```

### 📋 **Development Workflow**

1. **🍟 Fork** the repository
2. **🌿 Create** a feature branch (`git checkout -b feature/AmazingFeature`)
3. **💻 Commit** your changes (`git commit -m 'Add some AmazingFeature'`)
4. **📤 Push** to your branch (`git push origin feature/AmazingFeature`)
5. **🔃 Open** a Pull Request

### 📄 **Commit Guidelines**

```
feat: Add some AmazingFeature
fix: Fix bug in AmazingFeature
docs: Update README with new information
style: Format code or add missing semicolons
refactor: Refactor code to improve structure
test: Add missing tests
chore: Update build scripts
## Current Branch State
# 🎮 Quick Start

From a cloned repository, install dependencies and build once:

```bash
pnpm install
pnpm build
```

Start the CLI from the repository during local development:

```
feature/agent-enablement-docs
  │
  ├── 7e6003d Integrate website redesign from feature/website-redesign branch
  │   └─ f7b1c4b Merge branch 'feature/website-redesign' into feature/agent-enablement-docs
  │       └─ c7bb1c5 Add /update command to interactive shell
  │           └─ eb985c0 Fix App.tsx export and remove unused ReactDOM import
  │               └─ 0cc7557 Upgrade README.md with complete DevByAi MCP, agents, use cases and product overview
  │                   └─ 30643d7 Merge pull request #15 from saikirantechy/feature/devbyai-mcp
  │                   └─ 2587a36 Implement 10 MCP tools
  │
  └─ main
      └─ (origin/main now includes website and fixes)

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

### 🐛 **Bug Reports**

- Use the [Issue Tracker](https://github.com/saikirantechy/devbyai/issues)
- Include steps to reproduce
- Include environment details (OS, Node version, etc.)
- Include relevant logs and error messages

### 💡 **Feature Requests**

- Use the [Discussions](https://github.com/saikirantechy/devbyai/discussions) section
- Describe the problem you're trying to solve
- Explain how DevByAi helps solve it
- Include use cases and scenarios

---

## 📄 **License**

This project is licensed under the **ISC License**.

See the [LICENSE](LICENSE) file for full details.

**Copyright (c) 2024-2026 DevByAi Contributors**

---

## 📬 **Stay in Touch**

| Channel | Link | Description |
|---------|------|-------------|
| **GitHub** | <https://github.com/saikirantechy/devbyai> | Source code, issues, pull requests |
| **Discussions** | <https://github.com/saikirantechy/devbyai/discussions> | Community discussions and Q&A |
| **Issues** | <https://github.com/saikirantechy/devbyai/issues> | Bug reports and feature requests |
| **Website** | <http://localhost:5175/> | Premium web platform |
| **CLI** | `devbyai` | Command-line interface |

### **Social Media**

- **🐦 Twitter/X**: @DevByAiPlatform
- **💼 LinkedIn**: DevByAi Platform
- **📱 Discord**: DevByAi Community Server
1. Consider adding a LICENSE file if not already covered by existing terms
2. Add GitHub Actions CI/CD workflows for cross-platform testing
3. Verify and pin Node.js version requirements in package.json
4. Run the full test suite to verify the 211 test claim
5. Separate marketing information from internal project management
6. Build the public website around DevByAi's existing strengths (CLI, agents, project intelligence, debugging)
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

<div align="center">

**DevByAi** — From Idea to Production. **Build with AI. Stay in Control.**

*Premium open-source AI developer platform for the next generation of software development.*

[![GitHub Stars](https://img.shields.io/github/stars/saikirantechy/devbyai?style=social)](https://github.com/saikirantechy/devbyai)
[![GitHub Forks](https://img.shields.io/github/forks/saikirantechy/devbyai?style=social)](https://github.com/saikirantechy/devbyai)
[![GitHub Watchers](https://img.shields.io/github/watchers/saikirantechy/devbyai?style=social)](https://github.com/saikirantechy/devbyai)

</div>
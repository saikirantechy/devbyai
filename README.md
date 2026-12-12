<div align="center">
  <img src="assets/icon.svg" width="72" height="72" alt="">
  <h1>DevByAi</h1>
  <p><strong>A terminal-first coding assistant for exploring repositories, building features and checking changes.</strong></p>
  <p>
    <a href="#quick-start">Quick start</a> ·
    <a href="#global-installation">Global installation</a> ·
    <a href="#model-setup">Model setup</a> ·
    <a href="#command-reference">Commands</a> ·
    <a href="https://devbyai-product-guide.sagepony4096.chatgpt.site">Website</a>
  </p>
  <p>
    <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/License-MIT-6755cc?style=flat-square"></a>
    <a href="apps/cli/package.json"><img alt="CLI requires Node.js 20 or later" src="https://img.shields.io/badge/Node.js-20%2B-267653?style=flat-square"></a>
    <a href="https://github.com/saikirantechy/devbyai/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/saikirantechy/devbyai?style=flat-square"></a>
    <a href="https://github.com/saikirantechy/devbyai/forks"><img alt="GitHub forks" src="https://img.shields.io/github/forks/saikirantechy/devbyai?style=flat-square"></a>
    <a href="https://github.com/saikirantechy/devbyai/watchers"><img alt="GitHub watchers" src="https://img.shields.io/github/watchers/saikirantechy/devbyai?style=flat-square"></a>
  </p>
</div>

DevByAi works in the directory where you start it. You can map an unfamiliar codebase, inspect the files selected for a task and run project checks without an API key. Connect a model to turn a written request into a plan, generated files and a review.

**New here?** Start with the [read-only demo](#quick-start). To use DevByAi in a different repository, [install the CLI from a local package](#global-installation).

## Quick start

Install Git, Node.js, npm and pnpm. The CLI requires **Node.js 20 or later**. For a source build, Node.js 24 and pnpm 11 are a tested combination.

Run these commands in PowerShell, macOS Terminal or a Linux shell.

```sh
git clone https://github.com/saikirantechy/devbyai.git
cd devbyai
pnpm install --frozen-lockfile
pnpm build
node apps/cli/dist/index.js demo
```

The demo detects your workspace and walks through a simulated task. Look for **DEMO COMPLETE**. To start an interactive session in the same checkout, run `pnpm dev`.

At the `DEVBYAI >` prompt, enter these commands one at a time.

| Enter | What to look for |
| --- | --- |
| `/status` | Confirm the workspace, provider and model. A first session normally uses `mock`. |
| `/project` | Identify the project type, runtime, package manager and languages. |
| `/map` | Find the source directories, manifests and configuration files. |
| `/context` | See which files DevByAi selected and why. |
| `/` | Browse the command palette. |
| `/exit` | Return to your shell. |

## Global installation

To run `devbyai` from any project, package the CLI **from the repository root** after completing the source build.

```sh
npm pack ./apps/cli
npm install --global ./devbyai-0.1.0.tgz
devbyai --version
```

Use the filename printed by `npm pack` if the version changes. The installed package contains the bundled workspace code, so moving the original clone does not move the executable.

Open a terminal in the project you want to work on and run `devbyai`. Run `/workspace` to confirm the directory before submitting a task.

| Maintenance task | How to do it |
| --- | --- |
| Update a source checkout | Save local work, run `git pull --ff-only`, then repeat the install and build steps. Restart the CLI. |
| Update a global installation | Build the updated checkout, create a fresh tarball and install that file globally again. |
| Remove the global CLI | Run `npm uninstall --global devbyai`. |

See the [installation guide](docs/installation.md) for packaging details and release status.

## Model setup

The default **mock** provider supports exploration and the demo. For AI-generated changes, configure the **OpenAI** adapter with an API key and a model available to your account. Provider usage may incur charges.

1. In the target project, run `devbyai init` to create `devbyai.json`. If it already exists, edit the existing file.
2. Set the provider and model. The model ID below is an example. Keep any other project settings you already use.
3. Supply `OPENAI_API_KEY` through your shell or secret manager. Keep credentials out of committed files.
4. Start a new session and run `/status` and `/models` to inspect the configuration.

```json
{
  "provider": "openai",
  "model": "gpt-4o-mini",
  "permissions": {
    "write": "ask",
    "execute": "ask",
    "network": "ask"
  }
}
```

`DEVBYAI_PROVIDER` and `DEVBYAI_MODEL` override the project settings for the current process. The adapter also reads `OPENAI_BASE_URL` for a compatible endpoint. Check that the endpoint accepts your model ID and credentials before sending project context.

> [!IMPORTANT]
> With `permissions.write` set to `ask`, words such as **build**, **create** or **add** can authorize file writes immediately. Set `permissions.write` to `deny` to block the Builder from writing files. For your first generation task, use an empty project or a clean Git branch.

## A first coding task

Try this in an empty project with a configured provider. The request names the files, defines the behavior and gives you a result you can check in a browser.

> Create a workshop registration page using only index.html, styles.css and app.js. Include a name field, an email field and a session selector. Show an inline error for an invalid email. On a valid submission, display the selected session in a confirmation message. Keep all data in the browser.

After generation, open `index.html`. Try an invalid address, then a valid one. Confirm the selected session appears in the message. In a Git project, use `git status --short` to find new files and `git diff` to inspect edits to tracked files.

### What happens during a task

| Stage | What DevByAi does |
| --- | --- |
| Explore | The Explorer inspects the workspace and identifies relevant files. |
| Plan | The Planner breaks the request into implementation steps. |
| Build | The Builder asks the model for file contents and writes permitted changes in the workspace. |
| Review | The Reviewer examines the implementation and reports findings. |
| Test and ship | The pipeline records a test-stage message and summarizes the run. Run project checks separately and publish through your usual release process. |

The **Debugger** helps interpret validation failures. Five built-in skills provide guidance for TypeScript, testing, code review, documentation and UI/UX. Use `/agents`, `/skills` and `/workflows` to inspect what your checkout provides.

## Command reference

Use shell commands before starting a session. Enter slash commands inside the DevByAi prompt.

| Shell command | Purpose |
| --- | --- |
| `devbyai` | Start an interactive session in the current directory. |
| `devbyai "your task"` | Submit one task with the configured provider. |
| `devbyai demo` | Walk through the pipeline without changing project files. |
| `devbyai init` | Create the project configuration if it is missing. |
| `devbyai doctor` | Check the environment and workspace. |
| `devbyai models` | List providers and model information. |
| `devbyai choose` | Show the DevByAi product overview. |
| `devbyai --help` · `devbyai --version` | Inspect available commands or print the installed version. |

<details>
<summary><strong>Interactive commands by task</strong></summary>

| Task | Commands |
| --- | --- |
| Browse help and manage the terminal | `/`, `/help`, `/clear`, `/exit` |
| Inspect your environment | `/status`, `/workspace`, `/doctor`, `/models` |
| Understand the repository | `/project`, `/map`, `/context`, `/history` |
| Inspect the coding workflow | `/agents`, `/skills`, `/workflows`, `/pipeline` |
| Check changes and diagnose problems | `/validate`, `/errors`, `/failures`, `/debug` |
| Update a DevByAi source checkout | `/update` attempts a Git pull, dependency installation and rebuild. Check the output of each step. |

</details>

### Validation modes

Run validation in a trusted checkout. The current checks use pnpm and Biome conventions. For projects with different tooling, run their documented checks directly.

| Command | Checks |
| --- | --- |
| `/validate quick` | Type checking and tests |
| `/validate` or `/validate standard` | Type checking, linting, tests and build |
| `/validate full` | Standard checks plus formatting |

Use `/failures` for recent failures and `/debug` for suggested fixes. Check the test runner’s output before treating a change as verified.

## Troubleshooting

<details>
<summary><strong>PowerShell cannot find devbyai</strong></summary>

Run `npm prefix -g` and `Get-Command devbyai -All`. On Windows, the npm global prefix should appear in your user PATH. After changing PATH, close and reopen PowerShell. If the executable is missing, repeat the [global installation](#global-installation). From the built repository root, `pnpm dev` starts the CLI directly.

</details>

<details>
<summary><strong>The CLI opens in the wrong project</strong></summary>

Exit the session, change into the intended project directory and run the installed `devbyai` command there. Check `/workspace` before continuing. Running `pnpm dev` in the DevByAi checkout opens that checkout as the workspace.

</details>

<details>
<summary><strong>The provider still shows mock</strong></summary>

Check that `devbyai.json` is valid JSON in the directory where the session starts. Check for shell overrides in `DEVBYAI_PROVIDER` and `DEVBYAI_MODEL`. Restart after changing the configuration. The `/models` command lists options. Change the active model in the configuration or environment.

</details>

## Repository guide

| Area | Responsibility |
| --- | --- |
| [CLI](apps/cli) · [Terminal UI](packages/ui) | Entry points, interactive commands and terminal rendering |
| [Core](packages/core) | Task orchestration, context selection, validation and failure history |
| [Agents](packages/agents) · [Skills](packages/skills) | Specialized roles and reusable development guidance |
| [Models](packages/models) · [Configuration](packages/config) | Provider adapters, model selection and project settings |
| [Tools](packages/tools) | File access, command execution and developer tool implementations |
| [Website](website) | React and Vite frontend, maintained separately from the CLI workspace build |

**MCP status.** The [tools source](packages/tools/src/index.ts) contains ten MCP-oriented tool implementations, including repository search, code review and project generation. The current CLI exposes no MCP server launch command. Check `devbyai --help` for the entry points in your build.

**Product roadmap.** The CLI is available from source. Desktop, Web, Cloud and Chat are planned experiences. Follow the [roadmap](ROADMAP.md) and [open issues](https://github.com/saikirantechy/devbyai/issues) for delivery work.

## Contributing

Start with the [contribution guide](CONTRIBUTING.md) and [agent workflow](docs/agent-workflow.md). Pick a focused issue, create a branch and include the checks you ran in your pull request.

| From the repository root | Purpose |
| --- | --- |
| `pnpm build` | Build the CLI and workspace packages. |
| `pnpm typecheck` | Check TypeScript across the workspace. |
| `pnpm test` · `pnpm test:watch` | Run the test suite once or watch for changes. |
| `pnpm lint` | Check code with Biome. |
| `pnpm verify:install` | Build, pack and test a CLI installation in a temporary npm prefix. |

On Linux, the install verifier currently looks for the package under `<prefix>/node_modules`. npm can place it under `<prefix>/lib/node_modules`. If the entry-point check fails, compare `npm root -g` with the path in the error and check the executable separately with `devbyai --version`.

**Extension guides** · [Add an agent](resources/adding-an-agent.md) · [Add a skill](resources/adding-a-skill.md) · [Add a provider](resources/adding-a-provider.md) · [Add a tool](resources/adding-a-tool.md)

For bugs, include your operating system, Node.js and pnpm versions, the command you ran and the output you expected. Remove credentials from logs. Use the [security policy](SECURITY.md) for private reports.

## License

DevByAi is distributed under the [MIT License](LICENSE). Copyright © 2026 saikirantechy.

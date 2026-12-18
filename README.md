<div align="center">
  <img src="assets/icon.svg" width="80" height="80" alt="">
  <h1>DevByAi</h1>
  <p><strong>Explore a repository, plan a change and review the result from your terminal.</strong></p>
  <p>
    <a href="#install-and-run">Install</a> &nbsp;·&nbsp;
    <a href="#first-session">First session</a> &nbsp;·&nbsp;
    <a href="#model-setup">Models</a> &nbsp;·&nbsp;
    <a href="#command-reference">Commands</a> &nbsp;·&nbsp;
    <a href="#troubleshooting">Troubleshooting</a> &nbsp;·&nbsp;
    <a href="https://devbyai-product-guide.sagepony4096.chatgpt.site">Website</a>
  </p>
  <p>
    <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/License-MIT-7256D8?style=flat-square"></a>
    <a href="scripts/install.mjs"><img alt="Installer requires Node.js 22.13 or later" src="https://img.shields.io/badge/Node.js-22.13%2B-277655?style=flat-square&amp;logo=nodedotjs&amp;logoColor=white"></a>
    <a href="pnpm-workspace.yaml"><img alt="pnpm workspace" src="https://img.shields.io/badge/pnpm-workspace-92591A?style=flat-square&amp;logo=pnpm&amp;logoColor=white"></a>
    <a href="https://github.com/saikirantechy/devbyai/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/saikirantechy/devbyai?style=flat-square&amp;logo=github"></a>
    <a href="https://github.com/saikirantechy/devbyai/forks"><img alt="GitHub forks" src="https://img.shields.io/github/forks/saikirantechy/devbyai?style=flat-square"></a>
  </p>
</div>

## Install and run

**Already cloned DevByAi?** From the repository root, run this one command in PowerShell, macOS Terminal or a Linux shell.

```sh
node scripts/install.mjs
```

Use **Node.js 22.13+** with npm (Node.js 24 recommended), an internet connection and a writable npm global directory. The [installer](scripts/install.mjs) fetches a pinned pnpm version, builds the checkout, installs a global copy and opens DevByAi in your current directory. It replaces any existing npm installation of `devbyai`. No API key is needed to explore a project.

<details>
<summary><strong>📥 First time here? Clone and launch in one line</strong></summary>

Install Git and start in a directory with room for a new `devbyai` folder. The CLI opens in the folder you started from. To work inside DevByAi itself, switch to the clone and run `devbyai` there.

**Windows PowerShell 5.1 or later**

```powershell
git clone https://github.com/saikirantechy/devbyai.git; if ($LASTEXITCODE -eq 0) { node .\devbyai\scripts\install.mjs }
```

**macOS, Linux, WSL or Windows Command Prompt**

```sh
git clone https://github.com/saikirantechy/devbyai.git && node devbyai/scripts/install.mjs
```

If you already have the folder, use the command above from your checkout instead. See the [installation guide](docs/installation.md) for manual packaging and verification.

</details>

**Next time**, open a terminal in any project and run `devbyai`. Moving the original checkout won’t break the installed command. If your shell can’t find it, [check the npm directory on your PATH](#troubleshooting).

<p align="center">
  <img src="assets/demo.gif" width="840" alt="Illustration of devbyai demo cycling through Explore, Plan, Build, Review and Ship without changing files">
  <br>
  <sub>Run <code>devbyai demo</code> from your shell for this read-only simulation. It ends with <strong>DEMO COMPLETE</strong>.</sub>
</p>

## First session

DevByAi works in the directory where you launch it. The default mock provider lets you inspect a project before connecting a model.

| Goal | At the `DEVBYAI >` prompt | What to look for |
| :--- | :--- | :--- |
| 📍 Confirm the workspace | `/status` | Directory, provider and model |
| 🔍 Identify the stack | `/project` | Languages, runtime, package manager and tests |
| 🗂️ Find the code | `/map` | Source folders, manifests and configuration |
| 📎 Inspect context | `/context` | Files selected for the task and why |
| ⌨️ Browse commands | `/` | The interactive command palette |
| 🚪 End the session | `/exit` | Your normal shell prompt |

<details>
<summary><strong>View an animated example of /status, /project and /map</strong></summary>

<p align="center">
  <img src="assets/commands.gif" width="840" alt="Illustrated session showing the mock provider, Node.js with pnpm and Vitest, and the packages, apps and website directories">
</p>

</details>

<details>
<summary><strong>Update, uninstall or try DevByAi without a global install</strong></summary>

| Task | Steps |
| --- | --- |
| Check the installed version | Run `devbyai --version` in a new shell. |
| Update the installed command | In the original checkout, save local work, run `git pull --ff-only` and rerun `node scripts/install.mjs` after the pull succeeds. |
| Install without opening a session | Run `node scripts/install.mjs --no-start`. |
| Remove the global copy | Run `npm uninstall --global devbyai`. |
| Run only from source | With pnpm 11 installed, run the following commands from the repository root. |

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm dev
```

</details>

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
| Update a DevByAi source checkout | Use `/update` only inside the DevByAi checkout. It attempts a Git pull, dependency installation and rebuild. Rerun the installer to refresh the global command. |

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

Run `devbyai doctor` to inspect the environment. For a build failure, check `node --version` and `npm --version` first.

<details>
<summary><strong>Installation finishes but the command is missing</strong></summary>

Check the directory printed by the installer. On macOS and Linux, run `npm prefix -g` and add the `bin` folder under that prefix to your shell’s PATH. Reopen the terminal and check `command -v devbyai`. If you use a Node version manager, select the Node version you used to install the CLI.

If npm reports a permission error, choose a user-writable npm prefix or a user-managed Node installation and retry. The installer leaves shell profiles and system settings untouched.

</details>

<details>
<summary><strong>PowerShell cannot find devbyai</strong></summary>

Run `npm prefix -g` and `Get-Command devbyai -All`. On Windows, the npm global prefix should appear in your user PATH. After changing PATH, close and reopen PowerShell. If the executable is missing, repeat the [one-command installation](#install-and-run). From the built repository root, `pnpm dev` starts the CLI directly.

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

The verifier runs the same installer in a temporary npm prefix and checks the packaged files, bundled entry point and command launcher. Run `node scripts/verify-install.mjs --keep` to inspect the result.

**Extension guides** · [Add an agent](resources/adding-an-agent.md) · [Add a skill](resources/adding-a-skill.md) · [Add a provider](resources/adding-a-provider.md) · [Add a tool](resources/adding-a-tool.md)

For bugs, include your operating system, Node.js and pnpm versions, the command you ran and the output you expected. Remove credentials from logs. Use the [security policy](SECURITY.md) for private reports.

## License

DevByAi is distributed under the [MIT License](LICENSE). Copyright © 2026 saikirantechy.

<p align="center">
  <a href="#install-and-run">↑ Back to installation</a> &nbsp;·&nbsp;
  <a href="https://github.com/saikirantechy/devbyai/issues">Report an issue</a> &nbsp;·&nbsp;
  <a href="CONTRIBUTING.md">Contribute</a>
</p>

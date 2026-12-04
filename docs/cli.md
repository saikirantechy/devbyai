# DEVBYAI CLI Reference

This page documents commands currently implemented by DEVBYAI. The slash commands in screenshots of other terminal agents (for example `/sessions`, `/share`, or `/worktrees`) are not DEVBYAI commands unless listed below.

## Start DEVBYAI

From the repository root, build the project once and start the interactive CLI:

```bash
pnpm build
pnpm dev
```

You can also run the built entry point directly:

```bash
node apps/cli/dist/index.js
```

## Interactive commands

At the `DEVBYAI >` prompt, enter a slash command or type a task in natural language. Use `/help` inside the interactive CLI to print this command list.

### Project intelligence

| Command | Function |
| --- | --- |
| `/project` | Show detected project type, runtime, package manager, workspace, languages, and related project information. |
| `/context` | Show selected project context files, why they were selected, and an estimated token count. |
| `/map` | Show the project map. |
| `/history` | Show task history recorded for this workspace. This is task history, not a session switcher. |

### Validation and debugging

| Command | Function |
| --- | --- |
| `/validate [quick\|standard\|full]` | Run project validation in the selected mode. With no mode, uses `standard`. An unrecognized mode also falls back to `standard`. |
| `/errors` | Run validation and display detected errors grouped by category. |
| `/failures` | Show recent validation failure history. |
| `/debug` | Analyze validation errors and show project health, quick-fix suggestions, and debugging workflows. |

Examples:

```text
/validate
/validate quick
/validate full
```

### Workspace and pipeline

| Command | Function |
| --- | --- |
| `/workspace` | Show workspace location and detected Git, TypeScript, pnpm, and Node.js features. |
| `/status` | Show DEVBYAI version, workspace, provider/model, provider readiness, and task totals. |
| `/pipeline` | Display the Explore → Plan → Build → Review → Test → Ship pipeline. |

### Agents and workflows

| Command | Function |
| --- | --- |
| `/agents` | List built-in agents and their capabilities. |
| `/skills` | Show skills active for the detected project type and available skill IDs. |
| `/workflows` | List available workflows. |

These commands inspect available components; they do not switch agents, install skills, or select a workflow. DEVBYAI selects a workflow when a task is submitted.

### AI and system

| Command | Function |
| --- | --- |
| `/models` | Show the configured provider/model and available providers and models. This is informational; it does not switch models. |
| `/doctor` | Check the environment, configuration, provider setup, agents, skills, and detected project type. |
| `/clear` | Clear the terminal and redraw the compact session header. |
| `/help` | Show interactive slash commands. |
| `/exit` | Exit DEVBYAI. |

### Submit a task

Type a task description without a leading slash to run it through the development pipeline:

```text
Explain this project
```

```text
Add input validation to the signup form
```

Task execution uses the provider and model configured for the current project. Configure the provider's API key in the environment when required; do not paste secrets into the prompt.

## Standalone CLI commands

These commands are run in your terminal, not at the interactive `DEVBYAI >` prompt:

| Command | Function |
| --- | --- |
| `devbyai [task]` | Start the interactive CLI when no task is supplied, or execute the supplied task directly. |
| `devbyai choose` | Display product selection grid (Desktop, CLI, Web, Cloud, Chat). |
| `devbyai demo` | Run a read-only demonstration of the pipeline. |
| `devbyai init` | Create `devbyai.json` in the current directory with default configuration. If the file already exists, it is left unchanged. |
| `devbyai version` | Print the DEVBYAI version. |
| `devbyai models` | List the active provider/model and available providers/models. |
| `devbyai doctor` | Check the local development environment and provider configuration. |
| `devbyai --help` or `devbyai -h` | Show standalone CLI usage and commands. |
| `devbyai --version` or `devbyai -V` | Print the DEVBYAI version. |

When running from a source checkout, use the built entry point in place of `devbyai`, for example:

```bash
node apps/cli/dist/index.js demo
node apps/cli/dist/index.js "Explain this project"
```

`demo` is read-only. A normal task may invoke configured tools and modify files according to the project's configuration and permission settings.

## Keyboard and terminal controls

DEVBYAI uses Node.js readline for interactive input:

| Key/control | Function |
| --- | --- |
| `Enter` | Submit the current line. |
| `Up` / `Down` | Navigate readline's input history in terminals that support it. |
| `Ctrl+C` | Interrupt/close the interactive session. |

There are no DEVBYAI-specific shortcuts for switching sessions, changing models, opening a diff, or editing a prompt. Other readline editing keys can vary by terminal and operating system.

## Configuration

Run `devbyai init` (or `node apps/cli/dist/index.js init`) to create a default `devbyai.json`:

```json
{
  "provider": "mock",
  "model": "mock",
  "permissions": {
    "write": "ask",
    "execute": "ask",
    "network": "ask"
  }
}
```

Set provider credentials through the provider's environment variable. For example, in PowerShell:

```powershell
$env:OPENAI_API_KEY = "your-api-key"
```

Use `/models`, `devbyai models`, or `/doctor` to inspect provider configuration and readiness.

## Commands not currently implemented

The current CLI does not implement slash commands for session creation/switching, transcript export or sharing, diff/editor opening, model or agent switching, project navigation, plugins, MCP servers, pairing, themes, upgrades, worktrees, or device/web pairing. The implemented commands are listed above; use `/help` in the app as the runtime source of truth.

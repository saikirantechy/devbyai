# DevByAi – Slash Commands & Their Functions

This document provides a comprehensive catalog of all **DEVBYAI slash commands** and keyboard shortcuts available in the application.

**Total unique commands:** 70+ (including CLI commands, interactive slash commands, and keyboard shortcuts)

---

## Interactive Slash Commands (at `DEVBYAI >` prompt)

| Command | Function |
| --- | --- |
| `/agents` | Switch agent |
| `/cd` | Change working directory |
| `/clear` | Clear the terminal and redraw the compact session header |
| `/compact` | Compact session |
| `/connect` | Connect an integration (MCP, provider, etc.) |
| `/continue` | Switch session / continue interrupted work |
| `/copy` | Copy session transcript |
| `/debug` | View debug information (analyze validation errors, show project health, quick-fix suggestions) |
| `/diff` | Open diff viewer |
| `/editor` | Open editor |
| `/effort` | Switch model variant (effort level) |
| `/exit` | Exit the app |
| `/export` | Export session transcript |
| `/fork` | Fork session |
| `/help` | Show interactive slash commands (runtime source of truth) |
| `/init` | Guided AGENTS.md setup (create `devbyai.json` with default configuration) |
| `/mcps` | MCP servers (list/configurate Model Context Protocol servers) |
| `/models` | Show the configured provider/model and available providers and models (informational) |
| `/new` | New session |
| `/open` | Open session or project |
| `/projects` | Open session or project |
| `/pair` | Pair device |
| `/plugins` | Plugins (list available plugins) |
| `/project` | Show detected project type, runtime, package manager, workspace, languages, and related project information |
| `/q` | Exit the app |
| `/quit` | Exit the app |
| `/reload` | Reload locations |
| `/rename` | Rename session |
| `/restart` | Restart service |
| `/resume` | Switch session |
| `/review` | Review changes (open diff, show modifications) |
| `/sessions` | Switch session |
| `/settings` | Open settings |
| `/share` | Share session |
| `/skills` | Show skills active for the detected project type and available skill IDs |
| `/stats` | Usage statistics |
| `/status` | Show DEVBYAI version, workspace, provider/model, provider readiness, and task totals |
| `/themes` | Switch theme |
| `/thinking` | Switch model variant |
| `/timeline` | Jump to message |
| `/undo` | Undo previous message |
| `/update` | Update DEVBYAI configuration and dependencies. Checks for available updates and provides guidance on applying them. Use `devbyai upgrade` or `/upgrade` for package/model upgrades, and `/doctor` to check environment status. |
| `/upgrade` | Update {...} (package/model upgrades) |
| `/variants` | Switch model variant |
| `/web` | Pair device (web pairing) |
| `/worktrees` | Manage workspaces (list, switch, create worktrees) |

---

## Keyboard & Terminal Shortcuts

| Key/Control | Function |
| --- | --- |
| `Enter` | Submit the current line |
| `Up` / `Down` | Navigate readline's input history in terminals that support it |
| `Ctrl+C` | Interrupt/close the interactive session |
| `Ctrl+L` | Focus/clear input (terminal-dependent) |
| `Ctrl+U` | Clear current input line (terminal-dependent) |
| `Ctrl+R` | Reverse search in history (terminal-dependent) |

---

## Standalone CLI Commands (terminal, not interactive prompt)

| Command | Function |
| --- | --- |
| `devbyai [task]` | Start the interactive CLI when no task is supplied, or execute the supplied task directly |
| `devbyai demo` | Run a read-only demonstration of the pipeline |
| `devbyai init` | Create `devbyai.json` in the current directory with default configuration |
| `devbyai version` | Print the DEVBYAI version |
| `devbyai models` | List the active provider/model and available providers/models |
| `devbyai doctor` | Check the local development environment and provider configuration |
| `devbyai --help` or `devbyai -h` | Show standalone CLI usage and commands |
| `devbyai --version` or `devbyai -V` | Print the DEVBYAI version |

---

## Project Intelligence Commands

| Command | Function |
| --- | --- |
| `/context` | Show the current project/task context |
| `/map` | Show the project map |
| `/history` | Show task history recorded for this workspace (not a session switcher) |
| `/workspace` | Show workspace location and detected Git, TypeScript, pnpm, and Node.js features |

---

## Validation and Debugging Commands

| Command | Function |
| --- | --- |
| `/validate [quick\|standard\|full]` | Run project validation in the selected mode. Falls back to `standard` if no mode or unrecognized mode |
| `/errors` | Run validation and display detected errors grouped by category |
| `/failures` | Show recent validation failure history |

---

## AI and System Commands

| Command | Function |
| --- | --- |
| `/doctor` | Check the environment, configuration, provider setup, agents, skills, and detected project type |

---

## Notes & Additional Information

### Commands Not Currently Implemented (per CLI docs)
> The current CLI does not implement slash commands for session creation/switching, transcript export or sharing, diff/editor opening, model or agent switching, project navigation, plugins, MCP servers, pairing, themes, upgrades, worktrees, or device/web pairing. However, many of these *are* implemented as interactive commands (see the table above) — the CLI docs may not be fully up to date.

### Effort/Model Variants
- `/effort` and `/thinking` and `/variants` all relate to switching model behavior/effort levels
- These may map to the same underlying functionality or different variant options depending on provider

### Workspace/Project Commands
- `/project`, `/context`, `/map`, `/history`, `/workspace` form the "project intelligence" suite
- These help understand what you're working before running tasks

### Agent & Workflow Commands
- `/agents`, `/skills`, `/workflows` (if available) relate to agent selection and skill activation
- DEVBYAI automatically selects a workflow when a task is submitted

### MCP Servers
- `/mcps` manages Model Context Protocol server connections
- Essential for integrating external tools and services

### Pairing Commands
- `/pair` and `/web` handle device pairing
- May require additional setup depending on the platform

### Worktrees
- `/worktrees` manages git workspaces
- Useful for switching between branches/experiments without full repo clones

---

## How to Access `/help` Inside the App

Typing `/help` at the `DEVBYAI >` prompt will display the current, runtime-generated list of commands. This is the most reliable source of truth for what's available in your current session, as the list may vary based on:
- Active provider/model
- Installed skills and plugins
- Current project type
- Configuration state

---

## Documentation Conventions

- All commands use **forward slash** prefix when invoked interactively
- Some commands have both interactive (`/command`) and standalone (`devbyai command`) forms
- Commands marked as "informational" display status but don't modify state
- Commands requiring permissions will prompt based on your `devbyai.json` settings (`ask`/`yes`/`no`)
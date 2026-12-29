#!/usr/bin/env node

/**
 * DEVBYAI CLI
 *
 * The Open Development Agent
 * https://devbyai.com
 */

import { execSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createInterface as createReadlineInterface } from "node:readline/promises";

import { getApiKey, getConfig, loadConfig } from "@devbyai/config";
import { Orchestrator } from "@devbyai/core";
import { createDefaultProviderRegistry } from "@devbyai/models";
import { createDefaultToolRegistry } from "@devbyai/tools";
import {
  createPipeline,
  createSpinner,
  detectWorkspace,
  divider,
  printBanner,
  renderWorkspace,
  sectionHeader,
  status,
  symbols,
} from "@devbyai/ui";
import chalk from "chalk";
import { Command } from "commander";
import { startInteractive } from "./interactive.js";

// ---------------------------------------------------------------------------
// Version
// ---------------------------------------------------------------------------

function getVersion(): string {
  try {
    const __dirname = dirname(fileURLToPath(import.meta.url));
    const pkg = JSON.parse(readFileSync(resolve(__dirname, "../package.json"), "utf-8"));
    return pkg.version;
  } catch {
    return "0.2.0";
  }
}

// ---------------------------------------------------------------------------
// CLI Setup
// ---------------------------------------------------------------------------

const program = new Command();

program.name("devbyai").description("DEVBYAI — AI Development Orchestrator").version(getVersion());

// --- devbyai choose ---
program
  .command("choose")
  .description("Choose which DevByAi product to use")
  .action(async () => {
    const version = getVersion();
    const config = getConfig();
    const providerId = config.provider || "mock";
    const provider = createDefaultProviderRegistry().create(providerId);

    printBanner({ version });

    console.log();
    console.log(sectionHeader("SELECT YOUR DEVBYAI PRODUCT"));
    console.log();
    console.log("| Product | What it does | Get started |");
    console.log("| ------- | ------------ | ----------- |");
    console.log("| **DevByAi Desktop** | Run multiple coding agents in parallel on your computer. | Download for Windows, macOS, or Linux |");
    console.log("| **DevByAi CLI** | Plan, code, and review changes from your terminal. | Install the CLI |");
    console.log("| **DevByAi Web** | Build and ship full-stack apps in your browser. | Build an app |");
    console.log("| **DevByAi Cloud** | Run coding agents on a GitHub repository you connect. | Connect a repository |");
    console.log("| **DevByAi Chat** | Research a topic, explore an idea, or turn a problem into a plan. | Start a chat |");
    console.log();
    console.log("For the public page today, use **Install the CLI** for the available build and **Coming soon** for Desktop, Web, Cloud, and Chat until each product has a working entry point.");
    console.log();
    console.log(`  ${chalk.gray("Provider:")} ${chalk.cyan(provider?.name || "mock")}`);
    console.log(`  ${chalk.gray("Model:")} ${chalk.white(config.model || "mock")}`);
    console.log();
  });

// --- devbyai (main command) ---
program.argument("[task]", "Task to execute (optional)").action(async (task?: string) => {
  const cwd = process.cwd();
  const version = getVersion();

  await loadConfig(cwd);

  if (task) {
    // Direct task execution mode
    const workspace = detectWorkspace(cwd);
    const config = getConfig();

    printBanner({ version, workspace: workspace.name });

    console.log();
    console.log(sectionHeader("TASK"));
    console.log();
    console.log(`    ${chalk.gray("Request:")} ${chalk.white(task)}`);

    // Determine provider
    const providerRegistry = createDefaultProviderRegistry();
    const providerId = config.provider || "mock";
    const provider = providerRegistry.create(providerId);

    if (!provider) {
      console.log(`    ${status.error(`Unknown provider: ${providerId}`)}`);
      process.exit(1);
    }

    // Initialize provider
    const providerConfig = config.providers?.[providerId];
    const apiKey = getApiKey(providerId) ?? providerConfig?.apiKey;
    await provider.initialize({
      ...providerConfig,
      apiKey,
      model: config.model && config.model !== "mock" ? config.model : providerConfig?.model,
    });

    const providerName = provider.name;
    const isConfigured = provider.isConfigured ? provider.isConfigured() : true;

    console.log(`    ${chalk.gray("Provider:")} ${chalk.cyan(providerName)}`);
    console.log(`    ${chalk.gray("Model:")} ${chalk.white(provider.getModel())}`);
    if (!isConfigured) {
      console.log(`    ${chalk.gray("Status:")} ${chalk.yellow("Not configured")}`);
    }
    console.log();

    if (providerId === "mock" || !isConfigured) {
      console.log(`    ${chalk.yellow("AI provider is not configured.")}`);
      console.log(
        `    ${chalk.gray("Select a real provider and configure its API key to execute tasks.")}`,
      );
      console.log();
      console.log(`    ${chalk.gray("Try:")} ${chalk.white("devbyai models")}`);
      console.log();
      process.exitCode = 1;
      return;
    }

    // Create pipeline visualization
    const pipeline = createPipeline(["EXPLORE", "PLAN", "BUILD", "REVIEW", "TEST", "SHIP"]);

    pipeline.start("EXPLORE");
    console.log(divider());
    console.log(pipeline.render());
    console.log(divider());
    console.log();

    const tools = createDefaultToolRegistry();
    const executionController = new AbortController();
    const abortExecution = () => executionController.abort();
    process.once("SIGINT", abortExecution);
    const approvalRl = createReadlineInterface({ input: process.stdin, output: process.stdout });
    const orchestrator = new Orchestrator({
      config,
      provider,
      tools,
      cwd,
      signal: executionController.signal,
      approveWrite: async (files) => {
        console.log();
        console.log(chalk.bold.yellow("PROPOSED FILE CHANGES"));
        for (const file of files) {
          console.log(chalk.cyan(`--- ${file.path} ---`));
          console.log(file.content);
        }
        const answer = await approvalRl.question("Apply these file changes? [y/N] ");
        return /^y(es)?$/i.test(answer.trim());
      },
      approveCommand: async ({ command, cwd: commandCwd, timeout }) => {
        console.log();
        console.log(chalk.bold.yellow("COMMAND APPROVAL REQUIRED"));
        console.log(chalk.cyan(`$ ${command}`));
        console.log(chalk.gray(`Working directory: ${commandCwd}`));
        console.log(chalk.gray(`Timeout: ${timeout}ms`));
        const answer = await approvalRl.question("Run this command? [y/N] ");
        return /^y(es)?$/i.test(answer.trim());
      },
    });

    let result: Awaited<ReturnType<Orchestrator["execute"]>>;
    try {
      result = await orchestrator.execute(task);
    } finally {
      process.removeListener("SIGINT", abortExecution);
      approvalRl.close();
    }

    for (const phase of result.phases) {
      const phaseName = phase.phase.toUpperCase();
      if (phase.status === "skipped") {
        pipeline.skip(phaseName, phase.output.split("\n")[0]);
      } else if (phase.success) {
        pipeline.complete(phaseName, phase.output.split("\n")[0]);
      } else {
        pipeline.error(phaseName, phase.output.split("\n")[0]);
      }
    }

    console.log(sectionHeader("PIPELINE"));
    console.log();
    console.log(pipeline.render());
    console.log();

    console.log(sectionHeader("RESULTS"));
    console.log();
    if (result.success) {
      console.log(`    ${status.success(chalk.bold("Task complete"))}`);
    } else {
      console.log(`    ${status.error(chalk.bold("Task failed"))}`);
    }
    console.log(`    ${chalk.gray("Duration:")} ${chalk.white(`${result.totalDuration}ms`)}`);
    console.log(`    ${chalk.gray("Phases:")} ${chalk.white(`${result.phases.length} executed`)}`);
    console.log();
  } else {
    // Launch interactive mode
    await startInteractive({ version, cwd });
  }
});

// --- devbyai demo ---
program
  .command("demo")
  .description("Run DEVBYAI demo mode (read-only, no file changes)")
  .action(async () => {
    const cwd = process.cwd();
    const version = getVersion();
    const workspace = detectWorkspace(cwd);

    printBanner({ version, workspace: workspace.name, model: "MockProvider" });

    console.log();
    console.log(
      `  ${chalk.gray("Mode:")} ${chalk.yellow("Read-only — no files will be modified")}`,
    );
    console.log();

    // Workspace detection with spinner
    const spinner = createSpinner({ text: "Detecting workspace..." });
    spinner.start();

    await new Promise((r) => setTimeout(r, 500));
    spinner.succeed("Workspace detected");

    console.log();
    console.log(renderWorkspace(workspace));
    console.log();

    // Pipeline demo
    console.log(sectionHeader("PIPELINE DEMO"));
    console.log();

    const pipeline = createPipeline(["EXPLORE", "PLAN", "BUILD", "REVIEW", "SHIP"]);

    const phases = [
      { name: "EXPLORE", delay: 600, detail: "Scanning project structure" },
      { name: "PLAN", delay: 400, detail: "Creating strategy" },
      { name: "BUILD", delay: 300, detail: "Demo mode — no changes" },
      { name: "REVIEW", delay: 400, detail: "Checking implementation" },
      { name: "SHIP", delay: 200, detail: "Demo complete" },
    ];

    for (const phase of phases) {
      pipeline.start(phase.name);
      console.log(pipeline.render());

      const phaseSpinner = createSpinner({ text: `${phase.name}: ${phase.detail}...` });
      phaseSpinner.start();

      await new Promise((r) => setTimeout(r, phase.delay));
      phaseSpinner.succeed(`${phase.name}: ${phase.detail}`);

      pipeline.complete(phase.name, phase.detail);
      console.log();
    }

    console.log(sectionHeader("RESULT"));
    console.log();
    console.log(pipeline.render());
    console.log();

    console.log(`  ${status.success(chalk.bold("DEMO COMPLETE"))}`);
    console.log();
    console.log(`  ${chalk.gray("DEVBYAI architecture is working.")}`);
    console.log(`  ${chalk.gray("Connect a real AI provider for full functionality.")}`);
    console.log(`  ${chalk.gray("See v0.2.0 roadmap for OpenAI/Anthropic integration.")}`);
    console.log();
  });

// --- devbyai init ---
program
  .command("init")
  .description("Initialize DEVBYAI configuration")
  .action(async () => {
    const cwd = process.cwd();

    printBanner({ version: getVersion() });
    console.log();

    const spinner = createSpinner({ text: "Initializing configuration..." });
    spinner.start();

    const fs = await import("node:fs/promises");
    const configPath = resolve(cwd, "devbyai.json");

    try {
      await fs.access(configPath);
      spinner.warn("devbyai.json already exists");
    } catch {
      const defaultConfig = {
        provider: "mock",
        model: "mock",
        permissions: {
          write: "ask",
          execute: "ask",
          network: "ask",
        },
      };
      await fs.writeFile(configPath, `${JSON.stringify(defaultConfig, null, 2)}\n`, "utf-8");
      spinner.succeed("Created devbyai.json");
    }
    console.log();
  });

// --- devbyai version ---
program
  .command("version")
  .description("Show DEVBYAI version")
  .action(() => {
    console.log(`DEVBYAI v${getVersion()}`);
  });

// --- devbyai models ---
program
  .command("models")
  .description("List available AI providers and models")
  .action(async () => {
    const registry = createDefaultProviderRegistry();
    const config = getConfig();
    const activeProviderId = config.provider || "mock";

    console.log();
    console.log(sectionHeader("AI MODELS"));
    console.log();

    // Active provider
    console.log(`  ${chalk.bold.white("ACTIVE")}`);
    console.log();
    console.log(`    ${chalk.gray("Provider:")} ${chalk.white(activeProviderId)}`);
    console.log(`    ${chalk.gray("Model:")}    ${chalk.white(config.model || "mock")}`);

    // Check API key
    const apiKey = getApiKey(activeProviderId);
    if (apiKey) {
      console.log(`    ${chalk.gray("API Key:")}  ${chalk.green("✓ Configured")}`);
    } else if (activeProviderId !== "mock") {
      console.log(`    ${chalk.gray("API Key:")}  ${chalk.yellow("⚠ Not found")}`);
    }
    console.log();

    // Available providers
    console.log(`  ${chalk.bold.white("AVAILABLE PROVIDERS")}`);
    console.log();

    for (const id of registry.listIds()) {
      const provider = registry.create(id);
      if (!provider) continue;

      const isConfigured = provider.isConfigured ? provider.isConfigured() : true;
      const hasApiKey = id === "mock" || getApiKey(id);
      const models = await provider.listModels();

      let statusIcon: string;
      if (isConfigured && (id === "mock" || hasApiKey)) {
        statusIcon = chalk.green(symbols.success);
      } else {
        statusIcon = chalk.yellow(symbols.warning);
      }

      console.log(`    ${statusIcon} ${chalk.white.bold(provider.name)} ${chalk.gray(`(${id})`)}`);

      for (const model of models.slice(0, 5)) {
        console.log(`      ${chalk.gray("─")} ${chalk.white(model)}`);
      }
      if (models.length > 5) {
        console.log(`      ${chalk.gray("─")} ${chalk.gray(`... and ${models.length - 5} more`)}`);
      }

      if (id !== "mock" && !hasApiKey) {
        const hint =
          id === "google"
            ? "Set GOOGLE_API_KEY or GEMINI_API_KEY environment variable"
            : `Set ${id.toUpperCase()}_API_KEY environment variable`;
        console.log(`      ${chalk.yellow(`⚠ ${hint}`)}`);
      }
      console.log();
    }

    // Coming soon
    console.log(`  ${chalk.bold.white("COMING SOON")}`);
    console.log();
    console.log(`    ${chalk.gray("─")} Anthropic`);
    console.log(`    ${chalk.gray("─")} Ollama (Local)`);
    console.log();
  });

// --- devbyai doctor ---
const BYOA_REQUIRED_APIS = [
  "developerknowledge.googleapis.com",
  "run.googleapis.com",
  "aiplatform.googleapis.com",
  "generativelanguage.googleapis.com",
  "firestore.googleapis.com",
];

program
  .command("doctor")
  .description("Check DEVBYAI environment and diagnose issues")
  .option("--cloud", "Also check gcloud auth, active project, and BYOA Google Cloud APIs")
  .option("--project <projectId>", "Google Cloud project ID to inspect with --cloud")
  .action((options: { cloud?: boolean; project?: string }) => {
    const cwd = process.cwd();

    console.log();
    console.log(sectionHeader("ENVIRONMENT"));
    console.log();

    // Node.js
    const nodeVersion = process.version;
    const nodeMajor = Number.parseInt(nodeVersion.slice(1).split(".")[0], 10);
    if (nodeMajor >= 18) {
      console.log(`    ${status.success(`Node.js: ${nodeVersion}`)}`);
    } else {
      console.log(`    ${status.error(`Node.js: ${nodeVersion} (v18+ required)`)}`);
    }

    // pnpm
    try {
      const pnpmVersion = execSync("pnpm --version", { encoding: "utf-8", timeout: 5000 }).trim();
      console.log(`    ${status.success(`pnpm: ${pnpmVersion}`)}`);
    } catch {
      console.log(`    ${status.error("pnpm: not found (required)")}`);
    }

    // Platform
    console.log(`    ${status.success(`Platform: ${process.platform} (${process.arch})`)}`);

    // Workspace
    const workspace = detectWorkspace(cwd);
    console.log(`    ${status.success(`Workspace: ${workspace.name}`)}`);

    // Features
    console.log();
    for (const feature of workspace.features) {
      if (feature.detected) {
        console.log(`    ${status.success(feature.name)}`);
      }
    }

    // Config file
    console.log();
    const configPath = resolve(cwd, "devbyai.json");
    if (existsSync(configPath)) {
      console.log(`    ${status.success("Config: devbyai.json found")}`);
    } else {
      console.log(`    ${status.warning("Config: No devbyai.json (using defaults)")}`);
    }

    // Provider status
    console.log();
    const config = getConfig();
    const providerId = config.provider || "mock";
    const apiKey = getApiKey(providerId);

    if (providerId === "mock") {
      console.log(`    ${status.success("Provider: MockProvider (development mode)")}`);
    } else if (apiKey) {
      console.log(`    ${status.success(`Provider: ${providerId} (API key configured)`)}`);
    } else {
      console.log(`    ${status.warning(`Provider: ${providerId} (API key not found)`)}`);
    }

    // Optional Google Cloud pre-flight checks for workshops & events
    if (options.cloud) {
      console.log();
      console.log(sectionHeader("GOOGLE CLOUD"));
      console.log();

      let gcloudOk = false;
      try {
        const versionLine = execSync("gcloud --version", {
          encoding: "utf-8",
          timeout: 10000,
          stdio: ["ignore", "pipe", "pipe"],
        })
          .split(/\r?\n/)[0]
          ?.trim();
        console.log(`    ${status.success(`gcloud: ${versionLine || "installed"}`)}`);
        gcloudOk = true;
      } catch {
        console.log(`    ${status.error("gcloud: not available or failed to run")}`);
        console.log(`    ${chalk.gray("Install: https://cloud.google.com/sdk/docs/install")}`);
        process.exitCode = 1;
      }

      if (gcloudOk) {
        let activeAccount = "";
        try {
          activeAccount = execSync(
            'gcloud auth list --filter=status:ACTIVE --format="value(account)" --quiet',
            { encoding: "utf-8", timeout: 10000, stdio: ["ignore", "pipe", "pipe"] },
          ).trim();
          if (activeAccount) {
            console.log(`    ${status.success(`Account: ${activeAccount}`)}`);
          } else {
            console.log(`    ${status.warning("Account: none active (run `gcloud auth login`)")}`);
            process.exitCode = 1;
          }
        } catch {
          console.log(`    ${status.error("Account: unable to read gcloud auth state")}`);
          process.exitCode = 1;
        }

        let projectId = options.project?.trim() || "";
        if (!projectId) {
          try {
            projectId = execSync("gcloud config get-value project --quiet", {
              encoding: "utf-8",
              timeout: 10000,
              stdio: ["ignore", "pipe", "pipe"],
            }).trim();
          } catch {
            projectId = "";
          }
        }

        if (!projectId || projectId === "(unset)") {
          console.log(
            `    ${status.warning("Project: unset (pass --project <ID> or run `gcloud config set project <ID>`)")}`,
          );
          process.exitCode = 1;
        } else if (!/^[a-z][a-z0-9-]{4,28}[a-z0-9]$/i.test(projectId)) {
          console.log(`    ${status.error(`Project: invalid project ID format (${projectId})`)}`);
          process.exitCode = 1;
        } else {
          console.log(`    ${status.success(`Project: ${projectId}`)}`);
          try {
            const enabledRaw = execSync(
              `gcloud services list --enabled --project=${projectId} --format="value(config.name)" --quiet`,
              { encoding: "utf-8", timeout: 15000, stdio: ["ignore", "pipe", "pipe"] },
            );
            const enabledSet = new Set(
              enabledRaw
                .split(/\r?\n/)
                .map((line) => line.trim())
                .filter(Boolean),
            );
            const missingApis = BYOA_REQUIRED_APIS.filter((api) => !enabledSet.has(api));
            if (missingApis.length === 0) {
              console.log(`    ${status.success("BYOA APIs: all required APIs enabled")}`);
            } else {
              console.log(`    ${status.warning(`Missing APIs: ${missingApis.join(", ")}`)}`);
              console.log(
                `    ${chalk.gray(`Fix: gcloud services enable ${missingApis.join(" ")} --project=${projectId}`)}`,
              );
              process.exitCode = 1;
            }
          } catch {
            console.log(`    ${status.error(`BYOA APIs: failed to inspect services for ${projectId}`)}`);
            process.exitCode = 1;
          }
        }
      }
    }

    console.log();
    console.log(`  ${status.success(chalk.bold("Environment check complete."))}`);
    console.log();
  });

// --- Parse ---
program.parse();

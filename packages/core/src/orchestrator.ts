/**
 * DEVBYAI Orchestrator
 *
 * The heart of DEVBYAI. Manages user requests, pipeline execution,
 * and coordinates between models, tools, and phases.
 */

import { lstat, mkdir, readFile, readdir, realpath } from "node:fs/promises";
import path from "node:path";
import {
  type Agent,
  type AgentFile,
  type AgentResult,
  createBuiltInAgentRegistry,
} from "@devbyai/agents";
import type { DevByAIConfig } from "@devbyai/config";
import type { ModelMessage, ModelProvider } from "@devbyai/models";
import type { ToolRegistry } from "@devbyai/tools";
import {
  DEFAULT_PIPELINE,
  Phase,
  type PhaseHandler,
  type PhaseResult,
  type PipelineConfig,
  type PipelineContext,
  runPipeline,
} from "./pipeline.js";

export interface OrchestratorOptions {
  config: DevByAIConfig;
  provider: ModelProvider;
  tools: ToolRegistry;
  cwd: string;
  approveWrite?: (files: AgentFile[]) => Promise<boolean>;
  runTests?: (context: PipelineContext) => Promise<PhaseResult>;
}

export interface OrchestratorResult {
  success: boolean;
  phases: PhaseResult[];
  totalDuration: number;
}

export class Orchestrator {
  private config: DevByAIConfig;
  private provider: ModelProvider;
  private tools: ToolRegistry;
  private cwd: string;
  private approveWrite?: (files: AgentFile[]) => Promise<boolean>;
  private runTests?: (context: PipelineContext) => Promise<PhaseResult>;
  private agents = createBuiltInAgentRegistry();

  constructor(options: OrchestratorOptions) {
    this.config = options.config;
    this.provider = options.provider;
    this.tools = options.tools;
    this.cwd = options.cwd;
    this.approveWrite = options.approveWrite;
    this.runTests = options.runTests;
  }

  /**
   * Execute a user request through the pipeline.
   */
  async execute(request: string): Promise<OrchestratorResult> {
    const start = Date.now();

    const context: PipelineContext = {
      request,
      cwd: this.cwd,
      results: [],
      shouldStop: false,
    };

    const pipelineConfig = this.buildPipelineConfig();
    const handlers = this.buildPhaseHandlers();
    const results = await runPipeline(handlers, context, pipelineConfig);

    return {
      success: results.every((r) => r.success),
      phases: results,
      totalDuration: Date.now() - start,
    };
  }

  /**
   * Process a single message with the AI model (for interactive mode).
   */
  async chat(messages: ModelMessage[]): Promise<string> {
    const response = await this.provider.generate(messages);
    return response.content;
  }

  private buildPipelineConfig(): PipelineConfig {
    return {
      phases: [...DEFAULT_PIPELINE.phases],
      requireApproval: [...DEFAULT_PIPELINE.requireApproval],
    };
  }

  private buildPhaseHandlers(): PhaseHandler[] {
    return [
      this.createAgentHandler(Phase.Explore, "explorer"),
      this.createAgentHandler(Phase.Plan, "planner"),
      this.createAgentHandler(Phase.Build, "builder"),
      this.createAgentHandler(Phase.Review, "reviewer"),
      this.createTestHandler(),
      this.createShipHandler(),
    ];
  }

  private createAgentHandler(phase: Phase, agentId: string): PhaseHandler {
    return {
      phase,
      execute: async (context): Promise<PhaseResult> => {
        const agent = this.agents.get(agentId);
        if (!agent) {
          throw new Error(`Required agent is not registered: ${agentId}`);
        }

        const result = await agent.execute({
          cwd: context.cwd,
          request: context.request,
          previousResults: context.results.map((item) => ({
            phase: item.phase,
            output: item.output,
            filesChanged: item.filesChanged,
          })),
          runtime: this.createAgentRuntime(),
        });
        return this.toPhaseResult(phase, agent, result);
      },
    };
  }

  private toPhaseResult(phase: Phase, agent: Agent, result: AgentResult): PhaseResult {
    if (!result.success) {
      return {
        phase,
        success: false,
        output: result.output || `${agent.metadata.name} failed without an explanation.`,
        filesChanged: result.filesChanged,
        duration: 0,
      };
    }

    return {
      phase,
      success: true,
      output: result.output,
      filesChanged: result.filesChanged,
      duration: 0,
    };
  }

  private createAgentRuntime() {
    return {
      generate: async (systemPrompt: string, userPrompt: string): Promise<string> => {
        if (this.provider.id === "mock") {
          throw new Error(
            "MockProvider cannot perform real tasks. Configure a supported AI provider and API key.",
          );
        }
        const response = await this.provider.generate(
          [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt },
          ],
          {
            model:
              this.config.model && this.config.model !== "mock" ? this.config.model : undefined,
          },
        );
        return response.content;
      },
      listFiles: () => this.listWorkspaceFiles(),
      readFiles: (files: string[]) => this.readWorkspaceFiles(files),
      writeFiles: (request: string, files: AgentFile[]) => this.writeWorkspaceFiles(request, files),
    };
  }

  private async listWorkspaceFiles(): Promise<string[]> {
    const root = await realpath(this.cwd);
    const files: string[] = [];
    const ignoredDirectories = new Set([
      ".git",
      ".next",
      ".nuxt",
      ".turbo",
      "coverage",
      "dist",
      "node_modules",
      "out",
      "vendor",
    ]);

    const walk = async (directory: string): Promise<void> => {
      if (files.length >= 1000) return;
      const entries = await readdir(directory, { withFileTypes: true });
      for (const entry of entries) {
        if (files.length >= 1000) break;
        if (entry.isSymbolicLink()) continue;
        const absolutePath = path.join(directory, entry.name);
        if (entry.isDirectory()) {
          if (!ignoredDirectories.has(entry.name)) await walk(absolutePath);
        } else if (entry.isFile()) {
          files.push(path.relative(root, absolutePath).split(path.sep).join("/"));
        }
      }
    };

    await walk(root);
    return files.sort();
  }

  private async readWorkspaceFiles(files: string[]): Promise<AgentFile[]> {
    const root = await realpath(this.cwd);
    const results: AgentFile[] = [];
    for (const file of files) {
      const absolutePath = this.resolveWorkspacePath(root, file);
      const fileStat = await lstat(absolutePath);
      if (!fileStat.isFile() || fileStat.size > 200_000) continue;
      const actualPath = await realpath(absolutePath);
      this.assertPathWithinWorkspace(root, actualPath);
      results.push({
        path: path.relative(root, actualPath).split(path.sep).join("/"),
        content: await readFile(actualPath, "utf-8"),
      });
    }
    return results;
  }

  private async writeWorkspaceFiles(_request: string, files: AgentFile[]): Promise<string[]> {
    const mode = this.config.permissions?.write ?? "ask";
    if (mode === "deny") {
      throw new Error("File writes are blocked by permissions.write: deny.");
    }
    const writer = this.tools.get("write_file");
    if (!writer || !writer.permissions.includes("write")) {
      throw new Error("The write_file tool is unavailable or does not permit file writes.");
    }

    const root = await realpath(this.cwd);
    const normalizedPaths = files.map((file) => {
      if (typeof file.path !== "string" || file.path.trim() === "") {
        throw new Error("Generated file paths must be non-empty relative paths.");
      }
      return this.resolveWorkspacePath(root, file.path);
    });

    if (new Set(normalizedPaths).size !== normalizedPaths.length) {
      throw new Error("Generated files contain duplicate paths.");
    }

    if (mode === "ask") {
      const proposedFiles = files.map((file, index) => ({
        path: path.relative(root, normalizedPaths[index]).split(path.sep).join("/"),
        content: file.content,
      }));
      const approved = this.approveWrite ? await this.approveWrite(proposedFiles) : false;
      if (!approved) {
        throw new Error("File writes require explicit approval. No files were changed.");
      }
    }

    const changed: string[] = [];
    for (let index = 0; index < files.length; index += 1) {
      const absolutePath = normalizedPaths[index];
      const parentDirectory = path.dirname(absolutePath);
      await this.ensureSafeParentDirectory(root, parentDirectory);

      try {
        const targetStat = await lstat(absolutePath);
        if (targetStat.isSymbolicLink()) {
          throw new Error(`Refusing to overwrite symbolic link: ${files[index].path}`);
        }
        const actualTarget = await realpath(absolutePath);
        this.assertPathWithinWorkspace(root, actualTarget);
      } catch (error) {
        if (!isMissingPathError(error)) throw error;
      }

      const result = await writer.execute({ path: absolutePath, content: files[index].content });
      if (!result.success) {
        throw new Error(`Failed to write ${files[index].path}: ${result.error ?? result.output}`);
      }
      changed.push(path.relative(root, absolutePath).split(path.sep).join("/"));
    }
    return changed;
  }

  private resolveWorkspacePath(root: string, file: string): string {
    if (path.isAbsolute(file) || path.win32.isAbsolute(file) || file.includes("\0")) {
      throw new Error(`Generated path must be workspace-relative: ${file}`);
    }
    const segments = file.split(/[\\/]+/);
    if (segments.includes("..") || segments.some((segment) => segment === "" || segment === ".")) {
      throw new Error(`Generated path contains an invalid segment: ${file}`);
    }
    const absolutePath = path.resolve(root, file);
    this.assertPathWithinWorkspace(root, absolutePath);
    return absolutePath;
  }

  private async ensureSafeParentDirectory(root: string, parentDirectory: string): Promise<void> {
    const relativeDirectory = path.relative(root, parentDirectory);
    if (!relativeDirectory) return;

    let currentDirectory = root;
    for (const segment of relativeDirectory.split(path.sep)) {
      currentDirectory = path.join(currentDirectory, segment);
      try {
        const info = await lstat(currentDirectory);
        if (info.isSymbolicLink() || !info.isDirectory()) {
          throw new Error(
            `Refusing to write through a non-directory or symbolic link: ${currentDirectory}`,
          );
        }
      } catch (error) {
        if (!isMissingPathError(error)) throw error;
        await mkdir(currentDirectory);
      }

      const actualDirectory = await realpath(currentDirectory);
      this.assertPathWithinWorkspace(root, actualDirectory);
    }
  }

  private assertPathWithinWorkspace(root: string, target: string): void {
    const relative = path.relative(root, target);
    if (relative === ".." || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
      throw new Error(`Path escapes the workspace: ${target}`);
    }
  }

  private createTestHandler(): PhaseHandler {
    return {
      phase: Phase.Test,
      execute: async (context): Promise<PhaseResult> => {
        if (this.runTests) {
          return this.runTests(context);
        }
        return {
          phase: Phase.Test,
          success: false,
          status: "skipped",
          output: "[TEST] SKIPPED: No test runner was executed for this task.",
          duration: 0,
        };
      },
    };
  }

  private createShipHandler(): PhaseHandler {
    return {
      phase: Phase.Ship,
      async execute(context): Promise<PhaseResult> {
        const summary = context.results
          .map((r) => `  ${r.status === "skipped" ? "–" : r.success ? "✓" : "✗"} ${r.phase}: ${r.output.split("\n")[0]}`)
          .join("\n");
        const validationSkipped = context.results.some((result) => result.status === "skipped");
        return {
          phase: Phase.Ship,
          success: true,
          output: `[SHIP] ${validationSkipped ? "Pipeline finished; validation is incomplete." : "Pipeline complete."}\n${summary}`,
          duration: 0,
        };
      },
    };
  }
}


function isMissingPathError(error: unknown): boolean {
  return typeof error === "object" && error !== null && "code" in error && error.code === "ENOENT";
}

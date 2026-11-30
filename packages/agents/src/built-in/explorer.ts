/**
 * DEVBYAI Explorer Agent
 *
 * Specialized agent for understanding workspace structure and codebase.
 */

import { EXPLORER_PROMPT } from "../prompts.js";
import type { Agent, AgentContext, AgentMetadata, AgentResult } from "../types.js";

export const explorerMetadata: AgentMetadata = {
  id: "explorer",
  name: "Explorer",
  description: "Understands project structure and codebase",
  role: "explorer",
  capabilities: ["workspace exploration", "file reading", "code searching", "git awareness"],
  supportedPhases: ["explore"],
};

export class ExplorerAgent implements Agent {
  readonly metadata = explorerMetadata;

  async execute(context: AgentContext): Promise<AgentResult> {
    const runtime = context.runtime;
    if (!runtime) {
      throw new Error("Explorer runtime is not configured.");
    }

    const files = await runtime.listFiles();
    const keyFiles = selectContextFiles(files);
    const excerpts = await runtime.readFiles(keyFiles);
    const summary = await runtime.generate(
      EXPLORER_PROMPT,
      [
        `User request: ${context.request}`,
        `Workspace: ${context.cwd}`,
        `Files (first ${Math.min(files.length, 100)} of ${files.length}):`,
        files.slice(0, 100).join("\n") || "(empty workspace)",
        "Key file excerpts:",
        excerpts.map((file) => `--- ${file.path} ---\n${file.content}`).join("\n\n") ||
          "(no key files found)",
      ].join("\n\n"),
    );
    if (!summary.trim()) {
      throw new Error("Explorer returned an empty workspace summary.");
    }

    return {
      agentId: this.metadata.id,
      success: true,
      output: summary.trim(),
      suggestedNext: "planner",
    };
  }
}

function selectContextFiles(files: string[]): string[] {
  const important = files.filter((file) =>
    /(^|\/)(readme\.md|package\.json|index\.html|vite\.config\.[^/]+)$/i.test(file),
  );
  const source = files.filter((file) => /\.(?:html?|css|[cm]?[jt]sx?)$/i.test(file));
  return [...new Set([...important, ...source])].slice(0, 12);
}

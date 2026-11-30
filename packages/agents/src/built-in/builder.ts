/**
 * DEVBYAI Builder Agent
 *
 * Specialized agent for implementing approved changes.
 */

import { UIUXSkill } from "@devbyai/skills";
import { BUILDER_PROMPT } from "../prompts.js";
import type { Agent, AgentContext, AgentMetadata, AgentResult } from "../types.js";
import type { AgentFile } from "../types.js";

export const builderMetadata: AgentMetadata = {
  id: "builder",
  name: "Builder",
  description: "Implements approved development changes",
  role: "builder",
  capabilities: ["file creation", "file modification", "code generation", "dependency updates"],
  supportedPhases: ["build"],
};

export class BuilderAgent implements Agent {
  readonly metadata = builderMetadata;

  async execute(context: AgentContext): Promise<AgentResult> {
    const runtime = context.runtime;
    if (!runtime) {
      throw new Error("Builder runtime is not configured.");
    }

    const existingFiles = await runtime.listFiles();
    const contextFiles = await runtime.readFiles(selectContextFiles(existingFiles));
    const uiInstructions = getUiInstructions(context.request);
    const response = await runtime.generate(
      BUILDER_PROMPT,
      [
        `User request: ${context.request}`,
        `Working directory: ${context.cwd}`,
        "Approved plan:",
        context.previousResults.map((result) => `[${result.phase}]\n${result.output}`).join("\n\n"),
        `Existing files (first 100 of ${existingFiles.length}):`,
        existingFiles.slice(0, 100).join("\n") || "(empty workspace)",
        "Relevant file contents:",
        contextFiles.map((file) => `--- ${file.path} ---\n${file.content}`).join("\n\n") ||
          "(no relevant files found)",
        uiInstructions,
      ].join("\n\n"),
    );
    const generated = parseGeneratedFiles(response);
    const filesChanged = await runtime.writeFiles(context.request, generated.files);
    if (filesChanged.length !== generated.files.length) {
      throw new Error(
        `Builder wrote ${filesChanged.length} of ${generated.files.length} requested files.`,
      );
    }

    return {
      agentId: this.metadata.id,
      success: true,
      output: `${generated.summary}\nFiles written:\n${filesChanged.map((file) => `- ${file}`).join("\n")}`,
      filesChanged,
      suggestedNext: "reviewer",
    };
  }
}

export function parseGeneratedFiles(response: string): { summary: string; files: AgentFile[] } {
  const start = response.indexOf("{");
  const end = response.lastIndexOf("}");
  if (start < 0 || end <= start) {
    throw new Error("Builder response did not contain a JSON file plan.");
  }

  const parsed: unknown = JSON.parse(response.slice(start, end + 1));
  if (!isRecord(parsed) || !Array.isArray(parsed.files) || parsed.files.length === 0) {
    throw new Error("Builder response must include at least one file.");
  }

  const files = parsed.files.map((file, index) => {
    if (!isRecord(file) || typeof file.path !== "string" || typeof file.content !== "string") {
      throw new Error(`Builder file ${index + 1} must include string path and content fields.`);
    }
    return { path: file.path, content: file.content };
  });

  const paths = files.map((file) => file.path.toLowerCase());
  if (new Set(paths).size !== paths.length) {
    throw new Error("Builder response contains duplicate file paths.");
  }

  return {
    summary: typeof parsed.summary === "string" ? parsed.summary : "Implementation generated.",
    files,
  };
}

function getUiInstructions(request: string): string {
  if (
    !/\b(web|website|webpage|web page|landing page|dashboard|frontend|front-end|ui|interface)\b/i.test(
      request,
    )
  ) {
    return "UI/UX skill: apply only if this request creates or changes a user interface.";
  }

  const skill = new UIUXSkill();
  const preset = skill.resolvePreset(request);
  const instructions = skill.getInstructionsForPreset(preset);
  return [
    `Selected UI/UX preset: ${preset}`,
    ...instructions.instructions,
    ...(instructions.bestPractices ?? []),
    ...(instructions.rules ?? []),
  ].join("\n");
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function selectContextFiles(files: string[]): string[] {
  const important = files.filter((file) =>
    /(^|\/)(readme\.md|package\.json|index\.html)$/i.test(file),
  );
  const source = files.filter((file) => /\.(?:html?|css|[cm]?[jt]sx?)$/i.test(file));
  return [...new Set([...important, ...source])].slice(0, 12);
}

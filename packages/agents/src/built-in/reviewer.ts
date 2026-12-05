/**
 * DEVBYAI Reviewer Agent
 *
 * Specialized agent for reviewing completed changes.
 */

import { REVIEWER_PROMPT } from "../prompts.js";
import type { Agent, AgentContext, AgentMetadata, AgentResult } from "../types.js";

export const reviewerMetadata: AgentMetadata = {
  id: "reviewer",
  name: "Reviewer",
  description: "Reviews code changes for quality and correctness",
  role: "reviewer",
  capabilities: ["diff analysis", "code review", "bug detection", "test suggestions"],
  supportedPhases: ["review"],
};

export class ReviewerAgent implements Agent {
  readonly metadata = reviewerMetadata;

  async execute(context: AgentContext): Promise<AgentResult> {
    const runtime = context.runtime;
    if (!runtime) {
      throw new Error("Reviewer runtime is not configured.");
    }

    const changedFiles = context.previousResults.flatMap((result) => result.filesChanged ?? []);
    const paths = changedFiles.length > 0 ? changedFiles : (await runtime.listFiles()).slice(0, 12);
    const files = await runtime.readFiles(paths.slice(0, 12));
    const review = await runtime.generate(
      REVIEWER_PROMPT,
      [
        `User request: ${context.request}`,
        "Files to review:",
        files.map((file) => `--- ${file.path} ---\n${file.content}`).join("\n\n") ||
          "(no file contents available)",
      ].join("\n\n"),
    );
    if (!review.trim()) {
      throw new Error("Reviewer returned an empty review.");
    }

    return {
      agentId: this.metadata.id,
      success: true,
      output: review.trim(),
    };
  }
}

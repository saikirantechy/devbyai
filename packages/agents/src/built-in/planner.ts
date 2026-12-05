/**
 * DEVBYAI Planner Agent
 *
 * Specialized agent for creating development plans.
 */

import { PLANNER_PROMPT } from "../prompts.js";
import type { Agent, AgentContext, AgentMetadata, AgentResult } from "../types.js";

export const plannerMetadata: AgentMetadata = {
  id: "planner",
  name: "Planner",
  description: "Creates implementation plans from user requests",
  role: "planner",
  capabilities: ["task analysis", "plan creation", "risk assessment", "file identification"],
  supportedPhases: ["plan"],
};

export class PlannerAgent implements Agent {
  readonly metadata = plannerMetadata;

  async execute(context: AgentContext): Promise<AgentResult> {
    const runtime = context.runtime;
    if (!runtime) {
      throw new Error("Planner runtime is not configured.");
    }

    const plan = await runtime.generate(
      PLANNER_PROMPT,
      [
        `User request: ${context.request}`,
        "Previous phase findings:",
        context.previousResults.map((result) => `[${result.phase}]\n${result.output}`).join("\n\n"),
      ].join("\n\n"),
    );
    if (!plan.trim()) {
      throw new Error("Planner returned an empty implementation plan.");
    }

    return {
      agentId: this.metadata.id,
      success: true,
      output: plan.trim(),
      suggestedNext: "builder",
    };
  }
}

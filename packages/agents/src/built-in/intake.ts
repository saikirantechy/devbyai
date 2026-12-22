/**
 * DEVBYAI Intake / Problem-Scoping Agent
 *
 * Turns a raw hackathon, meetup, or workshop problem statement into a scoped
 * MVP brief with recommended Google Cloud stack, milestones, and .env template.
 */

import type { Agent, AgentContext, AgentMetadata, AgentResult } from "../types.js";

export const intakeMetadata: AgentMetadata = {
  id: "intake",
  name: "Intake",
  description:
    "Scopes bring-your-own problem statements into achievable hackathon MVP briefs and stack plans",
  role: "intake",
  capabilities: [
    "problem scoping",
    "mvp definition",
    "stack recommendation",
    "milestone breakdown",
    "risk identification",
  ],
  supportedPhases: ["explore", "plan"],
};

const INTAKE_SYSTEM_PROMPT = [
  "You are the DevByAi Intake Agent helping hackathon and workshop attendees",
  "scope a bring-your-own problem statement into a demoable 2-4 hour MVP.",
  "Provide: 1) One-line problem statement, 2) Target user & core vertical slice,",
  "3) Recommended Google Cloud stack (Cloud Run, Firestore, Gemini API),",
  "4) Three concrete milestones, 5) Top risks & setup checks (`devbyai doctor --cloud`).",
].join(" ");

function buildDeterministicBrief(request: string): string {
  const trimmed = request.trim();
  if (!trimmed) {
    return [
      "INTAKE AGENT [template mode]",
      "",
      "Provide a problem statement to generate a scoped MVP brief.",
      "Example: 'Help 100 workshop attendees turn an error log into a verified fix.'",
    ].join("\n");
  }

  const projectMatch =
    trimmed.match(/--project[= ]+([a-z][a-z0-9-]{4,28}[a-z0-9])/i) ??
    trimmed.match(/\bproject[: ]+([a-z][a-z0-9-]{4,28}[a-z0-9])\b/i) ??
    trimmed.match(/\b([a-z][a-z0-9]*-[a-z0-9-]{2,26}[a-z0-9])\b/);
  const projectHint = projectMatch ? projectMatch[1] : "<PROJECT_ID>";

  return [
    "INTAKE AGENT [template mode]",
    "",
    "PROBLEM STATEMENT",
    `  ${trimmed}`,
    "",
    "MVP VERTICAL SLICE",
    "  - 1 input: user request or pasted event error/problem",
    "  - 1 agent step: generate scoped plan or diagnosis (Gemini with safe fallback)",
    "  - 1 verifiable output: structured JSON/UI result checked by a test or curl probe",
    "",
    "RECOMMENDED STACK",
    "  - Node.js 22 + TypeScript (strict ESM)",
    "  - Cloud Run (auto-scales for 100+ attendees, use /api/health — not /healthz)",
    "  - Firestore (shared room state & verified error->fix memory)",
    "  - Gemini API behind server-side per-team rate limits + optional join code",
    "",
    "MILESTONES",
    `  1. Run pre-flight checks: devbyai doctor --cloud --project ${projectHint}`,
    "  2. Build and test the single end-to-end vertical slice locally",
    "  3. Deploy to Cloud Run and verify GET / and GET /api/health",
    "",
    "KEY RISKS",
    "  - Missing GCP APIs (SERVICE_DISABLED) or build role (roles/run.builder)",
    "  - Shared API quota exhaustion (HTTP 429) without per-team rate limits",
    "  - Hardcoded secrets instead of environment variables / Secret Manager",
  ].join("\n");
}

export class IntakeAgent implements Agent {
  readonly metadata = intakeMetadata;

  async execute(context: AgentContext): Promise<AgentResult> {
    if (context.runtime) {
      const output = await context.runtime.generate(
        INTAKE_SYSTEM_PROMPT,
        `Problem statement:\n${context.request}`,
      );
      return {
        agentId: this.metadata.id,
        success: true,
        output: output.trim() || buildDeterministicBrief(context.request),
        suggestedNext: "planner",
      };
    }

    return {
      agentId: this.metadata.id,
      success: true,
      output: buildDeterministicBrief(context.request),
      suggestedNext: "planner",
    };
  }
}

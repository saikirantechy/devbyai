/**
 * Problem-statement → scoped MVP blueprint generator.
 *
 * Uses GeminiProvider when GOOGLE_API_KEY / GEMINI_API_KEY is configured.
 * Otherwise produces a clearly labeled deterministic starter template.
 */

import { randomUUID } from "node:crypto";
import { GeminiProvider } from "@devbyai/models";
import type { BlueprintRecord } from "./store.js";

export interface BlueprintInput {
  teamId: string;
  teamName: string;
  problemStatement: string;
  projectId: string;
}

interface GeneratedPayload {
  title: string;
  summary: string;
  recommendedStack: string[];
  milestones: string[];
  envExample: string;
  validationCommands: string[];
  deployCommand: string;
}

function buildTemplateBlueprint(input: BlueprintInput): GeneratedPayload {
  const shortProblem = input.problemStatement.trim().slice(0, 80);
  const serviceName =
    input.teamId
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 30) || "byoa-team-app";

  return {
    title: `${input.teamName} — MVP Blueprint`,
    summary: `Scoped hackathon starter plan for: "${shortProblem}${input.problemStatement.length > 80 ? "…" : ""}". Start with one vertical slice that works end-to-end before adding extra features.`,
    recommendedStack: [
      "Node.js 22 + TypeScript (strict ESM)",
      "Cloud Run (auto-scales for 100+ room users)",
      "Firestore (shared state, blueprints, and verified fixes)",
      "Gemini API (`gemini-3.8-flash`) behind server-side rate limits",
    ],
    milestones: [
      "Define 1 input, 1 agent step, and 1 verifiable output for the demo flow.",
      `Run \`devbyai doctor --cloud --project ${input.projectId}\` to catch auth/API setup issues early.`,
      "Implement the core vertical slice locally with mock or Gemini responses.",
      "Add at least 3 unit tests covering the happy path and common error states.",
      "Deploy to Cloud Run and verify `/healthz` plus one live request.",
    ],
    envExample: [
      `GOOGLE_CLOUD_PROJECT=${input.projectId}`,
      "GEMINI_API_KEY=",
      "PORT=8080",
      "BYOA_STORAGE=firestore",
    ].join("\n"),
    validationCommands: ["pnpm test", "pnpm typecheck", "pnpm build", "pnpm lint"],
    deployCommand: `gcloud run deploy ${serviceName} --source . --project=${input.projectId} --region=asia-south1 --allow-unauthenticated`,
  };
}

function parseJsonObject(text: string): Partial<GeneratedPayload> | null {
  const trimmed = text.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : trimmed;
  try {
    const parsed = JSON.parse(candidate) as unknown;
    return parsed && typeof parsed === "object" ? (parsed as Partial<GeneratedPayload>) : null;
  } catch {
    return null;
  }
}

export async function generateBlueprint(
  input: BlueprintInput,
  options?: { geminiProvider?: GeminiProvider },
): Promise<BlueprintRecord> {
  const template = buildTemplateBlueprint(input);
  const provider = options?.geminiProvider;

  if (provider?.isConfigured()) {
    const systemPrompt = [
      "You are an expert hackathon mentor helping a team scope a Google Cloud MVP.",
      "Return ONLY valid JSON with keys:",
      "title (string), summary (string), recommendedStack (string[]), milestones (string[]),",
      "envExample (string), validationCommands (string[]), deployCommand (string).",
      "Keep milestones concrete and achievable in a 2-4 hour workshop.",
    ].join(" ");

    const userPrompt = [
      `Team: ${input.teamName}`,
      `Project ID: ${input.projectId}`,
      `Problem statement: ${input.problemStatement}`,
    ].join("\n");

    const response = await provider.generate(
      [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      { temperature: 0.3, maxTokens: 1024 },
    );

    const parsed = parseJsonObject(response.content);
    if (parsed) {
      return {
        id: randomUUID(),
        teamId: input.teamId,
        teamName: input.teamName,
        problemStatement: input.problemStatement,
        title:
          typeof parsed.title === "string" && parsed.title.trim() ? parsed.title : template.title,
        summary:
          typeof parsed.summary === "string" && parsed.summary.trim()
            ? parsed.summary
            : template.summary,
        recommendedStack: Array.isArray(parsed.recommendedStack)
          ? parsed.recommendedStack.map(String)
          : template.recommendedStack,
        milestones: Array.isArray(parsed.milestones)
          ? parsed.milestones.map(String)
          : template.milestones,
        envExample: typeof parsed.envExample === "string" ? parsed.envExample : template.envExample,
        validationCommands: Array.isArray(parsed.validationCommands)
          ? parsed.validationCommands.map(String)
          : template.validationCommands,
        deployCommand:
          typeof parsed.deployCommand === "string" ? parsed.deployCommand : template.deployCommand,
        mode: "gemini",
        model: response.model,
        createdAt: new Date().toISOString(),
      };
    }

    throw new Error("Gemini returned a blueprint response that could not be parsed as JSON.");
  }

  return {
    id: randomUUID(),
    teamId: input.teamId,
    teamName: input.teamName,
    problemStatement: input.problemStatement,
    ...template,
    mode: "template",
    createdAt: new Date().toISOString(),
  };
}

export function createConfiguredGeminiProvider(): GeminiProvider {
  const provider = new GeminiProvider();
  return provider;
}

/**
 * DEVBYAI Cloud Deploy Agent
 *
 * Prepares a safe, pre-flighted Google Cloud Run deployment checklist and
 * command. Never executes deployments autonomously.
 */

import type { Agent, AgentContext, AgentMetadata, AgentResult } from "../types.js";

const PROJECT_ID_PATTERN = /^[a-z][a-z0-9-]{4,28}[a-z0-9]$/;
const DEFAULT_REQUIRED_APIS = [
  "run.googleapis.com",
  "cloudbuild.googleapis.com",
  "artifactregistry.googleapis.com",
  "developerknowledge.googleapis.com",
  "generativelanguage.googleapis.com",
  "firestore.googleapis.com",
];

export const deployerMetadata: AgentMetadata = {
  id: "deployer",
  name: "Deployer",
  description:
    "Generates pre-flighted Cloud Run deployment checklists, IAM notes, and safe gcloud commands",
  role: "deployer",
  capabilities: [
    "cloud run deployment plan",
    "pre-flight api checklist",
    "iam role guidance",
    "health endpoint checks",
    "secret manager reminders",
  ],
  supportedPhases: ["ship"],
};

function extractProjectId(request: string): string {
  const explicit = request.match(/--project[= ]+([a-z0-9-]+)/i);
  if (explicit && PROJECT_ID_PATTERN.test(explicit[1])) return explicit[1];
  const labeled = request.match(/project[: ]+([a-z][a-z0-9-]{4,28}[a-z0-9])/i);
  if (labeled && PROJECT_ID_PATTERN.test(labeled[1])) return labeled[1];
  return "<PROJECT_ID>";
}

function extractRegion(request: string): string {
  const match = request.match(/\b([a-z]+-[a-z]+\d)\b/i);
  return match ? match[1].toLowerCase() : "asia-south1";
}

function extractServiceName(request: string): string {
  const match = request.match(/service[: ]+([a-z][a-z0-9-]{1,40})/i);
  return match ? match[1].toLowerCase() : "byoa-hub";
}

export class DeployAgent implements Agent {
  readonly metadata = deployerMetadata;

  async execute(context: AgentContext): Promise<AgentResult> {
    const projectId = extractProjectId(context.request);
    const region = extractRegion(context.request);
    const serviceName = extractServiceName(context.request);

    const output = [
      "DEPLOY AGENT (plan only — no deployment was executed)",
      "",
      `TARGET: service=${serviceName} project=${projectId} region=${region}`,
      "",
      "PRE-FLIGHT CHECKLIST",
      `  1. Run: devbyai doctor --cloud --project ${projectId}`,
      `  2. Enable APIs: gcloud services enable ${DEFAULT_REQUIRED_APIS.join(" ")} --project=${projectId}`,
      "  3. Ensure the build service account has roles/run.builder (prevents source-zip PERMISSION_DENIED).",
      "  4. Expose /api/health (avoid /healthz alone — Google Front End reserves /healthz on Cloud Run).",
      "  5. Store API keys (e.g., GEMINI_API_KEY) in Secret Manager instead of plain env vars.",
      "",
      "RECOMMENDED DEPLOY COMMAND",
      `  gcloud run deploy ${serviceName} --source . --project=${projectId} --region=${region} --max-instances=5 --allow-unauthenticated`,
      "",
      "POST-DEPLOY VERIFICATION",
      "  - Probe GET / and GET /api/health on the returned *.run.app URL",
      "  - Run one live request (e.g., POST /api/triage) before sharing the URL with attendees",
    ].join("\n");

    return {
      agentId: this.metadata.id,
      success: true,
      output,
    };
  }
}

import { describe, expect, it, vi } from "vitest";
import { DeployAgent, IntakeAgent, MentorAgent, createBuiltInAgentRegistry } from "../index.js";

describe("Workshop agents", () => {
  it("registers intake, deployer, and mentor in the built-in registry", () => {
    const registry = createBuiltInAgentRegistry();
    expect(registry.listIds()).toEqual(expect.arrayContaining(["intake", "deployer", "mentor"]));
  });

  it("IntakeAgent produces a deterministic scoped brief without a runtime", async () => {
    const agent = new IntakeAgent();
    const result = await agent.execute({
      cwd: "/tmp/demo",
      request: "Build an error triage bot for byoa-agent-blr attendees",
      previousResults: [],
    });

    expect(result.success).toBe(true);
    expect(result.agentId).toBe("intake");
    expect(result.suggestedNext).toBe("planner");
    expect(result.output).toContain("template mode");
    expect(result.output).toContain("devbyai doctor --cloud --project byoa-agent-blr");
  });

  it("DeployAgent returns a safe Cloud Run checklist without running deploys", async () => {
    const agent = new DeployAgent();
    const result = await agent.execute({
      cwd: "/tmp/demo",
      request: "Deploy service: byoa-hub to project: byoa-agent-blr in asia-south1",
      previousResults: [],
    });

    expect(result.success).toBe(true);
    expect(result.agentId).toBe("deployer");
    expect(result.output).toContain("no deployment was executed");
    expect(result.output).toContain("roles/run.builder");
    expect(result.output).toContain("/api/health");
    expect(result.output).toContain(
      "gcloud run deploy byoa-hub --source . --project=byoa-agent-blr --region=asia-south1 --max-instances=5 --allow-unauthenticated",
    );
  });

  it("MentorAgent honestly falls back to offline rules when no doc credentials exist", async () => {
    const agent = new MentorAgent({ apiKey: undefined, accessToken: undefined });
    const result = await agent.execute({
      cwd: "/tmp/demo",
      request: "SERVICE_DISABLED on project byoa-agent-blr for run.googleapis.com",
      previousResults: [],
    });

    expect(result.success).toBe(true);
    expect(result.output).toContain("MENTOR AGENT [offline-rules]");
    expect(result.output).toContain(
      "gcloud services enable run.googleapis.com --project=byoa-agent-blr",
    );
    expect(result.suggestedNext).toBe("deployer");
  });

  it("MentorAgent grounds responses in Developer Knowledge when configured", async () => {
    const fetchFn = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(
        JSON.stringify({
          results: [
            {
              parent: "documents/docs.cloud.google.com/run/docs/reference/iam/roles",
              content: "Grant roles/run.builder to the build service account.",
            },
          ],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );

    const agent = new MentorAgent({
      accessToken: "fake-token",
      projectId: "byoa-agent-blr",
      fetchFn,
    });
    const result = await agent.execute({
      cwd: "/tmp/demo",
      request: "PERMISSION_DENIED on Cloud Run source build",
      previousResults: [],
    });

    expect(result.success).toBe(true);
    expect(result.output).toContain("MENTOR AGENT [developer-knowledge]");
    expect(result.output).toContain("documents/docs.cloud.google.com/run/docs/reference/iam/roles");
    expect(result.output).toContain("roles/run.builder");
  });
});

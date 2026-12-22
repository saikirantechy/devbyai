import { describe, expect, it } from "vitest";
import {
  DebugAgent,
  generateDebugSteps,
  generateFixSuggestions,
  parseErrors,
} from "../built-in/debugger.js";

describe("Google Cloud & workshop error triage", () => {
  it("parses SERVICE_DISABLED and extracts API enable command", () => {
    const raw =
      "Developer Knowledge API has not been used in project byoa-agent-blr before or it is disabled. developerknowledge.googleapis.com SERVICE_DISABLED";
    const errors = parseErrors(raw);

    expect(errors).toHaveLength(1);
    expect(errors[0].category).toBe("cloud");
    expect(errors[0].code).toBe("SERVICE_DISABLED");

    const suggestions = generateFixSuggestions(errors);
    expect(suggestions[0].command).toBe(
      "gcloud services enable developerknowledge.googleapis.com --project=byoa-agent-blr",
    );
    expect(suggestions[0].safeToAutoApply).toBe(false);
  });

  it("parses UNAUTHENTICATED, PERMISSION_DENIED, RESOURCE_EXHAUSTED, and PROJECT_NOT_SET", () => {
    const samples: Array<[string, string]> = [
      ["ERROR: UNAUTHENTICATED: invalid authentication credentials", "UNAUTHENTICATED"],
      ["PERMISSION_DENIED: The caller does not have permission", "PERMISSION_DENIED"],
      ["HTTP 429 RESOURCE_EXHAUSTED: quota exceeded", "RESOURCE_EXHAUSTED"],
      ["ERROR: no project ID specified and core/project is unset", "PROJECT_NOT_SET"],
    ];

    for (const [line, expectedCode] of samples) {
      const errors = parseErrors(line);
      expect(errors).toHaveLength(1);
      expect(errors[0].category).toBe("cloud");
      expect(errors[0].code).toBe(expectedCode);
    }
  });

  it("parses EPERM permission errors", () => {
    const errors = parseErrors("EPERM: operation not permitted, mkdir '/tmp/test'");
    expect(errors).toHaveLength(1);
    expect(errors[0].category).toBe("permission");
    expect(errors[0].code).toBe("EPERM");
  });

  it("generates cloud debug steps referencing devbyai doctor --cloud", () => {
    const errors = parseErrors("PERMISSION_DENIED: caller does not have permission");
    const steps = generateDebugSteps(errors);
    expect(steps.some((step) => step.includes("devbyai doctor --cloud"))).toBe(true);
  });

  it("handles cloud errors inside DebugAgent.execute", async () => {
    const agent = new DebugAgent();
    const result = await agent.execute({
      cwd: "/test/project",
      request: "SERVICE_DISABLED on project byoa-agent-blr for run.googleapis.com",
      previousResults: [],
    });

    expect(result.success).toBe(true);
    expect(result.output).toContain("CLOUD");
    expect(result.output).toContain(
      "gcloud services enable run.googleapis.com --project=byoa-agent-blr",
    );
  });
});

import { mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { getDefaultConfig } from "@devbyai/config";
import type {
  GenerateOptions,
  ModelMessage,
  ModelProvider,
  ModelResponse,
  ModelStreamChunk,
} from "@devbyai/models";
import { createDefaultToolRegistry } from "@devbyai/tools";
import { describe, expect, it } from "vitest";
import { Orchestrator } from "../orchestrator.js";

class FixtureProvider implements ModelProvider {
  readonly id: string;
  readonly name = "Fixture Provider";

  constructor(
    private readonly builderResponse = pageResponse,
    id = "fixture",
  ) {
    this.id = id;
  }

  async initialize(): Promise<void> {}

  async listModels(): Promise<string[]> {
    return ["fixture-model"];
  }

  getModel(): string {
    return "fixture-model";
  }

  isConfigured(): boolean {
    return true;
  }

  async generate(messages: ModelMessage[], _options?: GenerateOptions): Promise<ModelResponse> {
    const systemPrompt = messages.find((message) => message.role === "system")?.content ?? "";
    let content = "Review complete: no actionable issues found.";
    if (systemPrompt.includes("Explorer")) content = "Workspace findings.";
    if (systemPrompt.includes("Planner")) content = "1. Build the requested page.";
    if (systemPrompt.includes("Builder")) content = this.builderResponse;

    return { content, model: this.getModel(), provider: this.id };
  }

  async *stream(): AsyncIterable<ModelStreamChunk> {
    yield { done: true };
  }
}

const pageResponse = JSON.stringify({
  summary: "Created the requested webpage.",
  files: [
    {
      path: "index.html",
      content: '<!doctype html><html lang="en"><title>N</title><body><h1>N</h1></body></html>',
    },
  ],
});

describe("Orchestrator", () => {
  it("runs real agents and writes the generated webpage in the workspace", async () => {
    const cwd = await mkdtemp(path.join(os.tmpdir(), "devbyai-orchestrator-"));
    try {
      const config = getDefaultConfig();
      const orchestrator = new Orchestrator({
        config,
        provider: new FixtureProvider(),
        tools: createDefaultToolRegistry(),
        cwd,
        approveWrite: async (files) => files.some((file) => file.path === "index.html"),
      });

      const result = await orchestrator.execute("Create a simple web page for N");

      expect(result.success, result.phases.map((phase) => phase.output).join("\n")).toBe(false);
      expect(result.phases.map((phase) => phase.phase)).toEqual([
        "explore",
        "plan",
        "build",
        "review",
        "test",
        "ship",
      ]);
      expect(result.phases.find((phase) => phase.phase === "build")?.filesChanged).toEqual([
        "index.html",
      ]);
      const html = await readFile(path.join(cwd, "index.html"), "utf-8");
      expect(html).toContain("<h1>N</h1>");
      const testPhase = result.phases.find((phase) => phase.phase === "test");
      expect(testPhase?.status).toBe("skipped");
      expect(testPhase?.success).toBe(false);
      expect(testPhase?.output).toContain("No test runner was executed");
      expect(result.phases.find((phase) => phase.phase === "ship")?.output).toContain(
        "validation is incomplete",
      );
    } finally {
      await rm(cwd, { recursive: true, force: true });
    }
  });

  it("requires explicit approval even when the request says create", async () => {
    const cwd = await mkdtemp(path.join(os.tmpdir(), "devbyai-orchestrator-"));
    try {
      let proposedFiles: Array<{ path: string; content: string }> = [];
      const orchestrator = new Orchestrator({
        config: getDefaultConfig(),
        provider: new FixtureProvider(),
        tools: createDefaultToolRegistry(),
        cwd,
        approveWrite: async (files) => {
          proposedFiles = files;
          return false;
        },
      });
      const result = await orchestrator.execute("Create a simple web page");

      expect(result.success).toBe(false);
      expect(proposedFiles).toEqual([
        expect.objectContaining({ path: "index.html", content: expect.stringContaining("<h1>N</h1>") }),
      ]);
      expect(result.phases[result.phases.length - 1]?.output).toContain(
        "File writes require explicit approval",
      );
      expect(await readdir(cwd)).toEqual([]);
    } finally {
      await rm(cwd, { recursive: true, force: true });
    }
  });

  it("denies writes when no approval handler is configured", async () => {
    const cwd = await mkdtemp(path.join(os.tmpdir(), "devbyai-orchestrator-"));
    try {
      const orchestrator = new Orchestrator({
        config: getDefaultConfig(),
        provider: new FixtureProvider(),
        tools: createDefaultToolRegistry(),
        cwd,
      });
      const result = await orchestrator.execute("Create a simple web page");

      expect(result.success).toBe(false);
      expect(result.phases[result.phases.length - 1]?.output).toContain(
        "File writes require explicit approval",
      );
      expect(await readdir(cwd)).toEqual([]);
    } finally {
      await rm(cwd, { recursive: true, force: true });
    }
  });

  it("stops when generated file paths escape the workspace", async () => {
    const cwd = await mkdtemp(path.join(os.tmpdir(), "devbyai-orchestrator-"));
    const provider = new FixtureProvider(
      JSON.stringify({
        summary: "Attempted unsafe path.",
        files: [{ path: "../outside.html", content: "unsafe" }],
      }),
    );
    try {
      const orchestrator = new Orchestrator({
        config: getDefaultConfig(),
        provider,
        tools: createDefaultToolRegistry(),
        cwd,
      });
      const result = await orchestrator.execute("Create a simple web page");

      expect(result.success).toBe(false);
      expect(result.phases.map((phase) => phase.phase)).toEqual(["explore", "plan", "build"]);
      expect(result.phases[result.phases.length - 1]?.output).toContain("invalid segment");
      expect(await readdir(cwd)).toEqual([]);
    } finally {
      await rm(cwd, { recursive: true, force: true });
    }
  });

  it("fails safely when the Builder response is not a valid file plan", async () => {
    const cwd = await mkdtemp(path.join(os.tmpdir(), "devbyai-orchestrator-"));
    try {
      const orchestrator = new Orchestrator({
        config: getDefaultConfig(),
        provider: new FixtureProvider("not JSON"),
        tools: createDefaultToolRegistry(),
        cwd,
      });
      const result = await orchestrator.execute("Create a simple web page");

      expect(result.success).toBe(false);
      expect(result.phases[result.phases.length - 1]?.output).toContain(
        "did not contain a JSON file plan",
      );
      expect(await readdir(cwd)).toEqual([]);
    } finally {
      await rm(cwd, { recursive: true, force: true });
    }
  });

  it("honors denied file-write permission even for explicit create requests", async () => {
    const cwd = await mkdtemp(path.join(os.tmpdir(), "devbyai-orchestrator-"));
    try {
      const config = getDefaultConfig();
      config.permissions = { ...config.permissions, write: "deny" };
      const orchestrator = new Orchestrator({
        config,
        provider: new FixtureProvider(),
        tools: createDefaultToolRegistry(),
        cwd,
      });
      const result = await orchestrator.execute("Create a simple web page");

      expect(result.success).toBe(false);
      expect(result.phases[result.phases.length - 1]?.output).toContain("permissions.write: deny");
      expect(await readdir(cwd)).toEqual([]);
    } finally {
      await rm(cwd, { recursive: true, force: true });
    }
  });

  it("does not claim mock-provider work succeeded", async () => {
    const cwd = await mkdtemp(path.join(os.tmpdir(), "devbyai-orchestrator-"));
    try {
      const config = getDefaultConfig();
      const result = await new Orchestrator({
        config,
        provider: new FixtureProvider(pageResponse, "mock"),
        tools: createDefaultToolRegistry(),
        cwd,
      }).execute("Create a simple web page");

      expect(result.success).toBe(false);
      expect(result.phases[0]?.output).toContain("MockProvider cannot perform real tasks");
      expect(await readdir(cwd)).toEqual([]);
    } finally {
      await rm(cwd, { recursive: true, force: true });
    }
  });

  it("runs discovered validation commands only after explicit approval", async () => {
    const cwd = await mkdtemp(path.join(os.tmpdir(), "devbyai-orchestrator-"));
    try {
      await writeFile(path.join(cwd, "package.json"), JSON.stringify({ scripts: { test: "echo pass" } }));
      const tools = createDefaultToolRegistry();
      const commands: string[] = [];
      tools.register({
        name: "run_command",
        description: "Fixture command runner",
        permissions: ["execute"],
        inputSchema: {},
        async execute(input) {
          commands.push(String(input.command));
          return { success: true, output: "fixture tests passed" };
        },
      });
      const result = await new Orchestrator({
        config: getDefaultConfig(),
        provider: new FixtureProvider(),
        tools,
        cwd,
        approveWrite: async () => true,
        approveCommand: async ({ command }) => command === "npm run test --if-present",
      }).execute("Create a simple web page");

      expect(result.success).toBe(true);
      expect(commands).toEqual(["npm run test --if-present"]);
      expect(result.phases.find((phase) => phase.phase === "test")?.status).toBe("passed");
    } finally {
      await rm(cwd, { recursive: true, force: true });
    }
  });

  it("does not execute validation commands when approval is denied", async () => {
    const cwd = await mkdtemp(path.join(os.tmpdir(), "devbyai-orchestrator-"));
    try {
      await writeFile(path.join(cwd, "package.json"), JSON.stringify({ scripts: { test: "echo pass" } }));
      const tools = createDefaultToolRegistry();
      let executions = 0;
      tools.register({
        name: "run_command",
        description: "Fixture command runner",
        permissions: ["execute"],
        inputSchema: {},
        async execute() {
          executions += 1;
          return { success: true, output: "should not run" };
        },
      });
      const result = await new Orchestrator({
        config: getDefaultConfig(),
        provider: new FixtureProvider(),
        tools,
        cwd,
        approveWrite: async () => true,
        approveCommand: async () => false,
      }).execute("Create a simple web page");

      expect(executions).toBe(0);
      expect(result.success).toBe(false);
      expect(result.phases.find((phase) => phase.phase === "test")?.status).toBe("skipped");
      expect(result.phases.find((phase) => phase.phase === "test")?.output).toContain("not approved");
    } finally {
      await rm(cwd, { recursive: true, force: true });
    }
  });

  it("rolls back earlier writes when a later file write fails", async () => {
    const cwd = await mkdtemp(path.join(os.tmpdir(), "devbyai-orchestrator-"));
    const provider = new FixtureProvider(JSON.stringify({
      summary: "Update two files.",
      files: [
        { path: "existing.txt", content: "updated" },
        { path: "new.txt", content: "new content" },
      ],
    }));
    try {
      await writeFile(path.join(cwd, "existing.txt"), "original");
      const tools = createDefaultToolRegistry();
      let writes = 0;
      tools.register({
        name: "write_file",
        description: "Fixture writer",
        permissions: ["write"],
        inputSchema: {},
        async execute(input) {
          writes += 1;
          if (writes === 2) return { success: false, output: "", error: "fixture write failure" };
          await writeFile(String(input.path), String(input.content));
          return { success: true, output: "written" };
        },
      });
      const result = await new Orchestrator({
        config: getDefaultConfig(),
        provider,
        tools,
        cwd,
        approveWrite: async () => true,
      }).execute("Update two files");

      expect(result.success).toBe(false);
      expect(await readFile(path.join(cwd, "existing.txt"), "utf-8")).toBe("original");
      await expect(readFile(path.join(cwd, "new.txt"), "utf-8")).rejects.toMatchObject({ code: "ENOENT" });
      expect(result.phases.find((phase) => phase.phase === "build")?.output).toContain("rolled back");
    } finally {
      await rm(cwd, { recursive: true, force: true });
    }
  });


  it("reports a failed validation command instead of marking the task complete", async () => {
    const cwd = await mkdtemp(path.join(os.tmpdir(), "devbyai-orchestrator-"));
    try {
      await writeFile(path.join(cwd, "package.json"), JSON.stringify({ scripts: { test: "exit 1" } }));
      const tools = createDefaultToolRegistry();
      tools.register({
        name: "run_command",
        description: "Fixture command runner",
        permissions: ["execute"],
        inputSchema: {},
        async execute() {
          return { success: false, output: "fixture test failure", error: "exit code 1" };
        },
      });
      const result = await new Orchestrator({
        config: getDefaultConfig(),
        provider: new FixtureProvider(),
        tools,
        cwd,
        approveWrite: async () => true,
        approveCommand: async () => true,
      }).execute("Create a simple web page");

      expect(result.success).toBe(false);
      expect(result.phases.find((phase) => phase.phase === "test")?.status).toBe("failed");
      expect(result.phases.find((phase) => phase.phase === "test")?.output).toContain("fixture test failure");
    } finally {
      await rm(cwd, { recursive: true, force: true });
    }
  });

});

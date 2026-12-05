import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { GenerateProjectTool } from "../index.js";

interface GeneratedPackage {
  type: string;
  bin?: Record<string, string>;
  dependencies: Record<string, string>;
}

describe("GenerateProjectTool", () => {
  let originalCwd: string;
  let tempDir: string;

  beforeEach(async () => {
    originalCwd = process.cwd();
    tempDir = await mkdtemp(join(tmpdir(), "devbyai-generate-"));
    process.chdir(tempDir);
  });

  afterEach(async () => {
    process.chdir(originalCwd);
    await rm(tempDir, { recursive: true, force: true });
  });

  it("rejects project names that could escape the working directory", async () => {
    const tool = new GenerateProjectTool();

    for (const projectName of ["../escape", "nested/project", "..", ".", "CON"]) {
      const result = await tool.execute({ template: "node-api", projectName });
      expect(result.success, projectName).toBe(false);
      expect(result.output, projectName).toContain("Invalid project name");
    }
  });

  it("rejects an unknown template", async () => {
    const tool = new GenerateProjectTool();
    const result = await tool.execute({ template: "unknown", projectName: "demo" });

    expect(result.success).toBe(false);
    expect(result.output).toContain("Unknown template");
  });

  it("generates a valid node-api project with interpolated values", async () => {
    const tool = new GenerateProjectTool();
    const result = await tool.execute({
      template: "node-api",
      projectName: "demo-app",
      options: { features: ["cors", "dotenv"] },
    });

    expect(result.success).toBe(true);

    const pkg = JSON.parse(
      await readFile(join(tempDir, "demo-app", "package.json"), "utf-8"),
    ) as GeneratedPackage;
    expect(pkg.type).toBe("module");
    expect(Object.keys(pkg.dependencies).sort()).toEqual(["cors", "dotenv", "express"]);

    const source = await readFile(join(tempDir, "demo-app", "index.js"), "utf-8");
    expect(source).toContain('"Welcome to demo-app"');
    expect(source).toContain("app.use(cors());");
    expect(source).toContain("dotenv.config();");
    expect(source).not.toContain("projectNm");
    expect(source).not.toContain("err: Error");
  });

  it("generates a cli project with a bin entry and valid parse call", async () => {
    const tool = new GenerateProjectTool();
    const result = await tool.execute({ template: "cli", projectName: "demo-cli" });

    expect(result.success).toBe(true);

    const pkg = JSON.parse(
      await readFile(join(tempDir, "demo-cli", "package.json"), "utf-8"),
    ) as GeneratedPackage;
    expect(pkg.bin).toEqual({ "demo-cli": "index.js" });
    expect(pkg.dependencies.commander).toBeTruthy();

    const source = await readFile(join(tempDir, "demo-cli", "index.js"), "utf-8");
    expect(source).toContain('"Hello from demo-cli!"');
    expect(source).toContain("program.parse(process.argv);");
    expect(source).not.toContain("projectNm");
  });
});

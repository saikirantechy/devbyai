import { describe, expect, it } from "vitest";
import {
  CommandRunnerTool,
  ListDirectoryTool,
  ReadFileTool,
  RunTestsTool,
  SearchFilesTool,
  createDefaultToolRegistry,
} from "../index.js";

describe("ToolRegistry", () => {
  it("registers and retrieves tools", () => {
    const registry = createDefaultToolRegistry();
    expect(registry.listNames()).toContain("read_file");
    expect(registry.listNames()).toContain("write_file");
    expect(registry.listNames()).toContain("list_directory");
    expect(registry.listNames()).toContain("search_files");
    expect(registry.listNames()).toContain("run_command");
  });

  it("returns all tools", () => {
    const registry = createDefaultToolRegistry();
    expect(registry.list().length).toBe(5);
  });

  it("returns undefined for unknown tool", () => {
    const registry = createDefaultToolRegistry();
    expect(registry.get("nonexistent")).toBeUndefined();
  });
});

describe("ReadFileTool", () => {
  it("has correct metadata", () => {
    const tool = new ReadFileTool();
    expect(tool.name).toBe("read_file");
    expect(tool.permissions).toContain("read");
  });

  it("reads existing file", async () => {
    const tool = new ReadFileTool();
    const result = await tool.execute({ path: "package.json" });
    expect(result.success).toBe(true);
    expect(result.output).toContain("devbyai");
  });

  it("fails on non-existent file", async () => {
    const tool = new ReadFileTool();
    const result = await tool.execute({ path: "/nonexistent/file.txt" });
    expect(result.success).toBe(false);
    expect(result.error).toBeDefined();
  });
});

describe("ListDirectoryTool", () => {
  it("has correct metadata", () => {
    const tool = new ListDirectoryTool();
    expect(tool.name).toBe("list_directory");
    expect(tool.permissions).toContain("read");
  });

  it("lists directory contents", async () => {
    const tool = new ListDirectoryTool();
    const result = await tool.execute({ path: "." });
    expect(result.success).toBe(true);
    expect(result.output).toContain("package.json");
    expect(result.output).toContain("README.md");
  });

  it("fails on non-existent directory", async () => {
    const tool = new ListDirectoryTool();
    const result = await tool.execute({ path: "/nonexistent/dir" });
    expect(result.success).toBe(false);
  });
});

describe("SearchFilesTool", () => {
  it("has correct metadata", () => {
    const tool = new SearchFilesTool();
    expect(tool.name).toBe("search_files");
    expect(tool.permissions).toContain("read");
  });

  it("finds matching content", async () => {
    const tool = new SearchFilesTool();
    const result = await tool.execute({ pattern: "devbyai" });
    expect(result.success).toBe(true);
    expect(result.output).toContain("package.json");
  });
});

describe("RunTestsTool", () => {
  it("passes the filter as an argument without interpreting shell syntax", async () => {
    const tool = new RunTestsTool();
    const filter = "; process.exit(1)";
    const result = await tool.execute({
      testCommand: `node -e 'process.stdout.write(process.argv[1])'`,
      filter,
    });

    expect(result.success).toBe(true);
    expect(result.output).toContain(filter);
  });

  it("does not start a command when its abort signal is already cancelled", async () => {
    const tool = new CommandRunnerTool();
    const controller = new AbortController();
    controller.abort();

    const result = await tool.execute({
      command: "node -e \"process.exit(9)\"",
      cwd: process.cwd(),
      signal: controller.signal,
    });

    expect(result.success).toBe(false);
    expect(result.exitCode).toBe(130);
    expect(result.output).toContain("cancelled before execution");
  });

});

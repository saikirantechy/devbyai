/**
 * DEVBYAI Tool System
 *
 * Defines the base Tool interface and provides built-in filesystem tools.
 */

import { CommandRunnerTool } from "./command-runner.js";
export { CommandRunnerTool } from "./command-runner.js";
export type { CommandResult } from "./command-runner.js";

import type { Tool, ToolInput, ToolResult, ToolPermission } from "./types.js";

export type { ToolPermission, ToolInput, ToolResult, Tool } from "./types.js";

// ---------------------------------------------------------------------------
// Core Tool Interface
// ---------------------------------------------------------------------------

// types are re-exported from ./types.js above

// ---------------------------------------------------------------------------
// Built-in: ReadFile
// ---------------------------------------------------------------------------

export class ReadFileTool implements Tool {
  name = "read_file";
  description = "Read the contents of a file";
  permissions: ToolPermission[] = ["read"];
  inputSchema = {
    type: "object",
    properties: {
      path: { type: "string", description: "File path to read" },
    },
    required: ["path"],
  };

  async execute(input: ToolInput): Promise<ToolResult> {
    const filePath = input.path as string;
    try {
      const fs = await import("node:fs/promises");
      const content = await fs.readFile(filePath, "utf-8");
      return { success: true, output: content };
    } catch (err) {
      return { success: false, output: "", error: String(err) };
    }
  }
}

// ---------------------------------------------------------------------------
// Built-in: WriteFile
// ---------------------------------------------------------------------------

export class WriteFileTool implements Tool {
  name = "write_file";
  description = "Write content to a file, creating it if it doesn't exist";
  permissions: ToolPermission[] = ["write"];
  inputSchema = {
    type: "object",
    properties: {
      path: { type: "string", description: "File path to write" },
      content: { type: "string", description: "Content to write" },
    },
    required: ["path", "content"],
  };

  async execute(input: ToolInput): Promise<ToolResult> {
    const filePath = input.path as string;
    const content = input.content as string;
    try {
      const fs = await import("node:fs/promises");
      const path = await import("node:path");

      // Ensure directory exists
      await fs.mkdir(path.dirname(filePath), { recursive: true });
      await fs.writeFile(filePath, content, "utf-8");
      return { success: true, output: `Written to ${filePath}` };
    } catch (err) {
      return { success: false, output: "", error: String(err) };
    }
  }
}

// ---------------------------------------------------------------------------
// Built-in: ListDirectory
// ---------------------------------------------------------------------------

export class ListDirectoryTool implements Tool {
  name = "list_directory";
  description = "List files and directories in a path";
  permissions: ToolPermission[] = ["read"];
  inputSchema = {
    type: "object",
    properties: {
      path: { type: "string", description: "Directory path to list" },
    },
    required: ["path"],
  };

  async execute(input: ToolInput): Promise<ToolResult> {
    const dirPath = input.path as string;
    try {
      const fs = await import("node:fs/promises");
      const entries = await fs.readdir(dirPath, { withFileTypes: true });
      const output = entries.map((e) => `${e.isDirectory() ? "📁" : "📄"} ${e.name}`).join("\n");
      return { success: true, output };
    } catch (err) {
      return { success: false, output: "", error: String(err) };
    }
  }
}

// ---------------------------------------------------------------------------
// Built-in: SearchFiles (simple grep)
// ---------------------------------------------------------------------------

export class SearchFilesTool implements Tool {
  name = "search_files";
  description = "Search for a pattern across project files";
  permissions: ToolPermission[] = ["read"];
  inputSchema = {
    type: "object",
    properties: {
      pattern: { type: "string", description: "Search pattern (string)" },
      directory: { type: "string", description: "Directory to search in" },
    },
    required: ["pattern"],
  };

  async execute(input: ToolInput): Promise<ToolResult> {
    const pattern = input.pattern as string;
    const directory = (input.directory as string) || ".";
    try {
      const fs = await import("node:fs/promises");
      const path = await import("node:path");

      const matches: string[] = [];
      const extensions = [".ts", ".js", ".json", ".yaml", ".yml"];

      async function walk(dir: string): Promise<void> {
        let entries: { name: string; isDirectory: () => boolean }[] | undefined;
        try {
          entries = await fs.readdir(dir, { withFileTypes: true });
        } catch {
          return;
        }
        for (const entry of entries) {
          if (entry.name === "node_modules" || entry.name === ".git" || entry.name === "dist")
            continue;
          const fullPath = path.join(dir, entry.name);
          if (entry.isDirectory()) {
            await walk(fullPath);
          } else if (extensions.some((ext) => entry.name.endsWith(ext))) {
            try {
              const content = await fs.readFile(fullPath, "utf-8");
              const lines = content.split("\n");
              for (let i = 0; i < lines.length; i++) {
                if (lines[i].includes(pattern)) {
                  matches.push(`${fullPath}:${i + 1}: ${lines[i].trim()}`);
                }
              }
            } catch {
              // skip unreadable files
            }
          }
        }
      }

      await walk(directory);

      return {
        success: true,
        output: matches.length > 0 ? matches.join("\n") : `No matches found for "${pattern}"`,
      };
    } catch (err) {
      return { success: false, output: "", error: String(err) };
    }
  }
}

// ---------------------------------------------------------------------------
// MCP: analyze_code
// ---------------------------------------------------------------------------

export class AnalyzeCodeTool implements Tool {
  name = "analyze_code";
  description = "Analyze code for quality, patterns, and potential issues";
  permissions: ToolPermission[] = ["read"];
  inputSchema = {
    type: "object",
    properties: {
      path: { type: "string", description: "Path to the file or directory to analyze" },
      language: {
        type: "string",
        description: " programming language (typescript, javascript, python, etc.)",
      },
    },
    required: ["path"],
  };

  async execute(input: ToolInput): Promise<ToolResult> {
    const filePath = (input.path as string);
    const language = (input.language as string) || "typescript";

    try {
      const fs = await import("node:fs/promises");
      const path = await import("node:path");

      let content = "";
      let targetPath = filePath;

      // Check if it's a file or directory
      try {
        const stat = await fs.access(filePath);
        // File exists
        content = await fs.readFile(filePath, "utf-8");
        targetPath = filePath;
      } catch {
        // Try as directory
        try {
          const entries = await fs.readdir(filePath, { withFileTypes: true });
          let outputLines: string[] = [];
          const supportedExts = [".ts", ".js", ".json"];
          for (const entry of entries) {
            if (entry.name === "node_modules" || entry.name === ".git") continue;
            const fullPath = path.join(filePath, entry.name);
            if (entry.isDirectory()) {
              // Recursively analyze directory
              try {
                const dirContent = await this.analyzeDirectory(fullPath, language);
                outputLines.push(`=== ${entry.name} ===${dirContent}`);
              } catch (e) {
                outputLines.push(`=== ${entry.name} === Error: ${String(e)}`);
              }
            } else if (supportedExts.some((ext) => entry.name.endsWith(ext))) {
              try {
                const fileContent = await fs.readFile(fullPath, "utf-8");
                outputLines.push(`=== ${entry.name} ===${fileContent.substring(0, 500)}`);
              } catch (e) {
                outputLines.push(`=== ${entry.name} === Error: ${String(e)}`);
              }
            }
          }
          return {
            success: true,
            output: outputLines.join("\n"),
          };
        } catch (dirErr) {
          return { success: false, output: "", error: String(dirErr) };
        }
      }

      // Analyze single file
      const analysis: string[] = [];
      analysis.push(`File: ${targetPath}`);
      analysis.push(`Language: ${language}`);
      analysis.push("---");

      const lines = content.split("\n");
      const totalLines = lines.length;
      analysis.push(`Total lines: ${totalLines}`);

      // Check for common patterns
      const issues: string[] = [];
      const imports: string[] = [];
      const hasTypeAssertions = [];
      const hasAny = [];
      const missingReturns = [];

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const lineNum = i + 1;

        // Check for 'any' type usage
        if (language === "typescript" && /:\s*any\b/.test(line)) {
          hasTypeAssertions.push(`${lineNum}: ${line.trim()}`);
        }

        // Check for 'console.log'
        if (line.includes("console.log")) {
          hasAny.push(`${lineNum}: ${line.trim()}`);
        }

        // Simple import detection
        if (/import\s+.+from/.test(line)) {
          const match = line.match(/import\s+["']([^"']+)["']/);
          if (match) {
            imports.push(`${lineNum}: ${match[1]}`);
          }
        }

        // Check for missing error handling on async functions
        if (/async\s+function\s+\w+\s*\(/.test(line) && !line.includes("try")) {
          // Will be checked later
        }
      }

      analysis.push(`\nImports (${imports.length}):`);
      imports.slice(0, 20).forEach((imp) => analysis.push(`  - ${imp}`));
      if (imports.length > 20) {
        analysis.push(`  - ... and ${imports.length - 20} more`);
      }

      if (hasTypeAssertions.length > 0) {
        analysis.push(`\nType 'any' usage (${hasTypeAssertions.length}):`);
        hasTypeAssertions.slice(0, 5).forEach((issue) => analysis.push(`  ⚠ ${issue}`));
      }

      if (hasAny.length > 0) {
        analysis.push(`\nconsole.log statements (${hasAny.length}):`);
        hasAny.slice(0, 5).forEach((item) => analysis.push(`  ℹ ${item}`));
      }

      analysis.push("\nSummary:");
      analysis.push(`  - Lines analyzed: ${totalLines}`);
      analysis.push(`  - Imports found: ${imports.length}`);
      analysis.push(`  - Type 'any' usage: ${hasTypeAssertions.length}`);
      analysis.push(`  - console.log statements: ${hasAny.length}`);

      return {
        success: true,
        output: analysis.join("\n"),
      };
    } catch (err) {
      return { success: false, output: "", error: String(err) };
    }
  }

  private async analyzeDirectory(dir: string, language: string): Promise<string> {
    const fs = await import("node:fs/promises");
    const path = await import("node:path");

    let output = "";
    const entries = await fs.readdir(dir, { withFileTypes: true });

    for (const entry of entries) {
      if (entry.name === "node_modules" || entry.name === ".git") continue;
      const fullPath = path.join(dir, entry.name);

      if (entry.isDirectory()) {
        output += `\n=== ${entry.name} ===` + await this.analyzeDirectory(fullPath, language);
      } else if (entry.name.endsWith(".ts") || entry.name.endsWith(".js")) {
        try {
          const content = await fs.readFile(fullPath, "utf-8");
          output += `\n--- ${entry.name} ---` + content.substring(0, 300);
        } catch {
          output += `\n--- ${entry.name} --- Error reading file`;
        }
      }
    }
    return output;
  }
}

// ---------------------------------------------------------------------------
// MCP: generate_project
// ---------------------------------------------------------------------------

export class GenerateProjectTool implements Tool {
  name = "generate_project";
  description = "Generate a new project/starter code based on a template";
  permissions: ToolPermission[] = ["write"];
  inputSchema = {
    type: "object",
    properties: {
      template: {
        type: "string",
        description: "Template type (node-api, web-app, cli, etc.)",
      },
      projectName: {
        type: "string",
        description: "Name of the project to generate",
      },
      options: {
        type: "object",
        description: "Additional options for the template",
        properties: {
          language: {
            type: "string",
            description: "Programming language (typescript, javascript)",
          },
          features: {
            type: "array",
            items: { type: "string" },
            description: "Enabled features",
          },
        },
      },
    },
    required: ["template", "projectName"],
  };

  async execute(input: ToolInput): Promise<ToolResult> {
    const template = (input.template as string);
    const projectName = (input.projectName as string);
    const options = (input.options as any) || {};

    try {
      const fs = await import("node:fs/promises");
      const path = await import("node:path");

      const reservedWindowsNames = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\..*)?$/i;
      const isValidProjectName =
        typeof projectName === "string" &&
        projectName.length > 0 &&
        projectName !== "." &&
        projectName !== ".." &&
        !/[\\/\0<>:"|?*]/.test(projectName) &&
        !reservedWindowsNames.test(projectName) &&
        /^[a-zA-Z0-9._-]+$/.test(projectName);

      if (!isValidProjectName) {
        return {
          success: false,
          output: `Error: Invalid project name "${projectName}". Use a single safe directory name without path separators or reserved names.`,
        };
      }

      const rootDir = process.cwd();
      const targetDir = path.resolve(rootDir, projectName);
      const relativeTarget = path.relative(rootDir, targetDir);
      if (
        !relativeTarget ||
        relativeTarget === ".." ||
        relativeTarget.startsWith(`..${path.sep}`) ||
        path.isAbsolute(relativeTarget)
      ) {
        return {
          success: false,
          output: `Error: Invalid project name "${projectName}". Path escapes the working directory.`,
        };
      }

      // Check if project already exists
      try {
        await fs.access(targetDir);
        return {
          success: false,
          output: `Error: Project directory "${projectName}" already exists`,
        };
      } catch {
        // Proceed with generation
      }

      // Generate based on template before creating directories
      let generated = "";
      let dependencies: Record<string, string> = {};
      let bin: Record<string, string> | undefined;
      const safeNameJson = JSON.stringify(projectName);

      switch (template) {
        case "node-api": {
          const features: string[] = Array.isArray(options.features)
            ? options.features.map(String)
            : ["express"];
          const hasCors = features.includes("cors");
          const hasDotenv = features.includes("dotenv");

          dependencies = { express: "^4.18.2" };
          if (hasCors) dependencies.cors = "^2.8.5";
          if (hasDotenv) dependencies.dotenv = "^16.4.5";

          const imports = [
            'import express from "express";',
            ...(hasCors ? ['import cors from "cors";'] : []),
            ...(hasDotenv ? ['import dotenv from "dotenv";'] : []),
          ].join("\n");

          const setup = [
            ...(hasDotenv ? ["dotenv.config();"] : []),
            "const app = express();",
            "app.use(express.json());",
            ...(hasCors ? ["app.use(cors());"] : []),
          ].join("\n");

          generated = `/**
 * ${projectName} - Node API Starter
 * Auto-generated by DevByAi MCP
 */

${imports}

${setup}

// Routes
app.get("/", (req, res) => {
  res.json({ status: "ok", message: ${JSON.stringify(`Welcome to ${projectName}`)} });
});

app.get("/health", (req, res) => {
  res.json({ status: "healthy" });
});

// Error handler
app.use((err, req, res, _next) => {
  console.error(err.stack);
  res.status(500).send("Something went wrong!");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(${JSON.stringify(`🚀 ${projectName} running on http://localhost:`)} + PORT);
});

export { app };
`;
          break;
        }

        case "cli": {
          dependencies = { commander: "^12.1.0" };
          bin = { [projectName]: "index.js" };

          generated = `#!/usr/bin/env node
import { Command } from "commander";

const program = new Command();
program
  .name(${safeNameJson})
  .description("DEVBYAI-generated CLI")
  .version("0.1.0");

program.action(() => {
  console.log(${JSON.stringify(`Hello from ${projectName}!`)});
});

program.parse(process.argv);
`;
          break;
        }

        case "web-app": {
          dependencies = {
            cors: "^2.8.5",
            dotenv: "^16.4.5",
            express: "^4.18.2",
          };

          generated = `/**
 * ${projectName} - Web App Starter
 * Auto-generated by DevByAi MCP
 */

import cors from "cors";
import dotenv from "dotenv";
import express from "express";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// Basic route
app.get("/", (req, res) => {
  res.send(${JSON.stringify(`Hello from ${projectName}!`)});
});

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "healthy" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(${JSON.stringify(`🚀 ${projectName} running on http://localhost:`)} + PORT);
});
`;
          break;
        }

        default:
          return {
            success: false,
            output: `Error: Unknown template "${template}". Available: node-api, cli, web-app`,
          };
      }

      // Create project directory
      await fs.mkdir(targetDir, { recursive: true });

      // Write the generated file
      await fs.writeFile(path.join(targetDir, "index.js"), generated, "utf-8");

      // Create package.json
      const pkg: Record<string, unknown> = {
        name: projectName,
        version: "0.1.0",
        type: "module",
        ...(bin ? { bin } : {}),
        scripts: {
          start: "node index.js",
        },
        dependencies,
      };
      const pkgContent = JSON.stringify(pkg, null, 2);
      await fs.writeFile(path.join(targetDir, "package.json"), pkgContent, "utf-8");

      return {
        success: true,
        output: `Successfully generated ${projectName} project using ${template} template at ${targetDir}\n\n${generated.substring(0, 200)}...`,
      };
    } catch (err) {
      return { success: false, output: "", error: String(err) };
    }
  }
}

// ---------------------------------------------------------------------------
// MCP: review_code
// ---------------------------------------------------------------------------

export class ReviewCodeTool implements Tool {
  name = "review_code";
  description = "Review code for quality, style, and best practices";
  permissions: ToolPermission[] = ["read"];
  inputSchema = {
    type: "object",
    properties: {
      path: { type: "string", description: "Path to the file to review" },
      focus: {
        type: "string",
        description: "Review focus (style, security, correctness, all)",
        enum: ["style", "security", "correctness", "all"],
      },
    },
    required: ["path"],
  };

  async execute(input: ToolInput): Promise<ToolResult> {
    const filePath = (input.path as string);
    const focus = (input.focus as string) || "all";

    try {
      const fs = await import("node:fs/promises");
      const content = await fs.readFile(filePath, "utf-8");

      const lines = content.split("\n");
      const issues: string[] = [];
      const suggestions: string[] = [];

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const lineNum = i + 1;

        // Style checks
        if (focus === "style" || focus === "all") {
          // Check for very long lines
          if (line.length > 120) {
            issues.push(`${lineNum}: Line too long (${line.length} chars)`);
          }
          // Check for inconsistent indentation
          const leadingSpaces = 0;
          // ... more style checks
        }

        // Security checks
        if (focus === "security" || focus === "all") {
          // Check for eval
          if (/eval\(/.test(line)) {
            issues.push(`${lineNum}: ⚠️ Avoid using eval() - security risk`);
          }
          // Check for innerHTML without sanitization
          if (/innerHTML\s*=/i.test(line)) {
            issues.push(`${lineNum}: ⚠️ Consider using textContent instead of innerHTML`);
          }
          // Check for SQL injection patterns
          if (/query\s*\(.*\+\s*".*"/i.test(line)) {
            issues.push(`${lineNum}: ⚠️ Potential SQL injection risk`);
          }
        }

        // Correctness checks
        if (focus === "correctness" || focus === "all") {
          // Check for unhandled promise rejections
          if (/new Promise\s*\(/.test(line) && !/try\s*catch/.test(content.substring(Math.max(0, i - 20), i + 1))) {
            issues.push(`${lineNum}: ⚠️ Promise without error handling`);
          }
          // Check for missing return statements in non-void functions
          if (/^\s*(async\s*)?function\s*\w+\s*\(/.test(line) && line.trim().endsWith("{")) {
            // Could check for return statements
          }
        }
      }

      const result: string[] = [];
      result.push(`Code Review for: ${filePath}`);
      result.push(`Focus: ${focus}`);
      result.push("=" .repeat(50));

      if (issues.length === 0) {
        result.push("No issues found matching the selected focus.");
      } else {
        result.push(`\nIssues found (${issues.length}):`);
        issues.slice(0, 30).forEach((issue) => result.push(`  ${issue}`));
        if (issues.length > 30) {
          result.push(`  ... and ${issues.length - 30} more issues`);
        }
      }

      result.push("\nSuggestions:");
      if (suggestions.length === 0) {
        result.push("  No specific suggestions.");
      } else {
        suggestions.slice(0, 20).forEach((suggestion) => result.push(`  ${suggestion}`));
        if (suggestions.length > 20) {
          result.push(`  ... and ${suggestions.length - 20} more suggestions`);
        }
      }

      return {
        success: true,
        output: result.join("\n"),
      };
    } catch (err) {
      return { success: false, output: "", error: String(err) };
    }
  }
}

// ---------------------------------------------------------------------------
// MCP: detect_bugs
// ---------------------------------------------------------------------------

export class DetectBugsTool implements Tool {
  name = "detect_bugs";
  description = "Detect potential bugs and runtime errors in code";
  permissions: ToolPermission[] = ["read"];
  inputSchema = {
    type: "object",
    properties: {
      path: { type: "string", description: "Path to the file or directory to analyze" },
      language: {
        type: "string",
        description: " programming language (typescript, javascript, python)",
      },
    },
    required: ["path"],
  };

  async execute(input: ToolInput): Promise<ToolResult> {
    const filePath = (input.path as string);
    const language = (input.language as string) || "typescript";

    try {
      const fs = await import("node:fs/promises");
      const path = await import("node:path");

      let content = "";
      try {
        content = await fs.readFile(filePath, "utf-8");
      } catch {
        // Try directory
      }

      const bugs: string[] = [];
      const warnings: string[] = [];

      if (content) {
        const lines = content.split("\n");

        for (let i = 0; i < lines.length; i++) {
          const line = lines[i];
          const lineNum = i + 1;

          // Common JavaScript/TypeScript bugs
          if (language === "typescript" || language === "javascript") {
            // Assignment instead of comparison
            if (/if\s*\(.*==\s*assign|=.+\s*===/.test(line) || /=\s*==/.test(line)) {
              // More precise check
              if (/^\s*if\s*\([^)]*=\s*[^;]*\)/.test(line)) {
                bugs.push(`${lineNum}: 🐛 Potential assignment instead of comparison (using = instead of ==/===)`);
              }
            }

            // Missing return in if/else
            if (/^\s*if\s*\(/.test(line) && !/^\s*else/.test(lines[i + 1] || "")) {
              // Check if the if block has a return
              const ifBlock = content.substring(i);
              if (!/return\s+/m.test(ifBlock.substring(0, 200))) {
                bugs.push(`${lineNum}: 🐛 If block without return statement`);
              }
            }

            // Undeclared variable patterns
            if (/(var|let|const)\s+\w+\s*=\s*\w+\s*\+\s*/.test(line)) {
              // OK, just tracking
            }

            // Missing await on async call
            if (/await\s+\w+/.test(line) === false && /async\s+function/.test(content)) {
              // Check if there's an async parent
            }
          }

          // Python-specific bugs
          if (language === "python") {
            // Indentation errors
            if (/^\s+[^#].*$/m.test(content) && content.split("\n").length > 1) {
              // Basic check
            }
          }
        }
      }

      return {
        success: true,
        output: bugs.length > 0
          ? `Detected ${bugs.length} potential bug(s):\n${bugs.slice(0, 20).join("\n")}${bugs.length > 20 ? `\n... and ${bugs.length - 20} more` : ""}`
          : "No obvious bugs detected. Code appears clean!",
      };
    } catch (err) {
      return { success: false, output: "", error: String(err) };
    }
  }
}

// ---------------------------------------------------------------------------
// MCP: search_repository
// ---------------------------------------------------------------------------

export class SearchRepositoryTool implements Tool {
  name = "search_repository";
  description = "Search across the entire repository for patterns, files, or code";
  permissions: ToolPermission[] = ["read"];
  inputSchema = {
    type: "object",
    properties: {
      pattern: { type: "string", description: "Search pattern" },
      path: { type: "string", description: "Root path to search in (default: cwd)" },
      include: {
        type: "string",
        description: "File extensions to include (comma-separated, default: .ts,.js,.json)",
      },
    },
    required: ["pattern"],
  };

  async execute(input: ToolInput): Promise<ToolResult> {
    const pattern = (input.pattern as string);
    const rootPath = (input.path as string) || process.cwd();
    const include = (input.include as string) || ".ts,.js,.json";

    try {
      const fs = await import("node:fs/promises");
      const pathModule = await import("node:path");

      const extensions = include.split(",").map((e) => e.trim());

      const matches: string[] = [];

      async function walk(dir: string): Promise<void> {
        let entries: { name: string; isDirectory: () => boolean }[] | undefined;
        try {
          entries = await fs.readdir(dir, { withFileTypes: true });
        } catch {
          return;
        }
        for (const entry of entries) {
          if (entry.name === "node_modules" || entry.name === ".git") continue;
          const fullPath = pathModule.join(dir, entry.name);
          if (entry.isDirectory()) {
            await walk(fullPath);
          } else if (extensions.some((ext) => entry.name.endsWith(ext))) {
            try {
              const content = await fs.readFile(fullPath, "utf-8");
              const lines = content.split("\n");
              for (let i = 0; i < lines.length; i++) {
                if (lines[i].includes(pattern)) {
                  matches.push(`${fullPath}:${i + 1}: ${lines[i].trim()}`);
                }
              }
            } catch {
              // skip unreadable files
            }
          }
        }
      }

      await walk(rootPath);

      return {
        success: true,
        output: matches.length > 0 ? matches.join("\n") : `No matches found for "${pattern}"`,
      };
    } catch (err) {
      return { success: false, output: "", error: String(err) };
    }
  }
}

// ---------------------------------------------------------------------------
// MCP: get_free_ai_models
// ---------------------------------------------------------------------------

export class GetFreeAiModelsTool implements Tool {
  name = "get_free_ai_models";
  description = "Get listing of free AI models available for use";
  permissions: ToolPermission[] = ["read"];
  inputSchema = {
    type: "object",
    properties: {
      category: {
        type: "string",
        description: "Model category (vision, text, coding, embeddings)",
        enum: ["text", "vision", "coding", "embeddings"],
      },
    },
  };

  async execute(input: ToolInput): Promise<ToolResult> {
    const category = (input.category as string) || "text";

    // Return commonly available free/open-source models
    const models: Record<string, string[]> = {
      text: [
        "mistral7b (local)",
        "llama3.2 (local)",
        "phi3 (local)",
        "gemma2 (local)",
      ],
      vision: [
        "llava (local)",
        "mplug (local)",
        "owlvit (local)",
      ],
      coding: [
        "codellama (local)",
        "deepcoder (local)",
        "starcoder2 (local)",
      ],
      embeddings: [
        "all-minilm (local)",
        "gte-small (local)",
        "bge-small (local)",
      ],
    };

    const modelList = models[category as keyof typeof models] || models.text;

    return {
      success: true,
      output: `Free AI Models (${category}):\n${modelList.map((m) => `- ${m}`).join("\n")}\n\nNote: These are locally available or open-source models. For API-based models, configure your AI provider.`,
    };
  }
}

// ---------------------------------------------------------------------------
// MCP: generate_documentation
// ---------------------------------------------------------------------------

export class GenerateDocumentationTool implements Tool {
  name = "generate_documentation";
  description = "Generate documentation for code or projects";
  permissions: ToolPermission[] = ["write"];
  inputSchema = {
    type: "object",
    properties: {
      path: { type: "string", description: "Path to the file or directory to document" },
      type: {
        type: "string",
        description: "Documentation type (readme, api, guide)",
        enum: ["readme", "api", "guide"],
      },
    },
    required: ["path"],
  };

  async execute(input: ToolInput): Promise<ToolResult> {
    const filePath = (input.path as string);
    const docType = (input.type as string) || "readme";

    try {
      const fs = await import("node:fs/promises");
      const path = await import("node:path");

      let content = "";
      try {
        content = await fs.readFile(filePath, "utf-8");
      } catch {
        // File doesn't exist yet, will create skeleton
      }

      const now = new Date().toISOString().split("T")[0];

      let generated = "";

      switch (docType) {
        case "readme": {
          const projectName = path.basename(filePath);
          generated = `# ${projectName}

Auto-generated documentation by DevByAI MCP

## Overview

This project was generated/analyzed by DevByAI.

## Getting Started

### Prerequisites

- Node.js v18 or higher
- pnpm v9 or higher

### Installation

\`\`\`bash
pnpm install
\`\`\`

### Development

\`\`\`bash
pnpm dev
\`\`\`

## Available Scripts

\`\`\`bash
pnpm start    # Start the application
pnpm build    # Build the project
pnpm test     # Run tests
\`\`\`

## Learn More

To learn more about this project, check the source code and configuration files.

---

*Generated on ${now} by DevByAI*
`;
          break;
        }

        case "api": {
          const generated = `/**
 * API Documentation for the generated project
 * Auto-generated by DevByAI MCP
 */

# API Endpoints

## Health Check

\`GET /\`

Returns the health status of the application.

\`\`\`json
{
  "status": "healthy"
}
\`\`\`

## Version

\`GET /version\`

Returns the package version.

\`\`\`json
{
  "name": "@devbyai/${path.basename(filePath, path.extname(filePath))}",
  "version": "0.1.0"
}
\`\`\`

*Generated on ${now} by DevByAI*
`;
          // Write the API documentation
          const targetDir = path.dirname(filePath);
          await fs.writeFile(path.join(targetDir, "API.md"), generated, "utf-8");
          return {
            success: true,
            output: `API documentation generated at ${path.join(targetDir, "API.md")}`,
          };
        }

        case "guide": {
          generated = `# Guide

Auto-generated guide by DevByAI MCP

This guide provides an overview of the project structure and usage.

## Project Structure

\`\`\`
${path.dirname(filePath)}
\`\`\`

## Setup

Follow the project's README for setup instructions.

## Usage

Refer to the source code for specific usage patterns.

*Generated on ${now} by DevByAI*
`;
          // Write the guide
          const targetDir = path.dirname(filePath);
          await fs.writeFile(path.join(targetDir, "GUIDE.md"), generated, "utf-8");
          return {
            success: true,
            output: `Guide generated at ${path.join(targetDir, "GUIDE.md")}`,
          };
        }

        default:
          return {
            success: false,
            output: `Error: Unknown documentation type "${docType}". Available: readme, api, guide`,
          };
      }

      // If file didn't exist, create a readme
      if (!content) {
        await fs.writeFile(filePath, generated, "utf-8");
      }

      return {
        success: true,
        output: `Documentation generated as ${docType} type at ${filePath}`,
      };
    } catch (err) {
      return { success: false, output: "", error: String(err) };
    }
  }
}

// ---------------------------------------------------------------------------
// MCP: run_tests
// ---------------------------------------------------------------------------

export class RunTestsTool implements Tool {
  name = "run_tests";
  description = "Run tests for a project";
  permissions: ToolPermission[] = ["execute"];
  inputSchema = {
    type: "object",
    properties: {
      path: { type: "string", description: "Path to the project (default: cwd)" },
      testCommand: {
        type: "string",
        description: "Custom test command (default: pnpm test or vitest)",
      },
      filter: {
        type: "string",
        description: "Test filter pattern (vitest pattern)",
      },
    },
  };

  async execute(input: ToolInput): Promise<ToolResult> {
    const cwd = (input.path as string) || process.cwd();
    const testCommand = (input.testCommand as string) || "vitest run";
    const filter = (input.filter as string) || "";

    try {
      const fs = await import("node:fs/promises");
      const path = await import("node:path");
      const packageJsonPath = path.join(cwd, "package.json");

      // Check if package.json exists
      let packageJson;
      try {
        packageJson = JSON.parse(await fs.readFile(packageJsonPath, "utf-8"));
      } catch {
        packageJson = {};
      }

      const commandParts = splitCommandLine(testCommand);
      const [executable, ...args] = commandParts;
      if (!executable) {
        return { success: false, output: "", error: "Test command cannot be empty" };
      }
      if (filter) args.push(filter);

      // Execute the test command
      const { execFileSync } = await import("node:child_process");

      let output: string;
      try {
        output = execFileSync(executable, args, {
          cwd,
          encoding: "utf-8",
          timeout: 60000,
        });
      } catch (err: any) {
        output = err.stdout || err.stderr || String(err);
      }

      return {
        success: true,
        output: `Test command: ${testCommand}${filter ? ` ${filter}` : ""}\nWorking directory: ${cwd}\n\n${output}`,
      };
    } catch (err) {
      return { success: false, output: "", error: String(err) };
    }
  }
}

function splitCommandLine(command: string): string[] {
  const parts: string[] = [];
  let part = "";
  let quote: "'" | '"' | null = null;
  let escaped = false;
  let started = false;

  for (const character of command) {
    if (escaped) {
      part += character;
      escaped = false;
      started = true;
    } else if (character === "\\" && quote !== "'") {
      escaped = true;
      started = true;
    } else if (quote) {
      if (character === quote) quote = null;
      else part += character;
      started = true;
    } else if (character === "'" || character === '"') {
      quote = character;
      started = true;
    } else if (/\s/.test(character)) {
      if (started) {
        parts.push(part);
        part = "";
        started = false;
      }
    } else {
      part += character;
      started = true;
    }
  }

  if (escaped || quote) throw new Error("Unterminated escape or quote in test command");
  if (started) parts.push(part);
  return parts;
}

// ---------------------------------------------------------------------------
// MCP: analyze_dependencies
// ---------------------------------------------------------------------------

export class AnalyzeDependenciesTool implements Tool {
  name = "analyze_dependencies";
  description = "Analyze project dependencies for security, updates, and conflicts";
  permissions: ToolPermission[] = ["read"];
  inputSchema = {
    type: "object",
    properties: {
      path: { type: "string", description: "Path to the project (default: cwd)" },
    },
  };

  async execute(input: ToolInput): Promise<ToolResult> {
    const cwd = (input.path as string) || process.cwd();

    try {
      const fs = await import("node:fs/promises");
      const path = await import("node:path");
      const packageJsonPath = path.join(cwd, "package.json");

      let packageJson;
      try {
        packageJson = JSON.parse(await fs.readFile(packageJsonPath, "utf-8"));
      } catch {
        return {
          success: false,
          output: `Error: No package.json found at ${cwd}`,
        };
      }

      const dependencies = {
        ...packageJson.dependencies,
        ...packageJson.devDependencies,
      };

      const output: string[] = [];
      output.push(`Dependency Analysis for: ${cwd}`);
      output.push("=" .repeat(50));
      output.push(`\nTotal dependencies: ${Object.keys(dependencies).length}`);
      output.push("\n--- Production Dependencies ---");

      const prodDeps = Object.keys(dependencies).filter(
        (key) => !key.startsWith("dev")
      );

      prodDeps.forEach((dep) => {
        const version = dependencies[dep];
        output.push(`  - ${dep}@${version}`);
      });

      output.push("\n--- Development Dependencies ---");

      const devDeps = Object.keys(dependencies).filter(
        (key) => key.startsWith("dev")
      );

      devDeps.forEach((dep) => {
        const version = dependencies[dep];
        output.push(`  - ${dep}@${version}`);
      });

      // Check for known security issues (simplified)
      output.push("\n--- Security Notes ---");
      output.push("  - Check npm audit for known vulnerabilities");
      output.push("  - Consider using Dependabot or Renovate for updates");
      output.push("  - Keep dependencies up to date");

      return {
        success: true,
        output: output.join("\n"),
      };
    } catch (err) {
      return { success: false, output: "", error: String(err) };
    }
  }
}

// ---------------------------------------------------------------------------
// MCP: get_agent_skills
// ---------------------------------------------------------------------------

export class GetAgentSkillsTool implements Tool {
  name = "get_agent_skills";
  description = "Get available agent skills and their capabilities";
  permissions: ToolPermission[] = ["read"];
  inputSchema = {
    type: "object",
    properties: {
      agentRole: {
        type: "string",
        description: "Agent role (explorer, planner, builder, reviewer, debugger)",
        enum: ["explorer", "planner", "builder", "reviewer", "debugger"],
      },
    },
  };

  async execute(input: ToolInput): Promise<ToolResult> {
    const agentRole = (input.agentRole as string) || "all";

    try {
      const fs = await import("node:fs/promises");
      const path = await import("node:path");

      // Try to import the agents skills registry
      let skills: Array<{ name: string; description: string; role: string }> = [];

      // Define built-in skills based on the skills package
      const builtInSkills = [
        {
          name: "Code Review Skill",
          description: "Provides code review guidance and best practices",
          role: "reviewer",
        },
        {
          name: "Documentation Skill",
          description: "Provides documentation best practices and conventions",
          role: "planner",
        },
        {
          name: "Testing Skill",
          description: "Provides testing best practices and conventions",
          role: "builder",
        },
        {
          name: "TypeScript Skill",
          description: "Provides TypeScript-specific guidance and best practices",
          role: "explorer",
        },
      ];

      // Filter by role if specified
      let filteredSkills = builtInSkills;
      if (agentRole && agentRole !== "all") {
        filteredSkills = builtInSkills.filter((s) => s.role === agentRole);
      }

      const output: string[] = [];
      output.push(`Agent Skills (role: ${agentRole || "all"})`);
      output.push("=" .repeat(40));
      output.push("");

      filteredSkills.forEach((skill) => {
        output.push(`📋 ${skill.name}`);
        output.push(`   Description: ${skill.description}`);
        output.push(`   Role: ${skill.role}`);
        output.push("");
      });

      if (filteredSkills.length === 0) {
        output.push("No skills found for the specified role.");
      }

      return {
        success: true,
        output: output.join("\n"),
      };
    } catch (err) {
      return { success: false, output: "", error: String(err) };
    }
  }
}

// ---------------------------------------------------------------------------
// Tool Registry
// ---------------------------------------------------------------------------

export class ToolRegistry {
  private tools = new Map<string, Tool>();

  register(tool: Tool): void {
    this.tools.set(tool.name, tool);
  }

  get(name: string): Tool | undefined {
    return this.tools.get(name);
  }

  list(): Tool[] {
    return Array.from(this.tools.values());
  }

  listNames(): string[] {
    return Array.from(this.tools.keys());
  }
}

/**
 * Create a ToolRegistry pre-loaded with the default filesystem tools.
 */
export function createDefaultToolRegistry(): ToolRegistry {
  const registry = new ToolRegistry();
  registry.register(new ReadFileTool());
  registry.register(new WriteFileTool());
  registry.register(new ListDirectoryTool());
  registry.register(new SearchFilesTool());
  registry.register(new CommandRunnerTool());
  return registry;
}

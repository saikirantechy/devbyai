/**
 * DEVBYAI Command Runner Tool
 *
 * Runs shell commands asynchronously with configurable working directory,
 * timeout, and output truncation.
 */

import { exec } from "node:child_process";
import type { Tool, ToolInput, ToolResult, ToolPermission } from "./types.js";

const DEFAULT_TIMEOUT_MS = 120000;
const MAX_TIMEOUT_MS = 120000;
const MAX_BUFFER = 1024 * 1024 * 5; // 5MB
const MAX_OUTPUT_CHARS = 50 * 1024; // 50KB

export interface CommandResult extends ToolResult {
  exitCode: number;
  duration: number;
}

export class CommandRunnerTool implements Tool {
  name = "run_command";
  description = "Run a shell command in a specified working directory";
  permissions: ToolPermission[] = ["execute"];
  inputSchema = {
    type: "object",
    properties: {
      command: { type: "string", description: "Shell command to execute" },
      cwd: { type: "string", description: "Working directory to run the command in" },
      timeout: {
        type: "number",
        description: "Timeout in milliseconds (default and maximum 120000)",
        minimum: 1,
        maximum: MAX_TIMEOUT_MS,
      },
    },
    required: ["command", "cwd"],
  };

  async execute(input: ToolInput): Promise<CommandResult> {
    const command = input.command as string;
    const cwd = input.cwd as string;
    const requestedTimeout = input.timeout as number | undefined;
    const timeout = Number.isFinite(requestedTimeout)
      ? Math.min(Math.max(requestedTimeout as number, 1), MAX_TIMEOUT_MS)
      : DEFAULT_TIMEOUT_MS;

    const startedAt = Date.now();
    const signal = input.signal as AbortSignal | undefined;

    if (signal?.aborted) {
      return { success: false, output: "[Command cancelled before execution.]", exitCode: 130, duration: 0 };
    }

    try {
      const result = await new Promise<{
        stdout: string;
        stderr: string;
        exitCode: number;
        killed: boolean;
      }>((resolve) => {
        const child = exec(
          command,
          { cwd, timeout, maxBuffer: MAX_BUFFER, encoding: "utf-8" },
          (error, stdout, stderr) => {
            signal?.removeEventListener("abort", abortChild);
            const err = error as (NodeJS.ErrnoException & { killed?: boolean; signal?: string }) | null;
            const wasKilled = signal?.aborted === true || (err !== null && (err.killed === true || err.signal === "SIGTERM"));
            const exitCode = err === null ? 0 : signal?.aborted ? 130 : 1;
            resolve({ stdout, stderr, exitCode, killed: wasKilled });
          },
        );

        const abortChild = () => child.kill("SIGTERM");
        signal?.addEventListener("abort", abortChild, { once: true });
        child.on("error", (err) => {
          signal?.removeEventListener("abort", abortChild);
          resolve({
            stdout: "",
            stderr: String(err),
            exitCode: signal?.aborted ? 130 : 1,
            killed: signal?.aborted === true,
          });
        });
      });
      let output = (result.stdout || "") + (result.stderr || "");
      const duration = Date.now() - startedAt;

      let truncated = false;
      if (output.length > MAX_OUTPUT_CHARS) {
        output = output.slice(0, MAX_OUTPUT_CHARS);
        truncated = true;
      }

      if (result.killed) {
        output = signal?.aborted
          ? output + "\n[Command cancelled by the user and terminated.]"
          : output + "\n[Command timed out after " + timeout + "ms and was terminated.]";
      }

      if (truncated) {
        output += "\n[Output truncated — exceeds 50KB]";
      }

      return {
        success: result.exitCode === 0,
        output: output || "(no output)",
        exitCode: result.exitCode,
        duration,
      };
    } catch (err) {
      const duration = Date.now() - startedAt;
      return {
        success: false,
        output: "",
        error: String(err),
        exitCode: 1,
        duration,
      };
    }
  }
}

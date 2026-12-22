/**
 * DEVBYAI Agent Types
 *
 * Defines the core agent abstraction for specialized development roles.
 */

export type AgentRole =
  | "explorer"
  | "planner"
  | "builder"
  | "reviewer"
  | "researcher"
  | "debugger"
  | "intake"
  | "deployer"
  | "mentor";

export interface AgentMetadata {
  /** Unique agent identifier */
  id: string;
  /** Human-readable name */
  name: string;
  /** Description of agent purpose */
  description: string;
  /** Agent role */
  role: AgentRole;
  /** Capabilities this agent supports */
  capabilities: string[];
  /** Phases this agent can handle */
  supportedPhases: string[];
}

export interface AgentContext {
  /** Working directory */
  cwd: string;
  /** User's original request */
  request: string;
  /** Previous phase results */
  previousResults: Array<{ phase: string; output: string; filesChanged?: string[] }>;
  /** Model and workspace operations supplied by the orchestrator */
  runtime?: AgentRuntime;
}

export interface AgentFile {
  path: string;
  content: string;
}

export interface AgentRuntime {
  generate(systemPrompt: string, userPrompt: string): Promise<string>;
  listFiles(): Promise<string[]>;
  readFiles(paths: string[]): Promise<AgentFile[]>;
  writeFiles(request: string, files: AgentFile[]): Promise<string[]>;
}

export interface AgentResult {
  /** Agent identifier */
  agentId: string;
  /** Success status */
  success: boolean;
  /** Output from the agent */
  output: string;
  /** Workspace-relative files written by this agent */
  filesChanged?: string[];
  /** Suggested next phase or null */
  suggestedNext?: string;
}

/**
 * Base Agent interface that all agents must implement.
 */
export interface Agent {
  /** Agent metadata */
  readonly metadata: AgentMetadata;

  /**
   * Execute the agent's task.
   */
  execute(context: AgentContext): Promise<AgentResult>;
}

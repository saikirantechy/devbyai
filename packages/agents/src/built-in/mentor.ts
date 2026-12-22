/**
 * DEVBYAI Mentor / Triage Agent
 *
 * Combines rule-based error parsing (`debugger.ts`) with optional live
 * Developer Knowledge API lookups so workshop attendees get grounded docs
 * alongside exact fix commands. Never fabricates documentation lookups.
 */

import type { Agent, AgentContext, AgentMetadata, AgentResult } from "../types.js";
import { generateDebugSteps, generateFixSuggestions, parseErrors } from "./debugger.js";

export interface DeveloperKnowledgeHit {
  parent: string;
  snippet: string;
}

export interface MentorAgentOptions {
  apiKey?: string;
  accessToken?: string;
  projectId?: string;
  fetchFn?: typeof fetch;
}

export const mentorMetadata: AgentMetadata = {
  id: "mentor",
  name: "Mentor",
  description:
    "Triages workshop errors using DevByAi rules and optional Developer Knowledge doc lookups",
  role: "mentor",
  capabilities: [
    "error triage",
    "cloud troubleshooting",
    "developer knowledge grounding",
    "fix command guidance",
  ],
  supportedPhases: ["review", "test"],
};

function buildSearchQuery(errorText: string, codes: string[]): string {
  if (codes.length > 0) {
    return `${codes[0]} google cloud fix`.trim();
  }
  return errorText
    .replace(/[^a-zA-Z0-9._ -]+/g, " ")
    .split(/\s+/)
    .filter((token) => token.length > 2)
    .slice(0, 5)
    .join(" ");
}

async function lookupDeveloperKnowledge(
  query: string,
  options: MentorAgentOptions,
): Promise<{
  hits: DeveloperKnowledgeHit[];
  source: "developer-knowledge" | "offline-rules";
  note?: string;
}> {
  const apiKey = options.apiKey ?? process.env.DEVELOPERKNOWLEDGE_API_KEY;
  const accessToken = options.accessToken ?? process.env.GOOGLE_CLOUD_ACCESS_TOKEN;
  const projectId = options.projectId ?? process.env.GOOGLE_CLOUD_PROJECT;
  const fetchFn = options.fetchFn ?? fetch;

  if (!apiKey && !accessToken) {
    return {
      hits: [],
      source: "offline-rules",
      note: "No DEVELOPERKNOWLEDGE_API_KEY or GOOGLE_CLOUD_ACCESS_TOKEN set; using offline rules only.",
    };
  }

  try {
    const base = "https://developerknowledge.googleapis.com/v1/documents:searchDocumentChunks";
    const url = apiKey
      ? `${base}?query=${encodeURIComponent(query)}&key=${encodeURIComponent(apiKey)}`
      : `${base}?query=${encodeURIComponent(query)}`;

    const headers: Record<string, string> = {};
    if (!apiKey && accessToken) {
      headers.Authorization = `Bearer ${accessToken}`;
      if (projectId) headers["X-Goog-User-Project"] = projectId;
    }

    const response = await fetchFn(url, { method: "GET", headers });
    if (!response.ok) {
      return {
        hits: [],
        source: "offline-rules",
        note: `Developer Knowledge lookup returned HTTP ${response.status}; using offline rules only.`,
      };
    }

    const data = (await response.json()) as {
      results?: Array<{ parent?: string; content?: string }>;
    };
    const hits = (data.results ?? []).slice(0, 3).map((item) => ({
      parent: item.parent ?? "unknown",
      snippet: (item.content ?? "").replace(/\s+/g, " ").trim().slice(0, 220),
    }));

    return {
      hits,
      source: hits.length > 0 ? "developer-knowledge" : "offline-rules",
      note: hits.length === 0 ? "No matching Developer Knowledge chunks found." : undefined,
    };
  } catch (error) {
    return {
      hits: [],
      source: "offline-rules",
      note: `Developer Knowledge lookup failed (${error instanceof Error ? error.message : String(error)}); using offline rules only.`,
    };
  }
}

export class MentorAgent implements Agent {
  readonly metadata = mentorMetadata;
  private readonly options: MentorAgentOptions;

  constructor(options: MentorAgentOptions = {}) {
    this.options = options;
  }

  async execute(context: AgentContext): Promise<AgentResult> {
    const errorText = context.request.trim();
    const errors = parseErrors(errorText);
    const suggestions = generateFixSuggestions(errors);
    const debugSteps = generateDebugSteps(errors);
    const codes = errors.map((e) => e.code).filter((code): code is string => Boolean(code));
    const docs = await lookupDeveloperKnowledge(buildSearchQuery(errorText, codes), this.options);

    const lines: string[] = [
      `MENTOR AGENT [${docs.source}]`,
      "",
      `Detected ${errors.length} error(s).`,
    ];

    if (suggestions.length > 0) {
      lines.push("", "RECOMMENDED FIXES");
      for (const suggestion of suggestions.slice(0, 5)) {
        lines.push(`  - ${suggestion.description}`);
        if (suggestion.command) {
          lines.push(`    Command: ${suggestion.command}`);
        }
      }
    }

    if (docs.hits.length > 0) {
      lines.push("", "OFFICIAL DOC REFERENCES");
      for (const hit of docs.hits) {
        lines.push(`  - ${hit.parent}`);
        if (hit.snippet) lines.push(`    ${hit.snippet}`);
      }
    } else if (docs.note) {
      lines.push("", `NOTE: ${docs.note}`);
    }

    if (debugSteps.length > 0) {
      lines.push("", "NEXT STEPS");
      for (const step of debugSteps) {
        lines.push(`  ${step}`);
      }
    }

    return {
      agentId: this.metadata.id,
      success: true,
      output: lines.join("\n"),
      suggestedNext: errors.some((e) => e.category === "cloud") ? "deployer" : "debugger",
    };
  }
}

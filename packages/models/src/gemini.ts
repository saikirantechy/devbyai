/**
 * DEVBYAI Google Gemini Provider
 *
 * Uses the Gemini Developer REST API (`v1beta`) with `x-goog-api-key`
 * authentication and SSE streaming support, without extra runtime dependencies.
 */

import type {
  GenerateOptions,
  ModelMessage,
  ModelProvider,
  ModelResponse,
  ModelStreamChunk,
} from "./index.js";
import {
  ProviderAuthenticationError,
  ProviderNetworkError,
  ProviderNotConfiguredError,
} from "./openai.js";

const DEFAULT_GEMINI_BASE_URL = "https://generativelanguage.googleapis.com/v1beta";
const DEFAULT_GEMINI_MODEL = "gemini-3.8-flash";
const FALLBACK_GEMINI_MODELS = [
  "gemini-3.8-flash",
  "gemini-3.6-flash",
  "gemini-3.5-flash-lite",
  "gemini-2.5-flash",
];

export interface GeminiProviderConfig {
  /** API key (from config, GOOGLE_API_KEY, or GEMINI_API_KEY) */
  apiKey?: string;
  /** Custom base URL override */
  baseUrl?: string;
  /** Default model to use */
  model?: string;
  /** Optional fetch implementation for testing */
  fetchFn?: typeof fetch;
}

interface GeminiContentPart {
  text?: string;
}

interface GeminiContent {
  role: "user" | "model";
  parts: GeminiContentPart[];
}

interface GeminiGenerateRequest {
  contents: GeminiContent[];
  systemInstruction?: { parts: GeminiContentPart[] };
  generationConfig?: {
    temperature?: number;
    maxOutputTokens?: number;
  };
}

interface GeminiGenerateResponse {
  candidates?: Array<{
    content?: { parts?: GeminiContentPart[] };
    finishReason?: string;
  }>;
  modelVersion?: string;
  usageMetadata?: {
    promptTokenCount?: number;
    candidatesTokenCount?: number;
    totalTokenCount?: number;
  };
}

interface GeminiModelsResponse {
  models?: Array<{
    name?: string;
    supportedGenerationMethods?: string[];
  }>;
}

function normalizeModelId(model: string): string {
  return model.replace(/^models\//, "");
}

function extractText(payload: GeminiGenerateResponse): string {
  const parts = payload.candidates?.[0]?.content?.parts;
  if (!parts) return "";
  return parts.map((part) => part.text ?? "").join("");
}

function buildRequestBody(
  messages: ModelMessage[],
  options?: GenerateOptions,
): GeminiGenerateRequest {
  const systemParts: GeminiContentPart[] = [];
  const contents: GeminiContent[] = [];

  for (const message of messages) {
    if (message.role === "system") {
      systemParts.push({ text: message.content });
      continue;
    }

    contents.push({
      role: message.role === "assistant" ? "model" : "user",
      parts: [{ text: message.content }],
    });
  }

  const body: GeminiGenerateRequest = {
    contents: contents.length > 0 ? contents : [{ role: "user", parts: [{ text: "" }] }],
  };

  if (systemParts.length > 0) {
    body.systemInstruction = { parts: systemParts };
  }

  const generationConfig: NonNullable<GeminiGenerateRequest["generationConfig"]> = {};
  if (options?.temperature !== undefined) {
    generationConfig.temperature = options.temperature;
  }
  if (options?.maxTokens !== undefined) {
    generationConfig.maxOutputTokens = options.maxTokens;
  }
  if (Object.keys(generationConfig).length > 0) {
    body.generationConfig = generationConfig;
  }

  return body;
}

async function handleErrorResponse(response: Response): Promise<never> {
  let detail = "";
  try {
    const text = await response.text();
    detail = text.slice(0, 300);
  } catch {
    // Ignore body read failure and report HTTP status below.
  }

  const suffix = detail ? `: ${detail}` : "";
  if (response.status === 401 || response.status === 403) {
    throw new ProviderAuthenticationError(
      `Gemini authentication failed (HTTP ${response.status})${suffix}`,
    );
  }

  throw new ProviderNetworkError(`Gemini request failed (HTTP ${response.status})${suffix}`);
}

export class GeminiProvider implements ModelProvider {
  readonly id = "google";
  readonly name = "Google Gemini";

  private apiKey: string | null = null;
  private baseUrl: string = DEFAULT_GEMINI_BASE_URL;
  private model: string = DEFAULT_GEMINI_MODEL;
  private configured = false;
  private fetchFn: typeof fetch = fetch;

  async initialize(config: Record<string, unknown>): Promise<void> {
    const geminiConfig = config as GeminiProviderConfig;
    const apiKey = geminiConfig.apiKey || process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY;

    this.fetchFn = geminiConfig.fetchFn ?? fetch;
    this.baseUrl = (
      geminiConfig.baseUrl ||
      process.env.GOOGLE_GEMINI_BASE_URL ||
      DEFAULT_GEMINI_BASE_URL
    ).replace(/\/+$/, "");

    if (geminiConfig.model) {
      this.model = normalizeModelId(geminiConfig.model);
    }

    if (!apiKey) {
      this.apiKey = null;
      this.configured = false;
      return;
    }

    this.apiKey = apiKey;
    this.configured = true;
  }

  async listModels(): Promise<string[]> {
    if (!this.configured || !this.apiKey) {
      return [...FALLBACK_GEMINI_MODELS];
    }

    try {
      const response = await this.fetchFn(`${this.baseUrl}/models`, {
        method: "GET",
        headers: {
          "x-goog-api-key": this.apiKey,
        },
      });
      if (!response.ok) {
        return [...FALLBACK_GEMINI_MODELS];
      }

      const data = (await response.json()) as GeminiModelsResponse;
      const models = (data.models ?? [])
        .filter(
          (entry) =>
            typeof entry.name === "string" &&
            entry.name.includes("gemini") &&
            (entry.supportedGenerationMethods ?? []).includes("generateContent"),
        )
        .map((entry) => normalizeModelId(entry.name as string))
        .sort();

      return models.length > 0 ? models : [...FALLBACK_GEMINI_MODELS];
    } catch {
      return [...FALLBACK_GEMINI_MODELS];
    }
  }

  getModel(): string {
    return this.model;
  }

  isConfigured(): boolean {
    return this.configured;
  }

  async generate(messages: ModelMessage[], options?: GenerateOptions): Promise<ModelResponse> {
    if (!this.apiKey || !this.configured) {
      throw new ProviderNotConfiguredError(
        "Google Gemini API key not configured. Set GOOGLE_API_KEY or GEMINI_API_KEY.",
      );
    }

    const model = normalizeModelId(options?.model || this.model);
    const body = buildRequestBody(messages, options);

    let response: Response;
    try {
      response = await this.fetchFn(
        `${this.baseUrl}/models/${encodeURIComponent(model)}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": this.apiKey,
          },
          body: JSON.stringify(body),
        },
      );
    } catch (error) {
      throw new ProviderNetworkError(
        `Failed to reach Gemini API: ${error instanceof Error ? error.message : String(error)}`,
      );
    }

    if (!response.ok) {
      await handleErrorResponse(response);
    }

    const data = (await response.json()) as GeminiGenerateResponse;

    return {
      content: extractText(data),
      model: data.modelVersion || model,
      provider: this.id,
      usage: data.usageMetadata
        ? {
            promptTokens: data.usageMetadata.promptTokenCount ?? 0,
            completionTokens: data.usageMetadata.candidatesTokenCount ?? 0,
            totalTokens: data.usageMetadata.totalTokenCount ?? 0,
          }
        : undefined,
    };
  }

  async *stream(
    messages: ModelMessage[],
    options?: GenerateOptions,
  ): AsyncIterable<ModelStreamChunk> {
    if (!this.apiKey || !this.configured) {
      throw new ProviderNotConfiguredError(
        "Google Gemini API key not configured. Set GOOGLE_API_KEY or GEMINI_API_KEY.",
      );
    }

    const model = normalizeModelId(options?.model || this.model);
    const body = buildRequestBody(messages, options);

    let response: Response;
    try {
      response = await this.fetchFn(
        `${this.baseUrl}/models/${encodeURIComponent(model)}:streamGenerateContent?alt=sse`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": this.apiKey,
          },
          body: JSON.stringify(body),
        },
      );
    } catch (error) {
      throw new ProviderNetworkError(
        `Failed to reach Gemini API: ${error instanceof Error ? error.message : String(error)}`,
      );
    }

    if (!response.ok) {
      await handleErrorResponse(response);
    }

    if (!response.body) {
      throw new ProviderNetworkError("Gemini streaming response did not include a body.");
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let emittedDone = false;

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split(/\r?\n/);
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          if (!line.startsWith("data:")) continue;
          const payload = line.slice(5).trim();
          if (!payload || payload === "[DONE]") continue;

          const parsed = JSON.parse(payload) as GeminiGenerateResponse;
          const text = extractText(parsed);
          if (text) {
            yield { content: text, done: false };
          }
          if (parsed.candidates?.[0]?.finishReason) {
            emittedDone = true;
            yield { done: true };
          }
        }
      }

      if (!emittedDone) {
        yield { done: true };
      }
    } finally {
      reader.releaseLock();
    }
  }
}

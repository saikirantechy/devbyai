import { describe, expect, it, vi } from "vitest";
import {
  GeminiProvider,
  ProviderAuthenticationError,
  ProviderNetworkError,
  ProviderNotConfiguredError,
  createDefaultProviderRegistry,
} from "../index.js";

function makeJsonResponse(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

describe("GeminiProvider", () => {
  it("is registered in the default provider registry", () => {
    const registry = createDefaultProviderRegistry();
    expect(registry.listIds()).toContain("google");

    const provider = registry.create("google");
    expect(provider?.id).toBe("google");
    expect(provider?.name).toBe("Google Gemini");
  });

  it("reports unconfigured and rejects generate without an API key", async () => {
    const originalGoogle = process.env.GOOGLE_API_KEY;
    const originalGemini = process.env.GEMINI_API_KEY;
    Reflect.deleteProperty(process.env, "GOOGLE_API_KEY");
    Reflect.deleteProperty(process.env, "GEMINI_API_KEY");

    try {
      const provider = new GeminiProvider();
      await provider.initialize({});
      expect(provider.isConfigured()).toBe(false);
      await expect(provider.generate([{ role: "user", content: "hi" }])).rejects.toThrow(
        ProviderNotConfiguredError,
      );
    } finally {
      if (originalGoogle !== undefined) process.env.GOOGLE_API_KEY = originalGoogle;
      if (originalGemini !== undefined) process.env.GEMINI_API_KEY = originalGemini;
    }
  });

  it("sends generateContent requests with x-goog-api-key and systemInstruction", async () => {
    const fetchFn = vi.fn<typeof fetch>().mockResolvedValue(
      makeJsonResponse(200, {
        modelVersion: "gemini-3.8-flash",
        candidates: [{ content: { parts: [{ text: "Plan ready." }] }, finishReason: "STOP" }],
        usageMetadata: { promptTokenCount: 12, candidatesTokenCount: 4, totalTokenCount: 16 },
      }),
    );

    const provider = new GeminiProvider();
    await provider.initialize({
      apiKey: "test-key",
      model: "gemini-3.8-flash",
      fetchFn,
    });

    const result = await provider.generate(
      [
        { role: "system", content: "Be concise." },
        { role: "user", content: "Create a plan" },
      ],
      { temperature: 0.2, maxTokens: 512 },
    );

    expect(result.content).toBe("Plan ready.");
    expect(result.provider).toBe("google");
    expect(result.model).toBe("gemini-3.8-flash");
    expect(result.usage).toEqual({
      promptTokens: 12,
      completionTokens: 4,
      totalTokens: 16,
    });

    expect(fetchFn).toHaveBeenCalledTimes(1);
    const [url, init] = fetchFn.mock.calls[0];
    expect(url).toBe(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent",
    );
    expect(init?.headers).toEqual({
      "Content-Type": "application/json",
      "x-goog-api-key": "test-key",
    });

    const sentBody = JSON.parse(String(init?.body));
    expect(sentBody.systemInstruction).toEqual({ parts: [{ text: "Be concise." }] });
    expect(sentBody.contents).toEqual([{ role: "user", parts: [{ text: "Create a plan" }] }]);
    expect(sentBody.generationConfig).toEqual({ temperature: 0.2, maxOutputTokens: 512 });
  });

  it("throws ProviderAuthenticationError on HTTP 403", async () => {
    const fetchFn = vi
      .fn<typeof fetch>()
      .mockResolvedValue(new Response("API key invalid", { status: 403 }));

    const provider = new GeminiProvider();
    await provider.initialize({ apiKey: "bad-key", fetchFn });

    await expect(provider.generate([{ role: "user", content: "hi" }])).rejects.toThrow(
      ProviderAuthenticationError,
    );
  });

  it("throws ProviderNetworkError on network errors", async () => {
    const fetchFn = vi.fn<typeof fetch>().mockRejectedValue(new Error("ECONNRESET"));

    const provider = new GeminiProvider();
    await provider.initialize({ apiKey: "test-key", fetchFn });

    await expect(provider.generate([{ role: "user", content: "hi" }])).rejects.toThrow(
      ProviderNetworkError,
    );
  });

  it("streams SSE chunks", async () => {
    const sse = [
      'data: {"candidates":[{"content":{"parts":[{"text":"Hello "}]}}]}',
      "",
      'data: {"candidates":[{"content":{"parts":[{"text":"world"}]},"finishReason":"STOP"}]}',
      "",
    ].join("\n");

    const stream = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(new TextEncoder().encode(sse));
        controller.close();
      },
    });

    const fetchFn = vi.fn<typeof fetch>().mockResolvedValue(new Response(stream, { status: 200 }));
    const provider = new GeminiProvider();
    await provider.initialize({ apiKey: "test-key", fetchFn });

    const parts: string[] = [];
    let doneCount = 0;
    for await (const chunk of provider.stream([{ role: "user", content: "greet" }])) {
      if (chunk.content) parts.push(chunk.content);
      if (chunk.done) doneCount += 1;
    }

    expect(parts.join("")).toBe("Hello world");
    expect(doneCount).toBe(1);
  });

  it("lists Gemini models from the API and falls back on failure", async () => {
    const fetchFn = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        makeJsonResponse(200, {
          models: [
            { name: "models/gemini-3.8-flash", supportedGenerationMethods: ["generateContent"] },
            { name: "models/text-embedding-004", supportedGenerationMethods: ["embedContent"] },
          ],
        }),
      )
      .mockResolvedValueOnce(new Response("error", { status: 500 }));

    const provider = new GeminiProvider();
    await provider.initialize({ apiKey: "test-key", fetchFn });

    await expect(provider.listModels()).resolves.toEqual(["gemini-3.8-flash"]);
    await expect(provider.listModels()).resolves.toContain("gemini-3.8-flash");
  });
});

import { mkdtemp, rm } from "node:fs/promises";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { createHubServer } from "../server.js";
import { FileHubStore, RateLimiter } from "../store.js";

describe("BYOA Event Hub server", () => {
  let tempDir = "";
  let baseUrl = "";
  let closeServer: () => Promise<void> = async () => {};

  beforeEach(async () => {
    tempDir = await mkdtemp(path.join(tmpdir(), "byoa-hub-test-"));
    const store = new FileHubStore(path.join(tempDir, "hub-data.json"));
    const server = createHubServer({
      store,
      projectId: "byoa-agent-blr",
      joinCode: "blr-2026",
      rateLimiter: new RateLimiter(2, 60_000),
    });

    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
    const addr = server.address() as AddressInfo;
    baseUrl = `http://127.0.0.1:${addr.port}`;
    closeServer = () =>
      new Promise<void>((resolve, reject) =>
        server.close((err) => (err ? reject(err) : resolve())),
      );
  });

  afterEach(async () => {
    await closeServer();
    await rm(tempDir, { recursive: true, force: true });
  });

  it("exposes health status on /api/health and /healthz in template + file mode", async () => {
    for (const endpoint of ["/api/health", "/health", "/healthz"]) {
      const res = await fetch(`${baseUrl}${endpoint}`);
      expect(res.status).toBe(200);
      const body = await res.json();
      expect(body).toEqual({
        status: "ok",
        projectId: "byoa-agent-blr",
        aiMode: "template",
        storageMode: "file",
        joinCodeRequired: true,
      });
    }
  });

  it("rejects blueprint submission without the join code", async () => {
    const res = await fetch(`${baseUrl}/api/blueprints`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        teamId: "team-1",
        teamName: "Team One",
        problemStatement: "Build an AI mentor for first-time hackathon builders.",
      }),
    });
    expect(res.status).toBe(401);
  });

  it("creates, persists, and rate-limits team blueprints", async () => {
    const submit = () =>
      fetch(`${baseUrl}/api/blueprints`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-byoa-join-code": "blr-2026",
        },
        body: JSON.stringify({
          teamId: "team-alpha",
          teamName: "Team Alpha",
          problemStatement: "Help 100 attendees pick a problem statement and debug cloud errors.",
        }),
      });

    const first = await submit();
    expect(first.status).toBe(201);
    const firstBody = await first.json();
    expect(firstBody.blueprint.mode).toBe("template");
    expect(firstBody.blueprint.deployCommand).toContain("--project=byoa-agent-blr");

    const second = await submit();
    expect(second.status).toBe(201);

    const third = await submit();
    expect(third.status).toBe(429);

    const listRes = await fetch(`${baseUrl}/api/blueprints`);
    const listBody = await listRes.json();
    expect(listBody.blueprints).toHaveLength(2);
  });

  it("triages Google Cloud errors and returns matching shared room fixes", async () => {
    const fixRes = await fetch(`${baseUrl}/api/fixes`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-byoa-join-code": "blr-2026",
      },
      body: JSON.stringify({
        teamId: "team-alpha",
        signature: "SERVICE_DISABLED",
        verifiedFix: "Enable the requested API and wait 15 seconds before retrying.",
        command: "gcloud services enable run.googleapis.com --project=byoa-agent-blr",
      }),
    });
    expect(fixRes.status).toBe(201);

    const triageRes = await fetch(`${baseUrl}/api/triage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        errorText: "SERVICE_DISABLED on project byoa-agent-blr for run.googleapis.com",
      }),
    });
    expect(triageRes.status).toBe(200);
    const triage = await triageRes.json();
    expect(triage.errors[0].category).toBe("cloud");
    expect(triage.errors[0].code).toBe("SERVICE_DISABLED");
    expect(triage.suggestions[0].command).toBe(
      "gcloud services enable run.googleapis.com --project=byoa-agent-blr",
    );
    expect(triage.sharedMatches).toHaveLength(1);
    expect(triage.sharedMatches[0].signature).toBe("SERVICE_DISABLED");
  });

  it("escapes HTML metadata on the landing page", async () => {
    const res = await fetch(`${baseUrl}/`);
    expect(res.status).toBe(200);
    const html = await res.text();
    expect(html).toContain("DevByAi — BYOA Event Hub");
    expect(html).toContain("byoa-agent-blr");
  });
});

/**
 * BYOA Event Hub HTTP Server (Cloud Run ready).
 *
 * Serves:
 * - GET  /healthz
 * - GET  /
 * - GET  /api/blueprints
 * - POST /api/blueprints
 * - POST /api/triage
 * - GET  /api/fixes
 * - POST /api/fixes
 */

import { randomUUID } from "node:crypto";
import { type IncomingMessage, type Server, type ServerResponse, createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { generateDebugSteps, generateFixSuggestions, parseErrors } from "@devbyai/agents";
import { GeminiProvider } from "@devbyai/models";
import { generateBlueprint } from "./blueprints.js";
import {
  type ErrorFixRecord,
  FileHubStore,
  FirestoreHubStore,
  type HubStore,
  RateLimiter,
} from "./store.js";

const MAX_BODY_BYTES = 64 * 1024;

export interface HubServerOptions {
  store: HubStore;
  projectId: string;
  geminiProvider?: GeminiProvider;
  joinCode?: string;
  rateLimiter?: RateLimiter;
}

function sendJson(res: ServerResponse, statusCode: number, payload: unknown): void {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(JSON.stringify(payload));
}

function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let total = 0;

    req.on("data", (chunk: Buffer) => {
      total += chunk.length;
      if (total > MAX_BODY_BYTES) {
        reject(new Error("BODY_TOO_LARGE"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on("end", () => {
      try {
        const raw = Buffer.concat(chunks).toString("utf-8");
        const parsed = raw ? (JSON.parse(raw) as unknown) : {};
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
          reject(new Error("INVALID_JSON"));
          return;
        }
        resolve(parsed as Record<string, unknown>);
      } catch {
        reject(new Error("INVALID_JSON"));
      }
    });

    req.on("error", reject);
  });
}

function getClientKey(req: IncomingMessage, teamId?: string): string {
  if (teamId) return `team:${teamId.toLowerCase().slice(0, 64)}`;
  const forwarded = req.headers["x-forwarded-for"];
  const ip =
    typeof forwarded === "string" ? forwarded.split(",")[0]?.trim() : req.socket.remoteAddress;
  return `ip:${ip || "unknown"}`;
}

function matchesFix(errorText: string, fix: ErrorFixRecord): boolean {
  const haystack = errorText.toLowerCase();
  const sig = fix.signature.toLowerCase().trim();
  return sig.length >= 3 && haystack.includes(sig);
}

function renderIndexHtml(meta: {
  projectId: string;
  aiMode: string;
  storageMode: string;
  joinCodeRequired: boolean;
}): string {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>DevByAi — BYOA Event Hub</title>
  <style>
    :root { color-scheme: dark; font-family: system-ui, -apple-system, Segoe UI, sans-serif; }
    body { margin: 0; background: #0b1020; color: #e8ecf5; line-height: 1.5; }
    main { max-width: 980px; margin: 0 auto; padding: 28px 20px 64px; }
    header { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; justify-content: space-between; margin-bottom: 24px; }
    h1 { margin: 0; font-size: 1.65rem; }
    .badges { display: flex; flex-wrap: wrap; gap: 8px; }
    .badge { font-size: 0.78rem; padding: 4px 10px; border-radius: 999px; background: #1a2444; border: 1px solid #304173; color: #bfd1ff; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 18px; }
    section { background: #121933; border: 1px solid #26335e; border-radius: 12px; padding: 18px; margin-bottom: 18px; }
    h2 { margin: 0 0 12px; font-size: 1.15rem; }
    label { display: block; font-size: 0.85rem; color: #aebbd8; margin: 10px 0 4px; }
    input, textarea { width: 100%; box-sizing: border-box; background: #0b1020; color: #e8ecf5; border: 1px solid #304173; border-radius: 8px; padding: 9px 10px; font: inherit; }
    textarea { min-height: 88px; resize: vertical; }
    button { margin-top: 12px; background: #4c7dff; color: white; border: 0; border-radius: 8px; padding: 9px 14px; font-weight: 600; cursor: pointer; }
    button:hover { background: #3d6ee8; }
    pre { background: #0b1020; border: 1px solid #222e56; border-radius: 8px; padding: 12px; overflow: auto; white-space: pre-wrap; font-size: 0.85rem; }
    .muted { color: #96a5c7; font-size: 0.88rem; }
    .item { border-top: 1px solid #222e56; padding-top: 10px; margin-top: 10px; }
  </style>
</head>
<body>
  <main>
    <header>
      <div>
        <h1>DevByAi — BYOA Event Hub</h1>
        <p class="muted" style="margin:4px 0 0;">Bring your own problem statement, generate an MVP blueprint, and share verified error fixes across the room.</p>
      </div>
      <div class="badges">
        <span class="badge">Project: ${escapeHtml(meta.projectId)}</span>
        <span class="badge">AI: ${escapeHtml(meta.aiMode)}</span>
        <span class="badge">Store: ${escapeHtml(meta.storageMode)}</span>
        ${meta.joinCodeRequired ? '<span class="badge">Join code required</span>' : ""}
      </div>
    </header>

    <div class="grid">
      <section>
        <h2>1. Problem Statement → MVP Blueprint</h2>
        <form id="bp-form">
          ${meta.joinCodeRequired ? '<label for="join-code">Event Join Code</label><input id="join-code" required placeholder="Code from organizer" />' : ""}
          <label for="team-id">Team ID</label>
          <input id="team-id" required placeholder="team-alpha" />
          <label for="team-name">Team Name</label>
          <input id="team-name" required placeholder="Team Alpha" />
          <label for="problem">Your Problem Statement</label>
          <textarea id="problem" required placeholder="Describe what you want to build at this event..."></textarea>
          <button type="submit">Generate Blueprint</button>
        </form>
        <pre id="bp-out" hidden></pre>
      </section>

      <section>
        <h2>2. Instant Error Triage + Room Fixes</h2>
        <form id="triage-form">
          <label for="error-text">Paste build, auth, or API error</label>
          <textarea id="error-text" required placeholder="SERVICE_DISABLED on project byoa-agent-blr for run.googleapis.com"></textarea>
          <button type="submit">Diagnose Error</button>
        </form>
        <pre id="triage-out" hidden></pre>
      </section>
    </div>

    <section>
      <h2>3. Share a Verified Fix With the Room</h2>
      <form id="fix-form">
        <div class="grid">
          <div>
            <label for="fix-team">Team ID</label>
            <input id="fix-team" required placeholder="team-alpha" />
          </div>
          <div>
            <label for="fix-sig">Error Signature (keyword or code)</label>
            <input id="fix-sig" required placeholder="SERVICE_DISABLED" />
          </div>
        </div>
        <label for="fix-desc">What fixed it?</label>
        <textarea id="fix-desc" required placeholder="Enabled the API on the selected project and waited ~15s for propagation."></textarea>
        <label for="fix-cmd">Command (optional)</label>
        <input id="fix-cmd" placeholder="gcloud services enable run.googleapis.com --project=byoa-agent-blr" />
        <button type="submit">Publish Fix</button>
      </form>
      <div id="fixes-list" class="muted" style="margin-top:14px;">Loading shared fixes...</div>
    </section>

    <section>
      <h2>Recent Team Blueprints</h2>
      <div id="bp-list" class="muted">Loading blueprints...</div>
    </section>
  </main>

  <script>
    const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
    const getJoinCode = () => document.getElementById("join-code")?.value?.trim() || "";

    async function loadLists() {
      const [fixesRes, bpsRes] = await Promise.all([fetch("/api/fixes"), fetch("/api/blueprints")]);
      const fixesData = await fixesRes.json();
      const bpsData = await bpsRes.json();

      const fixesEl = document.getElementById("fixes-list");
      fixesEl.innerHTML = fixesData.fixes.length
        ? fixesData.fixes.map((f) => '<div class="item"><strong>[' + esc(f.category) + '] ' + esc(f.signature) + '</strong> — ' + esc(f.verifiedFix) + (f.command ? '<pre>' + esc(f.command) + '</pre>' : '') + '</div>').join("")
        : "No shared fixes yet.";

      const bpEl = document.getElementById("bp-list");
      bpEl.innerHTML = bpsData.blueprints.length
        ? bpsData.blueprints.map((b) => '<div class="item"><strong>' + esc(b.teamName) + ': ' + esc(b.title) + '</strong> <span class="badge">' + esc(b.mode) + '</span><p class="muted">' + esc(b.summary) + '</p></div>').join("")
        : "No blueprints submitted yet.";
    }

    document.getElementById("bp-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const out = document.getElementById("bp-out");
      out.hidden = false;
      out.textContent = "Generating...";
      const res = await fetch("/api/blueprints", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-byoa-join-code": getJoinCode() },
        body: JSON.stringify({
          teamId: document.getElementById("team-id").value,
          teamName: document.getElementById("team-name").value,
          problemStatement: document.getElementById("problem").value,
        }),
      });
      const data = await res.json();
      out.textContent = JSON.stringify(data, null, 2);
      if (res.ok) await loadLists();
    });

    document.getElementById("triage-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const out = document.getElementById("triage-out");
      out.hidden = false;
      out.textContent = "Analyzing...";
      const res = await fetch("/api/triage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ errorText: document.getElementById("error-text").value }),
      });
      out.textContent = JSON.stringify(await res.json(), null, 2);
    });

    document.getElementById("fix-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const res = await fetch("/api/fixes", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-byoa-join-code": getJoinCode() },
        body: JSON.stringify({
          teamId: document.getElementById("fix-team").value,
          signature: document.getElementById("fix-sig").value,
          verifiedFix: document.getElementById("fix-desc").value,
          command: document.getElementById("fix-cmd").value,
        }),
      });
      if (!res.ok) {
        alert("Failed: " + JSON.stringify(await res.json()));
        return;
      }
      document.getElementById("fix-form").reset();
      await loadLists();
    });

    loadLists();
  </script>
</body>
</html>`;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => {
    switch (char) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      case "'":
        return "&#39;";
      default:
        return char;
    }
  });
}

export function createHubServer(options: HubServerOptions): Server {
  const rateLimiter = options.rateLimiter ?? new RateLimiter(20, 60_000);
  const aiMode = options.geminiProvider?.isConfigured() ? "gemini" : "template";

  return createServer(async (req, res) => {
    const url = new URL(req.url ?? "/", "http://localhost");
    const method = req.method ?? "GET";

    try {
      if (
        method === "GET" &&
        (url.pathname === "/api/health" || url.pathname === "/health" || url.pathname === "/healthz")
      ) {
        sendJson(res, 200, {
          status: "ok",
          projectId: options.projectId,
          aiMode,
          storageMode: options.store.mode,
          joinCodeRequired: Boolean(options.joinCode),
        });
        return;
      }

      if (method === "GET" && url.pathname === "/") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(
          renderIndexHtml({
            projectId: options.projectId,
            aiMode,
            storageMode: options.store.mode,
            joinCodeRequired: Boolean(options.joinCode),
          }),
        );
        return;
      }

      if (method === "GET" && url.pathname === "/api/blueprints") {
        const blueprints = await options.store.listBlueprints();
        sendJson(res, 200, { blueprints });
        return;
      }

      if (method === "GET" && url.pathname === "/api/fixes") {
        const fixes = await options.store.listFixes();
        sendJson(res, 200, { fixes });
        return;
      }

      if (method === "POST" && url.pathname === "/api/blueprints") {
        if (options.joinCode && req.headers["x-byoa-join-code"] !== options.joinCode) {
          sendJson(res, 401, { error: "Invalid or missing event join code." });
          return;
        }

        const body = await readJsonBody(req);
        const teamId = typeof body.teamId === "string" ? body.teamId.trim() : "";
        const teamName = typeof body.teamName === "string" ? body.teamName.trim() : "";
        const problemStatement =
          typeof body.problemStatement === "string" ? body.problemStatement.trim() : "";

        if (!teamId || !teamName || problemStatement.length < 10) {
          sendJson(res, 400, {
            error: "teamId, teamName, and problemStatement (min 10 chars) are required.",
          });
          return;
        }

        const limit = rateLimiter.check(getClientKey(req, teamId));
        if (!limit.allowed) {
          res.setHeader("Retry-After", String(limit.retryAfterSeconds));
          sendJson(res, 429, { error: "Rate limit exceeded. Retry shortly." });
          return;
        }

        const blueprint = await generateBlueprint(
          {
            teamId: teamId.slice(0, 64),
            teamName: teamName.slice(0, 80),
            problemStatement: problemStatement.slice(0, 2000),
            projectId: options.projectId,
          },
          { geminiProvider: options.geminiProvider },
        );
        await options.store.saveBlueprint(blueprint);
        sendJson(res, 201, { blueprint });
        return;
      }

      if (method === "POST" && url.pathname === "/api/triage") {
        const body = await readJsonBody(req);
        const errorText = typeof body.errorText === "string" ? body.errorText.trim() : "";
        if (!errorText) {
          sendJson(res, 400, { error: "errorText is required." });
          return;
        }

        const errors = parseErrors(errorText);
        const suggestions = generateFixSuggestions(errors);
        const debugSteps = generateDebugSteps(errors);
        const fixes = await options.store.listFixes();
        const sharedMatches = fixes.filter((fix) => matchesFix(errorText, fix)).slice(0, 5);

        sendJson(res, 200, { errors, suggestions, debugSteps, sharedMatches });
        return;
      }

      if (method === "POST" && url.pathname === "/api/fixes") {
        if (options.joinCode && req.headers["x-byoa-join-code"] !== options.joinCode) {
          sendJson(res, 401, { error: "Invalid or missing event join code." });
          return;
        }

        const body = await readJsonBody(req);
        const teamId = typeof body.teamId === "string" ? body.teamId.trim() : "";
        const signature = typeof body.signature === "string" ? body.signature.trim() : "";
        const verifiedFix = typeof body.verifiedFix === "string" ? body.verifiedFix.trim() : "";
        const command = typeof body.command === "string" ? body.command.trim() : "";

        if (!teamId || signature.length < 3 || verifiedFix.length < 5) {
          sendJson(res, 400, {
            error: "teamId, signature (min 3 chars), and verifiedFix (min 5 chars) are required.",
          });
          return;
        }

        const parsed = parseErrors(`${signature} ${body.errorSample ?? ""}`);
        const record: ErrorFixRecord = {
          id: randomUUID(),
          teamId: teamId.slice(0, 64),
          signature: signature.slice(0, 120),
          category: parsed[0]?.category ?? "cloud",
          errorSample:
            typeof body.errorSample === "string"
              ? body.errorSample.trim().slice(0, 500)
              : signature,
          verifiedFix: verifiedFix.slice(0, 1000),
          command: command ? command.slice(0, 300) : undefined,
          createdAt: new Date().toISOString(),
        };

        await options.store.saveFix(record);
        sendJson(res, 201, { fix: record });
        return;
      }

      sendJson(res, 404, { error: "Not found" });
    } catch (error) {
      if (error instanceof Error && error.message === "BODY_TOO_LARGE") {
        sendJson(res, 413, { error: "Request body exceeds 64 KB limit." });
        return;
      }
      if (error instanceof Error && error.message === "INVALID_JSON") {
        sendJson(res, 400, { error: "Request body must be valid JSON." });
        return;
      }
      console.error("BYOA Hub error:", error);
      sendJson(res, 500, {
        error: error instanceof Error ? error.message : "Internal server error",
      });
    }
  });
}

async function startFromEnv(): Promise<void> {
  const port = Number.parseInt(process.env.PORT || "8080", 10);
  const projectId = process.env.GOOGLE_CLOUD_PROJECT || "byoa-agent-blr";
  const storageMode = process.env.BYOA_STORAGE === "firestore" ? "firestore" : "file";
  const dataFile = process.env.BYOA_DATA_FILE || path.resolve(process.cwd(), ".byoa-hub-data.json");

  const store: HubStore =
    storageMode === "firestore" ? new FirestoreHubStore({ projectId }) : new FileHubStore(dataFile);

  const geminiProvider = new GeminiProvider();
  await geminiProvider.initialize({
    apiKey: process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY,
    model: process.env.GEMINI_MODEL || "gemini-3.8-flash",
  });

  const server = createHubServer({
    store,
    projectId,
    geminiProvider,
    joinCode: process.env.BYOA_JOIN_CODE || undefined,
  });

  server.listen(port, "0.0.0.0", () => {
    console.log(
      `BYOA Event Hub listening on http://0.0.0.0:${port} (project=${projectId}, store=${store.mode}, ai=${geminiProvider.isConfigured() ? "gemini" : "template"})`,
    );
  });
}

const isEntrypoint =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isEntrypoint) {
  startFromEnv().catch((error) => {
    console.error("Failed to start BYOA Event Hub:", error);
    process.exit(1);
  });
}

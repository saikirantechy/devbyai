/**
 * Persistence and per-team rate limiting for BYOA Event Hub.
 *
 * Supports:
 * - FileHubStore: local JSON file persistence (single-instance / workshop dev)
 * - FirestoreHubStore: Cloud Firestore REST API (multi-instance Cloud Run)
 */

import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export interface BlueprintRecord {
  id: string;
  teamId: string;
  teamName: string;
  problemStatement: string;
  title: string;
  summary: string;
  recommendedStack: string[];
  milestones: string[];
  envExample: string;
  validationCommands: string[];
  deployCommand: string;
  mode: "gemini" | "template";
  model?: string;
  createdAt: string;
}

export interface ErrorFixRecord {
  id: string;
  teamId: string;
  signature: string;
  category: string;
  errorSample: string;
  verifiedFix: string;
  command?: string;
  createdAt: string;
}

export interface HubStore {
  readonly mode: "file" | "firestore";
  listBlueprints(): Promise<BlueprintRecord[]>;
  saveBlueprint(record: BlueprintRecord): Promise<void>;
  listFixes(): Promise<ErrorFixRecord[]>;
  saveFix(record: ErrorFixRecord): Promise<void>;
}

interface PersistedData {
  blueprints: BlueprintRecord[];
  fixes: ErrorFixRecord[];
}

export class FileHubStore implements HubStore {
  readonly mode = "file" as const;
  private filePath: string;
  private loaded = false;
  private data: PersistedData = { blueprints: [], fixes: [] };

  constructor(filePath: string) {
    this.filePath = filePath;
  }

  private async ensureLoaded(): Promise<void> {
    if (this.loaded) return;
    try {
      const raw = await readFile(this.filePath, "utf-8");
      const parsed = JSON.parse(raw) as Partial<PersistedData>;
      this.data = {
        blueprints: Array.isArray(parsed.blueprints) ? parsed.blueprints : [],
        fixes: Array.isArray(parsed.fixes) ? parsed.fixes : [],
      };
    } catch {
      this.data = { blueprints: [], fixes: [] };
    }
    this.loaded = true;
  }

  private async persist(): Promise<void> {
    await mkdir(path.dirname(this.filePath), { recursive: true });
    await writeFile(this.filePath, `${JSON.stringify(this.data, null, 2)}\n`, "utf-8");
  }

  async listBlueprints(): Promise<BlueprintRecord[]> {
    await this.ensureLoaded();
    return [...this.data.blueprints].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async saveBlueprint(record: BlueprintRecord): Promise<void> {
    await this.ensureLoaded();
    this.data.blueprints.unshift(record);
    this.data.blueprints = this.data.blueprints.slice(0, 500);
    await this.persist();
  }

  async listFixes(): Promise<ErrorFixRecord[]> {
    await this.ensureLoaded();
    return [...this.data.fixes].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async saveFix(record: ErrorFixRecord): Promise<void> {
    await this.ensureLoaded();
    this.data.fixes.unshift(record);
    this.data.fixes = this.data.fixes.slice(0, 500);
    await this.persist();
  }
}

interface FirestoreField {
  stringValue?: string;
  arrayValue?: { values?: Array<{ stringValue?: string }> };
}

interface FirestoreDoc {
  name?: string;
  fields?: Record<string, FirestoreField>;
}

function toStringArrayField(values: string[]): FirestoreField {
  return {
    arrayValue: {
      values: values.map((value) => ({ stringValue: value })),
    },
  };
}

function fromStringArrayField(field?: FirestoreField): string[] {
  return (field?.arrayValue?.values ?? [])
    .map((item) => item.stringValue)
    .filter((item): item is string => typeof item === "string");
}

function fromStringField(field?: FirestoreField): string {
  return field?.stringValue ?? "";
}

export class FirestoreHubStore implements HubStore {
  readonly mode = "firestore" as const;
  private projectId: string;
  private baseUrl: string;
  private fetchFn: typeof fetch;
  private tokenProvider?: () => Promise<string>;

  constructor(options: {
    projectId: string;
    databaseId?: string;
    fetchFn?: typeof fetch;
    tokenProvider?: () => Promise<string>;
  }) {
    this.projectId = options.projectId;
    const db = options.databaseId || "(default)";
    this.baseUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(options.projectId)}/databases/${encodeURIComponent(db)}/documents`;
    this.fetchFn = options.fetchFn ?? fetch;
    this.tokenProvider = options.tokenProvider;
  }

  private async getAccessToken(): Promise<string> {
    if (this.tokenProvider) return this.tokenProvider();
    if (process.env.GOOGLE_CLOUD_ACCESS_TOKEN) return process.env.GOOGLE_CLOUD_ACCESS_TOKEN;

    // Cloud Run / GCE metadata server token retrieval
    const response = await this.fetchFn(
      "http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/token",
      { headers: { "Metadata-Flavor": "Google" } },
    );
    if (!response.ok) {
      throw new Error(
        `Failed to fetch metadata access token for Firestore (HTTP ${response.status}) on project ${this.projectId}.`,
      );
    }
    const payload = (await response.json()) as { access_token?: string };
    if (!payload.access_token) {
      throw new Error("Metadata server returned no access_token for Firestore.");
    }
    return payload.access_token;
  }

  private async request<T>(suffix: string, init?: RequestInit): Promise<T> {
    const token = await this.getAccessToken();
    const response = await this.fetchFn(`${this.baseUrl}/${suffix}`, {
      ...init,
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        ...(init?.headers ?? {}),
      },
    });
    if (!response.ok) {
      const detail = (await response.text()).slice(0, 300);
      throw new Error(`Firestore request failed (HTTP ${response.status}): ${detail}`);
    }
    return (await response.json()) as T;
  }

  async listBlueprints(): Promise<BlueprintRecord[]> {
    const data = await this.request<{ documents?: FirestoreDoc[] }>("byoa_blueprints?pageSize=200");
    return (data.documents ?? [])
      .map((doc) => {
        const f = doc.fields ?? {};
        const modeVal = fromStringField(f.mode) === "gemini" ? "gemini" : "template";
        return {
          id: fromStringField(f.id),
          teamId: fromStringField(f.teamId),
          teamName: fromStringField(f.teamName),
          problemStatement: fromStringField(f.problemStatement),
          title: fromStringField(f.title),
          summary: fromStringField(f.summary),
          recommendedStack: fromStringArrayField(f.recommendedStack),
          milestones: fromStringArrayField(f.milestones),
          envExample: fromStringField(f.envExample),
          validationCommands: fromStringArrayField(f.validationCommands),
          deployCommand: fromStringField(f.deployCommand),
          mode: modeVal,
          model: fromStringField(f.model) || undefined,
          createdAt: fromStringField(f.createdAt),
        } satisfies BlueprintRecord;
      })
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async saveBlueprint(record: BlueprintRecord): Promise<void> {
    const fields: Record<string, FirestoreField> = {
      id: { stringValue: record.id },
      teamId: { stringValue: record.teamId },
      teamName: { stringValue: record.teamName },
      problemStatement: { stringValue: record.problemStatement },
      title: { stringValue: record.title },
      summary: { stringValue: record.summary },
      recommendedStack: toStringArrayField(record.recommendedStack),
      milestones: toStringArrayField(record.milestones),
      envExample: { stringValue: record.envExample },
      validationCommands: toStringArrayField(record.validationCommands),
      deployCommand: { stringValue: record.deployCommand },
      mode: { stringValue: record.mode },
      createdAt: { stringValue: record.createdAt },
    };
    if (record.model) fields.model = { stringValue: record.model };

    await this.request(`byoa_blueprints?documentId=${encodeURIComponent(record.id)}`, {
      method: "POST",
      body: JSON.stringify({ fields }),
    });
  }

  async listFixes(): Promise<ErrorFixRecord[]> {
    const data = await this.request<{ documents?: FirestoreDoc[] }>("byoa_fixes?pageSize=200");
    return (data.documents ?? [])
      .map((doc) => {
        const f = doc.fields ?? {};
        return {
          id: fromStringField(f.id),
          teamId: fromStringField(f.teamId),
          signature: fromStringField(f.signature),
          category: fromStringField(f.category),
          errorSample: fromStringField(f.errorSample),
          verifiedFix: fromStringField(f.verifiedFix),
          command: fromStringField(f.command) || undefined,
          createdAt: fromStringField(f.createdAt),
        } satisfies ErrorFixRecord;
      })
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async saveFix(record: ErrorFixRecord): Promise<void> {
    const fields: Record<string, FirestoreField> = {
      id: { stringValue: record.id },
      teamId: { stringValue: record.teamId },
      signature: { stringValue: record.signature },
      category: { stringValue: record.category },
      errorSample: { stringValue: record.errorSample },
      verifiedFix: { stringValue: record.verifiedFix },
      createdAt: { stringValue: record.createdAt },
    };
    if (record.command) fields.command = { stringValue: record.command };

    await this.request(`byoa_fixes?documentId=${encodeURIComponent(record.id)}`, {
      method: "POST",
      body: JSON.stringify({ fields }),
    });
  }
}

export class RateLimiter {
  private readonly maxRequests: number;
  private readonly windowMs: number;
  private buckets = new Map<string, { count: number; resetAt: number }>();

  constructor(maxRequests = 20, windowMs = 60_000) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
  }

  check(key: string, now = Date.now()): { allowed: boolean; retryAfterSeconds: number } {
    const existing = this.buckets.get(key);
    if (!existing || now >= existing.resetAt) {
      this.buckets.set(key, { count: 1, resetAt: now + this.windowMs });
      return { allowed: true, retryAfterSeconds: 0 };
    }

    if (existing.count >= this.maxRequests) {
      return {
        allowed: false,
        retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
      };
    }

    existing.count += 1;
    return { allowed: true, retryAfterSeconds: 0 };
  }
}

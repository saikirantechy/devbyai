# BYOA Event Hub (`@devbyai/byoa-hub`)

A lightweight Cloud Run–ready web hub for hackathons, meetups, and workshops (~100 attendees in a room).

## Features

- **Problem Statement → MVP Blueprint (`POST /api/blueprints`)**: Uses `GeminiProvider` (`gemini-3.8-flash`) when `GOOGLE_API_KEY` or `GEMINI_API_KEY` is configured; otherwise returns a clearly labeled deterministic starter template (`mode: "template"`).
- **Instant Error Triage (`POST /api/triage`)**: Reuses `@devbyai/agents` (`parseErrors`, `generateFixSuggestions`, `generateDebugSteps`) including Google Cloud error recognition (`SERVICE_DISABLED`, `PERMISSION_DENIED`, `UNAUTHENTICATED`, `RESOURCE_EXHAUSTED`, `PROJECT_NOT_SET`) and matches verified room fixes.
- **Shared Error→Fix Memory (`GET`/`POST /api/fixes`)**: When team #1 resolves an error, teams #2–#100 immediately see the verified fix.
- **Per-team rate limiting** & optional event join code (`BYOA_JOIN_CODE`) to protect shared API quotas.
- **Zero extra runtime dependencies**: Built with Node.js HTTP and bundled with `tsup`.

## Local Run

From the repository root:

```sh
pnpm --filter @devbyai/byoa-hub build
pnpm --filter @devbyai/byoa-hub start
```

Open `http://localhost:8080` (health check at `http://localhost:8080/api/health`; `/health` and `/healthz` also respond locally, while `/api/health` works on Cloud Run where `/healthz` is reserved).

## Environment Variables

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `8080` | HTTP port (Cloud Run standard) |
| `GOOGLE_CLOUD_PROJECT` | `byoa-agent-blr` | Project ID shown in blueprints |
| `GOOGLE_API_KEY` / `GEMINI_API_KEY` | unset | Enables live Gemini blueprint generation |
| `GEMINI_MODEL` | `gemini-3.8-flash` | Gemini model ID override |
| `BYOA_STORAGE` | `file` | `file` (local JSON) or `firestore` (Cloud Run multi-instance) |
| `BYOA_DATA_FILE` | `.byoa-hub-data.json` | JSON path when `BYOA_STORAGE=file` |
| `BYOA_JOIN_CODE` | unset | Optional event join code required for submissions |

## Deploy to Cloud Run (`byoa-agent-blr`)

```sh
pnpm --filter @devbyai/byoa-hub build
gcloud run deploy byoa-hub \
  --source apps/byoa-hub \
  --project=byoa-agent-blr \
  --region=asia-south1 \
  --allow-unauthenticated \
  --set-env-vars="GOOGLE_CLOUD_PROJECT=byoa-agent-blr,BYOA_STORAGE=firestore"
```

Store `GEMINI_API_KEY` in Secret Manager instead of plain env vars for production events.

# Capstone Project Blueprint: **VaultFlow**

> **One-Liner:** A multi-tenant, event-driven B2B **Document Ingestion, Async Processing, Approval Workflow & Real-Time Audit Platform**.  
> **Why This Project:** Unlike toy e-commerce or todo clones, VaultFlow naturally forces every ₹25 LPA+ engineering primitive—presigned S3 uploads, Node.js streams & worker threads, PostgreSQL locking & transactional outbox, Redis rate-limiting & caching, BullMQ/SQS queues with DLQ, WebSockets scaled via Redis Pub/Sub, RBAC, and AWS observability.

---

## 1. Business Problem & Core User Flows

Teams (legal, finance, operations) upload large PDFs, contracts, and CSV batch files, run automated extraction/validation pipelines, route documents through multi-step approvals, track tamper-evident audit logs, and receive real-time UI updates + signed webhooks in external systems.

### Core Capabilities
1. **Multi-Tenant Organizations & RBAC:** Users belong to organizations with roles (`OWNER`, `ADMIN`, `REVIEWER`, `VIEWER`). Strict tenant isolation on every query.
2. **Direct-to-S3 File Ingestion:** Client requests an upload ticket → backend checks org storage quota (with row locking) & generates S3 Presigned URL → client uploads directly to S3 → backend verifies upload magic bytes/metadata and triggers async processing.
3. **Async Processing Pipeline (Streams + Worker Threads + Queues):**
   - Extracts PDF metadata / text snippets or parses large CSVs using **Node.js Streams** (constant memory footprint, no OOM).
   - Offloads CPU-heavy hashing/thumbnailing/parsing to **Worker Threads**.
   - Orchestrated via **BullMQ (Redis)** locally and **AWS SQS** adapter in cloud, with exponential backoff retries and **Dead Letter Queue (DLQ)**.
4. **State Machine & Concurrency-Safe Approvals:**
   - Document lifecycle: `DRAFT -> UPLOADED -> PROCESSING -> IN_REVIEW -> APPROVED | REJECTED | FAILED`.
   - Uses **Optimistic Locking (`version` column)** + **Idempotency Keys** so double-clicks or concurrent reviewer actions never corrupt state or double-charge quotas.
5. **Event-Driven Outbox & Signed Webhooks:**
   - State changes write to `outbox_events` in the **same DB transaction** as business state.
   - Outbox relay worker publishes events to internal **WebSocket notifications** (via Redis Pub/Sub) and external **Webhook endpoints** signed with `HMAC-SHA256`.
6. **High-Scale Dashboard & Full-Text Search:**
   - Next.js App Router dashboard with RSC initial load, TanStack Query optimistic updates, PostgreSQL `tsvector` + `GIN` index search, cursor-based pagination, and **virtualized table** rendering 10,000+ audit events smoothly.

---

## 2. Architecture Diagram

```text
                    +-----------------------------------+
                    |   Next.js 15 (App Router, TS)     |
                    |  RSC + TanStack Query + Socket.IO |
                    +--------+---------------+----------+
                             | HTTPS         | WSS (Real-Time)
                             v               v
+-----------------------------------------------------------------------+
|                     AWS Application Load Balancer / Nginx             |
+-----------------------------------+-----------------------------------+
                                    |
          +-------------------------+-------------------------+
          |                                                   |
          v                                                   v
+-----------------------------+               +-----------------------------+
|  Node.js API Server (TS)    |               |  Node.js API Server (TS)    |
|  Express + Layered Arch     |               |  Express + Layered Arch     |
|  - Auth/RBAC + Rate Limiter |               |  - Auth/RBAC + Rate Limiter |
|  - Presigned S3 URLs        |               |  - Socket.IO Server         |
+------+---------+------------+               +------+---------+------------+
       |         |                                   |         |
       |         +---------------+   +---------------+         |
       |                         |   |                         |
       v                         v   v                         v
+--------------------+    +-----------------+    +--------------------------+
|  PostgreSQL (RDS)  |    |  Redis Cluster  |    |   AWS S3 (Object Store)  |
|  - Domain Tables   |    |  - Cache-Aside  |    |   - Raw & Processed Docs |
|  - Outbox Events   |    |  - Rate Limits  |    |   - Presigned Uploads    |
|  - GIN Search Idx  |    |  - Pub/Sub      |    +------------+-------------+
+---------+----------+    |  - BullMQ       |                 ^
          |               +--------+--------+                 |
          |                        |                          |
          |  Outbox Poller         | Jobs (Process / Webhook) |
          +----------------------->+<-------------------------+
                                   |
                                   v
                    +-------------------------------+
                    |   Background Worker Service   |
                    |   - Streams + Worker Threads  |
                    |   - Retry + Exponential Back  |
                    |   - Dead Letter Queue (DLQ)   |
                    +-------------------------------+
```

---

## 3. Technology Decisions & Alternatives (Interview Defense)

| Layer | Chosen Stack | Why Chosen | Alternatives & Trade-offs |
| :--- | :--- | :--- | :--- |
| **Language** | **TypeScript (Strict)** | Shared types across API/Worker/Frontend, discriminated unions for domain errors, compile-time safety | Plain JS (faster start, brittle at scale); Go/Java (better raw CPU throughput, splits stack in 12 weeks) |
| **Frontend** | **Next.js (App Router) + Tailwind + TanStack Query** | Demonstrates SSR, RSC, streaming, client cache invalidation, optimistic UI | Vite + React SPA (simpler, lacks SSR/RSC patterns tested at ₹25L+); Remix (similar SSR strengths, smaller ecosystem) |
| **Backend** | **Express.js + Clean Layered Architecture + Zod** | Forces you to implement DI, middleware, error handling, and boundaries yourself instead of hiding behind framework magic | **NestJS** (great enterprise conventions/DI out of the box—studied comparatively in Week 5); **Fastify** (faster schema serialization, smaller ecosystem) |
| **Database** | **PostgreSQL (`pg` + Drizzle or Prisma)** | Industry standard for ACID, MVCC, `FOR UPDATE`, JSONB, `tsvector` GIN full-text search, CTEs/window functions. Note: Use `pg` or Drizzle so you write/see real SQL | **MongoDB** (flexible schema, weaker multi-document relational joins & transaction ergonomics—covered comparatively in Week 4) |
| **Cache / Queue** | **Redis + BullMQ (+ SQS adapter)** | Redis solves caching, sliding-window rate limiting, distributed locks, Pub/Sub, and job queues with minimal ops overhead | **RabbitMQ** (rich AMQP routing); **Kafka** (high-throughput event log replay—overkill for single-team MVP, covered in HLD) |
| **Real-Time** | **Socket.IO + Redis Pub/Sub Adapter** | Handles reconnection, rooms (`org:<id>`), and multi-instance fanout out of the box | **SSE** (simpler HTTP-only server->client push, great if bidirectional not needed); **Raw `ws`** (lighter, requires manual rooms/heartbeat) |
| **Testing** | **Vitest + Supertest + Testcontainers + Playwright** | Real Postgres/Redis containers in integration tests eliminate fake-mock lies | Jest (slower TS setup); SQLite in-memory tests (misses Postgres locking/JSONB/index bugs) |
| **Observability** | **Pino + `AsyncLocalStorage` + OpenTelemetry/Prometheus** | Zero-overhead structured JSON logs with automatic `requestId`/`orgId` tracing | `console.log` (unsearchable, blocking); Winston (heavier) |

---

## 4. Production Monorepo Folder Structure

```text
vaultflow/
├── apps/
│   ├── web/                        # Next.js App Router frontend
│   │   ├── app/                    # Routes (SSG marketing, SSR share, RSC dashboard)
│   │   ├── features/               # Feature modules (documents, approvals, audit, auth)
│   │   ├── components/             # Reusable UI primitives + accessible components
│   │   └── lib/                    # TanStack Query client, API client, socket hook
│   ├── api/                        # Express + TS HTTP & WebSocket API
│   │   ├── src/
│   │   │   ├── config/             # Env validation (Zod), DB/Redis clients
│   │   │   ├── common/             # Errors, Result type, logger, AsyncLocalStorage, DI
│   │   │   ├── middleware/         # Auth, RBAC guard, Rate Limiter, Idempotency, Error handler
│   │   │   ├── modules/            # Domain modules (auth, orgs, documents, approvals, webhooks)
│   │   │   │   └── documents/
│   │   │   │       ├── document.controller.ts
│   │   │   │       ├── document.service.ts
│   │   │   │       ├── document.repository.ts
│   │   │       │       ├── document.policy.ts
│   │   │       │       └── document.schema.ts
│   │   │   └── server.ts           # Graceful shutdown (SIGTERM/SIGINT)
│   └── worker/                     # Dedicated background worker process
│       ├── src/
│       │   ├── processors/         # File stream processor, Worker Thread CPU tasks, Webhook sender
│       │   ├── outbox-relay.ts     # Polls/claims outbox_events safely (SKIP LOCKED)
│       │   └── dlq-handler.ts      # Dead-letter inspection & replay
├── packages/
│   └── shared/                     # Shared TS contracts, Zod schemas, state-machine types
├── infra/
│   ├── docker/                     # Multi-stage Dockerfiles (api, worker, web)
│   ├── nginx/                      # Reverse proxy + rate limit + WSS config
│   └── migrations/                 # Versioned SQL migrations
├── docker-compose.yml              # Local Postgres, Redis, LocalStack/MinIO, API, Worker, Web
└── .github/workflows/ci.yml        # Lint, typecheck, unit/integration tests, Docker build
```

---

## 5. Core PostgreSQL Schema Highlights

- `organizations (id, name, slug, storage_quota_bytes, storage_used_bytes, plan, created_at)`
- `users (id, email, password_hash, oauth_provider, oauth_id, created_at)`
- `memberships (id, org_id, user_id, role, created_at)` — `UNIQUE(org_id, user_id)`
- `refresh_tokens (id, user_id, family_id, token_hash, expires_at, revoked_at)` — detects token theft via family revocation
- `documents (id, org_id, uploader_id, title, s3_key, mime_type, size_bytes, status, version, search_vector, created_at, updated_at)`
  - Indexes: `(org_id, status, created_at DESC, id DESC)` for cursor pagination; `GIN(search_vector)` for full-text search
- `document_approvals (id, document_id, reviewer_id, decision, comment, decided_at)`
- `audit_logs (id, org_id, actor_id, action, entity_type, entity_id, metadata_jsonb, created_at)` — partitioned/indexed by `(org_id, created_at DESC)`
- `outbox_events (id, aggregate_type, aggregate_id, event_type, payload, status, retry_count, next_retry_at, created_at)` — polled with `FOR UPDATE SKIP LOCKED`
- `idempotency_keys (key, org_id, request_hash, response_status, response_body, expires_at)`

---

## 6. Week-by-Week Capstone Build Plan

| Week | Capstone Milestone | Key Engineering Concepts Exercised |
| :---: | :--- | :--- |
| **Week 1** | Repo setup, strict TS config, shared `Result<T, E>` & error classes, custom `AsyncLocalStorage` request logger | TS generics/narrowing, execution context, clean module structure |
| **Week 2** | **Auth & Multi-Tenant RBAC:** Signup/login, Argon2/bcrypt, JWT + Refresh rotation (reuse detection), OAuth2 stub/Google, Org memberships & RBAC middleware | Security, cookies vs tokens, middleware pipeline, policy pattern |
| **Week 3** | **PostgreSQL Core & Migrations:** Schema migrations, `pg.Pool`, Repository pattern, Documents CRUD, cursor pagination, `EXPLAIN ANALYZE` | SQL joins, composite indexes, parameterized queries, pooling |
| **Week 4** | **Concurrency & Caching:** Quota deduction with `SELECT FOR UPDATE`, Optimistic Locking (`version`) on approvals, Idempotency Key middleware, Redis cache-aside & sliding-window rate limiter | Transactions, isolation levels, race conditions, Redis atomic ops |
| **Week 5** | **Clean LLD Refactor:** Refactor services with Strategy (storage/notification providers), Factory, State pattern for document lifecycle, DI container, NestJS comparison doc | SOLID, Design Patterns, testability, Express vs NestJS |
| **Week 6** | **File Uploads & Streams:** Presigned S3/MinIO uploads, magic-byte validation, Node.js Readable/Transform Streams for CSV/log parsing, Worker Thread SHA-256/PDF processor | Streams, backpressure, off-loading CPU from event loop |
| **Week 7** | **Event-Driven Queues & Real-Time:** Transactional Outbox + `SKIP LOCKED` relay, BullMQ workers with retries/DLQ, Signed HMAC Webhooks, Socket.IO + Redis Pub/Sub live progress | Outbox pattern, at-least-once delivery, WebSocket horizontal scaling |
| **Week 8** | **Next.js App Router Core:** SSG landing, SSR public doc preview, RSC authenticated workspace, Auth cookie session handling, accessible reusable UI library | RSC vs Client boundaries, SSR hydration, TypeScript forms |
| **Week 9** | **Frontend Scale & Polish:** TanStack Query caching & optimistic approvals, Virtualized 10k-row audit log table, URL-synced search/filters, Core Web Vitals optimization | Virtualization, memoization, code splitting, React Query patterns |
| **Week 10** | **Testing, Observability & Containerization:** Vitest unit tests, Supertest + Testcontainers integration tests, Playwright E2E flow, Pino + `/metrics` + healthchecks, Docker Compose + Nginx | Testing pyramid, graceful shutdown, multi-stage Docker |
| **Week 11** | **AWS Production Deployment & CI/CD:** GitHub Actions CI/CD, AWS EC2/ECS + RDS + ElastiCache + S3 + SQS + CloudWatch logs/alarms, Load testing (`k6`/`autocannon`) & bottleneck fix | AWS architecture, production debugging, latency profiling |
| **Week 12** | **Documentation, Architecture Defense & Demo:** Architecture Decision Records (ADRs), HLD/LLD diagram pack, 3-minute demo video, resume bullets backed by metrics | Technical storytelling, trade-off defense |

import type { ArchNode, HldProblem, LldProblem, MachineCodingDrill } from './types';

export const VAULTFLOW_SUMMARY = {
  name: 'VaultFlow',
  tagline: 'Multi-tenant document ingestion, async processing, approval workflow & real-time audit platform',
  problem:
    'Legal, finance, and operations teams upload large PDFs and CSV batches, run automated validation/extraction pipelines, route documents through concurrency-safe multi-step approvals, and receive real-time UI updates plus HMAC-signed webhooks.',
};

export const ARCH_NODES: ArchNode[] = [
  {
    id: 'web',
    layer: 'Frontend',
    name: 'Next.js 15 App Router',
    tech: 'React 19 · TypeScript · TanStack Query · @tanstack/react-virtual',
    role: 'SSG marketing, SSR public share links, RSC workspace shell, optimistic approval mutations, and 10k-row virtualized audit logs.',
    whyChosen: 'Demonstrates RSC vs Client serialization boundaries, SSR hydration hygiene, and 60fps UI scale.',
    alternatives: 'Vite + React SPA (simpler, misses SSR/RSC patterns); Remix (smaller hiring footprint in India).',
    pitfall: 'Leaking server secrets across "use client" boundaries or re-fetching everything via naive useEffect.',
  },
  {
    id: 'gateway',
    layer: 'Edge & Proxy',
    name: 'ALB / Nginx Reverse Proxy',
    tech: 'HTTPS TLS · WebSocket Upgrade · Compression',
    role: 'Terminates TLS, routes /api/* and /socket.io/* across stateless Node API replicas, and enforces request size limits.',
    whyChosen: 'Required in production to scale Node instances horizontally and proxy WebSocket upgrade headers cleanly.',
    alternatives: 'AWS API Gateway (managed, higher per-million-request cost and WebSocket limits).',
    pitfall: 'Forgetting Upgrade & Connection headers in Nginx, causing Socket.IO to fall back to HTTP long-polling.',
  },
  {
    id: 'api',
    layer: 'Backend API',
    name: 'Express + TypeScript Layered API',
    tech: 'Express · Zod · AsyncLocalStorage · Pino · Socket.IO',
    role: 'Handles JWT + Refresh Rotation, multi-tenant RBAC guards, Redis Lua rate limiting, Idempotency-Key checks, and S3 Presigned URLs.',
    whyChosen: 'Forces you to build DI, error boundaries, and layered architecture explicitly rather than hiding behind framework magic.',
    alternatives: 'NestJS (enterprise IoC/modules—documented in Week 5 ADR); Fastify (higher raw JSON throughput).',
    pitfall: 'Blocking the event loop with synchronous crypto/PDF parsing or buffering 100MB uploads in Express memory.',
  },
  {
    id: 'postgres',
    layer: 'Primary Store',
    name: 'PostgreSQL (RDS)',
    tech: 'pg.Pool · Raw SQL Migrations · GIN Full-Text · MVCC Locking',
    role: 'Stores multi-tenant state, enforces quota with SELECT FOR UPDATE, optimistic approval versions, and transactional outbox_events.',
    whyChosen: 'Industry benchmark for ACID guarantees, composite/partial/GIN indexing, CTEs, and window functions.',
    alternatives: 'MongoDB (weaker multi-entity relational joins and transaction ergonomics—compared in Week 3).',
    pitfall: 'OFFSET pagination degrading at deep pages, unindexed foreign keys, or N+1 query loops.',
  },
  {
    id: 'redis',
    layer: 'Cache & Coordination',
    name: 'Redis Cluster (ElastiCache)',
    tech: 'Lua Scripts · Sorted Sets · Pub/Sub · BullMQ',
    role: 'Powers Cache-Aside with TTL jitter, atomic sliding-window rate limits, Socket.IO multi-instance Pub/Sub adapter, and BullMQ queues.',
    whyChosen: 'Solves caching, rate limiting, WS fanout, and job queuing with minimal operational footprint.',
    alternatives: 'RabbitMQ for AMQP routing; Kafka for multi-consumer event replay (covered in HLD).',
    pitfall: 'Hot-key cache stampede on expiry or non-atomic GET+INCR rate checks across replicas.',
  },
  {
    id: 's3',
    layer: 'Object Storage',
    name: 'AWS S3 / MinIO',
    tech: 'Presigned PUT URLs · CORS · Magic-Byte Verification',
    role: 'Clients upload large documents directly to S3, bypassing API memory; workers stream objects for processing.',
    whyChosen: 'Decouples heavy binary traffic from stateless API containers and scales storage cheaply.',
    alternatives: 'Streaming through Node API to disk (creates memory/disk bottlenecks and breaks horizontal scaling).',
    pitfall: 'Trusting client-supplied Content-Type headers instead of inspecting magic bytes before processing.',
  },
  {
    id: 'worker',
    layer: 'Async Pipeline',
    name: 'Background Worker Service',
    tech: 'Outbox Relay (SKIP LOCKED) · Streams · Worker Threads · DLQ',
    role: 'Polls outbox_events, processes CSV/PDF streams via Worker Threads, delivers HMAC-SHA256 webhooks with jitter retries, and isolates DLQ failures.',
    whyChosen: 'Eliminates dual-write bugs and keeps heavy CPU/webhook retries isolated from user-facing API latency.',
    alternatives: 'AWS Lambda + SQS (great for bursty short jobs; covered in Week 11).',
    pitfall: 'Dual-writing DB + Queue outside a transaction, or missing Dead Letter Queues for poison-pill payloads.',
  },
];

export const SCHEMA_TABLES = [
  {
    name: 'organizations & memberships',
    columns: 'organizations(id, slug, storage_quota_bytes, storage_used_bytes) · memberships(org_id, user_id, role)',
    engineeringNote: 'UNIQUE(org_id, user_id); storage_used_bytes updated under SELECT FOR UPDATE to stop concurrent upload quota bypass.',
  },
  {
    name: 'refresh_tokens',
    columns: 'id, user_id, family_id, token_hash, expires_at, revoked_at',
    engineeringNote: 'Hashed token rotation with family_id; replaying a rotated token immediately revokes the entire family.',
  },
  {
    name: 'documents & document_approvals',
    columns: 'documents(id, org_id, status, version, search_vector, created_at) · approvals(doc_id, reviewer_id, decision)',
    engineeringNote: 'Composite index (org_id, status, created_at DESC, id DESC) for O(log N) keyset pagination; GIN(search_vector); optimistic version check.',
  },
  {
    name: 'audit_logs',
    columns: 'id, org_id, actor_id, action, entity_type, entity_id, metadata_jsonb, created_at',
    engineeringNote: 'Append-only tenant audit log indexed on (org_id, created_at DESC) powering the 10k-row virtualized frontend table.',
  },
  {
    name: 'outbox_events & idempotency_keys',
    columns: 'outbox_events(id, event_type, payload, status, next_retry_at) · idempotency_keys(key, org_id, request_hash, response)',
    engineeringNote: 'Written inside the business transaction; worker claims batches safely using FOR UPDATE SKIP LOCKED.',
  },
];

export const CAPSTONE_BUILD_PLAN = [
  { week: 1, milestone: 'Monorepo setup, strict TS, Result<T, E>, AsyncLocalStorage Pino logger, global error middleware' },
  { week: 2, milestone: 'Multi-tenant Auth (JWT + HttpOnly refresh rotation + reuse detection), Org creation, RBAC middleware' },
  { week: 3, milestone: 'SQL migrations, pg.Pool repositories, Document CRUD, keyset cursor pagination, GIN full-text search' },
  { week: 4, milestone: 'Quota locking (FOR UPDATE), optimistic approval version, Idempotency-Key, Redis cache & Lua rate limiter' },
  { week: 5, milestone: 'Clean DI container, StorageAdapter/Strategy refactor, Document State Machine, Express vs NestJS ADR' },
  { week: 6, milestone: 'Presigned S3/MinIO uploads, magic-byte validation, Node.js Transform Streams & Worker Thread CPU pool' },
  { week: 7, milestone: 'Transactional Outbox (SKIP LOCKED), BullMQ workers + DLQ, HMAC Webhooks, Socket.IO + Redis Pub/Sub' },
  { week: 8, milestone: 'Next.js App Router UI: SSG landing, SSR share route, RSC dashboard, S3 upload progress, live WebSockets' },
  { week: 9, milestone: 'TanStack Query infinite scroll, optimistic approvals + rollback, 10k-row virtualized audit table' },
  { week: 10, milestone: 'Vitest + Testcontainers (Postgres/Redis) + Playwright E2E, multi-stage Docker + Nginx, Prometheus /metrics' },
  { week: 11, milestone: 'Live AWS deployment over HTTPS, GitHub Actions CI/CD, CloudWatch alarms, k6 load-test benchmarks' },
  { week: 12, milestone: 'ADRs, architecture diagrams, seeded recruiter demo account, and 3-minute walkthrough video' },
];

export const LLD_PROBLEMS: LldProblem[] = [
  { id: 'lld-1', number: 1, title: 'Parking Lot System', patterns: 'Factory · Strategy · DI', scope: 'Multi-floor spots, vehicle sizing, ticketing, and pluggable hourly pricing strategies.', week: 5 },
  { id: 'lld-2', number: 2, title: 'Splitwise (Expense Sharing)', patterns: 'Strategy · Repository', scope: 'Equal/Exact/Percent split strategies, group balances, and debt simplification.', week: 5 },
  { id: 'lld-3', number: 3, title: 'Notification Service', patterns: 'Strategy · Decorator · Observer', scope: 'Multi-channel Email/SMS/Push dispatch, retry decorator, and preference filtering.', week: 5 },
  { id: 'lld-4', number: 4, title: 'Rate Limiter Library', patterns: 'Strategy · Pluggable Store', scope: 'Token Bucket vs Sliding Window algorithms with per-tenant store interface.', week: 4 },
  { id: 'lld-5', number: 5, title: 'Document / Vending State Machine', patterns: 'State Pattern', scope: 'Enforces valid lifecycle transitions and rejects illegal state mutations cleanly.', week: 5 },
  { id: 'lld-6', number: 6, title: 'LRU / LFU Cache', patterns: 'Doubly Linked List · Generics', scope: 'O(1) get/put with optional TTL expiration and pluggable eviction strategy.', week: 4 },
  { id: 'lld-7', number: 7, title: 'In-Memory Pub/Sub Queue', patterns: 'Observer · Worker Pool', scope: 'Topics, consumer groups, offset tracking, and async backpressure-aware dispatch.', week: 7 },
  { id: 'lld-8', number: 8, title: 'Logger Framework', patterns: 'Chain of Responsibility · Strategy', scope: 'Log levels, JSON/Text formatters, and async buffered console/file sinks.', week: 1 },
  { id: 'lld-9', number: 9, title: 'Elevator System', patterns: 'State · Strategy (SCAN/LOOK)', scope: 'Multiple elevator cars, internal/external button queues, and dispatch scheduling.', week: 5 },
  { id: 'lld-10', number: 10, title: 'BookMyShow / Ticket Booking', patterns: 'Locking · State · Strategy', scope: 'Temporary seat holds with TTL expiry and double-booking prevention.', week: 4 },
  { id: 'lld-11', number: 11, title: 'Chess / Tic-Tac-Toe Engine', patterns: 'Command · State · Factory', scope: 'Turn validation, move history undo via Command pattern, and win detection.', week: 5 },
  { id: 'lld-12', number: 12, title: 'RBAC Policy Engine', patterns: 'Composite · Policy Strategy', scope: 'Hierarchical roles, scoped permissions, and resource-ownership evaluation.', week: 2 },
];

export const MACHINE_CODING_DRILLS: MachineCodingDrill[] = [
  { id: 'mc-1', number: 1, title: 'Nested Comment Thread', requirements: 'Recursive tree rendering, inline reply, edit, delete, and collapse state in vanilla React+TS.', week: 8 },
  { id: 'mc-2', number: 2, title: 'Autocomplete Typeahead', requirements: 'Debounced fetch, keyboard Up/Down/Enter nav, cache, and AbortController race-condition fix.', week: 9 },
  { id: 'mc-3', number: 3, title: 'Kanban Board', requirements: 'Multi-column state, task move/reorder, search filter, and localStorage persistence.', week: 8 },
  { id: 'mc-4', number: 4, title: 'Virtualized Data Table', requirements: 'Multi-column sort, filter, row selection, sticky header, and 10k-row windowing.', week: 9 },
  { id: 'mc-5', number: 5, title: 'Toast Notification Queue', requirements: 'React Portal, max visible stack, auto-dismiss countdown paused on hover.', week: 8 },
  { id: 'mc-6', number: 6, title: 'Multi-Step Form Wizard', requirements: 'Per-step Zod validation, conditional branching, and preserved back/next state.', week: 9 },
];

export const HLD_PROBLEMS: HldProblem[] = [
  { id: 'hld-1', number: 1, title: 'URL Shortener (TinyURL)', coreFocus: 'Base62 vs KGS collision avoidance, 301 vs 302, Redis hot-key caching, read-heavy DB.', week: 3 },
  { id: 'hld-2', number: 2, title: 'Distributed Rate Limiter', coreFocus: 'Token Bucket vs Sliding Window, atomic Redis Lua scripts, fail-open vs fail-closed.', week: 4 },
  { id: 'hld-3', number: 3, title: 'Scalable Notification Service', coreFocus: 'Priority queues, provider failover, user preferences, rate-limiting 3rd-party APIs, idempotency.', week: 7 },
  { id: 'hld-4', number: 4, title: 'File Upload & Processing (Drive / VaultFlow)', coreFocus: 'Presigned S3 URLs, chunking & hash deduplication, async worker DAGs, CDN delivery.', week: 6 },
  { id: 'hld-5', number: 5, title: 'WhatsApp-Like Messaging', coreFocus: 'Stateful WebSocket Gateway, connection registry, group fanout, offline sync, read receipts.', week: 7 },
  { id: 'hld-6', number: 6, title: 'Instagram / X News Feed', coreFocus: 'Hybrid fanout-on-write vs fanout-on-read for celebrities, cursor pagination, media CDN.', week: 9 },
  { id: 'hld-7', number: 7, title: 'Payment Processing & Wallet Ledger', coreFocus: 'Idempotency keys, double-entry accounting, locking vs Saga, external PSP reconciliation.', week: 4 },
  { id: 'hld-8', number: 8, title: 'Expense Tracking / Splitwise at Scale', coreFocus: 'Relational ACID ledger, async graph debt simplification, read replicas for history.', week: 3 },
  { id: 'hld-9', number: 9, title: 'Flash-Sale / Ticket Booking', coreFocus: 'Redis TTL seat/inventory holds, surviving 50k RPS spikes without overselling, virtual queue.', week: 11 },
  { id: 'hld-10', number: 10, title: 'Distributed Metrics & Audit Log Pipeline', coreFocus: 'High-throughput ingestion, time+tenant partitioning, append-only storage, downsampling.', week: 10 },
];

export const HLD_FRAMEWORK_STEPS = [
  { step: '01', time: '5m', title: 'Scope & SLAs', detail: 'Clarify functional scope, DAU/QPS, Read:Write ratio, and CAP consistency vs availability.' },
  { step: '02', time: '5m', title: 'Capacity math', detail: 'Estimate peak QPS (2–3x avg), 5-year storage, bandwidth, and 80/20 hot-cache RAM.' },
  { step: '03', time: '7m', title: 'API & Data Model', detail: 'Define REST/RPC contracts, SQL vs NoSQL trade-offs, and primary partition/sort keys.' },
  { step: '04', time: '10m', title: 'Core Architecture', detail: 'Trace Client → CDN → LB/Gateway → Stateless Services → Cache → DB → Async Queues.' },
  { step: '05', time: '15m', title: 'Deep Dives & Bottlenecks', detail: 'Address sharding, hot keys, cache stampede, idempotency, retries, and DLQs.' },
  { step: '06', time: '3m', title: 'Observability & 10x', detail: 'Specify RED metrics, alerts, and the first bottleneck that breaks at 10x traffic.' },
];

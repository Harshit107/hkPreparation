import type { SkillRow, TimetableRow } from './types';

export const SKILL_GAPS = [
  {
    id: 'gap-runtime',
    title: 'Runtime internals over syntax',
    detail: 'Microtask starvation, closure memory retention, React Fiber/RSC boundaries, and Node libuv stream backpressure.',
    impact: 'Critical',
  },
  {
    id: 'gap-ts',
    title: 'TypeScript as architecture',
    detail: 'Discriminated unions, exhaustive checks, strict generics, Result<T, E>, and shared Zod API contracts.',
    impact: 'High',
  },
  {
    id: 'gap-db',
    title: 'PostgreSQL beyond ORM CRUD',
    detail: 'B-Tree/GIN/partial indexes, EXPLAIN ANALYZE, MVCC isolation levels, FOR UPDATE locking, and keyset pagination.',
    impact: 'Critical',
  },
  {
    id: 'gap-concurrency',
    title: 'Distributed reliability',
    detail: 'Idempotency keys, optimistic concurrency, Redis atomic Lua rate limiting, Transactional Outbox, and DLQs.',
    impact: 'Critical',
  },
  {
    id: 'gap-lld',
    title: '90-min Machine Coding & LLD',
    detail: 'Writing SOLID, extensible OOP/React code under strict timers without AI or UI framework crutches.',
    impact: 'High',
  },
  {
    id: 'gap-hld',
    title: 'HLD trade-off math',
    detail: 'Capacity estimation, hot-key defense, consistency vs availability reasoning, and failure-mode recovery.',
    impact: 'High',
  },
  {
    id: 'gap-dsa',
    title: 'Timed DSA execution',
    detail: 'Solving 2 unseen LeetCode Mediums in 45 minutes across Sliding Window, Trees, Graphs, Heaps, and DP.',
    impact: 'Critical',
  },
] as const;

export const PHASE_DEFINITIONS = [
  {
    phase: 1,
    weeks: 'W01 – W04',
    title: 'Runtime, Backend & DB Mastery',
    summary: 'JS/V8 internals, strict TS, Node libuv, multi-tenant RBAC, Postgres indexing/MVCC, and Redis concurrency.',
  },
  {
    phase: 2,
    weeks: 'W05 – W07',
    title: 'LLD, Streams, Queues & Real-Time',
    summary: 'SOLID & 8 design patterns, 90m Machine Coding, Node Streams & Worker Threads, Outbox Relay, BullMQ, and Socket.IO.',
  },
  {
    phase: 3,
    weeks: 'W08 – W10',
    title: 'Production Frontend, Testing & Docker',
    summary: 'React Fiber, Next.js App Router (RSC/SSR/ISR), TanStack Query, 10k-row virtualization, Testcontainers, Playwright, Docker.',
  },
  {
    phase: 4,
    weeks: 'W11 – W12',
    title: 'AWS Cloud, Load Testing & Mock Loops',
    summary: 'Live AWS deployment (RDS/S3/SQS/CloudWatch), k6 latency tuning, Kubernetes concepts, 5 mock loops, and India referrals.',
  },
] as const;

export const WEEKLY_TIMETABLE: TimetableRow[] = [
  { slot: 'Mon – Fri · Block 1', duration: '1.5h / day', focus: 'DSA & Problem Solving', details: '15m pattern review, 50m timed coding without hints, 25m complexity analysis.', kind: 'weekday' },
  { slot: 'Mon – Fri · Block 2', duration: '1.0h / day', focus: 'Core Engineering Internals', details: 'Official docs and specs: V8, React Fiber, libuv phases, Postgres MVCC.', kind: 'weekday' },
  { slot: 'Mon – Fri · Block 3', duration: '1.5h / day', focus: 'VaultFlow Build & Drills', details: 'Implementing weekly VaultFlow slices and targeted JS/TS/React/Node exercises.', kind: 'weekday' },
  { slot: 'Daily · Extra Block', duration: '1.0h / day', focus: 'AI Engineering + MCP', details: '15m concepts & architecture, 30m TS hands-on coding, 10m assignment, 5m revision (60-day track).', kind: 'weekday' },
  { slot: 'Saturday · Block 1', duration: '2.5h', focus: 'LLD / HLD Design Workshop', details: 'UML + TypeScript LLD implementation or 45-min HLD architecture + capacity math.', kind: 'weekend' },
  { slot: 'Saturday · Block 2', duration: '4.0h', focus: 'Heavy Capstone Sprint', details: 'Queues, WebSockets, integration suites, multi-stage Docker, and AWS infra.', kind: 'weekend' },
  { slot: 'Saturday · Block 3', duration: '1.0h', focus: 'Engineering Deep Reading', details: 'Stripe, Uber, Discord, Cloudflare, React, and AWS Builders’ Library posts.', kind: 'weekend' },
  { slot: 'Sunday · Block 1', duration: '3.5h', focus: 'Capstone Polish & Testing', details: 'Testcontainers suites, EXPLAIN ANALYZE checks, refactoring, edge-case hardening.', kind: 'weekend' },
  { slot: 'Sunday · Block 2', duration: '2.5h', focus: 'Weekly Gate Assessment', details: '100-point rubric: timed DSA, oral defense questions, and debugging drills.', kind: 'weekend' },
  { slot: 'Sunday · Block 3', duration: '1.5h', focus: 'Revision & Mistake Log', details: 'Re-solve failed DSA problems from scratch and prepare next week’s setup.', kind: 'weekend' },
];

export const SKILL_MATRIX: SkillRow[] = [
  { id: 'js-ts', domain: 'JS & TypeScript', skills: 'Closures, prototypes, event loop, V8 GC, generics, discriminated unions, Result<T,E>', current: 'L2', target: 'L4', verification: 'Polyfill Promise.all, debounce, EventEmitter, strict TS domain module' },
  { id: 'frontend', domain: 'Frontend Engineering', skills: 'Fiber, RSC vs SSR/ISR, TanStack Query, virtualization, Core Web Vitals, a11y, XSS/CSRF', current: 'L2', target: 'L4', verification: 'VaultFlow Next.js UI + 90m React Machine Coding (Typeahead / Kanban)' },
  { id: 'backend', domain: 'Backend (Node.js)', skills: 'libuv, streams & backpressure, worker threads, Express vs NestJS, RBAC, BullMQ, Socket.IO', current: 'L2', target: 'L4', verification: 'VaultFlow API & worker handling crash recovery, retries, DLQ, and load' },
  { id: 'database', domain: 'Database Engineering', skills: 'Postgres schemas, B-Tree/GIN/partial indexes, EXPLAIN ANALYZE, MVCC, locking, Redis', current: 'L1–L2', target: 'L4', verification: 'Optimize slow queries 10x+; zero race-condition quota/approvals' },
  { id: 'lld', domain: 'LLD & Machine Coding', skills: 'SOLID, Strategy/Factory/State/Observer/Adapter/DI, UML diagrams, 90m timed builds', current: 'L1', target: 'L3–L4', verification: '12 LLD systems in TS with runnable unit tests and clean extensibility' },
  { id: 'hld', domain: 'HLD & Distributed', skills: 'Capacity estimation, caching, queues, sharding, CAP, idempotency, observability', current: 'L1', target: 'L3–L4', verification: '10 canonical HLD systems designed end-to-end in 45m mock format' },
  { id: 'dsa', domain: 'DSA & Problem Solving', skills: 'Arrays, Sliding Window, Stacks, Trees, Heaps, Graphs, Backtracking, 1D/2D DP', current: 'L1–L2', target: 'L3+', verification: '95 curated problems; solve 2 unseen Mediums consistently in 45m' },
  { id: 'cloud', domain: 'Cloud & Production', skills: 'Multi-stage Docker, Compose, GitHub Actions, AWS (EC2/RDS/S3/SQS), CloudWatch, K8s basics', current: 'L1', target: 'L3', verification: 'Live HTTPS AWS deployment with CI/CD and k6 latency benchmarks' },
  { id: 'swe', domain: 'SWE Fundamentals', skills: 'Git hygiene, Testcontainers, Playwright, OWASP Top 10, code reviews, ADRs', current: 'L2', target: 'L4', verification: '>80% critical-path test coverage and documented ADRs on VaultFlow' },
  { id: 'ai-mcp', domain: 'AI Engineering & MCP', skills: 'LLMs, tokens, embeddings, pgvector, RAG, tool calling, LangGraph, MCP servers/clients, BullMQ', current: 'L1', target: 'L3', verification: 'AI Knowledge Assistant (RAG) + Autonomous AI Agent with custom MCP server' },
];

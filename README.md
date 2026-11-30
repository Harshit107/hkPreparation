# 3-Month Full-Stack Engineering & ₹25 LPA+ Preparation Command Center

> **Target Role:** SDE-2 / Full-Stack Software Engineer (₹25 LPA+ Base / TC in India)  
> **Duration:** 12 Weeks (420 Hours @ 35 hrs/week)  
> **Approach:** Fundamentals-first internals + 1 production-grade capstone + high-ROI DSA, Machine Coding, LLD & HLD  

---

## Navigation

| Document | Contents |
| :--- | :--- |
| **[README.md](file:///d:/Projects/Learning/Plans/README.md)** | Baseline analysis, ₹25 LPA skill gaps, 35-hr weekly timetable, time allocation, and skills proficiency matrix |
| **[01-capstone-architecture.md](file:///d:/Projects/Learning/Plans/01-capstone-architecture.md)** | **VaultFlow** production project: architecture, tech stack & alternatives, folder structure, DB schema, and 12-week build plan |
| **[02-12-week-roadmap.md](file:///d:/Projects/Learning/Plans/02-12-week-roadmap.md)** | Complete Week 1–12 daily schedules, topics, assignments, DSA, LLD/HLD exercises, project milestones, interview Qs, and assessments |
| **[03-dsa-lld-hld-playbooks.md](file:///d:/Projects/Learning/Plans/03-dsa-lld-hld-playbooks.md)** | Curated ~85 DSA problems by pattern, 12 LLD problems, 10 HLD problems, and Machine Coding drills |
| **[04-resources-evaluation-job-strategy.md](file:///d:/Projects/Learning/Plans/04-resources-evaluation-job-strategy.md)** | Curated engineering resources, weekly pass/fail gates, ₹25 LPA interview expectations, mock interviews, and India job search strategy |

---

## 1. Baseline Assessment & Biggest Skill Gaps

### Where You Are Today
- **Practical JS + Basic React/Next.js + Basic Node.js/Express:** You can build pages, wire up REST endpoints, and ship basic web features.
- **Mental Model:** Likely feature-first ("How do I make this endpoint/component work?") rather than systems-first ("What happens at 500 concurrent requests, when Redis restarts, when a webhook fails twice, or when two users mutate the same row?").

### What ₹25 LPA+ Companies in India Actually Test
At ₹25 LPA+ (e.g., Razorpay, CRED, Atlassian, PhonePe, Flipkart, Zepto, Meesho, BrowserStack, Postman, Uber, Google/Microsoft/Amazon SDE-1/2), interviewers filter out "tutorial full-stack developers" on **seven critical gaps**:

1. **Runtime Internals vs. Syntax Usage**
   - *Gap:* Using `async/await`, React hooks, and Express middleware without understanding microtask starvation, closure memory retention, React reconciliation/RSC boundaries, or Node.js libuv/stream backpressure.
2. **TypeScript as an Architecture Tool**
   - *Gap:* Using TS as "JS with annotations" instead of discriminated unions, strict domain modeling, exhaustive checks, and shared end-to-end API contracts.
3. **Database Engineering Beyond Basic CRUD**
   - *Gap:* Not understanding B-Tree/GIN/partial indexes, `EXPLAIN ANALYZE`, MVCC, isolation levels (`READ COMMITTED` vs `REPEATABLE READ` vs `SERIALIZABLE`), row-level locking (`FOR UPDATE`), N+1 queries, cursor pagination, and transactional outbox patterns.
4. **Concurrency, Reliability & Distributed Edge Cases**
   - *Gap:* Missing idempotency keys, race-condition protection, rate-limiting algorithms, retry with exponential backoff + jitter, Dead Letter Queues (DLQs), and distributed WebSocket scaling.
5. **Low-Level Design (LLD) & Machine Coding Speed**
   - *Gap:* Struggling to write clean, extensible, SOLID-compliant OOP/TypeScript code in a 60–90 minute timed round without frameworks or AI assistance.
6. **High-Level Design (HLD) Trade-off Reasoning**
   - *Gap:* Naming tools ("put Kafka and Redis") without capacity estimation, bottleneck analysis, consistency vs availability reasoning, or failure-mode design.
7. **Consistent Timed DSA Execution**
   - *Gap:* Knowing syntax but failing to recognize sliding window, binary search on answer, BFS/DFS, topological sort, heap, or DP patterns within 20–25 minutes under interview pressure.

### Strategic Guardrails (Avoiding 3-Month Failure Modes)
- **Pruned Scope for Depth:** We go **90% deep on PostgreSQL + Redis** and cover MongoDB conceptually (document vs relational trade-offs). We build the backend in **Express + TypeScript (clean layered/hexagonal architecture)** and study **NestJS** comparatively so you understand DI/modules without rewriting your app twice. We deploy on **Docker + AWS (EC2/ECS, RDS, ElastiCache, S3, SQS)** and cover **Kubernetes** conceptually in Week 11 only after AWS is live.
- **Adjusted Time Allocation (420 Hours):**
  - **25% Fundamentals & Internals (~8.5 hrs/wk):** Runtime, DB, networking, architecture theory.
  - **35% Hands-On Capstone Engineering (~12.5 hrs/wk):** Building, testing, profiling, and deploying **VaultFlow**.
  - **30% Interview Practice: DSA, Machine Coding, LLD & HLD (~10.5 hrs/wk):** Timed problem solving.
  - **10% Assessment, Debugging & Revision (~3.5 hrs/wk):** Weekly gates, mistake logs, spaced repetition.

---

## 2. Standard Weekly Timetable (35 Hours/Week)

Designed for maximum cognitive retention: **hard analytical work (DSA) first**, implementation in focused blocks, architecture and synthesis on weekends.

### Weekdays (Monday – Friday: 4 hrs/day = 20 hrs/wk)
| Time Block | Duration | Focus Area | Details |
| :--- | :--- | :--- | :--- |
| **Block 1 (Deep Focus)** | 1.5 hrs | **DSA & Problem Solving** | 15m pattern review + 50m timed coding (no hints) + 25m complexity & alternative-solution analysis |
| **Block 2 (Theory)** | 1.0 hr | **Core Engineering Internals** | Reading official docs/specs, tracing internals (JS engine, React fiber, Node event loop, Postgres MVCC) |
| **Block 3 (Build)** | 1.5 hrs | **Capstone / Coding Drills** | Implementing the week's **VaultFlow** slice or targeted JS/TS/React/Node coding exercises |

### Weekends (Saturday – Sunday: 7.5 hrs/day = 15 hrs/wk)
| Day | Block | Duration | Focus Area |
| :--- | :--- | :--- | :--- |
| **Saturday** | Block 1 | 2.5 hrs | **LLD / HLD Design Workshop** (UML/class code in TS or architecture diagram + capacity/failure analysis) |
| **Saturday** | Block 2 | 4.0 hrs | **Heavy Capstone Sprint** (Complex backend/frontend integration, queues, WebSockets, tests, AWS) |
| **Saturday** | Block 3 | 1.0 hr | **Engineering Blogs & Deep Reading** (Stripe, Uber, Discord, Cloudflare, High Scalability, React/Node blogs) |
| **Sunday** | Block 1 | 3.5 hrs | **Capstone Polish, Testing & Debugging** (Write integration/unit tests, inspect logs/queries, refactor) |
| **Sunday** | Block 2 | 2.5 hrs | **Weekly Assessment & Oral Mock Drills** (Explain architecture out loud, answer 5–10 interview Qs, timed test) |
| **Sunday** | Block 3 | 1.5 hrs | **Revision & Next-Week Prep** (Re-solve failed DSA problems from scratch, update mistake log) |

*(Note: If you have a full-time job on weekdays, split the 4 weekday hours into 1.5 hrs morning before work + 2.5 hrs evening. Never push DSA to late night when mentally fatigued.)*

---

## 3. Complete Skills & Target Proficiency Matrix (₹25 LPA+ Bar)

Proficiency Scale: **L1** (Aware) → **L2** (Can use in tutorials) → **L3** (Production fluent, knows edge cases) → **L4** (Deep internals, trade-offs, can architect & defend in senior interviews).

| Domain | Core & Additional ₹25 LPA+ Skills | Current | Target | Verification Method |
| :--- | :--- | :---: | :---: | :--- |
| **JS & TypeScript** | Closures, `this`, prototypes, event loop (micro/macrotasks), V8 memory/GC, streams, generics, mapped/conditional types, discriminated unions, type narrowing, `Result<T, E>` error pattern | L2 | **L4** | Implement `Promise.all`, `debounce`, `EventEmitter`, `LRU`, strict TS utility library |
| **Frontend Engineering** | React rendering/reconciliation, hooks pitfalls, Next.js App Router (SSR/SSG/ISR/RSC), TanStack Query, optimistic UI, Zustand/context boundaries, virtualization, Core Web Vitals, a11y (ARIA/keyboard), XSS/CSRF prevention, Vitest/RTL/Playwright | L2 | **L4** | Build **VaultFlow** UI + 90-min React Machine Coding round (Data Table / Kanban / Nested Comments) |
| **Backend (Node.js)** | libuv phases, Streams & Backpressure, Worker Threads, Express layered architecture vs NestJS DI/Modules, REST design (idempotency, cursor pagination, versioning), JWT + refresh rotation + OAuth2 + RBAC, Redis caching/rate-limiting, BullMQ/SQS, WebSockets + Redis adapter, Pino logging, OpenTelemetry basics | L2 | **L4** | Build **VaultFlow** API & worker service; handle crash recovery, retries, DLQ, and load testing |
| **Database Engineering** | PostgreSQL schema modeling, normalization vs denormalization, B-Tree/Composite/Partial/GIN indexes, `EXPLAIN ANALYZE`, ACID & Isolation Levels, `SELECT FOR UPDATE`, Optimistic Locking, Transactional Outbox, `pg.Pool` tuning, Redis data structures & eviction, MongoDB trade-offs | L1–L2 | **L4** | Optimize slow queries 10x+; pass SQL window/CTE/locking interviews; zero race-condition billing/quota |
| **LLD & Machine Coding** | SOLID, Composition > Inheritance, Clean OOP in TS, Patterns (Factory, Strategy, Observer, Singleton, Adapter, Decorator, Repository, DI, State), UML Class Diagrams, 90-min extensible coding | L1 | **L3–L4** | Solve 12 classic LLD problems in code with tests & UML; explain tradeoffs cleanly |
| **HLD & Distributed Systems** | Capacity estimation, Load Balancers, API Gateways, Caching (Cache-Aside, Write-Through, Stampede), Queues/Kafka/SQS, Replication & Sharding, CAP/PACELC, Consistent Hashing, Rate Limiting, Idempotency, Circuit Breakers, Observability | L1 | **L3–L4** | Design 10 canonical systems end-to-end in 45-min mock format |
| **DSA & Problem Solving** | Complexity analysis, Arrays/Strings, Hashing, Two Pointers, Sliding Window, Stack/Queue, Linked Lists, Binary Search (+ on Answer), Recursion/Backtracking, Trees/BST, Heaps, Graphs (BFS/DFS/Topo/Dijkstra), 1D/2D DP | L1–L2 | **L3+** | Solve ~85 curated problems; clear 2 Mediums in 45 mins consistently |
| **Cloud, DevOps & Prod** | Multi-stage Dockerfiles, Docker Compose, GitHub Actions CI/CD, AWS (EC2/ECS, RDS, ElastiCache, S3, SQS, SNS, Lambda, IAM, CloudWatch), Secrets & Env hygiene, Production debugging, K8s conceptual model | L1 | **L3** | Live AWS deployment of **VaultFlow** with CI/CD, logs, alerts, and zero-downtime migration strategy |
| **SWE Fundamentals** | Git rebase/cherry-pick/PR discipline, Unit/Integration (Testcontainers)/E2E testing, Security (OWASP Top 10, HMAC, timing-safe compare), Code review rigor, ADRs & Documentation | L2 | **L4** | Maintain clean PR history, ADRs, >80% critical-path test coverage on VaultFlow |

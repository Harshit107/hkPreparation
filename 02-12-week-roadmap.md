# 12-Week Execution Roadmap (420 Hours @ 35 hrs/week)

> **Phase Map:**
> - **Phase 1 (Weeks 1–4): Runtime, TypeScript, Backend Foundations & Database Mastery**
> - **Phase 2 (Weeks 5–7): LLD, Clean Architecture, Streams, Queues & Real-Time Systems**
> - **Phase 3 (Weeks 8–10): Production Frontend (Next.js/React), Testing & Containerization**
> - **Phase 4 (Weeks 11–12): AWS Cloud, HLD Synthesis, Mock Interviews & Job Hunt Launch**

---

## Week 1: JavaScript Internals, Advanced TypeScript & Engineering Setup

### 1. Learning Objectives
- Master JS execution context, call stack, closures, prototype chain, and microtask vs macrotask scheduling.
- Understand V8 memory model, hidden classes, garbage collection (Mark-and-Sweep), and common memory leaks.
- Write strict, expressive TypeScript using generics, utility types, conditional/mapped types, and discriminated unions.

### 2. Topics to Study
- **JS Internals:** Execution Context & Lexical Environment, Hoisting/TDZ, `this` binding rules, Prototypal inheritance, Event Loop (Call Stack, Web APIs, Microtask Queue, Macrotask Queue, `queueMicrotask`), Garbage Collection & WeakMap/WeakSet.
- **TypeScript:** `unknown` vs `any` vs `never`, Generics & constraints (`extends`), `keyof`/`typeof`, Indexed Access types, Discriminated Unions + Exhaustiveness (`assertNever`), Conditional types (`infer`), Mapped types, `Result<T, E>` pattern.
- **DSA Pattern:** Arrays, Hashing, Prefix Sums, Frequency Maps & Complexity Analysis.

### 3. Detailed Daily Schedule (35 hrs)
- **Mon (4h):** DSA: Complexity + Two Sum / Contains Duplicate / Valid Anagram (1.5h) | JS Execution Context, Closures, Scope Chain (1h) | Implement `memoize`, `once`, `curry` in TS (1.5h).
- **Tue (4h):** DSA: Group Anagrams / Top K Frequent (1.5h) | Prototypes, `this`, `call`/`apply`/`bind` internals (1h) | Polyfill `Function.prototype.myBind` & `EventEmitter` in TS (1.5h).
- **Wed (4h):** DSA: Product Except Self / Longest Consecutive Sequence (1.5h) | Event Loop, Promises, Microtasks vs Macrotasks (1h) | Implement `Promise.all`, `Promise.race`, `Promise.allSettled` from scratch (1.5h).
- **Thu (4h):** DSA: Subarray Sum Equals K / Valid Sudoku (1.5h) | V8 Memory, GC, Memory Leaks (detached DOM, uncleaned timers/closures) (1h) | Implement `debounce`, `throttle` (leading/trailing), deep clone handling circular refs (1.5h).
- **Fri (4h):** DSA: Encode/Decode Strings + Timed 2-problem review (1.5h) | Advanced TS: Generics, Narrowing, Discriminated Unions, `infer` (1h) | Bootstrap **VaultFlow** monorepo (`pnpm`/npm workspaces, strict `tsconfig`, ESLint/Prettier, Zod env loader) (1.5h).
- **Sat (7.5h):** LLD Workshop: SOLID principles & Composition vs Inheritance in TS + Type-safe `Result<T, E>` & `AppError` hierarchy (2.5h) | VaultFlow: `packages/shared` schemas + `AsyncLocalStorage` request-context Pino logger (4h) | Read: V8 Hidden Classes & Jake Archibald "In The Loop" (1h).
- **Sun (7.5h):** VaultFlow: Error middleware, `/health` & `/ready` endpoints, unit tests for JS polyfills & TS Result helpers (3.5h) | Weekly Assessment: 10 JS output-prediction traps + live code `Promise.allSettled` in 20 min (2.5h) | Revise Week 1 DSA mistakes from scratch (1.5h).

### 4. Practical Coding Assignments
1. Polyfill `Promise.all`, `Promise.allSettled`, `myBind`, `debounce` (with cancel), `throttle`, and `EventEmitter`.
2. Build a type-safe `createApiError` + `Result<T, E>` module with zero `any`.

### 5. DSA Problems (8)
Two Sum, Valid Anagram, Group Anagrams, Top K Frequent Elements, Product of Array Except Self, Longest Consecutive Sequence, Subarray Sum Equals K, Valid Sudoku.

### 6. LLD/HLD Exercise
- **LLD:** Design a type-safe **In-Memory Logger Framework** (Log Levels, Multiple Sinks: Console/File/JSON, Formatter Strategy) in TypeScript.

### 7. Project Milestone (VaultFlow)
- Monorepo initialized, strict TS (`noUncheckedIndexedAccess`, `strict: true`), Zod environment validation, `AsyncLocalStorage` correlation-ID logger, global error boundary.

### 8. Interview Questions
1. Explain the exact output order of nested `setTimeout`, `Promise.then`, `queueMicrotask`, and `async/await`.
2. How do closures cause memory leaks in long-lived Node/React apps, and how does V8's GC detect unreachable cycles?
3. Difference between `interface` vs `type`, and how do discriminated unions enable exhaustive compile-time checking?

### 9. Weekly Assessment
- **Gate:** Solve 2 unseen Array/HashMap Mediums in 45 min; pass 8/10 JS Event Loop/Closure trace questions; clean `tsc --noEmit` build on VaultFlow.

### 10. Expected Outcomes
- You stop guessing `this`/async execution order and write idiomatic, strict TypeScript without `any`.

---

## Week 2: Node.js Internals, Express Architecture, Auth & Security

### 1. Learning Objectives
- Understand Node.js `libuv` event loop phases, `process.nextTick` vs `Promise`, thread pool (`UV_THREADPOOL_SIZE`), and non-blocking I/O.
- Design secure authentication (JWT access + rotating refresh tokens, OAuth2 Authorization Code flow, RBAC).
- Structure Express backends with clean Controller → Service → Policy → Repository boundaries.

### 2. Topics to Study
- **Node Internals:** Event loop 6 phases (Timers, Pending, Idle, Poll, Check, Close), `nextTick` starvation, `libuv` thread pool (fs, crypto, dns), graceful shutdown (`SIGTERM`).
- **Security & Auth:** Password hashing (Argon2/bcrypt + salt), JWT structure & pitfalls (`alg: none`, secret rotation), Refresh Token Rotation + Reuse Detection, `HttpOnly`/`Secure`/`SameSite` cookies, OAuth2 + PKCE, RBAC vs ABAC, OWASP Top 10 (XSS, CSRF, SSRF, Injection).
- **DSA Pattern:** Two Pointers & Sliding Window.

### 3. Detailed Daily Schedule (35 hrs)
- **Mon (4h):** DSA: Valid Palindrome / Two Sum II / 3Sum (1.5h) | Node Event Loop 6 phases & `libuv` thread pool (1h) | Benchmark `crypto.pbkdf2` sync vs async & `UV_THREADPOOL_SIZE` impact (1.5h).
- **Tue (4h):** DSA: Container With Most Water / Trapping Rain Water (1.5h) | REST API best practices (status codes, validation, versioning, RFC 7807 errors) (1h) | Implement Express middleware pipeline (Zod validator, correlation ID, Helmet, CORS) (1.5h).
- **Wed (4h):** DSA: Best Time to Buy & Sell Stock / Longest Substring Without Repeating Characters (1.5h) | JWT vs Sessions, Refresh Token Rotation & Reuse Detection (1h) | Build VaultFlow Auth service (Signup, Login, Argon2id/bcrypt, JWT pair) (1.5h).
- **Thu (4h):** DSA: Longest Repeating Character Replacement / Permutation in String (1.5h) | OAuth2 Authorization Code Flow + CSRF/XSS defenses (1h) | Implement Refresh Token rotation + family revocation + OAuth2 callback in VaultFlow (1.5h).
- **Fri (4h):** DSA: Minimum Window Substring (1.5h) | RBAC & Policy-based Authorization patterns (1h) | Build Multi-Tenant Org + Membership + RBAC Guard middleware (`OWNER/ADMIN/REVIEWER/VIEWER`) (1.5h).
- **Sat (7.5h):** HLD Workshop: Fundamentals of Latency, Throughput, DNS, TLS Handshake, HTTP/2 vs HTTP/3, Reverse Proxy & API Gateway (2.5h) | VaultFlow: Complete Auth/Org/RBAC endpoints + integration tests for token theft detection (4h) | Read: OWASP Auth Cheat Sheet & Node.js "Don't Block the Event Loop" (1h).
- **Sun (7.5h):** VaultFlow: Security audit (timing-safe comparisons, header hardening, graceful shutdown handler) (3.5h) | Weekly Assessment: Timed 45m Auth/Middleware debug drill + oral Node event loop explanation (2.5h) | Revise Week 2 DSA problems (1.5h).

### 4. Practical Coding Assignments
1. Write a script demonstrating `process.nextTick` starving I/O vs `setImmediate`.
2. Build a reusable `authorize(permission, resourcePolicy)` RBAC middleware.

### 5. DSA Problems (9)
Valid Palindrome, Two Sum II, 3Sum, Container With Most Water, Trapping Rain Water, Best Time to Buy/Sell Stock, Longest Substring Without Repeating Characters, Longest Repeating Character Replacement, Minimum Window Substring.

### 6. LLD/HLD Exercise
- **LLD:** Design an **RBAC & Permission Policy Engine** supporting roles, inherited permissions, and resource-level ownership checks.
- **HLD:** Trace an end-to-end **HTTPS Request Lifecycle** from browser DNS lookup through API Gateway to backend service.

### 7. Project Milestone (VaultFlow)
- Full Auth (Access JWT + HttpOnly Refresh Cookie + Reuse Detection), Org creation, Member invites, RBAC policies enforced on routes.

### 8. Interview Questions
1. Explain `process.nextTick` vs `setImmediate` vs `setTimeout(fn, 0)` in Node.js.
2. Why store refresh tokens hashed in DB with a `family_id`, and how do you detect token theft?
3. How does `libuv` handle file I/O vs network I/O differently on Linux/Windows?

### 9. Weekly Assessment
- **Gate:** Explain all 6 Node event loop phases cleanly; verify VaultFlow rejects cross-tenant access (`orgA` user accessing `orgB` doc returns 403/404) via automated tests.

### 10. Expected Outcomes
- Production-grade understanding of Node runtime behavior and secure multi-tenant authentication.

---

## Week 3: PostgreSQL Mastery, Schema Design & Query Optimization

### 1. Learning Objectives
- Design normalized relational schemas with proper constraints, foreign keys, and strategic denormalization.
- Master SQL joins, CTEs, window functions, `EXPLAIN ANALYZE`, B-Tree/Composite/Partial/GIN indexes, and cursor pagination.
- Compare PostgreSQL vs MongoDB rigorously for system design interviews.

### 2. Topics to Study
- **PostgreSQL Core:** Normalization (1NF–3NF/BCNF) vs intentional denormalization, Data types (`UUID` vs `BIGSERIAL`, `TIMESTAMPTZ`, `JSONB`, `tsvector`), Joins, CTEs, Window Functions (`ROW_NUMBER`, `RANK`, `LAG/LEAD`, running totals).
- **Indexing & Performance:** B-Tree internals (leftmost prefix rule), Composite & Covering (`INCLUDE`) indexes, Partial indexes, GIN indexes for `JSONB`/Full-Text Search, `EXPLAIN (ANALYZE, BUFFERS)` reading (Seq Scan vs Index Scan vs Index-Only Scan), Cursor vs Offset pagination, Connection Pooling (`pg.Pool` sizing formula).
- **MongoDB Fundamentals:** Document model, embedding vs referencing, BSON, when MongoDB wins vs Postgres `JSONB`.
- **DSA Pattern:** Stack, Monotonic Stack & Queue.

### 3. Detailed Daily Schedule (35 hrs)
- **Mon (4h):** DSA: Valid Parentheses / Min Stack / Evaluate RPN (1.5h) | Relational Modeling, Normalization & Postgres Data Types (1h) | Write SQL migrations for VaultFlow (`orgs`, `users`, `memberships`, `documents`, `audit_logs`) (1.5h).
- **Tue (4h):** DSA: Daily Temperatures / Car Fleet (1.5h) | SQL Joins, CTEs & Window Functions (1h) | Solve 8 advanced SQL queries (top-N per group, retention cohorts, running sum) on Postgres (1.5h).
- **Wed (4h):** DSA: Largest Rectangle in Histogram / Implement Queue using Stacks (1.5h) | B-Tree, Composite, Partial & GIN Indexes (1h) | Seed 200,000 synthetic `documents` + `audit_logs` rows in local Postgres and benchmark queries (1.5h).
- **Thu (4h):** DSA: Sliding Window Maximum (1.5h) | `EXPLAIN ANALYZE`, N+1 queries, Cursor vs Offset Pagination (1h) | Implement Repository Layer in VaultFlow with `pg.Pool`, cursor pagination & `tsvector` GIN search (1.5h).
- **Fri (4h):** DSA: Timed 2-problem Stack/Window drill (1.5h) | Connection Pooling (`pg.Pool` / PgBouncer) & MongoDB vs PostgreSQL trade-offs (1h) | Add Audit Log repository & optimize slow queries from >200ms to <10ms using `EXPLAIN ANALYZE` (1.5h).
- **Sat (7.5h):** HLD Workshop: **Design a URL Shortener (TinyURL)** & **Design an Expense Tracker (Splitwise) DB Schema** — focus on ID generation, DB indexing, read/write ratio (2.5h) | VaultFlow: Full Documents CRUD + Search + Cursor Pagination API + query timing logs (4h) | Read: Use The Index, Luke! (B-Tree & Composite Index chapters) (1h).
- **Sun (7.5h):** VaultFlow: Write SQL integration tests against real Postgres; capture before/after `EXPLAIN ANALYZE` snapshots in `docs/` (3.5h) | Weekly Assessment: Live SQL query challenge (CTEs + Window functions + Index design) (2.5h) | Revise Week 3 DSA problems (1.5h).

### 4. Practical Coding Assignments
1. Seed 200k rows and prove `OFFSET 100000` degradation vs keyset/cursor pagination using `EXPLAIN (ANALYZE, BUFFERS)`.
2. Write 5 analytical queries using `CTE` + `DENSE_RANK()` + `SUM() OVER (...)`.

### 5. DSA Problems (8)
Valid Parentheses, Min Stack, Evaluate Reverse Polish Notation, Daily Temperatures, Car Fleet, Largest Rectangle in Histogram, Implement Queue using Stacks, Sliding Window Maximum.

### 6. LLD/HLD Exercise
- **HLD:** URL Shortener (Base62 vs Hash, KGS, DB indexing, 301 vs 302 caching trade-offs).

### 7. Project Milestone (VaultFlow)
- Versioned SQL migrations, `pg.Pool` repository layer, Document CRUD, keyset cursor pagination, `tsvector` GIN full-text search, audit log writes.

### 8. Interview Questions
1. Explain the leftmost prefix rule in composite index `(org_id, status, created_at)`—which queries use it and which don't?
2. Why does `OFFSET 50000 LIMIT 20` get slower as page depth grows, and how does keyset pagination fix it?
3. When would you choose MongoDB over PostgreSQL with `JSONB`?

### 9. Weekly Assessment
- **Gate:** Optimize 3 unindexed SQL queries using `EXPLAIN ANALYZE`; write a window-function SQL query in 15 min without docs; solve 2 Stack Mediums.

### 10. Expected Outcomes
- You read `EXPLAIN ANALYZE` fluently and design schemas/indexes for scale rather than guessing.

---

## Week 4: Transactions, Concurrency Control & Redis Caching Architecture

### 1. Learning Objectives
- Master ACID, PostgreSQL MVCC, Isolation Levels (`READ COMMITTED`, `REPEATABLE READ`, `SERIALIZABLE`), anomalies (dirty/non-repeatable/phantom reads, write skew), and locking.
- Eliminate race conditions using pessimistic (`SELECT FOR UPDATE`), optimistic (`version`), and Idempotency Keys.
- Architect Redis caching strategies, eviction policies, stampede protection, and distributed rate limiting.

### 2. Topics to Study
- **Transactions & Concurrency:** ACID internals (WAL), MVCC tuples (`xmin`/`xmax`), Isolation levels & anomalies, Deadlocks, Pessimistic vs Optimistic locking, `SKIP LOCKED`, Idempotency Keys.
- **Redis Engineering:** Single-threaded event loop & data structures (Strings, Hashes, Sorted Sets, Streams), Eviction (`allkeys-lru` vs `volatile-lru`), Cache-Aside, Write-Through, Cache Penetration/Avalanche/Stampede (single-flight/mutex), Distributed Locks (Redlock caveats), Rate Limiting (Fixed Window vs Sliding Window Log vs Token Bucket).
- **DSA Pattern:** Linked Lists & Binary Search (including Binary Search on Answer).

### 3. Detailed Daily Schedule (35 hrs)
- **Mon (4h):** DSA: Reverse Linked List / Merge Two Sorted Lists / Linked List Cycle (1.5h) | ACID, WAL & Postgres MVCC internals (1h) | Reproduce a lost-update race condition in Node+Postgres using concurrent `Promise.all` requests (1.5h).
- **Tue (4h):** DSA: Reorder List / Remove Nth Node / Copy List with Random Pointer (1.5h) | Isolation Levels, Write Skew & Pessimistic vs Optimistic Locking (1h) | Fix VaultFlow quota deduction (`SELECT FOR UPDATE`) & document approval (`version` optimistic lock) (1.5h).
- **Wed (4h):** DSA: LRU Cache (LinkedList + HashMap — classic!) (1.5h) | Idempotency Keys & Safe Retry Design (Stripe-style) (1h) | Implement `Idempotency-Key` middleware backed by Postgres/Redis in VaultFlow (1.5h).
- **Thu (4h):** DSA: Binary Search / Search in Rotated Sorted Array / Find Min in Rotated Array (1.5h) | Redis Architecture, Caching Patterns & Cache Stampede Protection (1h) | Add Redis Cache-Aside with TTL jitter + invalidation for VaultFlow org permissions & doc metadata (1.5h).
- **Fri (4h):** DSA: Koko Eating Bananas / Time-Based Key-Value Store (1.5h) | Rate Limiting Algorithms (Token Bucket vs Sliding Window) in Redis Lua (1h) | Build Redis Sliding-Window Rate Limiter middleware (per-org & per-IP with `X-RateLimit-*` headers) (1.5h).
- **Sat (7.5h):** HLD Workshop: **Design a Distributed Rate Limiter** & **Design a Payment/Wallet Ledger** (focus on double-entry, idempotency, locking) (2.5h) | VaultFlow: Stress-test concurrent approvals & quota checks with a 50-parallel-request script; verify zero double-deductions (4h) | Read: Stripe Engineering Blog on Idempotency & Redis Caching Best Practices (1h).
- **Sun (7.5h):** VaultFlow: Integration tests for rate limiter, cache hit/miss/invalidation, and idempotent retries (3.5h) | Weekly Assessment: Concurrency & Caching deep-dive interview simulation (2.5h) | Revise Week 4 DSA (`LRU Cache`, Binary Search on Answer) (1.5h).

### 4. Practical Coding Assignments
1. Write a concurrency reproduction test proving lost update without locking, then passing with `SELECT FOR UPDATE` / optimistic version check.
2. Implement an atomic Redis Sliding Window Rate Limiter using Sorted Sets (`ZREMRANGEBYSCORE`, `ZCARD`, `ZADD`) or Lua script.

### 5. DSA Problems (10)
Reverse Linked List, Merge Two Sorted Lists, Linked List Cycle, Reorder List, Remove Nth Node From End, Copy List with Random Pointer, **LRU Cache**, Search in Rotated Sorted Array, Find Minimum in Rotated Sorted Array, Koko Eating Bananas, Time Based Key-Value Store.

### 6. LLD/HLD Exercise
- **LLD:** Build an in-memory **Thread-Safe/Async Rate Limiter** (Token Bucket + Sliding Window via Strategy Pattern).
- **HLD:** **Payment Processing / Wallet System** (Idempotency, Double-Entry Ledger, Optimistic vs Pessimistic Locking, Reconciliation).

### 7. Project Milestone (VaultFlow)
- Race-condition-free quota & approval transitions, Idempotency middleware, Redis cache-aside layer, Redis sliding-window rate limiter.

### 8. Interview Questions
1. Explain a "lost update" vs "write skew" anomaly—which Postgres isolation levels prevent each?
2. How does a Cache Stampede happen when a hot key expires, and how do you prevent it?
3. Why use a Redis Lua script for rate limiting instead of separate `GET` + `INCR` calls?

### 9. Weekly Assessment
- **Gate:** Code `LRU Cache` bug-free in <25 min; explain MVCC & idempotency; verify 50 concurrent approval requests result in exactly 1 transition and 49 `409 Conflict` responses.

### 10. Expected Outcomes
- You can prevent and debug concurrency bugs that stump 80% of full-stack candidates.

---

## Week 5: Low-Level Design (LLD), Design Patterns & Clean Architecture

### 1. Learning Objectives
- Apply SOLID, Composition over Inheritance, and Dependency Injection to build extensible systems.
- Master the 8 essential interview design patterns (Factory, Strategy, Observer, Singleton, Adapter, Decorator, Repository, DI) and UML class diagrams.
- Understand Express vs NestJS architectural trade-offs and run a 90-minute Machine Coding simulation.

### 2. Topics to Study
- **LLD Foundations:** Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion; UML Class Diagrams (association, aggregation, composition, inheritance).
- **Design Patterns in TS:** Factory/Abstract Factory, Strategy, Observer, Singleton (and why to avoid global singletons via DI), Adapter, Decorator, Repository, State Pattern.
- **Framework Comparison:** Express.js (explicit wiring, lightweight) vs NestJS (modules, decorators, IoC container, guards/interceptors/pipes—when large teams benefit).
- **DSA Pattern:** Trees & Binary Search Trees (DFS/BFS/BST properties).

### 3. Detailed Daily Schedule (35 hrs)
- **Mon (4h):** DSA: Invert Binary Tree / Max Depth / Same Tree / Subtree (1.5h) | SOLID Principles with real TypeScript refactoring examples (1h) | Solve LLD #1: **Parking Lot System** (UML + TS implementation + unit tests) (1.5h).
- **Tue (4h):** DSA: Level Order Traversal / Right Side View / Validate BST (1.5h) | Strategy, Factory & State Patterns (1h) | Solve LLD #2: **Vending Machine / Document State Machine** using State + Strategy patterns (1.5h).
- **Wed (4h):** DSA: LCA of BST / Kth Smallest in BST / Construct Tree from Preorder & Inorder (1.5h) | Observer, Decorator & Adapter Patterns (1h) | Solve LLD #3: **Notification System** (Multi-channel Email/SMS/Push + Retry Decorator + Observer) (1.5h).
- **Thu (4h):** DSA: Binary Tree Max Path Sum / Serialize & Deserialize Binary Tree (1.5h) | Repository, Dependency Injection & Express vs NestJS deep comparison (1h) | Refactor VaultFlow into clean DI + StorageAdapter (Local/S3) + NotificationStrategy (1.5h).
- **Fri (4h):** DSA: Timed 2-problem Tree drill (1.5h) | Machine Coding Interview Tactics (requirements scoping, interfaces first, extensible state, working demo in 90m) (1h) | Write Express vs NestJS ADR (`docs/adr/002-express-vs-nestjs.md`) + clean VaultFlow DI container (1.5h).
- **Sat (7.5h):** LLD Workshop (90-min Timed Machine Coding): **Design Splitwise (Expense Sharing App)** with exact/equal/percent split strategies & balance simplification + 1h senior review & refactor (2.5h) | VaultFlow: Implement State Machine for Document Lifecycle + Plug-in Storage/Webhook Adapters (4h) | Read: Refactoring.Guru (Strategy, Decorator, State, Adapter) (1h).
- **Sun (7.5h):** VaultFlow: Unit tests for State Machine & Strategy/Adapter layers (3.5h) | Weekly Assessment: 45-min LLD Whiteboard Simulation (**Elevator System** or **Rate Limiter**) + UML explanation (2.5h) | Revise Week 5 DSA problems (1.5h).

### 4. Practical Coding Assignments
1. Full working TypeScript code + tests for **Parking Lot**, **Notification Service**, and **Splitwise** (90-min timed).
2. Refactor VaultFlow to decouple business services from Express `req`/`res` and concrete AWS S3 SDK via interfaces.

### 5. DSA Problems (10)
Invert Binary Tree, Maximum Depth of Binary Tree, Same Tree, Subtree of Another Tree, Binary Tree Level Order Traversal, Binary Tree Right Side View, Validate BST, Lowest Common Ancestor of a BST, Kth Smallest Element in a BST, Construct Binary Tree from Preorder & Inorder, Binary Tree Maximum Path Sum, Serialize and Deserialize Binary Tree.

### 6. LLD/HLD Exercise
- **LLD:** Parking Lot, Vending Machine, Notification System, Splitwise (code + UML).

### 7. Project Milestone (VaultFlow)
- Clean DI wiring, `StorageProvider` interface (Local/MinIO/S3 adapters), Document lifecycle State Machine, ADR documenting Express vs NestJS choice.

### 8. Interview Questions
1. Why prefer Composition over Inheritance? Give a concrete breaking example of Liskov Substitution Principle.
2. When does NestJS become a better choice than Express, and what are its downsides?
3. How do you test a service cleanly when it depends on S3, Postgres, and an email provider?

### 9. Weekly Assessment
- **Gate:** Complete Splitwise Machine Coding in 90 min with clean SOLID code and runnable tests; solve 2 Tree Mediums in 40 min.

### 10. Expected Outcomes
- You design modular, extensible TypeScript code and ace Machine Coding / LLD rounds.

---

## Week 6: Node.js Streams, Buffers, Worker Threads & File Pipelines

### 1. Learning Objectives
- Handle large files (100MB–GBs) in constant memory using Node.js Streams (`Readable`, `Writable`, `Transform`, `pipeline`) and Backpressure.
- Understand `Buffer` memory allocation (outside V8 heap) and avoid OOM crashes.
- Offload CPU-intensive tasks from the single-threaded event loop using **Worker Threads**.

### 2. Topics to Study
- **Streams & Buffers:** `Buffer` vs `Uint8Array`, Stream modes (flowing vs paused), `highWaterMark`, **Backpressure** (`write()` returning `false`, `'drain'` event), `stream.pipeline()` error/cleanup safety vs `.pipe()`.
- **Concurrency in Node:** `worker_threads` (shared memory `SharedArrayBuffer` vs message passing) vs `child_process` vs `cluster` module.
- **File Upload Architecture:** Multipart upload bottlenecks vs **Direct-to-S3 Presigned URLs**, magic-byte MIME verification, multipart chunked uploads.
- **DSA Pattern:** Heaps / Priority Queues & Intervals.

### 3. Detailed Daily Schedule (35 hrs)
- **Mon (4h):** DSA: Kth Largest Element in Stream / Last Stone Weight (1.5h) | Buffers, Streams & Backpressure internals (1h) | Build a CLI CSV-to-NDJSON stream transformer processing a 500MB generated file with <50MB RSS memory (1.5h).
- **Tue (4h):** DSA: K Closest Points to Origin / Kth Largest Element in Array (1.5h) | `stream.pipeline` vs `.pipe()` & Custom `Transform` streams (1h) | Implement VaultFlow streaming CSV validator/parser Transform stream (1.5h).
- **Wed (4h):** DSA: Task Scheduler / Find Median from Data Stream (1.5h) | Worker Threads vs Child Processes vs Cluster (1h) | Build a Worker Thread pool in VaultFlow for CPU-bound SHA-256 hashing & PDF text/metadata extraction (1.5h).
- **Thu (4h):** DSA: Merge Intervals / Insert Interval / Non-overlapping Intervals (1.5h) | S3 Presigned URLs, Multipart Uploads & Magic-Byte Security Validation (1h) | Implement VaultFlow Presigned Upload Ticket + MinIO/LocalStack S3 upload + Confirm endpoint (1.5h).
- **Fri (4h):** DSA: Meeting Rooms II (1.5h) | Event Loop Lag monitoring (`monitorEventLoopDelay`) & memory profiling (`--inspect` / heap snapshots) (1h) | Measure API event loop lag before vs after moving hashing/PDF parsing to Worker Threads (1.5h).
- **Sat (7.5h):** HLD Workshop: **Design a File Upload, Processing & Storage System (Google Drive / Dropbox / Video Pipeline)** — chunking, deduplication, presigned URLs, CDN (2.5h) | VaultFlow: Wire end-to-end File Upload -> Magic Byte Check -> Stream Download -> Worker Thread Processing (4h) | Read: Node.js Official Guide on Backpressure in Streams (1h).
- **Sun (7.5h):** VaultFlow: Integration tests for oversized file rejection, invalid magic-byte spoofing (`.exe` renamed to `.pdf`), and stream error cleanup (3.5h) | Weekly Assessment: Debug a simulated Node.js memory leak & event-loop blocking snippet (2.5h) | Revise Week 6 DSA problems (1.5h).

### 4. Practical Coding Assignments
1. Stream-process a 500MB CSV with custom `Transform` + `stream.pipeline`, logging peak `process.memoryUsage().rss`.
2. Demonstrate event-loop blocking with synchronous CPU work, then fix it with a Worker Thread pool.

### 5. DSA Problems (9)
Kth Largest Element in a Stream, Last Stone Weight, K Closest Points to Origin, Kth Largest Element in an Array, Task Scheduler, Find Median from Data Stream, Merge Intervals, Insert Interval, Non-overlapping Intervals, Meeting Rooms II.

### 6. LLD/HLD Exercise
- **HLD:** **File Upload & Async Processing System** (Chunking, Presigned URLs, Content-Addressable Storage, CDN, Worker Pipeline).

### 7. Project Milestone (VaultFlow)
- Direct-to-S3/MinIO Presigned URL upload flow, magic-byte validation, streaming CSV/file pipeline, Worker Thread CPU offloading.

### 8. Interview Questions
1. Why is `stream.pipeline()` preferred over `.pipe()` in production Node.js?
2. What is backpressure, and what happens to process memory if a fast `Readable` feeds a slow `Writable` without respecting `highWaterMark`?
3. When should you use `worker_threads` vs `cluster` vs a separate microservice queue?

### 9. Weekly Assessment
- **Gate:** Solve `Find Median from Data Stream` or `Task Scheduler` in 25 min; demonstrate VaultFlow handling a large file upload with flat memory usage and <5ms event loop lag.

### 10. Expected Outcomes
- Mastery of Node.js I/O & CPU architecture—a huge differentiator for senior Node.js roles.

---

## Week 7: Event-Driven Architecture, Queues, WebSockets & Real-Time Systems

### 1. Learning Objectives
- Architect reliable event-driven pipelines using the **Transactional Outbox Pattern**, BullMQ/SQS, exponential backoff retries, and Dead Letter Queues (DLQ).
- Deliver external webhooks securely (`HMAC-SHA256`, replay-attack timestamps, idempotent receivers).
- Scale WebSockets horizontally using Redis Pub/Sub and understand SSE vs WebSockets vs Long Polling.

### 2. Topics to Study
- **Messaging & Queues:** At-least-once vs at-most-once vs exactly-once semantics, BullMQ (Redis-backed) vs RabbitMQ vs AWS SQS vs Kafka, Retries with Exponential Backoff + Full Jitter, DLQ replay strategy, **Transactional Outbox** (`FOR UPDATE SKIP LOCKED`).
- **Real-Time Architecture:** WebSocket handshake (HTTP Upgrade), Heartbeats/Ping-Pong, Backpressure, Sticky Sessions vs Redis Pub/Sub Adapter, SSE (Server-Sent Events) when unidirectional.
- **DSA Pattern:** Graphs (BFS, DFS, Topological Sort, Union-Find, Dijkstra).

### 3. Detailed Daily Schedule (35 hrs)
- **Mon (4h):** DSA: Number of Islands / Clone Graph / Max Area of Island (1.5h) | Messaging Semantics, BullMQ vs RabbitMQ vs SQS vs Kafka (1h) | Set up `apps/worker` with BullMQ queues (`document.process`, `webhook.deliver`, `dlq`) (1.5h).
- **Tue (4h):** DSA: Course Schedule / Course Schedule II (Topo Sort) (1.5h) | Transactional Outbox Pattern & `FOR UPDATE SKIP LOCKED` (1h) | Implement `outbox_events` table + Outbox Relay poller in VaultFlow worker (1.5h).
- **Wed (4h):** DSA: Pacific Atlantic Water Flow / Rotting Oranges (1.5h) | Retries, Jitter, Circuit Breakers & Webhook Security (`HMAC-SHA256`) (1h) | Implement Webhook Delivery Engine (HMAC signature, exponential backoff, DLQ after 5 failures) (1.5h).
- **Thu (4h):** DSA: Number of Connected Components / Redundant Connection (Union-Find) (1.5h) | WebSockets vs SSE + Horizontal Scaling with Redis Pub/Sub (1h) | Integrate Socket.IO + Redis Adapter in VaultFlow API with JWT socket handshake & org rooms (1.5h).
- **Fri (4h):** DSA: Network Delay Time (Dijkstra) / Word Ladder (1.5h) | Event-Driven Failure Modes (poison pills, out-of-order events, idempotent consumers) (1h) | Wire real-time job progress (`PROCESSING -> READY`) & approval notifications to connected clients (1.5h).
- **Sat (7.5h):** HLD Workshop: **Design WhatsApp (Real-Time Chat)** & **Design a Scalable Notification Service** (2.5h) | VaultFlow: Test multi-instance API (`API_1` on :4001, `API_2` on :4002) proving WebSocket events cross instances via Redis Pub/Sub + DLQ recovery test (4h) | Read: Microservices.io Transactional Outbox & AWS Builders' Library (Timeouts, Retries, and Backoff with Jitter) (1h).
- **Sun (7.5h):** VaultFlow: End-to-end backend smoke suite (Upload -> Outbox -> BullMQ -> Worker Thread -> DB -> Socket.IO + Webhook) (3.5h) | Weekly Assessment: 45m HLD Mock (**Notification Service**) + Graph DSA timed drill (2.5h) | Revise Week 7 DSA problems (1.5h).

### 4. Practical Coding Assignments
1. Implement an Outbox Relay loop using `SELECT ... FOR UPDATE SKIP LOCKED` safely across 2 concurrent worker processes.
2. Implement HMAC-SHA256 webhook signer + verifier using `crypto.timingSafeEqual` and timestamp window check.

### 5. DSA Problems (10)
Number of Islands, Clone Graph, Max Area of Island, Pacific Atlantic Water Flow, Rotting Oranges, Course Schedule, Course Schedule II, Redundant Connection, Network Delay Time, Word Ladder.

### 6. LLD/HLD Exercise
- **HLD:** **WhatsApp-like Messaging System** (WebSocket Gateway, Presence, Delivery Receipts, Group Fanout) + **Notification Service** (Priority Queues, Rate Limiting, Provider Failover, Idempotency).

### 7. Project Milestone (VaultFlow)
- Complete event-driven backend: Outbox Relay, BullMQ workers, Retries + DLQ, HMAC Webhooks, Horizontally scalable WebSockets.

### 8. Interview Questions
1. Why is publishing to RabbitMQ/SQS inside a DB transaction an anti-pattern, and how does Transactional Outbox solve dual-write failures?
2. Compare WebSockets vs Server-Sent Events (SSE)—when is SSE strictly better?
3. What is a "thundering herd" on retries, and how does exponential backoff with full jitter prevent it?

### 9. Weekly Assessment
- **Gate:** Solve `Course Schedule II` & `Number of Islands` in 40 min; explain Dual-Write problem and demonstrate live cross-instance WebSocket broadcast in VaultFlow.

### 10. Expected Outcomes
- You have built and can defend a genuinely distributed, fault-tolerant backend pipeline.

---

## Week 8: React Internals, Next.js App Router & Component Architecture

### 1. Learning Objectives
- Understand React Fiber reconciliation, scheduling, closure traps in hooks, and rendering optimization.
- Master Next.js App Router rendering strategies (SSG, SSR, ISR, Streaming SSR, React Server Components vs Client Components).
- Build an accessible, reusable component architecture with secure frontend auth handling.

### 2. Topics to Study
- **React Internals:** Virtual DOM & Fiber architecture, Keys & reconciliation, `useEffect` lifecycle & stale closures, `useRef`/`useMemo`/`useCallback` (when they hurt vs help), Context re-render pitfalls, Compound Components & Custom Hooks patterns.
- **Next.js App Router:** Server vs Client Component boundary (`'use client'` serialization rules), Static Rendering, Dynamic SSR, ISR (`revalidate`), Streaming with `<Suspense>`, Route Handlers vs calling Node API, Hydration mismatches.
- **Frontend Security & Accessibility:** XSS/DOM sanitization, CSRF & Cookie auth in SSR, Semantic HTML, ARIA roles, Keyboard navigation, Focus trapping in modals.
- **DSA Pattern:** Recursion & Backtracking.

### 3. Detailed Daily Schedule (35 hrs)
- **Mon (4h):** DSA: Subsets / Combination Sum (1.5h) | React Fiber, Reconciliation & Hooks Stale Closures (1h) | Build reusable accessible Modal, Dropdown & Tabs using Compound Component pattern + keyboard nav (1.5h).
- **Tue (4h):** DSA: Permutations / Subsets II (1.5h) | Next.js App Router: RSC vs Client Components, Streaming & Hydration (1h) | Scaffold VaultFlow `apps/web` (Next.js TS, Tailwind, Auth SSR session cookie check, SSG landing page) (1.5h).
- **Wed (4h):** DSA: Word Search / Palindrome Partitioning (1.5h) | SSR, SSG, ISR & Caching in Next.js (1h) | Build SSR Public Document Share Page (`/share/[token]`) + Login/Signup/Org Switcher flows (1.5h).
- **Thu (4h):** DSA: Letter Combinations of a Phone Number / N-Queens (1.5h) | Frontend Design Patterns (Headless hooks, Render props, Error Boundaries, Suspense) (1h) | Build VaultFlow Workspace Shell (RSC initial data + Client RBAC guards + Presigned S3 Upload widget with progress) (1.5h).
- **Fri (4h):** DSA: Timed 2-problem Backtracking drill (1.5h) | Accessibility (WCAG basics, `aria-live` for real-time status) & Frontend Security (1h) | Wire live Socket.IO document status updates into the workspace UI with `aria-live` announcements (1.5h).
- **Sat (7.5h):** Frontend Machine Coding Workshop (90m timed): **Build a Nested Comment Thread (Reddit-style) or Kanban Board** in React+TS without UI libraries + 1h code critique (2.5h) | VaultFlow: Build Document Detail & Approval Workflow UI (approve/reject with comment, version conflict handling) (4h) | Read: Josh Comeau "Making Sense of React Server Components" & React.dev "You Might Not Need an Effect" (1h).
- **Sun (7.5h):** VaultFlow: Build Org Members & Webhook Settings pages (RBAC-gated UI + copyable HMAC secret reveal) (3.5h) | Weekly Assessment: 10 React/Next.js deep interview Qs + fix an intentional hydration/stale-closure bug (2.5h) | Revise Week 8 DSA problems (1.5h).

### 4. Practical Coding Assignments
1. 90-min React Machine Coding: Nested Comments or Kanban Board with full TypeScript types & keyboard accessibility.
2. Debug a React component suffering from stale `useEffect` interval closure + unnecessary Context re-renders.

### 5. DSA Problems (8)
Subsets, Combination Sum, Permutations, Subsets II, Word Search, Palindrome Partitioning, Letter Combinations of a Phone Number, N-Queens.

### 6. LLD/HLD Exercise
- **Frontend Architecture:** Design a **Micro-Frontend / Design System & Auth Shell** for a multi-team SaaS product.

### 7. Project Milestone (VaultFlow)
- Complete Next.js App Router UI: SSG landing, SSR share view, RSC dashboard, S3 direct upload with progress bar, real-time Socket.IO status updates, approval & RBAC pages.

### 8. Interview Questions
1. Explain how React Server Components differ from SSR—can an RSC hold state or attach event listeners, and why?
2. Why does passing a new object in `<Context.Provider value={{ user, login }}>` hurt performance, and how do you architect Context at scale?
3. What causes Next.js hydration mismatch errors, and how do you fix them cleanly?

### 9. Weekly Assessment
- **Gate:** Complete React Machine Coding within 90 min; explain RSC vs SSR cleanly; pass Lighthouse Accessibility >90 on VaultFlow pages.

### 10. Expected Outcomes
- Strong production mastery of React 18/19 and Next.js App Router internals.

---

## Week 9: Frontend Scale, TanStack Query, Virtualization & Performance

### 1. Learning Objectives
- Master server-state management with **TanStack Query** (caching, staleTime vs gcTime, optimistic updates, rollbacks, infinite cursor queries).
- Render massive datasets (10,000+ rows) at 60fps using **windowing/virtualization**.
- Profile and optimize Core Web Vitals (LCP, INP, CLS), bundle size, and React render bottlenecks.

### 2. Topics to Study
- **State Management Architecture:** Client State (Zustand/URL state) vs Server State (TanStack Query); `staleTime` vs `gcTime`; Query key factories; Optimistic updates with rollback; Request deduplication.
- **Performance & Scale:** List Virtualization (`@tanstack/react-virtual`), Code splitting (`next/dynamic`), Tree shaking, Bundle analyzer, Debounced search synced to URL query params, Core Web Vitals (LCP, INP, CLS), Memory leaks in SPAs.
- **DSA Pattern:** 1D Dynamic Programming & Greedy.

### 3. Detailed Daily Schedule (35 hrs)
- **Mon (4h):** DSA: Climbing Stairs / House Robber / House Robber II (1.5h) | Client vs Server State & TanStack Query Architecture (1h) | Migrate VaultFlow document fetching to TanStack Query (`useInfiniteQuery` cursor pagination + key factories) (1.5h).
- **Tue (4h):** DSA: Coin Change / Maximum Product Subarray (1.5h) | Optimistic UI Updates, Rollbacks & Socket.IO Cache Synchronization (1h) | Implement Optimistic Approval/Reject & Socket event → `queryClient.setQueryData` patching (1.5h).
- **Wed (4h):** DSA: Longest Increasing Subsequence / Word Break (1.5h) | List Virtualization math & `@tanstack/react-virtual` (1h) | Build VaultFlow **10,000+ Row Virtualized Audit Log Table** with sticky headers & dynamic row heights (1.5h).
- **Thu (4h):** DSA: Jump Game / Jump Game II / Gas Station (1.5h) | Core Web Vitals (LCP, INP, CLS), Bundle Splitting & React Profiler (1h) | Profile VaultFlow with React DevTools Profiler & `@next/bundle-analyzer`; eliminate wasted re-renders (1.5h).
- **Fri (4h):** DSA: Partition Equal Subset Sum (1.5h) | URL State Management, Debounced Full-Text Search & Offline/Error UX (1h) | Add URL-synced filters + debounced Postgres GIN full-text search bar in VaultFlow (1.5h).
- **Sat (7.5h):** HLD Workshop: **Design an Instagram / Twitter News Feed** (Fanout-on-write vs Fanout-on-read, celebrity problem, cursor pagination, client caching) (2.5h) | Frontend Machine Coding (90m timed): **Build a Searchable, Sortable, Virtualized Data Grid or Autocomplete Typeahead with Race-Condition Cancellation (`AbortController`)** (4h) | Read: TkDodo's "Practical React Query" series (1h).
- **Sun (7.5h):** VaultFlow: Frontend unit/component tests (Vitest + React Testing Library) for upload, optimistic approval rollback, and search filters (3.5h) | Weekly Assessment: Frontend System Design (Design Google Docs/Notion Editor or Infinite Feed UI) + DP drill (2.5h) | Revise Week 9 DSA problems (1.5h).

### 4. Practical Coding Assignments
1. 90-min Machine Coding: Autocomplete Typeahead handling out-of-order network responses (`AbortController`), keyboard navigation, and debouncing.
2. Benchmark rendering 10,000 DOM rows vs Virtualized rows in Chrome Performance tab (FPS & scripting time).

### 5. DSA Problems (10)
Climbing Stairs, House Robber, House Robber II, Coin Change, Maximum Product Subarray, Longest Increasing Subsequence, Word Break, Partition Equal Subset Sum, Jump Game, Gas Station.

### 6. LLD/HLD Exercise
- **HLD:** **Instagram-like Social Feed** + **Frontend System Design: Infinite Virtualized Feed with Real-Time Updates**.

### 7. Project Milestone (VaultFlow)
- TanStack Query infinite cursor scrolling, optimistic approvals with rollback, Socket.IO cache patching, 10k-row virtualized audit log, bundle/render optimization.

### 8. Interview Questions
1. Explain `staleTime` vs `gcTime` in TanStack Query, and how you handle race conditions in search-as-you-type.
2. How does list virtualization work under the hood (viewport height, overscan, absolute positioning / translateY)?
3. What hurts INP (Interaction to Next Paint) in React apps, and how do `useTransition` / virtualization / web workers help?

### 9. Weekly Assessment
- **Gate:** Pass Typeahead Machine Coding in 90 min; achieve Lighthouse Performance >90 on VaultFlow; solve 2 1D-DP Mediums in 45 min.

### 10. Expected Outcomes
- You build frontends that feel instant under 10,000+ records and explain frontend architecture like a staff UI engineer.

---

## Week 10: Automated Testing, Docker, CI/CD & Observability

### 1. Learning Objectives
- Build a high-confidence testing pyramid (Unit, Integration with **Testcontainers**, E2E with **Playwright**).
- Containerize multi-service TypeScript apps with multi-stage Dockerfiles, Docker Compose, and Nginx reverse proxy.
- Implement production observability (structured JSON logs, metrics, health/readiness probes) and automated GitHub Actions CI/CD.

### 2. Topics to Study
- **Testing:** Unit vs Integration vs E2E trade-offs, Mocking pitfalls (never mock the DB when Testcontainers is fast), Supertest, Playwright page objects & flaky-test prevention.
- **Docker & Networking:** Image layers, multi-stage builds (distroless/alpine, non-root user), Docker Compose networks/volumes/healthchecks, Nginx reverse proxy & WebSocket upgrade headers.
- **Observability & CI/CD:** Three pillars (Logs, Metrics, Traces), `RED` / `USE` metrics, `/healthz` (liveness) vs `/readyz` (readiness checks DB+Redis), GitHub Actions caching, lint/typecheck/test/build pipeline.
- **DSA Pattern:** 2D Dynamic Programming & Tries.

### 3. Detailed Daily Schedule (35 hrs)
- **Mon (4h):** DSA: Unique Paths / Longest Common Subsequence (1.5h) | Testing Pyramid & Testcontainers Architecture (1h) | Write Testcontainers (Postgres + Redis) integration test suite for VaultFlow auth, RBAC, and concurrency (1.5h).
- **Tue (4h):** DSA: Edit Distance / Coin Change II (1.5h) | Playwright E2E Testing & CI Flake Prevention (1h) | Write Playwright E2E tests for critical journey: Signup -> Create Org -> Upload Doc -> Real-Time Ready -> Approve (1.5h).
- **Wed (4h):** DSA: Implement Trie / Word Search II (1.5h) | Docker Multi-Stage Builds, Security (non-root) & Layer Caching (1h) | Write optimized multi-stage Dockerfiles for `web`, `api`, and `worker` (image size <200MB) (1.5h).
- **Thu (4h):** DSA: Best Time to Buy & Sell Stock with Cooldown / Target Sum (1.5h) | Docker Compose, Nginx Reverse Proxy & WebSocket Proxying (1h) | Build full `docker-compose.yml` (Nginx + Web + 2x API + Worker + Postgres + Redis + MinIO) running locally (1.5h).
- **Fri (4h):** DSA: Timed 2-problem 2D-DP/Trie drill (1.5h) | Observability (Pino JSON logs, Prometheus `/metrics` with `prom-client`, Health/Readiness probes) (1h) | Add Prometheus metrics (HTTP latency histogram, queue depth, DLQ count) + `/readyz` checks to VaultFlow (1.5h).
- **Sat (7.5h):** HLD Workshop: **Design a Distributed Logging & Metrics Observability System** + **Review CAP Theorem & Replication/Sharding** (2.5h) | VaultFlow: Set up GitHub Actions CI pipeline (Typecheck + Lint + Unit + Integration + Docker Build) & test full Compose stack (4h) | Read: Docker Multi-Stage Best Practices & Google SRE Book (Monitoring Distributed Systems chapter) (1h).
- **Sun (7.5h):** VaultFlow: Kill worker/Redis containers mid-flight in Docker Compose to test graceful shutdown, reconnection, and job recovery (3.5h) | Weekly Assessment: Live Debugging Round (fix broken Dockerfile + failing CI test + unready DB race) (2.5h) | Revise Week 10 DSA problems (1.5h).

### 4. Practical Coding Assignments
1. Write a multi-stage Dockerfile reducing image size by >60% and running as non-root `node` user.
2. Add Prometheus `/metrics` endpoint tracking p95 request latency and BullMQ job failure rates.

### 5. DSA Problems (8)
Unique Paths, Longest Common Subsequence, Edit Distance, Coin Change II, Target Sum, Implement Trie (Prefix Tree), Word Search II, Best Time to Buy and Sell Stock with Cooldown.

### 6. LLD/HLD Exercise
- **HLD:** **Distributed Metrics & Logging Pipeline** + CAP/Replication/Consistent Hashing deep dive.

### 7. Project Milestone (VaultFlow)
- >80% critical-path test coverage (Unit + Testcontainers + Playwright), full Docker Compose stack behind Nginx, Prometheus metrics, green GitHub Actions CI.

### 8. Interview Questions
1. Why differentiate `/health` (liveness) from `/ready` (readiness), and what happens if `/health` checks the database?
2. How does Nginx proxy WebSocket connections differently from standard HTTP requests?
3. What are the downsides of heavy mocking in backend unit tests compared to Testcontainers?

### 9. Weekly Assessment
- **Gate:** `docker compose up` boots the entire VaultFlow ecosystem cleanly and passes Playwright E2E + Testcontainers integration tests in CI.

### 10. Expected Outcomes
- You ship software with real CI/CD, containers, and observability—not "it works on my laptop."

---

## Week 11: AWS Production Deployment, Load Testing & HLD Mastery

### 1. Learning Objectives
- Deploy **VaultFlow** to live AWS infrastructure with proper IAM least-privilege, RDS PostgreSQL, ElastiCache/Redis, S3, SQS/SNS, and CloudWatch.
- Load-test the live system, identify real bottlenecks (DB connections, CPU, cache misses), and fix them with measurable before/after metrics.
- Understand Kubernetes core concepts (Pods, Deployments, Services, HPA, Ingress) conceptually for system design discussions.

### 2. Topics to Study
- **AWS Core:** IAM Roles vs Access Keys, VPC/Subnets/Security Groups, EC2/ECS (or App Runner) + ALB + ACM (HTTPS), RDS Postgres (backups, connection limits), ElastiCache Redis, S3 (CORS + Presigned URLs + Lifecycle policies), SQS + SNS + Lambda triggers, CloudWatch Logs & Alarms.
- **Performance & Resilience:** Load testing (`k6` or `autocannon`), p50/p95/p99 latency, Tail latency, Circuit Breakers, Graceful degradation, Zero-downtime DB migrations (Expand & Contract pattern).
- **Kubernetes Conceptual:** Why K8s vs ECS, Control Plane vs Worker Nodes, Pods, Deployments, Services, HPA, ConfigMaps/Secrets.
- **DSA Pattern:** Mixed Timed Revision (Weakest Patterns + Blind Medium Sets).

### 3. Detailed Daily Schedule (35 hrs)
- **Mon (4h):** DSA: Timed 2-Medium Mix (Graph + Sliding Window) (1.5h) | AWS Networking (VPC, Security Groups, IAM Roles, S3 CORS) (1h) | Provision AWS S3 bucket, SQS + DLQ, RDS PostgreSQL & Redis (or managed Upstash/ElastiCache) (1.5h).
- **Tue (4h):** DSA: Timed 2-Medium Mix (Tree + Binary Search) (1.5h) | Deploying Containers on AWS (EC2+Docker+Nginx+Certbot HTTPS or ECS Fargate) & Env Secrets (1h) | Deploy VaultFlow API, Worker & Web to live AWS with custom domain/HTTPS (1.5h).
- **Wed (4h):** DSA: Timed 2-Medium Mix (DP + Heap) (1.5h) | AWS Lambda, SNS/SQS Fanout & Zero-Downtime Migrations (Expand/Contract) (1h) | Automate CD deployment via GitHub Actions + wire CloudWatch log shipping & 5xx alarms (1.5h).
- **Thu (4h):** DSA: Timed 2-Medium Mix (Intervals + Stack) (1.5h) | Load Testing Theory (Throughput, Saturation, p95/p99, Little's Law) (1h) | Write `k6`/`autocannon` load test scripts (read-heavy search + concurrent uploads/approvals) (1.5h).
- **Fri (4h):** DSA: Timed 45-min Mock OA (2 Mediums, strict no-IDE) (1.5h) | Kubernetes Core Concepts (Pods, Deployments, Services, Ingress, HPA) (1h) | Run load test against live system, capture p95/throughput baseline, identify & fix #1 bottleneck (1.5h).
- **Sat (7.5h):** HLD Mega-Workshop: **Design an E-Commerce / Flash-Sale System** + **Design Uber/Zomato Geo-Spatial Matching** (2.5h) | VaultFlow: Document load test benchmarks (e.g., "Sustained X RPS at <Yms p95"), polish README architecture diagrams & ADRs (4h) | Read: AWS Well-Architected Framework (Reliability Pillar summary) (1h).
- **Sun (7.5h):** VaultFlow: Production incident drill (simulate DB failover/bad env var/high latency in staging & verify CloudWatch alarms + logs locate root cause in <5 min) (3.5h) | Weekly Assessment: Full 60-min HLD Mock Interview + Behavioral STAR story drafting (2.5h) | Revise Week 11 DSA weak spots (1.5h).

### 4. Practical Coding Assignments
1. Write a `k6` load test simulating 100 concurrent users and export p50/p95/p99 metrics before & after tuning connection pool / Redis cache.
2. Add an AWS Lambda (or SNS->SQS) mini-integration (e.g., S3 upload trigger or DLQ alert notifier).

### 5. DSA Problems (10 Timed Mixed)
Re-solve 10 high-yield problems across Graphs, DP, Trees, Sliding Window, and Heaps under strict 20-minute timers per problem.

### 6. LLD/HLD Exercise
- **HLD:** Flash Sale Inventory System + Uber Geo-Indexing (QuadTree / Geohash) + Kubernetes architecture walkthrough.

### 7. Project Milestone (VaultFlow)
- **Live Production Deployment on AWS** with HTTPS, CI/CD, CloudWatch monitoring, and documented load-test benchmarks.

### 8. Interview Questions
1. How do you rename or drop a column on a 100M-row Postgres table without downtime (Expand-and-Contract)?
2. Why does p99 latency matter more than average latency in distributed services?
3. When would you choose SQS + Lambda vs an always-on Node.js BullMQ worker?

### 9. Weekly Assessment
- **Gate:** VaultFlow live on public HTTPS URL; load test report committed to repo; clear 60-min HLD mock without hand-waving capacity/DB bottlenecks.

### 10. Expected Outcomes
- Real production deployment + hard performance numbers to cite in every interview.

---

## Week 12: Full-Loop Mock Interviews, Debugging Drills & Job Launch

### 1. Learning Objectives
- Pass full ₹25 LPA+ interview loops (DSA, Machine Coding, LLD, HLD, JS/React/Node Deep Dive, Production Debugging, Behavioral/EM).
- Polish Resume, GitHub, LinkedIn, and **VaultFlow** 3-minute walkthrough to maximize shortlist conversion.
- Execute a structured referral and application pipeline targeting high-paying Indian product companies.

### 2. Topics to Study
- **Interview Mastery:** Communicating thought process while coding, clarifying HLD requirements in the first 5 minutes, trade-off framing ("We chose X over Y because Z; if scale hits 10x, we'd migrate to W"), STAR behavioral framework (Conflict, Ownership, Failure, Ambiguity).
- **Debugging Rounds:** Diagnosing memory leaks, N+1 queries, race conditions, CORS/cookie auth issues, and React infinite re-renders.

### 3. Detailed Daily Schedule (35 hrs)
- **Mon (4h):** Mock Round 1 (DSA): 2 unseen Mediums in 45 min + verbal complexity walkthrough (1.5h) | Resume Engineering (impact metrics from VaultFlow + ATS optimization) (1h) | Finalize Resume v1 + VaultFlow README + Architecture Video Demo (3 min) (1.5h).
- **Tue (4h):** Mock Round 2 (Machine Coding - 90m): Timed React/TS or Node/TS build without AI + 30m self-review (2.0h) | JS/TS/React/Node Rapid-Fire Q&A (1h) | Fix any gaps found in Machine Coding + update GitHub pinned repos (1h).
- **Wed (4h):** Mock Round 3 (LLD + SQL/DB): 45m LLD + 30m SQL/Indexing/Locking drill (1.5h) | Behavioral & Hiring Manager Prep (Prepare 6 STAR stories: toughest bug, architecture disagreement, tight deadline, production outage) (1h) | LinkedIn optimization + build target list of 40 companies (Tier 1/2 product startups & MNCs) (1.5h).
- **Thu (4h):** Mock Round 4 (HLD): 50m End-to-End System Design (Rate Limiter / Chat / Payment) (1.5h) | Production Debugging Round Drill (trace memory leak + deadlock + broken SSR cookie) (1h) | Send first 15 tailored referral requests & applications (1.5h).
- **Fri (4h):** Mock Round 5 (Project Deep Dive): 45m grilling on every line of **VaultFlow** (1.5h) | Negotiation & Compensation Strategy in India (Base vs ESOPs vs Bonus, handling current CTC questions) (1h) | Send next 15 referral requests + follow-ups (1.5h).
- **Sat (7.5h):** Full Simulation Day — Back-to-Back 3-Round Loop: Round 1 DSA (45m) + Round 2 Machine Coding (90m) + Round 3 HLD/Project Deep Dive (60m) (4h) | Deep Post-Mortem on every stumble + patch weak spots (2.5h) | Final review of VaultFlow live URL, healthchecks, and test accounts for recruiters (1h).
- **Sun (7.5h):** Final 20-problem DSA Flash Review (2.5h) | Final Behavioral & Architecture Defense Rehearsal (2.5h) | Organize Week 13+ Interview Pipeline Tracker (applications, referrals, follow-ups, daily 1-hr DSA maintenance) (2.5h).

### 4. Practical Coding Assignments
- Record a crisp 3-minute **VaultFlow** demo video showing live upload → real-time processing → approval → metrics/logs.

### 5. DSA Problems
- Timed unseen Mediums only (Pramp / LeetCode Contests / company-tagged lists).

### 6. LLD/HLD Exercise
- 2 full timed mocks (1 LLD + 1 HLD) with strict 45-minute stopwatches.

### 7. Project Milestone (VaultFlow)
- Production-ready portfolio anchor: live URL, seeded demo workspace, architecture diagrams, ADRs, load-test results, green CI badge.

### 8. Interview Questions
- Full-loop defense of VaultFlow + Behavioral STAR stories ("Tell me about a time your architectural decision had an unintended trade-off").

### 9. Weekly Assessment
- **Final Graduation Gate:** Pass all 5 mock round types at ≥80% rubric score; live demo works flawlessly; 30+ targeted referrals/applications sent.

### 10. Expected Outcomes
- You enter ₹25 LPA+ interviews calm, structured, battle-tested, and backed by a system you actually engineered.

# Resources, Weekly Evaluation Framework & ₹25 LPA+ Job Strategy

---

## 1. Curated High-Signal Resources (Official Docs & Engineering Classics)

> **Rule:** Never binge 40-hour video courses passively. Read primary docs/articles, then immediately write code.

### JavaScript & TypeScript
- **JavaScript.info** (Execution context, closures, prototypes, promises, event loop)
- **Jake Archibald — "In The Loop"** (JSConf talk + blog on microtasks/rendering)
- **TypeScript Handbook** (Narrowing, Generics, Creating Types from Types)
- **Total TypeScript (Matt Pocock articles)** — Discriminated unions, type helpers, Zod patterns

### Frontend (React & Next.js)
- **React Official Docs (`react.dev`)** — "Thinking in React", "Escape Hatches", "You Might Not Need an Effect"
- **Next.js App Router Docs** — Rendering, Caching, Server vs Client Components
- **Josh W. Comeau** — "Making Sense of React Server Components" & "Why React Re-Renders"
- **TkDodo's Blog ("Practical React Query")** — Best resource on TanStack Query architecture
- **web.dev** — Core Web Vitals (LCP, INP, CLS)

### Backend (Node.js, Security & Distributed Patterns)
- **Node.js Official Guides** — "The Node.js Event Loop", "Don't Block the Event Loop", "Backpressure in Streams"
- **OWASP Cheat Sheets** — Authentication, Session Management, Password Storage, Cross-Site Scripting Prevention
- **AWS Builders' Library** — "Timeouts, Retries, and Backoff with Jitter", "Making Retries Safe with Idempotent APIs"
- **Stripe Engineering Blog** — "Designing Robust and Predictable APIs with Idempotency"

### Databases & Caching
- **PostgreSQL Official Docs** — Concurrency Control (MVCC & Isolation Levels), Indexes, Full-Text Search
- **Use The Index, Luke!** (`use-the-index-luke.com`) — B-Tree, Composite Indexes, Pagination (`OFFSET` vs Keyset)
- **Redis University / Redis Docs** — Data Types, Eviction Policies, Rate Limiting Patterns

### LLD, HLD & DSA
- **Refactoring.Guru** — Design Patterns & SOLID (read concepts, implement in TypeScript)
- **Alex Xu — *System Design Interview* (Vol 1 & Vol 2)** — Baseline structure for HLD
- **Martin Kleppmann — *Designing Data-Intensive Applications* (DDIA)** — Selected chapters: Ch. 1 (Reliability/Scalability), Ch. 5 (Replication), Ch. 6 (Partitioning), Ch. 7 (Transactions), Ch. 8 (Distributed Trouble)
- **NeetCode 150 / Blind 75** — Use our curated 85–95 problem list in [03-dsa-lld-hld-playbooks.md](file:///d:/Projects/Learning/Plans/03-dsa-lld-hld-playbooks.md)
- **GreatFrontEnd / BigFrontend.dev** — JS polyfills & Frontend Machine Coding prompts

---

## 2. Weekly Evaluation & Gatekeeping Framework

You **do not** move to the next week cleanly if core fundamentals failed. Every Sunday includes a mandatory **2.5-hour Gate Check**:

### The 4-Pillar Weekly Scorecard (100 Points; Pass Threshold ≥ 75)
| Pillar | Weight | How It Is Measured Every Sunday |
| :--- | :---: | :--- |
| **1. Timed DSA Execution** | 30 pts | Solve 2 unseen problems from that week's pattern in 45 min without hints + state exact time/space complexity |
| **2. Capstone Engineering** | 30 pts | Feature works end-to-end, passes automated tests, zero `any` hacks, clean commit & error handling |
| **3. Architecture / LLD / HLD** | 25 pts | Complete the week's LLD code or 45-min HLD whiteboard explanation with concrete bottleneck/trade-off reasoning |
| **4. Internals Oral Defense** | 15 pts | Answer 5–8 rapid-fire mentor interview questions aloud without reading notes |

### Failure Recovery Protocol
- **Score 60–74:** Do **not** skip ahead blindly. Convert Monday & Tuesday of the next week into a targeted repair sprint on the weak pillar.
- **Score < 60:** Repeat/compress the failed week's core concepts before adding new layers (e.g., never build Redis locking or queues on top of broken Postgres/Auth fundamentals).

---

## 3. What ₹25 LPA+ Interviewers Expect vs. Fresher Level

| Dimension | Fresher / ₹6–10 LPA Answer | ₹25 LPA+ Engineer Answer |
| :--- | :--- | :--- |
| **API Failure** | "I wrapped it in `try/catch` and returned 500." | "We classify operational vs programmer errors, log with correlation IDs via `AsyncLocalStorage`, protect external calls with timeouts + exponential backoff + jitter, and enforce `Idempotency-Key` so retries never duplicate mutations." |
| **Database** | "I added an index and used an ORM." | "We ran `EXPLAIN (ANALYZE, BUFFERS)`, replaced `OFFSET` with keyset pagination, added a partial composite index on `(org_id, status, created_at DESC)`, and used `SELECT FOR UPDATE` / optimistic version checks to prevent lost updates." |
| **React / Next.js** | "I fetched data in `useEffect` and stored it in Redux." | "Initial shell renders via RSC for zero client bundle cost; interactive mutations use TanStack Query with optimistic updates and rollback; 10k+ audit rows are virtualized to protect INP." |
| **Async Jobs** | "I ran a background function without `await`." | "Uncaught async fire-and-forget loses jobs on crash. We write to `outbox_events` in the same DB transaction, relay to BullMQ/SQS, process large files via Streams + Worker Threads, and route poison pills to a DLQ." |
| **System Design** | "We'll add Kafka, Redis, and microservices." | "At 500 RPS, a modular monolith with Postgres + Redis handles this cleanly without distributed-tx complexity. Here is the exact bottleneck (DB writes/hot keys) where we introduce read replicas, sharding, or a queue." |

### Hidden ₹25 LPA+ Interview Rounds You Must Be Ready For
1. **Machine Coding Round (90 mins)** — Very common at Flipkart, Razorpay, Udaan, Swiggy, PhonePe, CRED, BrowserStack. Evaluated on **working demo + clean modular OOP/React code + handling edge cases**, NOT clever one-liners.
2. **Debugging / Production Incident Round (45–60 mins)** — Given a broken repo or logs/metrics: diagnose a Node memory leak, SQL N+1, React infinite loop, or race condition.
3. **Project Deep-Dive / Architecture Grilling (45–60 mins)** — Interviewers pick ONE bullet on your resume ("Built S3 presigned pipeline with Outbox + Redis") and drill 5 levels deep ("What if S3 succeeds and the confirm request fails? What if the outbox poller crashes after publishing?").

---

## 4. Week 12 Mock Interview Schedule

| Mock # | Round Type | Duration | Pass Criteria |
| :---: | :--- | :---: | :--- |
| **Mock 1** | DSA Coding Round | 45 min | Solve 2 Mediums cleanly, handle edge cases, explain complexity before coding |
| **Mock 2** | Machine Coding (Backend LLD or React UI) | 90 min | Working demo, clean interfaces/components, extensible design, zero unhandled crashes |
| **Mock 3** | JS/TS + React/Next + Node/SQL Rapid Fire | 60 min | Accurate internals (event loop, RSC, MVCC, indexes, streams) with production examples |
| **Mock 4** | High-Level System Design (HLD) | 50 min | Structured requirements → math → schema → diagram → bottlenecks/failure modes |
| **Mock 5** | VaultFlow Deep Dive + Behavioral (HM Round) | 60 min | Defend every trade-off + 6 crisp STAR stories (ownership, failure, conflict, scale) |

---

## 5. Resume & India Job Application Strategy (Target: ₹25 LPA+)

### Target Company Tiers in India
- **Tier A (₹28–45+ LPA TC):** Atlassian, Uber, Stripe, Google, Microsoft, Rippling, Confluent, Rubrik, Postman, BrowserStack,CRED, Razorpay, PhonePe, Flipkart, Swiggy, Zomato, Zepto, Groww.
- **Tier B (₹22–32 LPA Base/TC):** High-growth Series B–D startups & remote-first global startups (Gojek, Meesho, Juspay, Smallcase, Sprinto, Hasura, Appsmith, Rocketium, US/EU remote startups hiring in India).

### Resume Rules for Shortlisting
1. **Single-Page, Metrics-First:** Every bullet follows **Action + Technical Mechanism + Measurable Impact**.
   - *Bad:* "Built a document app using Next.js, Node.js, Postgres, and Redis."
   - *Good:* "Engineered a multi-tenant async document pipeline (**Node.js Streams, Worker Threads, BullMQ, S3 Presigned URLs**) processing 100MB+ files with <50MB RSS memory and zero event-loop blocking."
   - *Good:* "Eliminated double-charge & state-corruption race conditions under 50+ concurrent requests using **PostgreSQL optimistic locking, Transactional Outbox (`SKIP LOCKED`), and Idempotency Keys**."
   - *Good:* "Cut p95 search/audit latency from **340ms to 12ms** via **PostgreSQL `GIN` full-text indexes, keyset pagination, and Redis cache-aside**; verified via `k6` load tests."
2. **Public Proof Links:** Live deployed HTTPS URL + GitHub repo with Architecture Diagram, ADRs, CI badge, and 3-minute Loom/YouTube walkthrough.

### Weekly Job Pipeline Routine (Starting Week 12)
- **80% Referrals / Direct Outreach, 20% Job Portals:** Cold-applying alone has <3% callback rate. Reach out to Senior Engineers / EMs at target companies on LinkedIn with a 4-line note referencing a specific engineering challenge you solved in **VaultFlow** + live demo link.
- **Keep DSA Warm:** During active interviewing (Weeks 13+), do **1 timed Medium DSA problem every morning** so speed never decays while waiting on interview loops.
- **Compensation Framing:** Anchor on market value for your demonstrated SDE-2/Full-Stack bar; politely defer exact numbers early ("Looking for roles aligned with ₹25–32 LPA+ market bands depending on scope and total comp structure").

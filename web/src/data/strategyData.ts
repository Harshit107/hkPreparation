import type { ResourceGroup } from './types';

export const ANSWER_CALIBRATION = [
  {
    dimension: 'API failure handling',
    fresher: '“I wrapped the handler in try/catch and returned 500.”',
    target25L: '“We classify operational vs programmer errors, log with correlation IDs via AsyncLocalStorage, enforce timeouts + exponential backoff + jitter, and require Idempotency-Key on retries.”',
  },
  {
    dimension: 'Database queries',
    fresher: '“I added an index and used an ORM.”',
    target25L: '“We inspected EXPLAIN (ANALYZE, BUFFERS), replaced OFFSET with keyset pagination, added a composite index on (org_id, status, created_at DESC), and prevented lost updates with optimistic locking.”',
  },
  {
    dimension: 'React & Next.js',
    fresher: '“I fetched data inside useEffect and put it in Redux.”',
    target25L: '“Static shells render as RSC with zero client JS; mutations use TanStack Query optimistic updates with rollback; 10k+ audit rows are virtualized to protect INP.”',
  },
  {
    dimension: 'Async processing',
    fresher: '“I called an async function without await.”',
    target25L: '“Fire-and-forget drops jobs on crash. We persist events to outbox_events in the same DB transaction, relay to BullMQ/SQS, stream files via Worker Threads, and route poison pills to a DLQ.”',
  },
  {
    dimension: 'System design',
    fresher: '“We should add Kafka, Redis, and microservices.”',
    target25L: '“At 500 RPS, a modular monolith with Postgres + Redis avoids distributed-tx overhead. When write throughput or team boundaries demand it, here is the exact seam we split.”',
  },
];

export const HIDDEN_ROUNDS = [
  {
    title: 'Machine Coding Round (90 mins)',
    companies: 'Flipkart, Razorpay, Udaan, Swiggy, PhonePe, CRED, BrowserStack',
    whatMatters: 'Working demo + clean modular OOP/React architecture + edge-case validation without AI crutches.',
  },
  {
    title: 'Debugging / Production Incident Round (45–60 mins)',
    companies: 'Postman, Atlassian, Zepto, Uber, High-growth Series B–D startups',
    whatMatters: 'Given a broken repo or logs: diagnose a Node memory leak, SQL N+1, React infinite loop, or race condition.',
  },
  {
    title: 'Project Deep-Dive Grilling (45–60 mins)',
    companies: 'Every ₹25 LPA+ product loop',
    whatMatters: 'Interviewers drill 5 levels deep on VaultFlow (“What if S3 upload succeeds and your confirm API fails?”).',
  },
];

export const MOCK_LOOP_WEEK12 = [
  { round: 'Mock 1', title: 'DSA Coding Round', duration: '45m', criteria: 'Solve 2 unseen Mediums cleanly, handle edge cases, state complexity before coding.' },
  { round: 'Mock 2', title: 'Machine Coding (LLD or React)', duration: '90m', criteria: 'Working demo, clean interfaces/components, extensible design, zero unhandled crashes.' },
  { round: 'Mock 3', title: 'JS/TS + React + Node + SQL Rapid Fire', duration: '60m', criteria: 'Accurate internals (event loop, RSC, MVCC, indexes, streams) with real examples.' },
  { round: 'Mock 4', title: 'High-Level System Design (HLD)', duration: '50m', criteria: 'Structured requirements → capacity math → schema → diagram → bottleneck recovery.' },
  { round: 'Mock 5', title: 'VaultFlow Deep Dive + HM Behavioral', duration: '60m', criteria: 'Defend every architecture trade-off + 6 crisp STAR stories (ownership, outage, conflict).' },
];

export const RESOURCE_GROUPS: ResourceGroup[] = [
  {
    domain: 'JavaScript & TypeScript',
    items: [
      { title: 'JavaScript.info', url: 'https://javascript.info/', note: 'Closures, prototypes, promises, and event loop internals' },
      { title: 'Jake Archibald: In The Loop', url: 'https://www.youtube.com/watch?v=cCOL7MC4Pl0', note: 'Definitive microtask vs macrotask & rendering walkthrough' },
      { title: 'TypeScript Handbook', url: 'https://www.typescriptlang.org/docs/handbook/intro.html', note: 'Narrowing, generics, mapped & conditional types' },
    ],
  },
  {
    domain: 'Frontend (React & Next.js)',
    items: [
      { title: 'React Docs: You Might Not Need an Effect', url: 'https://react.dev/learn/you-might-not-need-an-effect', note: 'Eliminating stale closures and redundant render effects' },
      { title: 'Josh Comeau: Making Sense of RSC', url: 'https://www.joshwcomeau.com/react/server-components/', note: 'Mental model for Server vs Client Components' },
      { title: 'TkDodo: Practical React Query', url: 'https://tkdodo.eu/blog/practical-react-query', note: 'Production server-state architecture & optimistic UI' },
    ],
  },
  {
    domain: 'Backend, Databases & Distributed Systems',
    items: [
      { title: 'Node.js Event Loop & Backpressure Guides', url: 'https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick', note: 'libuv phases, thread pool, and stream.pipeline' },
      { title: 'Use The Index, Luke!', url: 'https://use-the-index-luke.com/', note: 'B-Tree indexing, leftmost prefix, and keyset pagination' },
      { title: 'Stripe: Idempotent APIs', url: 'https://stripe.com/blog/idempotency', note: 'Preventing duplicate mutations on network retries' },
      { title: 'AWS Builders’ Library: Retries & Jitter', url: 'https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/', note: 'Resilient distributed client/worker patterns' },
    ],
  },
  {
    domain: 'LLD, HLD & Interview Drills',
    items: [
      { title: 'Refactoring.Guru: Design Patterns', url: 'https://refactoring.guru/design-patterns', note: 'Strategy, Factory, Observer, Decorator, Adapter, State' },
      { title: 'NeetCode Practice Roadmap', url: 'https://neetcode.io/practice', note: 'Pattern-grouped problem verification' },
      { title: 'BigFrontend.dev', url: 'https://bigfrontend.dev/', note: 'JS polyfills and frontend coding challenges' },
    ],
  },
];

export const JOB_STRATEGY = {
  tierA: ['Atlassian', 'Uber', 'Stripe', 'Google', 'Microsoft', 'Rippling', 'Postman', 'BrowserStack', 'CRED', 'Razorpay', 'PhonePe', 'Flipkart', 'Swiggy', 'Zepto', 'Groww'],
  tierB: ['Meesho', 'Juspay', 'Smallcase', 'Sprinto', 'Hasura', 'Appsmith', 'Gojek', 'US/EU Remote Startups'],
  resumeBullets: [
    'Engineered a multi-tenant async document pipeline (Node.js Streams, Worker Threads, BullMQ, S3 Presigned URLs) processing 100MB+ files with <50MB RSS memory and <5ms event-loop lag.',
    'Eliminated duplicate approval & quota race conditions under 50+ concurrent requests using PostgreSQL optimistic locking, Transactional Outbox (SKIP LOCKED), and Idempotency Keys.',
    'Reduced p95 audit/search latency from 340ms to 12ms via PostgreSQL GIN full-text indexes, keyset cursor pagination, and Redis cache-aside; verified with k6 load benchmarks.',
  ],
  outreachRules: [
    '80% Referrals / Direct Outreach, 20% Portals: Cold applications alone convert at <3%. Message Senior Engineers/EMs with a 4-line note linking VaultFlow’s live URL and architecture.',
    'Keep DSA warm: Solve 1 timed Medium problem every morning during Weeks 13+ while waiting on interview loops.',
    'Anchor on SDE-2 / Full-Stack market value (₹25–32 LPA+ band) backed by live production proof rather than early current-CTC anchors.',
  ],
};

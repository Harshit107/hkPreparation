# Curated DSA, Machine Coding, LLD & HLD Playbooks

> **Philosophy:** At ₹25 LPA+, breadth without pattern recognition fails. Master **~85 high-signal DSA problems**, **12 LLD systems**, **10 HLD architectures**, and **6 Machine Coding drills** until you can reproduce the underlying patterns cold.

---

## 1. Curated DSA Problem List (85 Problems by Pattern)

**Execution Rule:**
- Spend max **25 minutes** per Medium problem before checking a hint.
- Maintain a **Mistake Log** (Problem, Pattern Missed, Optimal Complexity, Re-solve Date: +3 days & +14 days).
- Target Speed by Week 11: **Easy in <10 min, Medium in 18–25 min**.

### Pattern 1: Arrays, Hashing & Prefix Sums (Week 1 — 8 Problems)
| # | Problem | Difficulty | Target Time | Key Concept |
| :-: | :--- | :---: | :---: | :--- |
| 1 | Two Sum | Easy | 10m | Complement map |
| 2 | Valid Anagram | Easy | 10m | Frequency array |
| 3 | Group Anagrams | Medium | 15m | Canonical key / char count |
| 4 | Top K Frequent Elements | Medium | 20m | Bucket sort $O(n)$ vs Heap |
| 5 | Product of Array Except Self | Medium | 20m | Prefix/suffix products $O(1)$ extra space |
| 6 | Longest Consecutive Sequence | Medium | 20m | HashSet sequence-start check |
| 7 | Subarray Sum Equals K | Medium | 20m | Prefix sum + frequency map |
| 8 | Valid Sudoku | Medium | 20m | Row/Col/Box hash sets |

### Pattern 2: Two Pointers & Sliding Window (Week 2 — 9 Problems)
| # | Problem | Difficulty | Target Time | Key Concept |
| :-: | :--- | :---: | :---: | :--- |
| 9 | Valid Palindrome | Easy | 10m | Two-pointer inward scan |
| 10 | Two Sum II (Sorted) | Medium | 12m | Two pointers monotonic shrink |
| 11 | 3Sum | Medium | 20m | Sort + dedup + two pointers |
| 12 | Container With Most Water | Medium | 15m | Greedy pointer shrink |
| 13 | Trapping Rain Water | Hard | 25m | Left/right max two pointers |
| 14 | Best Time to Buy and Sell Stock | Easy | 10m | Running min prefix |
| 15 | Longest Substring Without Repeating Characters | Medium | 15m | Dynamic sliding window + last-seen index |
| 16 | Longest Repeating Character Replacement | Medium | 20m | Window validity `len - maxFreq <= k` |
| 17 | Minimum Window Substring | Hard | 25m | Contractible window + `have`/`need` count |

### Pattern 3: Stack, Monotonic Stack & Queue (Week 3 — 8 Problems)
| # | Problem | Difficulty | Target Time | Key Concept |
| :-: | :--- | :---: | :---: | :--- |
| 18 | Valid Parentheses | Easy | 10m | Matching stack |
| 19 | Min Stack | Medium | 15m | Auxiliary min state per frame |
| 20 | Evaluate Reverse Polish Notation | Medium | 15m | Expression stack |
| 21 | Daily Temperatures | Medium | 20m | Monotonic decreasing stack |
| 22 | Car Fleet | Medium | 20m | Sort by position + arrival time stack |
| 23 | Largest Rectangle in Histogram | Hard | 25m | Monotonic increasing stack boundaries |
| 24 | Implement Queue using Stacks | Easy | 12m | Amortized $O(1)$ two-stack |
| 25 | Sliding Window Maximum | Hard | 25m | Monotonic deque |

### Pattern 4: Linked Lists & Binary Search (Week 4 — 11 Problems)
| # | Problem | Difficulty | Target Time | Key Concept |
| :-: | :--- | :---: | :---: | :--- |
| 26 | Reverse Linked List | Easy | 10m | Iterative & recursive pointer flip |
| 27 | Merge Two Sorted Lists | Easy | 12m | Dummy head splice |
| 28 | Linked List Cycle | Easy | 10m | Floyd's slow/fast pointers |
| 29 | Reorder List | Medium | 20m | Midpoint + reverse + interleave |
| 30 | Remove Nth Node From End | Medium | 15m | Gap of `n` two pointers |
| 31 | Copy List with Random Pointer | Medium | 20m | Old->New map or interweaving |
| 32 | **LRU Cache** | Medium | 25m | Doubly Linked List + HashMap |
| 33 | Binary Search | Easy | 10m | Standard boundary invariants |
| 34 | Search in Rotated Sorted Array | Medium | 20m | Sorted half identification |
| 35 | Find Minimum in Rotated Sorted Array | Medium | 15m | Pivot comparison |
| 36 | Koko Eating Bananas | Medium | 20m | Binary Search on Answer space |
| 37 | Time Based Key-Value Store | Medium | 20m | Upper-bound binary search |

### Pattern 5: Trees & BST (Week 5 — 12 Problems)
| # | Problem | Difficulty | Target Time | Key Concept |
| :-: | :--- | :---: | :---: | :--- |
| 38 | Invert Binary Tree | Easy | 10m | Recursive DFS swap |
| 39 | Maximum Depth of Binary Tree | Easy | 10m | Bottom-up DFS / BFS |
| 40 | Same Tree | Easy | 10m | Structural DFS |
| 41 | Subtree of Another Tree | Easy | 15m | Subtree match |
| 42 | Binary Tree Level Order Traversal | Medium | 15m | BFS queue per level |
| 43 | Binary Tree Right Side View | Medium | 15m | Last node of BFS level |
| 44 | Validate Binary Search Tree | Medium | 18m | Min/Max range propagation |
| 45 | Lowest Common Ancestor of a BST | Medium | 15m | Split-point property |
| 46 | Kth Smallest Element in a BST | Medium | 18m | Iterative inorder traversal |
| 47 | Construct Binary Tree from Preorder & Inorder | Medium | 22m | Root split + index map |
| 48 | Binary Tree Maximum Path Sum | Hard | 25m | Global max vs single-branch return |
| 49 | Serialize and Deserialize Binary Tree | Hard | 25m | Preorder null markers |

### Pattern 6: Heaps & Intervals (Week 6 — 10 Problems)
| # | Problem | Difficulty | Target Time | Key Concept |
| :-: | :--- | :---: | :---: | :--- |
| 50 | Kth Largest Element in a Stream | Easy | 15m | Min-heap of size `k` |
| 51 | Last Stone Weight | Easy | 12m | Max-heap simulation |
| 52 | K Closest Points to Origin | Medium | 18m | Max-heap size `k` or Quickselect |
| 53 | Kth Largest Element in an Array | Medium | 18m | Min-heap / Quickselect |
| 54 | Task Scheduler | Medium | 22m | Max-heap + cooldown queue / math |
| 55 | Find Median from Data Stream | Hard | 25m | Two heaps (Max + Min balanced) |
| 56 | Merge Intervals | Medium | 15m | Sort by start + merge overlap |
| 57 | Insert Interval | Medium | 20m | Three-phase interval scan |
| 58 | Non-overlapping Intervals | Medium | 20m | Greedy sort by end time |
| 59 | Meeting Rooms II | Medium | 20m | Min-heap of end times / sweep line |

*(JS/TS Tip: Implement a clean reusable `MinHeap<T>` class in Week 6 since JS has no built-in PriorityQueue, or learn Python for DSA only if already fluent—stick to TS/JS if faster for you.)*

### Pattern 7: Graphs (Week 7 — 10 Problems)
| # | Problem | Difficulty | Target Time | Key Concept |
| :-: | :--- | :---: | :---: | :--- |
| 60 | Number of Islands | Medium | 15m | Grid DFS/BFS |
| 61 | Clone Graph | Medium | 18m | DFS + visited clone map |
| 62 | Max Area of Island | Medium | 15m | Grid DFS accumulation |
| 63 | Pacific Atlantic Water Flow | Medium | 22m | Multi-source reverse DFS from oceans |
| 64 | Rotting Oranges | Medium | 20m | Multi-source level BFS |
| 65 | Course Schedule | Medium | 20m | Cycle detection (3-color DFS / Kahn's) |
| 66 | Course Schedule II | Medium | 22m | Topological sort (Kahn's BFS) |
| 67 | Redundant Connection | Medium | 20m | Union-Find with path compression |
| 68 | Network Delay Time | Medium | 22m | Dijkstra shortest path |
| 69 | Word Ladder | Hard | 25m | Unweighted shortest path BFS |

### Pattern 8: Backtracking (Week 8 — 8 Problems)
| # | Problem | Difficulty | Target Time | Key Concept |
| :-: | :--- | :---: | :---: | :--- |
| 70 | Subsets | Medium | 15m | Include/exclude decision tree |
| 71 | Combination Sum | Medium | 18m | Unbounded index choice |
| 72 | Permutations | Medium | 18m | Used-array / swap backtracking |
| 73 | Subsets II | Medium | 18m | Sort + skip adjacent duplicates |
| 74 | Word Search | Medium | 20m | Grid DFS + visited restore |
| 75 | Palindrome Partitioning | Medium | 22m | Prefix palindrome split |
| 76 | Letter Combinations of a Phone Number | Medium | 15m | Digit-to-char mapping tree |
| 77 | N-Queens | Hard | 25m | Col + posDiag + negDiag sets |

### Pattern 9: Dynamic Programming, Greedy & Tries (Weeks 9–10 — 18 Problems)
| # | Problem | Difficulty | Target Time | Key Concept |
| :-: | :--- | :---: | :---: | :--- |
| 78 | Climbing Stairs | Easy | 10m | 1D Fibonacci state |
| 79 | House Robber | Medium | 15m | Take/skip recurrence |
| 80 | House Robber II | Medium | 18m | Circular split `[0..n-2]` vs `[1..n-1]` |
| 81 | Coin Change | Medium | 20m | Unbounded knapsack min coins |
| 82 | Maximum Product Subarray | Medium | 20m | Track both `curMax` and `curMin` |
| 83 | Longest Increasing Subsequence | Medium | 20m | $O(n^2)$ DP & $O(n \log n)$ patience sort |
| 84 | Word Break | Medium | 20m | Prefix DP + dictionary lookup |
| 85 | Partition Equal Subset Sum | Medium | 20m | 0/1 Knapsack subset sum |
| 86 | Jump Game | Medium | 15m | Greedy max-reach |
| 87 | Gas Station | Medium | 20m | Greedy reset on negative tank |
| 88 | Unique Paths | Medium | 15m | 2D grid DP |
| 89 | Longest Common Subsequence | Medium | 20m | 2D string DP |
| 90 | Edit Distance | Medium | 25m | Insert/Delete/Replace 2D DP |
| 91 | Coin Change II | Medium | 20m | Combinations order loop |
| 92 | Target Sum | Medium | 22m | Memoized `(idx, sum)` / subset diff |
| 93 | Best Time to Buy & Sell Stock with Cooldown | Medium | 22m | State machine DP (`hold/sold/rest`) |
| 94 | Implement Trie (Prefix Tree) | Medium | 18m | Children map + `isEnd` |
| 95 | Word Search II | Hard | 25m | Trie + Grid DFS pruning |

*(Core target: 85 solid problems; problems 86–95 give you full coverage if you stay ahead of pace.)*

---

## 2. LLD & Machine Coding Preparation List (12 Problems)

### How to Structure Any 45–90 Min LLD / Machine Coding Answer
1. **Clarify Requirements (5 min):** Entities, core actions, concurrency/scale constraints, out-of-scope items.
2. **Identify Core Entities & Relationships (5 min):** Nouns → Classes/Interfaces, Verbs → Methods.
3. **Apply Patterns Deliberately (10 min):** Don't force patterns; justify *why* (e.g., Strategy for pricing/splitting, State for lifecycle, Observer for notifications).
4. **Write Clean, Runnable Code (25–60 min):** Strict types, interfaces first, dependency injection, custom errors, edge-case validation, runnable driver/tests.
5. **Discuss Extensibility (5 min):** "If we add feature X tomorrow, which single class changes?"

### Must-Solve LLD Problems
| # | System | Key Patterns Tested | Target Output |
| :-: | :--- | :--- | :--- |
| 1 | **Parking Lot** | Factory, Strategy (Pricing), Singleton/DI | Multi-floor, vehicle spots, ticketing, hourly pricing |
| 2 | **Splitwise (Expense Sharing)** | Strategy (Equal/Exact/Percent), Repository | Groups, balances, debt simplification |
| 3 | **Notification Service** | Strategy, Decorator (Retry/Logging), Observer | Multi-channel (Email/SMS/Push), user prefs, templates |
| 4 | **Rate Limiter Library** | Strategy (Token Bucket / Sliding Window) | Per-user/IP limits, pluggable store interface |
| 5 | **Vending Machine / Doc State Machine** | State Pattern | Valid transitions, invalid-state errors, inventory/cash |
| 6 | **LRU / LFU Cache** | Data Structures + Generics + Eviction Strategy | $O(1)$ get/put, TTL support |
| 7 | **Pub/Sub Message Queue (In-Memory)** | Observer, Topic/Partition, Worker Pool | Topics, consumer groups, offset tracking, async dispatch |
| 8 | **Logger Framework** | Chain of Responsibility / Strategy / Sink Adapter | Levels, formatters, async buffered file/console sinks |
| 9 | **Elevator System** | State, Strategy (Scheduling SCAN/LOOK) | Multiple elevators, internal/external requests |
| 10 | **BookMyShow / Ticket Booking** | Concurrency/Locking, Strategy, State | Seat hold with TTL expiry, double-booking prevention |
| 11 | **Chess / Tic-Tac-Toe** | Command (Undo), State, Factory | Win detection, turn validation, extensible board |
| 12 | **RBAC Policy Engine** | Composite / Strategy / Policy | Roles, hierarchical permissions, resource ownership |

### Frontend Machine Coding Drills (90 Min, Vanilla React + TS, No UI Libraries)
1. **Nested Comment Thread** (recursive tree, reply, edit, delete, collapse).
2. **Autocomplete / Typeahead** (debounce, keyboard up/down/enter, `AbortController` race fix, cache).
3. **Kanban Board** (columns, drag-or-move tasks, search/filter, localStorage persistence).
4. **Virtualized / Paginated Data Table** (multi-column sort, filter, selection, sticky header).
5. **Toast Notification Manager** (portal, auto-dismiss timer pause on hover, queue limit).
6. **Multi-Step Form Wizard** (schema validation per step, back/next state retention, conditional steps).

---

## 3. HLD Interview Preparation List (10 Canonical Systems)

### 45-Minute HLD Execution Framework (₹25 LPA+ Standard)
1. **Functional & Non-Functional Requirements (5 min):** Features, Scale (DAU, QPS, Read:Write ratio), Latency SLA, Consistency vs Availability (CAP), Durability.
2. **Back-of-the-Envelope Estimation (5 min):** Peak QPS (2–3x avg), Storage/year, Bandwidth, Cache memory (80/20 rule).
3. **High-Level API & Data Model (7 min):** Core REST/RPC contracts + DB choice (SQL vs NoSQL) & primary tables/partition keys.
4. **Core Architecture Diagram (10 min):** Client → CDN → LB/API Gateway → Stateless Services → Cache → DB → Async Queues.
5. **Deep Dives & Bottlenecks (15 min):** Partitioning/Sharding, Hot-key handling, Idempotency, Caching invalidation, Failure recovery.
6. **Observability & Trade-offs (3 min):** Metrics, alerts, and what breaks at 10x scale.

### 10 Must-Master HLD Systems
| # | System | Core Focus & Trade-offs |
| :-: | :--- | :--- |
| 1 | **URL Shortener (TinyURL)** | Base62 vs MD5 collision, Key Generation Service, 301 vs 302, Redis hot-key caching |
| 2 | **Distributed Rate Limiter** | Token Bucket vs Sliding Window, Redis Lua atomicity, Race conditions, Fail-open vs Fail-closed |
| 3 | **Notification Service** | Priority queues, Channel adapters, User preferences, Rate-limiting third-party providers, Idempotency |
| 4 | **File Upload & Processing (Drive/VaultFlow)** | Presigned S3 URLs, Chunking & deduplication (hashes), Async DAG workers, CDN delivery |
| 5 | **WhatsApp-like Messaging** | WebSocket Gateway, Connection registry, Group fanout, Online/Offline sync, Read receipts |
| 6 | **Instagram / X News Feed** | Fanout-on-write vs Fanout-on-read (hybrid celebrity model), Cursor pagination, Media CDN |
| 7 | **Payment Processing / Wallet System** | Idempotency keys, Double-entry ledger, Locking vs Saga, External PSP reconciliation |
| 8 | **Expense Tracking / Splitwise at Scale** | Relational ACID ledger, Graph debt simplification async job, Read replicas for history |
| 9 | **Flash-Sale / Ticket Booking (BookMyShow)** | Inventory reservation TTL (Redis + DB), Preventing overselling under 50k RPS spikes, Virtual waiting room |
| 10 | **Distributed Metrics / Audit Log Pipeline** | High-throughput ingestion, Time-series/Append-only storage, Partitioning by time+tenant, Rollups |

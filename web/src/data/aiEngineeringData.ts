import type { AICategory, AIDayPlan, AIWeekPlan } from './types';

function makeDays(
  week: number,
  weekCode: string,
  category: AICategory,
  rows: [number, string, string[]][],
): AIDayPlan[] {
  return rows.map(([day, title, subtopics]) => ({
    id: `ai-day-${day}`,
    day,
    week,
    weekCode,
    title,
    category,
    subtopics,
  }));
}

export const AI_WEEKS: AIWeekPlan[] = [
  {
    week: 1,
    code: 'W1',
    title: 'LLM Engineering',
    category: 'llm',
    startDay: 1,
    endDay: 7,
    totalDays: 7,
    days: makeDays(1, 'W1', 'llm', [
      [1, 'LLM APIs', ['OpenAI API', 'Anthropic API', 'API authentication', 'SDK setup']],
      [2, 'Prompt Engineering', ['System prompts', 'User prompts', 'Few-shot prompting', 'Prompt templates']],
      [3, 'Generation Parameters', ['Temperature', 'Top-P', 'Max tokens', 'Context window']],
      [4, 'Structured Outputs', ['JSON mode', 'JSON Schema', 'Zod validation']],
      [5, 'Streaming', ['SSE', 'Streaming responses', 'Token-by-token generation']],
      [6, 'Function Calling', ['Tool definitions', 'Tool execution', 'Tool responses']],
      [7, 'LLM Error Handling', ['Retries', 'Rate limits', 'Timeouts', 'Token usage', 'Cost tracking']],
    ]),
  },
  {
    week: 2,
    code: 'W2',
    title: 'Embeddings and Vector Databases',
    category: 'embeddings',
    startDay: 8,
    endDay: 14,
    totalDays: 7,
    days: makeDays(2, 'W2', 'embeddings', [
      [8, 'Embeddings', ['Text embeddings', 'Embedding models', 'Vector dimensions']],
      [9, 'Vector Similarity', ['Cosine similarity', 'Dot product', 'Euclidean distance']],
      [10, 'Vector Storage', ['pgvector', 'Vector columns', 'Indexing']],
      [11, 'Vector Search', ['Similarity search', 'Top-K retrieval', 'Metadata filtering']],
      [12, 'Semantic Search', ['Query embeddings', 'Document embeddings', 'Ranking']],
      [13, 'Hybrid Search', ['Keyword search', 'Vector search', 'Reciprocal Rank Fusion']],
      [14, 'Mini Project', ['Semantic Search API with Node.js and PostgreSQL']],
    ]),
  },
  {
    week: 3,
    code: 'W3',
    title: 'RAG Engineering',
    category: 'rag',
    startDay: 15,
    endDay: 21,
    totalDays: 7,
    days: makeDays(3, 'W3', 'rag', [
      [15, 'RAG Architecture', ['Indexing pipeline', 'Retrieval pipeline', 'Generation pipeline']],
      [16, 'Document Processing', ['PDF parsing', 'Text extraction', 'Metadata extraction']],
      [17, 'Chunking', ['Fixed-size', 'Recursive', 'Semantic chunking', 'Overlap']],
      [18, 'Embedding Pipeline', ['Batch embeddings', 'Storage', 'Re-indexing']],
      [19, 'Retrieval Strategies', ['Similarity search', 'MMR', 'Metadata filtering']],
      [20, 'RAG Optimization', ['Reranking', 'Query rewriting', 'Contextual retrieval']],
      [21, 'RAG Evaluation', ['Retrieval precision', 'Recall', 'Groundedness', 'Hallucination checks']],
    ]),
  },
  {
    week: 4,
    code: 'W4',
    title: 'AI Agents and Orchestration',
    category: 'agents',
    startDay: 22,
    endDay: 30,
    totalDays: 9,
    days: makeDays(4, 'W4', 'agents', [
      [22, 'Agent Architecture', ['Agent loop', 'Planning', 'Execution', 'Observation']],
      [23, 'Tool Calling', ['Tool schemas', 'Tool execution', 'Validation', 'Error handling']],
      [24, 'Agent Memory', ['Conversation memory', 'Persistent memory', 'Summarization']],
      [25, 'Agent State', ['State management', 'Checkpoints', 'State persistence']],
      [26, 'Workflow Orchestration', ['Sequential workflows', 'Conditional routing', 'Parallel execution']],
      [27, 'LangGraph', ['Nodes', 'Edges', 'State', 'Conditional edges', 'Cycles']],
      [28, 'Agent Reliability', ['Tool failures', 'Retry strategies', 'Termination conditions']],
      [29, 'Multi-Agent Systems', ['Supervisor', 'Worker agents', 'Agent communication']],
      [30, 'Mini Project', ['Research Agent with multiple tools']],
    ]),
  },
  {
    week: 5,
    code: 'W5',
    title: 'MCP Engineering',
    category: 'mcp',
    startDay: 31,
    endDay: 37,
    totalDays: 7,
    days: makeDays(5, 'W5', 'mcp', [
      [31, 'MCP Architecture', ['Hosts', 'Clients', 'Servers', 'Protocol lifecycle']],
      [32, 'MCP SDK', ['TypeScript SDK', 'Server initialization', 'Client initialization']],
      [33, 'MCP Tools', ['Tool registration', 'Input schemas', 'Tool execution']],
      [34, 'MCP Resources', ['Resource registration', 'Resource templates', 'Reading resources']],
      [35, 'MCP Prompts', ['Prompt registration', 'Arguments', 'Prompt retrieval']],
      [36, 'MCP Transport', ['stdio', 'Streamable HTTP', 'Session management']],
      [37, 'MCP Client', ['Server connection', 'Tool discovery', 'Tool invocation']],
    ]),
  },
  {
    week: 6,
    code: 'W6',
    title: 'MCP Advanced + AI Coding Tools',
    category: 'coding-tools',
    startDay: 38,
    endDay: 44,
    totalDays: 7,
    days: makeDays(6, 'W6', 'coding-tools', [
      [38, 'MCP Integrations', ['PostgreSQL', 'Filesystem', 'REST API integrations']],
      [39, 'MCP Authentication', ['OAuth', 'Authorization', 'Access control']],
      [40, 'MCP Security', ['Input validation', 'Tool permissions', 'Prompt injection', 'Sandboxing']],
      [41, 'Claude Code', ['Installation', 'CLAUDE.md', 'Context', 'Subagents', 'Hooks']],
      [42, 'Cursor', ['Project rules', 'Codebase indexing', 'Agent mode', 'Debugging']],
      [43, 'OpenAI Codex', ['Task delegation', 'Coding agents', 'Code review', 'Testing']],
      [44, 'Agentic Coding', ['Planning', 'Task decomposition', 'Context management', 'Verification']],
    ]),
  },
  {
    week: 7,
    code: 'W7',
    title: 'Project 1: AI Knowledge Assistant',
    category: 'project',
    startDay: 45,
    endDay: 51,
    totalDays: 7,
    days: makeDays(7, 'W7', 'project', [
      [45, 'Architecture', ['System design', 'Database schema', 'API structure']],
      [46, 'Document Upload', ['File handling', 'Validation', 'PDF parsing']],
      [47, 'Processing Pipeline', ['Chunking', 'Metadata extraction', 'Embedding generation']],
      [48, 'Vector Database', ['pgvector', 'Indexing', 'Retrieval']],
      [49, 'RAG Integration', ['Context construction', 'LLM integration', 'Streaming']],
      [50, 'Conversation Management', ['Chat history', 'Source citations', 'Authentication']],
      [51, 'Production Readiness', ['Testing', 'Logging', 'Error handling', 'Docker deployment']],
    ]),
  },
  {
    week: 8,
    code: 'W8',
    title: 'Project 2: Autonomous AI Agent',
    category: 'project',
    startDay: 52,
    endDay: 60,
    totalDays: 9,
    days: makeDays(8, 'W8', 'project', [
      [52, 'Agent Architecture', ['Agent design', 'Task planning', 'Execution loop']],
      [53, 'Tool Integration', ['Function calling', 'External APIs', 'Tool validation']],
      [54, 'MCP Integration', ['Custom MCP server', 'Client connection', 'Tool discovery']],
      [55, 'Database Integration', ['PostgreSQL', 'Persistent state', 'Conversation storage']],
      [56, 'Multi-Step Execution', ['Agent workflows', 'Conditional execution', 'State management']],
      [57, 'Human-in-the-Loop', ['Approval workflows', 'Permissions', 'Sensitive actions']],
      [58, 'Background Processing', ['Redis', 'BullMQ', 'Job queues', 'Retries']],
      [59, 'Production Engineering', ['Logging', 'Monitoring', 'Testing', 'Security']],
      [60, 'Deployment', ['Docker', 'Cloud deployment', 'Environment configuration', 'Documentation']],
    ]),
  },
];

export const ALL_AI_DAYS: AIDayPlan[] = AI_WEEKS.flatMap((w) => w.days);

export const FINAL_SKILL_CHECKLIST: string[] = [
  'LLM Engineering',
  'Prompt Engineering',
  'Function Calling',
  'Embeddings',
  'Vector Databases',
  'Semantic and Hybrid Search',
  'RAG Engineering',
  'RAG Evaluation',
  'AI Agents',
  'LangGraph',
  'Multi-Agent Systems',
  'MCP Server Development',
  'MCP Client Development',
  'MCP Security',
  'Claude Code',
  'Cursor',
  'OpenAI Codex',
  'Production AI Applications',
  'Docker and Deployment',
];

export const AI_TARGET_STATEMENT =
  'Build two working AI applications and develop the skills needed to pursue ₹25 LPA Software Engineer / AI Engineer opportunities.';

export const AI_BONUS_TOPICS: { day: number; title: string; subtopics: string[] }[] = [
  { day: 61, title: 'LLM Observability', subtopics: ['OpenTelemetry', 'Langfuse / LangSmith', 'Trace spans', 'Latency breakdown'] },
  { day: 62, title: 'Prompt Caching & Cost', subtopics: ['Provider prompt caching', 'Semantic caching (Redis)', 'Model routing'] },
  { day: 63, title: 'LLM Evaluation Pipelines', subtopics: ['Golden datasets', 'LLM-as-a-judge', 'Regression CI checks'] },
  { day: 64, title: 'Guardrails & Safety', subtopics: ['PII redaction', 'Moderation filters', 'Output schema fallbacks'] },
  { day: 65, title: 'Rate Limiting & Quotas', subtopics: ['Token-based buckets', 'Per-tenant budgets', 'Backpressure'] },
  { day: 66, title: 'Streaming UX Patterns', subtopics: ['Vercel AI SDK / SSE', 'AbortController cancel', 'Partial UI rendering'] },
  { day: 67, title: 'Hybrid RAG Tuning', subtopics: ['Query expansion', 'Reranker latency', 'Chunk window debugging'] },
  { day: 68, title: 'Fine-Tuning Basics', subtopics: ['LoRA / QLoRA concepts', 'When to fine-tune vs RAG', 'Data formatting'] },
  { day: 69, title: 'Local & Open Models', subtopics: ['Ollama / vLLM overview', 'Quantization basics', 'Self-hosting trade-offs'] },
  { day: 70, title: 'Agent Testing & Mocks', subtopics: ['Deterministic tool mocks', 'Replay traces', 'Flake reduction'] },
  { day: 71, title: 'Async Agent UX', subtopics: ['WebSocket / polling status', 'Step timelines', 'Human-in-loop UI'] },
  { day: 72, title: 'Multi-Tenant AI DB', subtopics: ['Row-level security', 'Tenant-scoped pgvector', 'Data deletion/GDPR'] },
  { day: 73, title: 'AI API Security', subtopics: ['Indirect prompt injection', 'SSRF in tool calls', 'Secret isolation'] },
  { day: 74, title: 'Scale & Concurrency', subtopics: ['Connection pooling', 'Worker autoscaling', 'Dead-letter queues'] },
  { day: 75, title: 'AI HLD: RAG Platform', subtopics: ['50M-doc architecture', 'Shard vs HNSW RAM math', 'Failure modes'] },
  { day: 76, title: 'AI HLD: Agent System', subtopics: ['Durable execution', 'Approval state machine', 'Cost guardrails'] },
  { day: 77, title: 'AI HLD: Code Assistant', subtopics: ['Repo indexing', 'AST chunking', 'Context window packing'] },
  { day: 78, title: 'MCP Production Deploy', subtopics: ['Streamable HTTP scaling', 'OAuth token refresh', 'Audit logging'] },
  { day: 79, title: 'Project 1 Polish', subtopics: ['README diagram', 'Benchmarks', 'Live smoke test'] },
  { day: 80, title: 'Project 2 Polish', subtopics: ['Demo recording', 'Failure recovery notes', 'Env hardening'] },
  { day: 81, title: 'Resume & Case Studies', subtopics: ['Quantified metrics', 'Trade-off bullets', 'GitHub hygiene'] },
  { day: 82, title: 'AI System Design Mock', subtopics: ['45m end-to-end drill', 'Bottleneck defense', 'Cost estimates'] },
  { day: 83, title: 'Deep-Dive Oral Drill', subtopics: ['RAG vs agents', 'MCP vs REST', 'Eval & hallucination fixes'] },
  { day: 84, title: 'Final Readiness Audit', subtopics: ['Checklist review', 'Weak-spot repair', 'Interview prep lock-in'] },
];

export function getAiBlockForRoadmapDay(weekNumber: number, dayIndex: number): {
  day: number;
  title: string;
  subtopics: string[];
  isBonus: boolean;
} {
  const globalDay = (weekNumber - 1) * 7 + dayIndex + 1;
  const core = ALL_AI_DAYS.find((d) => d.day === globalDay);
  if (core) {
    return {
      day: core.day,
      title: core.title,
      subtopics: core.subtopics,
      isBonus: false,
    };
  }
  const bonus = AI_BONUS_TOPICS.find((b) => b.day === globalDay) ?? AI_BONUS_TOPICS[AI_BONUS_TOPICS.length - 1];
  return {
    day: globalDay,
    title: bonus.title,
    subtopics: bonus.subtopics,
    isBonus: true,
  };
}

export function getWeekByDay(day: number): AIWeekPlan | null {
  return AI_WEEKS.find((w) => day >= w.startDay && day <= w.endDay) ?? AI_WEEKS[0] ?? null;
}

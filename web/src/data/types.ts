export type NavSection =
  | 'overview'
  | 'roadmap'
  | 'capstone'
  | 'dsa'
  | 'design'
  | 'strategy'
  | 'people'
  | 'ai'
  | 'js-fundamentals';

export type DsaDifficulty = 'Easy' | 'Medium' | 'Hard';
export type DsaStatus = 'todo' | 'solved' | 'review';

export interface DsaProblem {
  id: string;
  number: number;
  title: string;
  pattern: string;
  week: number;
  difficulty: DsaDifficulty;
  targetMinutes: number;
  keyConcept: string;
}

export interface DaySchedule {
  id: string;
  day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';
  hours: number;
  blocks: {
    label: string;
    duration: string;
    detail: string;
  }[];
}

export interface InterviewQuestion {
  question: string;
  seniorGuidance: string;
}

export interface WeekPlan {
  week: number;
  code: string;
  phase: 1 | 2 | 3 | 4;
  phaseTitle: string;
  title: string;
  focusHours: {
    fundamentals: number;
    capstone: number;
    practice: number;
    assessment: number;
  };
  learningObjectives: string[];
  topics: { area: string; items: string[] }[];
  dailySchedule: DaySchedule[];
  assignments: string[];
  dsaTitles: string[];
  designExercise: {
    kind: 'LLD' | 'HLD' | 'Frontend' | 'LLD + HLD' | 'Review';
    summary: string;
  };
  capstoneMilestone: string;
  interviewQuestions: InterviewQuestion[];
  weeklyAssessment: string;
  expectedOutcome: string;
}

export interface LldProblem {
  id: string;
  number: number;
  title: string;
  patterns: string;
  scope: string;
  week: number;
}

export interface HldProblem {
  id: string;
  number: number;
  title: string;
  coreFocus: string;
  week: number;
}

export interface MachineCodingDrill {
  id: string;
  number: number;
  title: string;
  requirements: string;
  week: number;
}

export interface ArchitectureNode {
  id: string;
  name: string;
  layer: string;
  tech: string;
  role: string;
  whyChosen: string;
  alternatives: string;
  pitfall: string;
}

export interface PhaseInfo {
  phase: number;
  weeks: string;
  title: string;
  summary: string;
}

export interface SkillGap {
  id: string;
  title: string;
  impact: 'Critical' | 'High';
  detail: string;
}

export interface TimetableRow {
  slot: string;
  duration: string;
  focus: string;
  details: string;
  kind?: string;
}

export interface SkillMatrixRow {
  id: string;
  domain: string;
  skills: string;
  current: string;
  target: string;
  verification: string;
}

export type ArchNode = ArchitectureNode;
export type SkillRow = SkillMatrixRow;

export interface CalibrationRow {
  dimension: string;
  fresher: string;
  target25L: string;
}

export interface ResourceGroup {
  domain: string;
  items: { title: string; url: string; note: string }[];
}

// AI Curriculum Types
export type AIStatus = 'todo' | 'in-progress' | 'completed' | 'review';

export type AIDayStatus = 'todo' | 'completed';

export type AIWeekStatus = 'todo' | 'in-progress' | 'completed';

export type AICategory =
  | 'llm'
  | 'embeddings'
  | 'rag'
  | 'agents'
  | 'mcp'
  | 'coding-tools'
  | 'project'
  | 'revision';

export interface AILearningBlock {
  label: string;
  duration: string;
  detail: string;
}

export interface AIDayPlan {
  id: string;
  day: number;
  week: number;
  weekCode: string;
  title: string;
  category: AICategory;
  subtopics: string[];
}

export interface AIWeekPlan {
  week: number;
  code: string;
  title: string;
  category: AICategory;
  days: AIDayPlan[];
  startDay: number;
  endDay: number;
  totalDays: number;
}

export interface AIProjectSpec {
  id: string;
  name: string;
  subtitle: string;
  week: number;
  days: string;
  description: string;
  features: string[];
  deliverable: string;
}

// JS Fundamentals Types
export interface JsTable {
  headers: string[];
  rows: string[][];
}

export interface JsSubtopic {
  id: string;
  code: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  codeBlock?: {
    label?: string;
    language?: string;
    content: string;
  };
  extraCodeBlocks?: {
    label?: string;
    language?: string;
    content: string;
  }[];
  table?: JsTable;
  answer?: string;
  callout?: string;
  checklist?: string[];
}

export interface JsTopic {
  id: string;
  number: number;
  title: string;
  summary: string;
  subtopics: JsSubtopic[];
}

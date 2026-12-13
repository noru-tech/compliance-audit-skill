// Shared type declarations for the scripts. Types only: this file is never
// loaded at runtime. The scripts refer to it from JSDoc, for example
// `import('./lib/types').Finding`.

// --- command line ------------------------------------------------------------

export type ArgSpec = Record<string, 'string' | 'boolean'>;

/** What parseArgs returns for a spec: every option may be absent. */
export type ParsedArgs<S extends ArgSpec> = {
  [K in keyof S]?: S[K] extends 'boolean' ? true : string;
};

// --- JSON written by an agent --------------------------------------------------

/**
 * A reviewer or verifier result file as parsed, before any validation.
 * An agent wrote it, so it can hold anything: every field read from it is
 * checked by the script before it is used.
 */
export type AgentJson = any;

/** The outcome of reading a file an agent was asked to write. */
export interface AgentFile {
  missing?: true;
  value?: AgentJson;
  error?: string;
}

// --- catalog: checks/*.json ------------------------------------------------------

export interface FilesCollector {
  id: string;
  type: 'files';
  globs: string[];
  max?: number;
}

export interface GrepCollector {
  id: string;
  type: 'grep';
  globs: string[];
  regex: string;
  flags?: string;
  max?: number;
}

export interface GithubApiCollector {
  id: string;
  type: 'github_api';
  name: string;
}

export type Collector = FilesCollector | GrepCollector | GithubApiCollector;

export interface Check {
  id: string;
  title: string;
  domain: string;
  provable_from: string[];
  signals: string[];
  pass_criteria: string;
  fail_criteria: string;
  inconclusive_when: string;
  applies_when?: { any: string[] };
  when_not_applicable?: string;
  collectors?: Collector[];
  /** Framework id -> control ids the check is evidence for. */
  mappings: Record<string, string[]>;
  /** Framework id -> control id -> why the check is evidence for it. */
  mapping_basis?: Record<string, Record<string, string>>;
  /** Framework id -> whether the mapping was confirmed against the full text. */
  mappings_confirmed?: Record<string, boolean>;
  auditor_note: string;
  remediation_hint?: string;
}

// --- catalog: frameworks/*.json ----------------------------------------------------

interface FrameworkCategoryBase {
  id: string;
  name: string;
  default: boolean;
}

/** A category lists its controls, or gives a numbered range of them. */
export type FrameworkCategory = FrameworkCategoryBase &
  ({ controls: string[]; range?: undefined } | { controls?: undefined; range: { prefix: string; count: number } });

export interface Framework {
  id: string;
  name: string;
  label: string;
  source_note: string;
  categories: FrameworkCategory[];
  /** Control id -> short topic. Not every control has one. */
  topics: Record<string, string>;
  /** Control id -> what an auditor asks for. Only controls outside the repository. */
  outside_repo: Record<string, { topic: string; evidence: string }>;
  verification: { date: string; identifiers: string; [key: string]: string };
  not_yet_covered_note?: string;
}

export interface FrameworkControl {
  id: string;
  category: string;
  category_name: string;
}

// --- repository ------------------------------------------------------------------

export interface Remote {
  host: string;
  owner: string;
  name: string;
}

export interface GitInfo {
  commit: string | null;
  dirty: boolean | null;
  remote: Remote | null;
  is_git: boolean;
  prefix: string;
}

// --- plan.json ---------------------------------------------------------------------

/** A check that does not apply always carries the reason. */
export type PlannedCheck =
  | { id: string; domain: string; applicable: true; reason: null }
  | { id: string; domain: string; applicable: false; reason: string; /** Left out by --domains, not by the stack. */ not_selected?: true };

export interface PlanGroup {
  id: string;
  checks: string[];
}

export interface Plan {
  schema_version: string;
  skill_version: string;
  run_id: string;
  created_at: string;
  repo: {
    path: string;
    name: string;
    commit: string | null;
    dirty: boolean | null;
    is_git: boolean;
    git_prefix: string;
    remote: Remote | null;
  };
  frameworks: string[];
  /** Framework id -> selected category ids. */
  categories: Record<string, string[]>;
  stack: string[];
  file_count: number;
  github: { requested: boolean; repo: string | null };
  /** The check domains chosen with --domains; absent when every domain is reviewed. */
  domains?: string[];
  checks: PlannedCheck[];
  groups: PlanGroup[];
  estimate: { reviewer_agents: number; verifier_agents_max: number };
}

// --- evidence ----------------------------------------------------------------------

/** What an absence search needs: the tree and the run directory. */
export interface TreeContext {
  repo: string;
  runDir: string;
  files: string[];
}

/** What validating a new citation needs: the tree, and the commit to record. */
export interface EvidenceContext extends TreeContext {
  commit: string | null;
}

/**
 * An evidence item as an agent wrote it. Nothing about it is known yet, so
 * every field is `unknown` until the validator has checked it.
 */
export interface EvidenceInput {
  kind?: unknown;
  path?: unknown;
  start_line?: unknown;
  end_line?: unknown;
  snippet?: unknown;
  globs?: unknown;
  regex?: unknown;
}

export interface SnippetEvidence {
  kind: 'snippet';
  source: 'repo' | 'collected';
  path: string;
  start_line: number;
  end_line: number;
  snippet: string;
  snippet_sha256: string;
  commit: string | null;
  relocated_from?: { start_line: number; end_line: number };
}

export interface AbsenceEvidence {
  kind: 'absence';
  globs: string[];
  regex: string | null;
  files_searched: number;
}

/** Evidence the validator accepted. */
export type Evidence = SnippetEvidence | AbsenceEvidence;

export type EvidenceResult = { ok: true; evidence: Evidence } | { ok: false; error: string };

export type ManifestEntry = { id: string; check_id: string; cited_by: string } & (
  | Omit<SnippetEvidence, 'snippet'>
  | AbsenceEvidence
);

// --- collectors --------------------------------------------------------------------

export type GhResult =
  | { ok: true; body: unknown }
  | { ok: false; status: number | null; message: string };

export interface FilesCandidate {
  type: 'files';
  globs: string[];
  matches: string[];
  truncated: boolean;
  available?: undefined;
}

export interface GrepCandidate {
  type: 'grep';
  regex: string;
  globs: string[];
  files_searched: number;
  matches: { path: string; line: number; text: string }[];
  truncated: boolean;
  available?: undefined;
}

export type GithubApiCandidate =
  | { type: 'github_api'; available: false; reason: string }
  | { type: 'github_api'; available: true; cite_as: string; file: string; note: string; reason?: undefined };

export type Candidate = FilesCandidate | GrepCandidate | GithubApiCandidate;

export interface CollectorCache {
  branch_protection?: GithubApiCandidate;
}

/** collected/collectors.json */
export interface CollectorsUsed {
  built_in: string[];
  github_api: { requested: boolean; used: boolean; reason: string | null };
  external_scanners: string[];
}

// --- reviews and verification --------------------------------------------------------

export type Verdict = 'verified' | 'failed' | 'inconclusive';
export type VerifierVerdict = 'upheld' | 'refuted' | 'inconclusive';
export type ControlStatus = Verdict | 'outside_repo' | 'not_covered';

export interface ReviewOk {
  status: 'ok';
  verdict: Verdict;
  rationale: string;
  evidence: Evidence[];
  gaps_considered: string[];
  remediation: string | null;
}

export interface ReviewNotOk {
  status: 'rejected' | 'missing';
  errors: string[];
  /** The verdict a rejected result claimed, as written: not validated. */
  claimed_verdict?: unknown;
}

export type ReviewOutcome = ReviewOk | ReviewNotOk;

export interface VerificationOk {
  status: 'ok';
  verdict: VerifierVerdict;
  rationale: string;
  evidence: Evidence[];
}

export interface VerificationNotOk {
  status: 'rejected' | 'missing';
  errors: string[];
}

export type VerificationOutcome = VerificationOk | VerificationNotOk;

export interface Run {
  runDir: string;
  plan: Plan;
  checks: Map<string, Check>;
  ctx: EvidenceContext;
}

// --- findings.json (report-schema.json) ------------------------------------------------

/** The part of a finding that merge decides from the review and verification. */
export interface FindingDecision {
  verdict: Verdict;
  decided_by: 'script' | 'reviewer' | 'reviewer+verifier';
  rationale: string;
  evidence: Evidence[];
  reviewer_verdict: Verdict | null;
  verifier_verdict: VerifierVerdict | null;
  verifier_rationale: string | null;
  verifier_evidence: Evidence[];
  remediation: string | null;
  gaps_considered: string[];
  notes: string[];
}

export interface Finding extends FindingDecision {
  check_id: string;
  title: string;
  domain: string;
  mappings: Record<string, string[]>;
  mapping_basis: Record<string, Record<string, string>>;
  mappings_confirmed: Record<string, boolean>;
  auditor_note: string;
}

export interface ControlRow {
  id: string;
  category: string;
  topic: string | null;
  status: ControlStatus;
  checks: string[];
  evidence_requested: string | null;
}

export interface ScopeRow {
  label: string;
  controls_in_scope: number;
  assessed_from_code: number;
  verified: number;
  failed: number;
  inconclusive: number;
  outside_repo: number;
  not_covered: number;
  categories: string[];
}

export interface ReportRepository {
  name: string;
  commit: string | null;
  uncommitted_changes: boolean | null;
  git_prefix?: string;
  remote: Remote | null;
}

export interface Report {
  schema_version: string;
  tool: { name: string; version: string };
  disclaimer: string;
  run: {
    id: string;
    created_at: string;
    merged_at: string;
    repository: ReportRepository;
    frameworks: string[];
    stack: string[];
    file_count: number;
    /** Present on a partial run: the only check domains that were reviewed. */
    domains?: string[];
    collectors: CollectorsUsed;
    complete: boolean;
    incomplete: string[];
  };
  /** Framework id -> totals. */
  scope: Record<string, ScopeRow>;
  findings: Finding[];
  /** Framework id -> one row per control in scope. */
  controls: Record<string, ControlRow[]>;
}

// --- the JSON Schema subset lib/schema.cjs understands -----------------------------------

export interface JsonSchema {
  $ref?: string;
  type?: string | string[];
  enum?: unknown[];
  const?: unknown;
  minLength?: number;
  pattern?: string;
  minItems?: number;
  items?: JsonSchema;
  required?: string[];
  properties?: Record<string, JsonSchema>;
  additionalProperties?: boolean | JsonSchema;
  definitions?: Record<string, JsonSchema>;
}

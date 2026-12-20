/**
 * Claude Code Workflow System
 * Reconstructed from Claude Code v2.1.337 JIT binary analysis
 *
 * Source: Rounds 21-40 (Workflow discovery), Task 2 (Workflow Analysis)
 * Evidence: 6 built-in workflows, workflow registry at offset 188712888
 *
 * Original: minified JavaScript workflow definitions
 * Reconstructed: TypeScript with inferred type annotations
 */

// ============================================================================
// Workflow Types
// ============================================================================

export type WorkflowPhase = {
  title: string;
  detail: string;
};

export type WorkflowMeta = {
  name: string;
  description: string;
  whenToUse: string;
  phases: WorkflowPhase[];
};

export type WorkflowDefinition = {
  meta: WorkflowMeta;
  execute: (args: string, context: WorkflowContext) => Promise<WorkflowResult>;
};

export type WorkflowContext = {
  model: string;
  effort: EffortLevel;
  tools: string[];
  sessionId: string;
};

export type WorkflowResult = {
  success: boolean;
  output: string;
  artifacts?: Record<string, unknown>;
};

export type EffortLevel = 'low' | 'medium' | 'high' | 'xhigh' | 'max';

// ============================================================================
// Built-in Workflows Registry
// ============================================================================

export const BUILTIN_WORKFLOWS: Record<string, WorkflowMeta> = {
  autopilot: {
    name: 'autopilot',
    description: 'Autonomous task execution with minimal supervision',
    whenToUse:
      'When the user wants Claude to handle a multi-step task end-to-end without check-ins',
    phases: [
      { title: 'Plan', detail: 'Decompose task into actionable steps' },
      { title: 'Execute', detail: 'Run steps sequentially with tool calls' },
      { title: 'Verify', detail: 'Check results at each step' },
      { title: 'Report', detail: 'Summarize outcome and next steps' },
    ],
  },
  bugfix: {
    name: 'bugfix',
    description: 'Systematic bug investigation and resolution',
    whenToUse:
      'When the user reports a bug and wants root cause analysis plus fix',
    phases: [
      { title: 'Reproduce', detail: 'Identify reproduction steps' },
      { title: 'Investigate', detail: 'Trace code path, check logs' },
      { title: 'Fix', detail: 'Implement and test the fix' },
      { title: 'Verify', detail: 'Confirm fix resolves the issue' },
    ],
  },
  dashboard: {
    name: 'dashboard',
    description: 'Generate and manage dashboard views',
    whenToUse:
      'When the user wants data visualization or status overview',
    phases: [
      { title: 'Collect', detail: 'Gather data from available sources' },
      { title: 'Process', detail: 'Transform and aggregate data' },
      { title: 'Render', detail: 'Generate dashboard output' },
    ],
  },
  docs: {
    name: 'docs',
    description: 'Documentation generation and analysis',
    whenToUse:
      'When the user wants to generate, update, or analyze documentation',
    phases: [
      { title: 'Analyze', detail: 'Review existing code and docs' },
      { title: 'Generate', detail: 'Produce documentation content' },
      { title: 'Review', detail: 'Check completeness and accuracy' },
    ],
  },
  investigate: {
    name: 'investigate',
    description: 'Deep investigation into a topic or codebase',
    whenToUse:
      'When the user wants thorough analysis of a complex issue',
    phases: [
      { title: 'Scope', detail: 'Define investigation boundaries' },
      { title: 'Search', detail: 'Gather relevant information' },
      { title: 'Analyze', detail: 'Synthesize findings' },
      { title: 'Report', detail: 'Present conclusions with evidence' },
    ],
  },
  'deep-research': {
    name: 'deep-research',
    description:
      'Deep research harness -- fan-out web searches, fetch sources, adversarially verify claims, synthesize a cited report.',
    whenToUse:
      'When the user wants a deep, multi-source, fact-checked research report on any topic. BEFORE invoking, check if the question is specific enough to research directly -- if underspecified (e.g., "what car to buy" without budget/use-case/region), ask 2-3 clarifying questions to narrow scope. Then pass the refined question as args, weaving the answers in.',
    phases: [
      { title: 'Scope', detail: 'Decompose question (from args) into 5 search angles' },
      { title: 'Search', detail: '5 parallel WebSearch agents, one per angle' },
      { title: 'Fetch', detail: 'URL-dedup, fetch top 15 sources, extract falsifiable claims' },
      { title: 'Verify', detail: '3-vote adversarial verification per claim (need 2/3 refutes to kill)' },
      { title: 'Synthesize', detail: 'Merge semantic dupes, rank by confidence, cite sources' },
    ],
  },
};

// ============================================================================
// Workflow Loader
// ============================================================================

export type WorkflowLoader = {
  loadWorkflow(name: string): Promise<WorkflowDefinition | null>;
  listWorkflows(): Promise<string[]>;
  registerWorkflow(workflow: WorkflowDefinition): void;
};

/**
 * Workflow registry loaded from plugin system.
 * Workflows can be built-in or loaded from plugins.
 */
export class WorkflowRegistry {
  private workflows: Map<string, WorkflowDefinition> = new Map();

  register(workflow: WorkflowDefinition): void {
    this.workflows.set(workflow.meta.name, workflow);
  }

  get(name: string): WorkflowDefinition | undefined {
    return this.workflows.get(name);
  }

  list(): string[] {
    return Array.from(this.workflows.keys());
  }

  has(name: string): boolean {
    return this.workflows.has(name);
  }
}

// ============================================================================
// Workflow Execution Pipeline
// ============================================================================

export type PipelinePhase = {
  name: string;
  execute: (context: WorkflowContext, input: unknown) => Promise<unknown>;
};

/**
 * Executes a workflow through its defined phases.
 * Each phase receives the output of the previous phase.
 */
export async function executeWorkflow(
  workflow: WorkflowDefinition,
  args: string,
  context: WorkflowContext,
): Promise<WorkflowResult> {
  let currentInput: unknown = args;

  for (const phase of workflow.meta.phases) {
    // Phase execution would be handled by the workflow's execute method
    // This is a simplified pipeline representation
    currentInput = { phase: phase.title, input: currentInput };
  }

  return workflow.execute(args, context);
}

// ============================================================================
// Feature Flags for Workflows
// ============================================================================

/**
 * tengu_* feature flags that control workflow behavior.
 * These are A/B testing flags managed by Anthropic.
 */
export const WORKFLOW_FEATURE_FLAGS = {
  tengu_sorrel_avocet: 'deep-research workflow enabled',
  tengu_bypass_auto_switch_held_start: 'Bypass auto model switching',
  tengu_bypass_auto_switch_eligible: 'Eligible for auto-switch bypass',
} as const;

export type WorkflowFeatureFlag = keyof typeof WORKFLOW_FEATURE_FLAGS;

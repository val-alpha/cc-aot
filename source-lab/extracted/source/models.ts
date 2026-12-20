/**
 * Claude Code Model System
 * Reconstructed from Claude Code v2.1.337 JIT binary analysis
 *
 * Source: Rounds 17, 26 (Model discovery), COMPLETE-DISCOVERY.md
 * Evidence: 100+ model variants, effort levels, cost index
 *
 * Original: minified JavaScript model configuration
 * Reconstructed: TypeScript with inferred type annotations
 */

// ============================================================================
// Effort Levels
// ============================================================================

export type EffortLevel = 'low' | 'medium' | 'high' | 'xhigh' | 'max';

export const EFFORT_LEVELS: EffortLevel[] = ['low', 'medium', 'high', 'xhigh', 'max'];

/**
 * Cost multiplier per effort level.
 * Higher effort = more tokens = higher cost.
 */
export const EFFORT_COST_INDEX: Record<EffortLevel, number> = {
  low: 0.5,
  medium: 1.0,
  high: 2.0,
  xhigh: 4.0,
  max: 8.0,
};

// ============================================================================
// Model Families
// ============================================================================

export type ModelFamily = 'opus' | 'sonnet' | 'haiku' | 'fable' | 'mythos';

export type ModelTier = '3' | '4' | '5';

/**
 * Model name variants discovered in binary.
 * Format: claude-{family}-{version} or claude-{family}-{version}-{variant}
 */
export const MODEL_VARIANTS: string[] = [
  // Opus family
  'claude-opus-4',
  'claude-opus-4-1',
  'claude-opus-4-5',
  'claude-opus-4-6',
  'claude-opus-4-7',
  'claude-opus-4-8',
  'claude-opus-5',
  'claude-opus-5-5',
  // Sonnet family
  'claude-sonnet-3-7',
  'claude-sonnet-4',
  'claude-sonnet-4-0',
  'claude-sonnet-4-5',
  'claude-sonnet-4-6',
  'claude-sonnet-5',
  'claude-sonnet-5-5',
  // Haiku family
  'claude-haiku-3-55',
  'claude-haiku-4-5',
  'claude-haiku-5-5',
  // Fable family
  'claude-fable-5',
  'claude-fable-5-1',
  'claude-fable-5-2',
  'claude-mythos-5',
  // Mythos family
  'claude-mythos-5-1',
  'claude-mythos-5-2',
  'claude-mythos-preview',
];

// ============================================================================
// Model Capabilities
// ============================================================================

export type ModelCapability = {
  effort: boolean;
  adaptive_thinking: boolean;
  reasoning: boolean;
  vision: boolean;
  tools: boolean;
  mcp: boolean;
};

export type ModelConfig = {
  name: string;
  family: ModelFamily;
  tier: ModelTier;
  contextWindow: number;
  maxOutputTokens: number;
  defaultEffort: EffortLevel;
  capabilities: ModelCapability;
  costMultiplier: number;
};

/**
 * Model catalog with configurations.
 * Inferred from binary analysis of model config chunks.
 */
export const MODEL_CATALOG: Record<string, ModelConfig> = {
  'claude-opus-4': {
    name: 'claude-opus-4',
    family: 'opus',
    tier: '4',
    contextWindow: 200000,
    maxOutputTokens: 32000,
    defaultEffort: 'high',
    capabilities: {
      effort: true,
      adaptive_thinking: true,
      reasoning: true,
      vision: true,
      tools: true,
      mcp: true,
    },
    costMultiplier: 3.0,
  },
  'claude-sonnet-4': {
    name: 'claude-sonnet-4',
    family: 'sonnet',
    tier: '4',
    contextWindow: 200000,
    maxOutputTokens: 64000,
    defaultEffort: 'medium',
    capabilities: {
      effort: true,
      adaptive_thinking: true,
      reasoning: true,
      vision: true,
      tools: true,
      mcp: true,
    },
    costMultiplier: 1.0,
  },
  'claude-haiku-4-5': {
    name: 'claude-haiku-4-5',
    family: 'haiku',
    tier: '4',
    contextWindow: 200000,
    maxOutputTokens: 64000,
    defaultEffort: 'low',
    capabilities: {
      effort: true,
      adaptive_thinking: false,
      reasoning: false,
      vision: true,
      tools: true,
      mcp: true,
    },
    costMultiplier: 0.25,
  },
};

// ============================================================================
// Model Selection
// ============================================================================

/**
 * Selects the appropriate model based on task requirements.
 * Uses effort level and task complexity to determine model.
 */
export function selectModel(
  taskComplexity: 'simple' | 'moderate' | 'complex',
  requestedEffort?: EffortLevel,
): string {
  const effort = requestedEffort ?? 'medium';

  if (taskComplexity === 'simple' && effort === 'low') {
    return 'claude-haiku-4-5';
  }
  if (taskComplexity === 'complex' || effort === 'max' || effort === 'xhigh') {
    return 'claude-opus-4';
  }
  return 'claude-sonnet-4';
}

/**
 * Gets the default effort level for a given model.
 */
export function getDefaultEffort(modelName: string): EffortLevel {
  const config = MODEL_CATALOG[modelName];
  return config?.defaultEffort ?? 'medium';
}

/**
 * Calculates cost estimate for a model at a given effort level.
 */
export function estimateCost(
  modelName: string,
  effort: EffortLevel,
  inputTokens: number,
  outputTokens: number,
): number {
  const config = MODEL_CATALOG[modelName];
  if (!config) return 0;

  const effortMultiplier = EFFORT_COST_INDEX[effort];
  const baseCost = (inputTokens * 0.000003 + outputTokens * 0.000015) * config.costMultiplier;
  return baseCost * effortMultiplier;
}

// ============================================================================
// Ultraplan Integration
// ============================================================================

/**
 * ultraplan = ultracode feature flag.
 * Enables browser-based planning for complex tasks.
 */
export const ULTRAPLAN_CONFIG = {
  enabled: true,
  sessionUrlKey: 'ultraplanSessionUrl',
  archiveEnabled: true,
  cloudIntegration: true,
} as const;

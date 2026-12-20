/**
 * Claude Code Ultraplan Feature
 * Reconstructed from Claude Code v2.1.337 JIT binary analysis
 *
 * Source: Round 21 (Ultraplan discovery), ROUND101-ULTRACODE verification
 * Evidence: 10 chunks, ultraplanSessionUrl tracking, browser-based planning
 *
 * Note: ultraplan in binary = ultracode in official documentation.
 * This feature enables browser-based planning for complex tasks.
 *
 * Original: minified JavaScript ultraplan implementation
 * Reconstructed: TypeScript with inferred type annotations
 */

// ============================================================================
// Ultraplan Types
// ============================================================================

export type UltraplanSessionStatus = 'active' | 'archived' | 'completed';

export type UltraplanStep = {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed' | 'failed';
  dependencies: string[];
};

export type UltraplanTask = {
  id: string;
  title: string;
  description: string;
  steps: UltraplanStep[];
  createdAt: string;
  updatedAt: string;
};

export type UltraplanSession = {
  sessionId: string;
  url: string;
  task: UltraplanTask;
  status: UltraplanSessionStatus;
  createdAt: string;
  updatedAt: string;
  cloudSync: boolean;
};

// ============================================================================
// Ultraplan Configuration
// ============================================================================

/**
 * Ultraplan = ultracode feature flag.
 * Enables browser-based planning for complex multi-step tasks.
 */
export const ULTRAPLAN_CONFIG = {
  enabled: true,
  sessionUrlKey: 'ultraplanSessionUrl',
  archiveEnabled: true,
  cloudIntegration: true,
  maxSteps: 50,
  maxTasks: 10,
} as const;

// ============================================================================
// Ultraplan Session Manager
// ============================================================================

export class UltraplanManager {
  private sessions: Map<string, UltraplanSession> = new Map();

  /**
   * Creates a new ultraplan session.
   * Generates a browser URL for planning visualization.
   */
  createSession(task: Omit<UltraplanTask, 'id' | 'createdAt' | 'updatedAt'>): UltraplanSession {
    const sessionId = crypto.randomUUID();
    const now = new Date().toISOString();

    const fullTask: UltraplanTask = {
      ...task,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    };

    const session: UltraplanSession = {
      sessionId,
      url: `https://claude.ai/ultraplan/${sessionId}`,
      task: fullTask,
      status: 'active',
      createdAt: now,
      updatedAt: now,
      cloudSync: true,
    };

    this.sessions.set(sessionId, session);
    return session;
  }

  /**
   * Gets an ultraplan session by ID.
   */
  getSession(sessionId: string): UltraplanSession | undefined {
    return this.sessions.get(sessionId);
  }

  /**
   * Gets session by URL.
   */
  getSessionByUrl(url: string): UltraplanSession | undefined {
    for (const session of this.sessions.values()) {
      if (session.url === url) return session;
    }
    return undefined;
  }

  /**
   * Updates a step's status.
   */
  updateStep(sessionId: string, stepId: string, status: UltraplanStep['status']): boolean {
    const session = this.sessions.get(sessionId);
    if (!session) return false;

    const step = session.task.steps.find((s) => s.id === stepId);
    if (!step) return false;

    step.status = status;
    session.task.updatedAt = new Date().toISOString();
    session.updatedAt = session.task.updatedAt;
    return true;
  }

  /**
   * Adds a step to a task.
   */
  addStep(sessionId: string, step: Omit<UltraplanStep, 'id' | 'status'>): boolean {
    const session = this.sessions.get(sessionId);
    if (!session) return false;
    if (session.task.steps.length >= ULTRAPLAN_CONFIG.maxSteps) return false;

    const fullStep: UltraplanStep = {
      ...step,
      id: crypto.randomUUID(),
      status: 'pending',
    };

    session.task.steps.push(fullStep);
    session.task.updatedAt = new Date().toISOString();
    return true;
  }

  /**
   * Archives a session.
   */
  archiveSession(sessionId: string): boolean {
    const session = this.sessions.get(sessionId);
    if (!session) return false;

    session.status = 'archived';
    session.updatedAt = new Date().toISOString();
    return true;
  }

  /**
   * Lists all active sessions.
   */
  listActiveSessions(): UltraplanSession[] {
    return Array.from(this.sessions.values()).filter((s) => s.status === 'active');
  }

  /**
   * Lists all archived sessions.
   */
  listArchivedSessions(): UltraplanSession[] {
    return Array.from(this.sessions.values()).filter((s) => s.status === 'archived');
  }
}

// ============================================================================
// Ultraplan Step Helpers
// ============================================================================

/**
 * Validates step dependencies (no circular dependencies).
 */
export function validateStepDependencies(steps: UltraplanStep[]): string[] {
  const errors: string[] = [];
  const stepIds = new Set(steps.map((s) => s.id));

  for (const step of steps) {
    for (const depId of step.dependencies) {
      if (!stepIds.has(depId)) {
        errors.push(`Step ${step.id} depends on non-existent step ${depId}`);
      }
    }
  }

  // Check for circular dependencies using DFS
  const visited = new Set<string>();
  const recStack = new Set<string>();

  function hasCycle(stepId: string): boolean {
    if (recStack.has(stepId)) return true;
    if (visited.has(stepId)) return false;

    visited.add(stepId);
    recStack.add(stepId);

    const step = steps.find((s) => s.id === stepId);
    if (step) {
      for (const depId of step.dependencies) {
        if (hasCycle(depId)) return true;
      }
    }

    recStack.delete(stepId);
    return false;
  }

  for (const step of steps) {
    if (hasCycle(step.id)) {
      errors.push(`Circular dependency detected involving step ${step.id}`);
      break;
    }
  }

  return errors;
}

/**
 * Gets the next executable steps (all dependencies completed).
 */
export function getExecutableSteps(steps: UltraplanStep[]): UltraplanStep[] {
  const completedIds = new Set(
    steps.filter((s) => s.status === 'completed').map((s) => s.id),
  );

  return steps.filter(
    (s) =>
      s.status === 'pending' &&
      s.dependencies.every((dep) => completedIds.has(dep)),
  );
}

// ============================================================================
// Ultraplan Environment Variables
// ============================================================================

export const ULTRAPLAN_ENV_VARS = {
  SESSION_URL: 'CLAUDE_CODE_ULTRAPLAN_SESSION_URL',
  CLOUD_SYNC: 'CLAUDE_CODE_ULTRAPLAN_CLOUD_SYNC',
  MAX_STEPS: 'CLAUDE_CODE_ULTRAPLAN_MAX_STEPS',
} as const;

// ============================================================================
// Ultraplan Feature Flags
// ============================================================================

/**
 * Feature flags related to ultraplan/ultracode.
 * Found in binary: ultracode setting resolution, requested flag, availability check.
 */
export const ULTRAPLAN_FEATURE_FLAGS = {
  ultracode: 'ultracode setting enabled',
  ultracodeRequested: 'ultracode was requested',
  ultracodeAvailable: 'ultracode is available',
  ultracodeActive: 'ultracode is currently active',
  ultrathink: 'ultrathink mode (related feature)',
} as const;

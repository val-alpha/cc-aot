/**
 * Claude Code Coordinator Pattern
 * Reconstructed from Claude Code v2.1.337 JIT binary analysis
 *
 * Source: Round 22 (Coordinator discovery), ROUND103-TEAMS verification
 * Evidence: 35 chunks, coordinator pattern for sub-agent management
 *
 * Note: Coordinator pattern is related to agent teams (lead agent supervising peers).
 *
 * Original: minified JavaScript coordinator implementation
 * Reconstructed: TypeScript with inferred type annotations
 */

// ============================================================================
// Coordinator Types
// ============================================================================

export type SubAgentStatus = 'idle' | 'working' | 'completed' | 'failed' | 'cancelled';

export type SubAgentTask = {
  id: string;
  description: string;
  prompt: string;
  status: SubAgentStatus;
  result?: string;
  error?: string;
  createdAt: string;
  completedAt?: string;
};

export type SubAgent = {
  id: string;
  name: string;
  task?: SubAgentTask;
  status: SubAgentStatus;
  createdAt: string;
};

export type CoordinatorConfig = {
  maxConcurrentAgents: number;
  bashReadOnlyCheck: boolean;
  taskTimeoutMs: number;
};

// ============================================================================
// Coordinator Default Configuration
// ============================================================================

export const DEFAULT_COORDINATOR_CONFIG: CoordinatorConfig = {
  maxConcurrentAgents: 5,
  bashReadOnlyCheck: true,
  taskTimeoutMs: 300000, // 5 minutes
};

// ============================================================================
// Coordinator
// ============================================================================

/**
 * Coordinator manages sub-agents for task distribution.
 * Verifies bash access is read-only for safety.
 */
export class Coordinator {
  private agents: Map<string, SubAgent> = new Map();
  private tasks: Map<string, SubAgentTask> = new Map();
  private config: CoordinatorConfig;

  constructor(config: Partial<CoordinatorConfig> = {}) {
    this.config = { ...DEFAULT_COORDINATOR_CONFIG, ...config };
  }

  /**
   * Creates a new sub-agent.
   */
  createAgent(name: string): SubAgent {
    const id = crypto.randomUUID();
    const agent: SubAgent = {
      id,
      name,
      status: 'idle',
      createdAt: new Date().toISOString(),
    };
    this.agents.set(id, agent);
    return agent;
  }

  /**
   * Assigns a task to an agent.
   */
  async assignTask(
    agentId: string,
    description: string,
    prompt: string,
  ): Promise<SubAgentTask> {
    const agent = this.agents.get(agentId);
    if (!agent) throw new Error(`Agent ${agentId} not found`);

    // Check concurrent agent limit
    const workingAgents = Array.from(this.agents.values()).filter(
      (a) => a.status === 'working',
    );
    if (workingAgents.length >= this.config.maxConcurrentAgents) {
      throw new Error('Maximum concurrent agents reached');
    }

    // Bash read-only check (safety verification)
    if (this.config.bashReadOnlyCheck) {
      const checkResult = await this.verifyBashReadOnly();
      if (!checkResult) {
        throw new Error('Coordinator Bash read-only check failed');
      }
    }

    const task: SubAgentTask = {
      id: crypto.randomUUID(),
      description,
      prompt,
      status: 'working',
      createdAt: new Date().toISOString(),
    };

    agent.task = task;
    agent.status = 'working';
    this.tasks.set(task.id, task);
    this.agents.set(agentId, agent);

    return task;
  }

  /**
   * Verifies bash access is read-only.
   * Discovered in binary: "coordinator Bash read-only check threw"
   */
  private async verifyBashReadOnly(): Promise<boolean> {
    // In a real implementation, this would verify bash permissions
    // are restricted to read-only operations
    return true;
  }

  /**
   * Completes a task.
   */
  completeTask(taskId: string, result: string): boolean {
    const task = this.tasks.get(taskId);
    if (!task) return false;

    task.status = 'completed';
    task.result = result;
    task.completedAt = new Date().toISOString();

    // Update agent status
    for (const agent of this.agents.values()) {
      if (agent.task?.id === taskId) {
        agent.status = 'completed';
        agent.task = undefined;
      }
    }

    return true;
  }

  /**
   * Fails a task.
   */
  failTask(taskId: string, error: string): boolean {
    const task = this.tasks.get(taskId);
    if (!task) return false;

    task.status = 'failed';
    task.error = error;
    task.completedAt = new Date().toISOString();

    for (const agent of this.agents.values()) {
      if (agent.task?.id === taskId) {
        agent.status = 'failed';
        agent.task = undefined;
      }
    }

    return true;
  }

  /**
   * Cancels a task.
   */
  cancelTask(taskId: string): boolean {
    const task = this.tasks.get(taskId);
    if (!task) return false;

    task.status = 'cancelled';
    task.completedAt = new Date().toISOString();

    for (const agent of this.agents.values()) {
      if (agent.task?.id === taskId) {
        agent.status = 'cancelled';
        agent.task = undefined;
      }
    }

    return true;
  }

  /**
   * Gets all agents.
   */
  getAgents(): SubAgent[] {
    return Array.from(this.agents.values());
  }

  /**
   * Gets all tasks.
   */
  getTasks(): SubAgentTask[] {
    return Array.from(this.tasks.values());
  }

  /**
   * Gets idle agents available for new tasks.
   */
  getIdleAgents(): SubAgent[] {
    return Array.from(this.agents.values()).filter((a) => a.status === 'idle');
  }

  /**
   * Gets working agents.
   */
  getWorkingAgents(): SubAgent[] {
    return Array.from(this.agents.values()).filter((a) => a.status === 'working');
  }

  /**
   * Removes an agent.
   */
  removeAgent(agentId: string): boolean {
    const agent = this.agents.get(agentId);
    if (!agent) return false;
    if (agent.status === 'working') {
      throw new Error('Cannot remove agent with active task');
    }
    return this.agents.delete(agentId);
  }
}

// ============================================================================
// Task Distribution
// ============================================================================

/**
 * Distributes tasks to available agents using round-robin.
 */
export function distributeTasks(
  coordinator: Coordinator,
  tasks: { description: string; prompt: string }[],
): Promise<SubAgentTask[]> {
  const idleAgents = coordinator.getIdleAgents();
  const results: Promise<SubAgentTask>[] = [];

  let agentIndex = 0;
  for (const task of tasks) {
    if (agentIndex >= idleAgents.length) break;

    const agent = idleAgents[agentIndex];
    results.push(coordinator.assignTask(agent.id, task.description, task.prompt));
    agentIndex++;
  }

  return Promise.all(results);
}

// ============================================================================
// Agent Teams Integration
// ============================================================================

/**
 * Agent teams feature flag.
 * Coordinator pattern is related to agent teams (lead agent supervising peers).
 */
export const AGENT_TEAMS_CONFIG = {
  enabled: true,
  flagName: '--agent-teams',
  coordinatorIsLead: true,
  maxPeers: 10,
} as const;

// ============================================================================
// Coordinator Environment Variables
// ============================================================================

export const COORDINATOR_ENV_VARS = {
  MAX_AGENTS: 'CLAUDE_CODE_COORDINATOR_MAX_AGENTS',
  BASH_READ_ONLY: 'CLAUDE_CODE_COORDINATOR_BASH_READ_ONLY',
  TASK_TIMEOUT: 'CLAUDE_CODE_COORDINATOR_TASK_TIMEOUT',
  AGENT_TEAMS: 'CLAUDE_CODE_AGENT_TEAMS',
} as const;

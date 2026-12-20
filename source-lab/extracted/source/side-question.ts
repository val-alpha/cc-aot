/**
 * Claude Code Side Question Mechanism
 * Reconstructed from Claude Code v2.1.337 JIT binary analysis
 *
 * Source: Round 23 (Side Question discovery)
 * Evidence: 15 chunks, side question mechanism, host answer handling, timeout management
 *
 * Original: minified JavaScript side question implementation
 * Reconstructed: TypeScript with inferred type annotations
 */

// ============================================================================
// Side Question Types
// ============================================================================

export type SideQuestionStatus = 'pending' | 'answered' | 'timeout' | 'cancelled';

export type SideQuestion = {
  id: string;
  question: string;
  context: string;
  status: SideQuestionStatus;
  answer?: string;
  createdAt: string;
  answeredAt?: string;
  expiresAt: string;
};

export type SideQuestionConfig = {
  timeoutMs: number;
  maxConcurrent: number;
  autoAnswer: boolean;
};

// ============================================================================
// Side Question Default Configuration
// ============================================================================

export const DEFAULT_SIDE_QUESTION_CONFIG: SideQuestionConfig = {
  timeoutMs: 30000, // 30 seconds
  maxConcurrent: 3,
  autoAnswer: false,
};

// ============================================================================
// Side Question Manager
// ============================================================================

/**
 * Manages side questions that can be asked without interrupting
 * the main conversation flow. Host provides answers asynchronously.
 */
export class SideQuestionManager {
  private questions: Map<string, SideQuestion> = new Map();
  private config: SideQuestionConfig;
  private timeoutHandles: Map<string, NodeJS.Timeout> = new Map();

  constructor(config: Partial<SideQuestionConfig> = {}) {
    this.config = { ...DEFAULT_SIDE_QUESTION_CONFIG, ...config };
  }

  /**
   * Asks a side question without interrupting the main flow.
   */
  askQuestion(question: string, context: string = ''): SideQuestion {
    // Check concurrent limit
    const pendingCount = Array.from(this.questions.values()).filter(
      (q) => q.status === 'pending',
    ).length;
    if (pendingCount >= this.config.maxConcurrent) {
      throw new Error('Maximum concurrent side questions reached');
    }

    const id = crypto.randomUUID();
    const now = Date.now();

    const sq: SideQuestion = {
      id,
      question,
      context,
      status: 'pending',
      createdAt: new Date(now).toISOString(),
      expiresAt: new Date(now + this.config.timeoutMs).toISOString(),
    };

    this.questions.set(id, sq);

    // Set timeout
    const handle = setTimeout(() => {
      this.handleTimeout(id);
    }, this.config.timeoutMs);
    this.timeoutHandles.set(id, handle);

    return sq;
  }

  /**
   * Provides an answer to a side question (host answer handling).
   */
  answerQuestion(id: string, answer: string): boolean {
    const sq = this.questions.get(id);
    if (!sq) return false;
    if (sq.status !== 'pending') return false;

    // Clear timeout
    const handle = this.timeoutHandles.get(id);
    if (handle) {
      clearTimeout(handle);
      this.timeoutHandles.delete(id);
    }

    sq.status = 'answered';
    sq.answer = answer;
    sq.answeredAt = new Date().toISOString();

    return true;
  }

  /**
   * Handles question timeout.
   */
  private handleTimeout(id: string): void {
    const sq = this.questions.get(id);
    if (!sq) return;
    if (sq.status !== 'pending') return;

    this.timeoutHandles.delete(id);
    sq.status = 'timeout';
  }

  /**
   * Cancels a pending question.
   */
  cancelQuestion(id: string): boolean {
    const sq = this.questions.get(id);
    if (!sq) return false;
    if (sq.status !== 'pending') return false;

    const handle = this.timeoutHandles.get(id);
    if (handle) {
      clearTimeout(handle);
      this.timeoutHandles.delete(id);
    }

    sq.status = 'cancelled';
    return true;
  }

  /**
   * Gets a question by ID.
   */
  getQuestion(id: string): SideQuestion | undefined {
    return this.questions.get(id);
  }

  /**
   * Gets all pending questions.
   */
  getPendingQuestions(): SideQuestion[] {
    return Array.from(this.questions.values()).filter((q) => q.status === 'pending');
  }

  /**
   * Gets all answered questions.
   */
  getAnsweredQuestions(): SideQuestion[] {
    return Array.from(this.questions.values()).filter((q) => q.status === 'answered');
  }

  /**
   * Clears all completed questions (answered, timeout, cancelled).
   */
  clearCompleted(): number {
    let count = 0;
    for (const [id, sq] of this.questions) {
      if (sq.status !== 'pending') {
        this.questions.delete(id);
        count++;
      }
    }
    return count;
  }
}

// ============================================================================
// Side Question Helpers
// ============================================================================

/**
 * Waits for a side question to be answered or timeout.
 */
export function waitForAnswer(
  manager: SideQuestionManager,
  questionId: string,
): Promise<SideQuestion> {
  return new Promise((resolve, reject) => {
    const check = () => {
      const sq = manager.getQuestion(questionId);
      if (!sq) {
        reject(new Error('Question not found'));
        return;
      }
      if (sq.status === 'answered' || sq.status === 'timeout' || sq.status === 'cancelled') {
        resolve(sq);
        return;
      }
      setTimeout(check, 100);
    };
    check();
  });
}

/**
 * Creates a side question and waits for the answer.
 */
export async function askAndWait(
  manager: SideQuestionManager,
  question: string,
  context: string = '',
): Promise<SideQuestion> {
  const sq = manager.askQuestion(question, context);
  return waitForAnswer(manager, sq.id);
}

// ============================================================================
// Side Question Environment Variables
// ============================================================================

export const SIDE_QUESTION_ENV_VARS = {
  TIMEOUT: 'CLAUDE_CODE_SIDE_QUESTION_TIMEOUT',
  MAX_CONCURRENT: 'CLAUDE_CODE_SIDE_QUESTION_MAX_CONCURRENT',
  AUTO_ANSWER: 'CLAUDE_CODE_SIDE_QUESTION_AUTO_ANSWER',
} as const;

// ============================================================================
// Side Question Error Messages
// ============================================================================

/**
 * Error messages discovered in binary related to side questions.
 */
export const SIDE_QUESTION_ERRORS = {
  TIMEOUT: 'side_question timeout',
  HOST_ERROR: 'Host answer handling error',
  MAX_CONCURRENT: 'Maximum side questions exceeded',
} as const;

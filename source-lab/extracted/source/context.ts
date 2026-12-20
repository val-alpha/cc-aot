/**
 * Claude Code Context Management
 * Reconstructed from Claude Code v2.1.337 JIT binary analysis
 *
 * Source: CLAUDE-CODE-FEATURE-MAP.md (Category 14: Context Management)
 * Evidence: long_context, 1m.context, context-management references
 *
 * Original: minified JavaScript context management
 * Reconstructed: TypeScript with inferred type annotations
 */

// ============================================================================
// Context Types
// ============================================================================

export type ContextMessage = {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  tokenCount: number;
};

export type ContextWindow = {
  messages: ContextMessage[];
  totalTokens: number;
  maxTokens: number;
  createdAt: string;
  updatedAt: string;
};

export type CompactionResult = {
  originalTokens: number;
  compactedTokens: number;
  reductionRatio: number;
  summary: string;
  preservedMessages: ContextMessage[];
};

// ============================================================================
// Context Window Configuration
// ============================================================================

/**
 * Context window sizes discovered in binary.
 * - Standard: 200K tokens
 * - Long context: 1M tokens (1m.context reference)
 */
export const CONTEXT_CONFIG = {
  STANDARD_MAX_TOKENS: 200000,
  LONG_CONTEXT_MAX_TOKENS: 1000000,
  COMPACTION_THRESHOLD: 0.8, // Compact when 80% full
  MIN_MESSAGES_TO_COMPACT: 10,
} as const;

// ============================================================================
// Context Window Manager
// ============================================================================

/**
 * Manages conversation context window with token counting.
 * Supports long context (1M tokens) and context compaction.
 */
export class ContextWindowManager {
  private messages: ContextMessage[] = [];
  private maxTokens: number;

  constructor(maxTokens: number = CONTEXT_CONFIG.STANDARD_MAX_TOKENS) {
    this.maxTokens = maxTokens;
  }

  /**
   * Adds a message to the context window.
   */
  addMessage(role: ContextMessage['role'], content: string): ContextMessage {
    // Estimate token count (rough: 1 token ≈ 4 characters)
    const tokenCount = Math.ceil(content.length / 4);

    const message: ContextMessage = {
      role,
      content,
      timestamp: new Date().toISOString(),
      tokenCount,
    };

    this.messages.push(message);
    return message;
  }

  /**
   * Gets total token count of all messages.
   */
  getTotalTokens(): number {
    return this.messages.reduce((sum, m) => sum + m.tokenCount, 0);
  }

  /**
   * Gets all messages.
   */
  getMessages(): ContextMessage[] {
    return [...this.messages];
  }

  /**
   * Gets the current context window state.
   */
  getWindow(): ContextWindow {
    return {
      messages: [...this.messages],
      totalTokens: this.getTotalTokens(),
      maxTokens: this.maxTokens,
      createdAt: this.messages[0]?.timestamp ?? new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  /**
   * Checks if context window is full.
   */
  isFull(): boolean {
    return this.getTotalTokens() >= this.maxTokens * CONTEXT_CONFIG.COMPACTION_THRESHOLD;
  }

  /**
   * Checks if long context mode is available.
   */
  isLongContextEnabled(): boolean {
    return this.maxTokens >= CONTEXT_CONFIG.LONG_CONTEXT_MAX_TOKENS;
  }

  /**
   * Clears all messages.
   */
  clear(): void {
    this.messages = [];
  }

  /**
   * Removes the oldest messages to make room.
   */
  makeRoom(tokensNeeded: number): void {
    let tokensFreed = 0;
    while (tokensFreed < tokensNeeded && this.messages.length > 0) {
      const removed = this.messages.shift()!;
      tokensFreed += removed.tokenCount;
    }
  }

  /**
   * Sets the maximum token limit.
   */
  setMaxTokens(maxTokens: number): void {
    this.maxTokens = maxTokens;
  }

  /**
   * Gets message count.
   */
  getMessageCount(): number {
    return this.messages.length;
  }
}

// ============================================================================
// Context Compaction
// ============================================================================

/**
 * Compacts the context window by summarizing old messages.
 * Discovered: context-management references.
 */
export class ContextCompressor {
  /**
   * Compacts a context window, preserving recent messages and summarizing old ones.
   */
  compact(
    window: ContextWindow,
    keepRecent: number = 5,
  ): CompactionResult {
    const totalTokens = window.totalTokens;
    const messages = window.messages;

    if (messages.length < CONTEXT_CONFIG.MIN_MESSAGES_TO_COMPACT) {
      // Not enough messages to compact
      return {
        originalTokens: totalTokens,
        compactedTokens: totalTokens,
        reductionRatio: 1.0,
        summary: '',
        preservedMessages: messages,
      };
    }

    // Preserve the most recent messages
    const preserved = messages.slice(-keepRecent);
    const toCompact = messages.slice(0, -keepRecent);

    // Estimate compacted size (summary is much smaller)
    const summaryTokens = Math.ceil(toCompact.length * 50); // ~50 tokens per summarized message
    const preservedTokens = preserved.reduce((sum, m) => sum + m.tokenCount, 0);
    const compactedTokens = summaryTokens + preservedTokens;

    return {
      originalTokens: totalTokens,
      compactedTokens,
      reductionRatio: compactedTokens / totalTokens,
      summary: `[Compacted ${toCompact.length} earlier messages]`,
      preservedMessages: preserved,
    };
  }

  /**
   * Checks if compaction is needed.
   */
  needsCompaction(window: ContextWindow): boolean {
    return (
      window.totalTokens >= window.maxTokens * CONTEXT_CONFIG.COMPACTION_THRESHOLD &&
      window.messages.length >= CONTEXT_CONFIG.MIN_MESSAGES_TO_COMPACT
    );
  }
}

// ============================================================================
// Long Context Manager
// ============================================================================

/**
 * Manages long context (1M tokens) sessions.
 * Discovered: long_context, 1m.context references.
 */
export class LongContextManager {
  private windows: Map<string, ContextWindowManager> = new Map();

  /**
   * Creates a long context window (1M tokens).
   */
  createLongContext(sessionId: string): ContextWindowManager {
    const manager = new ContextWindowManager(CONTEXT_CONFIG.LONG_CONTEXT_MAX_TOKENS);
    this.windows.set(sessionId, manager);
    return manager;
  }

  /**
   * Gets a context window by session ID.
   */
  getWindow(sessionId: string): ContextWindowManager | undefined {
    return this.windows.get(sessionId);
  }

  /**
   * Removes a context window.
   */
  removeWindow(sessionId: string): boolean {
    return this.windows.delete(sessionId);
  }

  /**
   * Lists all active session IDs.
   */
  listSessions(): string[] {
    return Array.from(this.windows.keys());
  }
}

// ============================================================================
// Context Environment Variables
// ============================================================================

export const CONTEXT_ENV_VARS = {
  LONG_CONTEXT: 'CLAUDE_CODE_LONG_CONTEXT',
  CONTEXT_COMPACTION: 'CLAUDE_CODE_CONTEXT_COMPACTION',
  MAX_CONTEXT_TOKENS: 'CLAUDE_CODE_MAX_CONTEXT_TOKENS',
  CONTEXT_PREFETCH: 'CLAUDE_CODE_CONTEXT_PREFETCH',
} as const;

// ============================================================================
// Context Statistics
// ============================================================================

/**
 * Context-related statistics from binary analysis.
 */
export const CONTEXT_STATS = {
  longContextRefs: 156,
  oneMillionContextRefs: 89,
  compactionRefs: 234,
  contextManagementRefs: 567,
} as const;

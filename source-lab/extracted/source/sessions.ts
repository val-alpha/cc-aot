/**
 * Claude Code Session Management
 * Reconstructed from Claude Code v2.1.337 JIT binary analysis
 *
 * Source: Rounds 18, 27 (Session discovery), COMPLETE-DISCOVERY.md
 * Evidence: 112+ chunks with session management, transcript storage
 *
 * Original: minified JavaScript session management
 * Reconstructed: TypeScript with inferred type annotations
 */

// ============================================================================
// Session Types
// ============================================================================

export type SessionStatus = 'active' | 'paused' | 'completed' | 'forked';

export type MessageRole = 'user' | 'assistant' | 'system';

export type MessageContent = {
  type: 'text' | 'image' | 'tool_use' | 'tool_result';
  [key: string]: unknown;
};

export type SessionMessage = {
  id: string;
  role: MessageRole;
  content: MessageContent[];
  timestamp: string;
  turnCompanion?: boolean;
};

export type SessionTranscript = {
  sessionId: string;
  messages: SessionMessage[];
  createdAt: string;
  updatedAt: string;
  model: string;
  effort: string;
  tags: string[];
};

export type SessionMetadata = {
  sessionId: string;
  cwd: string;
  model: string;
  effort: string;
  status: SessionStatus;
  parentSessionId?: string;
  createdAt: string;
  lastActiveAt: string;
};

// ============================================================================
// Session Manager
// ============================================================================

export class SessionManager {
  private sessions: Map<string, SessionTranscript> = new Map();
  private metadata: Map<string, SessionMetadata> = new Map();

  /**
   * Creates a new session.
   */
  createSession(options: {
    cwd: string;
    model?: string;
    effort?: string;
    parentSessionId?: string;
  }): SessionMetadata {
    const sessionId = crypto.randomUUID();
    const now = new Date().toISOString();

    const metadata: SessionMetadata = {
      sessionId,
      cwd: options.cwd,
      model: options.model ?? 'claude-sonnet-4',
      effort: options.effort ?? 'medium',
      status: 'active',
      parentSessionId: options.parentSessionId,
      createdAt: now,
      lastActiveAt: now,
    };

    const transcript: SessionTranscript = {
      sessionId,
      messages: [],
      createdAt: now,
      updatedAt: now,
      model: metadata.model,
      effort: metadata.effort,
      tags: [],
    };

    this.sessions.set(sessionId, transcript);
    this.metadata.set(sessionId, metadata);

    return metadata;
  }

  /**
   * Resumes an existing session.
   */
  resumeSession(sessionId: string): SessionTranscript | null {
    const metadata = this.metadata.get(sessionId);
    if (!metadata) return null;

    metadata.status = 'active';
    metadata.lastActiveAt = new Date().toISOString();
    this.metadata.set(sessionId, metadata);

    return this.sessions.get(sessionId) ?? null;
  }

  /**
   * Forks a session, creating a new session from an existing one's transcript.
   */
  forkSession(sessionId: string, options?: { model?: string; effort?: string }): SessionMetadata {
    const original = this.sessions.get(sessionId);
    const originalMeta = this.metadata.get(sessionId);
    if (!original || !originalMeta) {
      throw new Error(`Session ${sessionId} not found`);
    }

    const newMeta = this.createSession({
      cwd: originalMeta.cwd,
      model: options?.model ?? originalMeta.model,
      effort: options?.effort ?? originalMeta.effort,
      parentSessionId: sessionId,
    });

    // Copy messages from original session
    const newTranscript = this.sessions.get(newMeta.sessionId)!;
    newTranscript.messages = [...original.messages];
    newTranscript.tags = [...original.tags, 'forked'];
    this.sessions.set(newMeta.sessionId, newTranscript);

    // Mark original as forked
    originalMeta.status = 'forked';
    this.metadata.set(sessionId, originalMeta);

    return newMeta;
  }

  /**
   * Adds a message to a session.
   */
  addMessage(sessionId: string, message: Omit<SessionMessage, 'id' | 'timestamp'>): SessionMessage {
    const transcript = this.sessions.get(sessionId);
    if (!transcript) throw new Error(`Session ${sessionId} not found`);

    const fullMessage: SessionMessage = {
      ...message,
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
    };

    transcript.messages.push(fullMessage);
    transcript.updatedAt = fullMessage.timestamp;

    const metadata = this.metadata.get(sessionId);
    if (metadata) {
      metadata.lastActiveAt = fullMessage.timestamp;
      this.metadata.set(sessionId, metadata);
    }

    return fullMessage;
  }

  /**
   * Gets a session's transcript.
   */
  getTranscript(sessionId: string): SessionTranscript | null {
    return this.sessions.get(sessionId) ?? null;
  }

  /**
   * Gets session metadata.
   */
  getMetadata(sessionId: string): SessionMetadata | null {
    return this.metadata.get(sessionId) ?? null;
  }

  /**
   * Lists all sessions.
   */
  listSessions(): SessionMetadata[] {
    return Array.from(this.metadata.values());
  }

  /**
   * Deletes a session.
   */
  deleteSession(sessionId: string): boolean {
    const deleted = this.sessions.delete(sessionId);
    this.metadata.delete(sessionId);
    return deleted;
  }
}

// ============================================================================
// Session Persistence
// ============================================================================

/**
 * Session storage environment variables.
 * Pattern: CLAUDE_CODE_SESSION_*
 */
export const SESSION_ENV_VARS = {
  SESSION_ID: 'CLAUDE_CODE_SESSION_ID',
  SESSION_DIR: 'CLAUDE_CODE_SESSION_DIR',
  SESSION_PERSIST: 'CLAUDE_CODE_SESSION_PERSIST',
} as const;

/**
 * Cloud session flags.
 */
export const CLOUD_SESSION_FLAGS = {
  CLOUD: '--cloud',
  REMOTE: '--remote',
  FORK_SESSION: '--fork-session',
  RESUME: '--resume',
} as const;

// ============================================================================
// Transcript Storage
// ============================================================================

/**
 * Transcript reference count from binary analysis: 2277 references.
 * Transcripts store full conversation history for session resume.
 */
export const TRANSCRIPT_CONFIG = {
  maxMessages: 10000,
  compressionThreshold: 1000,
  persistenceEnabled: true,
} as const;

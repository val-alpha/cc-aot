/**
 * Claude Code Memory System
 * Reconstructed from Claude Code v2.1.337 JIT binary analysis
 *
 * Source: CLAUDE-CODE-FEATURE-MAP.md (Category 13: Memory System)
 * Evidence: memoryStores, memory-skills, memory_context_prefetched, memory_server_kept_under_lock
 *
 * Original: minified JavaScript memory system
 * Reconstructed: TypeScript with inferred type annotations
 */

// ============================================================================
// Memory Types
// ============================================================================

export type MemoryEntry = {
  key: string;
  value: unknown;
  createdAt: string;
  updatedAt: string;
  ttl?: number; // milliseconds, optional expiration
};

export type MemoryStore = {
  name: string;
  entries: Map<string, MemoryEntry>;
  maxSize: number;
};

export type MemorySkill = {
  name: string;
  description: string;
  handler: (input: unknown) => Promise<unknown>;
};

export type MemoryContext = {
  prefetched: boolean;
  contextKeys: string[];
  lastPrefetchAt?: string;
};

// ============================================================================
// Memory Store
// ============================================================================

/**
 * A named memory store for persistent key-value storage.
 * Discovered: memoryStores references in binary.
 */
export class MemoryStoreImpl implements MemoryStore {
  entries: Map<string, MemoryEntry> = new Map();

  constructor(
    public name: string,
    public maxSize: number = 1000,
  ) {}

  set(key: string, value: unknown, ttl?: number): void {
    if (this.entries.size >= this.maxSize && !this.entries.has(key)) {
      // Evict oldest entry
      const oldest = Array.from(this.entries.entries()).sort(
        (a, b) =>
          new Date(a[1].updatedAt).getTime() - new Date(b[1].updatedAt).getTime(),
      )[0];
      if (oldest) this.entries.delete(oldest[0]);
    }

    const now = new Date().toISOString();
    const existing = this.entries.get(key);

    this.entries.set(key, {
      key,
      value,
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
      ttl,
    });
  }

  get(key: string): unknown {
    const entry = this.entries.get(key);
    if (!entry) return undefined;

    // Check TTL expiration
    if (entry.ttl) {
      const age = Date.now() - new Date(entry.updatedAt).getTime();
      if (age > entry.ttl) {
        this.entries.delete(key);
        return undefined;
      }
    }

    return entry.value;
  }

  has(key: string): boolean {
    return this.get(key) !== undefined;
  }

  delete(key: string): boolean {
    return this.entries.delete(key);
  }

  clear(): void {
    this.entries.clear();
  }

  size(): number {
    return this.entries.size;
  }

  keys(): string[] {
    return Array.from(this.entries.keys());
  }

  values(): unknown[] {
    return Array.from(this.entries.values()).map((e) => e.value);
  }
}

// ============================================================================
// Memory Manager
// ============================================================================

/**
 * Manages multiple memory stores and memory skills.
 * Discovered: memoryStores, memory-skills references.
 */
export class MemoryManager {
  private stores: Map<string, MemoryStoreImpl> = new Map();
  private skills: Map<string, MemorySkill> = new Map();
  private context: MemoryContext = {
    prefetched: false,
    contextKeys: [],
  };

  /**
   * Creates or gets a memory store by name.
   */
  getStore(name: string, maxSize?: number): MemoryStoreImpl {
    if (!this.stores.has(name)) {
      this.stores.set(name, new MemoryStoreImpl(name, maxSize));
    }
    return this.stores.get(name)!;
  }

  /**
   * Removes a memory store.
   */
  removeStore(name: string): boolean {
    return this.stores.delete(name);
  }

  /**
   * Lists all store names.
   */
  listStores(): string[] {
    return Array.from(this.stores.keys());
  }

  /**
   * Registers a memory skill.
   * Discovered: memory-skills references.
   */
  registerSkill(skill: MemorySkill): void {
    this.skills.set(skill.name, skill);
  }

  /**
   * Executes a memory skill.
   */
  async executeSkill(name: string, input: unknown): Promise<unknown> {
    const skill = this.skills.get(name);
    if (!skill) throw new Error(`Memory skill ${name} not found`);
    return skill.handler(input);
  }

  /**
   * Lists all skill names.
   */
  listSkills(): string[] {
    return Array.from(this.skills.keys());
  }

  /**
   * Prefetches context keys.
   * Discovered: memory_context_prefetched reference.
   */
  prefetchContext(keys: string[]): void {
    this.context = {
      prefetched: true,
      contextKeys: keys,
      lastPrefetchAt: new Date().toISOString(),
    };
  }

  /**
   * Gets the current memory context.
   */
  getContext(): MemoryContext {
    return { ...this.context };
  }

  /**
   * Clears the memory context.
   */
  clearContext(): void {
    this.context = {
      prefetched: false,
      contextKeys: [],
    };
  }
}

// ============================================================================
// Memory Server (Locked)
// ============================================================================

/**
 * Memory server kept under lock for thread safety.
 * Discovered: memory_server_kept_under_lock reference.
 */
export class LockedMemoryServer {
  private manager: MemoryManager;
  private lock: boolean = false;

  constructor(manager: MemoryManager) {
    this.manager = manager;
  }

  async acquire(): Promise<void> {
    while (this.lock) {
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
    this.lock = true;
  }

  release(): void {
    this.lock = false;
  }

  getManager(): MemoryManager {
    return this.manager;
  }

  isLocked(): boolean {
    return this.lock;
  }
}

// ============================================================================
// Memory Environment Variables
// ============================================================================

export const MEMORY_ENV_VARS = {
  STORES: 'CLAUDE_CODE_MEMORY_STORES',
  SKILLS: 'CLAUDE_CODE_MEMORY_SKILLS',
  CONTEXT_PREFETCH: 'CLAUDE_CODE_MEMORY_CONTEXT_PREFETCH',
  SERVER_LOCK: 'CLAUDE_CODE_MEMORY_SERVER_LOCK',
} as const;

// ============================================================================
// Default Memory Stores
// ============================================================================

/**
 * Default memory stores discovered in binary.
 */
export const DEFAULT_MEMORY_STORES = [
  'session',
  'conversation',
  'preferences',
  'cache',
  'context',
] as const;

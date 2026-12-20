/**
 * Claude Code Authentication & Security
 * Reconstructed from Claude Code v2.1.337 JIT binary analysis
 *
 * Source: Rounds 3, 33, 40 (Auth discovery), COMPLETE-DISCOVERY.md
 * Evidence: OAuth, token management, permissions, sandbox
 *
 * Original: minified JavaScript auth system
 * Reconstructed: TypeScript with inferred type annotations
 */

// ============================================================================
// Auth Types
// ============================================================================

export type AuthMethod = 'oauth' | 'api_key' | 'token';

export type AuthToken = {
  accessToken: string;
  refreshToken?: string;
  tokenType: 'Bearer';
  expiresAt: string;
  scopes: string[];
};

export type PermissionLevel = 'allow' | 'deny' | 'ask';

export type PermissionRule = {
  pattern: string;
  level: PermissionLevel;
  reason?: string;
};

export type SecurityContext = {
  userId: string;
  sessionId: string;
  permissions: PermissionRule[];
  sandboxed: boolean;
  trustLevel: 'trusted' | 'untrusted';
};

// ============================================================================
// OAuth Configuration
// ============================================================================

export const OAUTH_CONFIG = {
  authorizationEndpoint: 'https://claude.ai/oauth/authorize',
  tokenEndpoint: 'https://console.anthropic.com/v1/oauth/token',
  scopes: ['user:profile', 'api:read', 'api:write'],
  redirectUri: 'http://localhost:8080/callback',
} as const;

// ============================================================================
// Token Manager
// ============================================================================

export class TokenManager {
  private tokens: Map<string, AuthToken> = new Map();

  storeToken(key: string, token: AuthToken): void {
    this.tokens.set(key, token);
  }

  getToken(key: string): AuthToken | undefined {
    const token = this.tokens.get(key);
    if (!token) return undefined;

    // Check expiration
    if (new Date(token.expiresAt) < new Date()) {
      this.tokens.delete(key);
      return undefined;
    }
    return token;
  }

  removeToken(key: string): boolean {
    return this.tokens.delete(key);
  }

  isTokenValid(token: AuthToken): boolean {
    return new Date(token.expiresAt) > new Date();
  }

  getAuthorizationHeader(token: AuthToken): string {
    return `${token.tokenType} ${token.accessToken}`;
  }
}

// ============================================================================
// Permission System
// ============================================================================

export class PermissionManager {
  private rules: PermissionRule[] = [];

  constructor(rules: PermissionRule[] = []) {
    this.rules = rules;
  }

  addRule(rule: PermissionRule): void {
    this.rules.push(rule);
  }

  removeRule(pattern: string): boolean {
    const index = this.rules.findIndex((r) => r.pattern === pattern);
    if (index >= 0) {
      this.rules.splice(index, 1);
      return true;
    }
    return false;
  }

  checkPermission(action: string, resource: string): PermissionLevel {
    const target = `${action}:${resource}`;

    // Check rules in order, most specific first
    for (const rule of this.rules) {
      if (this.matchesPattern(target, rule.pattern)) {
        return rule.level;
      }
    }

    // Default: ask
    return 'ask';
  }

  private matchesPattern(target: string, pattern: string): boolean {
    // Simple glob-style matching
    const regexPattern = pattern
      .replace(/\./g, '\\.')
      .replace(/\*/g, '.*')
      .replace(/\?/g, '.');
    return new RegExp(`^${regexPattern}$`).test(target);
  }

  getAllowlist(): string[] {
    return this.rules.filter((r) => r.level === 'allow').map((r) => r.pattern);
  }

  getDenylist(): string[] {
    return this.rules.filter((r) => r.level === 'deny').map((r) => r.pattern);
  }
}

// ============================================================================
// Sandbox
// ============================================================================

export type SandboxConfig = {
  enabled: boolean;
  allowedPaths: string[];
  deniedPaths: string[];
  networkRestricted: boolean;
  maxExecutionTimeMs: number;
};

export const DEFAULT_SANDBOX_CONFIG: SandboxConfig = {
  enabled: true,
  allowedPaths: ['./workspace', './tmp'],
  deniedPaths: ['/etc', '/sys', '/proc'],
  networkRestricted: false,
  maxExecutionTimeMs: 30000,
};

/**
 * Checks if a path is allowed within sandbox.
 */
export function isPathAllowed(path: string, config: SandboxConfig): boolean {
  if (!config.enabled) return true;

  const normalized = path.replace(/\\/g, '/');

  // Check denied paths first
  for (const denied of config.deniedPaths) {
    if (normalized.startsWith(denied)) return false;
  }

  // Check allowed paths
  for (const allowed of config.allowedPaths) {
    if (normalized.startsWith(allowed)) return true;
  }

  // Default: deny if not explicitly allowed
  return config.allowedPaths.length === 0;
}

// ============================================================================
// Security Mechanisms
// ============================================================================

/**
 * Security mechanisms discovered in binary (10+).
 */
export const SECURITY_MECHANISMS = {
  HOMOGRAPH_PROTECTION: 'URL homograph attack prevention',
  TERMINAL_ESCAPE_SANITIZATION: 'Terminal escape sequence sanitization',
  PROMPT_INJECTION_DETECTION: 'Prompt injection framing detection',
  TOCTOU_PROTECTION: 'Time-of-check to time-of-use protection',
  SYMLINK_PROTECTION: 'Symlink attack prevention',
  COMMAND_INJECTION_PREVENTION: 'Command injection prevention',
  PATH_TRAVERSAL_PREVENTION: 'Path traversal prevention',
  RATE_LIMITING: 'API rate limiting',
  AUDIT_LOGGING: 'Security audit logging',
  SIGNATURE_VERIFICATION: 'Package signature verification',
} as const;

// ============================================================================
// Auth Environment Variables
// ============================================================================

export const AUTH_ENV_VARS = {
  API_KEY: 'ANTHROPIC_API_KEY',
  OAUTH_TOKEN: 'CLAUDE_CODE_OAUTH_TOKEN',
  AUTH_TOKEN: 'CLAUDE_CODE_AUTH_TOKEN',
  PERMISSIONS: 'CLAUDE_CODE_PERMISSIONS',
  SANDBOX: 'CLAUDE_CODE_SANDBOX',
} as const;

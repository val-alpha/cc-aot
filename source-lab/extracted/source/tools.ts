/**
 * Claude Code Tool System
 * Reconstructed from Claude Code v2.1.337 JIT binary analysis
 *
 * Source: Rounds 16, 24 (Tool discovery), COMPLETE-DISCOVERY.md
 * Evidence: 83 chunks with tool definitions, MCP integration
 *
 * Original: minified JavaScript tool definitions
 * Reconstructed: TypeScript with inferred type annotations
 */

// ============================================================================
// Tool Types
// ============================================================================

export type ToolName =
  | 'Read'
  | 'Write'
  | 'Edit'
  | 'Bash'
  | 'Glob'
  | 'Grep'
  | 'Task'
  | 'WebFetch'
  | 'WebSearch'
  | 'NotebookEdit';

export type ToolResult = {
  toolUseId: string;
  content: string | ToolContentBlock[];
  isError?: boolean;
};

export type ToolContentBlock =
  | { type: 'text'; text: string }
  | { type: 'image'; source: { type: 'base64'; media_type: string; data: string } };

export type ToolUse = {
  id: string;
  name: ToolName | string;
  input: Record<string, unknown>;
};

export type ToolDefinition = {
  name: string;
  description: string;
  input_schema: Record<string, unknown>;
};

// ============================================================================
// Built-in Tool Definitions
// ============================================================================

export const BUILTIN_TOOLS: Record<string, ToolDefinition> = {
  Read: {
    name: 'Read',
    description: 'Reads files from the local filesystem',
    input_schema: {
      type: 'object',
      properties: {
        file_path: { type: 'string', description: 'Path to the file to read' },
        offset: { type: 'number', description: 'Line number to start from' },
        limit: { type: 'number', description: 'Number of lines to read' },
      },
      required: ['file_path'],
    },
  },
  Write: {
    name: 'Write',
    description: 'Writes content to a file',
    input_schema: {
      type: 'object',
      properties: {
        file_path: { type: 'string' },
        content: { type: 'string' },
      },
      required: ['file_path', 'content'],
    },
  },
  Edit: {
    name: 'Edit',
    description: 'Edits a file by replacing strings',
    input_schema: {
      type: 'object',
      properties: {
        file_path: { type: 'string' },
        old_string: { type: 'string' },
        new_string: { type: 'string' },
      },
      required: ['file_path', 'old_string', 'new_string'],
    },
  },
  Bash: {
    name: 'Bash',
    description: 'Executes bash commands',
    input_schema: {
      type: 'object',
      properties: {
        command: { type: 'string' },
        timeout: { type: 'number' },
      },
      required: ['command'],
    },
  },
  Glob: {
    name: 'Glob',
    description: 'Finds files matching a pattern',
    input_schema: {
      type: 'object',
      properties: {
        pattern: { type: 'string' },
        path: { type: 'string' },
      },
      required: ['pattern'],
    },
  },
  Grep: {
    name: 'Grep',
    description: 'Searches file contents using regex',
    input_schema: {
      type: 'object',
      properties: {
        pattern: { type: 'string' },
        path: { type: 'string' },
      },
      required: ['pattern'],
    },
  },
  Task: {
    name: 'Task',
    description: 'Creates and manages sub-agent tasks',
    input_schema: {
      type: 'object',
      properties: {
        description: { type: 'string' },
        prompt: { type: 'string' },
      },
      required: ['description', 'prompt'],
    },
  },
  WebFetch: {
    name: 'WebFetch',
    description: 'Fetches content from a URL',
    input_schema: {
      type: 'object',
      properties: {
        url: { type: 'string' },
        prompt: { type: 'string' },
      },
      required: ['url'],
    },
  },
  WebSearch: {
    name: 'WebSearch',
    description: 'Performs web search',
    input_schema: {
      type: 'object',
      properties: {
        query: { type: 'string' },
      },
      required: ['query'],
    },
  },
  NotebookEdit: {
    name: 'NotebookEdit',
    description: 'Edits Jupyter notebook cells',
    input_schema: {
      type: 'object',
      properties: {
        notebook_path: { type: 'string' },
        cell_id: { type: 'string' },
        new_source: { type: 'string' },
      },
      required: ['notebook_path', 'cell_id', 'new_source'],
    },
  },
};

// ============================================================================
// Tool Pool Assembly
// ============================================================================

/**
 * Assembles the tool pool for a session.
 * Combines built-in tools with plugin-provided and MCP tools.
 */
export function assembleToolPool(
  builtins: string[] = Object.keys(BUILTIN_TOOLS),
  pluginTools: ToolDefinition[] = [],
  mcpTools: ToolDefinition[] = [],
): ToolDefinition[] {
  const builtinDefs = builtins
    .map((name) => BUILTIN_TOOLS[name])
    .filter((def): def is ToolDefinition => def !== undefined);

  return [...builtinDefs, ...pluginTools, ...mcpTools];
}

/**
 * Gets REPL primitive tools available in interactive mode.
 */
export function getReplPrimitiveTools(): ToolDefinition[] {
  return ['Read', 'Write', 'Edit', 'Bash', 'Glob', 'Grep'].map(
    (name) => BUILTIN_TOOLS[name],
  );
}

// ============================================================================
// MCP (Model Context Protocol) Integration
// ============================================================================

export type McpServerConfig = {
  name: string;
  command: string;
  args: string[];
  env?: Record<string, string>;
};

export type McpTool = ToolDefinition & {
  serverName: string;
};

/**
 * MCP environment variables discovered in binary (50+).
 * Pattern: CLAUDE_CODE_MCP_*
 */
export const MCP_ENV_PREFIX = 'CLAUDE_CODE_MCP_';

export const MCP_ENV_VARS = {
  MCP_SERVERS: 'CLAUDE_CODE_MCP_SERVERS',
  MCP_TIMEOUT: 'CLAUDE_CODE_MCP_TIMEOUT',
  MCP_RETRY: 'CLAUDE_CODE_MCP_RETRY',
} as const;

// ============================================================================
// Tool Use / Result Handling
// ============================================================================

export type ToolUseRecord = {
  id: string;
  name: string;
  input: Record<string, unknown>;
  timestamp: string;
};

export type ToolResultRecord = {
  toolUseId: string;
  content: ToolResult['content'];
  isError: boolean;
  timestamp: string;
};

/**
 * Manages tool use and result records for a session.
 */
export class ToolRecordManager {
  private toolUses: Map<string, ToolUseRecord> = new Map();
  private toolResults: Map<string, ToolResultRecord> = new Map();

  recordToolUse(record: ToolUseRecord): void {
    this.toolUses.set(record.id, record);
  }

  recordToolResult(record: ToolResultRecord): void {
    this.toolResults.set(record.toolUseId, record);
  }

  getToolUse(id: string): ToolUseRecord | undefined {
    return this.toolUses.get(id);
  }

  getToolResult(toolUseId: string): ToolResultRecord | undefined {
    return this.toolResults.get(toolUseId);
  }

  getPendingToolUses(): ToolUseRecord[] {
    const resultIds = new Set(this.toolResults.keys());
    return Array.from(this.toolUses.values()).filter((tu) => !resultIds.has(tu.id));
  }
}

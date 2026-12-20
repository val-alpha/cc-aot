# Claude Code Source Reconstruction

TypeScript reconstruction of Claude Code v2.1.337 JIT binary components.
Extracted and reconstructed by **Byva Lab Studio**.

## Overview

This folder contains 23 TypeScript files reconstructed from the Claude Code
v2.1.337 JIT binary. Each file includes inferred type annotations based on
binary analysis of 100+ research rounds.

> **Note**: Type annotations are inference, not original types. The original
> source was minified JavaScript bundled in the `.bun` section of the binary.

## File Categories

### Core Application (7 files)

| File | Description |
|------|-------------|
| `workflows.ts` | 6 built-in workflows, registry, pipeline |
| `models.ts` | Model catalog, effort levels, cost index |
| `tools.ts` | Tool definitions, MCP integration, tool pool |
| `sessions.ts` | Session management, transcript, fork/resume |
| `ultraplan.ts` | Browser-based planning feature |
| `coordinator.ts` | Sub-agent coordination pattern |
| `side-question.ts` | Side question mechanism |

### Terminal UI (3 files)

| File | Description |
|------|-------------|
| `ink-renderer.ts` | Yoga layout engine, custom nodes |
| `ui-components.ts` | Button, Input, Select, Progress components |
| `ui-helpers.ts` | UI helper functions |

### System Components (10 files)

| File | Description |
|------|-------------|
| `errors.ts` | Error catalog, retry, circuit breaker |
| `auth.ts` | OAuth, tokens, permissions, sandbox |
| `cache.ts` | TTL cache, LRU, memoization |
| `plugins.ts` | Plugin loading, marketplace |
| `network.ts` | HTTP/2, HTTP/3, WebSocket, SSE |
| `memory.ts` | Memory stores, skills, context prefetch |
| `context.ts` | Context window, compaction, long context |
| `monitoring.ts` | Logging, metrics, profiling, tracing |
| `testing.ts` | Test runner, snapshots, mocks, benchmarks |
| `deployment.ts` | Releases, artifacts, CI/CD pipelines |

### Polyfills & Utilities (3 files)

| File | Description |
|------|-------------|
| `polyfills.ts` | Error handling, Proxy polyfills |
| `url-polyfill.ts` | URL, atob/btoa, structuredClone polyfills |
| `deep-research-workflow.ts` | Deep research workflow implementation |

### Index

| File | Description |
|------|-------------|
| `index.ts` | Export all components |

## Usage

```typescript
import {
  WorkflowRegistry,
  ModelCatalog,
  SessionManager,
  Coordinator,
  ContextWindowManager,
  ObservabilityManager,
} from './source';

// Create a session
const sessions = new SessionManager();
const session = sessions.createSession({ cwd: '/workspace' });

// Create a coordinator for sub-agents
const coordinator = new Coordinator();
const agent = coordinator.createAgent('researcher');

// Manage context window
const context = new ContextWindowManager(200000);
context.addMessage('user', 'Hello, Claude!');

// Observability
const obs = new ObservabilityManager();
await obs.trace('my-operation', async () => {
  obs.metrics.increment('operations');
  return 'done';
});
```

## Extraction Methodology

1. Extract `.bun` section from JIT binary using `objcopy`
2. Parse 4229 chunks, extract 1211 with JavaScript code
3. Extract functions, classes, and constructs
4. Reconstruct to TypeScript with inferred types
5. Verify against official documentation

## Statistics

| Metric | Value |
|--------|-------|
| Total files | 23 |
| Core components | 7 |
| UI components | 3 |
| System components | 10 |
| Polyfills | 3 |
| Source binary | Claude Code v2.1.337 (428 MB) |
| Chunks analyzed | 1211 (16 MB) |
| Research rounds | 100+ |

## References

- [ROUNDS-1-100-SUMMARY.md](../docs/ROUNDS-1-100-SUMMARY.md)
- [CLAUDE-CODE-FEATURE-MAP.md](../docs/CLAUDE-CODE-FEATURE-MAP.md)
- [SOURCE-GROUPS.md](../docs/SOURCE-GROUPS.md)
- [METODOLOGI.md](../../../docs/METODOLOGI.md)

---

*Byva Lab Studio - Reverse Engineering Lab*
*Last updated: December 2026*

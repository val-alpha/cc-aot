# Claude Code Feature Map

Mapping fitur-fitur Claude Code v2.1.337 berdasarkan temuan dari 100 putaran pencarian.

## Overview

Claude Code adalah CLI tool berbasis **Bun + React/Ink** dengan arsitektur:
- **Runtime**: Bun JavaScript runtime
- **UI Framework**: Ink (React for CLI) + Yoga Layout
- **Compilation**: JIT (v2.1.337) atau AOT (v2.1.339+)
- **Protocol**: MCP (Model Context Protocol) untuk tool integration

## Feature Categories

### 1. Core CLI & Session Management

| Feature | Deskripsi | Evidence |
|---------|-----------|----------|
| Session Management | Session creation, resume, fork | 112+ chunks (Round 18, 27) |
| Transcript | Conversation transcript storage | 2277 references (Round 2) |
| Fork Session | `--fork-session` flag | CLI flags (1848 total) |
| Cloud Sessions | `--cloud`, `--remote` | Env vars (CLAUDE_CODE_CLOUD_*) |
| Session Persistence | Session storage | Env vars (CLAUDE_CODE_SESSION_*) |

### 2. Workflow System

| Feature | Deskripsi | Evidence |
|---------|-----------|----------|
| Built-in Workflows | 6 workflows: autopilot, bugfix, dashboard, deep-research, docs, investigate | Workflow registry (offset 188712888) |
| Workflow Loading | Plugin-based workflow loading | `chunk-apz0aezr.js` (Task 2) |
| Workflow Phases | Phase-based execution (Scope → Search → etc.) | Deep research workflow |
| Trust System | Folder trust for workflow loading | Trust checks in workflow loader |
| Feature Flags | `tengu_*` flags control workflow behavior | 5067 feature flags |

### 3. Deep Research Workflow

| Feature | Deskripsi | Evidence |
|---------|-----------|----------|
| Multi-source Research | Fan-out web searches, fetch sources | `deep-research-workflow.ts` |
| Adversarial Verification | 3-vote verification per claim | VOTES_PER_CLAIM = 3 |
| URL Deduplication | URL normalization & dedup | normURL function |
| Source Quality Assessment | primary/secondary/blog/forum/unreliable | EXTRACT_SCHEMA |
| Claim Verification | 2/3 refutes to kill a claim | REFUTATIONS_REQUIRED = 2 |
| Report Synthesis | Merge findings, rank by confidence | REPORT_SCHEMA |
| Security | URL homograph protection, terminal escape sanitization | URL_HOST_PATTERN, LABEL_STRIP |

### 4. Ultraplan Feature

| Feature | Deskripsi | Evidence |
|---------|-----------|----------|
| Browser-based Planning | Plan implementation in browser | 10 chunks (Round 21) |
| Session Management | ultraplanSessionUrl tracking | chunk-q2dgppk1.js |
| Archive Functionality | ultraplan archive | Error messages |
| Cloud Session Integration | Implement in cloud session | Prompt templates |

### 5. Coordinator Pattern

| Feature | Deskripsi | Evidence |
|---------|-----------|----------|
| Sub-agent Coordination | Coordinator manages sub-agents | 35 chunks (Round 22) |
| Bash Read-only Checks | Coordinator verifies bash access | Error messages |
| Task Distribution | Distribute tasks to sub-agents | Coordinator pattern |

### 6. Side Question Mechanism

| Feature | Deskripsi | Evidence |
|---------|-----------|----------|
| Side Questions | Ask questions without interrupting main flow | 15 chunks (Round 23) |
| Host Answer Handling | Host provides answers asynchronously | side_question references |
| Timeout Management | side_question timeout handling | Error messages |

### 7. Model System

| Feature | Deskripsi | Evidence |
|---------|-----------|----------|
| Model Catalog | Catalog of available models | Model catalog config |
| Effort Levels | low, medium, high, xhigh, max | effort_cost_index |
| Default Effort | Per-model default effort | default_effort field |
| Cost Index | Cost multiplier per effort level | effort_cost_index |
| Model Variants | 100+ model name variants | Model name extraction |
| Capabilities | Per-model capabilities (effort, adaptive_thinking, etc.) | capabilities array |

### 8. Tool System

| Feature | Deskripsi | Evidence |
|---------|-----------|----------|
| Tool Definitions | 83 chunks dengan tool definitions | Round 16, 24 |
| Tool Use/Result | Tool use and result handling | 737 tool use, 336 tool result |
| MCP Integration | Model Context Protocol | MCP references (50+ env vars) |
| Tool Pool | Tool pool assembly | `assembleToolPool()` |
| Primitive Tools | REPL primitive tools | `getReplPrimitiveTools()` |

### 9. Plugin System

| Feature | Deskripsi | Evidence |
|---------|-----------|----------|
| Plugin Loading | Plugin manifest loading | 84 chunks (Round 19) |
| Plugin Workflows | Workflows from plugins | Workflow loader |
| Plugin Skills | Skills from plugins | Skill system |
| MCP Servers | MCP server management | 50+ MCP env vars |
| Plugin Marketplace | Plugin marketplace | marketplace references |

### 10. Terminal UI (Ink Framework)

| Feature | Deskripsi | Evidence |
|---------|-----------|----------|
| Yoga Layout | Layout engine | `ink-renderer.js` |
| Custom Nodes | ink-text, ink-raw-ansi, ink-link | `ink-nodes.js` |
| Box Drawing | Unicode box drawing chars | TERMINAL-UI.md |
| ANSI Escapes | Terminal escape sequences | \x1b: 72 references |
| Terminal Detection | kitty, ghostty, alacritty, wezterm | Round 90 |
| Scroll Management | Scroll, sticky scroll, anchors | Scroll references |
| Style System | Style pool, caches | Style references |
| Screen Reader | Accessibility support | `--ax-screen-reader` |

### 11. UI Components

| Feature | Deskripsi | Evidence |
|---------|-----------|----------|
| Button | Clickable button with hotkey | `ui-components.ts` |
| Input | Text input with key addressing | `ui-components.ts` |
| Select | Dropdown/choice selection | `ui-components.ts` |
| Progress | Progress bar (leaf component) | `ui-components.ts` |
| Svg | SVG image rendering | `ui-components.ts` |
| Fragment | Column flex container | `ui-components.ts` |
| hoverOf | Hover style validation | `ui-helpers.ts` |
| autoFocusOf | AutoFocus validation | `ui-helpers.ts` |

### 12. Authentication & Security

| Feature | Deskripsi | Evidence |
|---------|-----------|----------|
| OAuth | OAuth authentication | 1017 references |
| Token Management | Token/Bearer handling | 4226 references |
| API Keys | API key management | 240 references |
| Permissions | Permission system | 2482 references |
| Sandbox | Sandboxing support | 2434 references |
| Allowlist/Denylist | Permission lists | 132/16 references |
| Homograph Protection | URL homograph attack prevention | 275 references |
| Terminal Escape | Terminal escape sequence sanitization | Deep research security |
| Prompt Injection | Prompt injection framing | WEB_NOTE in deep research |

### 13. Memory System

| Feature | Deskripsi | Evidence |
|---------|-----------|----------|
| Memory Stores | Persistent memory storage | memoryStores references |
| Memory Skills | Memory skills integration | memory-skills references |
| Context Prefetch | Context prefetch management | memory_context_prefetched |
| Memory Server | Locked memory server | memory_server_kept_under_lock |

### 14. Context Management

| Feature | Deskripsi | Evidence |
|---------|-----------|----------|
| Long Context | Long context support | long_context references |
| 1M Context | 1M token context | 1m.context references |
| Context Compaction | Context compaction | context-management references |

### 15. Network & Communication

| Feature | Deskripsi | Evidence |
|---------|-----------|----------|
| HTTP/2 | HTTP/2 protocol | 340 references |
| HTTP/3 (QUIC) | HTTP/3 protocol | 119 references |
| WebSocket | Real-time communication | 111 references |
| SSE | Server-Sent Events | 2320 references |
| gRPC | gRPC protocol | 28 references |
| Proxy | Proxy support | 1856 references |
| Retry | Retry with backoff | 1766 references |
| Circuit Breaker | Circuit breaker pattern | 16 references |

### 16. Caching

| Feature | Deskripsi | Evidence |
|---------|-----------|----------|
| Cache | General caching | 2191 references |
| TTL | Time-to-live expiration | 1096 references |
| LRU | Least Recently Used | 4 references |
| Memoization | Function memoization | 1633 references |
| Invalidate | Cache invalidation | 99 references |

### 17. Error Handling

| Feature | Deskripsi | Evidence |
|---------|-----------|----------|
| Error Types | Various error types | 2193 references |
| Retry Logic | Retry with exponential backoff | 1728 references |
| Fallback | Fallback mechanisms | 765 references |
| Circuit Breaker | Circuit breaker | 59 references |
| Try/Catch | Exception handling | 3688 try, 4343 catch |
| Error Messages | 3630+ unique error messages | Round 35 |

### 18. Performance

| Feature | Deskripsi | Evidence |
|---------|-----------|----------|
| Streaming | Stream processing | 2065 references |
| Memoization | Function memoization | 1633 references |
| Batch Processing | Batch operations | 445 references |
| Lazy Loading | Lazy loading | 388 references |
| Connection Pool | Connection pooling | 350 references |
| Memoization | Memoization | 870 references (Round 38) |

### 19. Testing & Evaluation

| Feature | Deskripsi | Evidence |
|---------|-----------|----------|
| Test Framework | Test framework | 830 references |
| Snapshot Testing | Snapshot tests | 521 references |
| Mock/Stub | Mocking | 275 references |
| Benchmark | Performance benchmarking | 146 references |
| Judge Model | LLM-based grading | `--judge-model` flag |
| Concurrency | Parallel test runs | `--concurrency` flag |

### 20. Deployment & Release

| Feature | Deskripsi | Evidence |
|---------|-----------|----------|
| Artifact/Bundle | Build artifacts | 3477 references |
| Version Management | Version control | 2302 references |
| Deploy/Release | Deployment | 755 references |
| CI/CD | CI/CD integration | 64 references |
| Changelog | Changelog generation | 19 references |

### 21. Monitoring & Observability

| Feature | Deskripsi | Evidence |
|---------|-----------|----------|
| Logging | Logging system | 4351 references |
| Profiling | Performance profiling | 1132 references |
| Metrics | Metrics collection | 418 references |
| Tracing | OpenTelemetry tracing | 362 references |
| Alerts | Alert/notification | 135 references |

### 22. Hidden & Experimental Features

| Feature | Deskripsi | Evidence |
|---------|-----------|----------|
| Admin Mode | Admin/root access | 10659 references |
| Dev Mode | Development mode | 2042 references |
| Easter Eggs | Hidden features | 736 references |
| Debug Mode | Debug mode | 494 references |
| Beta/Experimental | Experimental features | 414 references |
| Secret Features | Secret/hidden features | 521 references |

## Technology Stack Summary

| Layer | Technology |
|-------|-----------|
| Runtime | Bun (JavaScriptCore) |
| UI Framework | Ink (React for CLI) |
| Layout Engine | Yoga Layout |
| Compilation | JIT (v2.1.337) / AOT (v2.1.339+) |
| Protocol | MCP (Model Context Protocol) |
| Language | JavaScript/TypeScript (minified) |
| Packaging | Bun compiled binary |

## Feature Statistics

| Category | Count |
|----------|-------|
| Core Features | 22 categories |
| CLI Flags | 1848 |
| Environment Variables | 1025 |
| Feature Flags | 5067 |
| Workflows | 6 built-in |
| Managed Agents | 16 |
| Model Variants | 100+ |
| Unique Strings | 69,280+ |
| Unique Identifiers | 87,189 |

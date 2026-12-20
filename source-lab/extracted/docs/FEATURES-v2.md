# Claude Code Features -- Complete Inventory

Update: Fitur-fitur tambahan yang ditemukan di binary Claude Code v2.1.337.

## CLI Flags (1848 unique flags)

### Agent & Multi-Agent

| Flag | Deskripsi |
|------|-----------|
| `--agent`, `--agents` | Agent selection/management |
| `--agent-teams` | Agent teams collaboration |
| `--agent-type`, `--agent-name` | Agent configuration |
| `--agent-proxy-url` | Agent proxy endpoint |
| `--agent-color` | Agent UI color |
| `--subagent-*` | Sub-agent controls |
| `--append-subagent-system-prompt` | Custom sub-agent prompts |

### Session Management

| Flag | Deskripsi |
|------|-----------|
| `--fork-session` | Fork conversation session |
| `--resume`, `--continue` | Resume previous sessions |
| `--cloud`, `--remote` | Cloud/remote sessions |
| `--attach-serve` | Attach to serving session |
| `--environment` | Self-hosted environment |
| `--create-session-in-dir` | Create session in directory |
| `--no-session-persistence` | Disable session persistence |

### Model & Effort

| Flag | Deskripsi |
|------|-----------|
| `--effort` | Effort level (low/medium/high/xhigh/max) |
| `--model` | Model selection |
| `--fallback-model` | Fallback model |
| `--judge-model` | LLM grader model (default: haiku) |
| `--allow-other-models` | Allow non-default models |
| `--include-unsupported-models` | Include unsupported models |

### Tools & Permissions

| Flag | Deskripsi |
|------|-----------|
| `--allow-tools`, `--allowed-tools` | Allow specific tools |
| `--disallow-tools`, `--disallowed-tools` | Disallow tools |
| `--dangerously-skip-permissions` | Skip permission checks |
| `--allow-dangerously-skip-permissions` | Allow skip flag |
| `--permission-mode` | Permission mode |
| `--inherit-permission-mode` | Inherit from parent |

### MCP (Model Context Protocol)

| Flag | Deskripsi |
|------|-----------|
| `--claude-in-chrome-mcp` | Chrome browser MCP server |
| `--chrome-native-host` | Chrome native messaging host |
| `--chrome`, `--no-chrome` | Chrome integration toggle |
| `--strict-mcp-config` | Strict MCP config validation |
| `--ide` | IDE integration |

MCP features found:
- `mcp-oauth` -- OAuth authentication
- `mcpServersPending` -- Pending server registration
- `mcpToolTimeoutSec` -- Tool timeout configuration
- MCP tool error handling and retry

### Browser & Desktop

| Flag | Deskripsi |
|------|-----------|
| `--desktop` | Desktop app mode |
| `--chrome` | Chrome browser integration |
| `--claude-in-chrome-mcp` | In-Chrome MCP server |

### Accessibility

| Flag | Deskripsi |
|------|-----------|
| `--ax-screen-reader` | Accessibility screen reader support |

### Mode & Behavior

| Flag | Deskripsi |
|------|-----------|
| `--enable-auto-mode` | Auto mode enabled |
| `--plan-mode-required` | Require plan mode |
| `--brief` | Brief output mode |
| `--hard-fail` | Hard failure on errors |
| `--restricted` | Restricted mode |

### Toolchains

| Flag | Deskripsi |
|------|-----------|
| `--toolchains` | Toolchain management |
| `--install-toolchains` | Install toolchains |
| `--global-toolchains` | Global toolchains |

## Memory System

Persistent memory dengan skills:

- `memoryStores` -- Memory storage
- `memoryContext` -- Memory in context
- `memory-skills` -- Memory skills integration
- `memory_sync_ro_unsaved` -- Read-only sync
- `memory_server_kept_under_lock` -- Locked memory server
- `memory_context_prefetched_dropped` -- Prefetch management

## Context Management

- `contextManagement` / `context_management` -- Context management system
- `long_context` / `long context` -- Long context support
- `1m.context` -- 1M token context
- `context-management` capability in model catalog

## Cloud & Remote Features

- `--cloud <description>` -- Cloud session creation
- `--remote` -- Remote execution
- `--attach-serve <session_id>` -- Attach to serving session
- `--environment <ccpool_id>` -- Self-hosted environment
- Cloud plugin management (`cloud-plugins`)

## Evaluation & Testing

Judge model system for LLM-based evaluation:

```
--judge-model <model>     # Override LLM-grader model (default: haiku)
--concurrency <n>         # Run up to n agent runs at once (1-8)
--max-cost-usd <usd>      # Hard cost ceiling
```

Features:
- Parallel agent runs (1-8 concurrent)
- LLM-grader for result evaluation
- Cost ceiling enforcement
- Case-order result reporting

## Additional Features Summary

| Kategori | Jumlah | Contoh |
|----------|--------|--------|
| CLI Flags | 1848 | --effort, --model, --agent |
| Feature Flags | 5067 | tengu_* |
| Workflows | 6 | autopilot, bugfix, deep-research |
| Managed Agents | 16 | multiagent, secure, webhooks |
| MCP Servers | Many | chrome, ide, oauth |
| Memory System | Yes | Persistent with skills |
| Context Mgmt | Yes | Long context, 1M tokens |
| Cloud Sessions | Yes | --cloud, --remote |
| Agent Teams | Yes | --agent-teams |
| Judge Model | Yes | LLM grading |

## Referensi

Semua temuan di-document di:
- `FEATURES.md` -- Ringkasan fitur utama
- `DEEP-RESEARCH.md` -- Deep research workflow
- `TERMINAL-UI.md` -- Terminal UI architecture

# Claude Code Complete Feature Discovery

Hasil 5 putaran pencarian fitur di binary Claude Code v2.1.337 JIT.

## Putaran 1: Tool Implementations

| Tool | References |
|------|-----------|
| Read | 1733 |
| Write | 823 |
| Edit | 433 |
| Bash | 365 |
| Glob | 347 |
| Task | 343 |
| WebFetch | 127 |
| Grep | 99 |
| WebSearch | 69 |
| NotebookEdit | 35 |

## Putaran 2: Data Schemas & Formats

| Format | References |
|--------|-----------|
| Session | 3378 |
| Transcript | 2277 |
| Tool Use | 737 |
| YAML | 145 |
| Protocol Buffers | 130 |
| Tool Result | 336 |
| Attachment | 380 |
| TOML | 55 |
| Zod | 20 |
| JSON Schema | 13 |
| CBOR | 8 |
| OpenAPI | 5 |

## Putaran 3: UI Interaction Patterns

| Pattern | References |
|---------|-----------|
| Select/Copy | 2734 |
| Modal/Dialog | 1358 |
| Scroll | 329 |
| Mouse | 315 |
| Paste | 308 |
| Toast/Notification | 605 |
| Progress Bar | 478 |
| Markdown | 398 |
| Spinner | 324 |
| DiffView | 93 |
| Syntax Highlight | 43 |

## Putaran 4: Security & Permission Systems

| System | References |
|--------|-----------|
| Auth | 3984 |
| Permissions | 2482 |
| Sandbox | 2434 |
| Trust | 1391 |
| Audit/Logging | 887 |
| Signature | 644 |
| Rate Limit | 220 |
| Homograph Protection | 275 |
| Symlink | 392 |
| TOCTOU Protection | 62 |
| Path Traversal | 109 |
| Command Injection | 26 |
| Terminal Escape | 26 |
| Prompt Injection | 27 |

## Putaran 5: Hidden Features

### Integrations

| Platform | Ditemukan |
|----------|-----------|
| Chrome | claude-in-chrome, claude-for-chrome, claude-in-chrome-mcp |
| Slack | claude-in-slack |
| Teams | claude-in-teams |
| VSCode | claude-vscode |
| JetBrains | claude-code-jetbrains-plugin |
| Desktop | claude-desktop, claude-desktop-3p |
| GitHub Actions | claude-github-action, claude-code-action |
| Android | claude-code-android-emulator |
| iOS | claude-code-ios-simulator |

### Special Capabilities

| Capability | Ditemukan |
|------------|-----------|
| Voice/Speech | 345 references |
| Image Generation | 48 references |
| Database | 185 references |
| Docker/Container | 412 references |
| Network Proxy | 1797 references |
| File Watch | 1218 references |
| Git Integration | 738 references |
| Package Manager | 734 references |

### Special Tools

| Tool | Ditemukan |
|------|-----------|
| Mermaid (diagrams) | claude-mermaid-* |
| Highlight.js | claude-hljs-* |
| Science/Notebooks | claude-science, claude-science-cells |
| Swarm (multi-agent) | claude-swarm |
| Design tool | claude-design-command, claude-cli-design-tool |
| Coworker | claude-coworker, claude-coworker-terminal |

### Model Names (100+ variants)

**Opus family**:
- claude-opus-4, 4-1, 4-5, 4-6, 4-7, 4-8, 5, 5-5

**Sonnet family**:
- claude-sonnet-3-7, 4, 4-0, 4-5, 4-6, 5, 5-5

**Haiku family**:
- claude-haiku-3-55, 4-5, 5-5

**Fable family**:
- claude-fable-5, 5-1, 5-2, mythos-5

**Mythos family**:
- claude-mythos-5, 5-1, 5-2, preview

## Statistik Final

| Metrik | Nilai |
|--------|-------|
| Environment Variables | 1025 |
| CLI Flags | 1848 |
| Feature Flags | 5067 |
| Workflows | 6 |
| Managed Agents | 16 |
| Model Variants | 100+ |
| Platform Integrations | 10+ |
| Security Mechanisms | 10+ |
| Data Formats | 8+ |
| UI Patterns | 10+ |

## File Dokumentasi

| File | Isi |
|------|-----|
| `FEATURES.md` | Ringkasan fitur utama |
| `FEATURES-v2.md` | Inventory lengkap v2 |
| `DEEP-INVENTORY.md` | Env vars, API, internal systems |
| `DEEP-RESEARCH.md` | Deep research workflow |
| `TERMINAL-UI.md` | Terminal UI architecture |
| `deep-research-workflow.ts` | Workflow source code |
| `ui-components.ts` | UI components + types |
| `ink-renderer.js` | Yoga layout engine |

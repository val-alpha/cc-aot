# Claude Code Complete Mapping

Mapping komprehensif fitur, command, dan sistem Claude Code v2.1.337 berdasarkan dokumentasi resmi dan temuan di binary.

---

## BAGIAN 1: FEATURES (Fitur)

### 1.1 Multi-Task Approaches

Dari dokumentasi resmi, ada 5 cara untuk bekerja pada multiple tasks:

| Approach | What it is | Who decides | Scale | Status di Binary |
|----------|-----------|-------------|-------|------------------|
| **Subagents** | Worker Claude spawns | Claude turn by turn | Few per turn | Confirmed (390 refs) |
| **Skills** | Instructions Claude follows | Claude following prompt | Same as subagents | Confirmed |
| **Agent Teams** | Lead agent supervising peer sessions | Lead agent turn by turn | Handful of peers | Confirmed (1 chunk) |
| **Dynamic Workflows** | Script the runtime executes | The script | Dozens to hundreds | Confirmed |
| **Projects** | Cloud-based ongoing conversations | Claude starts threads | Many tasks over days | Confirmed (169 chunks) |
| **Agent View** | Screen to dispatch/monitor sessions | You | Several independent tasks | Confirmed (22 chunks) |

### 1.2 Workflow System

| Feature | Deskripsi | Binary Evidence |
|---------|-----------|-----------------|
| Built-in workflows | 6 workflows | autopilot, bugfix, dashboard, deep-research, docs, investigate |
| Dynamic workflows | JS scripts orchestrating subagents | Workflow loader code |
| /deep-research | Built-in research workflow | Full source extracted |
| Workflow phases | Phase-based execution | Scope → Search → Fetch → Verify → Synthesize |
| Workflow saving | Save run as command | Save dialog found |
| Workflow progress | /workflows progress view | 34 chunks |

### 1.3 Ultracode Feature

| Feature | Deskripsi | Binary Evidence |
|---------|-----------|-----------------|
| ultracode setting | Automatic workflow orchestration | 13 chunks |
| ultracodeRequested | Requested flag | `vt.ultracode === !0` |
| ultracodeAvailable | Availability check | `k6(Wt)` |
| ultracodeActive | Active state | `jr.getState().ultracode` |
| ultracode keyword | Keyword trigger in prompts | Found in keywords |
| ultrathink | Related availability feature | 8 chunks |

### 1.4 Effort Levels

| Level | Deskripsi | Model Support |
|-------|-----------|---------------|
| low | Faster, cheaper | Most models |
| medium | Balanced | Most models |
| high | Deeper reasoning | Most models |
| xhigh | Deep reasoning | Opus 5.5, Sonnet 5.5, etc. |
| max | Deepest reasoning | Fable, Opus 5.5, etc. |
| ultracode | Workflow orchestration mode | Special setting |

### 1.5 Model System

| Feature | Deskripsi | Binary Evidence |
|---------|-----------|-----------------|
| Model catalog | Catalog of models | Model catalog config |
| Model variants | 100+ model names | Opus, Sonnet, Haiku, Fable, Mythos families |
| Effort cost index | Cost multiplier per effort | effort_cost_index field |
| Default effort | Per-model default | default_effort field |
| Capabilities | Per-model capabilities | capabilities array |

### 1.6 Tool System

| Feature | Deskripsi | Binary Evidence |
|---------|-----------|-----------------|
| Tool definitions | Tool schemas | 83 chunks |
| Tool use/result | Tool execution | 737 tool use, 336 tool result |
| MCP integration | Model Context Protocol | 50+ MCP env vars |
| Tool pool | Tool pool assembly | assembleToolPool() |
| Primitive tools | REPL primitive tools | getReplPrimitiveTools() |

### 1.7 Plugin System

| Feature | Deskripsi | Binary Evidence |
|---------|-----------|-----------------|
| Plugin loading | Plugin manifest loading | 84 chunks |
| Plugin workflows | Workflows from plugins | Workflow loader |
| Plugin skills | Skills from plugins | Skill system |
| Plugin MCP servers | MCP servers from plugins | Plugin MCP config |
| Plugin marketplace | Plugin marketplace | marketplace references |

### 1.8 Memory System

| Feature | Deskripsi | Binary Evidence |
|---------|-----------|-----------------|
| Memory stores | Persistent memory | memoryStores |
| Memory skills | Memory skills integration | memory-skills |
| Context prefetch | Context prefetch | memory_context_prefetched |
| Memory server | Locked memory server | memory_server_kept_under_lock |

### 1.9 Terminal UI (Ink Framework)

| Feature | Deskripsi | Binary Evidence |
|---------|-----------|-----------------|
| Yoga Layout | Layout engine | ink-renderer.js |
| Custom nodes | ink-text, ink-raw-ansi, ink-link | ink-nodes.js |
| Box drawing | Unicode box chars | TERMINAL-UI.md |
| ANSI escapes | Terminal escapes | \x1b: 72 refs |
| Terminal detection | kitty, ghostty, etc. | Round 90 |
| Scroll management | Scroll, anchors | Scroll refs |
| Screen reader | Accessibility | --ax-screen-reader |

### 1.10 UI Components

| Component | Deskripsi | Source File |
|-----------|-----------|-------------|
| Button | Clickable button with hotkey | ui-components.ts |
| Input | Text input with key addressing | ui-components.ts |
| Select | Dropdown/choice selection | ui-components.ts |
| Progress | Progress bar (leaf) | ui-components.ts |
| Svg | SVG image rendering | ui-components.ts |
| Fragment | Column flex container | ui-components.ts |
| hoverOf | Hover style validation | ui-helpers.ts |
| autoFocusOf | AutoFocus validation | ui-helpers.ts |

### 1.11 Security Features

| Feature | Deskripsi | Binary Evidence |
|---------|-----------|-----------------|
| Permission modes | 6 modes | default, acceptEdits, bypassPermissions, dontAsk, auto, plan |
| Allowlist/Denylist | Permission lists | 132/16 refs |
| Sandbox | Sandboxing | 2434 refs |
| Homograph protection | URL attack prevention | 275 refs |
| Terminal escape | Escape sequence sanitization | Deep research security |
| Prompt injection | Injection framing | WEB_NOTE |
| Protected folders | Folder protection | 3 functions |
| Credential detection | Credential file detection | "named like a credential" |

### 1.12 Hidden Features

| Feature | Deskripsi | Binary Evidence |
|---------|-----------|-----------------|
| Hidden commands | isHidden: true commands | 1+ commands |
| Deprecated commands | Deprecated aliases | 23 references |
| Beta features | Beta functionality | 59 chunks |
| Experimental | Experimental features | 23 chunks |
| Preview | Preview features | 51 chunks |
| Canary | Canary releases | 3 chunks |
| Feature flags | tengu_* flags | 1695 in chunks, 5067 total |

---

## BAGIAN 2: COMMANDS (Command)

### 2.1 Slash Commands

**Total: 1251 slash commands** ditemukan di binary.

| Command | Deskripsi | Status |
|---------|-----------|--------|
| /deep-research | Built-in research workflow | Confirmed |
| /workflows | Workflow progress view | Confirmed (34 chunks) |
| /effort | Effort level control | Confirmed |
| /model | Model picker | Confirmed |
| /config | Configuration | Confirmed |
| /agent | Agent management | Confirmed |
| /agent-list | List agents | Confirmed |
| /agent-proxy | Agent proxy | Confirmed |
| /abort | Abort current task | Confirmed |
| /account | Account management | Confirmed |
| /admin | Admin settings | Confirmed |
| /advisor | Advisor tool | Confirmed (deprecated Jan 2027) |
| /add-dir | Add working directory | Confirmed |
| /clear | Clear conversation | Confirmed |
| /resume | Resume session | Confirmed |
| /branch | Branch conversation | Confirmed |
| /edit-skill-overrides | Edit skill overrides | Confirmed |

### 2.2 CLI Commands

| Command | Deskripsi | Status |
|---------|-----------|--------|
| claude | Start interactive session | Confirmed |
| claude "query" | Start with initial prompt | Confirmed |
| claude -p "query" | Query via SDK then exit | Confirmed |
| claude -c | Continue recent conversation | Confirmed |
| claude -r "session" | Resume by ID/name | Confirmed |
| claude update | Update to latest | Confirmed |
| claude install | Install native binary | Confirmed |
| claude mcp add | Add MCP server | Confirmed |
| claude agents | Agent view | Confirmed (22 chunks) |

### 2.3 CLI Flags

**Total: 1848 unique flags** ditemukan.

| Flag Category | Examples |
|---------------|----------|
| Model | --model, --effort, --fallback-model, --judge-model |
| Agent | --agent, --agents, --agent-teams, --agent-type |
| Tools | --allow-tools, --disallow-tools, --allowed-tools |
| Permissions | --permission-mode, --dangerously-skip-permissions |
| Session | --fork-session, --resume, --continue, --cloud, --remote |
| MCP | --claude-in-chrome-mcp, --chrome-native-host, --strict-mcp-config |
| UI | --ax-screen-reader, --brief, --chrome, --desktop |
| Workflows | --enable-auto-mode, --plan-mode-required |

### 2.4 Environment Variables

**Total: 1025 CLAUDE_CODE_* env vars** ditemukan.

| Category | Count | Examples |
|----------|-------|----------|
| Artifacts | 40+ | CLAUDE_CODE_ARTIFACT_* |
| MCP | 50+ | CLAUDE_CODE_MCP_* |
| Remote Tools | 30+ | CLAUDE_CODE_REMOTE_TOOLS_* |
| CCR | 25+ | CLAUDE_CODE_CCR_* |
| Memory | 20+ | CLAUDE_CODE_MEMORY_* |
| Auto Mode | 20+ | CLAUDE_CODE_AUTO_MODE_* |
| Bridge | 15+ | CLAUDE_CODE_BRIDGE_* |
| Subagents | 15+ | CLAUDE_CODE_SUBAGENT_* |
| Workflows | 10+ | CLAUDE_CODE_WORKFLOW_* |

---

## BAGIAN 3: SYSTEMS (Sistem)

### 3.1 Runtime Systems

| System | Deskripsi | Binary Evidence |
|--------|-----------|-----------------|
| Bun Runtime | JavaScriptCore runtime | Bun binary |
| JIT Engine | Just-in-time compilation | v2.1.337 .text section (139 MB) |
| AOT Compiler | Ahead-of-time compilation | v2.1.339 .text sections |
| Ink Renderer | Terminal UI rendering | ink-renderer.js |
| Yoga Layout | Layout engine | Yoga references |

### 3.2 Communication Systems

| System | Deskripsi | Binary Evidence |
|--------|-----------|-----------------|
| HTTP/2 | HTTP/2 protocol | 340 refs |
| HTTP/3 (QUIC) | HTTP/3 protocol | 119 refs |
| WebSocket | Real-time communication | 111 refs |
| SSE | Server-Sent Events | 2320 refs |
| gRPC | gRPC protocol | 28 refs |
| GraphQL | GraphQL protocol | 11 refs |
| MCP | Model Context Protocol | 50+ env vars |

### 3.3 Network Systems

| System | Deskripsi | Binary Evidence |
|--------|-----------|-----------------|
| Proxy | Proxy support | 1856 refs |
| Retry | Retry with backoff | 1766 refs |
| Circuit Breaker | Circuit breaker | 16 refs |
| Load Balance | Load balancing | 4 refs |
| Timeout | Timeout handling | 972 refs |
| Keep Alive | Connection keep-alive | 95 refs |
| Compression | gzip, brotli, zstd | 196 refs |

### 3.4 Caching Systems

| System | Deskripsi | Binary Evidence |
|--------|-----------|-----------------|
| Cache | General caching | 2191 refs |
| TTL | Time-to-live | 1096 refs |
| LRU | Least Recently Used | 4 refs |
| Memoization | Function memoization | 1633 refs |
| Invalidate | Cache invalidation | 99 refs |
| Prompt Cache | Prompt caching | promptCache references |

### 3.5 Error Handling Systems

| System | Deskripsi | Binary Evidence |
|--------|-----------|-----------------|
| Error Types | Various error types | 2193 refs |
| Retry Logic | Retry mechanisms | 1728 refs |
| Fallback | Fallback mechanisms | 765 refs |
| Circuit Breaker | Circuit breaker | 59 refs |
| Try/Catch | Exception handling | 3688 try, 4343 catch |
| Error Messages | 3630+ unique messages | Round 35 |

### 3.6 Authentication Systems

| System | Deskripsi | Binary Evidence |
|--------|-----------|-----------------|
| OAuth | OAuth authentication | 1017 refs |
| Token Management | Token/Bearer | 4226 refs |
| API Keys | API key management | 240 refs |
| Session Tokens | Session tokens | 324 refs |
| Refresh Tokens | Token refresh | 136 refs |
| Cloud Providers | AWS, Azure, Vertex | Env vars found |

### 3.7 Security Systems

| System | Deskripsi | Binary Evidence |
|--------|-----------|-----------------|
| Permissions | Permission system | 2482 refs |
| Sandbox | Sandboxing | 2434 refs |
| Allowlist/Denylist | Access control | 132/16 refs |
| Trust System | Folder trust | Trust checks |
| Homograph Protection | URL attack prevention | 275 refs |
| Terminal Escape | Escape sanitization | Deep research security |
| Prompt Injection | Injection framing | WEB_NOTE |
| Credential Detection | Credential file detection | Found |
| Protected Folders | Folder protection | 3 functions |

### 3.8 Performance Systems

| System | Deskripsi | Binary Evidence |
|--------|-----------|-----------------|
| Streaming | Stream processing | 2065 refs |
| Memoization | Function memoization | 1633 refs |
| Batch Processing | Batch operations | 445 refs |
| Lazy Loading | Lazy loading | 388 refs |
| Connection Pool | Connection pooling | 350 refs |
| Async/Await | Async patterns | 728 async, 11234 await |

### 3.9 Testing Systems

| System | Deskripsi | Binary Evidence |
|--------|-----------|-----------------|
| Test Framework | Test framework | 830 refs |
| Snapshot Testing | Snapshot tests | 521 refs |
| Mock/Stub | Mocking | 275 refs |
| Benchmark | Performance benchmarking | 146 refs |
| Judge Model | LLM grading | --judge-model flag |
| Coverage | Code coverage | 73 refs |

### 3.10 Deployment Systems

| System | Deskripsi | Binary Evidence |
|--------|-----------|-----------------|
| Artifact/Bundle | Build artifacts | 3477 refs |
| Version Management | Version control | 2302 refs |
| Deploy/Release | Deployment | 755 refs |
| CI/CD | CI/CD integration | 64 refs |
| Changelog | Changelog | 19 refs |

### 3.11 Monitoring Systems

| System | Deskripsi | Binary Evidence |
|--------|-----------|-----------------|
| Logging | Logging system | 4351 refs |
| Profiling | Performance profiling | 1132 refs |
| Metrics | Metrics collection | 418 refs |
| Tracing | OpenTelemetry | 362 refs |
| Alerts | Alert/notification | 135 refs |
| Telemetry | Telemetry collection | telemetry references |

### 3.12 File System Systems

| System | Deskripsi | Binary Evidence |
|--------|-----------|-----------------|
| File Operations | Read/write files | readFile: 241, writeFile: 64 |
| Directory Operations | Directory management | mkdir: 69, readdir: 90 |
| Stat Operations | File stat | stat: 5365 |
| Symlink | Symlink handling | 308 refs |
| Watch | File watching | 18 refs |
| Permissions | File permissions | 5164 refs |

---

## Ringkasan

| Kategori | Jumlah |
|----------|--------|
| Feature Categories | 22 |
| Slash Commands | 1251 |
| CLI Commands | 9+ |
| CLI Flags | 1848 |
| Environment Variables | 1025 |
| Feature Flags | 5067 |
| Runtime Systems | 5 |
| Communication Systems | 7 |
| Network Systems | 7 |
| Caching Systems | 6 |
| Error Handling Systems | 6 |
| Authentication Systems | 6 |
| Security Systems | 9 |
| Performance Systems | 6 |
| Testing Systems | 6 |
| Deployment Systems | 5 |
| Monitoring Systems | 6 |
| File System Systems | 6 |

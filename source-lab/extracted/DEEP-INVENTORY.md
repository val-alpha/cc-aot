# Claude Code Deep Feature Inventory

Temuan mendalam dari binary Claude Code v2.1.337 JIT.

## Environment Variables: 1025 Total

### Kategori Utama

| Kategori | Jumlah | Contoh |
|----------|--------|--------|
| Artifacts | 40+ | CLAUDE_CODE_ARTIFACT_* |
| Auto Mode | 20+ | CLAUDE_CODE_AUTO_MODE_* |
| Bridge (Child Sessions) | 15+ | CLAUDE_CODE_BRIDGE_* |
| CCR (Remote Connection) | 25+ | CLAUDE_CODE_CCR_* |
| Cowork | 10+ | CLAUDE_CODE_COWORK_* |
| Desktop App | 10+ | CLAUDE_CODE_DESKTOP_* |
| MCP Servers | 50+ | CLAUDE_CODE_MCP_* |
| Memory | 20+ | CLAUDE_CODE_MEMORY_* |
| Remote Tools | 30+ | CLAUDE_CODE_REMOTE_TOOLS_* |
| Subagents | 15+ | CLAUDE_CODE_SUBAGENT_* |
| Workflows | 10+ | CLAUDE_CODE_WORKFLOW_* |

### Fitur Menarik dari Env Vars

**Artifacts System**:
```
CLAUDE_CODE_ARTIFACT_MCP          # Artifact via MCP
CLAUDE_CODE_ARTIFACT_REPL         # REPL mode
CLAUDE_CODE_ARTIFACT_SHARE        # Share artifacts
CLAUDE_CODE_ARTIFACT_COMMENTS     # Comments on artifacts
CLAUDE_CODE_ARTIFACT_LIVE_WATCH   # Live watching
CLAUDE_CODE_ARTIFACT_TYPES        # Artifact type catalog
```

**Auto Mode**:
```
CLAUDE_CODE_AUTO_MODE_MODEL       # Model for auto mode
CLAUDE_CODE_AUTO_MODE_CLASSIFIER  # Tool call classification
CLAUDE_CODE_AUTO_MODE_GIT_STATUS  # Git status integration
CLAUDE_CODE_AUTO_MODE_REMOTE_BROWSER
```

**Bridge (Child Sessions)**:
```
CLAUDE_CODE_BRIDGE_SESSION_ID     # Bridge session
CLAUDE_CODE_BRIDGE_CHILD_ARTIFACT # Child artifacts
CLAUDE_CODE_BRIDGE_MCP_CARRIER    # MCP over bridge
CLAUDE_CODE_BRIDGE_OWNER_ACCOUNT_UUID
```

**CCR (Remote Connection)**:
```
CLAUDE_CODE_CCR_WORKER_SOCKET     # Worker socket
CLAUDE_CODE_CCR_LONG_POLL         # Long polling
CLAUDE_CODE_CCR_EARLY_HYDRATE     # Early hydration
CLAUDE_CODE_CCR_OWN_CONNECTION_POOL
```

**Cowork**:
```
CLAUDE_CODE_COWORK_FRAME_ARTIFACTS
CLAUDE_CODE_COWORK_PLUGIN_SKILL
CLAUDE_CODE_COWORK_SAVE_CARDS
CLAUDE_CODE_IS_COWORK
```

**MCP Servers**:
```
CLAUDE_CODE_MCP_SERVE_*           # MCP server mode (15+ vars)
CLAUDE_CODE_MCP_TOOL_DISCOVERY
CLAUDE_CODE_MCP_TOOL_IDLE_TIMEOUT
CLAUDE_CODE_MCP_APPS_HOST
```

**Remote Tools**:
```
CLAUDE_CODE_REMOTE_TOOLS_SERVE    # Serve remote tools
CLAUDE_CODE_REMOTE_TOOLS_FORWARD  # Forward tools
CLAUDE_CODE_REMOTE_TOOLS_MCP_ONLY # MCP-only mode
CLAUDE_CODE_REMOTE_TOOLS_JUMP_QUEUE
```

## API Endpoints

### Anthropic APIs
```
https://api.anthropic.com
https://api.anthropic.com/api/oauth/claude_cli/create_api_key
https://api.anthropic.com/api/oauth/claude_cli/roles
https://api.anthropic.com/api/web/domain_info
https://api.anthropic.com/api/event_logging/v2/batch
https://api-staging.anthropic.com
```

### Google Cloud (Vertex AI)
```
https://aiplatform.googleapis.com
https://aiplatform.eu.rep.googleapis.com/v1
https://aiplatform.us.rep.googleapis.com/v1
https://admin.googleapis.com/admin/directory/v1/groups
```

### Third-party APIs
```
https://api.github.com
https://api.bitbucket.org
https://api.box.com
```

### Plugin Schema
```
https://anthropic.com/claude-code/plugin.schema.json
```

## Internal Systems

| System | References | Deskripsi |
|--------|-----------|-----------|
| SSE (Server-Sent Events) | 2320 | Streaming events |
| Cache | 2191 | Caching layer |
| HTTP/2 | 273 | HTTP/2 protocol |
| WebSocket | 111 | Real-time communication |
| Cron/Schedule | 615 | Scheduled tasks |
| Queue | 1025 | Task queues |
| Webhook | 51 | Webhook support |
| gRPC | 28 | gRPC protocol |

## Fitur-Fitur Tambahan

### Experimental Features
```
CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS
CLAUDE_CODE_EXPERIMENTAL_CODE_MODE
CLAUDE_CODE_EXPERIMENTAL_OBSERVER_AGENTS
```

### Telemetry & Observability
```
CLAUDE_CODE_OTEL_*                # OpenTelemetry
CLAUDE_CODE_PERFETTO_TRACE        # Perfetto tracing
CLAUDE_CODE_DATADOG_FLUSH_INTERVAL_MS
CLAUDE_CODE_EMIT_SESSION_STATE_EVENTS
```

### Authentication
```
CLAUDE_CODE_OAUTH_CLIENT_ID
CLAUDE_CODE_OAUTH_TOKEN
CLAUDE_CODE_OAUTH_REFRESH_TOKEN
CLAUDE_CODE_SESSIONS_OAUTH_TOKEN
CLAUDE_CODE_CUSTOM_OAUTH_URL
CLAUDE_CODE_DESIGN_OAUTH_CLIENT_ID
```

### Cloud Providers
```
CLAUDE_CODE_USE_BEDROCK           # AWS Bedrock
CLAUDE_CODE_USE_VERTEX            # Google Vertex AI
CLAUDE_CODE_USE_FOUNDRY           # Azure Foundry
CLAUDE_CODE_USE_MANTLE
CLAUDE_CODE_USE_GATEWAY
CLAUDE_CODE_USE_CCR_V
```

### Terminal & UI
```
CLAUDE_CODE_TERMINAL_RECORDING
CLAUDE_CODE_TERMINAL_MCP_TOOLS
CLAUDE_CODE_TMUX_SESSION
CLAUDE_CODE_TMUX_TRUECOLOR
CLAUDE_CODE_ALT_SCREEN_FULL_REPAINT
CLAUDE_CODE_NEW_RENDERER
```

### Web Search & Fetch
```
CLAUDE_CODE_WEBSEARCH_CITATIONS
CLAUDE_CODE_WEBFETCH_CACHE_TTL_MS
CLAUDE_CODE_WEBFETCH_MCP_TOOL
CLAUDE_CODE_WEB_SEARCH_FAST_ARG
CLAUDE_CODE_WEB_SEARCH_REFILLS_PER_HOUR
```

## Statistik

| Metrik | Nilai |
|--------|-------|
| Environment Variables | 1025 |
| CLI Flags | 1848 |
| Feature Flags (tengu_*) | 5067 |
| Workflows | 6 |
| Managed Agents | 16 |
| SSE References | 2320 |
| Cache References | 2191 |
| API Endpoints | 20+ |

## Referensi File

- `FEATURES.md` -- Ringkasan fitur utama
- `FEATURES-v2.md` -- Inventory lengkap v2
- `DEEP-RESEARCH.md` -- Deep research workflow
- `TERMINAL-UI.md` -- Terminal UI architecture

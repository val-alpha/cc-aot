# Claude Code Source Groups

Grouping of source code and artifacts obtained from the Claude Code v2.1.337 binary, based on 100 rounds of research + deep research verification.

## Group 1: Core Application Code

Main Claude Code application source code.

| File/Folder | Description | Size |
|-------------|-------------|------|
| `chunks/` (1211 files) | Extracted chunk files from .bun section | 16 MB |
| `raw/functions.js` | 300 extracted functions | 963 KB |
| `raw/classes.js` | 300 extracted classes | 855 KB |
| `raw/extracted-constructs.json` | Construct metadata | 1.8 MB |

**Contents**: Minified JavaScript code - UI components, tool system, session management, workflow loader.

## Group 2: Workflow System

Source code for the workflow system.

| File | Description |
|------|-------------|
| `source/deep-research-workflow.ts` | Deep research workflow with TypeScript types |
| `source/workflows.ts` | All built-in workflows + types |
| `raw/deep-research-workflow.js` | Deep research workflow (raw minified) |
| `docs/deep-researcher-agent.md` | Deep researcher agent definition |
| `chunks/chunk-apz0aezr.js` | Workflow loading system |
| `chunks/chunk-7pqk0a5f.js` | Version/config constants |

**Contents**: Workflow registry, loader, deep research pipeline (Scope → Search → Fetch → Verify → Synthesize).

## Group 3: Terminal UI (Ink Framework)

Source code for terminal UI.

| File | Description |
|------|-------------|
| `source/ui-components.ts` | UI components (Button, Input, Select, etc.) + types |
| `source/ui-helpers.ts` | UI helper functions + types |
| `source/ink-renderer.ts` | Yoga layout engine + types |
| `raw/ink-renderer.js` | Yoga layout engine style setters |
| `raw/ink-nodes.js` | Ink node types & input handling |
| `docs/TERMINAL-UI.md` | Terminal UI architecture documentation |

**Contents**: Ink framework internals - Yoga layout, custom nodes, input handling, terminal detection.

## Group 4: Polyfills & Utilities

Source code for polyfills and utility functions.

| File | Description |
|------|-------------|
| `source/polyfills.ts` | Error handling & Proxy polyfills + types |
| `source/url-polyfill.ts` | URL, atob/btoa, structuredClone polyfills + types |

**Contents**: Polyfill implementations for environment compatibility.

## Group 5: Documentation

All research documentation.

| File/Folder | Description |
|-------------|-------------|
| `docs/ROUNDS-1-100-SUMMARY.md` | Comprehensive summary of rounds 1-100 |
| `docs/CLAUDE-CODE-FEATURE-MAP.md` | Feature mapping (22 categories) |
| `docs/DEEP-RESEARCH-VERIFICATION.md` | Feature verification vs official docs |
| `docs/ROUND-INDEX.md` | Round tracking index |
| `docs/TEN-ROUND-SCAN.md` | Batch 1 summary |
| `docs/ROUNDS-11-20.md` | Batch 2 summary |
| `docs/ROUNDS-21-40.md` | Batch 3 summary |
| `docs/ROUNDS-41-100.md` | Batch 4 summary |
| `docs/tasks/` | Task 1-3 documentation |
| `docs/rounds/` | ROUND1-10 individual docs |
| `docs/FEATURES.md` | Main features summary |
| `docs/FEATURES-v2.md` | Feature inventory v2 |
| `docs/DEEP-INVENTORY.md` | Env vars, API, internal systems |
| `docs/DEEP-RESEARCH.md` | Deep research workflow docs |
| `docs/SUMMARY.md` | Extraction summary |

## Group 6: Binary Artifacts (External)

Binary files downloaded for analysis (not committed to repo).

| File | Description | Location |
|------|-------------|----------|
| `cc-337/claude` | Claude Code v2.1.337 (JIT) | /tmp/cc-337/ |
| `cc-339/claude` | Claude Code v2.1.339 (AOT) | /tmp/cc-339/ |
| `claude-337-bun.bin` | Extracted .bun section | /tmp/ |

## Group 7: TypeScript Source (Curated)

TypeScript files with reconstructed type annotations.

| File | Description |
|------|-------------|
| `source/deep-research-workflow.ts` | Deep research workflow + types |
| `source/workflows.ts` | All workflows + types |
| `source/models.ts` | Model catalog + types |
| `source/tools.ts` | Tool system + types |
| `source/sessions.ts` | Session management + types |
| `source/ink-renderer.ts` | Ink renderer + types |
| `source/errors.ts` | Error handling + types |
| `source/auth.ts` | Authentication + types |
| `source/cache.ts` | Caching + types |
| `source/plugins.ts` | Plugin system + types |
| `source/network.ts` | Network layer + types |
| `source/ui-components.ts` | UI components + types |
| `source/ui-helpers.ts` | UI helpers + types |
| `source/polyfills.ts` | Polyfills + types |
| `source/url-polyfill.ts` | URL polyfills + types |

**Note**: Type annotations are inference, not original types.

## Structure Summary

```
source-lab/
├── README.md
└── extracted/
    ├── README.md
    ├── docs/                    # Group 5: Documentation
    │   ├── tasks/               # Task 1-3 docs
    │   ├── rounds/              # ROUND1-10 docs
    │   ├── ROUNDS-1-100-SUMMARY.md
    │   ├── CLAUDE-CODE-FEATURE-MAP.md
    │   ├── DEEP-RESEARCH-VERIFICATION.md
    │   └── ... (all .md files)
    ├── source/                  # Group 7: TypeScript Source (15 files)
    │   ├── deep-research-workflow.ts
    │   ├── workflows.ts
    │   ├── models.ts
    │   ├── tools.ts
    │   ├── sessions.ts
    │   ├── ink-renderer.ts
    │   ├── errors.ts
    │   ├── auth.ts
    │   ├── cache.ts
    │   ├── plugins.ts
    │   ├── network.ts
    │   ├── ui-components.ts
    │   ├── ui-helpers.ts
    │   ├── polyfills.ts
    │   └── url-polyfill.ts
    ├── raw/                     # Group 1 & 2 & 3: Raw JavaScript
    │   ├── functions.js
    │   ├── classes.js
    │   ├── deep-research-workflow.js
    │   ├── ink-nodes.js
    │   ├── ink-renderer.js
    │   └── extracted-constructs.json
    └── chunks/                  # Group 1: Core Application Code
        └── (1211 .js files)
```

## Statistics per Group

| Group | File Count | Total Size |
|-------|-----------|------------|
| 1. Core Application | 1211+ | 16 MB |
| 2. Workflow System | 6 | ~100 KB |
| 3. Terminal UI | 6 | ~50 KB |
| 4. Polyfills | 2 | ~10 KB |
| 5. Documentation | 25+ | ~100 KB |
| 6. Binary Artifacts | 3 | ~700 MB (external) |
| 7. TypeScript Source | 15 | ~80 KB |

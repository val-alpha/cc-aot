# Claude Code Source Groups

Pengelompokan source code dan artefak yang didapat dari binary Claude Code v2.1.337, berdasarkan hasil riset 100 putaran + deep research verifikasi.

## Group 1: Core Application Code

Source code aplikasi utama Claude Code.

| File/Folder | Deskripsi | Ukuran |
|-------------|-----------|--------|
| `chunks/` (1211 files) | Extracted chunk files dari .bun section | 16 MB |
| `raw/functions.js` | 300 functions diekstrak | 963 KB |
| `raw/classes.js` | 300 classes diekstrak | 855 KB |
| `raw/extracted-constructs.json` | Metadata constructs | 1.8 MB |

**Isi**: Minified JavaScript code - UI components, tool system, session management, workflow loader.

## Group 2: Workflow System

Source code untuk workflow system.

| File | Deskripsi |
|------|-----------|
| `source/deep-research-workflow.ts` | Deep research workflow dengan TypeScript types |
| `raw/deep-research-workflow.js` | Deep research workflow (raw minified) |
| `docs/deep-researcher-agent.md` | Deep researcher agent definition |
| `chunks/chunk-apz0aezr.js` | Workflow loading system |
| `chunks/chunk-7pqk0a5f.js` | Version/config constants |

**Isi**: Workflow registry, loader, deep research pipeline (Scope → Search → Fetch → Verify → Synthesize).

## Group 3: Terminal UI (Ink Framework)

Source code untuk UI terminal.

| File | Deskripsi |
|------|-----------|
| `source/ui-components.ts` | UI components (Button, Input, Select, etc.) + types |
| `source/ui-helpers.ts` | UI helper functions + types |
| `raw/ink-renderer.js` | Yoga layout engine style setters |
| `raw/ink-nodes.js` | Ink node types & input handling |
| `docs/TERMINAL-UI.md` | Terminal UI architecture documentation |

**Isi**: Ink framework internals - Yoga layout, custom nodes, input handling, terminal detection.

## Group 4: Polyfills & Utilities

Source code untuk polyfills dan utility functions.

| File | Deskripsi |
|------|-----------|
| `source/polyfills.ts` | Error handling & Proxy polyfills + types |
| `source/url-polyfill.ts` | URL, atob/btoa, structuredClone polyfills + types |

**Isi**: Polyfill implementations untuk environment compatibility.

## Group 5: Documentation

Semua dokumentasi hasil riset.

| File/Folder | Deskripsi |
|-------------|-----------|
| `docs/ROUNDS-1-100-SUMMARY.md` | Summary komprehensif rounds 1-100 |
| `docs/CLAUDE-CODE-FEATURE-MAP.md` | Feature mapping (22 kategori) |
| `docs/DEEP-RESEARCH-VERIFICATION.md` | Verifikasi fitur vs dokumentasi resmi |
| `docs/ROUND-INDEX.md` | Index tracking rounds |
| `docs/TEN-ROUND-SCAN.md` | Batch 1 summary |
| `docs/ROUNDS-11-20.md` | Batch 2 summary |
| `docs/ROUNDS-21-40.md` | Batch 3 summary |
| `docs/ROUNDS-41-100.md` | Batch 4 summary |
| `docs/tasks/` | Task 1-3 documentation |
| `docs/rounds/` | ROUND1-10 individual docs |
| `docs/FEATURES.md` | Ringkasan fitur utama |
| `docs/FEATURES-v2.md` | Inventory fitur v2 |
| `docs/DEEP-INVENTORY.md` | Env vars, API, internal systems |
| `docs/DEEP-RESEARCH.md` | Deep research workflow docs |
| `docs/SUMMARY.md` | Extraction summary |

## Group 6: Binary Artifacts (External)

Binary files yang di-download untuk analisis (tidak di-commit ke repo).

| File | Deskripsi | Lokasi |
|------|-----------|--------|
| `cc-337/claude` | Claude Code v2.1.337 (JIT) | /tmp/cc-337/ |
| `cc-339/claude` | Claude Code v2.1.339 (AOT) | /tmp/cc-339/ |
| `claude-337-bun.bin` | Extracted .bun section | /tmp/ |

## Group 7: TypeScript Source (Curated)

TypeScript files dengan type annotations yang direkonstruksi.

| File | Deskripsi |
|------|-----------|
| `source/deep-research-workflow.ts` | Deep research workflow + types |
| `source/ui-components.ts` | UI components + types |
| `source/ui-helpers.ts` | UI helpers + types |
| `source/polyfills.ts` | Polyfills + types |
| `source/url-polyfill.ts` | URL polyfills + types |

**Catatan**: Type annotations adalah inferensi, bukan original types.

## Ringkasan Struktur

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
    │   └── ... (semua .md files)
    ├── source/                  # Group 7: TypeScript Source
    │   ├── deep-research-workflow.ts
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

## Statistik per Group

| Group | Jumlah File | Total Size |
|-------|-------------|------------|
| 1. Core Application | 1211+ | 16 MB |
| 2. Workflow System | 5 | ~100 KB |
| 3. Terminal UI | 5 | ~50 KB |
| 4. Polyfills | 2 | ~10 KB |
| 5. Documentation | 25+ | ~100 KB |
| 6. Binary Artifacts | 3 | ~700 MB (external) |
| 7. TypeScript Source | 5 | ~30 KB |

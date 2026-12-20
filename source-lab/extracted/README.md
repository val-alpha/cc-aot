# Extracted Source Code & Documentation

Koleksi source code dan dokumentasi yang diekstrak dari binary Claude Code v2.1.337 JIT.

## Struktur Folder

```
extracted/
├── docs/          # Dokumentasi Markdown
├── source/        # TypeScript source files (dengan type annotations)
├── raw/           # Raw extracted JavaScript & data
└── chunks/        # 1211 extracted chunk files (16 MB)
```

## docs/ - Dokumentasi

| File | Deskripsi |
|------|-----------|
| `FEATURES.md` | Ringkasan fitur utama Claude Code |
| `FEATURES-v2.md` | Inventory fitur lengkap v2 |
| `DEEP-INVENTORY.md` | Env vars (1025), API endpoints, internal systems |
| `COMPLETE-DISCOVERY.md` | Ringkasan 5 putaran pencarian |
| `TEN-ROUND-SCAN.md` | Hasil 10 putaran deep scan |
| `DEEP-RESEARCH.md` | Deep research workflow documentation |
| `TERMINAL-UI.md` | Terminal UI (Ink framework) architecture |
| `TASK1-EXTRACTION.md` | Dokumentasi chunk extraction |
| `TASK2-WORKFLOWS.md` | Workflow logic analysis |
| `TASK3-AOT-COMPARISON.md` | AOT vs JIT binary comparison |
| `SUMMARY.md` | Extraction summary |
| `deep-researcher-agent.md` | Deep researcher agent definition |

## source/ - TypeScript Source Files

| File | Deskripsi |
|------|-----------|
| `deep-research-workflow.ts` | Deep research workflow dengan TypeScript types |
| `ui-components.ts` | UI components (Button, Input, Select, etc.) + types |
| `ui-helpers.ts` | UI helper functions + types |
| `polyfills.ts` | Error handling & Proxy polyfills + types |
| `url-polyfill.ts` | URL, atob/btoa, structuredClone polyfills + types |

## raw/ - Raw Extracted Data

| File | Deskripsi |
|------|-----------|
| `functions.js` | 300 functions diekstrak (raw, minified) |
| `classes.js` | 300 classes diekstrak (raw, minified) |
| `deep-research-workflow.js` | Deep research workflow (raw minified JS) |
| `ink-nodes.js` | Ink node types & input handling |
| `ink-renderer.js` | Yoga layout engine style setters |
| `extracted-constructs.json` | Metadata semua constructs (1.8 MB) |

## chunks/ - Extracted Chunk Files

1211 file `.js` yang diekstrak dari section `.bun` binary. Setiap file berisi:
- Header dengan chunk name dan offset
- Minified JavaScript code dari chunk tersebut

Total size: 16 MB.

## Referensi

- Binary source: Claude Code v2.1.337 (JIT) dari GitHub releases
- AOT comparison: Claude Code v2.1.339 dari GitHub releases
- Repo: https://github.com/val-alpha/cc-aot

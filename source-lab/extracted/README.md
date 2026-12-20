# Extracted Source Code & Documentation

Koleksi source code dan dokumentasi yang diekstrak dari binary Claude Code v2.1.337 JIT.

## Struktur Folder

```
extracted/
├── docs/          # Dokumentasi Markdown
│   ├── tasks/     # Dokumentasi Task 1-3
│   ├── rounds/    # Dokumentasi ROUND1-10
│   └── ...        # Dokumentasi lainnya
├── source/        # TypeScript source files
├── raw/           # Raw extracted JavaScript & data
└── chunks/        # 1211 extracted chunk files (16 MB)
```

## docs/ - Dokumentasi Utama

| File | Deskripsi |
|------|-----------|
| `ROUNDS-1-100-SUMMARY.md` | Summary komprehensif rounds 1-100 |
| `CLAUDE-CODE-FEATURE-MAP.md` | Feature mapping (22 kategori) |
| `DEEP-RESEARCH-VERIFICATION.md` | Verifikasi fitur vs dokumentasi resmi |
| `SOURCE-GROUPS.md` | Pengelompokan source code |
| `ROUND-CHECK-PLAN.md` | Plan untuk round check batch 5 |
| `ROUND-INDEX.md` | Index tracking rounds |
| `TEN-ROUND-SCAN.md` | Batch 1 summary |
| `ROUNDS-11-20.md` | Batch 2 summary |
| `ROUNDS-21-40.md` | Batch 3 summary |
| `ROUNDS-41-100.md` | Batch 4 summary |
| `tasks/` | Dokumentasi Task 1-3 |
| `rounds/` | Dokumentasi ROUND1-10 |
| `FEATURES.md` | Ringkasan fitur utama |
| `FEATURES-v2.md` | Inventory fitur v2 |
| `DEEP-INVENTORY.md` | Env vars, API, internal systems |
| `DEEP-RESEARCH.md` | Deep research workflow |
| `TERMINAL-UI.md` | Terminal UI architecture |

## source/ - TypeScript Source Files

| File | Deskripsi |
|------|-----------|
| `deep-research-workflow.ts` | Deep research workflow + types |
| `ui-components.ts` | UI components + types |
| `ui-helpers.ts` | UI helpers + types |
| `polyfills.ts` | Polyfills + types |
| `url-polyfill.ts` | URL polyfills + types |

## raw/ - Raw Extracted Data

| File | Deskripsi |
|------|-----------|
| `functions.js` | 300 functions (raw) |
| `classes.js` | 300 classes (raw) |
| `deep-research-workflow.js` | Deep research workflow (raw) |
| `ink-nodes.js` | Ink node types |
| `ink-renderer.js` | Yoga layout engine |
| `extracted-constructs.json` | Metadata constructs |

## chunks/ - Extracted Chunk Files

1211 file `.js` dari section `.bun` binary. Total: 16 MB.

## Referensi

- Binary: Claude Code v2.1.337 (JIT) dari GitHub releases
- AOT comparison: Claude Code v2.1.339 dari GitHub releases
- Dokumentasi resmi: code.claude.com/docs
- Repo: https://github.com/val-alpha/cc-aot

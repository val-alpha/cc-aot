# Source Lab: Claude Code v2.1.337 Reconstruction

Folder ini berisi source code yang diekstrak dari binary Claude Code v2.1.337
(JIT-based, sebelum Anthropic switch ke AOT di v2.1.339).

## Latar Belakang

Claude Code v2.1.337 di-build dengan Bun JIT compilation (`bun build --compile`
tanpa AOT). Binary JIT mengandung source code JavaScript sebagai plaintext di
section `.bun`, yang bisa diekstrak menggunakan tool seperti cc2js atau
extraksi manual.

Dari v2.1.339, Anthropic switch ke AOT compilation, yang menghilangkan
JavaScript source dari binary (hanya machine code tersisa).

## Metodologi Ekstraksi

1. Download Claude Code v2.1.337 dari GitHub releases
2. Extract section `.bun` menggunakan `objcopy`
3. Parse module graph: 4486 modules ditemukan, 4229 unique chunks
4. Ekstrak function dan class definitions menggunakan pattern matching
5. Rekonstruksi ke TypeScript dengan type annotations

## Struktur Folder

```
source-lab/
├── extracted/
│   ├── ui-helpers.ts          # Helper functions untuk UI components
│   ├── ui-components.ts       # Button, Input, Select, Progress, Svg components
│   ├── polyfills.ts           # Error handling & Proxy polyfills
│   ├── url-polyfill.ts        # URL, atob/btoa, structuredClone polyfills
│   ├── build/                 # Folder structure dari module paths
│   ├── dist-cjs/              # Distribution folders
│   ├── src/                   # Source folders
│   └── chunks/                # Raw chunk data
├── functions.js               # 300 functions diekstrak (raw)
├── classes.js                 # 300 classes diekstrak (raw)
└── extracted-constructs.json  # Metadata semua constructs
```

## Temuan Utama

### Function yang Diekstrak (sample)

| Function | Deskripsi |
|----------|-----------|
| `hoverOf` | Validasi hover style props pada JSX elements |
| `autoFocusOf` | Validasi autoFocus prop |
| `Fragment` | React Fragment untuk Ink CLI |
| `buttonText` | Extract text dari button children |
| `strayInButton` | Validasi children button |
| `button` | Button component |
| `input` | Input component |
| `select` | Select/dropdown component |
| `progress` | Progress bar component |
| `svg` | SVG image component |
| `capErr` | Error capture polyfill |
| `isCap` | Check captured error |
| `isStackEnd` | Stack trace filtering |
| `standInTrap` | Proxy trap stand-in |

### Class yang Diekstrak (sample)

| Class | Deskripsi |
|-------|-----------|
| `StandInProxy` | Proxy polyfill stand-in |
| `URLPolyfill` | URL parsing polyfill |
| `AbortSignal` | AbortSignal polyfill |

### Folder Structure yang Terdeteksi

Dari module paths, 165 unique folders terdeteksi:

- `build/cjs/src/`, `build/esm/src/` - Build outputs
- `dist-cjs/submodules/{signin,sso-oidc,sts}/` - Auth submodules
- `src/plugins/functionHooks/hooks-worker/` - Plugin system
- `scripts/validation/` - Validation scripts

## Keterbatasan

1. **Chunk-based, bukan file-based**: Modules di-bundle menjadi chunks,
   bukan 1:1 dengan file original. File boundaries tidak preservasi.

2. **Type information hilang**: Original TypeScript types tidak tersimpan.
   Type annotations di file `.ts` ini adalah inferensi/rekonstruksi.

3. **Build artifacts**: Beberapa paths adalah build output (`build/`, `dist-`),
   bukan source original.

4. **Partial extraction**: Ekstraksi manual terbatas pada pattern matching.
   cc2js dapat extract lebih complete tapi re-bundling stopped di sandbox.

## Referensi

- Evidence: `docs/evidence-register.md` (EV-017 hingga EV-020)
- Verification: `docs/verification-log.md` (VV-018 hingga VV-022)
- Final Report: `docs/final-report.md`
- cc2js: https://github.com/cc-friend/cc2js

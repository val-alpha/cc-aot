# Source Lab: Claude Code v2.1.337 Reconstruction

This folder contains source code extracted from the Claude Code v2.1.337
binary (JIT-based, before Anthropic switched to AOT in v2.1.339).

## Background

Claude Code v2.1.337 was built with Bun JIT compilation (`bun build --compile`
without AOT). The JIT binary contains JavaScript source code as plaintext in
the `.bun` section, which can be extracted using tools like cc2js or
manual extraction.

From v2.1.339, Anthropic switched to AOT compilation, which removes
JavaScript source from the binary (only machine code remains).

## Extraction Methodology

1. Download Claude Code v2.1.337 from GitHub releases
2. Extract `.bun` section using `objcopy`
3. Parse module graph: 4486 modules found, 4229 unique chunks
4. Extract function and class definitions using pattern matching
5. Reconstruct to TypeScript with type annotations

## Folder Structure

```
source-lab/
├── extracted/
│   ├── ui-helpers.ts          # Helper functions for UI components
│   ├── ui-components.ts       # Button, Input, Select, Progress, Svg components
│   ├── polyfills.ts           # Error handling & Proxy polyfills
│   ├── url-polyfill.ts        # URL, atob/btoa, structuredClone polyfills
│   ├── build/                 # Folder structure from module paths
│   ├── dist-cjs/              # Distribution folders
│   ├── src/                   # Source folders
│   └── chunks/                # Raw chunk data
├── functions.js               # 300 extracted functions (raw)
├── classes.js                 # 300 extracted classes (raw)
└── extracted-constructs.json  # Metadata of all constructs
```

## Key Findings

### Extracted Functions (sample)

| Function | Description |
|----------|-------------|
| `hoverOf` | Validates hover style props on JSX elements |
| `autoFocusOf` | Validates autoFocus prop |
| `Fragment` | React Fragment for Ink CLI |
| `buttonText` | Extracts text from button children |
| `strayInButton` | Validates button children |
| `button` | Button component |
| `input` | Input component |
| `select` | Select/dropdown component |
| `progress` | Progress bar component |
| `svg` | SVG image component |
| `capErr` | Error capture polyfill |
| `isCap` | Check captured error |
| `isStackEnd` | Stack trace filtering |
| `standInTrap` | Proxy trap stand-in |

### Extracted Classes (sample)

| Class | Description |
|-------|-------------|
| `StandInProxy` | Proxy polyfill stand-in |
| `URLPolyfill` | URL parsing polyfill |
| `AbortSignal` | AbortSignal polyfill |

### Detected Folder Structure

From module paths, 165 unique folders detected:

- `build/cjs/src/`, `build/esm/src/` - Build outputs
- `dist-cjs/submodules/{signin,sso-oidc,sts}/` - Auth submodules
- `src/plugins/functionHooks/hooks-worker/` - Plugin system
- `scripts/validation/` - Validation scripts

## Limitations

1. **Chunk-based, not file-based**: Modules are bundled into chunks,
   not 1:1 with original files. File boundaries are not preserved.

2. **Type information lost**: Original TypeScript types are not stored.
   Type annotations in these `.ts` files are inference/reconstruction.

3. **Build artifacts**: Some paths are build outputs (`build/`, `dist-`),
   not original source.

4. **Partial extraction**: Manual extraction limited to pattern matching.
   cc2js can extract more completely but re-bundling stopped in sandbox.

## References

- Evidence: `docs/evidence-register.md` (EV-017 through EV-020)
- Verification: `docs/verification-log.md` (VV-018 through VV-022)
- Final Report: `docs/final-report.md`
- cc2js: https://github.com/cc-friend/cc2js

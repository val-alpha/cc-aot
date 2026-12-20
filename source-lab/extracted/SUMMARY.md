# Extraction Summary

## Statistics

- Total .bun section size: 255,480,633 bytes (255 MB)
- Unique chunks found: 4,229
- Modules parsed by cc2js: 4,486
- Functions extracted: 300 (sample, limited)
- Classes extracted: 300 (sample, limited)
- Unique folders detected: 165

## Extracted Constructs by Category

### UI Components (Ink/Claude Code TUI)
- Fragment, Button, Input, Select, Progress, Svg
- hoverOf, autoFocusOf, buttonText, strayInButton

### Polyfills
- capErr, isCap, isStackEnd, lost (error handling)
- standInTrap, StandInProxy (Proxy polyfill)
- URLPolyfill, atob, btoa, structuredClone

### Raw Data
- functions.js: 300 functions with offsets
- classes.js: 300 classes with offsets
- extracted-constructs.json: Full metadata

## Folder Structure Reconstructed

From module paths, the original project had:
- build/ (cjs, esm outputs)
- dist-cjs/submodules/ (signin, sso-oidc, sts)
- dist-es/
- src/plugins/functionHooks/hooks-worker/
- scripts/validation/
- node_modules/ (various packages)

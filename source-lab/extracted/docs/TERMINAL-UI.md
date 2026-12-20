# Terminal UI Engine -- Ink Framework

Arsitektur UI terminal Claude Code v2.1.337 yang diekstrak dari binary JIT.

## Framework: Ink + Yoga Layout

Claude Code menggunakan **Ink** (React for CLI) dengan **Yoga Layout** engine
(Facebook's layout engine untuk React Native).

## Komponen yang Ditemukan

### 1. Layout Engine (Yoga)

File: `ink-renderer.js`

Style setters yang diekstrak:
- `setMargin`, `setMarginPercent`, `setMarginAuto`
- `setPadding`, `setPaddingPercent`
- `setBorder`
- `setGap`, `setGapPercent`
- `setAlignSelf`, `setAlignContent`, `setJustifyContent`
- `setPosition`, `setPositionPercent`, `setPositionAuto`
- `setOverflow`, `setDisplay`
- `calculateLayout`, `calculateYogaLayout`

### 2. Custom Node Types

File: `ink-nodes.js`

Node types Ink:
- `ink-text` -- Text node dengan styling
- `ink-raw-ansi` -- Raw ANSI escape sequences
- `ink-virtual-text` -- Virtual/invisible text
- `ink-link` -- Clickable links (terminal hyperlink)

### 3. Input Handling

- `handleSetRawMode` -- Raw mode untuk keypress
- `processInput` -- Input processing
- `handleReadable` -- Stream readable handler
- `handleSuspend` / `handleSuspend` -- Suspend/resume
- `writeBeforeExit` -- Cleanup sebelum exit

### 4. Terminal Detection

Detected terminal emulators:
```
alacritty | cursor | foot | ghostty | iterm | kitty | vscode | wezterm
```

### 5. Scroll Management

- `scrollTop`, `pendingScrollDelta`
- `scrollClampMin`, `scrollClampMax`
- `scrollHeight`, `scrollViewportHeight`, `scrollViewportTop`
- `stickyScroll`, `scrollAnchor`
- `scrolledOutRows`, `softWrap`

### 6. Style System

- `textStyles` -- Text styling
- `stylePool` -- Style combination pool (max unique styles)
- `inverseCache`, `underlineCache` -- Style caches
- `selectionBgCode` -- Selection background
- `emptyStyleId` -- Default style

### 7. Screen Reader Support

- `prevScreenReaderLines`, `prevScreenReaderPark`
- `srRowsBelowLastRow`, `srStartupQuietTimer`
- `srAnnouncementHoldTimer`, `srHeldAnnouncements`
- Screen reader announcement queuing

### 8. Rendering Pipeline

- `createScreen` -- Screen buffer creation
- `cells64` -- 64-cell frame buffer
- `width`, `height` -- Terminal dimensions
- `cellsPerFrame` -- Performance metric
- `fullScreen` -- Full screen rendering mode
- `paintCache` -- Paint caching
- `firstFrame` -- Initial frame flag

### 9. Float/Overlay System

- `floatHost`, `floatAt`, `floatUnder`
- Overlay/floating element support

### 10. Damage Tracking

- `markDirty` -- Mark node as needing repaint
- `layoutStale`, `layoutRun` -- Layout invalidation
- `changedSinceLastFrame` -- Frame diff detection
- `paintsPastRect`, `childrenOverlap` -- Overflow detection

## UI Components (dari extraction sebelumnya)

File: `ui-components.ts`, `ui-helpers.ts`

React/Ink components:
- `Fragment` -- Column flex container
- `Button` -- Clickable button dengan hotkey
- `Input` -- Text input dengan key addressing
- `Select` -- Dropdown/choice selection
- `Progress` -- Progress bar (leaf component)
- `Svg` -- SVG image rendering
- `hoverOf`, `autoFocusOf` -- Prop validators

## Arsitektur Rendering

```
React Components (Button, Input, etc.)
        ↓
Ink reconciler → Yoga layout tree
        ↓
Yoga calculateLayout() → Computed layout
        ↓
Ink renderer → ANSI escape sequences
        ↓
Terminal stdout
```

## Referensi File

| File | Deskripsi |
|------|-----------|
| `ink-renderer.js` | Yoga layout style setters (minified) |
| `ink-nodes.js` | Ink node types dan input handling |
| `ui-components.ts` | UI components dengan TypeScript types |
| `ui-helpers.ts` | UI helper functions |

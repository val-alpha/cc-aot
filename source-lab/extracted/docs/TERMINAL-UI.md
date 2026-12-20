# Terminal UI Engine: Ink Framework

Terminal UI architecture of Claude Code v2.1.337 extracted from JIT binary.

## Framework: Ink + Yoga Layout

Claude Code uses **Ink** (React for CLI) with **Yoga Layout** engine
(Facebook's layout engine for React Native).

## Components Found

### 1. Layout Engine (Yoga)

File: `ink-renderer.js`

Extracted style setters:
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

Ink node types:
- `ink-text` -- Text node with styling
- `ink-raw-ansi` -- Raw ANSI escape sequences
- `ink-virtual-text` -- Virtual/invisible text
- `ink-link` -- Clickable links (terminal hyperlink)

### 3. Input Handling

- `handleSetRawMode` -- Raw mode for keypress
- `processInput` -- Input processing
- `handleReadable` -- Stream readable handler
- `handleSuspend` / `handleSuspend` -- Suspend/resume
- `writeBeforeExit` -- Cleanup before exit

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

## UI Components (from previous extraction)

Files: `ui-components.ts`, `ui-helpers.ts`

React/Ink components:
- `Fragment` -- Column flex container
- `Button` -- Clickable button with hotkey
- `Input` -- Text input with key addressing
- `Select` -- Dropdown/choice selection
- `Progress` -- Progress bar (leaf component)
- `Svg` -- SVG image rendering
- `hoverOf`, `autoFocusOf` -- Prop validators

## Rendering Architecture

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

## File References

| File | Description |
|------|-------------|
| `ink-renderer.js` | Yoga layout style setters (minified) |
| `ink-nodes.js` | Ink node types and input handling |
| `source/ink-renderer.ts` | Yoga layout engine with TypeScript types |
| `ui-components.ts` | UI components with TypeScript types |
| `ui-helpers.ts` | UI helper functions |

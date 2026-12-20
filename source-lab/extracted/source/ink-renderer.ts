/**
 * Claude Code Ink Renderer (Terminal UI)
 * Reconstructed from Claude Code v2.1.337 JIT binary analysis
 *
 * Source: raw/ink-renderer.js, raw/ink-nodes.js
 * Evidence: Yoga layout engine, custom nodes (ink-text, ink-raw-ansi, ink-link)
 *
 * Original: minified JavaScript Yoga layout engine
 * Reconstructed: TypeScript with inferred type annotations
 *
 * Note: Yoga layout engine is a Facebook/Meta flexbox layout library
 * for React Native, adapted for terminal UIs via Ink.
 */

// ============================================================================
// Yoga Layout Types
// ============================================================================

export type FlexDirection = 'row' | 'column' | 'row-reverse' | 'column-reverse';
export type JustifyContent = 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly';
export type AlignItems = 'flex-start' | 'flex-end' | 'center' | 'stretch' | 'baseline';
export type PositionType = 'relative' | 'absolute';
export type Display = 'flex' | 'none';
export type Overflow = 'visible' | 'hidden' | 'scroll';
export type FlexWrap = 'nowrap' | 'wrap' | 'wrap-reverse';

export type EdgeValue = number | 'auto' | `${number}%`;

export type YogaStyle = {
  width?: EdgeValue;
  height?: EdgeValue;
  minWidth?: EdgeValue;
  maxWidth?: EdgeValue;
  minHeight?: EdgeValue;
  maxHeight?: EdgeValue;
  flexDirection?: FlexDirection;
  justifyContent?: JustifyContent;
  alignItems?: AlignItems;
  alignSelf?: AlignItems | 'auto';
  alignContent?: AlignItems;
  positionType?: PositionType;
  position?: { top?: EdgeValue; right?: EdgeValue; bottom?: EdgeValue; left?: EdgeValue };
  margin?: EdgeValue | { top?: EdgeValue; right?: EdgeValue; bottom?: EdgeValue; left?: EdgeValue };
  padding?: EdgeValue | { top?: EdgeValue; right?: EdgeValue; bottom?: EdgeValue; left?: EdgeValue };
  border?: EdgeValue | { top?: EdgeValue; right?: EdgeValue; bottom?: EdgeValue; left?: EdgeValue };
  gap?: EdgeValue;
  flexGrow?: number;
  flexShrink?: number;
  flexBasis?: EdgeValue;
  flexWrap?: FlexWrap;
  display?: Display;
  overflow?: Overflow;
  aspectRatio?: number;
};

export type YogaLayout = {
  left: number;
  top: number;
  width: number;
  height: number;
  margin: [number, number, number, number];
  padding: [number, number, number, number];
  border: [number, number, number, number];
};

// ============================================================================
// Yoga Node
// ============================================================================

export type MeasureFunction = (
  width: number,
  widthMode: number,
  height: number,
  heightMode: number,
) => { width: number; height: number };

export class YogaNode {
  style: YogaStyle;
  layout: YogaLayout;
  children: YogaNode[] = [];
  measureFunc?: MeasureFunction;
  isDirty_: boolean = true;

  // Internal caches (from binary analysis)
  private _hasPosition: boolean = false;
  private _hasPadding: boolean = false;
  private _hasBorder: boolean = false;
  private _hasMargin: boolean = false;
  private _hasAutoMargin: boolean = false;
  private _readsOwnerWidth: boolean = false;
  private _readsOwnerHeight: boolean = false;

  constructor(style: YogaStyle = {}) {
    this.style = style;
    this.layout = {
      left: 0,
      top: 0,
      width: 0,
      height: 0,
      margin: [0, 0, 0, 0],
      padding: [0, 0, 0, 0],
      border: [0, 0, 0, 0],
    };
  }

  setWidth(value: EdgeValue): void {
    this.style.width = value;
    this.markDirty();
  }

  setHeight(value: EdgeValue): void {
    this.style.height = value;
    this.markDirty();
  }

  setFlexDirection(value: FlexDirection): void {
    this.style.flexDirection = value;
    this.markDirty();
  }

  setJustifyContent(value: JustifyContent): void {
    this.style.justifyContent = value;
    this.markDirty();
  }

  setAlignItems(value: AlignItems): void {
    this.style.alignItems = value;
    this.markDirty();
  }

  setAlignSelf(value: AlignItems | 'auto'): void {
    this.style.alignSelf = value;
    this.markDirty();
  }

  setPosition(type: PositionType): void {
    this.style.positionType = type;
    this._hasPosition = true;
    this.markDirty();
  }

  setMargin(edge: 'top' | 'right' | 'bottom' | 'left' | 'all', value: EdgeValue): void {
    if (edge === 'all') {
      this.style.margin = value;
    } else if (typeof this.style.margin === 'object') {
      this.style.margin[edge] = value;
    } else {
      this.style.margin = { top: 0, right: 0, bottom: 0, left: 0, [edge]: value };
    }
    this._hasMargin = true;
    if (value === 'auto') this._hasAutoMargin = true;
    this.markDirty();
  }

  setPadding(edge: 'top' | 'right' | 'bottom' | 'left' | 'all', value: EdgeValue): void {
    if (edge === 'all') {
      this.style.padding = value;
    } else if (typeof this.style.padding === 'object') {
      this.style.padding[edge] = value;
    } else {
      this.style.padding = { top: 0, right: 0, bottom: 0, left: 0, [edge]: value };
    }
    this._hasPadding = true;
    this.markDirty();
  }

  setBorder(edge: 'top' | 'right' | 'bottom' | 'left' | 'all', value: EdgeValue): void {
    if (edge === 'all') {
      this.style.border = value;
    } else if (typeof this.style.border === 'object') {
      this.style.border[edge] = value;
    } else {
      this.style.border = { top: 0, right: 0, bottom: 0, left: 0, [edge]: value };
    }
    this._hasBorder = true;
    this.markDirty();
  }

  setGap(value: EdgeValue): void {
    this.style.gap = value;
    this.markDirty();
  }

  setDisplay(value: Display): void {
    this.style.display = value;
    this.markDirty();
  }

  addChild(child: YogaNode): void {
    this.children.push(child);
    this.markDirty();
  }

  removeChild(child: YogaNode): void {
    const index = this.children.indexOf(child);
    if (index >= 0) {
      this.children.splice(index, 1);
      this.markDirty();
    }
  }

  setMeasureFunc(func: MeasureFunction): void {
    this.measureFunc = func;
    this.markDirty();
  }

  markDirty(): void {
    this.isDirty_ = true;
  }

  calculateLayout(width?: number, height?: number): void {
    // Simplified layout calculation
    // Full Yoga algorithm involves complex flexbox logic
    // See raw/ink-renderer.js for original minified implementation
    const w = width ?? this.layout.width;
    const h = height ?? this.layout.height;
    this.layout.width = w;
    this.layout.height = h;
    this.isDirty_ = false;
  }
}

// ============================================================================
// Ink Custom Nodes
// ============================================================================

/**
 * Custom node types used by Ink for terminal rendering.
 * Discovered in binary: ink-text, ink-raw-ansi, ink-link, ink-virtual-text
 */
export type InkNodeType =
  | 'ink-text'
  | 'ink-raw-ansi'
  | 'ink-link'
  | 'ink-virtual-text'
  | 'View'
  | 'Text';

export type InkNode = {
  type: InkNodeType;
  props: Record<string, unknown>;
  children: InkNode[];
  yogaNode?: YogaNode;
};

/**
 * Creates an Ink node with associated Yoga layout node.
 */
export function createInkNode(
  type: InkNodeType,
  props: Record<string, unknown> = {},
  children: InkNode[] = [],
): InkNode {
  const yogaNode = new YogaNode();
  return { type, props, children, yogaNode };
}

// ============================================================================
// Terminal Detection
// ============================================================================

/**
 * Terminal emulators detected in binary (Round 90).
 */
export const TERMINAL_EMULATORS = [
  'alacritty',
  'cursor',
  'foot',
  'ghostty',
  'iterm',
  'kitty',
  'vscode',
  'wezterm',
] as const;

export type TerminalEmulator = (typeof TERMINAL_EMULATORS)[number];

/**
 * Detects terminal emulator from environment.
 */
export function detectTerminal(): TerminalEmulator | 'unknown' {
  const term = process.env.TERM_PROGRAM?.toLowerCase() ?? '';
  const colorTerm = process.env.COLORTERM?.toLowerCase() ?? '';

  for (const emulator of TERMINAL_EMULATORS) {
    if (term.includes(emulator) || colorTerm.includes(emulator)) {
      return emulator;
    }
  }
  return 'unknown';
}

// ============================================================================
// ANSI Escape Codes
// ============================================================================

/**
 * ANSI escape code references found in binary: 72 references of \x1b
 */
export const ANSI_ESCAPES = {
  RESET: '\x1b[0m',
  BOLD: '\x1b[1m',
  DIM: '\x1b[2m',
  UNDERLINE: '\x1b[4m',
  RED: '\x1b[31m',
  GREEN: '\x1b[32m',
  YELLOW: '\x1b[33m',
  BLUE: '\x1b[34m',
  MAGENTA: '\x1b[35m',
  CYAN: '\x1b[36m',
  WHITE: '\x1b[37m',
  BG_RED: '\x1b[41m',
  BG_GREEN: '\x1b[42m',
  BG_YELLOW: '\x1b[43m',
  BG_BLUE: '\x1b[44m',
  CLEAR_SCREEN: '\x1b[2J',
  CLEAR_LINE: '\x1b[2K',
  CURSOR_UP: (n: number) => `\x1b[${n}A`,
  CURSOR_DOWN: (n: number) => `\x1b[${n}B`,
  CURSOR_RIGHT: (n: number) => `\x1b[${n}C`,
  CURSOR_LEFT: (n: number) => `\x1b[${n}D`,
} as const;

// ============================================================================
// Box Drawing Characters
// ============================================================================

/**
 * Unicode box drawing characters used for terminal UI borders.
 */
export const BOX_DRAWING = {
  horizontal: '─',
  vertical: '│',
  topLeft: '┌',
  topRight: '┐',
  bottomLeft: '└',
  bottomRight: '┘',
  teeDown: '┬',
  teeUp: '┴',
  teeRight: '├',
  teeLeft: '┤',
  cross: '┼',
  doubleHorizontal: '═',
  doubleVertical: '║',
  doubleTopLeft: '╔',
  doubleTopRight: '╗',
  doubleBottomLeft: '╚',
  doubleBottomRight: '╝',
} as const;

/**
 * Extracted from Claude Code v2.1.337 JIT binary
 * Source: UI component functions from .bun section
 *
 * These are Ink (React for CLI) UI components extracted from the binary.
 * Original was likely TypeScript/TSX; types below are inferred.
 */

import { hoverOf, autoFocusOf } from './ui-helpers';

// --- Button Component ---

export type ButtonVariant = 'primary' | 'secondary' | 'danger';
export type ButtonRole = 'button' | 'link';

interface ButtonProps {
  onPress?: () => void;
  hotkey?: string;
  action?: string;
  plain?: boolean;
  dimColor?: boolean;
  variant?: ButtonVariant;
  role?: ButtonRole;
  label?: string;
}

interface ButtonElement {
  type: 'Button';
  props: ButtonProps;
  children: unknown[];
}

/**
 * Extracts button text from children, handling nested elements.
 */
export function buttonText(children: unknown[], isCard: boolean): string {
  const parts = children.map((child) => {
    if (typeof child === 'string') return child;
    const c = child as { props?: { display?: string; alt?: string }; children?: unknown[]; type?: string };
    if (c?.props?.display === 'none') return '';
    if (Array.isArray(c?.children)) return buttonText(c.children, !isRun(child));
    if (isRun(child)) return '';
    return String(c?.props?.alt ?? '');
  });
  return parts.join('');
}

/** Check if element is a "run" type (executable). */
function isRun(child: unknown): boolean {
  const c = child as { type?: string };
  return c?.type === 'engine' || c?.type === 'Run';
}

/**
 * Validates button children don't contain stray elements.
 */
export function strayInButton(children: unknown[]): string | null {
  for (const child of children) {
    if (typeof child === 'string') continue;
    const c = child as { type?: string };
    const type = c?.type;
    if (typeof type !== 'string') return 'a child that is no element';
    if (type === 'engine') return 'an engine node';
    if (!['Text', 'Box', 'Image', 'Svg'].includes(type)) {
      return `an invalid element type: ${type}`;
    }
  }
  return null;
}

/**
 * Button component for Ink CLI.
 * Renders a clickable button with optional hotkey and variant styling.
 */
export function button(props: ButtonProps, children: unknown[]): ButtonElement {
  const {
    onPress, hotkey, action, plain, dimColor, variant, role,
  } = props ?? {};

  const hover = hoverOf('Button', props);
  const isChildTheLabel =
    props?.label === undefined &&
    children.length === 1 &&
    typeof children[0] === 'string';

  // Validate children
  const stray = strayInButton(children);
  if (stray) {
    throw new Error(`Button contains ${stray}`);
  }

  return {
    type: 'Button',
    props: { onPress, hotkey, action, plain, dimColor, variant, role },
    children,
  };
}

// --- Input Component ---

export interface InputProps {
  key: string;
  label?: string;
  placeholder?: string;
  value?: string;
  submitLabel?: string;
  rows?: number;
  onInput?: (value: string) => void;
  onSubmit?: (value: string) => void;
}

interface InputElement {
  type: 'Input';
  props: InputProps;
  children: unknown[];
}

/**
 * Input component for text entry in CLI.
 * Requires a unique key for addressing in the UI tree.
 */
export function input(props: InputProps, children: unknown[]): InputElement {
  const {
    key, label, placeholder, value, submitLabel, rows, onInput, onSubmit,
  } = props ?? {};

  if (typeof key !== 'string' || key === '') {
    throw new Error(
      'JSX element <Input> needs a key: its address, what element carries at ui.input',
    );
  }

  return {
    type: 'Input',
    props: { key, label, placeholder, value, submitLabel, rows, onInput, onSubmit },
    children,
  };
}

// --- Select Component ---

export interface SelectOption {
  label: string;
  value: string;
}

export interface SelectProps {
  key: string;
  label?: string;
  options: SelectOption[];
  value?: string;
  onSelect?: (value: string) => void;
}

interface SelectElement {
  type: 'Select';
  props: SelectProps;
  children: unknown[];
}

/**
 * Select component for dropdown/choice selection in CLI.
 */
export function select(props: SelectProps, children: unknown[]): SelectElement {
  const { key, label, options, value, onSelect } = props ?? {};

  if (typeof key !== 'string' || key === '') {
    throw new Error(
      'JSX element <Select> needs a key: its address, what element carries at ui.select',
    );
  }
  if (typeof onSelect !== 'function') {
    throw new Error('JSX element <Select> needs onSelect callback');
  }

  return {
    type: 'Select',
    props: { key, label, options, value, onSelect },
    children,
  };
}

// --- Progress Component ---

export interface ProgressProps {
  label: string;
  value: number;
  max: number;
  valueText?: string;
  color?: string;
}

interface ProgressElement {
  type: 'Progress';
  props: ProgressProps;
  children: unknown[];
}

/**
 * Progress bar component for CLI.
 * Leaf component: takes no children.
 */
export function progress(props: ProgressProps, children: unknown[]): ProgressElement {
  const { label, value, max, valueText, color } = props ?? {};

  if (typeof label !== 'string') {
    throw new Error('JSX element <Progress> needs label, a string (what is being done)');
  }
  if (children.length > 0) {
    throw new Error('JSX element <Progress> is a leaf: it takes no children');
  }

  return {
    type: 'Progress',
    props: { label, value, max, valueText, color },
    children: [],
  };
}

// --- Svg Component ---

export interface SvgProps {
  source: string;
  alt: string;
  width?: number;
  height?: number;
  isInteractive?: boolean;
}

interface SvgElement {
  type: 'Svg';
  props: SvgProps;
  children: unknown[];
}

/**
 * SVG image component for CLI rendering.
 */
export function svg(props: SvgProps, children: unknown[]): SvgElement {
  const { source, alt, width, height, isInteractive } = props ?? {};

  if (typeof source !== 'string' || typeof alt !== 'string') {
    throw new Error(
      'JSX element <Svg> needs source (the SVG markup) and alt, both strings',
    );
  }

  return {
    type: 'Svg',
    props: { source, alt, width, height, isInteractive },
    children,
  };
}

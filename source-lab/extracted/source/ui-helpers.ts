/**
 * Extracted from Claude Code v2.1.337 JIT binary
 * Source: .bun section (chunk-mj17r7bz.js)
 *
 * These are UI component helper functions extracted from the binary.
 * Original was likely TypeScript; types below are inferred/reconstructed.
 */

// --- Hover style props helper ---

interface HoverStyleProps {
  hover?: Record<string, unknown>;
}

/**
 * Extracts hover style props from JSX element props.
 * Validates that hover is a plain object (not array).
 */
export function hoverOf(tag: string, props: HoverStyleProps): Record<string, unknown> | undefined {
  const hover = props?.hover;
  if (hover === undefined || hover === null) return undefined;
  if (typeof hover !== 'object' || Array.isArray(hover)) {
    throw new Error(
      `JSX element <${tag}> hover is an object of style props ` +
        `({ borderColor: "cyan" }), applied incorrectly`,
    );
  }
  return hover;
}

// --- AutoFocus helper ---

interface AutoFocusProps {
  autoFocus?: boolean;
}

/**
 * Validates autoFocus prop on JSX elements.
 * autoFocus must be explicitly set to true.
 */
export function autoFocusOf(tag: string, key: string, props: AutoFocusProps): boolean | undefined {
  const autoFocus = props?.autoFocus;
  if (autoFocus !== undefined && autoFocus !== true) {
    throw new Error(
      `JSX element <${tag} key="${key}"> autoFocus is true or absent`,
    );
  }
  return autoFocus;
}

// --- Fragment component ---

interface FragmentProps {
  children?: unknown[];
}

interface FragmentElement {
  type: 'Box';
  props: { flexDirection: 'column' };
  children: unknown[];
}

/**
 * React Fragment equivalent for Ink (CLI UI library).
 * Renders children in a column flex container.
 */
export function Fragment(props: FragmentProps): FragmentElement {
  return {
    type: 'Box',
    props: { flexDirection: 'column' },
    children: props.children ?? [],
  };
}

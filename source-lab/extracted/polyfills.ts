/**
 * Extracted from Claude Code v2.1.337 JIT binary
 * Source: Polyfill functions from .bun section (core-js style polyfills)
 *
 * These are error handling and stack trace polyfills.
 * Original source: likely @esbuild or core-js polyfill library.
 */

// --- Error Capture Polyfill ---

// WeakSet to track captured errors
const _capSet: WeakSet<Error> = new WeakSet();

// Error constructor reference
const _Error: ErrorConstructor = Error;

/**
 * Creates a new error and marks it as "captured".
 * Used for stack trace manipulation in error polyfills.
 */
export function capErr(msg: string): Error {
  const e = new _Error(msg);
  _capSet.add(e);
  return e;
}

/**
 * Checks if an error was previously captured by capErr.
 */
export function isCap(e: unknown): boolean {
  try {
    return _capSet.has(e as Error);
  } catch {
    return false;
  }
}

// Error descriptor helper
const _isError: ((e: unknown) => boolean) | null = (e) => e instanceof Error;

/**
 * Gets the message descriptor from an error.
 */
function _ownDescriptor(e: Error, key: string): PropertyDescriptor | undefined {
  return Object.getOwnPropertyDescriptor(e, key);
}

/**
 * Checks if error stack ends with specific markers.
 * Used for stack trace filtering in polyfills.
 */
export function isStackEnd(e: unknown): boolean {
  if (_isError === null || !_isError(e)) return false;
  const said = _ownDescriptor(e as Error, 'message');
  return (
    said !== undefined &&
    (said.value === '   |  ' || said.value === '   k  ] ) ')
  );
}

/**
 * Rethrows captured errors or stack-end errors.
 */
export function lost(e: unknown): never {
  if (isCap(e)) throw e;
  if (isStackEnd(e)) throw capErr('stack trace lost');
  throw e;
}

// --- Proxy Polyfill ---

// Proxy trap handler type
type ProxyTrap = (...args: unknown[]) => unknown;

// Stand-in for proxy traps
const plain = (fn: ProxyTrap): ProxyTrap => fn;
const apply = (fn: ProxyTrap, _this: unknown, args: unknown[]): unknown =>
  fn(...args);

let trap: ProxyTrap;
let handler: Record<string, ProxyTrap>;

/**
 * Stand-in trap function for Proxy polyfill.
 * Wraps the actual trap handler.
 */
export function standInTrap(...a: unknown[]): unknown {
  return plain(apply(trap, handler, a));
}

// Proxy construction helpers
const weigh = (target: object, weight: number): number => weight;
const keep = <T>(made: T, _weight: number): T => made;
const construct = (ctor: new (...args: unknown[]) => object, args: unknown[]): object =>
  new ctor(...args);
const everyTrap = (h: Record<string, ProxyTrap>): Record<string, ProxyTrap> => h;
const isObject = (v: unknown): boolean =>
  (typeof v === 'object' && v !== null) || typeof v === 'function';

const BuiltinProxy: new (target: object, handler: object) => object = Proxy;
const builtinBind = Function.prototype.bind;

/**
 * Proxy subclass used as stand-in during polyfill initialization.
 */
export class StandInProxy {
  constructor(target: object, handler: Record<string, ProxyTrap>) {
    const weight = weigh(target, 64);
    return keep(
      construct(BuiltinProxy, [target, everyTrap(handler)]),
      weight,
    ) as object;
  }

  static [Symbol.hasInstance](value: unknown): boolean {
    if (isObject(value)) {
      throw new TypeError(
        'instanceof called on an object with an invalid prototype property.',
      );
    }
    return false;
  }
}

// Initialize the global Proxy replacement
const proxy = builtinBind.call(StandInProxy) as typeof Proxy;
const hidden = (value: unknown): PropertyDescriptor => ({
  __proto__: null,
  value,
  writable: true,
  enumerable: false,
  configurable: true,
});

Object.defineProperty(proxy, 'name', { ...hidden(undefined), value: 'Proxy' });
Object.defineProperty(globalThis, 'Proxy', hidden(proxy));
Object.defineProperty(Function.prototype, 'bind', hidden(builtinBind));

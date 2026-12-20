/**
 * Claude Code Source Reconstruction Index
 * Byva Lab Studio - Reverse Engineering Lab
 *
 * This file exports all reconstructed TypeScript components
 * extracted from Claude Code v2.1.337 JIT binary.
 *
 * Total: 23 reconstructed component files
 */

// ============================================================================
// Core Application Components
// ============================================================================

export * from './workflows';
export * from './models';
export * from './tools';
export * from './sessions';
export * from './ultraplan';
export * from './coordinator';
export * from './side-question';

// ============================================================================
// Terminal UI Components
// ============================================================================

export * from './ink-renderer';
export * from './ui-components';
export * from './ui-helpers';

// ============================================================================
// System Components
// ============================================================================

export * from './errors';
export * from './auth';
export * from './cache';
export * from './plugins';
export * from './network';
export * from './memory';
export * from './context';
export * from './monitoring';
export * from './testing';
export * from './deployment';

// ============================================================================
// Polyfills & Utilities
// ============================================================================

export * from './polyfills';
export * from './url-polyfill';
export * from './deep-research-workflow';

// ============================================================================
// Version Info
// ============================================================================

export const RECONSTRUCTION_INFO = {
  source: 'Claude Code v2.1.337 JIT binary',
  lab: 'Byva Lab Studio',
  totalFiles: 23,
  categories: [
    'Core Application',
    'Terminal UI',
    'System',
    'Polyfills & Utilities',
  ],
  extractedAt: 'December 2026',
} as const;

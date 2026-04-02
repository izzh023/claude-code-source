// Global type definitions for Claude Code 2.1.88

// MACRO constants for Bun build macros
declare const MACRO: {
  BUNDLE: 'bun:bundle';
  ENV: 'bun:env';
  FS: 'bun:fs';
  VERSION: string;
};

// Bun namespace for runtime features
declare namespace Bun {
  function bundle(path: string): Promise<string>;
  function env(key: string): string | undefined;
  function which(command: string): string | null;
  namespace YAML {
    function parse(str: string): unknown;
    function stringify(obj: unknown): string;
  }
}

// Feature flags
declare function feature(name: string): boolean;

// @ant/* internal packages
declare module '@ant/claude-for-chrome-mcp' {
  export const tools: unknown[];
  export function connectToChrome(): Promise<boolean>;
  export function disconnectFromChrome(): Promise<void>;
  export function isConnected(): boolean;
}

// Additional internal types
interface WorktreeCreateResult {
  worktreePath: string;
  worktreeBranch: string;
  headCommit: string;
  existed?: boolean;
  baseBranch?: string;
}

interface WorktreeCreateResultWithBase extends WorktreeCreateResult {
  baseBranch: string;
}

interface BundleUploadResult {
  success: true;
  fileId: string;
  bundleSizeBytes: number;
  scope: unknown;
  hasWip: boolean;
  error?: string;
  failReason?: string;
}

interface BundleCreateResult {
  ok: true;
  size: number;
  scope: unknown;
  error?: string;
  failReason?: string;
}

interface UploadResult {
  path: string;
  fileId: string;
  size: number;
  success: true;
  error?: string;
}

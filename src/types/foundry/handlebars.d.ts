/**
 * Minimal Handlebars declarations.
 *
 * FoundryVTT exposes Handlebars as a global for template rendering. Systems
 * register custom helpers during the `init` hook.
 */

declare namespace Handlebars {
  /** The trailing `options` argument passed to block helpers. */
  interface HelperOptions {
    /** Renders the block body with the given context. */
    fn(context: unknown): string;
    /** Renders the `{{else}}` body with the given context. */
    inverse(context: unknown): string;
    /** Named `key=value` arguments passed to the helper. */
    hash: Record<string, unknown>;
    data?: Record<string, unknown>;
  }

  // Helpers can accept any positional arguments, so the delegate is typed loosely.
  type HelperDelegate = (...args: never[]) => unknown;

  function registerHelper(name: string, fn: HelperDelegate): void;
  function registerHelper(helpers: Record<string, HelperDelegate>): void;
  function unregisterHelper(name: string): void;
}

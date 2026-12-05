/**
 * `foundry.utils` helper functions.
 */

declare namespace foundry.utils {
  interface MergeObjectOptions {
    /** Add keys from `other` that don't exist in `original`. Default true. */
    insertKeys?: boolean;
    /** Add keys to inner objects that don't exist in `original`. Default true. */
    insertValues?: boolean;
    /** Replace existing values in `original` with values from `other`. Default true. */
    overwrite?: boolean;
    /** Merge inner objects recursively instead of replacing them. Default true. */
    recursive?: boolean;
    /** Modify `original` in place instead of returning a copy. Default true. */
    inplace?: boolean;
    /** Throw if a value in `other` has a different type than in `original`. Default false. */
    enforceTypes?: boolean;
    /** Treat `-=key` keys in `other` as deletions. Default false. */
    performDeletions?: boolean;
  }

  /** Recursively merges `other` into `original`. */
  function mergeObject<T extends object, U extends object>(
    original: T,
    other?: U,
    options?: MergeObjectOptions
  ): T & U;

  /** Reads a value from an object by dot-notation path, e.g. `"system.skills.general"`. */
  function getProperty(object: object, key: string): unknown;

  /** Writes a value to an object by dot-notation path. Returns whether the value changed. */
  function setProperty(object: object, key: string, value: unknown): boolean;

  /** Deep-copies a plain object, array, or primitive. */
  function deepClone<T>(original: T, options?: { strict?: boolean }): T;
}

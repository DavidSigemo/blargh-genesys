/**
 * The Foundry hook system, plus the `game`, `CONFIG`, and `Actors` globals.
 */

/** Registers and calls hook callbacks for Foundry lifecycle and render events. */
declare class Hooks {
  /** Registers a callback for every call of `hook`. Returns an id for `Hooks.off`. */
  static on<K extends string>(hook: K, fn: Hooks.CallbackFor<K>): number;

  /** Registers a callback for the next call of `hook` only. */
  static once<K extends string>(hook: K, fn: Hooks.CallbackFor<K>): number;

  /** Unregisters a callback by id or by function reference. */
  static off(hook: string, fn: number | ((...args: never[]) => unknown)): void;

  /** Calls every callback for `hook`. Stops early if a callback returns false. */
  static call(hook: string, ...args: unknown[]): boolean;

  /** Calls every callback for `hook`, ignoring return values. */
  static callAll(hook: string, ...args: unknown[]): true;
}

declare namespace Hooks {
  /**
   * Known hook signatures. Add to this interface with declaration merging to
   * type more hooks.
   */
  interface Callbacks {
    /** Runs once when Foundry starts initializing. Register data models, sheets, and helpers here. */
    init: () => void;
    /** Runs once after `init`, before the game data is ready. */
    setup: () => void;
    /** Runs once when the game is fully loaded. */
    ready: () => void;
    /** Runs each time a chat message renders. */
    renderChatMessage: (message: ChatMessage, html: JQuery, messageData: object) => void;
  }

  /** The callback type for `K`, or any callback for hooks not listed in `Callbacks`. */
  type CallbackFor<K extends string> = K extends keyof Callbacks
    ? Callbacks[K]
    : (...args: never[]) => unknown;
}

/** The `game` global. */
interface Game {
  /** The current user. Null until the game is ready. */
  user: User | null;
}

declare const game: Game;

/** The `CONFIG` global. */
interface CONFIG {
  Actor: {
    /** The class used for Actor documents. */
    documentClass: typeof Actor;
    /** Data models for each actor sub-type, keyed by type name. */
    dataModels: Record<string, typeof foundry.abstract.TypeDataModel>;
    /** Display labels for each actor sub-type, keyed by type name. */
    typeLabels: Record<string, string>;
  };
}

declare const CONFIG: CONFIG;

interface Window {
  game: Game;
  CONFIG: CONFIG;
}

/** The Actors world collection. Used here only to register actor sheets. */
declare class Actors {
  /** Registers a sheet class for one or more actor types. */
  static registerSheet(
    scope: string,
    sheetClass: Actors.SheetClass,
    options?: Actors.RegisterSheetOptions
  ): void;

  /** Removes a previously registered sheet class. */
  static unregisterSheet(
    scope: string,
    sheetClass: Actors.SheetClass,
    options?: { types?: string[] }
  ): void;
}

declare namespace Actors {
  type SheetClass = new (...args: never[]) => Application;

  interface RegisterSheetOptions {
    /** Actor types the sheet applies to. Defaults to all types. */
    types?: string[];
    /** Make this the default sheet for those types. */
    makeDefault?: boolean;
    /** The label shown in sheet configuration. */
    label?: string | (() => string);
    /** Whether the sheet can be chosen as default. */
    canBeDefault?: boolean;
    /** Whether users can choose this sheet. */
    canConfigure?: boolean;
  }
}

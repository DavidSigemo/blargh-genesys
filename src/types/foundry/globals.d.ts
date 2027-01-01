/**
 * The Foundry hook system, plus the `game` and `CONFIG` globals and the
 * `foundry.documents.collections` collections.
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
    /** Runs once when Foundry starts initializing. Register data models and sheets here. */
    init: () => void;
    /** Runs once after `init`, before the game data is ready. */
    setup: () => void;
    /** Runs once when the game is fully loaded. */
    ready: () => void;
    /** Runs each time a chat message renders. `html` is the message's element. */
    renderChatMessageHTML: (message: ChatMessage, html: HTMLElement, context: object) => void;
  }

  /** The callback type for `K`, or any callback for hooks not listed in `Callbacks`. */
  type CallbackFor<K extends string> = K extends keyof Callbacks
    ? Callbacks[K]
    : (...args: never[]) => unknown;
}

/** A Foundry Item document. */
declare class Item<
  TSystem extends Record<string, Career | Archetype> = Record<string, Career | Archetype>,
>
  extends foundry.abstract.Document
{
  id: string;
  name: string;
  type: string;
  system: TSystem;
  update(data: Record<string, Career | Archetype>): Promise<this>;
  toObject(keepId?: boolean): Record<string, Career | Archetype>;
}

/** A collection of embedded documents (e.g., items in an actor). */
declare class EmbeddedCollection<
  TDocument extends foundry.abstract.Document = foundry.abstract.Document,
> implements Iterable<TDocument> {
  // Accessors
  get contents(): TDocument[];
  get size(): number;

  // Methods
  find(predicate: (doc: TDocument) => boolean): TDocument | undefined;
  filter(callback: (doc: TDocument) => boolean): TDocument[];
  forEach(callback: (doc: TDocument) => void): void;
  get(key: string | number): TDocument | undefined;
  map<R>(callback: (doc: TDocument) => R): R[];
  reduce<R>(callback: (accumulator: R, doc: TDocument) => R, initial: R): R;
  some(predicate: (doc: TDocument) => boolean): boolean;
  toJSON(): Record<string, Career | Archetype>;
  getName(): string;

  // Iterator
  [Symbol.iterator](): Iterator<TDocument>;
}

/** A Foundry ChatMessage document. */
declare class ChatMessage {
  id: string;
  content: string;
  update(data: Record<string, unknown>): Promise<this>;
}

/** The `game` global. */
interface Game {
  /** The current user. Null until the game is ready. */
  user: User | null;
  system: {
    api: {
      DiceRoller: typeof DiceRoller;
    };
  };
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
  Item: {
    /** The class used for Item documents. */
    documentClass: typeof Item;
    /** Data models for each item sub-type, keyed by type name. */
    dataModels: Record<string, typeof foundry.abstract.TypeDataModel>;
    /** Display labels for each item sub-type, keyed by type name. */
    typeLabels: Record<string, string>;
  };
}

declare const CONFIG: CONFIG;

/** The `ui` global for notifications and UI interactions. */
interface UI {
  notifications?: {
    info(message: string): void;
    warn(message: string): void;
    error(message: string): void;
  };
}

declare const ui: UI;

/**
 * Resolves a UUID to a Document.
 */
declare function fromUuid(uuid: string): Promise<foundry.abstract.Document | null>;

interface Window {
  game: Game;
  CONFIG: CONFIG;
}

declare namespace foundry.documents.collections {
  /** The Actors world collection. Used here only to register actor sheets. */
  class Actors {
    /** Registers a sheet class for one or more actor types. */
    static registerSheet(
      scope: string,
      sheetClass: new (...args: never[]) => foundry.applications.api.ApplicationV2,
      options?: Actors.RegisterSheetOptions
    ): void;

    /** Removes a previously registered sheet class, such as a core v1 sheet. */
    static unregisterSheet(
      scope: string,
      sheetClass: abstract new (...args: never[]) => object,
      options?: { types?: string[] }
    ): void;
  }

  namespace Actors {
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

  /** The Items world collection. Used here only to register item sheets. */
  class Items {
    /** Registers a sheet class for one or more item types. */
    static registerSheet(
      scope: string,
      sheetClass: new (...args: never[]) => foundry.applications.api.ApplicationV2,
      options?: Items.RegisterSheetOptions
    ): void;

    /** Removes a previously registered sheet class. */
    static unregisterSheet(
      scope: string,
      sheetClass: abstract new (...args: never[]) => object,
      options?: { types?: string[] }
    ): void;
  }

  namespace Items {
    interface RegisterSheetOptions {
      /** Item types the sheet applies to. Defaults to all types. */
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
}

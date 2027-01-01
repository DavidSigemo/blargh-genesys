/**
 * Test doubles for the Foundry globals.
 *
 * Call `installFoundryMocks()` before importing any module that extends a
 * Foundry class, because those classes are read when the module is evaluated:
 *
 *   const mocks = installFoundryMocks();
 *   const { DiceRollerDialog } = await import("./dice-roller");
 *
 * The fake applications follow the ApplicationV2 render lifecycle closely
 * enough for React-based apps: `render()` builds a window with a
 * `.window-content` element on first render and calls `_prepareContext`,
 * `_renderHTML`, and `_replaceHTML` every time. `close()` removes the element
 * and calls `_onClose`.
 */
import { vi } from "vitest";

type Options = Record<string, unknown>;

export class FakeApplicationV2 {
  static DEFAULT_OPTIONS: Options = {};

  options: Options;
  position = { top: 100, left: 200, width: 500, height: 400, scale: 1, zIndex: 1 };
  element: HTMLElement | null = null;
  rendered = false;

  constructor(options: Options = {}) {
    const defaults = (this.constructor as typeof FakeApplicationV2).DEFAULT_OPTIONS;
    this.options = { ...defaults, ...options };
  }

  async render(_options?: unknown): Promise<this> {
    if (!this.element) {
      this.element = document.createElement("div");
      this.element.className = "application";
      const content = document.createElement("section");
      content.className = "window-content";
      this.element.append(content);
      document.body.append(this.element);
    }
    const context = await this._prepareContext({});
    const result = await this._renderHTML(context, {});
    this._replaceHTML(result, this.element.querySelector<HTMLElement>(".window-content")!, {});
    this.rendered = true;
    return this;
  }

  async close(_options?: unknown): Promise<this> {
    this.element?.remove();
    this.element = null;
    this.rendered = false;
    this._onClose({});
    return this;
  }

  protected async _prepareContext(_options: unknown): Promise<object> {
    return {};
  }

  protected async _renderHTML(_context: object, _options: unknown): Promise<unknown> {
    return null;
  }

  protected _replaceHTML(_result: unknown, _content: HTMLElement, _options: unknown): void {}

  protected _onClose(_options: unknown): void {}
}

export class FakeDocumentSheetV2 extends FakeApplicationV2 {
  document: unknown;

  constructor({ document, ...options }: Options & { document: unknown }) {
    super(options);
    this.document = document;
  }
}

export class FakeActorSheetV2 extends FakeDocumentSheetV2 {
  get actor(): unknown {
    return this.document;
  }
}

export class FakeItemSheetV2 extends FakeDocumentSheetV2 {
  get item(): unknown {
    return this.document;
  }
}

/** Records every FilePicker the code under test opens. */
export class FakeFilePicker {
  static instances: FakeFilePicker[] = [];

  static get implementation(): typeof FakeFilePicker {
    return FakeFilePicker;
  }

  browse = vi.fn(async () => undefined);

  constructor(public config: Record<string, any>) {
    FakeFilePicker.instances.push(this);
  }
}

/** An Actor stand-in with the static methods the sheet calls. */
export class FakeActor {
  static getDefaultArtwork(_source: object) {
    return {
      img: "icons/svg/mystery-man.svg",
      texture: { src: "icons/svg/mystery-man.svg" },
      system: { biography: { illustration: "icons/svg/mystery-man.svg" } },
    };
  }

  update = vi.fn(async () => this);

  constructor(
    public name: string,
    public system: Record<string, any>,
    public _source: Record<string, any> = { system }
  ) {}
}

class FakeDataField {
  constructor(public options: Options = {}) {}
}

class FakeSchemaField extends FakeDataField {
  constructor(
    public fields: Record<string, FakeDataField>,
    options?: Options
  ) {
    super(options);
  }
}

class FakeArrayField extends FakeDataField {
  constructor(
    public element: FakeDataField,
    options?: Options
  ) {
    super(options);
  }
}

function getProperty(object: object, key: string): unknown {
  return key
    .split(".")
    .reduce<unknown>(
      (value, part) => (value as Record<string, unknown> | undefined)?.[part],
      object
    );
}

/** Stubs the Foundry globals and returns the spies for assertions. */
export function installFoundryMocks() {
  const hooks = {
    on: new Map<string, (...args: any[]) => unknown>(),
    once: new Map<string, (...args: any[]) => unknown>(),
  };

  const mocks = {
    hooks,
    dialogWait: vi.fn<(config: any) => Promise<unknown>>(async () => null),
    dialogConfirm: vi.fn<(config: any) => Promise<boolean | null>>(async () => null),
    registerSheet: vi.fn(),
    unregisterSheet: vi.fn(),
    chatCreate: vi.fn(async (_data: any) => undefined),
    getSpeaker: vi.fn((_options: any) => ({
      scene: null,
      actor: null,
      token: null,
      alias: "Gamemaster",
    })),
    game: { user: { character: null as unknown }, system: { id: "blargh-genesys" } },
    CONFIG: {
      Actor: { dataModels: {} as Record<string, unknown>, typeLabels: {} },
      Item: { dataModels: {} as Record<string, unknown>, typeLabels: {} },
    },
    V1ActorSheet: class V1ActorSheet {},
    V1ItemSheet: class V1ItemSheet {},
  };

  vi.stubGlobal("Hooks", {
    on: vi.fn((name: string, fn: (...args: any[]) => unknown) => hooks.on.set(name, fn)),
    once: vi.fn((name: string, fn: (...args: any[]) => unknown) => hooks.once.set(name, fn)),
  });

  vi.stubGlobal("ChatMessage", { create: mocks.chatCreate, getSpeaker: mocks.getSpeaker });
  vi.stubGlobal("game", mocks.game);
  vi.stubGlobal("CONFIG", mocks.CONFIG);

  vi.stubGlobal("foundry", {
    abstract: {
      DataModel: class {},
      TypeDataModel: class {},
    },
    data: {
      fields: {
        StringField: class StringField extends FakeDataField {},
        NumberField: class NumberField extends FakeDataField {},
        BooleanField: class BooleanField extends FakeDataField {},
        ObjectField: class ObjectField extends FakeDataField {},
        SchemaField: FakeSchemaField,
        ArrayField: FakeArrayField,
      },
    },
    utils: { getProperty },
    applications: {
      api: {
        ApplicationV2: FakeApplicationV2,
        DocumentSheetV2: FakeDocumentSheetV2,
        DialogV2: { wait: mocks.dialogWait, confirm: mocks.dialogConfirm },
      },
      sheets: { ActorSheetV2: FakeActorSheetV2, ItemSheetV2: FakeItemSheetV2 },
      apps: { FilePicker: FakeFilePicker },
    },
    appv1: { sheets: { ActorSheet: mocks.V1ActorSheet, ItemSheet: mocks.V1ItemSheet } },
    documents: {
      collections: {
        Actors: { registerSheet: mocks.registerSheet, unregisterSheet: mocks.unregisterSheet },
        Items: { registerSheet: mocks.registerSheet, unregisterSheet: mocks.unregisterSheet },
      },
    },
  });

  return mocks;
}

/**
 * Builds the form a DialogV2 button belongs to, so button callbacks can be
 * tested. Returns the button whose `form` contains the given HTML content.
 */
export function createDialogButton(contentHtml: string): HTMLButtonElement {
  const form = document.createElement("form");
  form.innerHTML = contentHtml;
  const button = document.createElement("button");
  form.append(button);
  return button;
}

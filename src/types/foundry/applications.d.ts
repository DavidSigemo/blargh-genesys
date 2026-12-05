/**
 * Application v1 classes (Application, FormApplication, DocumentSheet,
 * ActorSheet, Dialog) and the v2 FilePicker.
 *
 * Application v1 passes jQuery-wrapped elements to `activateListeners` and
 * Dialog button callbacks.
 */

declare class Application {
  constructor(options?: Partial<Application.Options>);

  /** Options merged into `options` for every instance of this class. */
  static get defaultOptions(): Application.Options;

  /** The options this instance was constructed with. */
  readonly options: Application.Options;
  /** A unique id assigned to this instance. */
  readonly appId: number;
  /** The current window position and size. */
  position: Application.Position;

  /** The window title. */
  get title(): string;
  /** The rendered element, or an empty jQuery object if not rendered. */
  get element(): JQuery;
  /** Whether the application is currently rendered. */
  get rendered(): boolean;

  /** Builds the data passed to the Handlebars template. */
  getData(options?: Partial<Application.Options>): object | Promise<object>;

  /**
   * Renders the application. Rendering happens asynchronously; this returns
   * the instance immediately.
   * @param force - Render even if the application is not currently displayed.
   */
  render(force?: boolean, options?: Application.RenderOptions): this;

  /** Attaches event listeners after rendering. */
  activateListeners(html: JQuery): void;

  /** Updates the window position and size. */
  setPosition(position?: Partial<Application.Position>): Application.Position | void;

  /** Closes the application and removes it from the DOM. */
  close(options?: Application.CloseOptions): Promise<void>;
}

declare namespace Application {
  interface Options {
    id: string;
    classes: string[];
    title: string;
    /** Path to the Handlebars template, relative to the Foundry data root. */
    template: string | null;
    width: number | "auto" | null;
    height: number | "auto" | null;
    top: number | null;
    left: number | null;
    scale: number | null;
    popOut: boolean;
    minimizable: boolean;
    resizable: boolean;
    /** Selectors for elements whose scroll position is kept across re-renders. */
    scrollY: string[];
    tabs: TabsConfiguration[];
  }

  interface TabsConfiguration {
    navSelector: string;
    contentSelector: string;
    initial?: string;
  }

  interface Position {
    width: number;
    height: number | "auto";
    left: number;
    top: number;
    scale: number;
  }

  interface RenderOptions {
    left?: number;
    top?: number;
    width?: number;
    height?: number;
    scale?: number;
    focus?: boolean;
  }

  interface CloseOptions {
    force?: boolean;
  }
}

/** An Application with a form that edits an object. */
declare class FormApplication<TObject = unknown> extends Application {
  constructor(object?: TObject, options?: Partial<FormApplication.Options>);

  static get defaultOptions(): FormApplication.Options;

  readonly options: FormApplication.Options;
  /** The object the form edits. */
  object: TObject;
  /** Whether the form can be edited. */
  get isEditable(): boolean;

  /** Submits the form. */
  submit(options?: { preventClose?: boolean; preventRender?: boolean }): Promise<this>;
}

declare namespace FormApplication {
  interface Options extends Application.Options {
    closeOnSubmit: boolean;
    submitOnChange: boolean;
    submitOnClose: boolean;
    editable: boolean;
  }
}

/** A FormApplication that edits a Document. */
declare class DocumentSheet<
  TDocument extends foundry.abstract.Document = foundry.abstract.Document,
> extends FormApplication<TDocument> {
  constructor(object: TDocument, options?: Partial<FormApplication.Options>);

  /** The document the sheet edits. */
  get document(): TDocument;
}

/** The v1 sheet class for Actors. */
declare class ActorSheet<TActor extends Actor = Actor> extends DocumentSheet<TActor> {
  /** The actor the sheet edits. */
  get actor(): TActor;

  getData(options?: Partial<FormApplication.Options>): ActorSheet.Data | Promise<ActorSheet.Data>;
}

declare namespace ActorSheet {
  /** Template data built by `ActorSheet#getData`. */
  interface Data {
    actor: Actor;
    [key: string]: unknown;
  }
}

/** A simple dialog window with buttons. */
declare class Dialog extends Application {
  constructor(data: Dialog.Data, options?: Partial<Dialog.Options>);

  static get defaultOptions(): Dialog.Options;

  readonly options: Dialog.Options;
  /** The data the dialog was constructed with. */
  data: Dialog.Data;
}

declare namespace Dialog {
  interface Button {
    /** HTML for the button icon, e.g. `'<i class="fas fa-check"></i>'`. */
    icon?: string;
    label: string;
    /** Called with the dialog's jQuery-wrapped element when clicked. */
    callback?: (html: JQuery) => unknown;
    /** Whether to show the button. Default true. */
    condition?: boolean;
  }

  interface Data {
    title: string;
    /** HTML content shown in the dialog body. */
    content: string;
    buttons: Record<string, Button>;
    /** Key of the button triggered by pressing Enter. */
    default?: string;
    /** Called after the dialog renders. */
    render?: (html: JQuery) => void;
    /** Called when the dialog closes. */
    close?: (html: JQuery) => void;
  }

  interface Options extends Application.Options {
    /** Pass jQuery objects to callbacks instead of HTMLElements. Default true. */
    jQuery: boolean;
  }
}

declare namespace foundry.applications.apps {
  /** The file browser used to pick images, audio, and other assets. */
  class FilePicker {
    constructor(options?: FilePicker.Configuration);

    /** The configured FilePicker class. Use this instead of FilePicker directly. */
    static get implementation(): typeof FilePicker;

    /** Opens the picker at the given directory. */
    browse(target?: string, options?: object): Promise<unknown>;
  }

  namespace FilePicker {
    type FileType = "any" | "audio" | "folder" | "font" | "image" | "imagevideo" | "text" | "video";

    interface Configuration {
      /** The kind of file to pick. */
      type?: FileType;
      /** The currently selected path. */
      current?: string;
      /** Called with the chosen path. */
      callback?: (path: string, picker: FilePicker) => void;
      /** Paths that open the picker at the root directory instead of their own folder. */
      redirectToRoot?: string[];
      /** Window position. */
      position?: Partial<{ top: number; left: number; width: number; height: number }>;
      /** The document the picked file is for. */
      document?: foundry.abstract.Document;
      /** An input element that receives the chosen path. */
      field?: HTMLInputElement;
      /** The button that opened the picker. */
      button?: HTMLElement;
    }
  }
}

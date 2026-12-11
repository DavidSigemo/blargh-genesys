/**
 * ApplicationV2 framework: `foundry.applications.api` (ApplicationV2,
 * DocumentSheetV2, DialogV2), `foundry.applications.sheets.ActorSheetV2`, and
 * the FilePicker.
 *
 * Rendering lifecycle, in order:
 *   `_prepareContext` → `_renderHTML` → `_replaceHTML` → `_onFirstRender` (first
 *   render only) → `_onRender`. Closing calls `_preClose` → `_onClose`.
 *
 * React-based apps return nothing from `_renderHTML` and mount React into the
 * `content` element passed to `_replaceHTML`.
 */

declare namespace foundry.applications.api {
  /** Recursively makes every property optional. Functions and arrays are left as-is. */
  type DeepPartial<T> = T extends (...args: never[]) => unknown
    ? T
    : T extends readonly unknown[]
      ? T
      : T extends object
        ? { [K in keyof T]?: DeepPartial<T[K]> }
        : T;

  class ApplicationV2 {
    constructor(options?: ApplicationV2.DefaultOptions);

    /**
     * Default options for this class. Foundry merges these with the parent
     * classes' defaults, so subclasses only list what they change. `classes`
     * arrays are concatenated.
     */
    static DEFAULT_OPTIONS: ApplicationV2.DefaultOptions;

    /** The resolved options for this instance. */
    readonly options: Readonly<ApplicationV2.Configuration>;
    /** The current window position and size. */
    position: ApplicationV2.Position;

    /** The root element. Only available after the first render. */
    get element(): HTMLElement;
    /** The root element if it is a form, otherwise null. */
    get form(): HTMLFormElement | null;
    /** The unique id of the root element. */
    get id(): string;
    /** The window title. */
    get title(): string;
    /** Whether the application is currently rendered. */
    get rendered(): boolean;
    /** Whether the application has a window frame. */
    get hasFrame(): boolean;

    /**
     * Renders the application. Passing a boolean is shorthand for `{ force }`.
     * @param options - Render options, or `true` to render even if closed.
     */
    render(
      options?: boolean | ApplicationV2.RenderOptions,
      _options?: ApplicationV2.RenderOptions
    ): Promise<this>;

    /** Closes the application and removes its element. */
    close(options?: ApplicationV2.CloseOptions): Promise<this>;

    /** Updates the window position and size. */
    setPosition(position?: Partial<ApplicationV2.Position>): ApplicationV2.Position | void;

    /** Brings the window to the top of the stack. */
    bringToFront(): void;

    /** Builds the context passed to `_renderHTML`. */
    protected _prepareContext(options: ApplicationV2.RenderOptions): Promise<object>;

    /** Produces the rendered result that `_replaceHTML` inserts. */
    protected _renderHTML(
      context: object,
      options: ApplicationV2.RenderOptions
    ): Promise<unknown>;

    /**
     * Inserts the result of `_renderHTML` into the DOM.
     * @param content - The `.window-content` element, or the root element if
     *   the application has no frame. Persists across re-renders.
     */
    protected _replaceHTML(
      result: unknown,
      content: HTMLElement,
      options: ApplicationV2.RenderOptions
    ): void;

    /** Runs after the first render only. */
    protected _onFirstRender(
      context: object,
      options: ApplicationV2.RenderOptions
    ): void | Promise<void>;

    /** Runs after every render. Attach event listeners here. */
    protected _onRender(context: object, options: ApplicationV2.RenderOptions): void | Promise<void>;

    /** Runs before the application closes. */
    protected _preClose(options: ApplicationV2.CloseOptions): Promise<void>;

    /** Runs after the application closes and its element is removed. */
    protected _onClose(options: ApplicationV2.CloseOptions): void;

    /** Handles drag and drop events. */
    protected _onDrop(event: DragEvent): Promise<boolean>;
  }

  namespace ApplicationV2 {
    interface Configuration {
      /** Element id. `{id}` is replaced with a unique number. */
      id: string;
      classes: string[];
      /** The root element tag, e.g. `"div"` or `"form"`. */
      tag: string;
      window: WindowConfiguration;
      /** Click handlers for elements with a matching `data-action` attribute. */
      actions: Record<string, ClickAction | { handler: ClickAction; buttons: number[] }>;
      form?: FormConfiguration;
      position: Partial<Position>;
    }

    /** The shape of `DEFAULT_OPTIONS` and constructor options. */
    type DefaultOptions = DeepPartial<Configuration>;

    interface WindowConfiguration {
      /** Render a window frame with a header. */
      frame: boolean;
      /** Allow the window to be positioned and dragged. */
      positioned: boolean;
      title: string;
      /** A Font Awesome class string, or false for no icon. */
      icon: string | false;
      minimizable: boolean;
      resizable: boolean;
      /** The tag of the content element. Default `"section"`. */
      contentTag: string;
      contentClasses: string[];
    }

    interface FormConfiguration {
      handler?: FormSubmission;
      /** Submit the form whenever an input changes. */
      submitOnChange: boolean;
      /** Close the application after the form submits. */
      closeOnSubmit: boolean;
    }

    type FormSubmission = (
      this: ApplicationV2,
      event: SubmitEvent | Event,
      form: HTMLFormElement,
      formData: { readonly object: Record<string, unknown> }
    ) => void | Promise<void>;

    type ClickAction = (this: ApplicationV2, event: PointerEvent, target: HTMLElement) => unknown;

    interface Position {
      top: number;
      left: number;
      width: number | "auto";
      height: number | "auto";
      scale: number;
      zIndex: number;
    }

    interface RenderOptions {
      /** Render even if the application is closed. */
      force?: boolean;
      /** Position changes to apply during the render. */
      position?: Partial<Position>;
      window?: { title?: string; icon?: string | false; controls?: boolean };
      /** Whether this is the first render. Set by Foundry. */
      isFirstRender?: boolean;
    }

    interface CloseOptions {
      /** Animate the window closing. Default true. */
      animate?: boolean;
    }
  }

  /** An application that views or edits a Document. */
  class DocumentSheetV2<
    TDocument extends foundry.abstract.Document = foundry.abstract.Document,
  > extends ApplicationV2 {
    constructor(options: DocumentSheetV2.ConstructorOptions<TDocument>);

    readonly options: Readonly<DocumentSheetV2.Configuration>;

    /** The document this sheet is for. */
    get document(): TDocument;
    /** Whether the current user can edit the document. */
    get isEditable(): boolean;
    /** Whether the current user can view the document. */
    get isVisible(): boolean;
  }

  namespace DocumentSheetV2 {
    interface Configuration extends ApplicationV2.Configuration {
      document: foundry.abstract.Document;
      /** Minimum ownership level to view the sheet. */
      viewPermission: number;
      /** Minimum ownership level to edit the sheet. */
      editPermission: number;
      /** Show the sheet configuration button in the header. */
      sheetConfig: boolean;
    }

    type ConstructorOptions<TDocument extends foundry.abstract.Document> = Omit<
      DeepPartial<Configuration>,
      "document"
    > & { document: TDocument };
  }

  /** A modal or non-modal dialog with buttons. */
  class DialogV2 extends ApplicationV2 {
    /**
     * Opens a dialog and resolves when a button is clicked or the dialog is
     * dismissed. Resolves to the clicked button's callback result. If the
     * callback is missing or returns null or undefined, resolves to the
     * button's `action` instead. Resolves to null if dismissed and
     * `rejectClose` is false.
     */
    static wait(config: DialogV2.WaitOptions): Promise<unknown>;

    /**
     * Opens a Yes/No dialog. Resolves true for Yes, false for No, and null if
     * dismissed with `rejectClose: false`.
     */
    static confirm(config?: DialogV2.ConfirmOptions): Promise<boolean | null>;
  }

  namespace DialogV2 {
    interface Button {
      /** Identifies the button. Returned by `wait` if there is no callback result. */
      action: string;
      label: string;
      /** A Font Awesome class string, e.g. `"fa-solid fa-check"`. */
      icon?: string;
      class?: string;
      /** Triggered by pressing Enter. */
      default?: boolean;
      /**
       * Called when clicked. `button.form` is the dialog's form, which contains
       * the dialog content.
       */
      callback?: (
        event: PointerEvent | SubmitEvent,
        button: HTMLButtonElement,
        dialog: DialogV2
      ) => unknown;
    }

    interface BaseOptions {
      window?: Partial<ApplicationV2.WindowConfiguration>;
      position?: Partial<ApplicationV2.Position>;
      classes?: string[];
      /** HTML content shown above the buttons. Wrapped in a form. */
      content?: string | HTMLElement | JSX.Element;
      /** Block interaction with the rest of the page. */
      modal?: boolean;
      /** Reject instead of resolving null when dismissed. */
      rejectClose?: boolean;
    }

    interface WaitOptions extends BaseOptions {
      buttons: Button[];
    }

    interface ConfirmOptions extends BaseOptions {
      yes?: Partial<Omit<Button, "callback">>;
      no?: Partial<Omit<Button, "callback">>;
    }
  }
}

declare namespace foundry.applications.sheets {
  /** The V2 sheet class for Actors. */
  class ActorSheetV2<TActor extends Actor<object> = Actor> extends foundry.applications.api
    .DocumentSheetV2<TActor> {
    /** The actor this sheet is for. */
    get actor(): TActor;
  }

  /** The V2 sheet class for Items. */
  class ItemSheetV2<TItem extends Item<object> = Item> extends foundry.applications.api
    .DocumentSheetV2<TItem> {
    /** The item this sheet is for. */
    get item(): TItem;
  }
}

declare namespace foundry.appv1.sheets {
  /**
   * The legacy v1 Actor sheet. Declared only so the core registration can be
   * removed with `Actors.unregisterSheet`.
   */
  abstract class ActorSheet {}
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

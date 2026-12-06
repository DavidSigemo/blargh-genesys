/**
 * Foundry data layer: `foundry.abstract` base classes and `foundry.data.fields`.
 *
 * System data models (e.g. `GenesysCharacterData`) extend
 * `foundry.abstract.TypeDataModel` and describe their shape with field
 * instances from `foundry.data.fields`.
 */

declare namespace foundry.abstract {
  /** Options accepted by the DataModel constructor. */
  interface DataModelConstructionOptions {
    /** The model or document that owns this one. */
    parent?: DataModel | null;
    /** Throw on validation failure instead of logging. */
    strict?: boolean;
  }

  /** Base class for any data structure with a schema. */
  abstract class DataModel {
    constructor(data?: object, options?: DataModelConstructionOptions);

    /** Defines the fields of this model. Override in subclasses. */
    static defineSchema(): foundry.data.fields.DataSchema;

    /** The schema built from `defineSchema()`. */
    static get schema(): foundry.data.fields.SchemaField;

    /** The model or document that owns this one, if any. */
    readonly parent: DataModel | null;

    /** The raw, persisted source data before data preparation. */
    readonly _source: Record<string, unknown>;

    /** Returns a plain-object copy of the source data. */
    toObject(source?: boolean): Record<string, unknown>;
  }

  /**
   * Base class for system-defined sub-type data (`actor.system`, `item.system`).
   * Registered via `CONFIG.Actor.dataModels[type]`.
   */
  abstract class TypeDataModel extends DataModel {
    /** Runs before embedded documents and derived data are prepared. */
    prepareBaseData(): void;
    /** Computes derived values after base data is prepared. */
    prepareDerivedData(): void;
    /** Migrates source data from older formats before validation. */
    static migrateData(source: Record<string, unknown>): Record<string, unknown>;
  }

  /** Options accepted by `Document#update` and `Document#delete`. */
  interface DatabaseOperationOptions {
    /** Render applications that display this document. Default true. */
    render?: boolean;
    /** Apply the update even if nothing changed. */
    diff?: boolean;
    /** Merge object fields instead of replacing them. Default true. */
    recursive?: boolean;
    [key: string]: unknown;
  }

  /** Base class for persisted database documents (Actor, ChatMessage, User, ...). */
  abstract class Document extends DataModel {
    /** The document id, or null if it has not been saved yet. */
    readonly id: string | null;
    readonly _id: string | null;
    /** A globally unique identifier such as `"Actor.abc123"`. */
    readonly uuid: string;
    /** The document type name, e.g. `"Actor"`. */
    readonly documentName: string;

    /**
     * Updates the document in the database. Keys may use dot notation
     * (e.g. `"system.wounds.current"`). Resolves to undefined if the update
     * was cancelled or produced no change.
     */
    update(
      data?: Record<string, unknown>,
      operation?: DatabaseOperationOptions
    ): Promise<this | undefined>;

    /** Deletes the document from the database. */
    delete(operation?: DatabaseOperationOptions): Promise<this | undefined>;
    getDefaultArtwork(source: Record<string, unknown>): Record<string, unknown>;
  }
}

declare namespace foundry.data.fields {
  /** A schema definition: field name → field instance. */
  type DataSchema = Record<string, DataField>;

  /** A static initial value, or a function that computes one from the source data. */
  type InitialValue<T> = T | ((data: object) => T);

  interface DataFieldOptions {
    /** The field must be present in the data. */
    required?: boolean;
    /** The field may be null. */
    nullable?: boolean;
    /** The value used when none is provided. */
    initial?: unknown;
    /** The field cannot be changed after creation. */
    readonly?: boolean;
    /** Only GMs may edit the field. */
    gmOnly?: boolean;
    /** A localizable label for the field. */
    label?: string;
    /** A localizable hint for the field. */
    hint?: string;
    /** A custom validation function. Return false or throw to reject the value. */
    validate?: (value: unknown) => boolean | void;
    /** A custom validation error message. */
    validationError?: string;
  }

  type FieldChoices<T> = T[] | Record<string, string> | (() => T[] | Record<string, string>);

  interface StringFieldOptions extends DataFieldOptions {
    initial?: InitialValue<string | null>;
    /** Allow an empty string. */
    blank?: boolean;
    /** Trim whitespace when cleaning the value. */
    trim?: boolean;
    /** Restrict the value to a set of choices. */
    choices?: FieldChoices<string>;
  }

  interface NumberFieldOptions extends DataFieldOptions {
    initial?: InitialValue<number | null>;
    /** The minimum allowed value. */
    min?: number;
    /** The maximum allowed value. */
    max?: number;
    /** Values must be a multiple of this step. */
    step?: number;
    /** Require an integer. */
    integer?: boolean;
    /** Require a value greater than zero. */
    positive?: boolean;
    /** Restrict the value to a set of choices. */
    choices?: FieldChoices<number>;
  }

  interface BooleanFieldOptions extends DataFieldOptions {
    initial?: InitialValue<boolean>;
  }

  interface ObjectFieldOptions extends DataFieldOptions {
    initial?: InitialValue<object>;
  }

  interface SchemaFieldOptions extends DataFieldOptions {
    initial?: InitialValue<object>;
  }

  interface ArrayFieldOptions extends DataFieldOptions {
    initial?: InitialValue<unknown[]>;
    /** The minimum number of elements. */
    min?: number;
    /** The maximum number of elements. */
    max?: number;
  }

  /** Base class for all schema fields. */
  abstract class DataField {
    constructor(options?: DataFieldOptions);
    /** The options the field was constructed with. */
    readonly options: DataFieldOptions;
    /** The field's key within its parent schema. */
    name: string;
    /** The dot-notation path to this field from the root schema. */
    get fieldPath(): string;
    /** Returns the initial value for this field. */
    getInitialValue(data?: object): unknown;
  }

  class StringField extends DataField {
    constructor(options?: StringFieldOptions);
  }

  class NumberField extends DataField {
    constructor(options?: NumberFieldOptions);
  }

  class BooleanField extends DataField {
    constructor(options?: BooleanFieldOptions);
  }

  /** Stores an arbitrary object with no inner schema. */
  class ObjectField extends DataField {
    constructor(options?: ObjectFieldOptions);
  }

  /** Stores an object with a defined inner schema. */
  class SchemaField extends DataField {
    constructor(fields: DataSchema, options?: SchemaFieldOptions);
    /** The inner fields of this schema. */
    readonly fields: DataSchema;
  }

  /** Stores an array whose elements all match one field definition. */
  class ArrayField extends DataField {
    constructor(element: DataField, options?: ArrayFieldOptions);
    /** The field definition for each element. */
    readonly element: DataField;
  }
}

/**
 * Client-side document classes available as globals.
 */

/**
 * An Actor document. `TSystem` is the shape of `actor.system`, which comes from
 * the TypeDataModel registered for the actor's type in `CONFIG.Actor.dataModels`.
 */
declare class Actor<TSystem extends object = Record<string, unknown>> extends foundry.abstract.Document {
  name: string;
  /** The actor's portrait image path. */
  img: string | null;
  /** The actor sub-type, e.g. `"player"`. */
  type: string;
  /** System-specific data, prepared by the registered TypeDataModel. */
  system: TSystem;

  /** Returns the default portrait and token artwork for new actors. */
  static getDefaultArtwork(actorData: object): Actor.DefaultArtwork;
}

declare namespace Actor {
  interface DefaultArtwork {
    img: string;
    texture: { src: string };
  }
}

/** A message posted to the chat log. */
declare class ChatMessage extends foundry.abstract.Document {
  /** The HTML content of the message. */
  content: string;
  /** Who the message is attributed to. */
  speaker: ChatMessage.SpeakerData;

  /** Creates a chat message and posts it to the chat log. */
  static create(
    data: ChatMessage.CreateData,
    operation?: foundry.abstract.DatabaseOperationOptions
  ): Promise<ChatMessage | undefined>;

  /** Builds speaker data for a message from an actor, token, scene, or alias. */
  static getSpeaker(options?: ChatMessage.GetSpeakerOptions): ChatMessage.SpeakerData;
}

declare namespace ChatMessage {
  interface SpeakerData {
    scene: string | null;
    actor: string | null;
    token: string | null;
    alias: string;
  }

  interface GetSpeakerOptions {
    scene?: foundry.abstract.Document | null;
    actor?: Actor<object> | null;
    token?: foundry.abstract.Document | null;
    alias?: string;
  }

  interface CreateData {
    /** The HTML content of the message. */
    content?: string;
    /** Who the message is attributed to. Use `ChatMessage.getSpeaker()`. */
    speaker?: Partial<SpeakerData>;
    /** Text shown above the content. */
    flavor?: string;
    /** User ids that can see the message. Empty means everyone. */
    whisper?: string[];
    flags?: Record<string, Record<string, unknown>>;
  }
}

/** A connected player or GM. */
declare class User extends foundry.abstract.Document {
  name: string;
  /** The actor assigned to this user as their character, if any. */
  character: Actor<object> | null;
  /** Whether the user has the Gamemaster or Assistant GM role. */
  readonly isGM: boolean;
}

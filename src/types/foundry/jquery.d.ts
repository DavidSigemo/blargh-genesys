/**
 * Minimal jQuery declarations.
 *
 * FoundryVTT ships jQuery as a global and passes jQuery-wrapped elements to
 * Application v1 callbacks (`activateListeners`, Dialog button callbacks,
 * `renderChatMessage` hooks). Only the members this project uses are declared.
 */

interface JQuery<TElement = HTMLElement> {
  readonly length: number;
  [index: number]: TElement;

  find(selector: string): JQuery<TElement>;
  closest(selector: string): JQuery<TElement>;
  eq(index: number): JQuery<TElement>;

  on(events: string, handler: (eventObject: JQuery.Event) => unknown): JQuery<TElement>;
  off(events?: string): JQuery<TElement>;

  val(): string | number | string[] | undefined;
  val(value: string | number | string[]): JQuery<TElement>;
  text(): string;
  text(text: string): JQuery<TElement>;
  html(): string;
  html(html: string): JQuery<TElement>;
  attr(attributeName: string): string | undefined;
  attr(attributeName: string, value: string | number): JQuery<TElement>;
  data(key: string): unknown;
  data(key: string, value: unknown): JQuery<TElement>;

  addClass(className: string): JQuery<TElement>;
  removeClass(className: string): JQuery<TElement>;
  hasClass(className: string): boolean;

  remove(selector?: string): JQuery<TElement>;
}

declare namespace JQuery {
  interface Event {
    currentTarget: EventTarget;
    target: EventTarget;
    preventDefault(): void;
    stopPropagation(): void;
  }

  type ChangeEvent = Event;
  type ClickEvent = Event;
}

interface JQueryStatic {
  <TElement extends Element = HTMLElement>(
    selector: string | TElement | JQuery<TElement>
  ): JQuery<TElement>;
}

declare const jQuery: JQueryStatic;
declare const $: JQueryStatic;

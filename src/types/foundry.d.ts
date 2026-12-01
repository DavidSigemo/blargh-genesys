// Foundry VTT global type declarations
declare global {
  interface Window {
    game: any;
  }

  const game: any;
  const foundry: any;
  const ChatMessage: any;
  const Dialog: any;
  const ActorSheet: any;
  const Hooks: any;
  const CONFIG: any;
  const Actors: any;
  const Handlebars: any;

  interface JQuery<TElement = HTMLElement> {
    find(selector: string): JQuery<TElement>;
    on(events: string, handler: (eventObject: JQuery.Event) => any): JQuery<TElement>;
    off(events?: string): JQuery<TElement>;
    val(): any;
    val(value: any): JQuery<TElement>;
    text(): string;
    text(text: string): JQuery<TElement>;
    html(): string;
    html(html: string): JQuery<TElement>;
    attr(attributeName: string): string | undefined;
    attr(attributeName: string, value: string | number): JQuery<TElement>;
    addClass(className: string): JQuery<TElement>;
    removeClass(className: string): JQuery<TElement>;
    hasClass(className: string): boolean;
    closest(selector: string): JQuery<TElement>;
    data(key: string): any;
    data(key: string, value: any): JQuery<TElement>;
    eq(index: number): JQuery<TElement>;
    length: number;
  }

  function $(selector: string | Element | JQuery): JQuery;

  namespace JQuery {
    interface Event {
      currentTarget: EventTarget;
      target: EventTarget;
      preventDefault(): void;
      stopPropagation(): void;
    }

    interface ChangeEvent extends Event {}
    interface ClickEvent extends Event {}
  }
}

export {};

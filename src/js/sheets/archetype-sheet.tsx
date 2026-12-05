import { createRoot, Root } from "react-dom/client";
import React from "react";
import { ErrorBoundary } from "../../components/ErrorBoundary";
import { ArchetypeSheet } from "@/components/archetype/ArchetypeSheet";

/**
 * Career Item Sheet - displays and edits career item data
 */
export class GenesysArchetypeSheet extends foundry.applications.sheets.ItemSheetV2<
  Item<Record<string, unknown>>
> {
  static DEFAULT_OPTIONS: foundry.applications.api.ApplicationV2.DefaultOptions = {
    classes: ["genesys", "sheet", "item", "archetype"],
    position: { width: 800, height: "auto" },
    window: { resizable: true },
    form: { submitOnChange: false, closeOnSubmit: false },
  };

  private reactRoot: Root | null = null;

  get title(): string {
    return `${this.item.name} - Archetype`;
  }

  protected async _renderHTML(): Promise<null> {
    return null;
  }

  protected _replaceHTML(_result: unknown, content: HTMLElement): void {
    if (!this.reactRoot) {
      const mount = document.createElement("div");
      mount.className = "genesys-archetype-sheet";
      content.replaceChildren(mount);
      this.reactRoot = createRoot(mount);
    }

    this.reactRoot.render(
      React.createElement(
        ErrorBoundary,
        null,
        React.createElement(ArchetypeSheet, {
          item: this.item,
        })
      )
    );
  }

  protected _onClose(options: foundry.applications.api.ApplicationV2.CloseOptions): void {
    this.reactRoot?.unmount();
    this.reactRoot = null;
    super._onClose(options);
  }
}

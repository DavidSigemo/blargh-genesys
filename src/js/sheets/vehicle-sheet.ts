import { createRoot, Root } from "react-dom/client";
import React from "react";
import { VehicleSheet } from "../../components/vehicle/VehicleSheet";
import { ErrorBoundary } from "../../components/ErrorBoundary";
import { Actor, VehicleSystemData } from "../../types/actor";

/**
 * The player character sheet. React owns the sheet's DOM: Foundry renders the
 * window frame, and every render (including re-renders after the actor
 * updates) passes fresh props to the same React root.
 */
export class GenesysVehicleSheet extends foundry.applications.sheets.ActorSheetV2<
  Actor<VehicleSystemData>
> {
  static DEFAULT_OPTIONS: foundry.applications.api.ApplicationV2.DefaultOptions = {
    classes: ["genesys", "sheet", "actor", "vehicle"],
    // position: { width: 1200, height: 1200 },
    window: { resizable: true },
    // React writes changes with actor.update(), so the form never submits.
    form: { submitOnChange: false, closeOnSubmit: false },
  };

  private reactRoot: Root | null = null;

  get title(): string {
    return `${this.actor.name} - Vehicle`;
  }

  // React renders the content, so there is no HTML to produce.
  protected async _renderHTML(): Promise<null> {
    return null;
  }

  protected _replaceHTML(_result: unknown, content: HTMLElement): void {
    if (!this.reactRoot) {
      const mount = document.createElement("div");
      mount.className = "genesys-vehicle-sheet";
      content.replaceChildren(mount);
      this.reactRoot = createRoot(mount);
    }

    this.reactRoot.render(
      React.createElement(
        ErrorBoundary,
        null,
        React.createElement(VehicleSheet, {
          actor: this.actor,
          onUpdateField: this.handleUpdateField.bind(this),
          onEditImage: this.handleEditImage,
        })
      )
    );
  }

  protected _onClose(options: foundry.applications.api.ApplicationV2.CloseOptions): void {
    this.reactRoot?.unmount();
    this.reactRoot = null;
    super._onClose(options);
  }

  private handleUpdateField(payload: { fieldPath: string; value: any }): void {
    const { fieldPath, value } = payload;

    const updateData: Record<string, unknown> = {};
    if (fieldPath.startsWith("system.offense.weapons")) {
      if (fieldPath === "system.offense.weapons") {
        // Direct array replacement (e.g., removing a weapon)
        updateData["system.offense.weapons"] = value;
      } else {
        const pathParts = fieldPath.split(".");
        const weaponIndex = parseInt(pathParts[3], 10);

        if (!isNaN(weaponIndex)) {
          const weapons = this.actor.system.offense.weapons;

          if (pathParts.length < 5) {
            // Adding a new weapon or replacing entire weapon object (weapons.2)
            weapons[weaponIndex] = value;
          } else {
            // Updating a weapon property (weapons.0.name)
            const propertyName = pathParts[4];
            weapons[weaponIndex] = {
              ...weapons[weaponIndex],
              [propertyName]: value,
            };
          }
          updateData["system.offense.weapons"] = weapons;
        }
      }
    } else {
      updateData[fieldPath] = value;
    }
    this.actor.update(updateData);
  }

  private handleEditImage = async (fieldPath: string): Promise<void> => {
    const source = this.actor._source;
    const current = foundry.utils.getProperty(source, fieldPath);

    const fp = new foundry.applications.apps.FilePicker.implementation({
      current: typeof current === "string" ? current : undefined,
      type: "image",
      callback: (path: string) => {
        const updateData: Record<string, unknown> = { [fieldPath]: path };
        this.actor.update(updateData);
      },
      position: {
        top: this.position.top + 40,
        left: this.position.left + 10,
      },
      document: this.actor,
    });
    await fp.browse();
  };
}

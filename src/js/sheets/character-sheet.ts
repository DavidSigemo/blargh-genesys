import { createRoot } from "react-dom/client";
import React from "react";
import { DiceRollerDialog } from "../dialogs/dice-roller";
import { CharacterSheet } from "../../components/character/CharacterSheet";

export class GenesysCharacterSheet extends ActorSheet {
  private reactRoot: any = null;

  static get defaultOptions(): any {
    return foundry.utils.mergeObject(super.defaultOptions, {
      classes: ["genesys", "sheet", "actor", "player"],
      template: "systems/blargh-genesys/templates/sheets/character-sheet.html",
      width: 1200,
      height: 1200,
      scrollY: [".sheet-body"],
    });
  }

  get title(): string {
    return `${this.actor.name} - Character`;
  }

  async getData(options: any): Promise<any> {
    const context = await super.getData(options);
    context.system = (this.actor as any).system;
    context.actor = this.actor;
    return context;
  }

  async render(force = false, options = {}): Promise<string | void> {
    // For data updates (not forced renders), skip HTML regeneration to preserve React app
    // Only regenerate HTML on forced renders or initial render
    if (!force && this.element && this.element.length > 0) {
      console.log("Character Sheet | Skipping HTML regeneration for data update");
      // Update React component with new actor data
      this.activateListeners(this.element);
      return;
    }

    // For initial render or forced refresh, allow super.render() but don't unmount React
    return super.render(force, options);
  }

  activateListeners(html: any): void {
    super.activateListeners(html);

    const container = (html[0] || html) as HTMLElement;
    let form = container.querySelector("form") as HTMLFormElement;
    if (!form && container.tagName === "FORM") {
      form = container as HTMLFormElement;
    }

    if (!form) {
      console.error("Character Sheet | No form found");
      return;
    }

    // Check if wrapper already exists
    let wrapper = form.querySelector("#react-app-container") as HTMLElement;

    if (!wrapper) {
      console.log("Character Sheet | Creating React wrapper");
      wrapper = document.createElement("div");
      wrapper.id = "react-app-container";
      form.appendChild(wrapper);
      this.reactRoot = createRoot(wrapper);
    } else {
      console.log("Character Sheet | Reusing existing React wrapper");
    }

    const actor = this.actor;
    const handleUpdateField = this.handleUpdateField.bind(this);
    const handleOpenRoller = this.handleOpenRoller.bind(this);
    const handleAddSkill = this.handleAddSkill.bind(this);
    const handleRemoveSkill = this.handleRemoveSkill.bind(this);

    // Always re-render with updated props
    this.reactRoot!.render(
      React.createElement(CharacterSheet, {
        actor: actor,
        onUpdateField: handleUpdateField,
        onOpenRoller: handleOpenRoller,
        onAddSkill: handleAddSkill,
        onRemoveSkill: handleRemoveSkill,
      })
    );
  }

  private handleUpdateField(payload: {
    fieldPath: string;
    value: any;
    isRankToggle?: boolean;
  }): void {
    const { fieldPath, value, isRankToggle } = payload;

    if (isRankToggle) {
      // Get current rank to check if we're decreasing it
      const pathParts = fieldPath.split(".");
      let currentRank = 0;
      if (pathParts.length === 5) {
        const [, , category, skillKey] = pathParts;
        currentRank = (this.actor as any).system.skills[category][skillKey].rank || 0;
      }

      // If clicking the same rank, decrease by 1; otherwise set to new rank
      const finalRank = currentRank === value ? Math.max(0, value - 1) : value;
      (this.actor as any).update({ [fieldPath]: finalRank });
    } else {
      (this.actor as any).update({ [fieldPath]: value });
    }
  }

  private handleOpenRoller(skillData: any): void {
    new DiceRollerDialog(
      skillData.skillName,
      skillData.abilityDice,
      skillData.proficiencyDice
    ).render(true);
  }

  private handleAddSkill(payload: { category: string; skillKey: string; skillData: any }): void {
    const { category, skillKey, skillData } = payload;
    const fieldPath = `system.skills.${category}.${skillKey}`;
    (this.actor as any).update({ [fieldPath]: skillData });
  }

  private handleRemoveSkill(payload: { fieldPath: string }): void {
    const { fieldPath } = payload;

    // For deletion within SchemaField, set to null
    const updateData: any = {};
    updateData[fieldPath] = null;

    (this.actor as any).update(updateData).catch((err: any) => {
      console.error("Character Sheet | skill removal update failed:", err);
    });
  }
}


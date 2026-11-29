import { createApp, h } from "vue";
import { DiceRollerDialog } from "../dialogs/dice-roller";
import CharacterSheet from "../../components/CharacterSheet.vue";

export class GenesysCharacterSheet extends ActorSheet {
  private vueApp: any = null;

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
    // Clean up previous Vue instance if it exists
    if (this.vueApp) {
      this.vueApp.unmount();
      this.vueApp = null;
    }

    return super.render(force, options);
  }

  activateListeners(html: any): void {
    super.activateListeners(html);

    // Store the form reference and mount Vue
    const container = (html[0] || html) as HTMLElement;
    let form = container.querySelector("form") as HTMLFormElement;
    if (!form && container.tagName === "FORM") {
      form = container as HTMLFormElement;
    }

    if (!form) {
      console.error("Character Sheet | No form found");
      return;
    }

    console.log("Character Sheet | Mounting Vue app");

    const actor = this.actor;
    const handleUpdateField = this.handleUpdateField.bind(this);
    const handleOpenRoller = this.handleOpenRoller.bind(this);
    const handleAddSkill = this.handleAddSkill.bind(this);
    const handleRemoveSkill = this.handleRemoveSkill.bind(this);

    // Create a wrapper div to mount Vue into
    const wrapper = document.createElement("div");
    wrapper.id = "vue-app-container";
    form.appendChild(wrapper);

    this.vueApp = createApp({
      render: () =>
        h(CharacterSheet, {
          actor: actor,
          onUpdateField: handleUpdateField,
          onOpenRoller: handleOpenRoller,
          onAddSkill: handleAddSkill,
          onRemoveSkill: handleRemoveSkill,
        }),
      data() {
        return { actor };
      },
    });

    this.vueApp.config.errorHandler = (err: any) => {
      console.error("Vue error:", err);
    };

    this.vueApp.mount(wrapper);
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


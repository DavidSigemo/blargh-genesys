import { createRoot } from "react-dom/client";
import React from "react";
import { DiceRollerDialog } from "../dialogs/dice-roller";
import { WeaponRollerDialog } from "../dialogs/weapon-roller";
import { CharacterSheet } from "../../components/character/CharacterSheet";
import { ErrorBoundary } from "../../components/ErrorBoundary";
import { calculateCharacteristicCost, calculateSkillRankCostRange } from "../../utils/xpCalculator";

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

  render(force = false, options: Application.RenderOptions = {}): this {
    // For data updates (not forced renders), skip HTML regeneration to preserve React app
    // Only regenerate HTML on forced renders or initial render
    if (!force && this.element && this.element.length > 0) {
      // Update React component with new actor data
      this.activateListeners(this.element);
      return this;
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
    }

    const actor = this.actor;
    const handleUpdateField = this.handleUpdateField.bind(this);
    const handleOpenRoller = this.handleOpenRoller.bind(this);
    const handleAddSkill = this.handleAddSkill.bind(this);
    const handleRemoveSkill = this.handleRemoveSkill.bind(this);
    const handleEditImage = this.handleEditImage.bind(this);

    // Always re-render with updated props
    this.reactRoot!.render(
      React.createElement(
        ErrorBoundary,
        null,
        React.createElement(CharacterSheet, {
          actor: actor,
          onUpdateField: handleUpdateField,
          onOpenRoller: handleOpenRoller,
          onAddSkill: handleAddSkill,
          onRemoveSkill: handleRemoveSkill,
          onEditImage: handleEditImage,
        })
      )
    );
  }

  private handleUpdateField(payload: {
    fieldPath: string;
    value: any;
    isRankToggle?: boolean;
  }): void {
    const { fieldPath, value, isRankToggle } = payload;

    const updateData: any = {};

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

      // Handle XP cost for skill rank increase
      if (finalRank > currentRank) {
        const pathParts = fieldPath.split(".");
        const [, , category, skillKey] = pathParts;
        const skill = (this.actor as any).system.skills[category][skillKey];
        const isCareer = skill?.career || false;
        const cost = calculateSkillRankCostRange(currentRank, finalRank, isCareer);
        const currentAvailableXp = (this.actor as any).system.experience?.availableXp || 0;
        const currentTotalXp = (this.actor as any).system.experience?.totalXp || 0;

        if (currentAvailableXp >= cost) {
          updateData[fieldPath] = finalRank;
          updateData["system.experience.availableXp"] = currentAvailableXp - cost;
          updateData["system.experience.totalXp"] = currentTotalXp - cost;
        } else {
          console.warn(
            `Character Sheet | Not enough XP to increase ${skill?.name} to rank ${finalRank}. Required: ${cost}, Available: ${currentAvailableXp}`
          );
          return; // Don't increase rank if not enough XP
        }
      } else {
        updateData[fieldPath] = finalRank;
      }
    } else {
      // Special handling for weapons array updates
      if (fieldPath === "weapons" || fieldPath.startsWith("weapons.")) {
        if (fieldPath === "weapons") {
          // Direct array replacement (e.g., removing a weapon)
          updateData["system.weapons"] = value;
        } else {
          // weapons.X updates (either adding or updating a weapon)
          const pathParts = fieldPath.split(".");
          const weaponIndex = parseInt(pathParts[1], 10);

          if (!isNaN(weaponIndex)) {
            const weapons = [...((this.actor as any).system.weapons || [])];

            if (pathParts.length === 2) {
              // Adding a new weapon or replacing entire weapon object (weapons.2)
              weapons[weaponIndex] = value;
            } else if (pathParts.length > 2) {
              // Updating a weapon property (weapons.0.name)
              const propertyName = pathParts[2];
              weapons[weaponIndex] = {
                ...weapons[weaponIndex],
                [propertyName]: value,
              };
            }
            updateData["system.weapons"] = weapons;
          }
        }
      } else if (fieldPath === "talents" || fieldPath.startsWith("talents.")) {
        if (fieldPath === "talents") {
          // Direct array replacement
          updateData["system.talents"] = value;
        } else {
          // talents.X updates (talents is an ArrayField, like weapons)
          const pathParts = fieldPath.split(".");
          const talentIndex = parseInt(pathParts[1], 10);

          if (!isNaN(talentIndex)) {
            const talents = [...((this.actor as any).system.talents || [])];
            const currentTalentsLength = talents.length;

            if (pathParts.length === 2) {
              // Adding a new talent or replacing entire talent object (talents.0)
              talents[talentIndex] = value;

              // If adding a new talent (index >= current length), deduct XP
              if (talentIndex >= currentTalentsLength && value.tier) {
                const cost = 5 * value.tier;
                const currentAvailableXp = (this.actor as any).system.experience?.availableXp || 0;
                const currentTotalXp = (this.actor as any).system.experience?.totalXp || 0;

                // Check if there's enough XP
                if (currentAvailableXp >= cost) {
                  updateData["system.experience.availableXp"] = currentAvailableXp - cost;
                  updateData["system.experience.totalXp"] = currentTotalXp - cost;
                } else {
                  console.warn(
                    `Character Sheet | Not enough XP to purchase talent. Required: ${cost}, Available: ${currentAvailableXp}`
                  );
                  return; // Don't add talent if not enough XP
                }
              }
            } else if (pathParts.length > 2) {
              // Updating a talent property (talents.0.name)
              const propertyName = pathParts[2];
              talents[talentIndex] = {
                ...talents[talentIndex],
                [propertyName]: value,
              };
            }
            updateData["system.talents"] = talents;
          }
        }
      } else {
        // Handle characteristic updates with XP cost
        if (fieldPath.startsWith("system.characteristics.")) {
          const charName = fieldPath.split(".")[2];
          const newRating = value;
          const currentRating = (this.actor as any).system.characteristics[charName] || 0;

          // If increasing a characteristic, deduct XP
          if (newRating > currentRating) {
            const cost = calculateCharacteristicCost(newRating);
            const currentAvailableXp = (this.actor as any).system.experience?.availableXp || 0;
            const currentTotalXp = (this.actor as any).system.experience?.totalXp || 0;

            if (currentAvailableXp >= cost) {
              updateData[fieldPath] = newRating;
              updateData["system.experience.availableXp"] = currentAvailableXp - cost;
              updateData["system.experience.totalXp"] = currentTotalXp - cost;
            } else {
              console.warn(
                `Character Sheet | Not enough XP to increase ${charName} to ${newRating}. Required: ${cost}, Available: ${currentAvailableXp}`
              );
              return; // Don't increase characteristic if not enough XP
            }
          } else {
            updateData[fieldPath] = newRating;
          }
        } else {
          updateData[fieldPath] = value;

          // Sync biography illustration to actor portrait
          if (fieldPath === "system.biography.illustration") {
            updateData["img"] = value;
          }
        }
      }
    }

    (this.actor as any).update(updateData);
  }

  private handleOpenRoller(skillData: any): void {
    // Check if this is a weapon roll (has weaponName) or a skill roll (has skillPath)
    if (skillData.weaponName) {
      new WeaponRollerDialog(
        skillData.weaponName,
        skillData.skillName,
        skillData.proficiencyDice,
        skillData.abilityDice,
        skillData.damageFormula,
        skillData.brawn,
        skillData.critThreshold
      ).render(true);
    } else {
      new DiceRollerDialog(
        skillData.skillName,
        skillData.abilityDice,
        skillData.proficiencyDice
      ).render(true);
    }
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

  private handleEditImage = async (fieldPath: string): Promise<void> => {
    const current = (foundry as any).utils.getProperty((this.actor as any)._source, fieldPath);
    const defaultArtwork =
      (this.actor as any).constructor.getDefaultArtwork?.((this.actor as any)._source) ?? {};
    const defaultImage = (foundry as any).utils.getProperty(defaultArtwork, fieldPath);

    const fp = new (foundry as any).applications.apps.FilePicker.implementation({
      current,
      type: "image",
      redirectToRoot: defaultImage ? [defaultImage] : [],
      callback: (path: string) => {
        const updateData: any = { [fieldPath]: path };
        // Also update actor portrait if updating the biography illustration
        if (fieldPath === "system.biography.illustration") {
          updateData["img"] = path;
        }
        (this.actor as any).update(updateData);
      },
      position: {
        top: (this.position as any).top + 40,
        left: (this.position as any).left + 10,
      },
      document: this.actor,
    });
    await fp.browse();
  };
}

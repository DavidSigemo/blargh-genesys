import { createRoot, Root } from "react-dom/client";
import React from "react";
import { DiceRollerDialog } from "../dialogs/dice-roller";
import { WeaponRollerDialog } from "../dialogs/weapon-roller";
import { CharacterSheet } from "../../components/character/CharacterSheet";
import { ErrorBoundary } from "../../components/ErrorBoundary";
import { calculateCharacteristicCost, calculateSkillRankCostRange } from "../../utils/xpCalculator";
import { SystemData } from "../../types/actor";

/**
 * The player character sheet. React owns the sheet's DOM: Foundry renders the
 * window frame, and every render (including re-renders after the actor
 * updates) passes fresh props to the same React root.
 */
export class GenesysCharacterSheet extends foundry.applications.sheets.ActorSheetV2<
  Actor<SystemData>
> {
  static DEFAULT_OPTIONS: foundry.applications.api.ApplicationV2.DefaultOptions = {
    classes: ["genesys", "sheet", "actor", "player"],
    position: { width: 1200, height: 1200 },
    window: { resizable: true },
    // React writes changes with actor.update(), so the form never submits.
    form: { submitOnChange: false, closeOnSubmit: false },
  };

  private reactRoot: Root | null = null;

  get title(): string {
    return `${this.actor.name} - Character`;
  }

  // React renders the content, so there is no HTML to produce.
  protected async _renderHTML(): Promise<null> {
    return null;
  }

  protected _replaceHTML(_result: unknown, content: HTMLElement): void {
    if (!this.reactRoot) {
      const mount = document.createElement("div");
      mount.className = "genesys-character-sheet";
      content.replaceChildren(mount);
      this.reactRoot = createRoot(mount);
    }

    this.reactRoot.render(
      React.createElement(
        ErrorBoundary,
        null,
        React.createElement(CharacterSheet, {
          actor: this.actor,
          onUpdateField: this.handleUpdateField.bind(this),
          onOpenRoller: this.handleOpenRoller.bind(this),
          onAddSkill: this.handleAddSkill.bind(this),
          onRemoveSkill: this.handleRemoveSkill.bind(this),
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

  private handleUpdateField(payload: {
    fieldPath: string;
    value: any;
    isRankToggle?: boolean;
  }): void {
    const { fieldPath, value, isRankToggle } = payload;
    const system = this.actor.system;

    const updateData: Record<string, unknown> = {};

    if (isRankToggle) {
      // Get current rank to check if we're decreasing it
      const pathParts = fieldPath.split(".");
      let currentRank = 0;
      if (pathParts.length === 5) {
        const [, , category, skillKey] = pathParts;
        currentRank = system.skills?.[category]?.[skillKey]?.rank || 0;
      }

      // If clicking the same rank, decrease by 1; otherwise set to new rank
      const finalRank = currentRank === value ? Math.max(0, value - 1) : value;

      // Handle XP cost for skill rank increase
      if (finalRank > currentRank) {
        const pathParts = fieldPath.split(".");
        const [, , category, skillKey] = pathParts;
        const skill = system.skills?.[category]?.[skillKey];
        const isCareer = skill?.career || false;
        const cost = calculateSkillRankCostRange(currentRank, finalRank, isCareer);
        const currentAvailableXp = system.experience?.availableXp || 0;
        const currentTotalXp = system.experience?.totalXp || 0;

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
            const weapons = [...(system.weapons || [])];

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
            const talents = [...(system.talents || [])];
            const currentTalentsLength = talents.length;

            if (pathParts.length === 2) {
              // Adding a new talent or replacing entire talent object (talents.0)
              talents[talentIndex] = value;

              // If adding a new talent (index >= current length), deduct XP
              if (talentIndex >= currentTalentsLength && value.tier) {
                const cost = 5 * value.tier;
                const currentAvailableXp = system.experience?.availableXp || 0;
                const currentTotalXp = system.experience?.totalXp || 0;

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
          const currentRating = system.characteristics?.[charName] || 0;

          // If increasing a characteristic, deduct XP
          if (newRating > currentRating) {
            const cost = calculateCharacteristicCost(newRating);
            const currentAvailableXp = system.experience?.availableXp || 0;
            const currentTotalXp = system.experience?.totalXp || 0;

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

    this.actor.update(updateData);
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
    this.actor.update({ [fieldPath]: skillData });
  }

  private handleRemoveSkill(payload: { fieldPath: string }): void {
    const { fieldPath } = payload;

    // For deletion within SchemaField, set to null
    this.actor.update({ [fieldPath]: null }).catch((err: unknown) => {
      console.error("Character Sheet | skill removal update failed:", err);
    });
  }

  private handleEditImage = async (fieldPath: string): Promise<void> => {
    const source = this.actor._source;
    const current = foundry.utils.getProperty(source, fieldPath);
    const defaultArtwork = (this.actor.constructor as typeof Actor).getDefaultArtwork(source);
    const defaultImage = foundry.utils.getProperty(defaultArtwork, fieldPath);

    const fp = new foundry.applications.apps.FilePicker.implementation({
      current: typeof current === "string" ? current : undefined,
      type: "image",
      redirectToRoot: typeof defaultImage === "string" && defaultImage ? [defaultImage] : [],
      callback: (path: string) => {
        const updateData: Record<string, unknown> = { [fieldPath]: path };
        // Also update actor portrait if updating the biography illustration
        if (fieldPath === "system.biography.illustration") {
          updateData["img"] = path;
        }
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

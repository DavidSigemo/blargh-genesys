import { createRoot, Root } from "react-dom/client";
import React from "react";
import { DiceRollerDialog } from "../dialogs/dice-roller";
import { WeaponRollerDialog } from "../dialogs/weapon-roller";
import { CharacterSheet } from "../../components/character/CharacterSheet";
import { ErrorBoundary } from "../../components/ErrorBoundary";
import { calculateCharacteristicCost, calculateSkillRankCostRange } from "../../utils/xpCalculator";
import { getCareerApplicationUpdates, getCareerRemovalUpdates } from "../../utils/careerUtils";
import {
  getArchetypeApplicationUpdates,
  getArchetypeRemovalUpdates,
} from "../../utils/archetypeUtils";
import { Actor, SystemData } from "../../types/actor";
import { Career } from "@/types/career";
import { Archetype } from "@/types/archetype";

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
          onRemoveCareer: this.handleRemoveCareer.bind(this),
          onRemoveArchetype: this.handleRemoveArchetype.bind(this),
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
    const defaultArtwork = this.actor.getDefaultArtwork(source);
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

  private async handleApplyCareer(careerItem: Item<Record<string, unknown>>): Promise<void> {
    const careerSystem = careerItem.system as Record<string, unknown>;
    const careerSkills = (careerSystem.careerSkills as string[]) || [];

    if (careerSkills.length === 0) {
      ui.notifications?.warn("This career has no skills available to select.");
      return;
    }

    // Create skill options for the dialog
    const skillOptions = careerSkills
      .map((skill) => `<option value="${skill}">${skill}</option>`)
      .join("");

    const selectCount = Math.min(4, careerSkills.length);

    const result = await foundry.applications.api.DialogV2.wait({
      window: { title: "Select Career Skills" },
      content: `
        <div style="padding: 12px;">
          <p>Select ${selectCount} skills for your career (${careerItem.name}):</p>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 12px;">
            ${Array.from({ length: selectCount })
              .map(
                (_, i) =>
                  `<div>
                <label for="skill-${i}" style="display: block; margin-bottom: 4px;">Skill ${i + 1}:</label>
                <select id="skill-${i}" name="skill-${i}" style="width: 100%; padding: 6px; border-radius: 3px; border: 1px solid #505050; background-color: #2a2a2a; color: #fff;">
                  <option value="">-- Select --</option>
                  ${skillOptions}
                </select>
              </div>`
              )
              .join("")}
          </div>
        </div>
      `,
      buttons: [
        {
          action: "apply",
          label: "Apply Career",
          icon: "fa-solid fa-check",
          default: true,
          callback: (_event, button) => {
            const form = button.form;
            if (!form) return null;
            const selected = Array.from({ length: selectCount })
              .map((_, i) => {
                const select = form.elements.namedItem(`skill-${i}`);
                return select instanceof HTMLSelectElement ? select.value : null;
              })
              .filter((skill): skill is string => skill !== null && skill.length > 0);

            if (selected.length !== selectCount) {
              ui.notifications?.error(`Please select ${selectCount} different skills.`);
              return false;
            }

            const uniqueSkills = new Set(selected);
            if (uniqueSkills.size !== selectCount) {
              ui.notifications?.error("Please select different skills for each slot.");
              return false;
            }

            return selected;
          },
        },
        { action: "cancel", label: "Cancel", icon: "fa-solid fa-times" },
      ],
      rejectClose: false,
    });

    if (Array.isArray(result)) {
      const updates = getCareerApplicationUpdates(
        this.actor.system as Record<string, unknown>,
        careerItem,
        result
      );
      await this.actor.update(updates);
      ui.notifications?.info(`Career "${careerItem.name}" applied successfully!`);
    }
  }

  private async handleRemoveCareer(): Promise<void> {
    const careerName = this.actor.system.career || "Career";
    const confirmed = await foundry.applications.api.DialogV2.confirm({
      window: { title: "Remove Career" },
      content: `<p>Are you sure you want to remove your ${careerName}?</p>`,
    });

    const careerItem = this.actor.items.find((item) => item.type === "career") as
      Career | undefined;
    if (confirmed) {
      const updates = getCareerRemovalUpdates(this.actor.system, careerItem);
      await this.actor.deleteEmbeddedDocuments("Item", [careerItem?.id || ""]);
      await this.actor.update(updates);
      ui.notifications?.info("Career removed.");
    }
  }

  private async handleApplyArchetype(archetypeItem: Item<Record<string, unknown>>): Promise<void> {
    console.log("handleApplyArchetype called for:", archetypeItem.name);

    const archetypeSystem = archetypeItem.system as Record<string, unknown>;
    const startingSkills = archetypeSystem.startingSkills as Record<string, unknown>;
    const skillsList = (startingSkills?.skills as string[]) || [];
    const archetypeSkillOptions = (startingSkills?.skillOptions as string[]) || [];
    const ranksEach = (startingSkills?.ranksEach as number) || 1;
    const chooseFromNonCareer = (startingSkills?.chooseFromNonCareerSkills as number) || 0;

    console.log("Archetype config:", {
      name: archetypeItem.name,
      skillsList,
      archetypeSkillOptions,
      ranksEach,
      chooseFromNonCareer,
    });

    // Handle archetype with skill options to choose from
    if (archetypeSkillOptions.length > 0) {
      console.log("Archetype skill options detected - showing skill selection dialog");

      const skillOptions = archetypeSkillOptions
        .map((skill) => `<option value="${skill}">${skill}</option>`)
        .join("");

      const result = await foundry.applications.api.DialogV2.wait({
        window: { title: "Select Archetype Skill" },
        content: `
          <div style="padding: 12px;">
            <p>Select a skill to gain ${ranksEach} rank(s) in:</p>
            <div style="margin-top: 12px;">
              <label for="skill-select" style="display: block; margin-bottom: 8px;">Skill:</label>
              <select id="skill-select" name="skill" style="width: 100%; padding: 6px; border-radius: 3px; border: 1px solid #505050; background-color: #2a2a2a; color: #fff;">
                <option value="">-- Select a skill --</option>
                ${skillOptions}
              </select>
            </div>
          </div>
        `,
        buttons: [
          {
            action: "apply",
            label: "Apply Archetype",
            icon: "fa-solid fa-check",
            default: true,
            callback: (_event, button) => {
              const form = button.form;
              if (!form) return null;
              const select = form.elements.namedItem("skill");
              const selectedSkill = select instanceof HTMLSelectElement ? select.value : null;

              console.log("Selected skill:", selectedSkill);

              if (!selectedSkill || selectedSkill.length === 0) {
                ui.notifications?.error("Please select a skill.");
                return false;
              }

              return [selectedSkill];
            },
          },
          { action: "cancel", label: "Cancel", icon: "fa-solid fa-times" },
        ],
        rejectClose: false,
      });

      if (Array.isArray(result)) {
        const updates = getArchetypeApplicationUpdates(
          this.actor.system as Record<string, unknown>,
          archetypeItem,
          result
        );
        await this.actor.update(updates);
        ui.notifications?.info(`Archetype "${archetypeItem.name}" applied successfully!`);
      }
    } // Special case: Average Human allows selecting skills from all non-career skills
    else if (archetypeItem.name === "Average Human" && chooseFromNonCareer > 0) {
      console.log("Average Human detected - showing skill selection dialog");

      // Collect all non-career skills from the actor
      const actorSystem = this.actor.system as Record<string, unknown>;
      const allSkills: string[] = [];
      const skillsByCategory = (actorSystem.skills as Record<string, Record<string, any>>) || {};

      Object.entries(skillsByCategory).forEach(([category, categorySkills]) => {
        console.log("Processing skill category:", category);
        if (typeof categorySkills !== "object" || categorySkills === null) return;
        Object.entries(categorySkills).forEach(([_skillKey, skill]: [string, any]) => {
          if (typeof skill === "object" && skill !== null && !skill.career) {
            const skillName = skill.name as string;
            if (skillName) {
              allSkills.push(skillName);
              console.log("Added non-career skill:", skillName);
            }
          }
        });
      });

      console.log("Total non-career skills found:", allSkills.length, allSkills);

      if (allSkills.length === 0) {
        ui.notifications?.warn("No non-career skills available to select.");
        return;
      }

      const skillOptions = allSkills
        .map((skill) => `<option value="${skill}">${skill}</option>`)
        .join("");

      console.log("Opening dialog with", chooseFromNonCareer, "skill slots");

      const result = await foundry.applications.api.DialogV2.wait({
        window: { title: "Select Starting Skills" },
        content: `
          <div style="padding: 12px;">
            <p>Select ${chooseFromNonCareer} non-career skill(s) to gain a rank in:</p>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 12px;">
              ${Array.from({ length: chooseFromNonCareer })
                .map(
                  (_, i) => `
              <div>
                <label for="skill-${i}" style="display: block; margin-bottom: 4px;">Skill ${i + 1}:</label>
                <select id="skill-${i}" name="skill-${i}" style="width: 100%; padding: 6px; border-radius: 3px; border: 1px solid #505050; background-color: #2a2a2a; color: #fff;">
                  <option value="">-- Select --</option>
                  ${skillOptions}
                </select>
              </div>
              `
                )
                .join("")}
            </div>
          </div>
        `,
        buttons: [
          {
            action: "apply",
            label: "Apply Archetype",
            icon: "fa-solid fa-check",
            default: true,
            callback: (_event, button) => {
              const form = button.form;
              if (!form) return null;
              const selected = Array.from({ length: chooseFromNonCareer })
                .map((_, i) => {
                  const select = form.elements.namedItem(`skill-${i}`);
                  return select instanceof HTMLSelectElement ? select.value : null;
                })
                .filter((skill): skill is string => skill !== null && skill.length > 0);

              console.log("Selected skills:", selected);

              if (selected.length !== chooseFromNonCareer) {
                ui.notifications?.error(`Please select ${chooseFromNonCareer} different skills.`);
                return false;
              }

              const uniqueSkills = new Set(selected);
              if (uniqueSkills.size !== chooseFromNonCareer) {
                ui.notifications?.error("Please select different skills for each slot.");
                return false;
              }

              return selected;
            },
          },
          { action: "cancel", label: "Cancel", icon: "fa-solid fa-times" },
        ],
        rejectClose: false,
      });

      console.log("Dialog result:", result);

      if (Array.isArray(result)) {
        const updates = getArchetypeApplicationUpdates(
          this.actor.system as Record<string, unknown>,
          archetypeItem,
          result
        );
        await this.actor.update(updates);
        ui.notifications?.info(`Archetype "${archetypeItem.name}" applied successfully!`);
      }
    } else if (skillsList.length > 0) {
      console.log("Applying archetype with predefined skills");
      // For archetypes with predefined skills, apply them
      const updates = getArchetypeApplicationUpdates(
        this.actor.system as Record<string, unknown>,
        archetypeItem
      );
      await this.actor.update(updates);
      ui.notifications?.info(`Archetype "${archetypeItem.name}" applied successfully!`);
    } else {
      console.log("Applying archetype without special skill handling");
      // For other archetypes with no special handling, apply directly
      const updates = getArchetypeApplicationUpdates(
        this.actor.system as Record<string, unknown>,
        archetypeItem
      );
      await this.actor.update(updates);
      ui.notifications?.info(`Archetype "${archetypeItem.name}" applied successfully!`);
    }
  }

  private async handleRemoveArchetype(): Promise<void> {
    const archetypeName = this.actor.system.species || "Archetype";
    const confirmed = await foundry.applications.api.DialogV2.confirm({
      window: { title: "Remove Archetype" },
      content: `<p>Are you sure you want to remove your ${archetypeName}?</p>`,
    });

    const archetypeItem = this.actor.items.find((item) => item.type === "archetype") as
      Archetype | undefined;

    if (confirmed) {
      const updates = getArchetypeRemovalUpdates(this.actor.system, archetypeItem);
      await this.actor.deleteEmbeddedDocuments("Item", [archetypeItem?.id || ""]);
      await this.actor.update(updates);
      ui.notifications?.info("Archetype removed.");
    }
  }

  protected async _onDrop(event: DragEvent): Promise<boolean> {
    // Check if we dropped an item BEFORE the parent handles it
    const data = event.dataTransfer?.getData("text/plain");

    if (data) {
      try {
        const dragData = JSON.parse(data);
        console.log("Character Sheet | Drag data:", dragData);

        if (dragData.type === "Item" && dragData.uuid) {
          // Try to get the item from the drag data
          const item = (await fromUuid(dragData.uuid)) as Item<Record<string, unknown>> | null;
          console.log("Character Sheet | Dropped item:", item?.name, "type:", item?.type);

          // If it's a career item, handle it ourselves and manually add to actor
          if (item && item.type === "career") {
            console.log("Character Sheet | Applying career:", item.name);
            await this.handleApplyCareer(item);
            // Manually add the item to the actor
            await this.actor.createEmbeddedDocuments("Item", [item.toObject()]);
            return true;
          }

          // If it's an archetype item, handle it ourselves and manually add to actor
          if (item && item.type === "archetype") {
            console.log("Character Sheet | Applying archetype:", item.name);
            await this.handleApplyArchetype(item);
            // Manually add the item to the actor
            await this.actor.createEmbeddedDocuments("Item", [item.toObject()]);
            return true;
          }
        }
      } catch (err) {
        console.error("Character Sheet | Drop error:", err);
      }
    }

    // For all other items, let parent handle the drop
    return await super._onDrop(event);
  }
}

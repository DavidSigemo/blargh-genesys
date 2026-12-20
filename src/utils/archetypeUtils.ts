import { PlayerSystemData } from "@/types/actor";
import { Archetype } from "@/types/archetype";

/**
 * Applies an archetype to an actor by updating:
 * - Characteristics
 * - Wound/Strain thresholds
 * - Starting XP
 * - Starting skills
 * - Archetype abilities
 */
export function getArchetypeApplicationUpdates(
  actorSystem: Record<string, unknown>,
  archetypeItem: Item<Record<string, unknown>>,
  selectedSkills?: string[]
): Record<string, unknown> {
  const archetypeSystem = archetypeItem.system as Record<string, unknown>;
  const archetypeName = archetypeItem.name;

  const updates: Record<string, unknown> = {
    "system.species": archetypeName,
  };

  // Apply characteristics
  const characteristics = archetypeSystem.characteristics as Record<string, number>;
  if (characteristics) {
    Object.entries(characteristics).forEach(([char, value]) => {
      updates[`system.characteristics.${char}`] = value;
    });
  }

  // Apply soak value from the brawn characteristic
  const soakValue = characteristics?.brawn;
  if (soakValue !== undefined) {
    updates["system.soakValue"] = soakValue;
  }

  // Apply wound and strain thresholds
  const woundThreshold = archetypeSystem.woundThresholdBase as number;
  const strainThreshold = archetypeSystem.strainThresholdBase as number;
  if (woundThreshold !== undefined) {
    updates["system.wounds.threshold"] = woundThreshold;
  }
  if (strainThreshold !== undefined) {
    updates["system.strain.threshold"] = strainThreshold;
  }

  // Apply starting XP
  const startingXp = archetypeSystem.startingExperience as number;
  if (startingXp !== undefined) {
    updates["system.experience.availableXp"] = startingXp;
    updates["system.experience.totalXp"] = startingXp;
  }

  // Apply starting skills
  const startingSkills = archetypeSystem.startingSkills as Record<string, unknown>;
  if (startingSkills) {
    const skillsList = (startingSkills.skills as string[]) || [];
    const ranksEach = (startingSkills.ranksEach as number) || 1;
    const skillsToAdd = selectedSkills || skillsList;

    const skills = (actorSystem.skills as Record<string, Record<string, any>>) || {};

    Object.keys(skills).forEach((category) => {
      if (typeof skills[category] !== "object" || skills[category] === null) return;

      Object.keys(skills[category]).forEach((skillKey) => {
        const skillData = skills[category][skillKey];
        if (typeof skillData !== "object" || skillData === null) return;

        const skillName = skillData.name as string;

        // Add ranks to selected skills
        if (skillsToAdd.includes(skillName)) {
          updates[`system.skills.${category}.${skillKey}.rank`] = ranksEach;
        }
      });
    });
    updates[`system.chosenArchetypeSkills`] = skillsToAdd;
  }

  // Apply archetype ability
  const ability = archetypeSystem.ability as Record<string, unknown>;
  if (ability && ability.name) {
    const abilityText = `${ability.name}: ${ability.description || ""}`.trim();
    updates["system.biography.archetypeAbilities"] = abilityText;
  }

  return updates;
}

/**
 * Removes an archetype from an actor
 */
export function getArchetypeRemovalUpdates(
  actorSystem: PlayerSystemData,
  archetypeItem?: Archetype
): Record<string, unknown> {
  const startingXp = archetypeItem?.system.startingExperience;
  const startingSkills = actorSystem.chosenArchetypeSkills;
  const ranksToRemove = archetypeItem?.system.startingSkills?.ranksEach || 1;
  const skills = (actorSystem.skills as Record<string, Record<string, any>>) || {};
  const brawn = archetypeItem?.system.characteristics?.brawn;
  const newSoakValue = (actorSystem.soakValue || 0) - (brawn || 0);

  const updates: Record<string, unknown> = {
    "system.species": "",
    "system.biography.archetypeAbilities": "",
    "system.chosenArchetypeSkills": [],
    "system.experience.availableXp": (actorSystem.experience?.availableXp || 0) - (startingXp || 0),
    "system.experience.totalXp": (actorSystem.experience?.totalXp || 0) - (startingXp || 0),
    "system.wounds.threshold": 0,
    "system.strain.threshold": 0,
    "system.characteristics.brawn": 2,
    "system.characteristics.agility": 2,
    "system.characteristics.intellect": 2,
    "system.characteristics.cunning": 2,
    "system.characteristics.willpower": 2,
    "system.characteristics.presence": 2,
    "system.soakValue": newSoakValue < 0 ? 0 : newSoakValue,
  };

  Object.keys(skills).forEach((category) => {
    if (typeof skills[category] !== "object" || skills[category] === null) return;

    Object.keys(skills[category]).forEach((skillKey) => {
      const skillData = skills[category][skillKey];
      const skillName = skillData.name as string;
      if (startingSkills?.includes(skillName)) {
        updates[`system.skills.${category}.${skillKey}.rank`] = skillData.rank - ranksToRemove || 0;
      }
    });
  });

  return updates;
}

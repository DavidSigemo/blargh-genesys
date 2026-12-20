import { Career } from "@/types/career";
import { PlayerSystemData } from "@/types/actor";

/**
 * Applies a career to an actor by:
 * 1. Setting the career name in system.career
 * 2. Marking all career skills as career: true
 * 3. Giving rank 1 in selected skills
 */
export function getCareerApplicationUpdates(
  actorSystem: Record<string, unknown>,
  careerItem: Item<Record<string, unknown>>,
  selectedSkills: string[]
): Record<string, unknown> {
  const careerSystem = careerItem.system as Record<string, unknown>;
  const careerSkills = (careerSystem.careerSkills as string[]) || [];
  const careerName = careerItem.name;

  const updates: Record<string, unknown> = {
    "system.career": careerName,
  };

  const skills = (actorSystem.skills as Record<string, Record<string, any>>) || {};

  // For each skill category
  Object.keys(skills).forEach((category) => {
    if (typeof skills[category] !== "object" || skills[category] === null) return;

    Object.keys(skills[category]).forEach((skillKey) => {
      const skillData = skills[category][skillKey];
      if (typeof skillData !== "object" || skillData === null) return;

      const skillName = skillData.name as string;

      // Mark all career skills as career: true
      if (careerSkills.includes(skillName)) {
        updates[`system.skills.${category}.${skillKey}.career`] = true;
      }

      // Give rank 1 in selected skills
      if (selectedSkills.includes(skillName)) {
        updates[`system.skills.${category}.${skillKey}.rank`] = skillData.rank + 1;
      }
    });
  });

  // Track which skills were chosen from the career (after processing all categories)
  updates[`system.chosenCareerSkills`] = selectedSkills;

  return updates;
}

/**
 * Removes a career from an actor
 */
export function getCareerRemovalUpdates(
  actorSystem: PlayerSystemData,
  careerItem: Career | undefined
): Record<string, unknown> {
  const updates: Record<string, unknown> = {
    "system.career": "",
    "system.chosenCareerSkills": [],
  };

  const skills = (actorSystem.skills as Record<string, Record<string, any>>) || {};
  const skillRanksToRemove = actorSystem.chosenCareerSkills || [];
  const careerSkills = (careerItem?.system.careerSkills as string[]) || [];

  Object.keys(skills).forEach((category) => {
    if (typeof skills[category] !== "object" || skills[category] === null) return;

    Object.keys(skills[category]).forEach((skillKey) => {
      const skillData = skills[category][skillKey];
      const skillName = skillData.name as string;
      if (careerSkills.includes(skillName)) {
        updates[`system.skills.${category}.${skillKey}.career`] = false;
      }
      if (skillRanksToRemove.includes(skillName)) {
        updates[`system.skills.${category}.${skillKey}.rank`] = skillData.rank - 1 || 0;
      }
    });
  });

  return updates;
}

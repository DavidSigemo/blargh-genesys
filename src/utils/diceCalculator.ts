interface Skill {
  characteristic: string;
  rank?: number;
}

interface CharacteristicValue {
  [key: string]: number;
}

export interface SkillWithDice extends Skill {
  charValue: number;
  totalDice: number;
  proficiencyDice: number;
  abilityDice: number;
}

export function calculateDicePools(
  skills: Record<string, Record<string, Skill | null>>,
  characteristics: CharacteristicValue
): Record<string, Record<string, SkillWithDice>> {
  const result: Record<string, Record<string, SkillWithDice>> = {};

  Object.entries(skills || {}).forEach(([category, categorySkills]) => {
    result[category] = {};
    Object.entries(categorySkills).forEach(([skillKey, skill]) => {
      if (!skill) return;

      const charValue = characteristics[skill.characteristic] || 0;
      const skillRank = skill.rank || 0;

      const totalDice = Math.max(charValue, skillRank);
      const proficiencyDice = Math.min(charValue, skillRank);
      const abilityDice = totalDice - proficiencyDice;

      result[category][skillKey] = {
        ...skill,
        charValue,
        totalDice,
        proficiencyDice,
        abilityDice,
      };
    });
  });

  return result;
}

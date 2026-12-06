import { Archetype } from "@/types/archetype";
import { Talent } from "@/types/talent";

export function calculateCharacteristicCost(newRating: number): number {
  return 10 * newRating;
}

export function calculateSkillRankCost(newRank: number, isCareer: boolean): number {
  if (isCareer) {
    return 5 * newRank;
  } else {
    return 5 * newRank + 5;
  }
}

export function calculateSkillRankCostRange(
  fromRank: number,
  toRank: number,
  isCareer: boolean
): number {
  let totalCost = 0;
  for (let r = fromRank + 1; r <= toRank; r++) {
    totalCost += calculateSkillRankCost(r, isCareer);
  }
  return totalCost;
}

/**
 * Calculate the total XP cost for a talent
 * For ranked talents: 5 * tier per rank
 * For non-ranked talents: 5 * tier
 */
export function calculateTalentCost(talent: Talent): number {
  if (talent.ranked) {
    // Ranked talents cost 5 * tier per rank
    return 5 * talent.tier * talent.ranks;
  } else {
    // Non-ranked talents cost 5 * tier once
    return 5 * talent.tier;
  }
}

export function calculateSpentXp(
  characteristics: Record<string, number>,
  skills: Record<string, Record<string, any>>,
  talents: Talent[],
  archetype?: Archetype,
  chosenCareerSkills?: Array<string>,
  chosenArchetypeSkills?: Array<string>,
): number {
  let spent = 0;

  // Characteristics: cost = 10 * rating for each rating above 2
  if (characteristics) {
    // If archetype has characteristic values, use them as the base for cost calculation instead of 2
    const baseCharacteristics = archetype?.system.characteristics || {};
    for (const [name, rating] of Object.entries(characteristics)) {
      if (typeof rating === 'number') {
        const baseRating = baseCharacteristics[name] || 2;
        if (rating > baseRating) {
          for (let r = baseRating + 1; r <= rating; r++) {
            spent += 10 * r;
          }
        }
      }
    }
  }

  // Skills: sum of rank costs for each skill
  if (skills) {
    // Combine chosen career and archetype skills with a count for each occurrence
    const chosenSkillsCount: Record<string, number> = {};
    for (const skill of chosenCareerSkills || []) {
      chosenSkillsCount[skill] = (chosenSkillsCount[skill] || 0) + 1;
    }
    for (const skill of chosenArchetypeSkills || []) {
      chosenSkillsCount[skill] = (chosenSkillsCount[skill] || 0) + 1;
    }
    for (const category of Object.values(skills)) {
      if (typeof category === 'object' && category !== null) {
        for (const skill of Object.values(category)) {
          if (typeof skill === 'object' && skill !== null && 'rank' in skill && 'career' in skill) {
            const skillData = skill as any;
            const rank = skillData.rank || 0;
            const isCareer = skillData.career || false;

            // Don't count ranks for skills that are chosen as career or archetype skills
            // Skip counting n ranks for skills per chosenSkillsCount
            const skipRanks = chosenSkillsCount[skillData.name] || 0;

            for (let r = 1; r <= rank; r++) {
              if (r <= skipRanks) continue;
              spent += calculateSkillRankCost(r, isCareer);
            }
          }
        }
      }
    }
  }

  // Talents: calculate using the talent cost function
  if (talents && Array.isArray(talents)) {
    for (const talent of talents) {
      if (talent) {
        spent += calculateTalentCost(talent);
      }
    }
  }

  return spent;
}

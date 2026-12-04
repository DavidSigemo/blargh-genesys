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

export function calculateSpentXp(
  characteristics: Record<string, number>,
  skills: Record<string, Record<string, any>>,
  talents: Talent[]
): number {
  let spent = 0;

  // Characteristics: cost = 10 * rating for each rating above 2
  if (characteristics) {
    for (const [, rating] of Object.entries(characteristics)) {
      if (typeof rating === 'number' && rating > 2) {
        for (let r = 3; r <= rating; r++) {
          spent += 10 * r;
        }
      }
    }
  }

  // Skills: sum of rank costs for each skill
  if (skills) {
    for (const category of Object.values(skills)) {
      if (typeof category === 'object' && category !== null) {
        for (const skill of Object.values(category)) {
          if (typeof skill === 'object' && skill !== null && 'rank' in skill && 'career' in skill) {
            const skillData = skill as any;
            const rank = skillData.rank || 0;
            const isCareer = skillData.career || false;
            for (let r = 1; r <= rank; r++) {
              spent += calculateSkillRankCost(r, isCareer);
            }
          }
        }
      }
    }
  }

  // Talents: 5 * tier for each talent
  if (talents && Array.isArray(talents)) {
    for (const talent of talents) {
      if (talent && talent.tier) {
        spent += 5 * talent.tier;
      }
    }
  }

  return spent;
}

import { Talent } from "@/types/talent";

export function calculateEffectiveTier(
  talent: Talent,
  rankIndex: number
): number {
  return Math.min(5, talent.tier + (talent.ranked ? rankIndex - 1 : 0));
}

export function calculateTalentCounts(talents: Talent[]): number[] {
  const counts = [0, 0, 0, 0, 0, 0];

  if (!talents || !Array.isArray(talents)) {
    return counts;
  }

  for (const talent of talents) {
    if (!talent) continue;

    if (talent.ranked) {
      for (let rankNumber = 1; rankNumber <= talent.ranks; rankNumber++) {
        const effectiveTierValue = calculateEffectiveTier(talent, rankNumber);
        if (effectiveTierValue >= 0 && effectiveTierValue < counts.length) {
          counts[effectiveTierValue]++;
        }
      }
    } else {
      // Unranked talents count as 1 at their tier
      if (talent.tier >= 1 && talent.tier <= 5) {
        counts[talent.tier]++;
      }
    }
  }
  return counts;
}

export function groupTalentsByTier(
  talents: Talent[]
): Map<number, Talent[]> {
  const talentsByTier = new Map<number, Talent[]>();
  for (let tier = 1; tier <= 5; tier++) {
    talentsByTier.set(tier, []);
  }
  for (const talent of talents) {
    const talentsAtTier = talentsByTier.get(talent.tier);
    if (talentsAtTier) {
      talentsAtTier.push(talent);
    }
  }
  return talentsByTier;
}

export function getDisabledReasonForTier(
  tier: number,
  counts: number[],
  xp: number
): string | null {
  const xpCost = 5 * tier;
  if (xp < xpCost) {
    return `Need ${xpCost - xp} more XP (cost: ${xpCost} XP)`;
  }
  if (tier >= 2) {
    const previousTierCount = counts[tier - 1];
    const currentTierCount = counts[tier];
    if (previousTierCount < currentTierCount + 2) {
      const talentsNeeded = currentTierCount + 2 - previousTierCount;
      return `Need ${talentsNeeded} more Tier ${tier - 1} talents (have ${previousTierCount}, need ${currentTierCount + 2})`;
    }
  }
  return null;
}

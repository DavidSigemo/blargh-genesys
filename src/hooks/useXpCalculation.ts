import { useEffect } from "react";
import { calculateSpentXp } from "../utils/xpCalculator";

interface UseXpCalculationProps {
  characteristics: Record<string, number>;
  skills: Record<string, Record<string, any>>;
  talents: any[];
  availableXp: number;
  currentTotalXp: number;
  onUpdateField: (payload: { fieldPath: string; value: any }) => void;
}

export function useXpCalculation({
  characteristics,
  skills,
  talents,
  availableXp,
  currentTotalXp,
  onUpdateField,
}: UseXpCalculationProps): void {
  useEffect(() => {
    const spentXp = calculateSpentXp(characteristics, skills, talents);
    const expectedTotalXp = spentXp + availableXp;

    // Only update if there's a discrepancy
    if (currentTotalXp !== expectedTotalXp) {
      onUpdateField({ fieldPath: "system.experience.totalXp", value: expectedTotalXp });
    }
  }, [characteristics, skills, talents, availableXp, currentTotalXp, onUpdateField]);
}

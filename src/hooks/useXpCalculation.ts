import { useEffect } from "react";
import { calculateSpentXp } from "../utils/xpCalculator";
import { Archetype } from "@/types/archetype";

interface UseXpCalculationProps {
  characteristics: Record<string, number>;
  skills: Record<string, Record<string, any>>;
  talents: any[];
  availableXp: number;
  currentTotalXp: number;
  onUpdateField: (payload: { fieldPath: string; value: any }) => void;
  archetype?: Archetype;
  chosenCareerSkills?: string[];
  chosenArchetypeSkills?: string[];
}

export function useXpCalculation({
  characteristics,
  skills,
  talents,
  availableXp,
  currentTotalXp,
  onUpdateField,
  archetype,
  chosenCareerSkills,
  chosenArchetypeSkills,
}: UseXpCalculationProps): void {
  useEffect(() => {
    const spentXp = calculateSpentXp(
      characteristics,
      skills,
      talents,
      archetype,
      chosenCareerSkills,
      chosenArchetypeSkills
    );
    const expectedTotalXp = spentXp + availableXp;

    // Only update if there's a discrepancy
    if (currentTotalXp !== expectedTotalXp) {
      onUpdateField({ fieldPath: "system.experience.totalXp", value: expectedTotalXp });
    }
  }, [
    characteristics,
    skills,
    talents,
    availableXp,
    currentTotalXp,
    onUpdateField,
    chosenCareerSkills,
    chosenArchetypeSkills,
    archetype,
  ]);
}

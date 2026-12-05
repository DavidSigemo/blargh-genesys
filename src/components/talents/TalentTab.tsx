import { useMemo, useState } from "react";
import { Talent } from "@/types/talent";
import { calculateTalentCounts, groupTalentsByTier, getDisabledReasonForTier } from "./talentUtils";
import { TalentTierAccordion } from "./TalentTierAccordion";
import styles from "./TalentTab.module.css";

interface TalentTabProps {
  talents: Talent[];
  availableXp: number;
  onUpdateField: (payload: { fieldPath: string; value: any }) => void;
}

export function TalentTab({ talents = [], availableXp = 0, onUpdateField }: TalentTabProps) {
  const [expandedTiers, setExpandedTiers] = useState<Set<number>>(
    new Set([1])
  );

  const counts = useMemo(
    () => calculateTalentCounts(talents),
    [talents]
  );

  const talentsByTier = useMemo(
    () => groupTalentsByTier(talents),
    [talents]
  );

  // Calculate starting index for each tier (for proper updating of talents array)
  const getTalentStartIndex = (tier: number): number => {
    let startIndex = 0;
    for (let t = 1; t < tier; t++) {
      startIndex += (talentsByTier.get(t) || []).length;
    }
    return startIndex;
  };

  const toggleTier = (tier: number) => {
    const newExpandedTiers = new Set(expandedTiers);
    if (newExpandedTiers.has(tier)) {
      newExpandedTiers.delete(tier);
    } else {
      newExpandedTiers.add(tier);
    }
    setExpandedTiers(newExpandedTiers);
  };

  const handleAddTalent = (tier: number) => {
    onUpdateField({
      fieldPath: `talents.${talents?.length || 0}`,
      value: {
        name: `New Tier ${tier} Talent`,
        tier: tier,
        activation: false,
        ranked: false,
        ranks: 0,
        rules: ""
      }
    });
  };

  return (
    <div className={styles.talentTab}>
      <div className={styles.talentsAccordion}>
        {[1, 2, 3, 4, 5].map((tier) => {
          const tierTalents = talentsByTier.get(tier) || [];
          const isExpanded = expandedTiers.has(tier);
          const disabledReason = getDisabledReasonForTier(tier, counts, availableXp);
          const canPurchase = !disabledReason;
          const talentStartIndex = getTalentStartIndex(tier);

          return (
            <TalentTierAccordion
              key={tier}
              tier={tier}
              talents={tierTalents}
              isExpanded={isExpanded}
              canPurchase={canPurchase}
              disabledReason={disabledReason}
              onToggleTier={toggleTier}
              onAddTalent={handleAddTalent}
              onUpdateField={onUpdateField}
              totalTalents={talents?.length || 0}
              talentStartIndex={talentStartIndex}
              availableXp={availableXp}
            />
          );
        })}
      </div>
    </div>
  );
}

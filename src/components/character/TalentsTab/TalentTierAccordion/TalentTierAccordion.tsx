import { useContext } from "react";
import { Talent } from "@/types/talent";
import { TalentsList } from "@/components/character/TalentsTab/TalentsList/TalentsList";
import { AddTalentSection } from "@/components/character/TalentsTab/AddTalentSection/AddTalentSection";
import styles from "./TalentTierAccordion.module.css";
import { PermissionGate } from "@/components/shared/PermissionGate";
import { PlayerContext } from "@/context/PlayerContext";
import { DocumentOwnershipLevelEnum } from "@/types/documentOwnershipLevel";

interface TalentTierAccordionProps {
  tier: number;
  talents: Talent[];
  isExpanded: boolean;
  canPurchase: boolean;
  disabledReason: string | null;
  onToggleTier: (tier: number) => void;
  onAddTalent: (tier: number) => void;
  onUpdateField: (payload: { fieldPath: string; value: any }) => void;
  talentStartIndex: number;
  availableXp: number;
}

export function TalentTierAccordion({
  tier,
  talents,
  isExpanded,
  canPurchase,
  disabledReason,
  onToggleTier,
  onAddTalent,
  onUpdateField,
  talentStartIndex,
  availableXp,
}: TalentTierAccordionProps) {
  const { actor } = useContext(PlayerContext) || {};
  return (
    <div className={styles.accordionItem}>
      <div className={styles.accordionHeader} onClick={() => onToggleTier(tier)}>
        <span className={styles.accordionToggle}>{isExpanded ? "▼" : "▶"}</span>
        <span className={styles.accordionTitle}>
          Tier {tier} ({talents.length})
        </span>
      </div>

      {isExpanded && (
        <div className={styles.accordionContent}>
          <TalentsList
            talents={talents}
            availableXp={availableXp}
            onUpdateField={onUpdateField}
            startingIndex={talentStartIndex}
          />
          <PermissionGate actor={actor!} required={DocumentOwnershipLevelEnum.Owner}>
            <AddTalentSection
              tier={tier}
              canPurchase={canPurchase}
              disabledReason={disabledReason}
              onAddTalent={() => onAddTalent(tier)}
            />
          </PermissionGate>
        </div>
      )}
    </div>
  );
}

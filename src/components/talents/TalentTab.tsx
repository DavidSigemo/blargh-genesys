import { useMemo, useState } from "react";
import { Talent } from "@/types/talent";
import { calculateTalentCounts, groupTalentsByTier, getDisabledReasonForTier } from "./talentUtils";
import styles from "./TalentTab.module.css";

interface TalentTabProps {
  talents: Talent[];
  availableXp: number;
  totalXp: number;
  onUpdateField: (payload: { fieldPath: string; value: any }) => void;
}

export function TalentTab({ talents = [], availableXp = 0, totalXp = 0, onUpdateField }: TalentTabProps) {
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

  const toggleTier = (tier: number) => {
    const newExpandedTiers = new Set(expandedTiers);
    if (newExpandedTiers.has(tier)) {
      newExpandedTiers.delete(tier);
    } else {
      newExpandedTiers.add(tier);
    }
    setExpandedTiers(newExpandedTiers);
  };

  return (
    <div className={styles.talentTab}>
      <div className={styles.pyramidCounts}>
        <div className={styles.countsRow}>
          {[1, 2, 3, 4, 5].map((tier) => (
            <div key={tier} className={styles.countItem}>
              <span className={styles.countTier}>T{tier}</span>
              <span className={styles.countValue}>{counts[tier]}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.xpDisplay}>
        <div className={styles.xpItem}>
          <span className={styles.xpLabel}>Available XP:</span>
          <span className={styles.xpValue}>{availableXp}</span>
        </div>
        <div className={styles.xpItem}>
          <span className={styles.xpLabel}>Total XP:</span>
          <span className={styles.xpValue}>{totalXp}</span>
        </div>
      </div>

      <div className={styles.talentsAccordion}>
        {[1, 2, 3, 4, 5].map((tier) => {
          const tierTalents = talentsByTier.get(tier) || [];
          const isExpanded = expandedTiers.has(tier);
          const disabledReason = getDisabledReasonForTier(tier, counts, availableXp);
          const canPurchase = !disabledReason;

          return (
            <div key={tier} className={styles.accordionItem}>
              <div
                className={styles.accordionHeader}
                onClick={() => toggleTier(tier)}
              >
                <span className={styles.accordionToggle}>
                  {isExpanded ? "▼" : "▶"}
                </span>
                <span className={styles.accordionTitle}>
                  Tier {tier} ({tierTalents.length})
                </span>
              </div>

              {isExpanded && (
                <div className={styles.accordionContent}>
                  {tierTalents.length === 0 ? (
                    <p className={styles.noTalents}>No talents acquired</p>
                  ) : (
                    <div className={styles.talentsList}>
                      {tierTalents.map((talent, talentIndex) => (
                        <div key={talentIndex} className={styles.talentItem}>
                          <div className={styles.talentHeader}>
                            <span className={styles.talentName}>
                              {talent.name}
                            </span>
                            {talent.ranked && (
                              <span className={styles.talentRanked}>
                                Ranked x{talent.ranks}
                              </span>
                            )}
                            {talent.activation && (
                              <span className={styles.talentActivation}>
                                Active
                              </span>
                            )}
                          </div>
                          <p className={styles.talentRules}>
                            {talent.rules}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className={styles.addTalentContainer}>
                    <button
                      type="button"
                      className={styles.addTalentBtn}
                      onClick={() => onUpdateField({
                        fieldPath: `talents.${talents?.length || 0}`,
                        value: {
                          name: `New Tier ${tier} Talent`,
                          tier: tier,
                          activation: false,
                          ranked: false,
                          ranks: 0,
                          rules: ""
                        }
                      })}
                      disabled={!canPurchase}
                      title={
                        disabledReason || "Add a talent of this tier"
                      }
                    >
                      + Add Tier {tier} Talent ({5 * tier} XP)
                    </button>
                    {disabledReason && (
                      <p className={styles.disabledReason}>
                        {disabledReason}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

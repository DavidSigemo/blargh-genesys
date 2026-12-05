import styles from "./TalentTab.module.css";

interface AddTalentSectionProps {
  tier: number;
  canPurchase: boolean;
  disabledReason: string | null;
  onAddTalent: () => void;
  totalTalents: number;
}

export function AddTalentSection({
  tier,
  canPurchase,
  disabledReason,
  onAddTalent,
  totalTalents
}: AddTalentSectionProps) {
  return (
    <div className={styles.addTalentContainer}>
      <button
        type="button"
        className={styles.addTalentBtn}
        onClick={onAddTalent}
        disabled={!canPurchase}
        title={disabledReason || "Add a talent of this tier"}
      >
        + Add Tier {tier} Talent ({5 * tier} XP)
      </button>
      {disabledReason && (
        <p className={styles.disabledReason}>
          {disabledReason}
        </p>
      )}
    </div>
  );
}

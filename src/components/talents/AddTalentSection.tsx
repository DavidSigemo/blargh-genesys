import styles from "./TalentTab.module.css";
import { Button } from "../../elements/Button/Button";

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
      <Button
        variant="primary"
        size="lg"
        onClick={onAddTalent}
        disabled={!canPurchase}
        title={disabledReason || "Add a talent of this tier"}
      >
        + Add Tier {tier} Talent ({5 * tier} XP)
      </Button>
      {disabledReason && (
        <p className={styles.disabledReason}>
          {disabledReason}
        </p>
      )}
    </div>
  );
}

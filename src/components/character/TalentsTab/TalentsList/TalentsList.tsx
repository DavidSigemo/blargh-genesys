import { Talent } from "@/types/talent";
import { calculateTalentCost } from "@/utils/xpCalculator";
import { TalentItem } from "@/components/character/TalentsTab/TalentItem/TalentItem";
import styles from "./TalentsList.module.css";

interface TalentsListProps {
  talents: Talent[];
  availableXp: number;
  onUpdateField: (payload: { fieldPath: string; value: any }) => void;
  startingIndex?: number;
}

export function TalentsList({ talents, availableXp, onUpdateField, startingIndex = 0 }: TalentsListProps) {
  // Create a delete handler for each talent using the local index
  const createDeleteHandler = (localIndex: number) => {
    return () => {
      // Calculate the XP cost of the talent being deleted
      const deletedTalent = talents[localIndex];

      if (!deletedTalent) {
        console.error('Cannot delete talent: talent not found at index', localIndex);
        return;
      }

      const refundedXp = calculateTalentCost(deletedTalent);

      // Create new array without the deleted talent
      const newTalents = talents.filter((_, i) => i !== localIndex);

      // Update both the talents array and refund the XP
      onUpdateField({
        fieldPath: "talents",
        value: newTalents
      });

      // Refund the XP back to available XP
      onUpdateField({
        fieldPath: "system.experience.availableXp",
        value: availableXp + refundedXp
      });
    };
  };

  if (talents.length === 0) {
    return <p className={styles.noTalents}>No talents acquired</p>;
  }

  return (
    <div className={styles.talentsList}>
      {talents.map((talent, talentIndex) => (
        <TalentItem
          key={talentIndex}
          talent={talent}
          talentIndex={startingIndex + talentIndex}
          onUpdateField={onUpdateField}
          onDeleteTalent={createDeleteHandler(talentIndex)}
        />
      ))}
    </div>
  );
}

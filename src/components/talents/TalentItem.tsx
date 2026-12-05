import { useState } from "react";
import { Talent } from "@/types/talent";
import { TalentEditDialog } from "./TalentEditDialog";
import styles from "./TalentTab.module.css";

interface TalentItemProps {
  talent: Talent;
  talentIndex: number;
  onUpdateField: (payload: { fieldPath: string; value: any }) => void;
  onDeleteTalent: () => void;
}

export function TalentItem({ talent, talentIndex, onUpdateField, onDeleteTalent }: TalentItemProps) {
  const [showEditDialog, setShowEditDialog] = useState(false);

  const handleSaveEdit = (updatedTalent: Talent) => {
    onUpdateField({
      fieldPath: `talents.${talentIndex}`,
      value: updatedTalent
    });
    setShowEditDialog(false);
  };

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this talent?")) {
      onDeleteTalent();
    }
  };

  return (
    <>
      <div className={styles.talentItem}>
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
          <div className={styles.talentActions}>
            <button
              type="button"
              className={styles.talentActionBtn}
              onClick={() => setShowEditDialog(true)}
              title="Edit talent"
            >
              ✎
            </button>
            <button
              type="button"
              className={styles.talentActionBtn}
              onClick={handleDelete}
              title="Delete talent"
            >
              ✕
            </button>
          </div>
        </div>
        {talent.rules && (
          <p className={styles.talentRules}>
            {talent.rules}
          </p>
        )}
      </div>

      {showEditDialog && (
        <TalentEditDialog
          talent={talent}
          onSave={handleSaveEdit}
          onCancel={() => setShowEditDialog(false)}
        />
      )}
    </>
  );
}

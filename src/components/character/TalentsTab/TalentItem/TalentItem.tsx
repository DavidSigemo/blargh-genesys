import { useContext, useState } from "react";
import { Talent } from "@/types/talent";
import { TalentEditDialog } from "../TalentEditDialog/TalentEditDialog";
import styles from "./TalentItem.module.css";
import { Button } from "@/elements/Button/Button";
import { PermissionGate } from "@/components/shared/PermissionGate";
import { PlayerContext } from "@/context/PlayerContext";
import { DocumentOwnershipLevelEnum } from "@/types/documentOwnershipLevel";

interface TalentItemProps {
  talent: Talent;
  talentIndex: number;
  onUpdateField: (payload: { fieldPath: string; value: any }) => void;
  onDeleteTalent: () => void;
}

export function TalentItem({
  talent,
  talentIndex,
  onUpdateField,
  onDeleteTalent,
}: TalentItemProps) {
  const { actor } = useContext(PlayerContext) || {};
  const [showEditDialog, setShowEditDialog] = useState(false);

  const handleSaveEdit = (updatedTalent: Talent) => {
    onUpdateField({
      fieldPath: `talents.${talentIndex}`,
      value: updatedTalent,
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
          <span className={styles.talentName}>{talent.name}</span>
          {talent.ranked && <span className={styles.talentRanked}>Ranked x{talent.ranks}</span>}
          {talent.activation && <span className={styles.talentActivation}>Active</span>}
          <div className={styles.talentActions}>
            <PermissionGate actor={actor!} required={DocumentOwnershipLevelEnum.Owner}>
              <Button square size="sm" onClick={() => setShowEditDialog(true)} title="Edit talent">
                ✎
              </Button>
              <Button square size="sm" onClick={handleDelete} title="Delete talent">
                ✕
              </Button>
            </PermissionGate>
          </div>
        </div>
        {talent.rules && <p className={styles.talentRules}>{talent.rules}</p>}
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

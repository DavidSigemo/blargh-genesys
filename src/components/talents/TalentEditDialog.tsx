import { useState } from "react";
import { Talent } from "@/types/talent";
import styles from "./TalentTab.module.css";

interface TalentEditDialogProps {
  talent: Talent;
  onSave: (talent: Talent) => void;
  onCancel: () => void;
}

export function TalentEditDialog({ talent, onSave, onCancel }: TalentEditDialogProps) {
  const [formData, setFormData] = useState<Talent>(talent);

  const handleInputChange = (field: keyof Talent, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    if (!formData.name.trim()) {
      alert("Talent name cannot be empty");
      return;
    }
    onSave(formData);
  };

  return (
    <div className={styles.dialogOverlay} onClick={onCancel}>
      <div className={styles.dialogContent} onClick={e => e.stopPropagation()}>
        <h2 className={styles.dialogTitle}>Edit Talent</h2>

        <div className={styles.formGroup}>
          <label htmlFor="talent-name">Name</label>
          <input
            id="talent-name"
            type="text"
            value={formData.name}
            onChange={e => handleInputChange("name", e.target.value)}
            className={styles.formInput}
            placeholder="Talent name"
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="talent-tier">Tier</label>
          <select
            id="talent-tier"
            value={formData.tier}
            onChange={e => handleInputChange("tier", parseInt(e.target.value))}
            className={styles.formInput}
            disabled
          >
            {[1, 2, 3, 4, 5].map(tier => (
              <option key={tier} value={tier}>Tier {tier}</option>
            ))}
          </select>
          <p className={styles.formHint}>Tier cannot be changed after creation</p>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={formData.ranked}
              onChange={e => handleInputChange("ranked", e.target.checked)}
              className={styles.formCheckbox}
            />
            Ranked
          </label>
          <p className={styles.formHint}>If checked, this talent can be purchased multiple times</p>
        </div>

        {formData.ranked && (
          <div className={styles.formGroup}>
            <label htmlFor="talent-ranks">Number of Ranks</label>
            <input
              id="talent-ranks"
              type="number"
              min="1"
              max="5"
              value={formData.ranks}
              onChange={e => handleInputChange("ranks", parseInt(e.target.value))}
              className={styles.formInput}
            />
          </div>
        )}

        <div className={styles.formGroup}>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={formData.activation}
              onChange={e => handleInputChange("activation", e.target.checked)}
              className={styles.formCheckbox}
            />
            Active (Requires Activation)
          </label>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="talent-rules">Rules / Description</label>
          <textarea
            id="talent-rules"
            value={formData.rules}
            onChange={e => handleInputChange("rules", e.target.value)}
            className={styles.formTextarea}
            placeholder="Describe what this talent does..."
            rows={4}
          />
        </div>

        <div className={styles.dialogActions}>
          <button
            type="button"
            onClick={handleSave}
            className={styles.buttonPrimary}
          >
            Save Changes
          </button>
          <button
            type="button"
            onClick={onCancel}
            className={styles.buttonSecondary}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

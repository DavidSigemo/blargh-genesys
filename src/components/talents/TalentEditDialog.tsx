import { useState } from "react";
import { Talent } from "@/types/talent";
import styles from "./TalentTab.module.css";
import { Button } from "../../elements/Button/Button";
import { Field } from "../../elements/Field/Field";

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

        <div className={styles.formFields}>
          <Field label="Name">
            <input
              id="talent-name"
              type="text"
              value={formData.name}
              onChange={e => handleInputChange("name", e.target.value)}
              className={styles.formInput}
              placeholder="Talent name"
            />
          </Field>

          <Field label="Tier" hint="Tier cannot be changed after creation">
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
          </Field>

          <Field label="Ranked" hint="If checked, this talent can be purchased multiple times" inline>
            <input
              type="checkbox"
              checked={formData.ranked}
              onChange={e => handleInputChange("ranked", e.target.checked)}
            />
          </Field>

          {formData.ranked && (
            <Field label="Number of Ranks">
              <input
                id="talent-ranks"
                type="number"
                min="1"
                max="5"
                value={formData.ranks}
                onChange={e => handleInputChange("ranks", parseInt(e.target.value))}
                className={styles.formInput}
              />
            </Field>
          )}

          <Field label="Active (Requires Activation)" inline>
            <input
              type="checkbox"
              checked={formData.activation}
              onChange={e => handleInputChange("activation", e.target.checked)}
            />
          </Field>

          <Field label="Rules / Description">
            <textarea
              id="talent-rules"
              value={formData.rules}
              onChange={e => handleInputChange("rules", e.target.value)}
              className={styles.formTextarea}
              placeholder="Describe what this talent does..."
              rows={4}
            />
          </Field>
        </div>

        <div className={styles.dialogActions}>
          <Button variant="primary" size="lg" onClick={handleSave} className={styles.dialogButton}>
            Save Changes
          </Button>
          <Button size="lg" onClick={onCancel} className={styles.dialogButton}>
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
}

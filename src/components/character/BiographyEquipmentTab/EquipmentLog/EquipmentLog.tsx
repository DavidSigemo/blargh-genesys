import { Field } from "@/elements/Field/Field";
import { Panel } from "@/elements/Panel/Panel";
import { TextInput } from "@/elements/TextInput/TextInput";
import { TextArea } from "@/elements/TextArea/TextArea";
import styles from "./EquipmentLog.module.css";
import { useState } from "react";

export interface EquipmentLogProps {
  equipment?: {
    money?: string;
    weaponsArmor?: string;
    personalGear?: string;
  };
  handleUpdateField: (fieldPath: string, value: any) => void;
}

export function EquipmentLog({
  equipment: initialEquipment,
  handleUpdateField,
}: EquipmentLogProps) {
  const [draftValues, setDraftValues] = useState<Record<string, string>>(() => ({}));

  const getDraftValue = (key: string, fallback: string = "") => {
    return draftValues[key] ?? fallback;
  };

  const setDraftValue = (key: string, value: string) => {
    setDraftValues((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const equipment = initialEquipment || {};

  return (
    <Panel title="Equipment Log" bodyClassName={styles.fieldStack}>
      <Field label="Money">
        <TextInput
          className={styles.input}
          value={getDraftValue("money", equipment.money || "")}
          onChange={(value) => setDraftValue("money", value)}
          onCommit={(value) => handleUpdateField("system.biography.equipment.money", value)}
          placeholder="Enter amount..."
        />
      </Field>
      <Field label="Weapons & Armor">
        <TextArea
          className={styles.textarea}
          value={getDraftValue("weaponsArmor", equipment.weaponsArmor || "")}
          onChange={(value) => setDraftValue("weaponsArmor", value)}
          onCommit={(value) => handleUpdateField("system.biography.equipment.weaponsArmor", value)}
          placeholder="List your weapons and armor..."
          rows={5}
        />
      </Field>
      <Field label="Personal Gear">
        <TextArea
          className={styles.textarea}
          value={getDraftValue("personalGear", equipment.personalGear || "")}
          onChange={(value) => setDraftValue("personalGear", value)}
          onCommit={(value) => handleUpdateField("system.biography.equipment.personalGear", value)}
          placeholder="List your personal gear..."
          rows={5}
        />
      </Field>
    </Panel>
  );
}

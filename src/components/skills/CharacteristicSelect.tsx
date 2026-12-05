import { Select } from "../../elements/Select/Select";
import styles from "./SkillRow.module.css";

interface CharacteristicSelectProps {
  characteristic: string;
  characteristics: string[];
  isEditable?: boolean;
  onChange?: (fieldPath: string, value: string) => void;
  fieldPath?: string;
}

const charNameMap: Record<string, string> = {
  brawn: "Brawn",
  agility: "Agility",
  intellect: "Intellect",
  cunning: "Cunning",
  willpower: "Willpower",
  presence: "Presence",
};

export function CharacteristicSelect({
  characteristic,
  characteristics,
  isEditable = false,
  onChange,
  fieldPath,
}: CharacteristicSelectProps) {
  if (isEditable && onChange && fieldPath) {
    return (
      <Select
        aria-label="Characteristic"
        className={styles["skillCharacteristicSelect"]}
        value={characteristic}
        options={characteristics.map((char) => ({
          value: char,
          label: charNameMap[char] || char.substring(0, 3),
        }))}
        onCommit={(value) => onChange(fieldPath, value)}
      />
    );
  }

  return (
    <span title={characteristic}>
      {charNameMap[characteristic] || characteristic.substring(0, 3)}
    </span>
  );
}

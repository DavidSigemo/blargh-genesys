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
      <select
        className={styles["skillCharacteristicSelect"]}
        value={characteristic}
        onChange={(e) => onChange(fieldPath, e.target.value)}
      >
        {characteristics.map((char) => (
          <option key={char} value={char}>
            {charNameMap[char] || char.substring(0, 3)}
          </option>
        ))}
      </select>
    );
  }

  return (
    <span title={characteristic}>
      {charNameMap[characteristic] || characteristic.substring(0, 3)}
    </span>
  );
}

import { Archetype } from "@/types/archetype";
import styles from "./ArchetypeSheet.module.css";

interface ArchetypeSheetProps {
  item: Item<Record<string, unknown>>;
}

export function ArchetypeSheet({ item }: ArchetypeSheetProps) {
  const archetypeItem = item as Archetype;
  const system = archetypeItem.system;

  const startingSkills = system.startingSkills;
  const skills = startingSkills.skills;
  const skillOptions = startingSkills.skillOptions;

  return (
    <div className={styles.archetypeSheet}>
      <h2>{item.name}</h2>

      <div className={styles.section}>
        <label className={styles.label}>
          <strong>Description:</strong>
        </label>
        <p className={styles.textarea}>{String(system.description || "")}</p>
      </div>

      <div className={styles.section}>
        <label className={styles.label}>
          <strong>Characteristics:</strong>
        </label>
        <p className={styles.textarea}>
          {Object.entries((system.characteristics as Record<string, number>) || {})
            .map(([key, value]) => {
              const formattedKey = key.charAt(0).toUpperCase() + key.slice(1);
              return `${formattedKey}: ${value}`;
            })
            .join(", ")}
        </p>
      </div>

      <div className={styles.section}>
        <label className={styles.label}>
          <strong>Wound Threshold:</strong>
        </label>
        <p className={styles.textarea}>{String(system.woundThresholdBase || 0)}</p>
      </div>

      <div className={styles.section}>
        <label className={styles.label}>
          <strong>Strain Threshold:</strong>
        </label>
        <p className={styles.textarea}>{String(system.strainThresholdBase || 0)}</p>
      </div>

      <div className={styles.section}>
        <label className={styles.label}>
          <strong>Starting Experience:</strong>
        </label>
        <p className={styles.textarea}>{String(system.startingExperience || 0)}</p>
      </div>

      <div className={styles.section}>
        <label className={styles.label}>
          <strong>Starting Skills:</strong>
        </label>
        <p>{String((system.startingSkills as Record<string, unknown>)?.description || "")}</p>
        {skills.length > 0 && <p className={styles.textarea}>{(skills || []).join(", ")}</p>}
        {skillOptions.length > 0 && (
          <p className={styles.textarea}>{(skillOptions || []).join(", ")}</p>
        )}
      </div>

      <div className={styles.section}>
        <label className={styles.label}>
          <strong>Ability:</strong>
        </label>
        <p className={styles.textarea}>
          <span className={styles.abilityName}>{system.ability.name}</span>
          <br />
          {system.ability.description}
        </p>
      </div>
    </div>
  );
}

import styles from "./ArchetypeSheet.module.css";

interface ArchetypeSheetProps {
  item: Item<Record<string, unknown>>;
}

export function ArchetypeSheet({ item }: ArchetypeSheetProps) {
  const system = item.system as Record<string, unknown>;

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
            .map(([key, value]) => `${key}: ${value}`)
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
        <p className={styles.textarea}>
          {((system.startingSkills as Record<string, unknown>)?.skills as string[] || []).join(", ")}
        </p>
      </div>

      <div className={styles.section}>
        <label className={styles.label}>
          <strong>Ability:</strong>
        </label>
        <p className={styles.textarea}>{String((system.ability as Record<string, unknown>)?.name || "")}</p>
        <p className={styles.textarea}>{String((system.ability as Record<string, unknown>)?.description || "")}</p>
      </div>
    </div>
  );
}

import styles from "./CareerSheet.module.css";

interface CareerSheetProps {
  item: Item<Record<string, unknown>>;
}

export function CareerSheet({ item }: CareerSheetProps) {
  const system = item.system as Record<string, unknown>;

  return (
    <div className={styles.careerSheet}>
      <h2>{item.name}</h2>

      <div className={styles.section}>
        <label className={styles.label}>
          <strong>Description:</strong>
        </label>
        <p className={styles.textarea}>{(system.description as string) || ""}</p>
      </div>

      <div className={styles.section}>
        <label className={styles.label}>
          <strong>Career Skills: (choose four)</strong>
        </label>
        <p className={styles.textarea}>{((system.careerSkills as string[]) || []).join(", ")}</p>
      </div>
    </div>
  );
}

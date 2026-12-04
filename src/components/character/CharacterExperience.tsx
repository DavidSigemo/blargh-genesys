import { Experience } from "@/types/experience";
import styles from "./CharacterExperience.module.css";
interface CharacterExperienceProps {
  experience: Experience;
  onChangeAvailableXp: (amount: number) => void;
}

export function CharacterExperience({ experience, onChangeAvailableXp }: CharacterExperienceProps) {
  const spentXp = experience.totalXp - experience.availableXp;

  return (
    <div className={styles.experienceSection}>
      <div className={styles.experienceBoxes}>
        <div className={styles.experienceBox}>
          <label>Total Experience</label>
          <div className={styles.experienceValue}>{experience.totalXp}</div>
        </div>

        <div className={styles.experienceBox}>
          <label>Available Experience</label>
          <input
            type="number"
            value={experience.availableXp}
            onChange={(e) => onChangeAvailableXp(Number(e.target.value))}
            min="0"
          />
        </div>

        <div className={styles.experienceBox}>
          <label>Spent Experience</label>
          <div className={styles.experienceValue}>{spentXp}</div>
        </div>
      </div>
    </div>
  );
}

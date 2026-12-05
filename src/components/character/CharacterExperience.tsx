import { useState } from "react";
import { Experience } from "@/types/experience";
import styles from "./CharacterExperience.module.css";
interface CharacterExperienceProps {
  experience: Experience;
  onAddXp: (amount: number) => void;
}

export function CharacterExperience({ experience, onAddXp }: CharacterExperienceProps) {
  const [xpToAdd, setXpToAdd] = useState("");
  const spentXp = experience.totalXp - experience.availableXp;

  const handleAddXp = () => {
    const amount = Number(xpToAdd);
    if (amount > 0) {
      onAddXp(amount);
      setXpToAdd("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAddXp();
    }
  };

  return (
    <div className={styles.experienceSection}>
      <div className={styles.experienceBoxes}>
        <div className={styles.experienceBox}>
          <label>Total Experience</label>
          <div className={styles.experienceValue}>{experience.totalXp}</div>
        </div>

        <div className={styles.experienceBox}>
          <div className={styles.availableXpBox}>
            <label>Available Experience</label>
            <div className={styles.experienceValue}>{experience.availableXp}</div>
          </div>
          <div className={styles.addXpSection}>
            <input
              type="number"
              value={xpToAdd}
              onChange={(e) => setXpToAdd(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="XP to add"
              min="0"
            />
            <button type="button" onClick={handleAddXp} className={styles.addXpButton}>
              Add XP
            </button>
          </div>
        </div>

        <div className={styles.experienceBox}>
          <label>Spent Experience</label>
          <div className={styles.experienceValue}>{spentXp}</div>
        </div>
      </div>
    </div>
  );
}

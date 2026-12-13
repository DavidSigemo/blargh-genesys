import { useState, useContext } from "react";
import { ActorContext } from "@/context/ActorContext";
import { Experience } from "@/types/experience";
import styles from "./CharacterExperience.module.css";
import { Button } from "../../elements/Button/Button";
import { Panel } from "../../elements/Panel/Panel";
import { useUserActorPermission } from "@/hooks/useUser";
import { DocumentOwnershipLevelEnum } from "@/types/documentOwnershipLevel";

interface CharacterExperienceProps {
  experience: Experience;
  onAddXp: (amount: number) => void;
}

export function CharacterExperience({ experience, onAddXp }: CharacterExperienceProps) {
  const { actor } = useContext(ActorContext) || {};
  const userPermission = useUserActorPermission({ actor: actor! });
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
    <Panel className={styles.experienceSection} bodyClassName={styles.experienceBoxes}>
      <Panel
        variant="inset"
        className={styles.experienceBox}
        bodyClassName={styles.experienceBoxBody}
      >
        <label>Total Experience</label>
        <div className={styles.experienceValue}>{experience.totalXp}</div>
      </Panel>

      <Panel
        variant="inset"
        className={styles.experienceBox}
        bodyClassName={styles.experienceBoxBody}
      >
        <div className={styles.availableXpBox}>
          <label>Available Experience</label>
          <div className={styles.experienceValue}>{experience.availableXp}</div>
        </div>
        <div className={styles.addXpSection}>
          <input
            type="number"
            aria-label="XP to add"
            value={xpToAdd}
            onChange={(e) => setXpToAdd(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="XP to add"
            min="0"
            disabled={userPermission < DocumentOwnershipLevelEnum.Owner}
          />
          <Button variant="primary" onClick={handleAddXp}>
            Add XP
          </Button>
        </div>
      </Panel>

      <Panel
        variant="inset"
        className={styles.experienceBox}
        bodyClassName={styles.experienceBoxBody}
      >
        <label>Spent Experience</label>
        <div className={styles.experienceValue}>{spentXp}</div>
      </Panel>
    </Panel>
  );
}

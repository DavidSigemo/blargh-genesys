import classNames from "classnames";
import styles from "./BaseDicePool.module.css";
import { Button } from "@/elements/Button/Button";

interface BaseDicePoolProps {
  proficiencyDice: number;
  abilityDice: number;
  isCustomRoll: boolean;
  onIncrementProficiency?: () => void;
  onIncrementAbility?: () => void;
  onDecrementProficiency?: () => void;
  onDecrementAbility?: () => void;
}

export function BaseDicePool({
  proficiencyDice,
  abilityDice,
  isCustomRoll,
  onIncrementProficiency,
  onIncrementAbility,
  onDecrementProficiency,
  onDecrementAbility,
}: BaseDicePoolProps) {
  return (
    <>
      <h3>Base Dice Pool</h3>
      <div className={styles.diceRow}>
        <div className={styles.diceGroup}>
          <label>Proficiency Dice</label>
          {isCustomRoll && (
            <div className={styles.diceInputGroup}>
              <Button square size="sm" onClick={onDecrementProficiency}>
                −
              </Button>
              <input
                type="number"
                className={styles.diceInput}
                value={proficiencyDice}
                min="0"
                readOnly
              />
              <Button square size="sm" onClick={onIncrementProficiency}>
                +
              </Button>
            </div>
          )}
          <span className={classNames(styles.diceInfo, styles.dieProficiency)}>
            {Array.from({ length: proficiencyDice }).map((_, i) => (
              <div key={`prof-${i}`} className={classNames(styles.dieIcon, styles.dieProficiency)}>
                l
              </div>
            ))}
          </span>
        </div>
        <div className={styles.diceGroup}>
          <label>Ability Dice</label>
          {isCustomRoll && (
            <div className={styles.diceInputGroup}>
              <Button square size="sm" onClick={onDecrementAbility}>
                −
              </Button>
              <input
                type="number"
                className={styles.diceInput}
                value={abilityDice}
                min="0"
                readOnly
              />
              <Button square size="sm" onClick={onIncrementAbility}>
                +
              </Button>
            </div>
          )}
          <span className={classNames(styles.diceInfo, styles.dieAbility)}>
            {Array.from({ length: abilityDice }).map((_, i) => (
              <div key={`abil-${i}`} className={classNames(styles.dieIcon, styles.dieAbility)}>
                k
              </div>
            ))}
          </span>
        </div>
      </div>
    </>
  );
}

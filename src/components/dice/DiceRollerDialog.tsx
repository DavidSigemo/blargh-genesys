import { useState } from 'react';
import { BaseDicePool } from './BaseDicePool';
import { AdditionalDiceModifier } from './AdditionalDiceModifier';
import styles from './DiceRollerDialog.module.css';

interface DiceRollerDialogProps {
  skillName: string;
  proficiencyDice: number;
  abilityDice: number;
  onRoll?: (payload: { additionalDice: Record<string, number> }) => void;
}

export function DiceRollerDialog({
  skillName,
  proficiencyDice,
  abilityDice,
  onRoll,
}: DiceRollerDialogProps) {
  const [additionalDice, setAdditionalDice] = useState({
    boost: 0,
    setback: 0,
    difficulty: 0,
    challenge: 0,
  });

  const incrementDice = (type: string) => {
    setAdditionalDice((prev) => ({
      ...prev,
      [type]: prev[type as keyof typeof prev] + 1,
    }));
  };

  const decrementDice = (type: string) => {
    setAdditionalDice((prev) => ({
      ...prev,
      [type]: Math.max(0, prev[type as keyof typeof prev] - 1),
    }));
  };

  const handleRollDice = () => {
    if (onRoll) {
      onRoll({ additionalDice });
    }
  };

  return (
    <div className={styles['diceRollerDialog']}>
      <h2>{skillName}</h2>

      <div className={styles['diceConfiguration']}>
        <BaseDicePool proficiencyDice={proficiencyDice} abilityDice={abilityDice} />

        <div className={styles['additionalDice']}>
          <h3>Additional Dice</h3>
          <div className={styles['diceRow']}>
            <AdditionalDiceModifier
              label="Boost Dice"
              diceType="boost"
              value={additionalDice.boost}
              onIncrement={incrementDice}
              onDecrement={decrementDice}
              diceInfo="d6 (Blue)"
            />
            <AdditionalDiceModifier
              label="Setback Dice"
              diceType="setback"
              value={additionalDice.setback}
              onIncrement={incrementDice}
              onDecrement={decrementDice}
              diceInfo="d6 (Black)"
            />
          </div>

          <div className={styles['diceRow']}>
            <AdditionalDiceModifier
              label="Difficulty Dice"
              diceType="difficulty"
              value={additionalDice.difficulty}
              onIncrement={incrementDice}
              onDecrement={decrementDice}
              diceInfo="d8 (Purple)"
            />
            <AdditionalDiceModifier
              label="Challenge Dice"
              diceType="challenge"
              value={additionalDice.challenge}
              onIncrement={incrementDice}
              onDecrement={decrementDice}
              diceInfo="d12 (Dark Red)"
            />
          </div>
        </div>
      </div>

      <div className={styles['diceActions']}>
        <button className={styles['btnPrimary']} onClick={handleRollDice} type="button">
          Roll Dice
        </button>
      </div>
    </div>
  );
}

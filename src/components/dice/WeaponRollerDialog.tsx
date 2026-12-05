import { useMemo, useState } from 'react';
import { BaseDicePool } from './BaseDicePool';
import { AdditionalDiceModifier } from './AdditionalDiceModifier';
import styles from './DiceRollerDialog.module.css';
import { Button } from '../../elements/Button/Button';

interface WeaponRollerDialogProps {
  weaponName: string;
  skillName: string;
  proficiencyDice: number;
  abilityDice: number;
  damageFormula: string;
  brawn: number;
  critThreshold: number;
  onRoll?: (payload: { additionalDice: Record<string, number> }) => void;
}

export function WeaponRollerDialog({
  weaponName,
  skillName,
  proficiencyDice,
  abilityDice,
  damageFormula,
  brawn,
  critThreshold,
  onRoll,
}: WeaponRollerDialogProps) {
  const [additionalDice, setAdditionalDice] = useState({
    boost: 0,
    setback: 0,
    difficulty: 0,
    challenge: 0,
  });

  const incrementDice = (type: "boost" | "setback" | "difficulty" | "challenge") => {
    setAdditionalDice((prev) => ({
      ...prev,
      [type]: prev[type as keyof typeof prev] + 1,
    }));
  };

  const decrementDice = (type: "boost" | "setback" | "difficulty" | "challenge") => {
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

  const boostDieString = useMemo(() => {
    return ' j '.repeat(additionalDice.boost);
  }, [additionalDice.boost]);

  const setbackDieString = useMemo(() => {
    return ' j '.repeat(additionalDice.setback);
  }, [additionalDice.setback]);

  const challengeDieString = useMemo(() => {
    return ' k '.repeat(additionalDice.challenge);
  }, [additionalDice.challenge]);

  const difficultyDieString = useMemo(() => {
    return ' l '.repeat(additionalDice.difficulty);
  }, [additionalDice.difficulty]);

  const baseDamage = useMemo(() => {
    const formula = damageFormula.trim();

    if (!formula || formula === '+') {
      return 0;
    }

    if (formula.startsWith('+')) {
      const modifier = parseInt(formula.substring(1));
      return !isNaN(modifier) ? brawn + modifier : 0;
    }

    const damage = parseInt(formula);
    return !isNaN(damage) ? damage : 0;
  }, [damageFormula, brawn]);

  return (
    <div className={styles['diceRollerDialog']}>
      <h2>{weaponName}</h2>

      <div className={styles['diceConfiguration']}>
        <div>
          <h4>{skillName} Roll</h4>
          <BaseDicePool proficiencyDice={proficiencyDice} abilityDice={abilityDice} />
        </div>

        <div style={{ margin: '12px 0', padding: '12px', background: '#3a3a3a', borderRadius: '3px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span>Base Damage:</span>
            <span style={{ color: '#d4af37' }}>
              {damageFormula.startsWith('+') ? `Brawn ${damageFormula} = ${baseDamage}` : baseDamage}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Crit Threshold:</span>
            <span style={{ color: '#d4af37' }}>{critThreshold} Advantages</span>
          </div>
        </div>

        <div className={styles['additionalDice']}>
          <h3>Additional Dice</h3>
          <div className={styles['diceRow']}>
            <AdditionalDiceModifier
              label="Boost Dice"
              diceType="boost"
              value={additionalDice.boost}
              displayValue={boostDieString}
              onIncrement={incrementDice}
              onDecrement={decrementDice}
            />
            <AdditionalDiceModifier
              label="Setback Dice"
              diceType="setback"
              value={additionalDice.setback}
              displayValue={setbackDieString}
              onIncrement={incrementDice}
              onDecrement={decrementDice}
            />
          </div>

          <div className={styles['diceRow']}>
            <AdditionalDiceModifier
              label="Difficulty Dice"
              diceType="difficulty"
              value={additionalDice.difficulty}
              displayValue={difficultyDieString}
              onIncrement={incrementDice}
              onDecrement={decrementDice}
            />
            <AdditionalDiceModifier
              label="Challenge Dice"
              diceType="challenge"
              value={additionalDice.challenge}
              displayValue={challengeDieString}
              onIncrement={incrementDice}
              onDecrement={decrementDice}
            />
          </div>
        </div>
      </div>

      <div className={styles['diceActions']}>
        <Button variant="primary" size="lg" onClick={handleRollDice}>
          Roll Attack
        </Button>
      </div>
    </div>
  );
}

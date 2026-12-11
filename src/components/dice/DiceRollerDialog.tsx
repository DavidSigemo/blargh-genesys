import { useMemo, useState } from "react";
import { BaseDicePool } from "./BaseDicePool";
import { AdditionalDiceModifier } from "./AdditionalDiceModifier";
import styles from "./DiceRollerDialog.module.css";
import { Button } from "../../elements/Button/Button";

interface DiceRollerDialogProps {
  skillName: string;
  proficiencyDice?: number;
  abilityDice?: number;
  isCustom?: boolean;
  onRoll?: (payload: {
    proficiencyDice: number;
    abilityDice: number;
    additionalDice: Record<string, number>;
  }) => void;
}

export function DiceRollerDialog({
  skillName,
  proficiencyDice,
  abilityDice,
  isCustom = false,
  onRoll,
}: DiceRollerDialogProps) {
  const isCustomRoll = isCustom;
  const [proficiencyDiceState, setProficiencyDice] = useState(proficiencyDice || 0);
  const [abilityDiceState, setAbilityDice] = useState(abilityDice || 0);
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

  const incrementProficiency = () => setProficiencyDice((prev) => prev + 1);
  const decrementProficiency = () => setProficiencyDice((prev) => Math.max(0, prev - 1));
  const incrementAbility = () => setAbilityDice((prev) => prev + 1);
  const decrementAbility = () => setAbilityDice((prev) => Math.max(0, prev - 1));

  const handleRollDice = () => {
    if (onRoll) {
      onRoll({
        proficiencyDice: proficiencyDiceState,
        abilityDice: abilityDiceState,
        additionalDice,
      });
    }
  };

  const boostDieString = useMemo(() => {
    return " j ".repeat(additionalDice.boost);
  }, [additionalDice.boost]);

  const setbackDieString = useMemo(() => {
    return " j ".repeat(additionalDice.setback);
  }, [additionalDice.setback]);

  const challengeDieString = useMemo(() => {
    return " k ".repeat(additionalDice.challenge);
  }, [additionalDice.challenge]);

  const difficultyDieString = useMemo(() => {
    return " l ".repeat(additionalDice.difficulty);
  }, [additionalDice.difficulty]);

  return (
    <div className={styles["diceRollerDialog"]}>
      <h2>{skillName}</h2>

      <div className={styles["diceConfiguration"]}>
        <BaseDicePool
          proficiencyDice={proficiencyDiceState}
          abilityDice={abilityDiceState}
          isCustomRoll={isCustomRoll}
          onIncrementProficiency={incrementProficiency}
          onDecrementProficiency={decrementProficiency}
          onIncrementAbility={incrementAbility}
          onDecrementAbility={decrementAbility}
        />

        <div className={styles["additionalDice"]}>
          <h3>Additional Dice</h3>
          <div className={styles["diceRow"]}>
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

          <div className={styles["diceRow"]}>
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

      <div className={styles["diceActions"]}>
        <Button variant="primary" size="lg" onClick={handleRollDice}>
          Roll Dice
        </Button>
      </div>
    </div>
  );
}

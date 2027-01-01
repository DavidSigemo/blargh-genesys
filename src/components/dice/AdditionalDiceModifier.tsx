import styles from './AdditionalDiceModifier.module.css';
import classNames from 'classnames';
import { Button } from '../../elements/Button/Button';

const DICE_TYPE = ["boost", "setback", "difficulty", "challenge"] as const;

interface AdditionalDiceModifierProps {
  label: string;
  diceType: typeof DICE_TYPE[number];
  value: number;
  displayValue: string;
  onIncrement: (diceType: typeof DICE_TYPE[number]) => void;
  onDecrement: (diceType: typeof DICE_TYPE[number]) => void;
}

export function AdditionalDiceModifier({
  label,
  diceType,
  value,
  displayValue,
  onIncrement,
  onDecrement,
}: AdditionalDiceModifierProps) {
  return (
    <div className={styles.diceModifier}>
      <label>{label}</label>
      <div className={styles.diceInputGroup}>
        <Button square size="sm" onClick={() => onDecrement(diceType)}>
          −
        </Button>

        <input type="number" className={styles.diceInput} value={value} min="0" readOnly />

        <Button square size="sm" onClick={() => onIncrement(diceType)}>
          +
        </Button>
      </div>
      <span className={classNames(styles.diceInfo, styles[diceType])}>{displayValue}</span>
    </div>
  );
}

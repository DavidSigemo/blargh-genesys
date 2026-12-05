import styles from './AdditionalDiceModifier.module.css';
import classNames from 'classnames';
import { Button } from '../../elements/Button/Button';

interface AdditionalDiceModifierProps {
  label: string;
  diceType: "boost" | "setback" | "difficulty" | "challenge";
  value: number;
  displayValue: string;
  onIncrement: (diceType: "boost" | "setback" | "difficulty" | "challenge") => void;
  onDecrement: (diceType: "boost" | "setback" | "difficulty" | "challenge") => void;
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
    <div className={styles['diceModifier']}>
      <label>{label}</label>
      <div className={styles['diceInputGroup']}>
        <Button square size="sm" onClick={() => onDecrement(diceType)}>
          −
        </Button>
        <input type="number" className={styles['diceInput']} value={value} min="0" readOnly />
        <Button square size="sm" onClick={() => onIncrement(diceType)}>
          +
        </Button>
      </div>
      <span className={classNames(styles['diceInfo'], styles[diceType])}>{displayValue}</span>
    </div>
  );
}

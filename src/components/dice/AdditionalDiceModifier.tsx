import styles from './AdditionalDiceModifier.module.css';
import classNames from 'classnames';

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
        <button
          className={styles['diceBtn']}
          onClick={() => onDecrement(diceType)}
          type="button"
        >
          −
        </button>
        <input type="number" className={styles['diceInput']} value={value} min="0" readOnly />
        <button
          className={styles['diceBtn']}
          onClick={() => onIncrement(diceType)}
          type="button"
        >
          +
        </button>
      </div>
      <span className={classNames(styles['diceInfo'], styles[diceType])}>{displayValue}</span>
    </div>
  );
}

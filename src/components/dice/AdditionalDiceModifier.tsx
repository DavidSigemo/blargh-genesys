import styles from './AdditionalDiceModifier.module.css';

interface AdditionalDiceModifierProps {
  label: string;
  diceType: string;
  value: number;
  onIncrement: (diceType: string) => void;
  onDecrement: (diceType: string) => void;
  diceInfo: string;
}

export function AdditionalDiceModifier({
  label,
  diceType,
  value,
  onIncrement,
  onDecrement,
  diceInfo,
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
      <span className={styles['diceInfo']}>{diceInfo}</span>
    </div>
  );
}

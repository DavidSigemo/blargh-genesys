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
    <div className="dice-modifier">
      <label>{label}</label>
      <div className="dice-input-group">
        <button
          className="dice-btn minus"
          onClick={() => onDecrement(diceType)}
          type="button"
        >
          −
        </button>
        <input type="number" className="dice-input" value={value} min="0" readOnly />
        <button
          className="dice-btn plus"
          onClick={() => onIncrement(diceType)}
          type="button"
        >
          +
        </button>
      </div>
      <span className="dice-info">{diceInfo}</span>
    </div>
  );
}

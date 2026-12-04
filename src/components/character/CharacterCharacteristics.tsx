import { capitalizeFirst } from '../../utils/stringUtils';
import { calculateCharacteristicCost } from '../../utils/xpCalculator';
import styles from './CharacterCharacteristics.module.css';

interface CharacteristicData {
  [key: string]: number;
}

interface CharacterCharacteristicsProps {
  characteristics: CharacteristicData;
  characteristicNames: string[];
  onUpdateField: (payload: { fieldPath: string; value: any }) => void;
  availableXp: number;
}

export function CharacterCharacteristics({
  characteristics,
  characteristicNames,
  onUpdateField,
  availableXp,
}: CharacterCharacteristicsProps) {
  const handleIncrease = (charName: string) => {
    const currentRating = characteristics[charName] || 0;
    const newRating = currentRating + 1;
    onUpdateField({ fieldPath: `system.characteristics.${charName}`, value: newRating });
  };

  const handleDecrease = (charName: string) => {
    const currentRating = characteristics[charName] || 0;
    if (currentRating > 0) {
      const newRating = currentRating - 1;
      const refund = calculateCharacteristicCost(currentRating);
      onUpdateField({ fieldPath: `system.characteristics.${charName}`, value: newRating });
      onUpdateField({ fieldPath: `system.experience.availableXp`, value: availableXp + refund });
    }
  };

  const getIncreaseCost = (charName: string): number => {
    const currentRating = characteristics[charName] || 0;
    if (currentRating >= 5) return 0;
    return calculateCharacteristicCost(currentRating + 1);
  };

  const canIncrease = (charName: string): boolean => {
    const currentRating = characteristics[charName] || 0;
    if (currentRating >= 5) return false;
    const cost = getIncreaseCost(charName);
    return cost <= availableXp;
  };

  const getIncreaseTooltip = (charName: string): string => {
    const currentRating = characteristics[charName] || 0;
    if (currentRating >= 5) return "Max rating reached";
    const cost = getIncreaseCost(charName);
    if (cost > availableXp) {
      return `Insufficient XP (need ${cost}, have ${availableXp})`;
    }
    return `Increase to ${currentRating + 1}: ${cost} XP`;
  };

  const getDecreaseTooltip = (charName: string): string => {
    const currentRating = characteristics[charName] || 0;
    if (currentRating <= 0) return "Already at minimum";
    const refund = calculateCharacteristicCost(currentRating);
    return `Decrease to ${currentRating - 1}: refund ${refund} XP`;
  };

  return (
    <div className={styles['characteristicsSection']}>
      <h2>Characteristics</h2>
      <div className={styles['characteristicsGrid']}>
        {characteristicNames.map((char) => (
          <div key={char} className={styles['characteristic']}>
            <label>{capitalizeFirst(char)}</label>
            <div className={styles['characteristicControls']}>
              <button
                type="button"
                className={styles['decreaseButton']}
                onClick={() => handleDecrease(char)}
                disabled={!characteristics[char] || characteristics[char] <= 0}
                title={getDecreaseTooltip(char)}
              >
                ▼
              </button>
              <span className={styles['ratingDisplay']}>{characteristics[char] || 0}</span>
              <button
                type="button"
                className={styles['increaseButton']}
                onClick={() => handleIncrease(char)}
                disabled={!canIncrease(char)}
                title={getIncreaseTooltip(char)}
              >
                ▲
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

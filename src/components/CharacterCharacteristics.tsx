import { capitalizeFirst } from '../utils/stringUtils';

interface CharacteristicData {
  [key: string]: number;
}

interface CharacterCharacteristicsProps {
  characteristics: CharacteristicData;
  characteristicNames: string[];
  onUpdateField: (payload: { fieldPath: string; value: any }) => void;
}

export function CharacterCharacteristics({
  characteristics,
  characteristicNames,
  onUpdateField,
}: CharacterCharacteristicsProps) {
  const handleChange = (charName: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(event.target.value, 10) || 0;
    onUpdateField({ fieldPath: `system.characteristics.${charName}`, value });
  };

  return (
    <div className="characteristics-section">
      <h2>Characteristics</h2>
      <div className="characteristics-grid">
        {characteristicNames.map((char) => (
          <div key={char} className="characteristic">
            <label htmlFor={char}>{capitalizeFirst(char)}</label>
            <input
              type="number"
              id={char}
              name={`system.characteristics.${char}`}
              value={characteristics[char] || 0}
              onChange={(e) => handleChange(char, e)}
              min="1"
              max="5"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

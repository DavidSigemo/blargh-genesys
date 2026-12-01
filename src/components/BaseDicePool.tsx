interface BaseDicePoolProps {
  proficiencyDice: number;
  abilityDice: number;
}

export function BaseDicePool({ proficiencyDice, abilityDice }: BaseDicePoolProps) {
  return (
    <div className="base-dice">
      <h3>Base Dice Pool</h3>
      <div className="dice-row">
        <div className="dice-group">
          <label>Proficiency Dice</label>
          <div className="dice-display proficiency-display">
            {Array.from({ length: proficiencyDice }).map((_, i) => (
              <div key={`prof-${i}`} className="die-icon" style={{ color: '#ffff00' }}>
                l
              </div>
            ))}
          </div>
          <span className="dice-count">{proficiencyDice}d12</span>
        </div>
        <div className="dice-group">
          <label>Ability Dice</label>
          <div className="dice-display ability-display">
            {Array.from({ length: abilityDice }).map((_, i) => (
              <div key={`abil-${i}`} className="die-icon" style={{ color: '#41ad48' }}>
                k
              </div>
            ))}
          </div>
          <span className="dice-count">{abilityDice}d8</span>
        </div>
      </div>
    </div>
  );
}

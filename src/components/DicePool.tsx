interface DicePoolProps {
  proficiencyDice: number;
  abilityDice: number;
}

export function DicePool({ proficiencyDice, abilityDice }: DicePoolProps) {
  return (
    <div className="dice-pool">
      {Array.from({ length: proficiencyDice }).map((_, i) => (
        <div key={`prof-${i}`} className="die proficiency-die" title="Proficiency">
          ⬢
        </div>
      ))}
      {Array.from({ length: abilityDice }).map((_, i) => (
        <div key={`abil-${i}`} className="die ability-die" title="Ability">
          ◆
        </div>
      ))}
    </div>
  );
}

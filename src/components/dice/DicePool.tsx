import classNames from 'classnames';
import styles from './DicePool.module.css';

interface DicePoolProps {
  proficiencyDice: number;
  abilityDice: number;
}

export function DicePool({ proficiencyDice, abilityDice }: DicePoolProps) {
  return (
    <div className={styles['dicePool']}>
      {Array.from({ length: proficiencyDice }).map((_, i) => (
        <div key={`prof-${i}`} className={classNames(styles['die'], styles['proficiencyDie'])} title="Proficiency">
          ⬢
        </div>
      ))}
      {Array.from({ length: abilityDice }).map((_, i) => (
        <div key={`abil-${i}`} className={classNames(styles['die'], styles['abilityDie'])} title="Ability">
          ◆
        </div>
      ))}
    </div>
  );
}

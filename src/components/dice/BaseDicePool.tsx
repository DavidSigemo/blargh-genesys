import classNames from 'classnames';
import styles from './BaseDicePool.module.css';

interface BaseDicePoolProps {
  proficiencyDice: number;
  abilityDice: number;
}

export function BaseDicePool({ proficiencyDice, abilityDice }: BaseDicePoolProps) {
  return (
    <div className={styles['baseDice']}>
      <h3>Base Dice Pool</h3>
      <div className={styles['diceRow']}>
        <div className={styles['diceGroup']}>
          <label>Proficiency Dice</label>
          <div className={classNames(styles['diceDisplay'], styles['proficiencyDisplay'])}>
            {Array.from({ length: proficiencyDice }).map((_, i) => (
              <div key={`prof-${i}`} className={classNames(styles['dieIcon'], styles['dieProficiency'])}>
                l
              </div>
            ))}
          </div>
        </div>
        <div className={styles['diceGroup']}>
          <label>Ability Dice</label>
          <div className={classNames(styles['diceDisplay'], styles['abilityDisplay'])}>
            {Array.from({ length: abilityDice }).map((_, i) => (
              <div key={`abil-${i}`} className={classNames(styles['dieIcon'], styles['dieAbility'])}>
                k
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

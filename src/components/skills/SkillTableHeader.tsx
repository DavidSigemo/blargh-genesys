import styles from './SkillsTable.module.css';

interface SkillTableHeaderProps {
  isCustomKnowledge?: boolean;
}

export function SkillTableHeader({ isCustomKnowledge = false }: SkillTableHeaderProps) {
  return (
    <div className={styles['skillTableHeader']}>
      <div className={styles['skillName']}>{isCustomKnowledge ? 'Skill Name' : 'Skill'}</div>
      <div className={styles['skillChar']}>Char</div>
      <div className={styles['skillDice']}>Dice Pool</div>
      <div className={styles['skillCareer']}>Career?</div>
      <div className={styles['skillRank']}>Rank</div>
    </div>
  );
}

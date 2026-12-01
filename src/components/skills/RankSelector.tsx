import styles from './SkillRow.module.css';

interface RankSelectorProps {
  rank: number;
  skillKey: string;
  category: string;
  onRankToggle: (skillKey: string, boxIndex: number, category: string) => void;
}

export function RankSelector({ rank, skillKey, category, onRankToggle }: RankSelectorProps) {
  return (
    <div className={styles['skillRank']}>
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className={`${styles['skillRankBox']} ${i < rank ? styles['marked'] : ''}`}
          onClick={() => onRankToggle(skillKey, i, category)}
        />
      ))}
    </div>
  );
}

import { calculateSkillRankCostRange } from '../../utils/xpCalculator';
import styles from './SkillRow.module.css';

interface RankSelectorProps {
  rank: number;
  skillKey: string;
  category: string;
  isCareer: boolean;
  onRankToggle: (skillKey: string, boxIndex: number, category: string) => void;
}

export function RankSelector({ rank, skillKey, category, isCareer, onRankToggle }: RankSelectorProps) {
  const getCostTooltip = (boxIndex: number): string => {
    const nextRank = boxIndex + 1;
    const cost = calculateSkillRankCostRange(rank, nextRank, isCareer);
    return `Rank ${nextRank}: ${cost} XP`;
  };

  return (
    <div className={styles['skillRank']}>
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className={`${styles['skillRankBox']} ${i < rank ? styles['marked'] : ''}`}
          onClick={() => onRankToggle(skillKey, i, category)}
          title={getCostTooltip(i)}
        />
      ))}
    </div>
  );
}

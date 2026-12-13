import classNames from "classnames";
import { calculateSkillRankCostRange } from "../../utils/xpCalculator";
import styles from "./RankSelector.module.css";
import { DocumentOwnershipLevelEnum } from "@/types/documentOwnershipLevel";

interface RankSelectorProps {
  rank: number;
  skillKey: string;
  category: string;
  isCareer: boolean;
  disabledSkillRanks: number;
  onRankToggle: (skillKey: string, boxIndex: number, category: string) => void;
  userPermission: DocumentOwnershipLevelEnum;
}

export function RankSelector({
  rank,
  skillKey,
  category,
  isCareer,
  disabledSkillRanks,
  onRankToggle,
  userPermission,
}: RankSelectorProps) {
  const getCostTooltip = (boxIndex: number): string => {
    const nextRank = boxIndex + 1;
    const cost = calculateSkillRankCostRange(rank, nextRank, isCareer);
    return `Rank ${nextRank}: ${cost} XP`;
  };

  const handleOnClick = (boxIndex: number) => {
    if (boxIndex >= disabledSkillRanks && userPermission >= DocumentOwnershipLevelEnum.Owner) {
      onRankToggle(skillKey, boxIndex, category);
    }
  };

  return (
    <div className={styles.skillRank}>
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className={classNames(
            styles.skillRankBox,
            { [styles.marked]: i < rank },
            { [styles.disabled]: i < disabledSkillRanks || userPermission < DocumentOwnershipLevelEnum.Owner }
          )}
          onClick={() => handleOnClick(i)}
          title={getCostTooltip(i)}
        />
      ))}
    </div>
  );
}

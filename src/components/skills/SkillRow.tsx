import { DicePool } from '../dice/DicePool';
import { RankSelector } from './RankSelector';
import { CharacteristicSelect } from './CharacteristicSelect';
import styles from './SkillRow.module.css';

interface SkillData {
  name: string;
  characteristic: string;
  rank?: number;
  career?: boolean;
  proficiencyDice?: number;
  abilityDice?: number;
}

interface SkillRowProps {
  skill: SkillData;
  skillKey: string;
  category: string;
  characteristics: string[];
  isCustom?: boolean;
  isCustomKnowledge?: boolean;
  customCategory?: string | null;
  onUpdateField: (payload: { fieldPath: string; value: any }) => void;
  onRankToggle: (skillKey: string, boxIndex: number, category: string) => void;
  onOpenRoller: (skillData: any, skillKey: string, category: string, customCategory?: string | null) => void;
}

export function SkillRow({
  skill,
  skillKey,
  category,
  characteristics,
  isCustom = false,
  isCustomKnowledge = false,
  customCategory = null,
  onUpdateField,
  onRankToggle,
  onOpenRoller,
}: SkillRowProps) {
  const targetCategory = customCategory || category;
  const proficiencyDice = skill.proficiencyDice || 0;
  const abilityDice = skill.abilityDice || 0;

  return (
    <div className={styles['skillRow']}>
      <div className={styles['skillName']}>
        <span
          className={styles['skillNameClickable']}
          onClick={() => onOpenRoller(skill, skillKey, category, customCategory)}
        >
          {skill.name}
        </span>
      </div>
      <div className={styles['skillChar']}>
        <CharacteristicSelect
          characteristic={skill.characteristic}
          characteristics={characteristics}
          isEditable={isCustom || isCustomKnowledge}
          onChange={(fieldPath, value) => onUpdateField({ fieldPath, value })}
          fieldPath={`system.skills.${targetCategory}.${skillKey}.characteristic`}
        />
      </div>
      <div className={styles['skillDice']}>
        <DicePool proficiencyDice={proficiencyDice} abilityDice={abilityDice} />
      </div>
      <div className={styles['skillCareer']}>
        <input
          type="checkbox"
          className={styles['skillCareerCheckbox']}
          checked={skill.career || false}
          onChange={(e) =>
            onUpdateField({
              fieldPath: `system.skills.${targetCategory}.${skillKey}.career`,
              value: e.target.checked,
            })
          }
        />
      </div>
      {/* <div className={styles['skillRank']}> */}
        <RankSelector
          rank={skill.rank || 0}
          skillKey={skillKey}
          category={targetCategory}
          onRankToggle={onRankToggle}
        />
      {/* </div> */}
    </div>
  );
}
